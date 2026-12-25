(()=>{var Af=0,Qu=1,Rf=2;var Wa=1,Cf=2,Ur=3,Es=0,kn=1,Kt=2,$s=0,Or=1,eh=2,th=3,nh=4,kr=5;var Zs=100,Pf=101,Lf=102,If=103,Df=104,Nf=200,Br=201,Ff=202,Uf=203,ih=204,Ks=205,Of=206,kf=207,Bf=208,zf=209,Hf=210,Vf=211,Gf=212,Wf=213,qf=214,cl=0,ul=1,hl=2,vs=3,dl=4,fl=5,pl=6,ml=7,sh=0,Xf=1,Yf=2,ri=0,rh=1,ah=2,oh=3,lh=4,ch=5,uh=6,hh=7;var dh=300,ts=301,Ts=302,qa=303,Xa=304,Hn=1e3,Ai=1001,gl=1002,Tt=1003,Zl=1004;var fh=1005;var Ot=1006,$f=1007;var Sn=1008;var bn=1009,Ya=1010,$a=1011,zr=1012,Kl=1013,xi=1014,rn=1015,hn=1016,Jl=1017,jl=1018,Js=1020,ph=35902,mh=35899,gh=1021,vh=1022,Tn=1023,Ci=1026,Di=1027,ns=1028,Ql=1029,Vn=1030,ec=1031;var js=1033,Za=33776,Ka=33777,Ja=33778,ja=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,ac=37492,oc=37496,lc=37488,cc=37489,Qa=37490,uc=37491,hc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,vc=37814,xc=37815,_c=37816,yc=37817,Mc=37818,Sc=37819,bc=37820,wc=37821,Ec=36492,Tc=36494,Ac=36495,Rc=36283,Cc=36284,eo=36285,Pc=36286;var ya=2300,vl=2301,ol=2302,Gu=2303,Wu=2400,qu=2401,Xu=2402;var Zf=3200;var xh=0,Kf=1,is="",Kn="srgb",Vs="srgb-linear",Ma="linear",Ut="srgb";var ll=7680;var Jf=519,jf=512,Qf=513,ep=514,_h=515,tp=516,np=517,yh=518,Mh=519,ip=35044,to=35048;var ai="300 es",si=2e3,Sa=2001;function K0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var J0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(J0.Float16Array=Float16Array);function j0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){let i=ba("canvas");return i.style.display="block",i}var Wd={},Rr=null;function Sh(...i){let e="THREE."+i.shift();Rr?Rr("log",e,...i):console.log(e,...i)}function rp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=rp(i);let e="THREE."+i.shift();if(Rr)Rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=rp(i);let e="THREE."+i.shift();if(Rr)Rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ri(...i){let e=i.join(" ");e in Wd||(Wd[e]=!0,Qe(...i))}function ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var op={[cl]:cl,[hl]:pl,[dl]:dl,[vs]:fl,[ul]:ul,[pl]:hl,[ml]:ml,[fl]:vs},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gu=Math.PI/180,xl=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function Q0(i,e){return(i%e+e)%e}function vu(i,e,t){return(1-t)*i+t*e}function Lc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function tg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==p||h!==g){let f=l*u+c*p+h*g+d*y;f<0&&(u=-u,p=-p,g=-g,y=-y,f=-f);let m=1-o;if(f<.9995){let x=Math.acos(f),S=Math.sin(x);m=Math.sin(m*x)/S,o=Math.sin(o*x)/S,l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,d=d*m+y*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,d=d*m+y*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xu.copy(this).projectOnVector(e),this.sub(xu)}reflect(e){return this.sub(xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new H,qd=new ct,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],y=s[0],f=s[3],m=s[6],x=s[1],S=s[4],M=s[7],T=s[2],w=s[5],v=s[8];return r[0]=a*y+o*x+l*T,r[3]=a*f+o*S+l*w,r[6]=a*m+o*M+l*v,r[1]=c*y+h*x+d*T,r[4]=c*f+h*S+d*w,r[7]=c*m+h*M+d*v,r[2]=u*y+p*x+g*T,r[5]=u*f+p*S+g*w,r[8]=u*m+p*M+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=t*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_u.makeScale(e,t)),this}rotate(e){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_u.makeRotation(-e)),this}translate(e,t){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_u=new ot,Xd=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ng(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:e,whitePoint:n,transfer:Ma,toXYZ:Xd,fromXYZ:Yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Xd,fromXYZ:Yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),i}var Mt=ng();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,_l=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=ba("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ig=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yu(s[a].image)):r.push(yu(s[a]))}else r=yu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var sg=0,Mu=new H,mn=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=Ot,a=Sn,o=Tn,l=bn,c=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Hr(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mu).x}get height(){return this.source.getSize(Mu).y}get depth(){return this.source.getSize(Mu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=dh;mn.DEFAULT_ANISOTROPY=1;var Je=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(p+1)/2,T=(m+1)/2,w=(h+u)/4,v=(d+y)/4,_=(g+f)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=_/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=_/r),this.set(n,s,r,t),this}let x=Math.sqrt((f-g)*(f-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(d-y)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gs=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,p,g,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,p,g,y,f)}set(e,t,n,s,r,a,o,l,c,h,d,u,p,g,y,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,y=c*d;t[0]=u+y*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rg,e,ag)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),fs.crossVectors(n,$n),fs.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),fs.crossVectors(n,$n)),fs.normalize(),Lo.crossVectors($n,fs),s[0]=fs.x,s[4]=Lo.x,s[8]=$n.x,s[1]=fs.y,s[5]=Lo.y,s[9]=$n.y,s[2]=fs.z,s[6]=Lo.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],y=n[6],f=n[10],m=n[14],x=n[3],S=n[7],M=n[11],T=n[15],w=s[0],v=s[4],_=s[8],E=s[12],R=s[1],P=s[5],L=s[9],b=s[13],D=s[2],N=s[6],F=s[10],U=s[14],G=s[3],B=s[7],J=s[11],O=s[15];return r[0]=a*w+o*R+l*D+c*G,r[4]=a*v+o*P+l*N+c*B,r[8]=a*_+o*L+l*F+c*J,r[12]=a*E+o*b+l*U+c*O,r[1]=h*w+d*R+u*D+p*G,r[5]=h*v+d*P+u*N+p*B,r[9]=h*_+d*L+u*F+p*J,r[13]=h*E+d*b+u*U+p*O,r[2]=g*w+y*R+f*D+m*G,r[6]=g*v+y*P+f*N+m*B,r[10]=g*_+y*L+f*F+m*J,r[14]=g*E+y*b+f*U+m*O,r[3]=x*w+S*R+M*D+T*G,r[7]=x*v+S*P+M*N+T*B,r[11]=x*_+S*L+M*F+T*J,r[15]=x*E+S*b+M*U+T*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],y=e[7],f=e[11],m=e[15],x=l*p-c*u,S=o*p-c*d,M=o*u-l*d,T=a*p-c*h,w=a*u-l*h,v=a*d-o*h;return t*(y*x-f*S+m*M)-n*(g*x-f*T+m*w)+s*(g*S-y*T+m*v)-r*(g*M-y*w+f*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],y=e[13],f=e[14],m=e[15],x=t*o-n*a,S=t*l-s*a,M=t*c-r*a,T=n*l-s*o,w=n*c-r*o,v=s*c-r*l,_=h*y-d*g,E=h*f-u*g,R=h*m-p*g,P=d*f-u*y,L=d*m-p*y,b=u*m-p*f,D=x*b-S*L+M*P+T*R-w*E+v*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return e[0]=(o*b-l*L+c*P)*N,e[1]=(s*L-n*b-r*P)*N,e[2]=(y*v-f*w+m*T)*N,e[3]=(u*w-d*v-p*T)*N,e[4]=(l*R-a*b-c*E)*N,e[5]=(t*b-s*R+r*E)*N,e[6]=(f*M-g*v-m*S)*N,e[7]=(h*v-u*M+p*S)*N,e[8]=(a*L-o*R+c*_)*N,e[9]=(n*R-t*L-r*_)*N,e[10]=(g*w-y*M+m*x)*N,e[11]=(d*M-h*w-p*x)*N,e[12]=(o*E-a*P-l*_)*N,e[13]=(t*P-n*E+s*_)*N,e[14]=(y*S-g*T-f*x)*N,e[15]=(h*T-d*S+u*x)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,y=a*h,f=a*d,m=o*d,x=l*c,S=l*h,M=l*d,T=n.x,w=n.y,v=n.z;return s[0]=(1-(y+m))*T,s[1]=(p+M)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(u+m))*w,s[6]=(f+x)*w,s[7]=0,s[8]=(g+S)*v,s[9]=(f-x)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);let c=1/a,h=1/o,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,t.setFromRotationMatrix(hi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=si,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===si)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Sa)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=si,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===si)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Sa)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new H,hi=new Ze,rg=new H(0,0,0),ag=new H(1,1,1),fs=new H,Lo=new H,$n=new H,$d=new Ze,Zd=new ct,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $d.makeRotationFromQuaternion(e),this.setFromRotationMatrix($d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},og=0,Kd=new H,mr=new ct,qi=new Ze,Io=new H,ua=new H,lg=new H,cg=new ct,Jd=new H(1,0,0),jd=new H(0,1,0),Qd=new H(0,0,1),ef={type:"added"},ug={type:"removed"},gr={type:"childadded",child:null},Su={type:"childremoved",child:null},bu=!0,wu=!0,gi=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new un,n=new ct,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new ot}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=bu,this.matrixWorldAutoUpdate=wu,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(Jd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(Qd,e)}translateOnAxis(e,t){return Kd.copy(e).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(Qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Io.copy(e):Io.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(ua,Io,this.up):qi.lookAt(Io,ua,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(qi),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),gr.child=e,this.dispatchEvent(gr),gr.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ug),Su.child=e,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu=e}};gi.DEFAULT_UP=new H(0,1,0);var pn=class extends gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},hg={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Eu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Q0(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Eu(a,r,e+1/3),this.g=Eu(a,r,e),this.b=Eu(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Kn){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){let n=lp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return Mt.workingToColorSpace(Pn.copy(this),e),Math.round(xt(Pn.r*255,0,255))*65536+Math.round(xt(Pn.g*255,0,255))*256+Math.round(xt(Pn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Kn){Mt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,s=Pn.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Us),di.s===0&&(di.h=Us.h),Us.s===0&&(Us.h=di.h);let n=vu(di.h,Us.h,t),s=vu(di.s,Us.s,t),r=vu(di.l,Us.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Ct;Ct.NAMES=lp;var Ln=class extends gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new H,Xi=new H,Tu=new H,Yi=new H,vr=new H,xr=new H,tf=new H,Au=new H,Ru=new H,Cu=new H,Pu=new Je,Lu=new Je,Iu=new Je,Ea=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),Xi.subVectors(n,t),Tu.subVectors(e,t);let a=fi.dot(fi),o=fi.dot(Xi),l=fi.dot(Tu),c=Xi.dot(Xi),h=Xi.dot(Tu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Pu.setScalar(0),Lu.setScalar(0),Iu.setScalar(0),Pu.fromBufferAttribute(e,t),Lu.fromBufferAttribute(e,n),Iu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pu,r.x),a.addScaledVector(Lu,r.y),a.addScaledVector(Iu,r.z),a}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Xi.subVectors(e,t),fi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),fi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;vr.subVectors(s,n),xr.subVectors(r,n),Au.subVectors(e,n);let l=vr.dot(Au),c=xr.dot(Au);if(l<=0&&c<=0)return t.copy(n);Ru.subVectors(e,s);let h=vr.dot(Ru),d=xr.dot(Ru);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(vr,a);Cu.subVectors(e,r);let p=vr.dot(Cu),g=xr.dot(Cu);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(xr,o);let f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return tf.subVectors(r,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(tf,o);let m=1/(f+y+u);return a=y*m,o=u*m,t.copy(n).addScaledVector(vr,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Li=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),No.subVectors(this.max,ha),_r.subVectors(e.a,ha),yr.subVectors(e.b,ha),Mr.subVectors(e.c,ha),!Du(dg,_r,yr,Mr,No)))return!1;ps.subVectors(yr,_r),ms.subVectors(Mr,yr),Os.subVectors(_r,Mr);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Os.z,Os.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Os.z,0,-Os.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Os.y,Os.x,0];return Du(t,_r,yr,Mr,No)?(Fo.crossVectors(ps,ms),t=[Fo.x,Fo.y,Fo.z],Du(t,_r,yr,Mr,No)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new H,new H,new H,new H,new H,new H,new H,new H],pi=new H,Do=new Li,_r=new H,yr=new H,Mr=new H,ps=new H,ms=new H,Os=new H,ha=new H,No=new H,Fo=new H,ks=new H,dg=[1,0,0,0,1,0,0,0,1];function Du(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ks.fromArray(i,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cn=new H,Uo=new Te,fg=0,Rt=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ip,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):eg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tg(e,this.array)}};var Ta=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Aa=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},pg=new Li,da=new H,Nu=new H,ji=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(da,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Nu)),this.expandByPoint(da.copy(e.center).sub(Nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mg=0,ii=new Ze,Fu=new gi,Sr=new H,Zn=new Li,fa=new Li,Ei=new H,Oo=new H,ko=new H,_t=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K0(e)?Aa:Ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Fu.lookAt(e),Fu.updateMatrix(),this.applyMatrix4(Fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oo.addVectors(this.boundingBox.min,Zn.min),ko.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Oo),this.boundingBox.expandByPoint(ko)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fa.setFromBufferAttribute(o),this.morphTargetsRelative?(Oo.addVectors(Zn.min,fa.min),ko.addVectors(Zn.max,fa.max),Zn.expandByPoint(Oo),Zn.expandByPoint(ko)):(Zn.expandByPoint(fa.min),Zn.expandByPoint(fa.max))}Zn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ei));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ei.fromBufferAttribute(o,c),l&&(Sr.fromBufferAttribute(e,c),Ei.add(Sr)),s=Math.max(s,n.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new H,l[E]=new H;let h=new H,d=new H,u=new H,p=new Te,g=new Te,y=new Te,f=new H,m=new H;function x(E,R,P){c[E]=c[R]=c[P]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,P),d.sub(h),u.sub(h),g.sub(p),y.sub(p);let L=1/(g.x*y.y-y.x*g.y);isFinite(L)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(L),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(L),o[E].add(f),o[R].add(f),o[P].add(f),l[E].add(m),l[R].add(m),l[P].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,R=S.length;E<R;++E){let P=S[E],L=P.start,b=P.count;for(let D=L,N=Math.min(e.count,L+b);D<N;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new H,T=new H,w=new H,v=new H;function _(E){w.fromBufferAttribute(s,E),v.copy(w);let R=o[E];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,R);let L=T.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,L)}for(let E=0,R=n.count;E<R;++E)c[E]&&_(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),y=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ei.fromBufferAttribute(e,t),Ei.normalize(),e.setXYZ(t,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new Rt(u,h,d)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uu=new H,gg=new H,vg=new ot,mi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Uu.subVectors(n,t).cross(gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vg.getNormalMatrix(e),s=this.coplanarPoint(Uu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xg=0,xs=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Or,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=Ks,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ll,this.stencilZFail=ll,this.stencilZPass=ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new H,Ou=new H,Bo=new H,zo=new H,Ra=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ou.copy(e).add(t).multiplyScalar(.5),Bo.copy(t).sub(e).normalize(),zo.copy(this.origin).sub(Ou);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Bo),o=zo.dot(this.direction),l=-zo.dot(Bo),c=zo.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ou).addScaledVector(Bo,u),p}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,y=t.y-a.y,f=t.z-a.z,m=n.x-a.x,x=n.y-a.y,S=n.z-a.z,M=Math.abs(l),T=Math.abs(c),w=Math.abs(h),v,_,E,R,P,L,b,D,N,F,U,G;if(M>=T&&M>=w?(E=l,L=d,N=g,G=m,l>=0?(v=c,_=h,R=u,P=p,b=y,D=f,F=x,U=S):(v=h,_=c,R=p,P=u,b=f,D=y,F=S,U=x)):T>=w?(E=c,L=u,N=y,G=x,c>=0?(v=h,_=l,R=p,P=d,b=f,D=g,F=S,U=m):(v=l,_=h,R=d,P=p,b=g,D=f,F=m,U=S)):(E=h,L=p,N=f,G=S,h>=0?(v=l,_=c,R=d,P=u,b=g,D=y,F=m,U=x):(v=c,_=l,R=u,P=d,b=y,D=g,F=x,U=m)),E===0)return null;let B=v/E,J=_/E,O=1/E,X=R-B*L,j=P-J*L,W=b-B*N,ae=D-J*N,q=F-B*G,ne=U-J*G,ce=q*ae-ne*W,ue=X*ne-j*q,Me=W*j-ae*X;if(s){if(ce<0||ue<0||Me<0)return null}else if((ce<0||ue<0||Me<0)&&(ce>0||ue>0||Me>0))return null;let fe=ce+ue+Me;if(fe===0)return null;let K=O*(ce*L+ue*N+Me*G);return(fe>0?K<0:K>0)?null:this.at(K/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sl=class extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nf=new Ze,Bs=new Ra,Ho=new ji,sf=new H,Vo=new H,Go=new H,Wo=new H,rf=new H,af=new H,of=new H,qo=new Te,Xo=new Te,Yo=new Te,ku=new Je,$o=new Je,lf=new H,Zo=new H,pt=class extends gi{constructor(e=new _t,t=new Sl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){$o.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(ku.fromBufferAttribute(a[c],t),o?$o.addScaledVector(ku,d):$o.addScaledVector(ku.sub(n),d))}n.add($o)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(Ho.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ho,sf)===null||Bs.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(nf),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let f=u[g],m=a[f.materialIndex],x=Math.max(f.start,p.start),S=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,T=S;M<T;M+=3){let w=o.getX(M),v=o.getX(M+1),_=o.getX(M+2);s=Ko(this,m,e,n,c,h,d,w,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let x=o.getX(f),S=o.getX(f+1),M=o.getX(f+2);s=Ko(this,a,e,n,c,h,d,x,S,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let f=u[g],m=a[f.materialIndex],x=Math.max(f.start,p.start),S=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,T=S;M<T;M+=3){let w=M,v=M+1,_=M+2;s=Ko(this,m,e,n,c,h,d,w,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=g,m=y;f<m;f+=3){let x=f,S=f+1,M=f+2;s=Ko(this,a,e,n,c,h,d,x,S,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function _g(i,e,t,n,s,r,a,o){let l;if(e.side===kn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Es,o),l===null)return null;Zo.copy(o),Zo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zo);return c<t.near||c>t.far?null:{distance:c,point:Zo.clone(),object:i}}function Ko(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Vo),i.getVertexAttribute("position",l,Go),i.getVertexAttribute("position",c,Wo);let h=_g(i,e,t,n,Vo,Go,Wo,lf);if(h){let d=new H;Ea.getBarycoord(lf,Vo,Go,Wo,d),s&&(i.getVertexAttribute("uv",o,qo),i.getVertexAttribute("uv",l,Xo),i.getVertexAttribute("uv",c,Yo),h.uv=new Te().addScaledVector(qo,d.x).addScaledVector(Xo,d.y).addScaledVector(Yo,d.z)),r&&(i.getVertexAttribute("uv1",o,qo),i.getVertexAttribute("uv1",l,Xo),i.getVertexAttribute("uv1",c,Yo),h.uv1=new Te().addScaledVector(qo,d.x).addScaledVector(Xo,d.y).addScaledVector(Yo,d.z)),a&&(i.getVertexAttribute("normal",o,rf),i.getVertexAttribute("normal",l,af),i.getVertexAttribute("normal",c,of),h.normal=new H().addScaledVector(rf,d.x).addScaledVector(af,d.y).addScaledVector(of,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};Ea.getNormal(Vo,Go,Wo,u.normal),h.face=u,h.barycoord=d}return h}var On=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Tt,h=Tt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new Ze,cf=new Ze,Jo=[],uf=new Li,yg=new Ze,pa=new pt,ma=new ji,Ca=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),uf.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,br),ma.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),e.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),cf.multiplyMatrices(n,br),pa.matrixWorld=cf,pa.raycast(e,Jo);for(let a=0,o=Jo.length;a<o;a++){let l=Jo[a];l.instanceId=r,l.object=this,t.push(l)}Jo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new On(new Float32Array(s*this.count),s,this.count,ns,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new ji,Mg=new Te(.5,.5),jo=new H,Ws=class{constructor(e=new mi,t=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],g=r[8],y=r[9],f=r[10],m=r[11],x=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,p-h,m-g,T-x).normalize(),s[1].setComponents(c+a,p+h,m+g,T+x).normalize(),s[2].setComponents(c+o,p+d,m+y,T+S).normalize(),s[3].setComponents(c-o,p-d,m-y,T-S).normalize(),n)s[4].setComponents(l,u,f,M).normalize(),s[5].setComponents(c-l,p-u,m-f,T-M).normalize();else if(s[4].setComponents(c-l,p-u,m-f,T-M).normalize(),t===si)s[5].setComponents(c+l,p+u,m+f,T+M).normalize();else if(t===Sa)s[5].setComponents(l,u,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=Mg.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jo.x=s.normal.x>0?e.max.x:e.min.x,jo.y=s.normal.y>0?e.max.y:e.min.y,jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hf=new Ze,bl=class i{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(hf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ws),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wl=class extends xs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},El=new H,Tl=new H,df=new Ze,ga=new Ra,Qo=new ji,Bu=new H,ff=new H,Al=class extends gi{constructor(e=new _t,t=new wl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)El.fromBufferAttribute(t,s-1),Tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=El.distanceTo(Tl);e.setAttribute("lineDistance",new dt(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;df.copy(s).invert(),ga.copy(e.ray).applyMatrix4(df);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=p,f=g-1;y<f;y+=c){let m=h.getX(y),x=h.getX(y+1),S=el(this,e,ga,l,m,x,y);S&&t.push(S)}if(this.isLineLoop){let y=h.getX(g-1),f=h.getX(p),m=el(this,e,ga,l,y,f,g-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=p,f=g-1;y<f;y+=c){let m=el(this,e,ga,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=el(this,e,ga,l,g-1,p,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function el(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(El.fromBufferAttribute(o,s),Tl.fromBufferAttribute(o,r),t.distanceSqToSegment(El,Tl,Bu,ff)>n)return;Bu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bu);if(!(c<e.near||c>e.far))return{distance:c,point:ff.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var pf=new H,mf=new H,_s=class extends Al{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pf.fromBufferAttribute(t,s),mf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pf.distanceTo(mf);e.setAttribute("lineDistance",new dt(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pa=class extends mn{constructor(e=[],t=ts,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},La=class extends mn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends mn{constructor(e,t,n=xi,s,r,a,o=Tt,l=Tt,c,h=Ci,d=1){if(h!==Ci&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Jn{constructor(e,t=xi,n=ts,s,r,a=Tt,o=Tt,l,c=Ci){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qs=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ys=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2));function g(y,f,m,x,S,M,T,w,v,_,E){let R=M/v,P=T/_,L=M/2,b=T/2,D=w/2,N=v+1,F=_+1,U=0,G=0,B=new H;for(let J=0;J<F;J++){let O=J*P-b;for(let X=0;X<N;X++){let j=X*R-L;B[y]=j*x,B[f]=O*S,B[m]=D,c.push(B.x,B.y,B.z),B[y]=0,B[f]=0,B[m]=w>0?1:-1,h.push(B.x,B.y,B.z),d.push(X/v),d.push(1-J/_),U+=1}}for(let J=0;J<_;J++)for(let O=0;O<v;O++){let X=u+O+N*J,j=u+O+N*(J+1),W=u+(O+1)+N*(J+1),ae=u+(O+1)+N*J;l.push(X,j,ae),l.push(j,W,ae),G+=6}o.addGroup(p,G,E),p+=G,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Lr=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],g=0,y=[],f=n/2,m=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(p,2));function x(){let M=new H,T=new H,w=0,v=(t-e)/n;for(let _=0;_<=r;_++){let E=[],R=_/r,P=R*(t-e)+e;for(let L=0;L<=s;L++){let b=L/s,D=b*l+o,N=Math.sin(D),F=Math.cos(D);T.x=P*N,T.y=-R*n+f,T.z=P*F,d.push(T.x,T.y,T.z),M.set(N,v,F).normalize(),u.push(M.x,M.y,M.z),p.push(b,1-R),E.push(g++)}y.push(E)}for(let _=0;_<s;_++)for(let E=0;E<r;E++){let R=y[E][_],P=y[E+1][_],L=y[E+1][_+1],b=y[E][_+1];(e>0||E!==0)&&(h.push(R,P,b),w+=3),(t>0||E!==r-1)&&(h.push(P,L,b),w+=3)}c.addGroup(m,w,0),m+=w}function S(M){let T=g,w=new Te,v=new H,_=0,E=M===!0?e:t,R=M===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,f*R,0),u.push(0,R,0),p.push(.5,.5),g++;let P=g;for(let L=0;L<=s;L++){let D=L/s*l+o,N=Math.cos(D),F=Math.sin(D);v.x=E*F,v.y=f*R,v.z=E*N,d.push(v.x,v.y,v.z),u.push(0,R,0),w.x=N*.5+.5,w.y=F*.5*R+.5,p.push(w.x,w.y),g++}for(let L=0;L<s;L++){let b=T+L,D=P+L;M===!0?h.push(D,D+1,b):h.push(D+1,D,b),_+=3}c.addGroup(m,_,M===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Rl=class i extends _t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new H,M=new H,T=new H;for(let w=0;w<t.length;w+=3)p(t[w+0],S),p(t[w+1],M),p(t[w+2],T),l(S,M,T,x)}function l(x,S,M,T){let w=T+1,v=[];for(let _=0;_<=w;_++){v[_]=[];let E=x.clone().lerp(M,_/w),R=S.clone().lerp(M,_/w),P=w-_;for(let L=0;L<=P;L++)L===0&&_===w?v[_][L]=E:v[_][L]=E.clone().lerp(R,L/P)}for(let _=0;_<w;_++)for(let E=0;E<2*(w-_)-1;E++){let R=Math.floor(E/2);E%2===0?(u(v[_][R+1]),u(v[_+1][R]),u(v[_][R])):(u(v[_][R+1]),u(v[_+1][R+1]),u(v[_+1][R]))}}function c(x){let S=new H;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(x),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let x=new H;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let M=f(x)/2/Math.PI+.5,T=m(x)/Math.PI+.5;a.push(M,1-T)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){let S=a[x+0],M=a[x+2],T=a[x+4],w=Math.max(S,M,T),v=Math.min(S,M,T);w>.9&&v<.1&&(S<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function p(x,S){let M=x*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){let x=new H,S=new H,M=new H,T=new H,w=new Te,v=new Te,_=new Te;for(let E=0,R=0;E<r.length;E+=9,R+=6){x.set(r[E+0],r[E+1],r[E+2]),S.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),w.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),T.copy(x).add(S).add(M).divideScalar(3);let P=f(T);y(w,R+0,x,P),y(v,R+2,S,P),y(_,R+4,M,P)}}function y(x,S,M,T){T<0&&x.x===1&&(a[S]=x.x-1),M.x===0&&M.z===0&&(a[S]=T/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Te:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new Ze;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(xt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(xt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cl=class extends Ir{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var gf=new H,vf=new H,zu=new wh,Hu=new wh,Vu=new wh,Pl=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vf.subVectors(s[0],s[1]).add(s[0]),c=vf);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(gf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),f<1e-4&&(f=y),zu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,f),Hu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,f),Vu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,f)}else this.curveType==="catmullrom"&&(zu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Hu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Vu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(zu.calc(l),Hu.calc(l),Vu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Sg(i,e){let t=1-i;return t*t*e}function bg(i,e){return 2*(1-i)*i*e}function wg(i,e){return i*i*e}function xa(i,e,t,n){return Sg(i,e)+bg(i,t)+wg(i,n)}function Eg(i,e){let t=1-i;return t*t*t*e}function Tg(i,e){let t=1-i;return 3*t*t*i*e}function Ag(i,e){return 3*(1-i)*i*i*e}function Rg(i,e){return i*i*i*e}function _a(i,e,t,n,s){return Eg(i,e)+Tg(i,t)+Ag(i,n)+Rg(i,s)}var Da=class extends jn{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,s.x,r.x,a.x,o.x),_a(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends jn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,s.x,r.x,a.x,o.x),_a(e,s.y,r.y,a.y,o.y),_a(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends jn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends jn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends jn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(e,s.x,r.x,a.x),xa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends jn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(e,s.x,r.x,a.x),xa(e,s.y,r.y,a.y),xa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(xf(o,l.x,c.x,h.x,d.x),xf(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Yu=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Pl,CubicBezierCurve:Da,CubicBezierCurve3:Ll,EllipseCurve:Ir,LineCurve:Na,LineCurve3:Il,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Dl,SplineCurve:Ua}),Nl=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Oa=class extends Nl{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Na(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fa(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Da(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ir(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qi=class extends Oa{constructor(e){super(e),this.uuid=Hr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Oa().fromJSON(s))}return this}};function Cg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=cp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ng(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let p=i[u],g=i[u+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ka(r,a,t,o,l,c,0),a}function cp(i,e,t,n,s){let r;if(s===qg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=_f(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=_f(a/n|0,i[a],i[a+1],r);return r&&Dr(r,r.next)&&(za(r),r=r.next),r}function Xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Dr(t,t.next)||Qt(t.prev,t,t.next)===0)){if(za(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ka(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Bg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Lg(i,n,s,r):Pg(i)){e.push(l.i,i.i,c.i),za(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ig(Xs(i),e),ka(i,e,t,n,s,r,2)):a===2&&Dg(i,e,t,n,s,r):ka(Xs(i),e,t,n,s,r,1);break}}}function Pg(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&va(s,o,r,l,a,c,g.x,g.y)&&Qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Qt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(h,d,u),y=Math.max(o,l,c),f=Math.max(h,d,u),m=$u(p,g,e,t,n),x=$u(y,f,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=x;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&va(o,h,l,d,c,u,S.x,S.y)&&Qt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=y&&M.y>=g&&M.y<=f&&M!==s&&M!==a&&va(o,h,l,d,c,u,M.x,M.y)&&Qt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=p&&S.x<=y&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&va(o,h,l,d,c,u,S.x,S.y)&&Qt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=y&&M.y>=g&&M.y<=f&&M!==s&&M!==a&&va(o,h,l,d,c,u,M.x,M.y)&&Qt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ig(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Dr(n,s)&&hp(n,t,t.next,s)&&Ba(n,s)&&Ba(s,n)&&(e.push(n.i,t.i,s.i),za(t),za(t.next),t=i=s),t=t.next}while(t!==i);return Xs(t)}function Dg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vg(a,o)){let l=dp(a,o);a=Xs(a,a.next),l=Xs(l,l.next),ka(a,e,t,n,s,r,0),ka(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ng(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=cp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hg(c))}s.sort(Fg);for(let r=0;r<s.length;r++)t=Ug(s[r],t);return t}function Fg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ug(i,e){let t=Og(i,e);if(!t)return e;let n=dp(t,i);return Xs(n,n.next),Xs(t,t.next)}function Og(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Dr(i,t))return t;do{if(Dr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&up(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Ba(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&kg(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function kg(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function Bg(i,e,t,n){let s=i;do s.z===0&&(s.z=$u(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zg(s)}function zg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function $u(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function up(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function va(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&up(i,e,t,n,s,r,a,o)}function Vg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gg(i,e)&&(Ba(i,e)&&Ba(e,i)&&Wg(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||Dr(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Dr(i,e){return i.x===e.x&&i.y===e.y}function hp(i,e,t,n){let s=nl(Qt(i,e,t)),r=nl(Qt(i,e,n)),a=nl(Qt(t,n,i)),o=nl(Qt(t,n,e));return!!(s!==r&&a!==o||s===0&&tl(i,t,e)||r===0&&tl(i,n,e)||a===0&&tl(t,i,n)||o===0&&tl(t,e,n))}function tl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function nl(i){return i>0?1:i<0?-1:0}function Gg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ba(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function Wg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function dp(i,e){let t=Zu(i.i,i.x,i.y),n=Zu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _f(i,e,t,n){let s=Zu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ku=class{static triangulate(e,t,n=2){return Cg(e,t,n)}},Hs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];yf(e),Mf(n,e);let a=e.length;t.forEach(yf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Mf(n,t[l]);let o=Ku.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Mf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ms=class i extends _t{constructor(e=new Qi([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Xg,S,M=!1,T,w,v,_;if(m){S=m.getSpacedPoints(h),M=!0,u=!1;let V=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,V),w=new H,v=new H,_=new H}u||(f=0,p=0,g=0,y=0);let E=o.extractPoints(c),R=E.shape,P=E.holes;!Hs.isClockWise(R)&&(R=R.reverse());for(let V=0,$=P.length;V<$;V++){let Z=P[V];Hs.isClockWise(Z)&&(P[V]=Z.reverse())}function b(V){let Z=10000000000000001e-36,oe=V[0];for(let te=1;te<=V.length;te++){let Se=te%V.length,we=V[Se],ze=we.x-oe.x,Ue=we.y-oe.y,Ee=ze*ze+Ue*Ue,z=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(oe.x),Math.abs(oe.y)),vt=Z*z*z;if(Ee<=vt){V.splice(Se,1),te--;continue}oe=we}}b(R),P.forEach(b);let D=P.length,N=R;for(let V=0;V<D;V++){let $=P[V];R=R.concat($)}function F(V,$,Z){return $||et("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector($,Z)}let U=R.length;function G(V,$,Z){let oe,te,Se,we=V.x-$.x,ze=V.y-$.y,Ue=Z.x-V.x,Ee=Z.y-V.y,z=we*we+ze*ze,vt=we*Ee-ze*Ue;if(Math.abs(vt)>Number.EPSILON){let Ve=Math.sqrt(z),nt=Math.sqrt(Ue*Ue+Ee*Ee),ye=$.x-ze/Ve,rt=$.y+we/Ve,We=Z.x-Ee/nt,Ge=Z.y+Ue/nt,I=((We-ye)*Ee-(Ge-rt)*Ue)/(we*Ee-ze*Ue);oe=ye+we*I-V.x,te=rt+ze*I-V.y;let A=oe*oe+te*te;if(A<=2)return new Te(oe,te);Se=Math.sqrt(A/2)}else{let Ve=!1;we>Number.EPSILON?Ue>Number.EPSILON&&(Ve=!0):we<-Number.EPSILON?Ue<-Number.EPSILON&&(Ve=!0):Math.sign(ze)===Math.sign(Ee)&&(Ve=!0),Ve?(oe=-ze,te=we,Se=Math.sqrt(z)):(oe=we,te=ze,Se=Math.sqrt(z/2))}return new Te(oe/Se,te/Se)}let B=[];for(let V=0,$=N.length,Z=$-1,oe=V+1;V<$;V++,Z++,oe++)Z===$&&(Z=0),oe===$&&(oe=0),B[V]=G(N[V],N[Z],N[oe]);let J=[],O,X=B.concat();for(let V=0,$=D;V<$;V++){let Z=P[V];O=[];for(let oe=0,te=Z.length,Se=te-1,we=oe+1;oe<te;oe++,Se++,we++)Se===te&&(Se=0),we===te&&(we=0),O[oe]=G(Z[oe],Z[Se],Z[we]);J.push(O),X=X.concat(O)}let j;if(f===0)j=Hs.triangulateShape(N,P);else{let V=[],$=[];for(let Z=0;Z<f;Z++){let oe=Z/f,te=p*Math.cos(oe*Math.PI/2),Se=g*Math.sin(oe*Math.PI/2)+y;for(let we=0,ze=N.length;we<ze;we++){let Ue=F(N[we],B[we],Se);ue(Ue.x,Ue.y,-te),oe===0&&V.push(Ue)}for(let we=0,ze=D;we<ze;we++){let Ue=P[we];O=J[we];let Ee=[];for(let z=0,vt=Ue.length;z<vt;z++){let Ve=F(Ue[z],O[z],Se);ue(Ve.x,Ve.y,-te),oe===0&&Ee.push(Ve)}oe===0&&$.push(Ee)}}j=Hs.triangulateShape(V,$)}let W=j.length,ae=g+y;for(let V=0;V<U;V++){let $=u?F(R[V],X[V],ae):R[V];M?(v.copy(T.normals[0]).multiplyScalar($.x),w.copy(T.binormals[0]).multiplyScalar($.y),_.copy(S[0]).add(v).add(w),ue(_.x,_.y,_.z)):ue($.x,$.y,0)}for(let V=1;V<=h;V++)for(let $=0;$<U;$++){let Z=u?F(R[$],X[$],ae):R[$];M?(v.copy(T.normals[V]).multiplyScalar(Z.x),w.copy(T.binormals[V]).multiplyScalar(Z.y),_.copy(S[V]).add(v).add(w),ue(_.x,_.y,_.z)):ue(Z.x,Z.y,d/h*V)}for(let V=f-1;V>=0;V--){let $=V/f,Z=p*Math.cos($*Math.PI/2),oe=g*Math.sin($*Math.PI/2)+y;for(let te=0,Se=N.length;te<Se;te++){let we=F(N[te],B[te],oe);ue(we.x,we.y,d+Z)}for(let te=0,Se=P.length;te<Se;te++){let we=P[te];O=J[te];for(let ze=0,Ue=we.length;ze<Ue;ze++){let Ee=F(we[ze],O[ze],oe);M?ue(Ee.x,Ee.y+S[h-1].y,S[h-1].x+Z):ue(Ee.x,Ee.y,d+Z)}}}q(),ne();function q(){let V=s.length/3;if(u){let $=0,Z=U*$;for(let oe=0;oe<W;oe++){let te=j[oe];Me(te[2]+Z,te[1]+Z,te[0]+Z)}$=h+f*2,Z=U*$;for(let oe=0;oe<W;oe++){let te=j[oe];Me(te[0]+Z,te[1]+Z,te[2]+Z)}}else{for(let $=0;$<W;$++){let Z=j[$];Me(Z[2],Z[1],Z[0])}for(let $=0;$<W;$++){let Z=j[$];Me(Z[0]+U*h,Z[1]+U*h,Z[2]+U*h)}}n.addGroup(V,s.length/3-V,0)}function ne(){let V=s.length/3,$=0;ce(N,$),$+=N.length;for(let Z=0,oe=P.length;Z<oe;Z++){let te=P[Z];ce(te,$),$+=te.length}n.addGroup(V,s.length/3-V,1)}function ce(V,$){let Z=V.length;for(;--Z>=0;){let oe=Z,te=Z-1;te<0&&(te=V.length-1);for(let Se=0,we=h+f*2;Se<we;Se++){let ze=U*Se,Ue=U*(Se+1),Ee=$+oe+ze,z=$+te+ze,vt=$+te+Ue,Ve=$+oe+Ue;fe(Ee,z,vt,Ve)}}}function ue(V,$,Z){l.push(V),l.push($),l.push(Z)}function Me(V,$,Z){K(V),K($),K(Z);let oe=s.length/3,te=x.generateTopUV(n,s,oe-3,oe-2,oe-1);ie(te[0]),ie(te[1]),ie(te[2])}function fe(V,$,Z,oe){K(V),K($),K(oe),K($),K(Z),K(oe);let te=s.length/3,Se=x.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);ie(Se[0]),ie(Se[1]),ie(Se[3]),ie(Se[1]),ie(Se[2]),ie(Se[3])}function K(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function ie(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yu[s.type]().fromJSON(s)),new i(n,e.options)}},Xg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,a),new Te(o,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],y=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-d),new Te(u,1-g),new Te(y,1-m)]:[new Te(o,1-l),new Te(h,1-d),new Te(p,1-g),new Te(f,1-m)]}};function Yg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ha=class i extends Rl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var es=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],y=[],f=[];for(let m=0;m<h;m++){let x=m*u-a;for(let S=0;S<c;S++){let M=S*d-r;g.push(M,-x,0),y.push(0,0,1),f.push(S/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let S=x+c*m,M=x+c*(m+1),T=x+1+c*(m+1),w=x+1+c*m;p.push(S,M,w),p.push(M,T,w)}this.setIndex(p),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Sf(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Sf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=Qs(i[t]);for(let s in n)e[s]=n[s]}return e}function Sf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $g(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var fp={clone:Qs,merge:In},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=$g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fl=class extends lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ul=class extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ol=class extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function il(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends Ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qu:r=e,o=2*t-n;break;case Xu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qu:a=e,l=2*n-t;break;case Xu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),y=g*g,f=y*g,m=-u*f+2*u*y-u*g,x=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*g+1,S=(-1-p)*f+(1.5+p)*y+.5*g,M=p*f-p*y;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+x*a[c+T]+S*a[l+T]+M*a[d+T];return r}},Bl=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},zl=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hl=class extends Ss{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let y=a[c+g],f=a[l+g],m=p*u+g*2,x=d[m],S=d[m+1],M=e*u+g*2,T=h[M],w=h[M+1],v=jg(n,t,x,T,s);r[g]=pp(v,y,S,w,f)}return r}};function pp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Jg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=pp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Jg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wr(t,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wr(e.times,Array),values:wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),il(e.settings)&&(n.settings={inTangents:wr(e.settings.inTangents,Array),outTangents:wr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ya:t=this.InterpolantFactoryMethodDiscrete;break;case vl:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break;case Gu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return Gu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;il(this.settings)&&(bf(this.settings.inTangents,e),bf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;il(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&j0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ol,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,il(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function wf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=vl;var bs=class extends Qn{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ya;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="color";var Gl=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Gl.prototype.ValueTypeName="number";var Wl=class extends Ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ct.slerpFlat(r,0,a,c-o,a,c,l);return r}},Va=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Qn{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=ya;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};ql.prototype.ValueTypeName="vector";var Xl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mp=new Xl,Yl=class{constructor(e){this.manager=e!==void 0?e:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var sl=new H,rl=new ct,Ti=new H,vi=class extends gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sl,rl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(sl,rl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gs=new H,Ef=new Te,Tf=new Te,Un=class extends vi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,Tf),t.subVectors(Tf,Ef)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Nr=class extends vi{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ys=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Er=-90,Tr=1,Fr=class extends gi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Er,Tr,e,t);s.layers=this.layers,this.add(s);let r=new Un(Er,Tr,e,t);r.layers=this.layers,this.add(r);let a=new Un(Er,Tr,e,t);a.layers=this.layers,this.add(a);let o=new Un(Er,Tr,e,t);o.layers=this.layers,this.add(o);let l=new Un(Er,Tr,e,t);l.layers=this.layers,this.add(l);let c=new Un(Er,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$l=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",Qg=new RegExp("["+Th+"]","g"),Ah="[^"+Th+"]",ev="[^"+Th.replace("\\.","")+"]",tv=/((?:WC+[\/:])*)/.source.replace("WC",Ah),nv=/(WCOD+)?/.source.replace("WCOD",ev),iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),rv=new RegExp("^"+tv+nv+iv+sv+"$"),av=["material","materials","bones","map"],al=["__proto__","constructor","prototype"],Ju=class{constructor(e,t,n){let s=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(e){let t=rv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);av.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(al.includes(n)||al.includes(t.objectIndex)||al.includes(s)||al.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Ju;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QS=new Float32Array(1);var ju=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Ki=ov();function ov(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function lv(i){Math.abs(i)>65504&&Qe("DataUtils.toHalfFloat(): Value out of range."),i=xt(i,-65504,65504),Ki.floatView[0]=i;let e=Ki.uint32View[0],t=e>>23&511;return Ki.baseTable[t]+((e&8388607)>>Ki.shiftTable[t])}function cv(i){let e=i>>10;return Ki.uint32View[0]=Ki.mantissaTable[Ki.offsetTable[e]+(i&1023)]+Ki.exponentTable[e],Ki.floatView[0]}var Ga=class{static toHalfFloat(e){return lv(e)}static fromHalfFloat(e){return cv(e)}};function Rh(i,e,t,n){let s=uv(n);switch(t){case gh:return i*e;case ns:return i*e/s.components*s.byteLength;case Ql:return i*e/s.components*s.byteLength;case Vn:return i*e*2/s.components*s.byteLength;case ec:return i*e*2/s.components*s.byteLength;case vh:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case js:return i*e*4/s.components*s.byteLength;case Za:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ja:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(i,8)*Math.max(e,8)/2;case rc:case ac:case lc:case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oc:case Qa:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case eo:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uv(i){switch(i){case bn:case Ya:return{byteLength:1,components:1};case zr:case $a:case hn:return{byteLength:2,components:1};case Jl:case jl:return{byteLength:2,components:4};case xi:case Kl:case rn:return{byteLength:4,components:1};case ph:case mh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Op(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dv(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let y=u[p],f=u[g];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++p,u[p]=f)}u.length=p+1;for(let g=0,y=u.length;g<y;g++){let f=u[g];i.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pv=`#ifdef USE_ALPHAHASH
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
#endif`,mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_v=`#ifdef USE_AOMAP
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
#endif`,yv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mv=`#ifdef USE_BATCHING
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
#endif`,Sv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tv=`#ifdef USE_IRIDESCENCE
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
#endif`,Av=`#ifdef USE_BUMPMAP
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
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Uv=`#define PI 3.141592653589793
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
} // validated`,Ov=`vec3 transformedNormal = objectNormal;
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
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qv=`#ifdef USE_GRADIENTMAP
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
}`,ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sx=`#ifdef USE_ANISOTROPY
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
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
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
#endif`,ux=`uniform sampler2D dfgLUT;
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
}`,hx=`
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sx=`#if defined( USE_POINTS_UV )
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
#endif`,bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`#ifdef USE_MORPHTARGETS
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
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fx=`#ifdef USE_NORMALMAP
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
#endif`,Ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jx=`float getShadowMask() {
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
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,e_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform float backgroundBlurriness;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`#include <common>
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
}`,__=`#if DEPTH_PACKING == 3200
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
}`,y_=`#define DISTANCE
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
}`,M_=`#define DISTANCE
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define MATCAP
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
}`,L_=`#define MATCAP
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
}`,I_=`#define NORMAL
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
}`,D_=`#define NORMAL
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
}`,N_=`#define PHONG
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
}`,F_=`#define PHONG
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
}`,U_=`#define STANDARD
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
}`,O_=`#define STANDARD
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
}`,k_=`#define TOON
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
}`,B_=`#define TOON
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
}`,z_=`uniform float size;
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
}`,H_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,G_=`uniform vec3 color;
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
}`,W_=`uniform float rotation;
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
}`,q_=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:fv,alphahash_pars_fragment:pv,alphamap_fragment:mv,alphamap_pars_fragment:gv,alphatest_fragment:vv,alphatest_pars_fragment:xv,aomap_fragment:_v,aomap_pars_fragment:yv,batching_pars_vertex:Mv,batching_vertex:Sv,begin_vertex:bv,beginnormal_vertex:wv,bsdfs:Ev,iridescence_fragment:Tv,bumpmap_pars_fragment:Av,clipping_planes_fragment:Rv,clipping_planes_pars_fragment:Cv,clipping_planes_pars_vertex:Pv,clipping_planes_vertex:Lv,color_fragment:Iv,color_pars_fragment:Dv,color_pars_vertex:Nv,color_vertex:Fv,common:Uv,defaultnormal_vertex:Ov,displacementmap_pars_vertex:kv,displacementmap_vertex:Bv,emissivemap_fragment:zv,emissivemap_pars_fragment:Hv,colorspace_fragment:Vv,colorspace_pars_fragment:Gv,envmap_fragment:Wv,envmap_common_pars_fragment:qv,envmap_pars_fragment:Xv,envmap_pars_vertex:Yv,envmap_physical_pars_fragment:sx,envmap_vertex:$v,fog_vertex:Zv,fog_pars_vertex:Kv,fog_fragment:Jv,fog_pars_fragment:jv,gradientmap_pars_fragment:Qv,lightmap_pars_fragment:ex,lights_lambert_fragment:tx,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:rx,lights_toon_pars_fragment:ax,lights_phong_fragment:ox,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:ux,lights_fragment_begin:hx,lights_fragment_maps:dx,lights_fragment_end:fx,lightprobes_pars_fragment:px,logdepthbuf_fragment:mx,logdepthbuf_pars_fragment:gx,logdepthbuf_pars_vertex:vx,logdepthbuf_vertex:xx,map_fragment:_x,map_pars_fragment:yx,map_particle_fragment:Mx,map_particle_pars_fragment:Sx,metalnessmap_fragment:bx,metalnessmap_pars_fragment:wx,morphinstance_vertex:Ex,morphcolor_vertex:Tx,morphnormal_vertex:Ax,morphtarget_pars_vertex:Rx,morphtarget_vertex:Cx,normal_fragment_begin:Px,normal_fragment_maps:Lx,normal_pars_fragment:Ix,normal_pars_vertex:Dx,normal_vertex:Nx,normalmap_pars_fragment:Fx,clearcoat_normal_fragment_begin:Ux,clearcoat_normal_fragment_maps:Ox,clearcoat_pars_fragment:kx,iridescence_pars_fragment:Bx,opaque_fragment:zx,packing:Hx,premultiplied_alpha_fragment:Vx,project_vertex:Gx,dithering_fragment:Wx,dithering_pars_fragment:qx,roughnessmap_fragment:Xx,roughnessmap_pars_fragment:Yx,shadowmap_pars_fragment:$x,shadowmap_pars_vertex:Zx,shadowmap_vertex:Kx,shadowmask_pars_fragment:Jx,skinbase_vertex:jx,skinning_pars_vertex:Qx,skinning_vertex:e_,skinnormal_vertex:t_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:s_,tonemapping_pars_fragment:r_,transmission_fragment:a_,transmission_pars_fragment:o_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:u_,worldpos_vertex:h_,background_vert:d_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:v_,depth_vert:x_,depth_frag:__,distance_vert:y_,distance_frag:M_,equirect_vert:S_,equirect_frag:b_,linedashed_vert:w_,linedashed_frag:E_,meshbasic_vert:T_,meshbasic_frag:A_,meshlambert_vert:R_,meshlambert_frag:C_,meshmatcap_vert:P_,meshmatcap_frag:L_,meshnormal_vert:I_,meshnormal_frag:D_,meshphong_vert:N_,meshphong_frag:F_,meshphysical_vert:U_,meshphysical_frag:O_,meshtoon_vert:k_,meshtoon_frag:B_,points_vert:z_,points_frag:H_,shadow_vert:V_,shadow_frag:G_,sprite_vert:W_,sprite_frag:q_},so=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ys(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:$s});r.uniforms.tEquirect.value=t;let a=new pt(s,r),o=t.minFilter;return t.minFilter===Sn&&(t.minFilter=Ot),new Fr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Nc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new pt(new ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ts||e.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fc(i,e,t){return new so(i,{minFilter:Sn,generateMipmaps:e,type:hn,colorSpace:Vs,depthBuffer:t})}function Gr(i,e,t){return new lt({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:kn,blending:$s,depthTest:!1,depthWrite:!1})}function gp(i){return Gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vp(i){return Gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var X_=256,xp=256,Y_=512,Lh=class{constructor(e){this._cubeMapGenerator=new Nc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Lc(6/r),16),X_),o=Math.min(2*a,xp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fc(a,!1,!1),n.texture.minFilter=Ot);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=$_());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ts||e.mapping===Ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Lc(s),xp),Y_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function $_(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Fi={basic:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:In([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:In([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ct(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:In([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:In([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:In([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:In([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:In([Be.common,Be.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:In([Be.lights,Be.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Fi.physical={uniforms:In([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Ic={r:0,b:0,g:0},Z_=new Ze,kp=new ot;kp.set(-1,0,0,0,1,0,0,0,1);function K_(i,e,t,n,s,r){let a=new Ct(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,g=null;function y(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let v=w.mapping;(v===ts||v===Ts||v===qa||v===Xa)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(T):w=e.get(w)}return w}function f(T){let w=T.background,v=p.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(T,v));let _=T.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==_){let E=w.image;if(!(E&&(w.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;g===null&&(g=new Lh(i)),v.renderTarget=g.fromTexture(w,_,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function m(T){let w=!1,v=y(T);v===null?S(a,o):v&&v.isColor&&(S(v,1),w=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,w){let v=y(w);v&&v.isCubeTexture?(c===void 0&&(c=new pt(new ys(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Qs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kp),c.material.toneMapped=Mt.getTransfer(v.colorSpace)!==Ut,(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new pt(new es(2,2),new lt({name:"BackgroundMaterial",uniforms:Qs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(v.colorSpace)!==Ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,w){T.getRGB(Ic,Eh(i)),t.buffers.color.setClear(Ic.r,Ic.g,Ic.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:m,addToRenderList:x,dispose:M}}function J_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,L,b,D,N){let F=!1,U=d(P,D,b,L);r!==U&&(r=U,c(r.object)),F=p(P,D,b,N),F&&g(P,D,b,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,M(P,L,b,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,L,b,D){let N=D.wireframe===!0,F=n[L.id];F===void 0&&(F={},n[L.id]=F);let U=P.isInstancedMesh===!0?P.id:0,G=F[U];G===void 0&&(G={},F[U]=G);let B=G[b.id];B===void 0&&(B={},G[b.id]=B);let J=B[N];return J===void 0&&(J=u(l()),B[N]=J),J}function u(P){let L=[],b=[],D=[];for(let N=0;N<t;N++)L[N]=0,b[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:b,attributeDivisors:D,object:P,attributes:{},index:null}}function p(P,L,b,D){let N=r.attributes,F=L.attributes,U=0,G=b.getAttributes();for(let B in G)if(G[B].location>=0){let O=N[B],X=F[B];if(X===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),O===void 0||O.attribute!==X||X&&O.data!==X.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function g(P,L,b,D){let N={},F=L.attributes,U=0,G=b.getAttributes();for(let B in G)if(G[B].location>=0){let O=F[B];O===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(O=P.instanceColor));let X={};X.attribute=O,O&&O.data&&(X.data=O.data),N[B]=X,U++}r.attributes=N,r.attributesNum=U,r.index=D}function y(){let P=r.newAttributes;for(let L=0,b=P.length;L<b;L++)P[L]=0}function f(P){m(P,0)}function m(P,L){let b=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;b[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),N[P]!==L&&(i.vertexAttribDivisor(P,L),N[P]=L)}function x(){let P=r.newAttributes,L=r.enabledAttributes;for(let b=0,D=L.length;b<D;b++)L[b]!==P[b]&&(i.disableVertexAttribArray(b),L[b]=0)}function S(P,L,b,D,N,F,U){U===!0?i.vertexAttribIPointer(P,L,b,N,F):i.vertexAttribPointer(P,L,b,D,N,F)}function M(P,L,b,D){y();let N=D.attributes,F=b.getAttributes(),U=L.defaultAttributeValues;for(let G in F){let B=F[G];if(B.location>=0){let J=N[G];if(J===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let O=J.normalized,X=J.itemSize,j=e.get(J);if(j===void 0)continue;let W=j.buffer,ae=j.type,q=j.bytesPerElement,ne=ae===i.INT||ae===i.UNSIGNED_INT||J.gpuType===Kl;if(J.isInterleavedBufferAttribute){let ce=J.data,ue=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Me=J.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let fe=0;fe<B.locationSize;fe++)m(B.location+fe,ce.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let fe=0;fe<B.locationSize;fe++)f(B.location+fe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let fe=0;fe<B.locationSize;fe++)S(B.location+fe,X/B.locationSize,ae,O,ue*q,(Me+X/B.locationSize*fe)*q,ne)}else{if(J.isInstancedBufferAttribute){for(let ce=0;ce<B.locationSize;ce++)m(B.location+ce,J.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ce=0;ce<B.locationSize;ce++)f(B.location+ce);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ce=0;ce<B.locationSize;ce++)S(B.location+ce,X/B.locationSize,ae,O,X*q,X/B.locationSize*ce*q,ne)}}else if(U!==void 0){let O=U[G];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(B.location,O);break;case 3:i.vertexAttrib3fv(B.location,O);break;case 4:i.vertexAttrib4fv(B.location,O);break;default:i.vertexAttrib1fv(B.location,O)}}}}x()}function T(){E();for(let P in n){let L=n[P];for(let b in L){let D=L[b];for(let N in D){let F=D[N];for(let U in F)h(F[U].object),delete F[U];delete D[N]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let b in L){let D=L[b];for(let N in D){let F=D[N];for(let U in F)h(F[U].object),delete F[U];delete D[N]}}delete n[P.id]}function v(P){for(let L in n){let b=n[L];for(let D in b){let N=b[D];if(N[P.id]===void 0)continue;let F=N[P.id];for(let U in F)h(F[U].object),delete F[U];delete N[P.id]}}}function _(P){for(let L in n){let b=n[L],D=P.isInstancedMesh===!0?P.id:0,N=b[D];if(N!==void 0){for(let F in N){let U=N[F];for(let G in U)h(U[G].object),delete U[G];delete N[F]}delete b[D],Object.keys(b).length===0&&delete n[L]}}}function E(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:f,disableUnusedAttributes:x}}function j_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Q_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Tn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==bn&&v!==rn&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:w}}function ey(i){let e=this,t=null,n=0,s=!1,r=!1,a=new mi,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let x=r?0:n,S=x*4,M=m.clippingState||null;l.value=M,M=h(g,u,S,p);for(let T=0;T!==S;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let m=p+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let S=0,M=p;S!==y;++S,M+=4)a.copy(d[S]).applyMatrix4(x,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var _p=256,ty=3,ny=20,Bp=256,zp=16,iy=3,sy=new H,ry=new Ct,Uc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=sy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(ry));let f=new Fr(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_p,Lc(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Ts?this._setSize(e.image.length===0?_p:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fc(e,!1,!1),n=Math.log2(e)-ty;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ay(),this._integrationMaterial=oy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-iy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ly());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ay(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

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
	`)}function oy(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zp}},`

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
	`)}function ly(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ny}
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
	`)}function cy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===qa||p===Xa)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new so(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===qa||p===Xa,y=p===ts||p===Ts;if(g||y){let f=t.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Uc(i)),f=g?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let x=u.image;return g&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new Uc(i)),f=g?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===qa?u.mapping=ts:p===Xa&&(u.mapping=Ts),u}function l(u){let p=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function uy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ri("WebGLRenderer: "+n+" extension not supported."),s}}}function hy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let f in y)e.update(y[f],i.ARRAY_BUFFER)}function d(g){let y=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let x=y!==null?y.count:f.count-1,S=f.count>=65535?Aa:Ta,M=new S(Math.ceil(x/3)*6,1),T=M.array;if(y!==null){let v=y.array;m=y.version;for(let _=0,E=0;_<x;_+=3){let R=v[_+0],P=v[_+1],L=v[_+2];T[E++]=R,T[E++]=P,T[E++]=P,T[E++]=L,T[E++]=L,T[E++]=R}}else{m=f.version;for(let v=0,_=0;v<x;v+=3){let E=v+0,R=v+1,P=v+2;T[_++]=E,T[_++]=R,T[_++]=R,T[_++]=P,T[_++]=P,T[_++]=E}}M.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,M)}function u(g){let y=r.get(g);if(y){let f=g.index;f!==null&&y.version<f.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function dy(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let y=0;for(let f=0;f<p;f++)y+=u[f];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function py(i,e,t){let n=new WeakMap,s=new Je;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let E=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*T*4*d),v=new Gs(w,M,T,d);v.type=rn,v.needsUpdate=!0;let _=S*4;for(let R=0;R<d;R++){let P=f[R],L=m[R],b=x[R],D=M*T*4*R;for(let N=0;N<P.count;N++){let F=N*_;p===!0&&(s.fromBufferAttribute(P,N),w[D+F+0]=s.x,w[D+F+1]=s.y,w[D+F+2]=s.z,w[D+F+3]=0),g===!0&&(s.fromBufferAttribute(L,N),w[D+F+4]=s.x,w[D+F+5]=s.y,w[D+F+6]=s.z,w[D+F+7]=0),y===!0&&(s.fromBufferAttribute(b,N),w[D+F+8]=s.x,w[D+F+9]=s.y,w[D+F+10]=s.z,w[D+F+11]=b.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new Te(M,T)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function my(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var gy={[rh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[hh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function vy(i,e,t,n,s,r){let a=new zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _t;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let d=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pt(h,d),p=new Nr(-1,1,1,-1,0,1),g=null,y=null,f=!1,m,x=null,S=[],M=!1,T=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let _=0;_<S.length;_++){let E=S[_];E.setSize&&E.setSize(w,v)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;let v=a.width,_=a.height;S.length>0&&o===null&&(o=new zt(v,_,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new zt(v,_,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&S.some(R=>R.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Jn(v,_),r===!0&&(c.format=Di,c.type=Js)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let R=0;R<S.length;R++){let P=S[R];P.setSize&&P.setSize(v,_),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,v){if(f||w.toneMapping===ri&&S.length===0)return!1;if(x=v,v!==null){let _=v.width,E=v.height;(a.width!==_||a.height!==E)&&this.setSize(_,E)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=ri,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,f=!0;let v=performance.now(),_=(v-T)/1e3;T=v;let E=a,R=o;for(let P=0;P<S.length;P++){let L=S[P];L.enabled!==!1&&(L.render(w,R,E,_),L.needsSwap!==!1&&(E=R,R=R===o?l:o))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,d.defines={},Mt.getTransfer(g)===Ut&&(d.defines.SRGB_TRANSFER="");let P=gy[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,w.setRenderTarget(x),w.render(u,p),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Hp=new mn,Vp=new Jn(1,1),Gp=new Ia(1),Wp=new Gs,qp=new Ml,Xp=new Pa,yp=[],Mp=[],Sp=new Float32Array(16),bp=new Float32Array(9),wp=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yp[s];if(r===void 0&&(r=new Float32Array(s),yp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kc(i,e){let t=Mp[e];t===void 0&&(t=new Int32Array(e),Mp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;wp.set(n),i.uniformMatrix2fv(this.addr,!1,wp),vn(t,n)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;bp.set(n),i.uniformMatrix3fv(this.addr,!1,bp),vn(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Sp.set(n),i.uniformMatrix4fv(this.addr,!1,Sp),vn(t,n)}}function Ey(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function Cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function Bc(i){return i.version===0&&(i.compareFunction=Mh,i.needsUpdate=!0),i}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bc(Vp):r=Hp,t.setTexture2D(e||r,s)}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qp,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bc(Gp):r=Xp,t.setTextureCube(e||r,s)}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wp,s)}function Oy(i){switch(i){case 5126:return xy;case 35664:return _y;case 35665:return yy;case 35666:return My;case 35674:return Sy;case 35675:return by;case 35676:return wy;case 5124:case 35670:return Ey;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Py;case 36295:return Ly;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Uy}}function ky(i,e){i.uniform1fv(this.addr,e)}function By(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function zy(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function Hy(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function Vy(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gy(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wy(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qy(i,e){i.uniform1iv(this.addr,e)}function Xy(i,e){i.uniform2iv(this.addr,e)}function Yy(i,e){i.uniform3iv(this.addr,e)}function $y(i,e){i.uniform4iv(this.addr,e)}function Zy(i,e){i.uniform1uiv(this.addr,e)}function Ky(i,e){i.uniform2uiv(this.addr,e)}function Jy(i,e){i.uniform3uiv(this.addr,e)}function jy(i,e){i.uniform4uiv(this.addr,e)}function Qy(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bc(Vp):a=Hp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function e1(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qp,r[a])}function t1(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Bc(Gp):a=Xp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function n1(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wp,r[a])}function i1(i){switch(i){case 5126:return ky;case 35664:return By;case 35665:return zy;case 35666:return Hy;case 35674:return Vy;case 35675:return Gy;case 35676:return Wy;case 5124:case 35670:return qy;case 35667:case 35671:return Xy;case 35668:case 35672:return Yy;case 35669:case 35673:return $y;case 5125:return Zy;case 36294:return Ky;case 36295:return Jy;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return n1}}var Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Oy(t.type)}},Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i1(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function Ep(i,e){i.seq.push(e),i.map[e.id]=e}function s1(i,e,t){let n=i.name,s=n.length;for(Ch.lastIndex=0;;){let r=Ch.exec(n),a=Ch.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ep(t,c===void 0?new Ih(o,i,e):new Dh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Nh(o),Ep(t,d)),t=d}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);s1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Tp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var r1=37297,a1=0;function o1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ap=new ot;function l1(i){Mt._getMatrix(Ap,Mt.workingColorSpace,i);let e=`mat3( ${Ap.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Ma:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+o1(i.getShaderSource(e),o)}else return r}function c1(i,e){let t=l1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u1={[rh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[lh]:"ACESFilmic",[uh]:"AgX",[hh]:"Neutral",[ch]:"Custom"};function h1(i,e){let t=u1[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new H;function d1(){Mt.getLuminanceCoefficients(Dc);let i=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function p1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function io(i){return i!==""}function Cp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(g1,v1)}function v1(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fh(t)}var x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lp(i){return i.replace(x1,_1)}function _1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ip(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var y1={[Wa]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function M1(i){return y1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S1={[Ts]:"ENVMAP_MODE_REFRACTION"};function b1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w1={[sh]:"ENVMAP_BLENDING_MULTIPLY",[Xf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function E1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w1[i.combine]||"ENVMAP_BLENDING_NONE"}function T1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=M1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=b1(t),d=E1(t),u=f1(t),p=p1(r),g=s.createProgram(),y,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(io).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(io).join(`
`),f.length>0&&(f+=`
`)):(y=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),f=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?mt.tonemapping_pars_fragment:"",t.toneMapping!==ri?h1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,c1("linearToOutputTexel",t.outputColorSpace),d1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),a=Fh(a),a=Cp(a,t),a=Pp(a,t),o=Fh(o),o=Cp(o,t),o=Pp(o,t),a=Lp(a),o=Lp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===ai?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ai?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=m+y+a,S=m+f+o,M=Tp(s,s.VERTEX_SHADER,x),T=Tp(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(M)||"",b=s.getShaderInfoLog(T)||"",D=P.trim(),N=L.trim(),F=b.trim(),U=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let B=Rp(s,M,"vertex"),J=Rp(s,T,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+B+`
`+J)}else D!==""?Qe("WebGLProgram: Program Info Log:",D):(N===""||F==="")&&(G=!1);G&&(R.diagnostics={runnable:U,programLog:D,vertexShader:{log:N,prefix:y},fragmentShader:{log:F,prefix:f}})}s.deleteShader(M),s.deleteShader(T),v=new Vr(s,g),_=m1(s,g)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,r1)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var A1=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oh(e),t.set(e,n)),n}},Oh=class{constructor(e){this.id=A1++,this.code=e,this.usedTimes=0}};function R1(i){return i===Vn||i===Qa||i===eo}function C1(i,e,t,n,s,r){let a=new wa,o=new Uh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,_,E,R,P,L){let b=R.fog,D=P.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||N,F),G=u[v.type],B=n.precision;v.precision!==null&&(B=n.getMaxPrecision(v.precision),B!==v.precision&&Qe("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,O=J!==void 0?J.length:0,X=0;D.morphAttributes.position!==void 0&&(X=1),D.morphAttributes.normal!==void 0&&(X=2),D.morphAttributes.color!==void 0&&(X=3);let j,W,ae,q;if(G){let De=Fi[G];j=De.vertexShader,W=De.fragmentShader}else{j=v.vertexShader,W=v.fragmentShader;let De=o.getVertexShaderStage(v),ht=o.getFragmentShaderStage(v);o.update(v,De,ht),ae=De.id,q=ht.id}let ne=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),ue=P.isInstancedMesh===!0,Me=P.isBatchedMesh===!0,fe=!!v.map,K=!!v.matcap,ie=!!U,V=ie&&U.isPMREMTexture===!0,$=!!v.aoMap,Z=!!v.lightMap,oe=!!v.bumpMap&&v.wireframe===!1,te=!!v.normalMap,Se=!!v.displacementMap,we=!!v.emissiveMap,ze=!!v.metalnessMap,Ue=!!v.roughnessMap,Ee=v.anisotropy>0,z=v.clearcoat>0,vt=v.diffuseRoughness>0,Ve=v.dispersion>0,nt=v.retroreflectivity>0,ye=v.iridescence>0,rt=v.sheen>0,We=v.transmission>0,Ge=Ee&&!!v.anisotropyMap,I=z&&!!v.clearcoatMap,A=z&&!!v.clearcoatNormalMap,Q=z&&!!v.clearcoatRoughnessMap,pe=vt&&!!v.diffuseRoughnessMap,ve=ye&&!!v.iridescenceMap,Pe=ye&&!!v.iridescenceThicknessMap,Ie=rt&&!!v.sheenColorMap,de=rt&&!!v.sheenRoughnessMap,re=!!v.specularMap,xe=!!v.specularColorMap,Oe=!!v.specularIntensityMap,k=We&&!!v.transmissionMap,he=We&&!!v.thicknessMap,me=!!v.gradientMap,be=!!v.alphaMap,Ce=v.alphaTest>0,Re=!!v.alphaHash,qe=!!v.extensions,_e=ri;v.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(_e=i.toneMapping);let ut=V?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,$e={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:j,fragmentShader:W,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:Me,batchingColor:Me&&P._colorsTexture!==null,instancing:ue,instancingColor:ue&&P.instanceColor!==null,instancingMorph:ue&&P.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:fe,matcap:K,envMap:ie,envMapMode:ie&&U.mapping,envMapPMREM:V,envMapMaxLod:V?ut.length-1:null,envMapSize:V?ut[0].width:null,aoMap:$,lightMap:Z,bumpMap:oe,normalMap:te,displacementMap:Se,emissiveMap:we,normalMapObjectSpace:te&&v.normalMapType===Kf,normalMapTangentSpace:te&&v.normalMapType===xh,packedNormalMap:te&&v.normalMapType===xh&&R1(v.normalMap.format),metalnessMap:ze,roughnessMap:Ue,anisotropy:Ee,anisotropyMap:Ge,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:Q,diffuseRoughness:vt,diffuseRoughnessMap:pe,dispersion:Ve,retroreflection:nt,iridescence:ye,iridescenceMap:ve,iridescenceThicknessMap:Pe,sheen:rt,sheenColorMap:Ie,sheenRoughnessMap:de,specularMap:re,specularColorMap:xe,specularIntensityMap:Oe,transmission:We,transmissionMap:k,thicknessMap:he,gradientMap:me,opaque:v.transparent===!1&&v.blending===Or&&v.alphaToCoverage===!1,alphaMap:be,alphaTest:Ce,alphaHash:Re,combine:v.combine,mapUv:fe&&p(v.map.channel),aoMapUv:$&&p(v.aoMap.channel),lightMapUv:Z&&p(v.lightMap.channel),bumpMapUv:oe&&p(v.bumpMap.channel),normalMapUv:te&&p(v.normalMap.channel),displacementMapUv:Se&&p(v.displacementMap.channel),emissiveMapUv:we&&p(v.emissiveMap.channel),metalnessMapUv:ze&&p(v.metalnessMap.channel),roughnessMapUv:Ue&&p(v.roughnessMap.channel),anisotropyMapUv:Ge&&p(v.anisotropyMap.channel),clearcoatMapUv:I&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:de&&p(v.sheenRoughnessMap.channel),specularMapUv:re&&p(v.specularMap.channel),specularColorMapUv:xe&&p(v.specularColorMap.channel),specularIntensityMapUv:Oe&&p(v.specularIntensityMap.channel),transmissionMapUv:k&&p(v.transmissionMap.channel),thicknessMapUv:he&&p(v.thicknessMap.channel),alphaMapUv:be&&p(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(te||Ee),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(fe||be),fog:!!b,useFog:v.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:X,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:fe&&v.map.isVideoTexture===!0&&Mt.getTransfer(v.map.colorSpace)===Ut,decodeVideoTextureEmissive:we&&v.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(v.emissiveMap.colorSpace)===Ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Kt,flipSided:v.side===kn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function y(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let E in v.defines)_.push(E),_.push(v.defines[E]);return v.isRawShaderMaterial===!1&&(f(_,v),m(_,v)),_.push(v.customProgramCacheKey),_.join()}function f(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function m(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let _=u[v.type],E;if(_){let R=Fi[_];E=fp.clone(R.uniforms)}else E=v.uniforms;return E}function S(v,_){let E=h.get(_);return E!==void 0?++E.usedTimes:(E=new T1(i,_,v,s),c.push(E),h.set(_,E)),E}function M(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function P1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function L1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Np(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,y,f,m){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:m},i[e]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=g,x.materialVariant=a(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=f,x.group=m),e++,x}function l(u,p,g,y,f,m,x){x.reversedDepth===!0&&(f=-f);let S=o(u,p,g,y,f,m);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(u,p,g,y,f,m){let x=o(u,p,g,y,f,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,p){t.length>1&&t.sort(u||L1),n.length>1&&n.sort(p||Dp),s.length>1&&s.sort(p||Dp)}function d(){for(let u=e,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function I1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Np,i.set(n,[a])):s>=r.length?(a=new Np,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function D1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ct};break;case"SpotLight":t={position:new H,direction:new H,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function N1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F1=0;function U1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function O1(i){let e=new D1,t=N1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Ze,a=new Ze;function o(c){let h=0,d=0,u=0,p=0,g=0,y=0,f=0,m=0,x=0,S=0,M=0,T=0,w=0,v=0,_=0,E=0;c.sort(U1);for(let P=0,L=c.length;P<L;P++){let b=c[P],D=b.color,N=b.intensity,F=b.distance,U=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Vn?U=b.shadow.map.texture:U=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=D.r*N,d+=D.g*N,u+=D.b*N;else if(b.isSunLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let B=b.shadow,J=t.get(b);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=U;let O=B.getViewportCount();for(let X=0;X<O;X++)n.sunShadowMatrix[y+X]=B.getMatrix(X),n.sunShadowCascade[y+X]=B._cascadeData[X];y+=O,g++}n.sun[p]=G,p++}else if(b.isDirectionalLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let B=b.shadow,J=t.get(b);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=b.shadow.matrix,T++}n.directional[f]=G,f++}else if(b.isSpotLight){let G=e.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(D).multiplyScalar(N),G.distance=F,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,n.spot[x]=G;let B=b.shadow;if(b.map&&(n.spotLightMap[_]=b.map,_++,B.updateMatrices(b),b.castShadow&&E++),n.spotLightMatrix[x]=B.matrix,b.castShadow){let J=t.get(b);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=U,v++}x++}else if(b.isRectAreaLight){let G=e.get(b);G.color.copy(D).multiplyScalar(N),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),n.rectArea[S]=G,S++}else if(b.isPointLight){let G=e.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){let B=b.shadow,J=t.get(b);J.shadowIntensity=B.intensity,J.shadowBias=B.bias,J.shadowNormalBias=B.normalBias,J.shadowRadius=B.radius,J.shadowMapSize=B.mapSize,J.shadowCameraNear=B.camera.near,J.shadowCameraFar=B.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=b.shadow.matrix,w++}n.point[m]=G,m++}else if(b.isHemisphereLight){let G=e.get(b);G.skyColor.copy(b.color).multiplyScalar(N),G.groundColor.copy(b.groundColor).multiplyScalar(N),n.hemi[M]=G,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==p||R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==S||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==w||R.numSpotShadows!==v||R.numSpotMaps!==_)&&(n.sun.length=p,n.directional.length=f,n.spot.length=x,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-E,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=E,R.sunLength=p,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=S,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=w,R.numSpotShadows=v,R.numSpotMaps=_,n.version=F1++)}function l(c,h){let d=0,u=0,p=0,g=0,y=0,f=0,m=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let M=c[x];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function Fp(i){let e=new O1(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function k1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fp(i),e.set(s,[o])):r>=a.length?(o=new Fp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`,H1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],V1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Up=new Ze,no=new H,Ph=new H;function G1(i,e,t){let n=new Ws,s=new Te,r=new Te,a=new Je,o=new Ul,l=new Ol,c={},h=t.maxTextureSize,d={[Es]:kn,[kn]:Es,[Kt]:Kt},u=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:B1,fragmentShader:z1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new pt(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let m=this.type;this.render=function(w,v,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Cf&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wa);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending($s),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let b=m!==this.type;b&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=w.length;D<N;D++){let F=w[D],U=F.shadow;if(U===void 0){Qe("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();s.multiply(G),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,U.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||b===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ur){if(F.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new zt(s.x,s.y,{format:Vn,type:hn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new Jn(s.x,s.y,rn),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=Ci,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Tt,U.map.depthTexture.magFilter=Tt}else F.isPointLight?(U.map=new so(s.x),U.map.depthTexture=new Ia(s.x,xi)):(U.map=new zt(s.x,s.y),U.map.depthTexture=new Jn(s.x,s.y,xi)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=Ci,this.type===Wa?(U.map.depthTexture.compareFunction=B?yh:_h,U.map.depthTexture.minFilter=Ot,U.map.depthTexture.magFilter=Ot):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Tt,U.map.depthTexture.magFilter=Tt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let J=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,_);let O=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:_.layers;for(let X=0;X<J;X++){let j=U.getCamera(X);if(F.isPointLight){let W=U.camera,ae=U.matrix,q=F.distance||W.far;q!==W.far&&(W.far=q,W.updateProjectionMatrix()),no.setFromMatrixPosition(F.matrixWorld),W.position.copy(no),Ph.copy(W.position),Ph.add(H1[X]),W.up.copy(V1[X]),W.lookAt(Ph),W.updateMatrixWorld(),ae.makeTranslation(-no.x,-no.y,-no.z),Up.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Up,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,X),i.clear();else{X===0&&(i.setRenderTarget(U.map),i.clear());let W=U.getViewport(X);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),L.viewport(a)}n=U.getFrustum(X),M(v,_,j,F,O,this.type)}U.isPointLightShadow!==!0&&this.type===Ur&&x(U,_),U.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(E,R,P)};function x(w,v){let _=e.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new zt(s.x,s.y,{format:Vn,type:hn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,_,u,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,_,p,y,null)}function S(w,v,_,E){let R=null,P=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)R=P;else if(R=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=R.uuid,b=v.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let N=D[b];N===void 0&&(N=R.clone(),D[b]=N,v.addEventListener("dispose",T)),R=N}if(R.visible=v.visible,R.wireframe=v.wireframe,E===Ur?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=_}return R}function M(w,v,_,E,R,P){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Ur)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let D=e.update(w),N=w.material;if(Array.isArray(N)){let F=D.groups;for(let U=0,G=F.length;U<G;U++){let B=F[U],J=N[B.materialIndex];if(J&&J.visible){let O=S(w,J,E,P);w.onBeforeShadow(i,w,v,_,D,O,B),i.renderBufferDirect(_,null,D,O,w,B),w.onAfterShadow(i,w,v,_,D,O,B)}}}else if(N.visible){let F=S(w,N,E,P);w.onBeforeShadow(i,w,v,_,D,F,null),i.renderBufferDirect(_,null,D,F,w,null),w.onAfterShadow(i,w,v,_,D,F,null)}}let b=w.children;for(let D=0,N=b.length;D<N;D++)M(b[D],v,_,E,R,P)}function T(w){w.target.removeEventListener("dispose",T);for(let _ in c){let E=c[_],R=w.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function W1(i,e){function t(){let k=!1,he=new Je,me=null,be=new Je(0,0,0,0);return{setMask:function(Ce){me!==Ce&&!k&&(i.colorMask(Ce,Ce,Ce,Ce),me=Ce)},setLocked:function(Ce){k=Ce},setClear:function(Ce,Re,qe,_e,ut){ut===!0&&(Ce*=_e,Re*=_e,qe*=_e),he.set(Ce,Re,qe,_e),be.equals(he)===!1&&(i.clearColor(Ce,Re,qe,_e),be.copy(he))},reset:function(){k=!1,me=null,be.set(-1,0,0,0)}}}function n(){let k=!1,he=!1,me=null,be=null,Ce=null;return{setReversed:function(Re){if(he!==Re){let qe=e.get("EXT_clip_control");Re?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),he=Re;let _e=Ce;Ce=null,this.setClear(_e)}},getReversed:function(){return he},setTest:function(Re){Re?ce(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Re){me!==Re&&!k&&(i.depthMask(Re),me=Re)},setFunc:function(Re){if(he&&(Re=op[Re]),be!==Re){switch(Re){case cl:i.depthFunc(i.NEVER);break;case ul:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Re}},setLocked:function(Re){k=Re},setClear:function(Re){Ce!==Re&&(Ce=Re,he&&(Re=1-Re),i.clearDepth(Re))},reset:function(){k=!1,me=null,be=null,Ce=null,he=!1}}}function s(){let k=!1,he=null,me=null,be=null,Ce=null,Re=null,qe=null,_e=null,ut=null;return{setTest:function($e){k||($e?ce(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function($e){he!==$e&&!k&&(i.stencilMask($e),he=$e)},setFunc:function($e,De,ht){(me!==$e||be!==De||Ce!==ht)&&(i.stencilFunc($e,De,ht),me=$e,be=De,Ce=ht)},setOp:function($e,De,ht){(Re!==$e||qe!==De||_e!==ht)&&(i.stencilOp($e,De,ht),Re=$e,qe=De,_e=ht)},setLocked:function($e){k=$e},setClear:function($e){ut!==$e&&(i.clearStencil($e),ut=$e)},reset:function(){k=!1,he=null,me=null,be=null,Ce=null,Re=null,qe=null,_e=null,ut=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],y=null,f=!1,m=null,x=null,S=null,M=null,T=null,w=null,v=null,_=new Ct(0,0,0),E=0,R=!1,P=null,L=null,b=null,D=null,N=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=G>=2);let J=null,O={},X=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),W=new Je().fromArray(X),ae=new Je().fromArray(j);function q(k,he,me,be){let Ce=new Uint8Array(4),Re=i.createTexture();i.bindTexture(k,Re),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<me;qe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(he+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Re}let ne={};ne[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(vs),te(!1),Se(Qu),ce(i.CULL_FACE),Z($s);function ce(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ue(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Me(k,he){return k===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===he&&u[i.READ_FRAMEBUFFER]===he?!1:(i.bindFramebuffer(i.FRAMEBUFFER,he),u[i.DRAW_FRAMEBUFFER]=he,u[i.READ_FRAMEBUFFER]=he,!0):u[k]===he?!1:(i.bindFramebuffer(k,he),u[k]=he,!0)}function fe(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),u[k]||null}function K(k,he){let me=g,be=!1;if(k){me=p.get(he),me===void 0&&(me=[],p.set(he,me));let Ce=k.textures;if(me.length!==Ce.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,qe=Ce.length;Re<qe;Re++)me[Re]=i.COLOR_ATTACHMENT0+Re;me.length=Ce.length,be=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,be=!0);be&&i.drawBuffers(me)}function ie(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let V={[Zs]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[Lf]:i.FUNC_REVERSE_SUBTRACT};V[If]=i.MIN,V[Df]=i.MAX;let $={[Nf]:i.ZERO,[Br]:i.ONE,[Ff]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[Hf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[Uf]:i.ONE_MINUS_SRC_COLOR,[Ks]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[kf]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[Gf]:i.ONE_MINUS_CONSTANT_COLOR,[Wf]:i.CONSTANT_ALPHA,[qf]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(k,he,me,be,Ce,Re,qe,_e,ut,$e){if(k===$s){f===!0&&(ue(i.BLEND),f=!1);return}if(f===!1&&(ce(i.BLEND),f=!0),k!==kr){if(k!==m||$e!==R){if((x!==Zs||T!==Zs)&&(i.blendEquation(i.FUNC_ADD),x=Zs,T=Zs),$e)switch(k){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eh:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",k);break}else switch(k){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",k);break}S=null,M=null,w=null,v=null,_.set(0,0,0),E=0,m=k,R=$e}return}Ce=Ce||he,Re=Re||me,qe=qe||be,(he!==x||Ce!==T)&&(i.blendEquationSeparate(V[he],V[Ce]),x=he,T=Ce),(me!==S||be!==M||Re!==w||qe!==v)&&(i.blendFuncSeparate($[me],$[be],$[Re],$[qe]),S=me,M=be,w=Re,v=qe),(_e.equals(_)===!1||ut!==E)&&(i.blendColor(_e.r,_e.g,_e.b,ut),_.copy(_e),E=ut),m=k,R=!1}function oe(k,he){k.side===Kt?ue(i.CULL_FACE):ce(i.CULL_FACE);let me=k.side===kn;he&&(me=!me),te(me),k.blending===Or&&k.transparent===!1?Z($s):Z(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let be=k.stencilWrite;o.setTest(be),be&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ze(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(k){P!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),P=k)}function Se(k){k!==Af?(ce(i.CULL_FACE),k!==L&&(k===Qu?i.cullFace(i.BACK):k===Rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),L=k}function we(k){k!==b&&(U&&i.lineWidth(k),b=k)}function ze(k,he,me){k?(ce(i.POLYGON_OFFSET_FILL),(D!==he||N!==me)&&(D=he,N=me,a.getReversed()&&(he=-he,me=-me),i.polygonOffset(he,me))):ue(i.POLYGON_OFFSET_FILL)}function Ue(k){k?ce(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function Ee(k){k===void 0&&(k=i.TEXTURE0+F-1),J!==k&&(i.activeTexture(k),J=k)}function z(k,he,me){me===void 0&&(J===null?me=i.TEXTURE0+F-1:me=J);let be=O[me];be===void 0&&(be={type:void 0,texture:void 0},O[me]=be),(be.type!==k||be.texture!==he)&&(J!==me&&(i.activeTexture(me),J=me),i.bindTexture(k,he||ne[k]),be.type=k,be.texture=he)}function vt(){let k=O[J];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function ye(){try{i.texSubImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function rt(){try{i.texSubImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function I(){try{i.texStorage2D(...arguments)}catch(k){et("WebGLState:",k)}}function A(){try{i.texStorage3D(...arguments)}catch(k){et("WebGLState:",k)}}function Q(){try{i.texImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function pe(){try{i.texImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function ve(k){return d[k]!==void 0?d[k]:i.getParameter(k)}function Pe(k,he){d[k]!==he&&(i.pixelStorei(k,he),d[k]=he)}function Ie(k){W.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function de(k){ae.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ae.copy(k))}function re(k,he){let me=c.get(he);me===void 0&&(me=new WeakMap,c.set(he,me));let be=me.get(k);be===void 0&&(be=i.getUniformBlockIndex(he,k.name),i.uniformBlockBinding(he,be,be),me.set(k,be))}function xe(k,he,me){let Ce=c.get(he).get(k);l[Ce]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,me),l[Ce]=me)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,O={},u={},l={},p=new WeakMap,g=[],y=null,f=!1,m=null,x=null,S=null,M=null,T=null,w=null,v=null,_=new Ct(0,0,0),E=0,R=!1,P=null,L=null,b=null,D=null,N=null,W.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:ue,bindFramebuffer:Me,getBoundFramebuffer:fe,drawBuffers:K,useProgram:ie,setBlending:Z,setMaterial:oe,setFlipSided:te,setCullFace:Se,setLineWidth:we,setPolygonOffset:ze,setScissorTest:Ue,activeTexture:Ee,bindTexture:z,unbindTexture:vt,compressedTexImage2D:Ve,compressedTexImage3D:nt,texImage2D:Q,texImage3D:pe,pixelStorei:Pe,getParameter:ve,updateUBOMapping:re,uniformBlockBinding:xe,texStorage2D:I,texStorage3D:A,texSubImage2D:ye,texSubImage3D:rt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ge,scissor:Ie,viewport:de,reset:Oe}}function q1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,y=new FinalizationRegistry(I=>g.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return f?new OffscreenCanvas(I,A):ba("canvas")}function x(I,A,Q){let pe=1,ve=Ge(I);if((ve.width>Q||ve.height>Q)&&(pe=Q/Math.max(ve.width,ve.height)),pe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Pe=Math.floor(pe*ve.width),Ie=Math.floor(pe*ve.height);u===void 0&&(u=m(Pe,Ie));let de=A?m(Pe,Ie):u;return de.width=Pe,de.height=Ie,de.getContext("2d").drawImage(I,0,0,Pe,Ie),Qe("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+Pe+"x"+Ie+")."),de}else return"data"in I&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),I;return I}function S(I){return I.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,A,Q,pe,ve,Pe=!1){if(I!==null){if(i[I]!==void 0)return i[I];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ie;pe&&(Ie=e.get("EXT_texture_norm16"),Ie||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=A;if(A===i.RED&&(Q===i.FLOAT&&(de=i.R32F),Q===i.HALF_FLOAT&&(de=i.R16F),Q===i.UNSIGNED_BYTE&&(de=i.R8),Q===i.UNSIGNED_SHORT&&Ie&&(de=Ie.R16_EXT),Q===i.SHORT&&Ie&&(de=Ie.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(de=i.R8UI),Q===i.UNSIGNED_SHORT&&(de=i.R16UI),Q===i.UNSIGNED_INT&&(de=i.R32UI),Q===i.BYTE&&(de=i.R8I),Q===i.SHORT&&(de=i.R16I),Q===i.INT&&(de=i.R32I)),A===i.RG&&(Q===i.FLOAT&&(de=i.RG32F),Q===i.HALF_FLOAT&&(de=i.RG16F),Q===i.UNSIGNED_BYTE&&(de=i.RG8),Q===i.UNSIGNED_SHORT&&Ie&&(de=Ie.RG16_EXT),Q===i.SHORT&&Ie&&(de=Ie.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(de=i.RG8UI),Q===i.UNSIGNED_SHORT&&(de=i.RG16UI),Q===i.UNSIGNED_INT&&(de=i.RG32UI),Q===i.BYTE&&(de=i.RG8I),Q===i.SHORT&&(de=i.RG16I),Q===i.INT&&(de=i.RG32I)),A===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(de=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(de=i.RGB16UI),Q===i.UNSIGNED_INT&&(de=i.RGB32UI),Q===i.BYTE&&(de=i.RGB8I),Q===i.SHORT&&(de=i.RGB16I),Q===i.INT&&(de=i.RGB32I)),A===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),Q===i.UNSIGNED_INT&&(de=i.RGBA32UI),Q===i.BYTE&&(de=i.RGBA8I),Q===i.SHORT&&(de=i.RGBA16I),Q===i.INT&&(de=i.RGBA32I)),A===i.RGB&&(Q===i.UNSIGNED_SHORT&&Ie&&(de=Ie.RGB16_EXT),Q===i.SHORT&&Ie&&(de=Ie.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),A===i.RGBA){let re=Pe?Ma:Mt.getTransfer(ve);Q===i.FLOAT&&(de=i.RGBA32F),Q===i.HALF_FLOAT&&(de=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(de=re===Ut?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Ie&&(de=Ie.RGBA16_EXT),Q===i.SHORT&&Ie&&(de=Ie.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function v(I,A){let Q;return I?A===null||A===xi||A===Js?Q=i.DEPTH24_STENCIL8:A===rn?Q=i.DEPTH32F_STENCIL8:A===zr&&(Q=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===xi||A===Js?Q=i.DEPTH_COMPONENT24:A===rn?Q=i.DEPTH_COMPONENT32F:A===zr&&(Q=i.DEPTH_COMPONENT16),Q}function _(I,A){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Tt&&I.minFilter!==Ot?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function E(I){let A=new WeakRef(I);n.get(I).__ref=A,g.add(A),y.register(I,A,A)}function R(I){let A=n.get(I).__ref;A!==void 0&&(g.delete(A),y.unregister(A))}function P(I){b(I.target)}function L(I){D(I.target)}function b(I){I.removeEventListener("dispose",P),R(I),F(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&d.delete(I)}function D(I){I.removeEventListener("dispose",L),R(I),G(I)}function N(){for(let I of g){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?D(A):b(A))}g.clear(),d.clear()}function F(I){let A=n.get(I);if(A.__webglInit===void 0)return;let Q=I.source,pe=p.get(Q);if(pe){let ve=pe[A.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&U(I),Object.keys(pe).length===0&&p.delete(Q)}n.remove(I)}function U(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let Q=I.source,pe=p.get(Q);delete pe[A.__cacheKey],a.memory.textures--}function G(I){let A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Q=I.depthTexture;if(Q&&Q.renderTarget===I&&b(Q),I.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(A.__webglFramebuffer[ve]))for(let Pe=0;Pe<A.__webglFramebuffer[ve].length;Pe++)i.deleteFramebuffer(A.__webglFramebuffer[ve][Pe]);else i.deleteFramebuffer(A.__webglFramebuffer[ve]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ve])}else{if(Array.isArray(A.__webglFramebuffer))for(let ve=0;ve<A.__webglFramebuffer.length;ve++)i.deleteFramebuffer(A.__webglFramebuffer[ve]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ve=0;ve<A.__webglColorRenderbuffer.length;ve++)A.__webglColorRenderbuffer[ve]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ve]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pe=I.textures;for(let ve=0,Pe=pe.length;ve<Pe;ve++){let Ie=n.get(pe[ve]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(pe[ve])}n.remove(I)}let B=0;function J(){B=0}function O(){return B}function X(I){B=I}function j(){let I=B;return I>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,I}function W(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ae(I,A){let Q=n.get(I);if(I.isVideoTexture&&rt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Q.__version!==I.version){let pe=I.image;if(pe===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(Q,I,A);return}}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+A)}function q(I,A){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){Z(Q,I,A);return}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+A)}function ne(I,A){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){Z(Q,I,A);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+A)}function ce(I,A){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){oe(Q,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+A)}let ue={[Hn]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},Me={[Tt]:i.NEAREST,[Zl]:i.NEAREST_MIPMAP_NEAREST,[fh]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[$f]:i.LINEAR_MIPMAP_NEAREST,[Sn]:i.LINEAR_MIPMAP_LINEAR},fe={[jf]:i.NEVER,[Mh]:i.ALWAYS,[Qf]:i.LESS,[_h]:i.LEQUAL,[ep]:i.EQUAL,[yh]:i.GEQUAL,[tp]:i.GREATER,[np]:i.NOTEQUAL};function K(I,A){let Q=A.magFilter,pe=A.minFilter;if(A.type===rn&&A.format!==Ci&&A.format!==Di&&e.has("OES_texture_float_linear")===!1&&((Q!==Tt||pe!==Tt&&pe!==Zl)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Tt,pe=pe!==Tt&&pe!==Ot&&A.mipmaps.length>0?Zl:Tt),i.texParameteri(I,i.TEXTURE_WRAP_S,ue[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ue[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ue[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Me[Q]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Me[pe]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,fe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Tt||A.minFilter!==fh&&A.minFilter!==Sn||A.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ve=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ie(I,A){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",P),E(A));let pe=A.source,ve=p.get(pe);ve===void 0&&(ve={},p.set(pe,ve));let Pe=W(A);if(Pe!==I.__cacheKey){ve[Pe]===void 0&&(ve[Pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ve[Pe].usedTimes++;let Ie=ve[I.__cacheKey];Ie!==void 0&&(ve[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&U(A)),I.__cacheKey=Pe,I.__webglTexture=ve[Pe].texture}return Q}function V(I,A,Q){return Math.floor(Math.floor(I/Q)/A)}function $(I,A,Q,pe){let Pe=I.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Q,pe,A.data);else{Pe.sort((Oe,k)=>Oe.start-k.start);let Ie=0;for(let Oe=1;Oe<Pe.length;Oe++){let k=Pe[Ie],he=Pe[Oe],me=k.start+k.count,be=V(he.start,A.width,4),Ce=V(k.start,A.width,4);he.start<=me+1&&be===Ce&&V(he.start+he.count-1,A.width,4)===be?k.count=Math.max(k.count,he.start+he.count-k.start):(++Ie,Pe[Ie]=he)}Pe.length=Ie+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Oe=0,k=Pe.length;Oe<k;Oe++){let he=Pe[Oe],me=Math.floor(he.start/4),be=Math.ceil(he.count/4),Ce=me%A.width,Re=Math.floor(me/A.width),qe=be,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Re,qe,_e,Q,pe,A.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function Z(I,A,Q){let pe=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pe=i.TEXTURE_3D);let ve=ie(I,A),Pe=A.source;t.bindTexture(pe,I.__webglTexture,i.TEXTURE0+Q);let Ie=n.get(Pe);if(Pe.version!==Ie.__version||ve===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let _e=Mt.getPrimaries(Mt.workingColorSpace),ut=A.colorSpace===is?null:Mt.getPrimaries(A.colorSpace),$e=A.colorSpace===is||_e===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let re=x(A.image,!1,s.maxTextureSize);re=We(A,re);let xe=r.convert(A.format,A.colorSpace),Oe=r.convert(A.type),k=w(A.internalFormat,xe,Oe,A.normalized,A.colorSpace,A.isVideoTexture);K(pe,A);let he,me=A.mipmaps,be=A.isVideoTexture!==!0,Ce=Ie.__version===void 0||ve===!0,Re=Pe.dataReady,qe=_(A,re);if(A.isDepthTexture)k=v(A.format===Di,A.type),Ce&&(be?t.texStorage2D(i.TEXTURE_2D,1,k,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,k,re.width,re.height,0,xe,Oe,null));else if(A.isDataTexture)if(me.length>0){be&&Ce&&t.texStorage2D(i.TEXTURE_2D,qe,k,me[0].width,me[0].height);for(let _e=0,ut=me.length;_e<ut;_e++)he=me[_e],be?Re&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,he.width,he.height,xe,Oe,he.data):t.texImage2D(i.TEXTURE_2D,_e,k,he.width,he.height,0,xe,Oe,he.data);A.generateMipmaps=!1}else be?(Ce&&t.texStorage2D(i.TEXTURE_2D,qe,k,re.width,re.height),Re&&$(A,re,xe,Oe)):t.texImage2D(i.TEXTURE_2D,0,k,re.width,re.height,0,xe,Oe,re.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){be&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,k,me[0].width,me[0].height,re.depth);for(let _e=0,ut=me.length;_e<ut;_e++)if(he=me[_e],A.format!==Tn)if(xe!==null)if(be){if(Re)if(A.layerUpdates.size>0){let $e=Rh(he.width,he.height,A.format,A.type);for(let De of A.layerUpdates){let ht=he.data.subarray(De*$e/he.data.BYTES_PER_ELEMENT,(De+1)*$e/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,De,he.width,he.height,1,xe,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,he.width,he.height,re.depth,xe,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,k,he.width,he.height,re.depth,0,he.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,he.width,he.height,re.depth,xe,Oe,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,k,he.width,he.height,re.depth,0,xe,Oe,he.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{be&&Ce&&t.texStorage2D(i.TEXTURE_2D,qe,k,me[0].width,me[0].height);for(let _e=0,ut=me.length;_e<ut;_e++)he=me[_e],A.format!==Tn?xe!==null?be?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,he.width,he.height,xe,he.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,k,he.width,he.height,0,he.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Re&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,he.width,he.height,xe,Oe,he.data):t.texImage2D(i.TEXTURE_2D,_e,k,he.width,he.height,0,xe,Oe,he.data)}else if(A.isDataArrayTexture)if(be){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,k,re.width,re.height,re.depth),Re)if(A.layerUpdates.size>0){let _e=Rh(re.width,re.height,A.format,A.type);for(let ut of A.layerUpdates){let $e=re.data.subarray(ut*_e/re.data.BYTES_PER_ELEMENT,(ut+1)*_e/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,re.width,re.height,1,xe,Oe,$e)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,Oe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,re.width,re.height,re.depth,0,xe,Oe,re.data);else if(A.isData3DTexture)be?(Ce&&t.texStorage3D(i.TEXTURE_3D,qe,k,re.width,re.height,re.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,Oe,re.data)):t.texImage3D(i.TEXTURE_3D,0,k,re.width,re.height,re.depth,0,xe,Oe,re.data);else if(A.isFramebufferTexture){if(Ce)if(be)t.texStorage2D(i.TEXTURE_2D,qe,k,re.width,re.height);else{let _e=re.width,ut=re.height;for(let $e=0;$e<qe;$e++)t.texImage2D(i.TEXTURE_2D,$e,k,_e,ut,0,xe,Oe,null),_e>>=1,ut>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==_e){_e.appendChild(re),d.add(A),_e.onpaint=ht=>{let jt=ht.changedElements;for(let Nn of d)jt.includes(Nn.image)&&(Nn.needsUpdate=!0)},_e.requestPaint();return}let ut;try{ut=_e.getElementImageDefaultSize(re)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;_e.requestPaint();return}let $e=Math.ceil(ut.width),De=Math.ceil(ut.height);if($e===0||De===0)return;(Ce||I.__width!==$e||I.__height!==De)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,De,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=$e,I.__height=De),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:$e,height:De}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(be&&Ce){let _e=Ge(me[0]);t.texStorage2D(i.TEXTURE_2D,qe,k,_e.width,_e.height)}for(let _e=0,ut=me.length;_e<ut;_e++)he=me[_e],be?Re&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,xe,Oe,he):t.texImage2D(i.TEXTURE_2D,_e,k,xe,Oe,he);A.generateMipmaps=!1}else if(be){if(Ce){let _e=Ge(re);t.texStorage2D(i.TEXTURE_2D,qe,k,_e.width,_e.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Oe,re)}else t.texImage2D(i.TEXTURE_2D,0,k,xe,Oe,re);S(A)&&A.mipmapsAutoUpdate===!0&&M(pe),Ie.__version=Pe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function oe(I,A,Q){if(A.image.length!==6)return;let pe=ie(I,A),ve=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Q);let Pe=n.get(ve);if(ve.version!==Pe.__version||pe===!0){t.activeTexture(i.TEXTURE0+Q);let Ie=Mt.getPrimaries(Mt.workingColorSpace),de=A.colorSpace===is?null:Mt.getPrimaries(A.colorSpace),re=A.colorSpace===is||Ie===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let xe=A.isCompressedTexture||A.image[0].isCompressedTexture,Oe=A.image[0]&&A.image[0].isDataTexture,k=[];for(let De=0;De<6;De++)!xe&&!Oe?k[De]=x(A.image[De],!0,s.maxCubemapSize):k[De]=Oe?A.image[De].image:A.image[De],k[De]=We(A,k[De]);let he=k[0],me=r.convert(A.format,A.colorSpace),be=r.convert(A.type),Ce=w(A.internalFormat,me,be,A.normalized,A.colorSpace),Re=A.isVideoTexture!==!0,qe=Pe.__version===void 0||pe===!0,_e=ve.dataReady,ut=_(A,he);K(i.TEXTURE_CUBE_MAP,A);let $e;if(A.isDepthTexture){if(Ce=v(A.format===Di,A.type),qe)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,he.width,he.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,he.width,he.height,0,me,be,null)}else if(xe){Re&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ce,he.width,he.height);for(let De=0;De<6;De++){$e=k[De].mipmaps;for(let ht=0;ht<$e.length;ht++){let jt=$e[ht];A.format!==Tn?me!==null?Re?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht,0,0,jt.width,jt.height,me,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht,Ce,jt.width,jt.height,0,jt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht,0,0,jt.width,jt.height,me,be,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht,Ce,jt.width,jt.height,0,me,be,jt.data)}}}else{if($e=A.mipmaps,Re&&qe){$e.length>0&&ut++;let De=Ge(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Ce,De.width,De.height)}for(let De=0;De<6;De++)if(Oe){Re?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,k[De].width,k[De].height,me,be,k[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,k[De].width,k[De].height,0,me,be,k[De].data);for(let ht=0;ht<$e.length;ht++){let Nn=$e[ht].image[De].image;Re?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht+1,0,0,Nn.width,Nn.height,me,be,Nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht+1,Ce,Nn.width,Nn.height,0,me,be,Nn.data)}}else{Re?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,me,be,k[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,me,be,k[De]);for(let ht=0;ht<$e.length;ht++){let jt=$e[ht];Re?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht+1,0,0,me,be,jt.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht+1,Ce,me,be,jt.image[De])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Pe.__version=ve.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function te(I,A,Q,pe,ve,Pe){let Ie=r.convert(Q.format,Q.colorSpace),de=r.convert(Q.type),re=w(Q.internalFormat,Ie,de,Q.normalized,Q.colorSpace),xe=n.get(A),Oe=n.get(Q);if(Oe.__renderTarget=A,!xe.__hasExternalTextures){let k=Math.max(1,A.width>>Pe),he=Math.max(1,A.height>>Pe);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,Pe,re,k,he,A.depth,0,Ie,de,null):t.texImage2D(ve,Pe,re,k,he,0,Ie,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ye(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ve,Oe.__webglTexture,0,nt(A)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ve,Oe.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(I,A,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let pe=A.depthTexture,ve=pe&&pe.isDepthTexture?pe.type:null,Pe=v(A.stencilBuffer,ve),Ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(A),Pe,A.width,A.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(A),Pe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,I)}else{let pe=A.textures;for(let ve=0;ve<pe.length;ve++){let Pe=pe[ve],Ie=r.convert(Pe.format,Pe.colorSpace),de=r.convert(Pe.type),re=w(Pe.internalFormat,Ie,de,Pe.normalized,Pe.colorSpace);ye(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(A),re,A.width,A.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(A),re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,re,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(I,A,Q){let pe=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ve=n.get(A.depthTexture);ve.__renderTarget=A;let Pe=pe?A.depthTexture.image[0]:A.depthTexture.image;(!ve.__webglTexture||Pe.width!==A.width||Pe.height!==A.height)&&(Pe.width=A.width,Pe.height=A.height,A.depthTexture.needsUpdate=!0),pe?ce(A.depthTexture,0):ae(A.depthTexture,0);let Ie=ve.__webglTexture,de=nt(A),re=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,xe=A.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ci)ye(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,re,Ie,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,xe,re,Ie,0);else if(A.depthTexture.format===Di)ye(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,re,Ie,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,xe,re,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(I){let A=n.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let pe=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pe){let ve=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pe.removeEventListener("dispose",ve)};pe.addEventListener("dispose",ve),A.__depthDisposeCallback=ve}A.__boundDepthTexture=pe}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(Q)for(let pe=0;pe<6;pe++)we(A.__webglFramebuffer[pe],I,pe);else I.texture.mipmaps.length>0?we(A.__webglFramebuffer[0],I,0):we(A.__webglFramebuffer,I,0);else if(Q){A.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[pe]),A.__webglDepthbuffer[pe]===void 0)A.__webglDepthbuffer[pe]=i.createRenderbuffer(),Se(A.__webglDepthbuffer[pe],I,!1);else{let ve=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=A.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Pe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Se(A.__webglDepthbuffer,I,!1);else{let ve=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(I,A,Q){let pe=n.get(I);A!==void 0&&te(pe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&ze(I)}function Ee(I){let A=I.texture,Q=n.get(I),pe=n.get(A);I.addEventListener("dispose",L),E(I);let ve=I.textures,Pe=I.isWebGLCubeRenderTarget===!0,Ie=ve.length>1;if(Ie||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=A.version,a.memory.textures++),Pe){Q.__webglFramebuffer=[];for(let de=0;de<6;de++)if(A.mipmaps.length>0){Q.__webglFramebuffer[de]=[];for(let re=0;re<A.mipmaps.length;re++)Q.__webglFramebuffer[de][re]=i.createFramebuffer()}else Q.__webglFramebuffer[de]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let de=0;de<A.mipmaps.length;de++)Q.__webglFramebuffer[de]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let de=0,re=ve.length;de<re;de++){let xe=n.get(ve[de]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ye(I)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let de=0;de<ve.length;de++){let re=ve[de];Q.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[de]);let xe=r.convert(re.format,re.colorSpace),Oe=r.convert(re.type),k=w(re.internalFormat,xe,Oe,re.normalized,re.colorSpace,I.isXRRenderTarget===!0),he=nt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,k,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,Q.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(Q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),K(i.TEXTURE_CUBE_MAP,A);for(let de=0;de<6;de++)if(A.mipmaps.length>0)for(let re=0;re<A.mipmaps.length;re++)te(Q.__webglFramebuffer[de][re],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,re);else te(Q.__webglFramebuffer[de],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);S(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let de=0,re=ve.length;de<re;de++){let xe=ve[de],Oe=n.get(xe),k=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(k=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Oe.__webglTexture),K(k,xe),te(Q.__webglFramebuffer,I,xe,i.COLOR_ATTACHMENT0+de,k,0),S(xe)&&M(k)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,pe.__webglTexture),K(de,A),A.mipmaps.length>0)for(let re=0;re<A.mipmaps.length;re++)te(Q.__webglFramebuffer[re],I,A,i.COLOR_ATTACHMENT0,de,re);else te(Q.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,de,0);S(A)?M(de):A.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ze(I)}function z(I){let A=I.textures;for(let Q=0,pe=A.length;Q<pe;Q++){let ve=A[Q];if(S(ve)&&ve.mipmapsAutoUpdate===!0){let Pe=T(I),Ie=n.get(ve).__webglTexture;t.bindTexture(Pe,Ie),M(Pe),t.unbindTexture()}}}let vt=[];function Ve(I){if(I.samples>0){if(ye(I)===!1){let A=I.textures,Q=I.width,pe=I.height,ve=i.COLOR_BUFFER_BIT,Pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(I),de=A.length>1;if(de)for(let xe=0;xe<A.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let xe=0;xe<A.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[xe]);let Oe=n.get(A[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,Q,pe,0,0,Q,pe,ve,i.NEAREST),l===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&vt.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let xe=0;xe<A.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[xe]);let Oe=n.get(A[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function nt(I){return Math.min(s.maxSamples,I.samples)}function ye(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function rt(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function We(I,A){let Q=I.colorSpace,pe=I.format,ve=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==Vs&&Q!==is&&(Mt.getTransfer(Q)===Ut?(pe!==Tn||ve!==bn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",Q)),A}function Ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=J,this.getTextureUnits=O,this.setTextureUnits=X,this.setTexture2D=ae,this.setTexture2DArray=q,this.setTexture3D=ne,this.setTextureCube=ce,this.rebindTextures=Ue,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ye,this.dispose=N}function X1(i,e){function t(n,s=is){let r,a=Mt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ya)return i.BYTE;if(n===$a)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===vh)return i.RGB;if(n===Tn)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===ns)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===Vn)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===js)return i.RGBA_INTEGER;if(n===Za||n===Ka||n===Ja||n===ja)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===ac||n===oc||n===lc||n===cc||n===Qa||n===uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===ac)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lc)return r.COMPRESSED_R11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Qa)return r.COMPRESSED_RG11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===vc||n===xc||n===_c||n===yc||n===Mc||n===Sc||n===bc||n===wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===Ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===Cc||n===eo||n===Pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`,kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:Y1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,y=typeof XRWebGLBinding<"u",f=new kh,m={},x=t.getContextAttributes(),S=null,M=null,T=[],w=[],v=new Te,_=null,E=null,R=new Un;R.viewport=new Je;let P=new Un;P.viewport=new Je;let L=[R,P],b=new $l,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ae=T[W];return ae===void 0&&(ae=new Pr,T[W]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(W){let ae=T[W];return ae===void 0&&(ae=new Pr,T[W]=ae),ae.getGripSpace()},this.getHand=function(W){let ae=T[W];return ae===void 0&&(ae=new Pr,T[W]=ae),ae.getHandSpace()};function F(W){let ae=w.indexOf(W.inputSource);if(ae===-1)return;let q=T[ae];q!==void 0&&(q.update(W.inputSource,W.frame,c||a),q.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let W=0;W<T.length;W++){let ae=w[W];ae!==null&&(w[W]=null,T[W].disconnect(ae))}D=null,N=null,f.reset();for(let W in m)delete m[W];if(e.setRenderTarget(S),p=null,u=null,d=null,s=null,M=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),E!==null){let W=E.camera;W.fov=E.fov,W.zoom=E.zoom,W.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ne=null,ce=null;x.depth&&(ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=x.stencil?Di:Ci,ne=x.stencil?Js:xi);let ue={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new zt(u.textureWidth,u.textureHeight,{format:Tn,type:bn,depthTexture:new Jn(u.textureWidth,u.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new zt(p.framebufferWidth,p.framebufferHeight,{format:Tn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function G(W){for(let ae=0;ae<W.removed.length;ae++){let q=W.removed[ae],ne=w.indexOf(q);ne>=0&&(w[ne]=null,T[ne].disconnect(q))}for(let ae=0;ae<W.added.length;ae++){let q=W.added[ae],ne=w.indexOf(q);if(ne===-1){for(let ue=0;ue<T.length;ue++)if(ue>=w.length){w.push(q),ne=ue;break}else if(w[ue]===null){w[ue]=q,ne=ue;break}if(ne===-1)break}let ce=T[ne];ce&&ce.connect(q)}}function B(W,ae){ae===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ae.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ae=W.near,q=W.far;f.texture!==null&&(f.depthNear>0&&(ae=f.depthNear),f.depthFar>0&&(q=f.depthFar)),b.near=P.near=R.near=ae,b.far=P.far=R.far=q,(D!==b.near||N!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,N=b.far),b.layers.mask=W.layers.mask|6,R.layers.mask=b.layers.mask&-5,P.layers.mask=b.layers.mask&-3;let ne=W.parent,ce=b.cameras;B(b,ne);for(let ue=0;ue<ce.length;ue++)B(ce[ue],ne);b.projectionMatrix.copy(R.projectionMatrix),b.projectionMatrixInverse.copy(R.projectionMatrixInverse),E===null&&W.isPerspectiveCamera&&(E={camera:W,fov:W.fov,zoom:W.zoom}),J(W,b,ne)};function J(W,ae,q){q===null?W.matrix.copy(ae.matrixWorld):(W.matrix.copy(q.matrixWorld),W.matrix.invert(),W.matrix.multiply(ae.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=xl*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(b)},this.getCameraTexture=function(W){return m[W]};let O=null;function X(W,ae){if(h=ae.getViewerPose(c||a),g=ae,h!==null){let q=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ne=!1;q.length!==b.cameras.length&&(b.cameras.length=0,ne=!0);for(let fe=0;fe<q.length;fe++){let K=q[fe],ie=null;if(p!==null)ie=p.getViewport(K);else{let $=d.getViewSubImage(u,K);ie=$.viewport,fe===0&&(e.setRenderTargetTextures(M,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(M))}let V=L[fe];V===void 0&&(V=new Un,V.layers.enable(fe),V.viewport=new Je,L[fe]=V),V.matrix.fromArray(K.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(K.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(ie.x,ie.y,ie.width,ie.height),fe===0&&(b.matrix.copy(V.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ne===!0&&b.cameras.push(V)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let fe=d.getDepthInformation(q[0]);fe&&fe.isValid&&fe.texture&&f.init(fe,s.renderState)}if(ce&&ce.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let fe=0;fe<q.length;fe++){let K=q[fe].camera;if(K){let ie=m[K];ie||(ie=new qs,m[K]=ie);let V=d.getCameraImage(K);ie.sourceTexture=V}}}}for(let q=0;q<T.length;q++){let ne=w[q],ce=T[q];ne!==null&&ce!==void 0&&ce.update(ne,ae,c||a)}O&&O(W,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let j=new Op;j.setAnimationLoop(X),this.setAnimationLoop=function(W){O=W},this.dispose=function(){}}},Z1=new Ze,Yp=new ot;Yp.set(-1,0,0,0,1,0,0,0,1);function K1(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Eh(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,x,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),y(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,x,S):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===kn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===kn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let x=e.get(m),S=x.envMap,M=x.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Yp),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,x,S){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=S*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,x){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let x=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J1(i,e,t,n){let s={},r={};function a(x,S){let M=S.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,S){let M=s[x.id];M===void 0&&(g(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",f));let T=S.program;n.updateUBOMapping(x,T);let w=e.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let S=i.createBuffer(),M=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],M=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,v=M.length;w<v;w++){let _=M[w];if(Array.isArray(_))for(let E=0,R=_.length;E<R;E++)h(_[E],w,E,T);else h(_,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,M,T){if(u(x,S,M,T)===!0){let w=x.__offset,v=x.value;if(Array.isArray(v)){let _=0;for(let E=0;E<v.length;E++){let R=v[E],P=y(R,!0);d(R,x.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function d(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function u(x,S,M,T){let w=x.value,v=S+"_"+M;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);let _=T[v],E=!1;for(let R=0;R<w.length;R++)p(w[R],_,R)===!0&&(E=!0);return E}return p(w,T,v)}function p(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{let T=S[M];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function g(x){let S=x.uniforms,M=0,T=16;for(let v=0,_=S.length;v<_;v++){let E=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,P=E.length;R<P;R++){let L=E[R],b=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(S[v])||Array.isArray(L.value),N=M;for(let U=0,G=b.length;U<G;U++){let B=b[U],J=y(B,D),O=M%T,X=O%J.boundary,j=O+X;M+=X,j!==0&&T-j<J.storage&&(M+=T-j),U===0&&(N=M),M+=J.storage}let F=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new F((M-N)/Float32Array.BYTES_PER_ELEMENT),L.__offset=N}}let w=M%T;return w>0&&(M+=T-w),x.__size=M,x.__cache={},this}function y(x,S){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(x){let S=x.target;S.removeEventListener("dispose",f),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var j1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function Q1(){return Ni===null&&(Ni=new On(j1,16,16,Vn,hn),Ni.name="DFG_LUT",Ni.minFilter=Ot,Ni.magFilter=Ot,Ni.wrapS=Ai,Ni.wrapT=Ai,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Oc=class{constructor(e={}){let{canvas:t=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=bn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=p,f=new Set([js,ec,Ql]),m=new Set([bn,xi,zr,Js,Jl,jl]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,v=[],_=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,L=null,b=null,D=null,N=null;this._outputColorSpace=Kn;let F=0,U=0,G=null,B=-1,J=null,O=new Je,X=new Je,j=null,W=new Ct(0),ae=0,q=t.width,ne=t.height,ce=1,ue=null,Me=null,fe=new Je(0,0,q,ne),K=new Je(0,0,q,ne),ie=!1,V=new Ws,$=new bl,Z=!1,oe=!1,te=new Ze,Se=new H,we=new Je,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function Ee(){return G===null?ce:1}let z=n;function vt(C,Y){return t.getContext(C,Y)}let Ve,nt,ye,rt,We,Ge,I,A,Q,pe,ve,Pe,Ie,de,re,xe,Oe,k,he,me,be,Ce,Re;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",De,!1),z===null){let Y="webgl2";if(z=vt(Y,C),z===null)throw vt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(C){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",De,!1),et("WebGLRenderer: "+C.message),C}function qe(){Ve=new uy(z),Ve.init(),be=new X1(z,Ve),nt=new Q_(z,Ve,e,be),ye=new W1(z,Ve),nt.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),b=z.createFramebuffer(),D=z.createFramebuffer(),N=z.createFramebuffer(),rt=new fy(z),We=new P1,Ge=new q1(z,Ve,ye,We,nt,be,rt),I=new cy(R),A=new dv(z),Ce=new J_(z,A),Q=new hy(z,A,rt,Ce),pe=new my(z,Q,A,Ce,rt),k=new py(z,nt,Ge),re=new ey(We),ve=new C1(R,I,Ve,nt,Ce,re),Pe=new K1(R,We),Ie=new I1,de=new k1(Ve),Oe=new K_(R,I,ye,pe,g,l),xe=new G1(R,pe,nt),Re=new J1(z,rt,nt,ye),he=new j_(z,Ve,rt),me=new dy(z,Ve,rt),rt.programs=ve.programs,R.capabilities=nt,R.extensions=Ve,R.properties=We,R.renderLists=Ie,R.shadowMap=xe,R.state=ye,R.info=rt}y!==bn&&(E=new vy(y,t.width,t.height,o,s,r));let _e=new Bh(R,z);this.xr=_e,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=Ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(C){C===void 0||C===ce||(ce=C,this.setSize(q,ne,!1))},this.getSize=function(C){return C.set(q,ne)},this.setSize=function(C,Y,le=!0){if(_e.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,ne=Y,t.width=Math.floor(C*ce),t.height=Math.floor(Y*ce),le===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(q*ce,ne*ce).floor()},this.setDrawingBufferSize=function(C,Y,le){q=C,ne=Y,ce=le,t.width=Math.floor(C*le),t.height=Math.floor(Y*le),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(y===bn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(fe)},this.setViewport=function(C,Y,le,ee){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,Y,le,ee),ye.viewport(O.copy(fe).multiplyScalar(Ee()).round())},this.getScissor=function(C){return C.copy(K)},this.setScissor=function(C,Y,le,ee){C.isVector4?K.set(C.x,C.y,C.z,C.w):K.set(C,Y,le,ee),ye.scissor(X.copy(K).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(C){ye.setScissorTest(ie=C)},this.setOpaqueSort=function(C){ue=C},this.setTransparentSort=function(C){Me=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,le=!0){let ee=0;if(C){let se=!1;if(G!==null){let Ne=G.texture.format;se=f.has(Ne)}if(se){let Ne=G.texture.type,Xe=m.has(Ne),Fe=Oe.getClearColor(),He=Oe.getClearAlpha(),je=Fe.r,it=Fe.g,wt=Fe.b;Xe?(x[0]=je,x[1]=it,x[2]=wt,x[3]=He,z.clearBufferuiv(z.COLOR,0,x)):(S[0]=je,S[1]=it,S[2]=wt,S[3]=He,z.clearBufferiv(z.COLOR,0,S))}else ee|=z.COLOR_BUFFER_BIT}Y&&(ee|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ee|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",De,!1),E!==null&&E.dispose(),Oe.dispose(),Ie.dispose(),de.dispose(),Ge.dispose(),We.dispose(),I.dispose(),pe.dispose(),Q.dispose(),Ce.dispose(),Re.dispose(),ve.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",la),_e.removeEventListener("sessionend",ke),at.stop()};function ut(C){C.preventDefault(),Sh("WebGLRenderer: Context Lost."),P=!0}function $e(){Sh("WebGLRenderer: Context Restored."),P=!1;let C=rt.autoReset,Y=xe.enabled,le=xe.autoUpdate,ee=xe.needsUpdate,se=xe.type;qe(),rt.autoReset=C,xe.enabled=Y,xe.autoUpdate=le,xe.needsUpdate=ee,xe.type=se}function De(C){et("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ht(C){let Y=C.target;Y.removeEventListener("dispose",ht),jt(Y)}function jt(C){Nn(C),We.remove(C)}function Nn(C){let Y=We.get(C).programs;Y!==void 0&&(Y.forEach(function(le){ve.releaseProgram(le)}),(C.isShaderMaterial||C.isNodeMaterial)&&ve.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,le,ee,se,Ne){Y===null&&(Y=ze);let Xe=se.isMesh&&se.matrixWorld.determinantAffine()<0,Fe=Y0(C,Y,le,ee,se);ye.setMaterial(ee,Xe);let He=le.index,je=1;if(ee.wireframe===!0){if(He=Q.getWireframeAttribute(le),He===void 0)return;je=2}let it=le.drawRange,wt=le.attributes.position,Ke=it.start*je,yt=(it.start+it.count)*je;Ne!==null&&(Ke=Math.max(Ke,Ne.start*je),yt=Math.min(yt,(Ne.start+Ne.count)*je)),He!==null?(Ke=Math.max(Ke,0),yt=Math.min(yt,He.count)):wt!=null&&(Ke=Math.max(Ke,0),yt=Math.min(yt,wt.count));let sn=yt-Ke;if(sn<0||sn===1/0)return;Ce.setup(se,ee,Fe,le,He);let Gt,Vt=he;if(He!==null&&(Gt=A.get(He),Vt=me,Vt.setIndex(Gt)),se.isMesh)ee.wireframe===!0?(ye.setLineWidth(ee.wireframeLinewidth*Ee()),Vt.setMode(z.LINES)):Vt.setMode(z.TRIANGLES);else if(se.isLine){let An=ee.linewidth;An===void 0&&(An=1),ye.setLineWidth(An*Ee()),se.isLineSegments?Vt.setMode(z.LINES):se.isLineLoop?Vt.setMode(z.LINE_LOOP):Vt.setMode(z.LINE_STRIP)}else se.isPoints?Vt.setMode(z.POINTS):se.isSprite&&Vt.setMode(z.TRIANGLES);if(se.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Vt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let An=se._multiDrawStarts,Ye=se._multiDrawCounts,Fn=se._multiDrawCount,Ft=He?A.get(He).bytesPerElement:1,Ns=We.get(ee).currentProgram.getUniforms();for(let Rn=0;Rn<Fn;Rn++)Ns.setValue(z,"_gl_DrawID",Rn),Vt.render(An[Rn]/Ft,Ye[Rn])}else if(se.isInstancedMesh)Vt.renderInstances(Ke,sn,se.count);else if(le.isInstancedBufferGeometry){let An=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ye=Math.min(le.instanceCount,An);Vt.renderInstances(Ke,sn,Ye)}else Vt.render(Ke,sn)};function aa(C,Y,le,ee){L!==null&&C.isNodeMaterial&&L.setObject(ee,C),Z===!0&&re.setState(C,le,!1),C.transparent===!0&&C.side===Kt&&C.forceSinglePass===!1?(C.side=kn,C.needsUpdate=!0,ca(C,Y,ee),C.side=Es,C.needsUpdate=!0,ca(C,Y,ee),C.side=Kt):ca(C,Y,ee)}this.compile=function(C,Y,le=null){le===null&&(le=C),L!==null&&L.renderStart(C,Y,le),w=de.get(le),w.init(Y),_.push(w),le.traverseVisible(function(se){se.isLight&&se.layers.test(Y.layers)&&(w.pushLight(se),se.castShadow&&w.pushShadow(se))}),C!==le&&C.traverseVisible(function(se){se.isLight&&se.layers.test(Y.layers)&&(w.pushLight(se),se.castShadow&&w.pushShadow(se))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),oe=this.localClippingEnabled,Z=re.init(this.clippingPlanes,oe),Z===!0&&re.setGlobalState(this.clippingPlanes,Y),L!==null&&xe.render(w.state.shadowsArray,le,Y);let ee=new Set;return C.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ne=se.material;if(Ne)if(Array.isArray(Ne))for(let Xe=0;Xe<Ne.length;Xe++){let Fe=Ne[Xe];aa(Fe,le,Y,se),ee.add(Fe)}else aa(Ne,le,Y,se),ee.add(Ne)}),w=_.pop(),L!==null&&L.renderEnd(),ee},this.compileAsync=function(C,Y,le=null){let ee=this.compile(C,Y,le);return new Promise(se=>{function Ne(){if(ee.forEach(function(Xe){let He=We.get(Xe).currentProgram;(He===void 0||He.isReady())&&ee.delete(Xe)}),ee.size===0){se(C);return}setTimeout(Ne,10)}Ve.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let oa=null;function Co(C){oa&&oa(C)}function la(){at.stop()}function ke(){at.start()}let at=new Op;at.setAnimationLoop(Co),typeof self<"u"&&at.setContext(self),this.setAnimationLoop=function(C){oa=C,_e.setAnimationLoop(C),C===null?at.stop():at.start()},_e.addEventListener("sessionstart",la),_e.addEventListener("sessionend",ke),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(C,Y);let le=_e.enabled===!0&&_e.isPresenting===!0,ee=E!==null&&(G===null||le)&&E.begin(R,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(Y),Y=_e.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,Y,G),w=de.get(C,_.length),w.init(Y),w.state.textureUnits=Ge.getTextureUnits(),_.push(w),te.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?$.setFromArrayCamera(Y):V.setFromProjectionMatrix(te,si,Y.reversedDepth),oe=this.localClippingEnabled,Z=re.init(this.clippingPlanes,oe),T=Ie.get(C,v.length),T.init(),v.push(T),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Xe=R.xr.getDepthSensingMesh();Xe!==null&&Ht(Xe,Y,-1/0,R.sortObjects)}Ht(C,Y,0,R.sortObjects),T.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(ue,Me),Ue=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Ue&&Oe.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),Z===!0&&re.beginShadows();let se=w.state.shadowsArray;if(xe.render(se,C,Y),Z===!0&&re.endShadows(),(ee&&E.hasRenderPass())===!1){let Xe=T.opaque,Fe=T.transmissive;if(w.setupLights(),Y.isArrayCamera){let He=Y.cameras;if(Fe.length>0)for(let je=0,it=He.length;je<it;je++){let wt=He[je];Yn(Xe,Fe,C,wt)}Ue&&Oe.render(C);for(let je=0,it=He.length;je<it;je++){let wt=He[je];bt(T,C,wt,wt.viewport)}}else Fe.length>0&&Yn(Xe,Fe,C,Y),Ue&&Oe.render(C),bt(T,C,Y)}G!==null&&U===0&&(Ge.updateMultisampleRenderTarget(G),Ge.updateRenderTargetMipmap(G)),ee&&E.end(R),C.isScene===!0&&C.onAfterRender(R,C,Y),Ce.resetDefaultState(),B=-1,J=null,_.pop(),_.length>0?(w=_[_.length-1],Ge.setTextureUnits(w.state.textureUnits),Z===!0&&re.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,L!==null&&L.renderEnd()};function Ht(C,Y,le,ee){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)le=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let Xe=Y.isArrayCamera?$:V;if(!C.frustumCulled||C.intersectsFrustum(Xe)){ee&&we.setFromMatrixPosition(C.matrixWorld).applyMatrix4(te);let Fe=pe.update(C),He=C.material;He.visible&&T.push(C,Fe,He,le,we.z,null,Y)}}else if(C.isMesh||C.isLine||C.isPoints){let Xe=Y.isArrayCamera?$:V;if(!C.frustumCulled||C.intersectsFrustum(Xe)){let Fe=pe.update(C),He=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),we.copy(C.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),we.copy(Fe.boundingSphere.center)),we.applyMatrix4(C.matrixWorld).applyMatrix4(te)),Array.isArray(He)){let je=Fe.groups;for(let it=0,wt=je.length;it<wt;it++){let Ke=je[it],yt=He[Ke.materialIndex];yt&&yt.visible&&T.push(C,Fe,yt,le,we.z,Ke,Y)}}else He.visible&&T.push(C,Fe,He,le,we.z,null,Y)}}}let Ne=C.children;for(let Xe=0,Fe=Ne.length;Xe<Fe;Xe++)Ht(Ne[Xe],Y,le,ee)}function bt(C,Y,le,ee){let{opaque:se,transmissive:Ne,transparent:Xe}=C;w.setupLightsView(le),Z===!0&&re.setGlobalState(R.clippingPlanes,le),ee&&ye.viewport(O.copy(ee)),se.length>0&&bi(se,Y,le),Ne.length>0&&bi(Ne,Y,le),Xe.length>0&&bi(Xe,Y,le),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Yn(C,Y,le,ee){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ee.id]===void 0){let Ke=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ee.id]=new zt(1,1,{generateMipmaps:!0,type:Ke?hn:bn,minFilter:Sn,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Ne=w.state.transmissionRenderTarget[ee.id],Xe=ee.viewport||O;Ne.setSize(Xe.z*R.transmissionResolutionScale,Xe.w*R.transmissionResolutionScale);let Fe=R.getRenderTarget(),He=R.getActiveCubeFace(),je=R.getActiveMipmapLevel();R.setRenderTarget(Ne),R.getClearColor(W),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),Ue&&Oe.render(le);let it=R.toneMapping;R.toneMapping=ri;let wt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),w.setupLightsView(ee),Z===!0&&re.setGlobalState(R.clippingPlanes,ee),bi(C,le,ee),Ge.updateMultisampleRenderTarget(Ne),Ge.updateRenderTargetMipmap(Ne),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let yt=0,sn=Y.length;yt<sn;yt++){let Gt=Y[yt],{object:Vt,geometry:An,material:Ye,group:Fn}=Gt;if(Ye.side===Kt&&Vt.layers.test(ee.layers)){let Ft=Ye.side;Ye.side=kn,Ye.needsUpdate=!0,Ds(Vt,le,ee,An,Ye,Fn),Ye.side=Ft,Ye.needsUpdate=!0,Ke=!0}}Ke===!0&&(Ge.updateMultisampleRenderTarget(Ne),Ge.updateRenderTargetMipmap(Ne))}R.setRenderTarget(Fe,He,je),R.setClearColor(W,ae),wt!==void 0&&(ee.viewport=wt),R.toneMapping=it}function bi(C,Y,le){let ee=Y.isScene===!0?Y.overrideMaterial:null;for(let se=0,Ne=C.length;se<Ne;se++){let Xe=C[se],{object:Fe,geometry:He,group:je}=Xe,it=Xe.material;it.allowOverride===!0&&ee!==null&&(it=ee),Fe.layers.test(le.layers)&&Ds(Fe,Y,le,He,it,je)}}function Ds(C,Y,le,ee,se,Ne){L!==null&&se.isNodeMaterial&&L.setObject(C,se),C.onBeforeRender(R,Y,le,ee,se,Ne),C.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(R,Y,le,ee,C,Ne),se.transparent===!0&&se.side===Kt&&se.forceSinglePass===!1?(se.side=kn,se.needsUpdate=!0,R.renderBufferDirect(le,Y,ee,se,C,Ne),se.side=Es,se.needsUpdate=!0,R.renderBufferDirect(le,Y,ee,se,C,Ne),se.side=Kt):R.renderBufferDirect(le,Y,ee,se,C,Ne),C.onAfterRender(R,Y,le,ee,se,Ne)}function Bd(C){let Y=0;for(let le of C)le.texture!==null&&Y++;return Y}function ca(C,Y,le){Y.isScene!==!0&&(Y=ze);let ee=We.get(C),se=w.state.lights,Ne=w.state.shadowsArray,Xe=se.state.version,Fe=ve.getParameters(C,se.state,Ne,Y,le,w.state.lightProbeGridArray),He=ve.getProgramCacheKey(Fe),je=ee.programs;ee.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Y.environment:null,ee.fog=Y.fog;let it=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ee.envMap=I.get(C.envMap||ee.environment,it),ee.envMapRotation=ee.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,je===void 0&&(C.addEventListener("dispose",ht),je=new Map,ee.programs=je,ee.programVariants=new Map);let wt=je.get(He);if(wt!==void 0){if(ee.currentProgram===wt&&ee.lightsStateVersion===Xe)return Hd(C,Fe),wt}else Fe.uniforms=ve.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,le,Fe),C.onBeforeCompile(Fe,R),wt=ve.acquireProgram(Fe,He),je.set(He,wt),ee.uniforms=Fe.uniforms;let Ke=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ke.clippingPlanes=re.uniform),Hd(C,Fe),ee.needsLights=Z0(C),ee.lightsStateVersion=Xe,ee.needsLights&&(Ke.ambientLightColor.value=se.state.ambient,Ke.sunLights.value=se.state.sun,Ke.sunLightShadows.value=se.state.sunShadow,Ke.directionalLights.value=se.state.directional,Ke.directionalLightShadows.value=se.state.directionalShadow,Ke.spotLights.value=se.state.spot,Ke.spotLightShadows.value=se.state.spotShadow,Ke.rectAreaLights.value=se.state.rectArea,Ke.ltc_1.value=se.state.rectAreaLTC1,Ke.ltc_2.value=se.state.rectAreaLTC2,Ke.pointLights.value=se.state.point,Ke.pointLightShadows.value=se.state.pointShadow,Ke.hemisphereLights.value=se.state.hemi,Ke.sunShadowMatrix.value=se.state.sunShadowMatrix,Ke.sunShadowCascade.value=se.state.sunShadowCascade,Ke.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ke.spotLightMatrix.value=se.state.spotLightMatrix,Ke.spotLightMap.value=se.state.spotLightMap,Ke.pointShadowMatrix.value=se.state.pointShadowMatrix),ee.numLightProbeGrids=Bd(w.state.lightProbeGridArray),ee.currentProgram=wt,ee.uniformsList=null,wt}function X0(C,Y,le,ee,se){let Ne=We.get(C),Xe=Ne.currentProgram.id+","+ee+","+se,Fe=Ne.programVariants.get(Xe);return Fe===void 0?(Fe=ca(C,Y,le),Ne.programVariants.set(Xe,Fe)):(Ne.currentProgram=Fe,Ne.uniformsList=null,Ne.outputColorSpace=ee,Ne.toneMapping=se),Fe}function zd(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=Vr.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Hd(C,Y){let le=We.get(C);le.outputColorSpace=Y.outputColorSpace,le.batching=Y.batching,le.batchingColor=Y.batchingColor,le.instancing=Y.instancing,le.instancingColor=Y.instancingColor,le.instancingMorph=Y.instancingMorph,le.skinning=Y.skinning,le.morphTargets=Y.morphTargets,le.morphNormals=Y.morphNormals,le.morphColors=Y.morphColors,le.morphTargetsCount=Y.morphTargetsCount,le.numClippingPlanes=Y.numClippingPlanes,le.numIntersection=Y.numClipIntersection,le.vertexAlphas=Y.vertexAlphas,le.vertexTangents=Y.vertexTangents,le.toneMapping=Y.toneMapping}function Y0(C,Y,le,ee,se){Y.isScene!==!0&&(Y=ze),Ge.resetTextureUnits();let Ne=Y.fog,Xe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?Y.environment:null,Fe=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Mt.workingColorSpace,He=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,je=I.get(ee.envMap||Xe,He),it=ee.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,wt=!!le.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ke=!!le.morphAttributes.position,yt=!!le.morphAttributes.normal,sn=!!le.morphAttributes.color,Gt=ri;ee.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Gt=R.toneMapping);let Vt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,An=Vt!==void 0?Vt.length:0,Ye=We.get(ee),Fn=w.state.lights;if(Z===!0&&(oe===!0||C!==J)){let $t=C===J&&ee.id===B;re.setState(ee,C,$t)}let Ft=!1,Ns=!1;ee.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Fn.state.version||se.isBatchedMesh&&Ye.batching===!1||!se.isBatchedMesh&&Ye.batching===!0||se.isBatchedMesh&&Ye.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&Ye.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&Ye.instancing===!1||!se.isInstancedMesh&&Ye.instancing===!0||se.isSkinnedMesh&&Ye.skinning===!1||!se.isSkinnedMesh&&Ye.skinning===!0||se.isInstancedMesh&&Ye.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Ye.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Ye.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Ye.instancingMorph===!1&&se.morphTexture!==null||Ye.envMap!==je||ee.fog===!0&&Ye.fog!==Ne||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==re.numPlanes||Ye.numIntersection!==re.numIntersection)||Ye.vertexAlphas!==it||Ye.vertexTangents!==wt||Ye.morphTargets!==Ke||Ye.morphNormals!==yt||Ye.morphColors!==sn||Ye.morphTargetsCount!==An||Ye.numLightProbeGrids!==Bd(w.state.lightProbeGridArray)?Ft=!0:(Ye.outputColorSpace!==Fe||Ye.toneMapping!==Gt)&&(Ns=!0):(Ft=!0,Ye.__version=ee.version);let Rn=Ye.currentProgram;(Ft===!0||Ns===!0)&&(Rn=Ns===!0?X0(ee,Y,se,Fe,Gt):ca(ee,Y,se),L&&ee.isNodeMaterial&&L.onUpdateProgram(ee,Rn,Ye));let Po=!1,ds=!1,Fs=!1,It=Rn.getUniforms(),Mn=Ye.uniforms;if(ye.useProgram(Rn.program)&&(Po=!0,ds=!0,Fs=!0),ee.id!==B&&(B=ee.id,ds=!0),Po||J!==C){ye.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),It.setValue(z,"projectionMatrix",C.projectionMatrix),It.setValue(z,"viewMatrix",C.matrixWorldInverse);let fn=It.map.cameraPosition;fn!==void 0&&fn.setValue(z,Se.setFromMatrixPosition(C.matrixWorld)),nt.logarithmicDepthBuffer&&It.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&It.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,ds=!0,Fs=!0)}if(Ye.needsLights&&(Fn.state.sunShadowMap.length>0&&It.setValue(z,"sunShadowMap",Fn.state.sunShadowMap,Ge),Fn.state.directionalShadowMap.length>0&&It.setValue(z,"directionalShadowMap",Fn.state.directionalShadowMap,Ge),Fn.state.spotShadowMap.length>0&&It.setValue(z,"spotShadowMap",Fn.state.spotShadowMap,Ge),Fn.state.pointShadowMap.length>0&&It.setValue(z,"pointShadowMap",Fn.state.pointShadowMap,Ge)),se.isSkinnedMesh){It.setOptional(z,se,"bindMatrix"),It.setOptional(z,se,"bindMatrixInverse");let $t=se.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),It.setValue(z,"boneTexture",$t.boneTexture,Ge))}se.isBatchedMesh&&(It.setOptional(z,se,"batchingTexture"),It.setValue(z,"batchingTexture",se._matricesTexture,Ge),It.setOptional(z,se,"batchingIdTexture"),It.setValue(z,"batchingIdTexture",se._indirectTexture,Ge),It.setOptional(z,se,"batchingColorTexture"),se._colorsTexture!==null&&It.setValue(z,"batchingColorTexture",se._colorsTexture,Ge));let ui=le.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&k.update(se,le,Rn),(ds||Ye.receiveShadow!==se.receiveShadow)&&(Ye.receiveShadow=se.receiveShadow,It.setValue(z,"receiveShadow",se.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&Y.environment!==null&&(Mn.envMapIntensity.value=Y.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=Q1()),ds){if(It.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ye.needsLights&&$0(Mn,Fs),Ne&&ee.fog===!0&&Pe.refreshFogUniforms(Mn,Ne),Pe.refreshMaterialUniforms(Mn,ee,ce,ne,w.state.transmissionRenderTarget[C.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let $t=M,fn=0;for(let wi of w.state.lightProbeGridArray)wi.texture!==null&&($t.textures[fn]=wi.texture,$t.min[fn]=wi.boundingBox.min,$t.max[fn]=wi.boundingBox.max,$t.resolution[fn]=wi.resolution,$t.intensity[fn]=wi.intensity,fn++);for(let wi in $t)$t[wi].length=fn;Mn.probesSH.value=$t.textures,Mn.probesMin.value=$t.min,Mn.probesMax.value=$t.max,Mn.probesResolution.value=$t.resolution,Mn.probesIntensity.value=$t.intensity}Vr.upload(z,zd(Ye),Mn,Ge)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Vr.upload(z,zd(Ye),Mn,Ge),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&It.setValue(z,"center",se.center),It.setValue(z,"modelViewMatrix",se.modelViewMatrix),It.setValue(z,"normalMatrix",se.normalMatrix),It.setValue(z,"modelMatrix",se.matrixWorld),ee.uniformsGroups!==void 0){let $t=ee.uniformsGroups;for(let fn=0,wi=$t.length;fn<wi;fn++){let Gd=$t[fn];Re.update(Gd,Rn),Re.bind(Gd,Rn)}}return Rn}function $0(C,Y){C.ambientLightColor.needsUpdate=Y,C.sunLights.needsUpdate=Y,C.sunLightShadows.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Z0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,Y,le){let ee=We.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),We.get(C.texture).__webglTexture=Y,We.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:le,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let le=We.get(C);le.__webglFramebuffer=Y,le.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,le=0){G=C,F=Y,U=le;let ee=null,se=!1,Ne=!1;if(C){let Fe=We.get(C);if(Fe.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(z.FRAMEBUFFER,Fe.__webglFramebuffer),O.copy(C.viewport),X.copy(C.scissor),j=C.scissorTest,ye.viewport(O),ye.scissor(X),ye.setScissorTest(j),B=-1;return}else if(Fe.__webglFramebuffer===void 0)Ge.setupRenderTarget(C);else if(Fe.__hasExternalTextures)Ge.rebindTextures(C,We.get(C.texture).__webglTexture,We.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let it=C.depthTexture;if(Fe.__boundDepthTexture!==it){if(it!==null&&We.has(it)&&(C.width!==it.image.width||C.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(C)}}let He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ne=!0);let je=We.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(je[Y])?ee=je[Y][le]:ee=je[Y],se=!0):C.samples>0&&Ge.useMultisampledRTT(C)===!1?ee=We.get(C).__webglMultisampledFramebuffer:Array.isArray(je)?ee=je[le]:ee=je,O.copy(C.viewport),X.copy(C.scissor),j=C.scissorTest}else O.copy(fe).multiplyScalar(ce).round(),X.copy(K).multiplyScalar(ce).round(),j=ie;if(le!==0&&(ee=b),ye.bindFramebuffer(z.FRAMEBUFFER,ee)&&ye.drawBuffers(C,ee),ye.viewport(O),ye.scissor(X),ye.setScissorTest(j),se){let Fe=We.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Fe.__webglTexture,le)}else if(Ne){let Fe=Y;for(let He=0;He<C.textures.length;He++){let je=We.get(C.textures[He]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+He,je.__webglTexture,le,Fe)}}else if(C!==null&&le!==0){let Fe=We.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fe.__webglTexture,le)}B=-1};function Vd(C){let Y=We.get(C);return(Y.__readFormat!==C.format||Y.__readType!==C.type)&&(Y.__readFormat=C.format,Y.__readType=C.type,Y.__formatReadable=nt.textureFormatReadable(C.format),Y.__typeReadable=nt.textureTypeReadable(C.type)),Y}this.readRenderTargetPixels=function(C,Y,le,ee,se,Ne,Xe,Fe=0){if(!(C&&C.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(He=He[Xe]),Array.isArray(He)&&(He=He[0]),He){let je=ye.getBoundFramebuffer(z.READ_FRAMEBUFFER);ye.bindFramebuffer(z.READ_FRAMEBUFFER,He);try{let it=C.textures[Fe],wt=it.format,Ke=it.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Fe);let yt=Vd(it);if(yt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ee&&le>=0&&le<=C.height-se&&z.readPixels(Y,le,ee,se,be.convert(wt),be.convert(Ke),Ne)}finally{ye.bindFramebuffer(z.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(C,Y,le,ee,se,Ne,Xe,Fe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(He=He[Xe]),Array.isArray(He)&&(He=He[0]),He)if(Y>=0&&Y<=C.width-ee&&le>=0&&le<=C.height-se){let je=ye.getBoundFramebuffer(z.READ_FRAMEBUFFER);ye.bindFramebuffer(z.READ_FRAMEBUFFER,He);let it=C.textures[Fe],wt=it.format,Ke=it.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Fe);let yt=Vd(it);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,sn),z.bufferData(z.PIXEL_PACK_BUFFER,Ne.byteLength,z.STREAM_READ),z.readPixels(Y,le,ee,se,be.convert(wt),be.convert(Ke),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(z.READ_FRAMEBUFFER,je);let Gt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ap(z,Gt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,sn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ne),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(sn),z.deleteSync(Gt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,le=0){let ee=Math.pow(2,-le),se=Math.floor(C.image.width*ee),Ne=Math.floor(C.image.height*ee),Xe=Y!==null?Y.x:0,Fe=Y!==null?Y.y:0;Ge.setTexture2D(C,0),ye.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,le,0,0,Xe,Fe,se,Ne),ye.unbindTexture()},this.copyTextureToTexture=function(C,Y,le=null,ee=null,se=0,Ne=0){let Xe,Fe,He,je,it,wt,Ke,yt,sn,Gt=C.isCompressedTexture?C.mipmaps[Ne]:C.image;if(le!==null)Xe=le.max.x-le.min.x,Fe=le.max.y-le.min.y,He=le.isBox3?le.max.z-le.min.z:1,je=le.min.x,it=le.min.y,wt=le.isBox3?le.min.z:0;else{let It=Math.pow(2,-se);Xe=Math.floor(C.width*It),Fe=Math.floor(C.height*It),C.isDataArrayTexture?He=Gt.depth:C.isData3DTexture?He=Math.floor(Gt.depth*It):He=1,je=0,it=0,wt=0}ee!==null?(Ke=ee.x,yt=ee.y,sn=ee.z):(Ke=0,yt=0,sn=0);let Vt=be.convert(Y.format),An=be.convert(Y.type),Ye;Y.isData3DTexture?(Ge.setTexture3D(Y,0),Ye=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ge.setTexture2DArray(Y,0),Ye=z.TEXTURE_2D_ARRAY):(Ge.setTexture2D(Y,0),Ye=z.TEXTURE_2D),ye.activeTexture(z.TEXTURE0),ye.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),ye.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),ye.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Fn=ye.getParameter(z.UNPACK_ROW_LENGTH),Ft=ye.getParameter(z.UNPACK_IMAGE_HEIGHT),Ns=ye.getParameter(z.UNPACK_SKIP_PIXELS),Rn=ye.getParameter(z.UNPACK_SKIP_ROWS),Po=ye.getParameter(z.UNPACK_SKIP_IMAGES);ye.pixelStorei(z.UNPACK_ROW_LENGTH,Gt.width),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Gt.height),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,je),ye.pixelStorei(z.UNPACK_SKIP_ROWS,it),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,wt);let ds=C.isDataArrayTexture||C.isData3DTexture,Fs=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let It=We.get(C),Mn=We.get(Y),ui=We.get(It.__renderTarget),$t=We.get(Mn.__renderTarget);ye.bindFramebuffer(z.READ_FRAMEBUFFER,ui.__webglFramebuffer),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let fn=0;fn<He;fn++)ds&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(C).__webglTexture,se,wt+fn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,We.get(Y).__webglTexture,Ne,sn+fn)),z.blitFramebuffer(je,it,je+Xe,it+Fe,Ke,yt,Ke+Xe,yt+Fe,z.DEPTH_BUFFER_BIT,z.NEAREST);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(se!==0||C.isRenderTargetTexture||We.has(C)){let It=We.get(C),Mn=We.get(Y);ye.bindFramebuffer(z.READ_FRAMEBUFFER,D),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let ui=0;ui<He;ui++)ds?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.__webglTexture,se,wt+ui):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,It.__webglTexture,se),Fs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mn.__webglTexture,Ne,sn+ui):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mn.__webglTexture,Ne),se!==0?z.blitFramebuffer(je,it,je+Xe,it+Fe,Ke,yt,Ke+Xe,yt+Fe,z.COLOR_BUFFER_BIT,z.NEAREST):Fs?z.copyTexSubImage3D(Ye,Ne,Ke,yt,sn+ui,je,it,Xe,Fe):z.copyTexSubImage2D(Ye,Ne,Ke,yt,je,it,Xe,Fe);ye.bindFramebuffer(z.READ_FRAMEBUFFER,null),ye.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fs?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Ye,Ne,Ke,yt,sn,Xe,Fe,He,Vt,An,Gt.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(Ye,Ne,Ke,yt,sn,Gt.width,Gt.height,He,Vt,Gt.data):z.texSubImage3D(Ye,Ne,Ke,yt,sn,Xe,Fe,He,Vt,An,Gt):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ne,Ke,yt,Xe,Fe,Vt,An,Gt.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ne,Ke,yt,Gt.width,Gt.height,Vt,Gt.data):z.texSubImage2D(z.TEXTURE_2D,Ne,Ke,yt,Xe,Fe,Vt,An,Gt);ye.pixelStorei(z.UNPACK_ROW_LENGTH,Fn),ye.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ft),ye.pixelStorei(z.UNPACK_SKIP_PIXELS,Ns),ye.pixelStorei(z.UNPACK_SKIP_ROWS,Rn),ye.pixelStorei(z.UNPACK_SKIP_IMAGES,Po),Ne===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&z.generateMipmap(Ye),ye.unbindTexture()},this.initRenderTarget=function(C){We.get(C).__webglFramebuffer===void 0&&Ge.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ge.setTextureCube(C,0):C.isData3DTexture?Ge.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ge.setTexture2DArray(C,0):Ge.setTexture2D(C,0),ye.unbindTexture()},this.resetState=function(){F=0,U=0,G=null,ye.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var At=(i,e,t)=>new H(i/255,e/255,t/255),$p={id:"no",dir:"no/",LIMIT:75,START:14,FINISH:1056,JOINS:[466.6,846.3],menu:[118,.9],view:[560,560,640],exposure:1,bloom:.035,knee:.86,grade:[1.07,.16,.2],PAL:[{top:At(150,189,228),mid:At(141,181,220),low:At(182,204,228),cloud:At(184,206,230),lit:At(214,226,240),shade:At(172,191,214),near:At(168,191,219),sun:new H(.45,.72,.28),cl:[.165,.035,.05,170],fog:1/11e3,drift:.16,hide:1,flakes:160,wind:3},{top:At(163,185,214),mid:At(172,193,220),low:At(182,201,225),cloud:At(178,198,224),lit:At(217,230,244),shade:At(168,187,213),near:At(160,181,208),sun:new H(-.25,.8,.3),cl:[.9,.3,.15,150],fog:1/13e3,drift:.42,hide:0,flakes:420,wind:6},{top:At(127,153,178),mid:At(130,157,182),low:At(134,161,186),cloud:At(130,157,182),lit:At(168,190,211),shade:At(144,169,194),near:At(138,164,190),sun:new H(-.15,.85,.35),cl:[.9,.3,.05,190],fog:1/11e3,drift:1,hide:0,flakes:1500,wind:12}],ASP:[[.315,.372,.437],[.33,.388,.452],[.325,.4,.462]],photos:["photo_1680_500.jpg","photo_1685_1180.jpg","photo_1692_250.jpg"],photoLimit:[1851,1330,1538],HOUSES:[[[190,52,-.5,.5,11,6,2.7,1],[206,60,-.5,.5,7,5,2.4,0],[430,-50,1.1,-.2,14,5,2.3,0],[560,-26,0,.15,11,6,2.6,1],[585,-36,0,.1,8,5,2.4,0],[640,24,0,-.2,10,6,2.6,0]],[[720,-120,0,.4,9,6,2.5,0]],[]],tongues:[[150,9,1,1.9],[214,10,-1,2.3],[286,9,1,2.2],[352,11,-1,2.7],[418,10,1,2.4],[520,12,-1,3],[572,11,1,2.6],[628,12,-1,2.6],[684,12,1,3],[738,11,-1,3.1],[790,12,1,2.8],[874,12,-1,3.3],[909,11,1,2.7],[944,12,-1,2.9],[978,11,1,3.2],[1010,11,-1,3],[1038,9,1,2.4],[1085,12,-1,2.6]],WARP:[null,null,{u0:260,c:2.9,w:45}],wind:(i,e)=>{let t=e(800,880,i);return t+e(480,540,i)*(1-t)*.32},windPush:[.35,1.9],gustHud:i=>i>800,snowy:(i,e)=>.35+.6*e(500,1e3,i),ghost:[.12,.42,1.9,1]},eM={id:"iz",lit:!0,dir:"iz/",LIMIT:140,START:14,FINISH:1886,JOINS:[],menu:[64,.9],roadFile:"webp",view:[900],exposure:.74,bloom:.085,knee:.6,grade:[1.06,.1,.16],PAL:[{top:At(96,142,196),mid:At(150,178,206),low:At(214,208,190),cloud:At(205,200,186),lit:At(226,220,204),shade:At(120,150,190),near:At(188,196,206),sun:new H(.159,.082,-.984),cl:[.2,.05,.05,170],fog:1/42e3,drift:1,hide:0,flakes:260,wind:11}],ASP:[[.36,.37,.39]],sunC:[4.5,3.75,1.9],skyC:[.115,.215,.36],photos:[],HOUSES:[[]],tongues:[],WARP:[null],wind:(i,e)=>.55+.25*e(250,420,i)-.3*e(1180,1300,i)+.5*e(1480,1640,i),windPush:[.5,2.1],windDir:[.375,.927],gustHud:()=>!0,snowy:()=>.25,ghost:[.12,.42,1.9,1]},tM={id:"h3",lit:!0,dir:"h3/",LIMIT:135,START:14,FINISH:1824,JOINS:[],menu:[1330,.9],roadFile:"webp",view:[1e3],far:24e3,exposure:.95,bloom:.05,knee:.5,grade:[1.04,.05,.16],ootf:.2,PAL:[{top:At(120,160,205),mid:At(160,182,206),low:At(178,194,208),cloud:At(200,206,212),lit:At(236,236,226),shade:At(140,160,185),near:At(208,212,212),sun:new H(.94,.215,.266),cl:[.2,.05,.05,170],fog:1/6e4,drift:.3,hide:0,flakes:40,wind:5}],ASP:[[.36,.37,.39]],sunC:[3,2.9,2.05],skyC:[.36,.42,.42],photos:[],HOUSES:[[]],tongues:[[120,10,1,3.3],[196,11,-1,3.2],[262,10,1,3.6],[345,12,-1,3.6],[398,10,1,3.2],[470,12,1,3.9],[540,11,-1,3.7],[596,10,1,3.4],[668,13,-1,4.2],[742,11,1,3.8],[800,11,-1,3.5],[866,12,1,4.1],[938,12,-1,4],[1e3,10,1,3.5],[1066,12,-1,4.1],[1130,11,1,3.9],[1205,12,-1,4.2],[1262,10,1,3.7],[1338,12,-1,4],[1404,11,1,4],[1476,12,1,3.7],[1540,12,-1,4.2],[1612,11,1,4],[1680,12,-1,4],[1746,11,1,3.9],[1786,9,-1,3.2]],WARP:[null],wind:(i,e)=>.12+.3*e(420,620,i)-.15*e(1250,1500,i),windPush:[.3,1.3],windDir:[.45,.893],gustHud:()=>!1,snowy:()=>.06,ghost:[.12,.42,1.9,1]},er={no:$p,iz:eM,h3:tM},ro=new URLSearchParams(location.search).get("h"),Ae=er[ro]||$p,wn=!!Ae.lit,ss=Ae.id==="iz",en=Ae.id==="h3";var tt=(i,e,t)=>Math.min(Math.max(i,e),t),kt=(i,e,t)=>i+(e-i)*t,St=(i,e,t)=>(t=tt((t-i)/(e-i),0,1),t*t*(3-2*t));var Et={get(i){try{return localStorage.getItem("karliyol."+i)}catch{return null}},set(i,e){try{localStorage.setItem("karliyol."+i,String(e))}catch{}}};var Zp=new URLSearchParams(location.search).get("tel"),Ui=document.documentElement,xn=Zp?Zp==="1":matchMedia("(hover:none) and (pointer:coarse)").matches,_n=xn?{dpr:2.2,px:24e5,aniso:4,fog:5,grid:1.6,shadow:512,stone:1024,crust:2048}:{dpr:99,px:3840*2400,aniso:16,fog:8,grid:1,shadow:1024,stone:2048,crust:2048},zc=i=>Ui.classList.toggle("touch",i),ao=()=>Ui.classList.contains("touch");zc(xn);xn&&document.querySelector("meta[name=theme-color]")?.setAttribute("content","#16222e");var Hc=()=>Ui.classList.contains("flip");function Kp(i=!Hc()){Ui.classList.toggle("flip",i),Et.set("ters",i?1:0)}Ui.classList.toggle("flip",Et.get("ters")==="1");var zh=matchMedia("(orientation:portrait)"),Vc=()=>zh.matches&&ao(),Jp=(()=>{try{return new URLSearchParams(location.search).has("olc")&&sessionStorage.setItem("karliyol.olc","1"),sessionStorage.getItem("karliyol.olc")==="1"}catch{return!1}})(),jp=matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches||navigator.standalone===!0,rs={can:!!(Ui.requestFullscreen||Ui.webkitRequestFullscreen),get on(){return!!(document.fullscreenElement||document.webkitFullscreenElement)},async set(i){try{i&&!this.on?(await(Ui.requestFullscreen?Ui.requestFullscreen({navigationUI:"hide"}):Ui.webkitRequestFullscreen()),await screen.orientation?.lock?.("landscape")):!i&&this.on&&await(document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen())}catch{}}};var nM=/^(sk\.json|sk\.gz|A_(alb|nor)\.jpg|(no|h3)\/bitki\.webp|h3\/(yol|yan|rnk)\d\d\.webp)$/,em=i=>xn&&nM.test(i),iM=i=>em(i)?"tel/"+i:i,Qp=()=>window.__A,Gc=new Map;function sM(i){let e=i.startsWith("tel/"),t=e?i.slice(4):i;return t.includes("/")&&!t.startsWith(Ae.dir)||e!==em(t)}var rM=i=>({jpg:"image/jpeg",webp:"image/webp"})[i.split(".").pop()]||"application/octet-stream";function aM(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n}async function tm(i,e){let t=window.__F?.[i],n=await fetch("assets/"+(t?`${t.file}?v=${t.v}`:i));if(!n.ok)throw new Error(i+" "+n.status);if(!e||!n.body)return n.arrayBuffer();let s=n.body.getReader(),r=[],a=0;for(;;){let{done:c,value:h}=await s.read();if(c)break;r.push(h),a+=h.length,e(h.length)}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o.buffer}async function nm(i){let e=window.__F;if(!e)return;let t=Object.keys(e).filter(o=>!sM(o)),n=t.reduce((o,l)=>o+e[l].size,0),s=0,r=t.sort((o,l)=>e[l].size-e[o].size),a=async()=>{for(let o;o=r.shift();)for(let l=0;;l++){let c=0;try{Gc.set(o,await tm(o,h=>{c+=h,s+=h,i(Math.min(1,s/n))}));break}catch(h){if(s-=c,l>1)throw h;await new Promise(d=>setTimeout(d,800*(l+1)))}}};return await Promise.all([1,2,3,4,5,6].map(a)),!0}async function As(i){if(Qp())return aM(Qp()[i]).buffer;let e=iM(i);if(Gc.has(e)){let t=Gc.get(e);return Gc.delete(e),t}return tm(e)}async function tr(i){return JSON.parse(new TextDecoder().decode(await As(i)))}async function oo(i){let e=new Blob([await As(i)],{type:rM(i)});return createImageBitmap(e,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})}var oM={load:["Yol haz\u0131rlan\u0131yor\u2026 %{}","Getting the road ready\u2026 {}%"],fail:["Oyun a\xE7\u0131lamad\u0131. Bu sayfay\u0131 g\xFCncel Chrome, Edge ya da Safari ile a\xE7.","The game could not open. Try a current Chrome, Edge or Safari."],fail_net:["Oyunun dosyalar\u0131 indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.","The game\u2019s files could not be downloaded. Check your connection and reload the page."],fail_lost:["Ekran kart\u0131 g\xF6r\xFCnt\xFCy\xFC b\u0131rakt\u0131. S\xFCrmeye devam etmek i\xE7in sayfay\u0131 yenile.","The graphics card dropped the picture. Reload the page to ride on."],reload:["Sayfay\u0131 yenile","Reload the page"],back:["\u2190 Projeler","\u2190 Projects"],title:["Karl\u0131 Yol 2","Snow Road 2"],pick:["Haritan\u0131 se\xE7","Choose your map"],maps:["Harita se\xE7","Choose map"],bestm:["En iyi s\xFCren {} sn","Your best {} s"],nobest:["Hen\xFCz s\xFCre yok","No time yet"],no_name:["Norve\xE7 \xB7 Hemsedal","Norway \xB7 Hemsedal"],no_info:["Rv52 \xB7 1,0 km \xB7 kapal\u0131 hava, sonunda tipi","Rv52 \xB7 1.0 km \xB7 overcast, a blizzard at the end"],iz_name:["\u0130zlanda \xB7 Vatnalei\xF0","Iceland \xB7 Vatnalei\xF0"],iz_info:["56 numaral\u0131 yol \xB7 1,9 km \xB7 al\xE7ak g\xFCne\u015F, yerden esen kar","Road 56 \xB7 1.9 km \xB7 low sun, drifting snow"],h3_name:["\u0130zlanda \xB7 Bat\u0131 Fiyortlar\u0131","Iceland \xB7 Westfjords"],h3_info:["60 numaral\u0131 yol \xB7 1,8 km \xB7 alt\u0131n otlar, deniz k\u0131y\u0131s\u0131","Road 60 \xB7 1.8 km \xB7 golden grass beside the sea"],no_lead:["{} saniye i\xE7inde biti\u015Fe ula\u015F. Gri asfalt tutar ve h\u0131zland\u0131r\u0131r, beyaz kar kayd\u0131r\u0131r.","Reach the finish within {} seconds. Grey asphalt grips and is fast, white snow slides."],iz_lead:["{} saniye i\xE7inde biti\u015Fe ula\u015F. Islak asfalt tutar, kar kayd\u0131r\u0131r; soldan esen r\xFCzg\xE2r seni sa\u011Fa iter.","Reach the finish within {} seconds. Wet asphalt grips, snow slides; the wind from the left pushes you to the right."],h3_lead:["{} saniye i\xE7inde biti\u015Fe ula\u015F. Kuru asfalt tutar, beyaz \u015Feritler ve yolun kenar\u0131 kayd\u0131r\u0131r, otlar tekerle\u011Fi yakalar.","Reach the finish within {} seconds. Dry asphalt grips, white streaks and the road\u2019s edge slide, grass catches the wheels."],play:["Ba\u015Fla","Start"],lang:["English","T\xFCrk\xE7e"],turn:["Telefonu yan \xE7evir","Turn your phone sideways"],turn2:["D\xF6nm\xFCyorsa telefonun y\xF6n kilidini kapat.","If nothing happens, switch off the phone\u2019s orientation lock."],drag:["kayd\u0131r","slide"],b_push:["\u0130T","PUSH"],b_tuck:["\xC7\xD6MEL","TUCK"],b_brake:["FREN","BRAKE"],how1:["Sol ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Left thumb: slide to steer"],how1r:["Sa\u011F ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Right thumb: slide to steer"],how2:["B\xFCy\xFCk d\xFC\u011Fme: yava\u015Fken it, h\u0131zlan\u0131nca \xE7\xF6mel","Large button: push when slow, tuck when fast"],how3:["K\xFC\xE7\xFCk d\xFC\u011Fme: fren","Small button: brake"],side0:["Y\xF6n: solda","Steering: left"],side1:["Y\xF6n: sa\u011Fda","Steering: right"],full:["Tam ekran","Full screen"],full1:["Tam ekrandan \xE7\u0131k","Leave full screen"],inst0:["iPhone\u2019da taray\u0131c\u0131, sitelere tam ekran izni vermiyor. Oyunu ana ekrana eklersen adres \xE7ubu\u011Fu olmadan a\xE7\u0131l\u0131r:","On an iPhone the browser does not let a page fill the screen. Added to the home screen, the game opens without the address bar:"],inst1:["Safari\u2019de sa\u011F \xFCstteki Payla\u015F d\xFC\u011Fmesine dokun (kare ve yukar\u0131 ok).","In Safari tap Share at the top right (a square with an arrow up)."],inst2:["\u201CAna Ekrana Ekle\u201Dyi se\xE7.","Choose \u201CAdd to Home Screen\u201D."],inst3:["Ana ekrandaki Karl\u0131 Yol 2 simgesinden a\xE7.","Open it from the Snow Road 2 icon on your home screen."],ok:["Tamam","OK"],restart:["Ba\u015Ftan","Restart"],k1:["Y\xF6n ver","Steer"],k2:["Yava\u015Fken it, h\u0131zl\u0131yken \xE7\xF6mel","Push when slow, tuck when fast"],k3:["Kayarak fren","Slide to brake"],k4:["Ba\u015Ftan, duraklat, ses","Restart, pause, sound"],no_credit:["Yol, da\u011Flar ve renkler Rv52 Hemsedal videolar\u0131ndan. Arazi: Kartverket (CC BY 4.0). Yol \xE7izgisi: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, mountains and colours come from videos of Rv52, Hemsedal. Terrain: Kartverket (CC BY 4.0). Road line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],iz_credit:["Yol, g\xF6ky\xFCz\xFC ve \u0131\u015F\u0131k Sn\xE6fellsnes\u2019teki 56 numaral\u0131 yolun videosundan. Arazi: ArcticDEM (Polar Geospatial Center), Mapzen arazi karolar\u0131. Yol ve elektrik hatt\u0131: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, sky and light come from a video of road 56 on Sn\xE6fellsnes. Terrain: ArcticDEM (Polar Geospatial Center), Mapzen terrain tiles. Road and power line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],h3_credit:["Yol, yama\xE7, deniz ve g\xF6ky\xFCz\xFC, 60 numaral\u0131 yolda Foss\xE1 \xE7iftli\u011Finin \xF6n\xFCnden ge\xE7en bir videodan. Arazi: ArcticDEM (Polar Geospatial Center). Yol ve binalar: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, hillside, sea and sky come from a video driving past the farm Foss\xE1 on road 60. Terrain: ArcticDEM (Polar Geospatial Center). Road and buildings: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],lic:["Lisanslar","Licences"],tleft:["saniye kald\u0131","seconds left"],kmh:["km/sa","km/h"],no0:["A\xE7\u0131k vadi","Open valley"],no1:["Plato","Plateau"],no2:["Tipi","Blizzard"],iz0:["Vatnalei\xF0","Vatnalei\xF0"],h30:["Foss\xE1 k\u0131y\u0131s\u0131","The Foss\xE1 shore"],gust:["yan r\xFCzg\xE2r","side wind"],grip:["Asfalt tutuyor","Asphalt grips"],ice:["Kar kayd\u0131r\u0131yor","Snow slides"],deep:["Derin kar","Deep snow"],h3deep:["Yoldan \xE7\u0131kt\u0131n","Off the road"],go:["BA\u015ELA","GO"],start:["BA\u015ELANGI\xC7","START"],finish:["B\u0130T\u0130\u015E","FINISH"],paused:["Duraklat\u0131ld\u0131","Paused"],pause:["Duraklat","Pause"],resume:["Devam et","Resume"],son:["Ses a\xE7\u0131k","Sound on"],soff:["Ses kapal\u0131","Sound off"],rec:["Yeni en iyi s\xFCre","New best time"],done:["Biti\u015Fe ula\u015Ft\u0131n","You reached the finish"],late:["S\xFCre doldu","Time is up"],sec:["{} sn","{} s"],left:["{} m kald\u0131","{} m to go"],pc:["%{}","{}%"],fps:["{} kare/sn","{} fps"],best:["En iyi s\xFCren {} sn","Your best {} s"],e1:["Ortalama h\u0131z","Average speed"],e2:["D\xFC\u015F\xFC\u015F","Falls"],e3:["Karda ge\xE7en s\xFCre","Time on snow"],e4:["En iyi s\xFCre","Best time"],again:["Tekrar s\xFCr","Ride again"],board:["S\xFCre tablosu","Leaderboard"],b_wait:["Y\xFCkleniyor\u2026","Loading\u2026"],b_none:["Hen\xFCz kimse yok. \u0130lk s\xFCreyi sen yaz.","Nobody here yet. Set the first time."],b_off:["Tabloya ula\u015F\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","The leaderboard can\u2019t be reached. Check your connection."],b_falls:["{} d\xFC\u015F\xFC\u015F","{} falls"],b_fall1:["1 d\xFC\u015F\xFC\u015F","1 fall"],b_fall0:["d\xFC\u015Fmeden","no falls"],b_phone:["telefon","phone"],b_you:["{} (sen)","{} (you)"],b_race:["Yar\u0131\u015F","Race"],close:["Kapat","Close"],r_send:["Tabloya yaz\u0131l\u0131yor\u2026","Sending to the leaderboard\u2026"],r_place:["Tabloda {}. s\u0131radas\u0131n","You are number {} on the board"],r_fail:["Tabloya yaz\u0131lamad\u0131. Ba\u011Flant\u0131 gelince yeniden denenecek.","Could not reach the board. It will be sent when you are back online."],r_name:["S\xFCreni tabloya yaz","Put your time on the board"],share:["Arkada\u015F\u0131na g\xF6nder","Challenge a friend"],shared:["Ba\u011Flant\u0131 kopyaland\u0131","Link copied"],sharet:["Karl\u0131 Yol 2, {}: {} sn. Hayaletimi ge\xE7ebilir misin?","Snow Road 2, {}: {} s. Can you beat my ghost?"],n_title:["Tabloda g\xF6r\xFCnecek ad\u0131n","Your name on the board"],n_note:["Ad\u0131n\u0131, s\xFCreni ve s\xFCr\xFC\u015F\xFCn\xFC herkes g\xF6r\xFCr. Ger\xE7ek ad\u0131n\u0131 yazman gerekmez.","Everyone can see your name, your time and your ride. It need not be your real name."],n_short:["En az 2 harf yaz.","Use at least 2 letters."],n_bad:["Bu ad olmaz. Ba\u015Fka bir ad yaz.","This name won\u2019t do. Choose another one."],n_edit:["Ad\u0131n\u0131 de\u011Fi\u015Ftir","Change your name"],n_new:["Ad\u0131n\u0131 yaz","Enter your name"],n_del:["Kayd\u0131m\u0131 sil","Delete my record"],n_del2:["Silinsin mi? Bir daha dokun","Delete it? Tap again"],n_gone:["Kayd\u0131n silindi","Your record is deleted"],save:["Kaydet","Save"],cancel:["Vazge\xE7","Cancel"],g_vs:["Rakip: {}","Opponent: {}"],g_up:["bir \xFCst s\u0131radaki","next one up"],g_top:["birinci","first place"],g_me:["kendi en iyin","your own best"],g_off:["yok","none"],g_wait:["aran\u0131yor\u2026","looking\u2026"],g_you:["En iyi s\xFCren","Your best"],g_call:["{} seni yar\u0131\u015Fa \xE7a\u011F\u0131rd\u0131","{} challenges you"],live:["Canl\u0131 yar\u0131\u015F","Live race"],l_lead:["En \xE7ok d\xF6rt ki\u015Fi, herkes kendi cihaz\u0131nda, ayn\u0131 anda ba\u015Flar. Oda kur, kodu arkada\u015F\u0131na g\xF6nder.","Up to four riders, each on their own device, all starting together. Open a room and send the code to a friend."],l_make:["Oda kur","Open a room"],l_or:["ya da kodla kat\u0131l:","or join with a code:"],l_join:["Kat\u0131l","Join"],l_code:["Oda kodu","Room code"],l_go:["Yar\u0131\u015F\u0131 ba\u015Flat","Start the race"],l_again:["Yeni yar\u0131\u015F","New race"],l_back:["Yar\u0131\u015Fa d\xF6n","Back to the race"],l_leave:["Odadan \xE7\u0131k","Leave the room"],l_host:["oday\u0131 kuran","host"],l_ready:["haz\u0131r","ready"],l_riding:["yar\u0131\u015F\u0131yor","riding"],l_late:["bitiremedi","not finished"],l_left:["ayr\u0131ld\u0131","has left"],l_alone:["En az bir arkada\u015F\u0131n kat\u0131l\u0131nca ba\u015Flatabilirsin.","You can start as soon as a friend has joined."],l_host2:["{} ba\u015Flat\u0131nca yar\u0131\u015F ba\u015Flar.","The race starts when {} starts it."],l_wait:["Yar\u0131\u015F s\xFCr\xFCyor.","The race is on."],l_set:["HAZIR OL","GET READY"],l_none:["B\xF6yle bir oda yok. Kodu kontrol et.","There is no such room. Check the code."],l_full:["Oda dolu: en \xE7ok d\xF6rt ki\u015Fi.","The room is full: four riders at most."],l_bad:["Kod d\xF6rt harf olmal\u0131.","The code has four letters."],l_off:["Odaya ba\u011Flan\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","Could not connect to the room. Check your connection."],l_text:["Karl\u0131 Yol 2\u2019de yar\u0131\u015Fal\u0131m: {}. Oda kodu: {}","Race me in Snow Road 2: {}. Room code: {}"],g_gone:["Bu s\xFCr\xFC\u015F art\u0131k yok","This ride no longer exists"]},Rs=new URLSearchParams(location.search).get("lang");try{Rs||=localStorage.getItem("karliyol.dil")}catch{}Rs!=="tr"&&Rs!=="en"&&(Rs=(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en");var lo=()=>Rs,Le=(i,...e)=>e.reduce((t,n)=>t.replace("{}",()=>n),(oM[i]||[i,i])[Rs==="tr"?0:1]),Wn=(i,e=1)=>{let t=i.toFixed(e);return Rs==="tr"?t.replace(".",","):t};function im(i){Rs=i;try{localStorage.setItem("karliyol.dil",i)}catch{}}var Hh=wn?Ae.windDir[0].toFixed(4):".98723",Vh=wn?Ae.windDir[1].toFixed(4):".15932",gt=`
`+(wn?`#define LIT 1
`:"")+(ss?`#define IZ 1
`:"")+(en?`#define H3 1
`:"")+`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray;
uniform vec3 uCam; uniform float uTime; uniform sampler2D uNoise, uPano;
uniform vec3 uSkyTop, uSkyMid, uSkyLow, uCloud, uLit, uShade, uNearSnow, uSun;
uniform vec4 uAtm;    // x haze per metre, y squall, z blowing snow, w cloud in front of the peaks
uniform vec4 uCl;     // x cloud top (elevation), y softness, z mottling, w height where the light starts
uniform float uShear; uniform vec3 uWarp; // z warp: start, factor, width (factor 0 = none)
const float PI = 3.14159265;
float gSun = 1.;      // how much of the sun this point sees; every shader sets it before it asks for light
float sat(float x) { return clamp(x, 0., 1.); }
vec4 N2(vec2 p) { return texture(uNoise, p); }
float fbm(vec2 p) { return N2(p).a; }
vec3 lin(vec3 c) { return pow(max(c, 0.), vec3(2.2)); }
vec3 dis(vec3 c) { return pow(max(c, 0.), vec3(1. / 2.2)); }

// The haze every surface fades into comes from a small panorama of the sky, redrawn each frame (sky.js).
// Rows are packed towards the horizon: elevation = sign(w) w^2 90 deg.
vec2 panoUV(vec3 d) {
  float el = asin(clamp(d.y, -1., 1.)), w = sign(el) * sqrt(abs(el) / (PI * .5));
  return vec2(atan(d.x, -d.z) / (2. * PI) + .5, w * .5 + .5);
}
// world bend: the road's long slope, and the compressed distance of the long-lens third video
vec3 warpP(vec3 p) {
  p.y += uShear * p.z;
  if (uWarp.y > 0.) { float x = (-p.z - uWarp.x) / uWarp.z, sp = x > 30. ? x : log(1. + exp(x)); p.z += (1. - 1. / uWarp.y) * sp * uWarp.z; }
  return p;
}
#ifdef LIT
uniform vec3 uSunC, uSkyC; uniform float uSunK; // sunlight and skylight on snow; uSunK: how much sun the place around the camera gets
// light in, light out. The haze is the sky's own light, and it glows towards the sun.
vec3 atmos(vec3 c, vec3 wp, float real) {
  vec3 v = wp - uCam; float D = length(v); v /= D; vec3 hz = textureLod(uPano, panoUV(vec3(v.x, max(v.y, .012), v.z)), 0.).rgb;
  float T = exp(-real * uAtm.x), mu = max(dot(v, uSun), 0.);
  return c * T + hz * (1. + .9 * pow(mu, 8.)) * (1. - T);
}
// Light on snow with normal n: the blue sky from above, and the low sun, which only reaches what leans towards it.
float gBack = 1.;     // rough snow seen against the low sun shows the camera the shaded backs of its ripples: the share of the sun's light that still comes this way
float backlit(vec3 toCam) { return mix(1., .34, smoothstep(.1, .85, -dot(normalize(toCam.xz + 1e-5), normalize(uSun.xz)))); }
vec3 domeLight(vec3 n, float ao) {
  float up = n.y * .5 + .5;
  return uSkyC * (mix(.5, 1., up) * mix(.55, 1., ao)) + uSunC * (max(dot(n, uSun), 0.) * gSun * gBack * mix(.7, 1., ao));
}
vec3 FIN(vec3 c, vec3 wp, float real) { return atmos(c, wp, real); }   // a lit colour -> what the frame stores
vec3 OUT(vec3 c) { return c; }
#else
vec3 atmos(vec3 c, vec3 wp, float real) {
  vec3 v = wp - uCam; float D = length(v); vec4 hz = textureLod(uPano, panoUV(v / D), 0.);
  c = mix(c, mix(uSkyLow, hz.rgb, .5), 1. - exp(-real * uAtm.x));
  float sq = 1. - exp(-min(max(D - 3., 0.), 280.) * uAtm.y * .05 * (.7 + .6 * hz.a));
  return mix(c, uSkyLow * 1.02, sat(sq));
}
// Light on a surface with normal n, relative to flat open snow (= 1). Overcast dome, a brighter side where the sun hides, and snow bounce from below.
vec3 domeLight(vec3 n, float ao) {
  float up = n.y * .5 + .5, key = max(dot(n, uSun), 0.) / max(uSun.y, .2);
  float e = mix(.42, 1., up) * .66 + key * .34;
  vec3 tint = mix(vec3(.86, .94, 1.08), vec3(1.), sat(e)); // shade is bluer
  return tint * e * mix(vec3(.45, .52, .64), vec3(1.), ao);
}
vec3 FIN(vec3 c, vec3 wp, float real) { return lin(atmos(dis(c), wp, real)); }
vec3 OUT(vec3 c) { return lin(c); }   // a display colour -> what the frame stores
#endif
`,co=wn?`
// the filmed sky: a sharp window ahead (smooth part x detail), a coarse dome around it, and the sun's own disc, which the camera could only clip
uniform sampler2D tSkyD, tSkyLo, tDome; uniform vec4 uSkyWin; // half width, lowest and highest elevation of the window (radians); brightness of the disc
vec3 skyCol(vec3 d) {
  float az = atan(d.x, -d.z), el = asin(clamp(d.y, -1., 1.));
  vec3 c = texture(tDome, vec2(az / (2. * PI) + .5, clamp((1.0647 - el) / 1.1170, .004, .996))).rgb;
  vec2 u = vec2(az / (2. * uSkyWin.x) + .5, (uSkyWin.z - el) / (uSkyWin.z - uSkyWin.y));
  float w = smoothstep(0., .05, u.x) * smoothstep(1., .95, u.x) * smoothstep(0., .10, u.y) * step(u.y, 1.);
  if (w > 0.) { vec2 q = clamp(u, vec2(.001), vec2(.999)); c = mix(c, texture(tSkyLo, q).rgb * lin(texture(tSkyD, q).rgb) * 3., w); }
#ifndef PANO
  float mu = dot(d, uSun), th = acos(clamp(mu, -1., 1.));
  c += vec3(1., .86, .58) * uSkyWin.w * (smoothstep(.0058, .0042, th) + .020 * exp(-th * 55.) + .0035 * exp(-th * 14.));
#endif
  return c;
}
`:`
vec3 skyCol(vec3 d) {
  float el = asin(clamp(d.y, -1., 1.)), az = atan(d.x, -d.z); vec2 q = vec2(az * .55, el * 1.25);
  vec2 wv = vec2(uTime * .0006, 0.);
  float n = fbm(q * .55 + wv), n2 = fbm(q * 1.7 + vec2(.3 + uTime * .001, .2)), n3 = fbm(q * 5.1 + vec2(uTime * .0016, .61) + (n2 - .5) * .35);
  vec3 up = mix(uSkyMid, uSkyTop, smoothstep(.05, .42, el + (n - .5) * .25));
  float top = uCl.x + (n - .5) * .17 + (n2 - .5) * .085 + (n3 - .5) * .030;
  float c = smoothstep(top + uCl.y, top - uCl.y * 1.4, el);
  // cloud body: brighter where it bulges towards the light, greyer in the folds
  vec3 cl = mix(uCloud, uSkyLow, smoothstep(.10, .0, el + (n2 - .5) * .06));
  float fold = (n2 - .5) * .9 + (n3 - .5) * .45; cl *= 1. + fold * .15;
  vec3 r = mix(up, cl, c); r *= 1. + uCl.z * ((n - .5) * .9 + (n2 - .5) * .42 + (n3 - .5) * .16);
  return r;
}
`,qr=`
float drift(vec2 sd, float h) {
  const float ca = ${Hh}, sa = ${Vh}; vec2 w = vec2(sd.y * ca + sd.x * sa, sd.x * ca - sd.y * sa); float t = uTime;
  vec4 n = N2(vec2(w.x * .006 - t * .055, w.y * .017 + .1 * sin(t * .13))); float g = smoothstep(.42, .72, n.a);
#ifdef LIT
  // The snow runs over the tar in ribbons a hand to a forearm wide and many metres long, almost straight, with bare tar between them;
  // a gust brings more of them, not wider ones. (Seen along the wind, as on this road, anything shorter looks like curls.)
  // They swing slowly from side to side but do not wiggle (the swing is read from a blurred copy of the noise); each is a soft plume some metres long, not a line.
  vec4 nl = textureLod(uNoise, vec2(w.x * .006 - t * .055, w.y * .017 + .1 * sin(t * .13)), 3.5); w.y += (nl.g - .5) * 1.7 + (nl.b - .5) * .7;
  float s1 = N2(vec2(w.x * .009 - t * .11, w.y * .30 + h * .9)).g, s2 = N2(vec2(w.x * .019 - t * .24, w.y * .62 + .37 + h * 1.7)).b;
  float s3 = N2(vec2(w.x * .037 - t * .48, w.y * 1.25 + .11 + h * 2.9)).g, s4 = N2(vec2(w.x * .07 - t * .9, w.y * 2.7 + .5)).r;
  float k = clamp(uAtm.z, 0., 1.2), lo = mix(.66, .50, k * (.45 + .55 * g)), s = smoothstep(lo, lo + .24, s1 * .34 + s2 * .30 + s3 * .20 + s4 * .16); return s * (.45 + .55 * g);
#else
  w.y += (n.g - .5) * 4.2 + (n.b - .5) * 1.6; // the streaks snake along
  float s1 = N2(vec2(w.x * .011 - t * .135, w.y * .105 + h * .9)).g, s2 = N2(vec2(w.x * .027 - t * .30, w.y * .31 + .37 + h * 1.7)).b;
  float s3 = N2(vec2(w.x * .06 - t * .62, w.y * .83 + .11 + h * 2.9)).g;
  float s = smoothstep(.50, .88, s1 * .56 + s2 * .34 + s3 * .16); return s * (.25 + .95 * g);
#endif
}
`,Xr=`
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`,Gh=`
vec3 enc(vec3 c) { c = max(c, 0.); return pow(c / (1. + max(c.r, max(c.g, c.b)) * .25), vec3(1. / 2.2)); }
vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
`;var Wh=`
uniform sampler2DArray tSide, tSideC; uniform vec4 uSG, uSCG; // of each: rows a metre, metres a layer, rows of overlap, rows
uniform vec4 uSide;                                           // columns left of the road, columns in all, first distance
uniform vec2 uSideR;                                          // furthest distance left, right
uniform vec4 uLast;                                           // the last layer of the road's pictures (brightness, colour) and of the land's
const vec3 LW = vec3(.27, .67, .06);
vec2 rowOf(float s, vec4 g, float last) { float lay = clamp(floor(s / g.y), 0., last); return vec2(((s - lay * g.y) * g.x + g.z) / g.w, lay); }
vec3 lit(float l, vec3 c) { c *= c; return c * (min(l * l / max(dot(c, LW), 1e-3), 6.) * 1.7); }
float sideU(float d, out float k) { // the column of a place d metres beside the road; k: picture widths a metre there
  float a = max(abs(d), uSide.z), l = log(a / uSide.z), L = log(uSideR.x / uSide.z), R = log(uSideR.y / uSide.z), n = uSide.y - uSide.x;
  k = (d < 0. ? (uSide.x - 1.) / L : (n - 1.) / R) / a / uSide.y; float x = d < 0. ? (uSide.x - 1.) * (1. - l / L) + .5 : uSide.x + (n - 1.) * l / R + .5; return clamp(x, .5, uSide.y - .5) / uSide.y; }
vec3 sideAt(float s, float d) { float k; vec2 r = rowOf(max(s, 0.), uSCG, uLast.w); vec3 c = textureLod(tSideC, vec3(sideU(d, k), r), 1.5).rgb; return c * c * 1.7; }
`,Wc=(i,e)=>{let t=s=>({value:new Je(...s)}),n=i.yan;return{tSide:{value:e.light},tSideC:{value:e.colour},uSG:t(n.g),uSCG:t(i.rnk.g),uSide:t([n.left,n.w,n.d0,0]),uSideR:{value:new Te(n.dl,n.dr)},uLast:t([i.yol.n-1,i.yrn.n-1,n.n-1,i.rnk.n-1])}},sm=(i,e,t)=>i+qr+e+Wh+`
uniform sampler2DArray tRoad, tRoadC, tFine; uniform sampler2D tCr, tGr; uniform vec4 uRG, uRCG; uniform float uHalf, uBias, uSeaY;
varying vec3 vW, vN; varying vec2 vT; varying float vReal;
${t}
// the film's own grain, finer than its pictures of the road can hold: four squares from bare tar to snow, chosen by how bright the place is
float grain(vec2 sd, vec2 gx, vec2 gy, float lum) {
  float x = clamp(log(max(lum, .02) / .055) / .95, 0., 2.999), i = floor(x), f = smoothstep(.15, .85, x - i); const vec2 z = vec2(2.4, 8.); vec2 q = sd.yx / z, a = gx.yx / z, b = gy.yx / z;
  float A = textureGrad(tFine, vec3(q, i), a, b).r, B = textureGrad(tFine, vec3(q, i + 1.), a, b).r; return mix(A * A, B * B, f) * 4.; }
void main() {
  float s = vR.x, d = vR.y, ss = mapS(s), ad = abs(d); vec2 sd = vec2(s, d); vec3 V = uCam - vW; float D = length(V); V /= D;
  vec2 gx = dFdx(sd), gy = dFdy(sd); float px = min(length(gx), length(gy)), bias = exp2(uBias), near = smoothstep(.20, .03, px);
  float wr = 1. - smoothstep(4.95, 5.4, ad); vec3 F = vec3(0.);
  if (wr > 0.) { // the road and its edges
    float u = d / uHalf * .5 + .5, dir = (s < 0. ? -1. : 1.) * (abs(s) > uL ? -1. : 1.); vec2 r = rowOf(ss, uRG, uLast.x), rc = rowOf(ss, uRCG, uLast.y), kx = vec2(.5 / uHalf, dir * uRG.x / uRG.w), kc = vec2(kx.x, dir * uRCG.x / uRCG.w);
    F = lit(textureGrad(tRoad, vec3(u, r), gx.yx * kx * bias, gy.yx * kx * bias).r, textureGrad(tRoadC, vec3(u, rc), gx.yx * kc, gy.yx * kc).rgb) * wr; }
  if (wr < 1.) { // the land beside it
    float k, u = sideU(d, k), t = max(s, -1.2); vec2 r = rowOf(t, uSG, uLast.z), rc = rowOf(t, uSCG, uLast.w), kx = vec2(k, uSG.x / uSG.w), kc = vec2(k, uSCG.x / uSCG.w);
    F += lit(textureGrad(tSide, vec3(u, r), gx.yx * kx * bias, gy.yx * kx * bias).r, textureGrad(tSideC, vec3(u, rc), gx.yx * kc, gy.yx * kc).rgb) * (1. - wr); }
  // powder blown across the lanes (maps.js): the film's own snow, taken from the white edge 420 m along
  { vec2 tg = tongue(vec2(ss, d)); if (tg.x > -1. && ad < 7.) {
      float n1 = N2(vec2(d * .55, s * .065)).g, n2 = N2(vec2(d * 1.9, s * .21) + .4).b, n3 = N2(vec2(d * 5.3, s * .8) + .7).r, cv = smoothstep(-.12, .40, tg.x + (n1 - .5) * .8 + (n2 - .5) * .7 + (n3 - .5) * .5) * (.80 + .20 * smoothstep(.2, 1.2, tg.x)) * smoothstep(6.6, 5., ad + (n2 - .5) * 1.5 + (n3 - .5) * .7);
      if (cv > .003) { float sq = 421. + abs(mod(s, 56.) - 28.), dq = 3.5 + abs(mod(d, 1.7) - .85); vec2 kx = vec2(.5 / uHalf, uRG.x / uRG.w), kc = vec2(kx.x, uRCG.x / uRCG.w); float u = dq / uHalf * .5 + .5;
        vec3 sn = lit(textureGrad(tRoad, vec3(u, rowOf(sq, uRG, uLast.x)), gx.yx * kx * bias, gy.yx * kx * bias).r, textureGrad(tRoadC, vec3(u, rowOf(sq, uRCG, uLast.y)), gx.yx * kc, gy.yx * kc).rgb); F = mix(F, sn * mix(.96, .80, smoothstep(900., 1300., s)), cv); } } }
  // the shore: black rock and seaweed as far as the tide reaches
  if (d > 40.) { float h = vW.y - uSeaY, w1 = N2(sd * vec2(.021, .043)).g, w2 = N2(sd * vec2(.11, .19) + .3).b, far = smoothstep(90., 170., d), wet = smoothstep(mix(2.3, 7.5, far), mix(1.1, 4.5, far), h + (w1 - .5) * 1.6); F = mix(F, vec3(.034, .030, .025) * (.4 + 1.5 * w2) + F * .06, wet); }
  // what is it? Grass is golden, snow bright, tar dark
  float lum = dot(F, LW), gold = (F.r - F.b) / (F.r + .03), grass = smoothstep(.36, .60, gold) * smoothstep(3.6, 4.8, ad); vec3 c = F;
  if (px < .09 && grass < .99) c *= mix(1., max(1. + (grain(sd, gx, gy, lum) - 1.) * 1.55, .06), (1. - grass) * smoothstep(.09, .05, px) * smoothstep(60., 24., ad));
  if (grass > .01) { // stalks and tussocks
    vec4 c1 = texture(tCr, sd.yx / vec2(2.3, 3.1), uBias), g2 = texture(tGr, sd.yx / vec2(.55, 1.9) + .2, uBias); c *= exp(grass * ((c1.b - .45) * .8 * near + (g2.b - .5) * .7 * smoothstep(.034, .005, px))); }
  float sh = skShadow(vW); c *= mix(vec3(1.), vec3(.36, .40, .49), sh);
  // a little powder runs over the tar
  float dr = drift(sd, 0.) * uAtm.z * (1. - smoothstep(3.8, 5.2, ad)), graze = max(dot(V, normalize(vN)), .035); c = mix(c, uSkyC * 1.2 + uSunC * .16, (1. - exp(-dr * .05 / graze)) * .8);
  gl_FragColor = vec4(c, 1.);
}`,lM=gt+`uniform vec3 uEye; uniform vec4 uWin; varying vec2 vF; varying vec3 vW, vN; void main() { vec3 v = position - uEye; float az = degrees(atan(v.x, -v.z)), el = degrees(atan(v.y, length(v.xz)));
  vF = vec2((az - uWin.x) / (uWin.y - uWin.x), (uWin.w - el) / (uWin.w - uWin.z)); vW = position; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,cM=gt+`uniform sampler2D tFar, tCliff; uniform vec4 uCl0[3]; varying vec2 vF; varying vec3 vW, vN;
void main() {
  vec3 R = texture(tFar, clamp(vF, vec2(.001, .004), vec2(.999, .996))).rgb, c = R * R * 1.7; float o = max(max(-vF.x, vF.x - 1.) * 30., 0.);
  if (o > 0.) { // land the strip does not hold: dark rock in layers, snow on its ledges, grass lower down
    vec3 n = normalize(vN); float g = fbm(vW.xz * .004), r = fbm(vW.xz * .031), e = N2(vec2(vW.y * .021, g * .6)).g, k = .55 + 1.1 * max(dot(n, uSun), 0.);
    vec3 l = mix(vec3(.13, .115, .10) * (.5 + e), vec3(.80, .84, .82), smoothstep(.45, .68, e * .55 + r * .35 + n.y * .18)); l = mix(vec3(.52, .37, .17) * (.7 + .6 * r), l, smoothstep(60., 130., vW.y + (g - .5) * 90.)); c = mix(c, l * k, min(o, 1.)); }
  // the cliffs above the road's end: a frame of the film, thrown back from where it was taken
  vec4 w = vec4(vW, 1.); vec3 q = vec3(dot(uCl0[0], w), dot(uCl0[1], w), dot(uCl0[2], w));
  if (q.z > 250.) { vec2 u = q.xy / q.z; float f = smoothstep(-.02, .03, u.x) * smoothstep(1., .90, u.x) * smoothstep(-.03, .01, u.y) * smoothstep(1., .93, u.y); if (f > 0.) { vec3 K = texture(tCliff, clamp(u, vec2(.002), vec2(.998))).rgb; c = mix(c, K * K * 1.7, f); } }
  gl_FragColor = vec4(c, 1.); }`,uM=gt+`uniform sampler2D tFar; uniform vec4 uWin; varying vec3 vW;
void main() {
  vec3 v = vW - uCam; float D = length(v); v /= D; float az = degrees(atan(v.x, -v.z)), el = degrees(asin(v.y)); vec2 u = vec2((az - uWin.x) / (uWin.y - uWin.x), (uWin.w - el) / (uWin.w - uWin.z));
  vec3 R = textureLod(tFar, clamp(u, vec2(.002, .02), vec2(.998, .985)), 3. * smoothstep(-.35, -1., el)).rgb, film = R * R * 1.7;
  float t = uTime; vec2 p = vW.xz; float a = N2(p * vec2(.011, .021) + t * vec2(.0021, .0013)).g - .5, b = N2(p * vec2(.043, .067) - t * vec2(.006, .004)).b - .5, w = N2(p * vec2(.0021, .0009) + vec2(t * .0004, 0.)).a;
  float calm = smoothstep(.42, .60, w); vec3 n = normalize(vec3((a * .5 + b * .35) * mix(.10, .03, calm), 1., (a * .35 - b * .5) * mix(.10, .03, calm)));
  vec3 r = reflect(v, n); r.y = abs(r.y) + .02; float nv = max(dot(-v, n), 0.), F = .02 + .98 * pow(1. - nv, 5.) * .72; vec3 sky = textureLod(uPano, panoUV(normalize(r)), 0.).rgb;
  vec3 c = mix(vec3(.030, .062, .070), sky, F) * (.90 + .20 * (a + b)); // deep water, and the sky in it
  c = mix(c, film * (1. + (a * .7 + b * .5) * .5), smoothstep(-2.6, -.7, el)); gl_FragColor = vec4(c, 1.); }`;function rm(i,e,t,n,s,r){return new pt(e,new lt({vertexShader:lM,fragmentShader:cM,side:Kt,uniforms:{...i,tFar:{value:t},tCliff:{value:n},uCl0:{value:[0,4,8].map(o=>new Je(...r.slice(o,o+4)))},uEye:{value:new H(...s.eye)},uWin:{value:new Je(...s.win)}}}))}function am(i,e,t,n,[s,r]){let a=[],l=[],c=[];for(let d=40;d<23e3;d*=1.12)a.push(d);a.forEach(d=>{for(let u=0;u<=180;u++){let p=u/180*Math.PI*2;l.push(s+d*Math.sin(p),n-d*d/2/74e5,r-d*Math.cos(p))}});for(let d=0;d<a.length-1;d++)for(let u=0;u<180;u++){let p=d*181+u,g=p+180+1;c.push(p,p+1,g,p+1,g+1,g)}let h=new _t;return h.setAttribute("position",new dt(l,3)),h.setIndex(c),new pt(h,new lt({vertexShader:gt+"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:uM,side:Kt,uniforms:{...i,tFar:{value:e},uWin:{value:new Je(...t.win)}}}))}var{LIMIT:uo,START:Bn,FINISH:ei,JOINS:as}=Ae,Yr=1,_i=1.75,qh=9.5,nr=i=>{let e=0;for(;e<as.length&&i>=as[e];)e++;return e},om={s:Bn,d:.55,v:0,psi:0,phi:0,steer:0,time:uo,tuck:0,push:0,ph:0,brake:0,fall:0,slip:0,vib:0,inv:0,falls:0,snow:0,wasSnow:0,deep:0,gust:0,windV:0,wob:0,shake:0,snowT:0,runT:0};function lm(i,e){let t={...om,mode:"load",t:0,roll:0,fdir:1,stand:1,count:0},n={l:0,r:0,u:0,d:0},s=4.9;function r(u){t.inv>0||t.fall>0||(t.fall=1e-4,t.fdir=u||1,t.falls++,t.shake=.35,e.thud(),e.spray(46,2.6))}function a(u,p,g){if(t.fall+=u/_i,t.v=Math.max(0,t.v-8.5*u),t.s+=t.v*u,t.d=kt(t.d,tt(t.d,p+.5,g-.5),Math.min(1,u*2.2)),t.phi*=1-u*3,t.psi*=1-u*3,Math.random()<t.v*u*5&&e.spray(2,1.2),t.fall<1)return;t.fall=0,t.inv=1.4,t.v=3.2,t.psi=t.phi=t.slip=0;let y=0,f=9;for(let m=p+.5;m<g-.4;m+=.15){let x=i.snowAt(t.s+3,m)+i.snowAt(t.s+8,m)+Math.abs(m-t.d)*.25;x<f&&(f=x,y=m)}t.d=kt(t.d,y,.8)}function o(u){let p=i.scenes[nr(t.s-s)],g=t.mode==="run";t.t+=u,g&&(t.time-=u,t.runT+=u),t.inv>0&&(t.inv-=u);let[y,f]=i.edges(t.s),m=Math.max(y-t.d,t.d-f),x=t.deep=tt((m-.12)/.75,0,1);t.snow+=((m>0?1:i.snowAt(t.s,t.d))-t.snow)*Math.min(1,u*14);let S=t.snow;if(t.fall>0){a(u,y,f),g&&l();return}let M=g?n.r-n.l:0;t.steer+=tt(M-t.steer,-u*5.5,u*5.5);let T=g&&n.u,w=g&&n.d,v=T&&!w&&t.v<qh;t.brake+=((w&&t.v>.4?1:0)-t.brake)*Math.min(1,u*7),t.push+=((v?1:0)-t.push)*Math.min(1,u*6),t.tuck+=((T&&!v&&!w?1:0)-t.tuck)*Math.min(1,u*4.5),t.push>.05?t.ph+=u*1.28:t.ph=.7;let _=kt(.42,.185,tt(t.v/14,0,1))*kt(1,2.1,S)*(1-.25*t.tuck),E=t.wob>0?Math.sin(t.t*38)*.05*t.wob:0;t.wob=Math.max(0,t.wob-u*1.4),t.phi+=(t.steer*_+E-t.phi)*Math.min(1,u*kt(5.2,3,S)),t.psi+=(t.phi-t.psi)*Math.min(1,u*kt(7.5,1.05,S)*(.35+.65*Math.min(1,9/Math.max(3,t.v)))),t.psi-=p.kappa(t.s)*t.v*u*kt(.12,.85,S);let R=t.slip;t.slip=t.phi-t.psi,Math.abs(R)>.2&&S<.35&&t.wasSnow>.6&&t.v>9&&(t.wob=Math.min(1.4,Math.abs(R)*4),t.shake=Math.max(t.shake,.12),t.v*=.95,Math.abs(R)>.37&&r(Math.sign(R))),t.wasSnow=kt(t.wasSnow,S,Math.min(1,u*6)),t.gust=tt(Ae.wind(t.s,St),0,1.2)*St(.25,.85,.5+.5*Math.sin(t.t*.95+1.2)*Math.sin(t.t*.37+.4)),t.windV+=((g?t.gust*kt(Ae.windPush[0],Ae.windPush[1],S)*St(.4,3.5,t.v):0)-t.windV)*Math.min(1,u*3);let P=(kt(17.4,12.2,S)+2.3*t.tuck)*(1-.7*x),L=(P-t.v)*(t.v<P?.075+.05*t.tuck:.42);if(g||(L=t.mode==="end"?-t.v*.55:0),t.push>.3){let b=t.ph%1;b>.06&&b<.56&&(L+=kt(5.6,3,S)*t.push)}if(L-=t.brake*kt(6.8,3,S)*(t.v>.2?1:0)+x*(2.5*St(.3,2.5,t.v)+t.v*.75),t.v=Math.max(0,t.v+L*u),g&&t.v<.6&&!T&&!w&&(t.v+=.5*u),t.s+=t.v*Math.cos(t.psi)*u,t.d+=(t.v*Math.sin(t.psi)+t.windV)*u,t.roll+=t.v*u/.037,t.vib=tt(t.v/18,0,1)*kt(1,.35,S),x>.62&&t.v>6.5&&r(Math.sign(t.d)),m>1.05&&(t.d+=(t.d>0?-1:1)*(m-1.05),t.psi*=.6,t.v>4&&(t.v*=1-u*3)),g&&(S>.5&&(t.snowT+=u),l()),S>.45&&t.v>4||x>.1||t.brake>.5&&t.v>2){let b=t.v*u*(S*3.2+x*8+t.brake*3+Math.abs(t.slip)*14);e.spray(Math.floor(b)+(Math.random()<b%1?1:0),0)}}function l(){t.s>=ei?c(!0):t.time<=0&&c(!1)}function c(u){t.mode="end";let p=u?(t.s-ei)/Math.max(1,t.v*Math.cos(t.psi)):0,g=Math.min(uo,t.runT-p);e.end({ok:u,t:g,falls:t.falls,snow:t.runT?t.snowT/t.runT:0,avg:(Math.min(t.s,ei)-Bn)/Math.max(1,g)*3.6,left:Math.max(0,ei-t.s)})}let h={aim:.4,next:0};function d(){if(n.u=1,t.t>h.next){h.next=t.t+.25;let[p,g]=i.edges(t.s+t.v*.8),y=1e9;for(let f=p+.35;f<g-.35;f+=.12){let m=Math.abs(f-t.d)*.35+Math.max(0,.7-(f-p))*2+Math.max(0,.7-(g-f))*2;for(let x of[.35,.7,1.1,1.6])m+=i.snowAt(t.s+t.v*x,f);m<y&&(y=m,h.aim=f)}}let u=h.aim-t.d-Math.sin(t.psi)*t.v*.4;n.r=u>.1?1:0,n.l=u<-.1?1:0}return{G:t,K:n,step:o,demo:d,restart(){Object.assign(t,om,{count:3.2,mode:"count"}),h.next=0},release(){n.l=n.r=n.u=n.d=0},setBack(u){s=u}}}var Xh=Ae.HOUSES;async function cm(){let i=await tr(Ae.dir+"world.json"),e=await As(Ae.dir+"world.bin"),t=([E,R])=>new Float32Array(e,E,R),n=([E,R])=>new Int16Array(e,E,R),s=([E,R])=>new Int8Array(e,E,R),r=t(i.edge),a=new Uint8Array(e,i.snowData[0],i.snowData[1]),o=i.L,l=E=>(E=Math.abs(E),E>o&&(E=2*o-E),Math.min(Math.max(E,0),o-.3)),c=(E,R)=>{let P=Math.min(Math.max(Math.floor(R),0),E.length-2),L=Math.min(Math.max(R-P,0),1);return E[P]+(E[P+1]-E[P])*L},h=E=>{let R=l(E)/i.edgeStep,P=Math.min(Math.floor(R),r.length/2-2),L=R-P;return[r[P*2]*(1-L)+r[P*2+2]*L,r[P*2+1]*(1-L)+r[P*2+3]*L]},[d,u,p]=i.snow,g=(E,R)=>{let P=Math.min(Math.max(l(E)/p,0),u-1.01),L=Math.min(Math.max((R/i.half*.5+.5)*d-.5,0),d-1.01),b=P|0,D=L|0,N=L-D,F=P-b,U=(G,B)=>a[G*d+B];return((U(b,D)*(1-N)+U(b,D+1)*N)*(1-F)+(U(b+1,D)*(1-N)+U(b+1,D+1)*N)*F)/255},y=Ae.tongues,f=(E,R)=>{let P=-1,L=0;for(let[b,D,N,F]of y){let U=(E-b)/(D*1.3);if(Math.abs(U)>=1)continue;let G=h(E)[N<0?0:1],B=F*(1-U*U)**1.7*(1-.35*U),J=B-(R-G)*-N;J>P&&(P=J,L=B)}return[Math.min(P,3),L]},m=(E,R)=>Math.min(1,Math.max(0,f(E,R)[0]/.45)),[x,S]=i.grip||[.14,.42],M=(E,R)=>{let P=(g(E,R)-x)/S;return P=Math.min(Math.max(P,0),1),Math.max(P*P*(3-2*P),m(E,R))},T=Ae.WARP,w=i.scenes.map((E,R)=>{let P={k:R,meta:E,m:E.m,s0:E.s0,step:E.step,n:E.n,px:t(E.px),pz:t(E.pz),th:t(E.th),yr:t(E.yr),rel:E.rel16?Float32Array.from(n(E.rel16),L=>L/50):t(E.rel),hf:n(E.hf),nxf:s(E.nxf),nzf:s(E.nzf),lap:s(E.lap),sv:E.sv?new Uint8Array(e,E.sv[0],E.sv[1]):null,svf:E.svf?new Uint8Array(e,E.svf[0],E.svf[1]):null,cam:E.cam,warp:T[R]};return P.warpZ=L=>{if(!P.warp)return L;let{u0:b,c:D,w:N}=P.warp,F=(-L-b)/N,U=F>30?F:Math.log(1+Math.exp(F));return L+(1-1/D)*U*N},P.path=L=>{let b=(L-P.s0)/P.step;return{x:c(P.px,b),z:c(P.pz,b),th:c(P.th,b),y:c(P.yr,b)}},P.sunAt=L=>P.sv?P.sv[Math.min(Math.max(Math.round((L-P.s0)/P.step),0),P.n-1)*i.cols.length+30]/255:1,P.kappa=L=>{let b=(L-P.s0)/P.step;return(c(P.th,b+3)-c(P.th,b-3))/(6*P.step)},P.relAt=(L,b)=>{let D=i.cols,N=Math.min(Math.max((L-P.s0)/P.step,0),P.n-1.01),F=N|0,U=N-F,G=0;for(;G<D.length-2&&D[G+1]<b;)G++;let B=Math.min(Math.max((b-D[G])/(D[G+1]-D[G]),0),1),J=D.length,O=(X,j)=>P.rel[X*J+j];return(O(F,G)*(1-B)+O(F,G+1)*B)*(1-U)+(O(F+1,G)*(1-B)+O(F+1,G+1)*B)*U},P.bank=(L,b)=>{if(Ae.id==="h3")return 0;let[D,N]=h(L),F=Math.max(D-b,b-N,0),U=(G,B,J)=>(J=Math.min(Math.max((J-G)/(B-G),0),1),J*J*(3-2*J));return U(0,.8,F)*.13+U(.7,3.2,F)*.12*(1-U(5,14,F))+U(.1,1.5,F)*.05*Math.sin(L*.9+b)*Math.sin(L*.37-b*1.3)},P.at=(L,b=0,D=0,N=new H)=>{let F=P.path(L),U=F.x+b*Math.cos(F.th),G=F.z+b*Math.sin(F.th),B=F.y+P.relAt(L,b)+P.bank(L,b)+D;return N.set(U,B+P.m*G,P.warpZ(G))},v(P,Xh[R]),P});function v(E,R){let P=i.cols,L=(N,F)=>{let U=E.path(N);return U.y+E.relAt(N,F)+E.m*(U.z+F*Math.sin(U.th))},b=R.map(([N,F,U])=>[N,F,L(N,F)+U]),D=[];for(let N=0;N<E.n;N++)P.forEach((F,U)=>{let G=E.s0+N*E.step,B=0,J=0;for(let[O,X,j]of b){let W=1-St(6.5,16,Math.hypot(G-O,F-X));W>0&&(B+=W,J+=W*(j-L(G,F)))}B&&D.push([N*P.length+U,J/Math.max(1,B)])});for(let[N,F]of D)E.rel[N]+=F}let _=Ae.lit?await tr(Ae.dir+"esya.json"):null;return i.ot&&(i.grass={ot:i.ot,otData:new Uint8Array(e,i.ot.data[0],i.ot.data[1])}),{meta:i,scenes:w,edges:h,edge:r,tongueField:f,snowAt:M,half:i.half,extra:_}}function Yh(i){let[e,t]=i.meta.fr,n=new Float32Array(e*t*3),s=new Float32Array(e*t*3),r=new Float32Array(e*t),a=i.svf?new Float32Array(e*t):null,[o,l,c,h=0,d=0]=i.meta.far||[90,6800,64],u=new Uint32Array((e-1)*(t-1)*6);for(let y=0;y<e;y++){let f=Math.exp(Math.log(o)+(Math.log(l)-Math.log(o))*y/(e-1));for(let m=0;m<t;m++){let x=(-c+2*c*m/(t-1))*Math.PI/180,S=y*t+m;n[S*3]=h+f*Math.sin(x),n[S*3+1]=i.hf[S]/20,n[S*3+2]=d-f*Math.cos(x);let M=i.nxf[S]/127,T=i.nzf[S]/127;s[S*3]=M,s[S*3+2]=T,s[S*3+1]=Math.sqrt(Math.max(.02,1-M*M-T*T)),r[S]=i.lap[S]/60,a&&(a[S]=i.svf[S]/255)}}let p=0;for(let y=0;y<e-1;y++)for(let f=0;f<t-1;f++){let m=y*t+f;u[p++]=m,u[p++]=m+1,u[p++]=m+t,u[p++]=m+1,u[p++]=m+t+1,u[p++]=m+t}let g=new _t;return g.setAttribute("position",new Rt(n,3)),g.setAttribute("normal",new Rt(s,3)),g.setAttribute("aLap",new Rt(r,1)),a&&g.setAttribute("aSv",new Rt(a,1)),g.setIndex(new Rt(u,1)),g}var ho=`
precision highp float; precision highp int; in vec2 vUv; out vec4 oC;
uvec3 pcg(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; return v; }
vec3 h3(ivec2 p, int per, int seed) { p = ivec2(p.x - per * int(floor(float(p.x) / float(per))), p.y - per * int(floor(float(p.y) / float(per)))); return vec3(pcg(uvec3(p, seed))) / 4294967295.; }
float vn(vec2 u, int per, int seed) { vec2 p = u * float(per), i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.); ivec2 c = ivec2(i);
  return mix(mix(h3(c, per, seed).x, h3(c + ivec2(1, 0), per, seed).x, f.x), mix(h3(c + ivec2(0, 1), per, seed).x, h3(c + ivec2(1, 1), per, seed).x, f.x), f.y); }
float fb(vec2 u, int per, int oct, int seed) { float a = .5, s = 0., t = 0.; for (int i = 0; i < oct; i++) { s += a * vn(u, per, seed + i); t += a; a *= .5; per *= 2; } return s / t; }
// closest chip of a jittered grid: each chip is a random convex polygon. returns 0 in its middle, 1 on its rim
float chip(vec2 u, int per, int seed, float density, vec2 rad, out vec3 id) { vec2 p = u * float(per), i = floor(p), f = p - i; float best = 9.; id = vec3(0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 c = ivec2(i) + ivec2(x, y); vec3 r = h3(c, per, seed), q = h3(c, per, seed + 71); if (r.z > density) continue; vec2 v = vec2(x, y) + .5 + (r.xy - .5) * .8 - f; float R = mix(rad.x, rad.y, q.x), m = 0., a0 = q.y * 6.2832;
    for (int k = 0; k < 6; k++) { float a = a0 + (float(k) + (fract(q.z * 13.7 + float(k) * .618) - .5) * .8) * 1.0472; m = max(m, dot(v, vec2(cos(a), sin(a))) / (R * (.72 + .5 * fract(q.x * 7.3 + float(k) * .414)))); }
    if (m < best) { best = m; id = q; } } return best; }
`,hM=ho+`
void main() { vec2 u = vUv; float n1 = fb(u, 24, 4, 11), n2 = vn(u, 900, 5), n3 = vn(u, 420, 6);
  float h = .16 + .12 * n3 + .06 * n2, al = .115 + .05 * n3 + .05 * n2; vec3 id; vec2 w = u + (vec2(vn(u, 300, 1), vn(u, 300, 2)) - .5) * .0016;
  for (int L = 0; L < 3; L++) { int per = L == 0 ? 430 : L == 1 ? 215 : 128; float den = L == 0 ? .85 : L == 1 ? .80 : .66; float m = chip(w, per, 100 + L * 9, den, L == 2 ? vec2(.36, .62) : vec2(.34, .60), id); float k = smoothstep(1.04, .86, m); if (k <= 0.) continue;
    float tone = .20 + .15 * id.z + .035 * (n1 - .5); if (id.x > .90) tone = .46 + .18 * id.y; if (id.y < .12) tone = .11; tone *= .90 + .20 * n2; float top = (L == 0 ? .40 : L == 1 ? .58 : .78) + .16 * (id.y - .5) - .10 * pow(min(m, 1.), 4.) + .05 * (n2 - .5);
    h = mix(h, top, k); al = mix(al, tone, k); al *= 1. - .45 * smoothstep(.10, .0, abs(m - 1.03)) * step(1., float(L) + .5); }
  oC = vec4(h, al, 0., 1.); }`,dM=ho+`
float ridge(vec2 u, int px, int py, int seed) { float a = 0., t = 0., w = .55; for (int i = 0; i < 4; i++) { vec2 q = u; int per = px; vec2 p = q * vec2(float(px), float(py)), I = floor(p), f = p - I; f = f * f * (3. - 2. * f); ivec2 c = ivec2(I);
    #define H(o) h3(ivec2((c.x + o.x) - px * ((c.x + o.x) / px), (c.y + o.y) - py * ((c.y + o.y) / py)), 4096, seed + i).x
    float v = mix(mix(H(ivec2(0)), H(ivec2(1, 0)), f.x), mix(H(ivec2(0, 1)), H(ivec2(1)), f.x), f.y); v = 1. - abs(2. * v - 1.); a += w * v * v; t += w; w *= .5; px *= 2; py *= 2; } return a / t; }
void main() { vec2 u = vUv; vec2 wv = (vec2(fb(u, 5, 3, 3), fb(u, 5, 3, 4)) - .5); float big = fb(u, 4, 4, 21); vec2 q = fract(u + wv * .045);
  float sas = ridge(q, 5, 14, 40), rip = ridge(fract(q + .37), 12, 46, 60); float soft = fb(u + wv * .02, 22, 4, 30), rough = fb(u, 150, 4, 33), patchy = smoothstep(.42, .62, fb(u, 6, 3, 50));
  float h = .30 * big + .30 * sas * (.35 + .65 * (1. - patchy)) + .10 * rip * (1. - .5 * patchy) + .16 * soft + .075 * rough * (.35 + patchy) ; vec3 id; float c = chip(u, 46, 300, .10 + .10 * patchy, vec2(.10, .34), id); h += .10 * sqrt(max(0., 1. - min(c, 1.) * min(c, 1.))) * (.5 + .5 * id.z);
  oC = vec4(h, 1., 0., 1.); }`,fM=ho+`
void main() { vec2 u = vUv; float h = 0.; vec2 w = u + (vec2(fb(u, 40, 3, 1), fb(u, 40, 3, 2)) - .5) * .020; vec3 id; float gate = smoothstep(.40, .60, fb(u, 5, 3, 9));
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 13 : L == 1 ? 29 : L == 2 ? 62 : 130; float sz = L == 0 ? 1. : L == 1 ? .52 : L == 2 ? .27 : .13; float den = (L == 0 ? .30 : L == 1 ? .42 : L == 2 ? .52 : .60) * (.25 + .75 * gate);
    float m = chip(w + float(L) * .137, per, 400 + L * 17, den, vec2(.16, .52), id); float b = sqrt(max(0., 1. - min(m, 1.) * min(m, 1.))); float n = fb(u, per * 5, 3, 500 + L); b *= .72 + .5 * n; h = max(h, h * .45 + sz * b * (.45 + .55 * id.z)); }
  h += .05 * fb(u, 160, 3, 77); oC = vec4(h, 1., 0., 1.); }`,pM=ho+`
void main() { vec2 u = vUv; vec3 id; float c = chip(u, 96, 5, .9, vec2(.35, .62), id); float c2 = chip(u, 190, 8, .9, vec2(.35, .62), id); float h = .42 * fb(u, 34, 4, 3) + .30 * (1. - min(c, 1.)) + .22 * (1. - min(c2, 1.)) + .06 * vn(u, 256, 2); oC = vec4(h, 1., 0., 1.); }`,mM=ho+`
void main() { vec2 u = vUv, w = u + (vec2(fb(u, 60, 4, 1), fb(u, 60, 4, 2)) - .5) * .030; float h = 0., fine = fb(u, 170, 3, 40), fib = vn(u, 420, 41); vec3 id;
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 9 : L == 1 ? 17 : L == 2 ? 33 : 61; float m = chip(w + float(L) * .211, per, 600 + L * 13, L == 0 ? .55 : .62, vec2(.30, .72), id); float b = max(0., 1. - m * m) * (.35 + .65 * id.z) * (L == 0 ? 1. : L == 1 ? .92 : L == 2 ? .80 : .66); h = max(h, b); }
  h = clamp(h * (.72 + .56 * fine) + (fib - .5) * .16 * smoothstep(.02, .2, h), 0., 1.); oC = vec4(h, clamp(.10 + .55 * fine * fine + .55 * fib * fib, 0., 1.), 0., 1.); }`,gM=`
precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tH; uniform float uStr, uMode; uniform vec2 uCav;
void main() { ivec2 s = textureSize(tH, 0), p = ivec2(gl_FragCoord.xy); 
  #define T(x, y) texelFetch(tH, (p + ivec2(x, y) + s) % s, 0).r
  float l = T(-1, 0), r = T(1, 0), d = T(0, -1), u = T(0, 1), a = T(-1, -1), b = T(1, -1), c = T(-1, 1), e = T(1, 1); vec2 g = vec2((r - l) * 2. + (b + e - a - c), (u - d) * 2. + (c + e - a - b)) / 8. * uStr; vec3 n = normalize(vec3(-g, 1.));
  vec2 ha = texelFetch(tH, p, 0).rg; float cav = 0.; for (int i = 0; i < 4; i++) { float L = uCav.x + float(i) * uCav.y; cav += textureLod(tH, vUv, L).r - ha.x; } cav *= .25; oC = vec4(n.xy * .5 + .5, ha.x, uMode > .5 ? ha.y : clamp(1. - max(cav, 0.) * 4.5 + min(cav, 0.) * -.6 - .12, 0., 1.)); }`,um="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }";function $h(i){let e=new pt(new _t().setAttribute("position",new dt([-1,-1,0,3,-1,0,-1,3,0],3))),t=new Ln,n=new vi;e.frustumCulled=!1,t.add(e);let s=(c,h)=>{e.material=c,i.setRenderTarget(h),i.render(t,n)},r=new lt({glslVersion:ai,vertexShader:um,fragmentShader:gM,uniforms:{tH:{value:null},uStr:{value:1},uMode:{value:0},uCav:{value:new Te(3,1)}},depthTest:!1,depthWrite:!1}),a=(c,h,d,u,p,g)=>{let y={wrapS:Hn,wrapT:Hn,depthBuffer:!1},f=new zt(h,h,{...y,type:hn,minFilter:Sn,generateMipmaps:!0}),m=new zt(h,h,{...y,minFilter:Sn,generateMipmaps:!0,anisotropy:g}),x=new lt({glslVersion:ai,vertexShader:um,fragmentShader:c,depthTest:!1,depthWrite:!1});return s(x,f),r.uniforms.tH.value=f.texture,r.uniforms.uStr.value=d,r.uniforms.uMode.value=u,r.uniforms.uCav.value.set(...p),s(r,m),x.dispose(),f.dispose(),m.texture},o=c=>Math.min(c,_n.aniso,i.capabilities.getMaxAnisotropy()),l={asphalt:a(hM,_n.stone,.0035*_n.stone/1.6,1,[2,1],o(8)),crust:a(dM,_n.crust,.085*_n.crust/6,0,[4,1.2],o(6)),clods:a(fM,1024,.11*1024/3,0,[3,1],o(4)),grain:a(pM,512,.0045*512/.4,0,[2,1],o(4)),scrub:a(mM,1024,.25*1024/12,1,[2,1],o(4))};return i.setRenderTarget(null),r.dispose(),e.geometry.dispose(),l}var Bt=512,Zh=null;function hm(){let i=Zh=new Uint8Array(Bt*Bt*4),e=1234567,t=()=>(e=e*48271%2147483647)/2147483647;[[4,5],[8,5],[16,5]].forEach(([s,r],a)=>{let o=new Float32Array(Bt*Bt),l=1,c=9,h=-9;for(let d=0,u=s;d<r;d++,u*=2,l*=.55){let p=Float32Array.from({length:u*u},t);for(let g=0;g<Bt;g++){let y=g/Bt*u,f=y|0,m=y-f,x=m*m*(3-2*m),S=(f+1)%u;for(let M=0;M<Bt;M++){let T=M/Bt*u,w=T|0,v=T-w,_=v*v*(3-2*v),E=(w+1)%u;o[g*Bt+M]+=l*((p[f*u+w]*(1-_)+p[f*u+E]*_)*(1-x)+(p[S*u+w]*(1-_)+p[S*u+E]*_)*x)}}}for(let d of o)d<c&&(c=d),d>h&&(h=d);for(let d=0;d<Bt*Bt;d++)i[d*4+a]=(o[d]-c)/(h-c)*255});for(let s=0;s<Bt;s++)for(let r=0;r<Bt;r++){let a=(o,l)=>i[((s*o+l)%Bt*Bt+(r*o+l)%Bt)*4];i[(s*Bt+r)*4+3]=a(1,0)*.55+a(2,87)*.27+a(4,210)*.18}let n=new On(i,Bt,Bt);return n.wrapS=n.wrapT=Hn,n.minFilter=Sn,n.magFilter=Ot,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Kh(i,e,t){i=i*Bt-.5,e=e*Bt-.5;let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=(l,c)=>Zh[((c%Bt+Bt)%Bt*Bt+(l%Bt+Bt)%Bt)*4+t];return((o(n,s)*(1-r)+o(n+1,s)*r)*(1-a)+(o(n,s+1)*(1-r)+o(n+1,s+1)*r)*a)/255}var dm=(i,e)=>Kh(i,e,3),Jh=(i,e)=>Zh.subarray((e*Bt+i)*4,(e*Bt+i)*4+4);var fm=`
// x: dense patches (scrub belt, straw), y: scattered growth. 0..1
vec2 growth(int k, vec2 sd) {
  float d = sd.y, a = abs(d), m = fbm(sd * vec2(.0085, .026) + .6), n = N2(sd * vec2(.021, .034) + .13).g, belt = 0., loose = 0.;
  if (k == 0) { belt = d > 0. ? smoothstep(8., 12., d) * smoothstep(50., 26., d) * smoothstep(.50, .62, m) : smoothstep(11., 17., a) * smoothstep(80., 34., a) * smoothstep(.555, .64, m); loose = smoothstep(13., 34., a) * smoothstep(.40, .72, n * .7 + m * .3) * .62; }
  else if (k == 1) { belt = smoothstep(8.5, 11.5, d) * smoothstep(48., 28., d) * smoothstep(.43, .53, m); loose = smoothstep(9., 26., a) * smoothstep(.36, .70, n * .7 + m * .3) * (d > 0. ? .74 : .60); }
  else loose = smoothstep(9., 24., a) * smoothstep(.38, .74, n * .65 + m * .35) * .66;
  return vec2(belt, loose);
}
`;function pm(i,e,t){let n=Math.abs(t),s=dm(e*.0085+.6,t*.026+.6),r=Kh(e*.021+.13,t*.034+.13,1),a=0,o=0,l=(c,h,d)=>c<h?St(c,h,d):1-St(h,c,d);return i===0?(a=t>0?l(8,12,t)*l(50,26,t)*l(.5,.62,s):l(11,17,n)*l(80,34,n)*l(.555,.64,s),o=l(13,34,n)*l(.4,.72,r*.7+s*.3)*.62):i===1?(a=l(8.5,11.5,t)*l(48,28,t)*l(.43,.53,s),o=l(9,26,n)*l(.36,.7,r*.7+s*.3)*(t>0?.74:.6)):o=l(9,24,n)*l(.38,.74,r*.65+s*.35)*.66,[a,o]}var fo=4.4,po=1.5,jh=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),qc=(i,e)=>(i%e+e)%e;function vM(i,e){let[t,n,s]=Jh(qc(i*37+11,512),qc(e*59+23,512)),r=[(31*t+17*n+7*s)%97/97,(13*t+29*n+53*s)%89/89,(7*t+3*n+41*s)%83/83,(19*t+47*n+5*s)%79/79];return{u:r,a:fo-.3-.55*r[1],b:.3+(po-.6)*r[2],r:.05+.14*r[3]*r[3]}}var xM=(i,e,t,n,s)=>(.035+.4*jh(.56,.74,Jh(qc(Math.floor(i*.11),512),qc(Math.floor(e*.11),512))[1]/255)+.3*jh(520,300,t)*(n<0?1:.4))*jh(1.1,2.4,s)*(Math.abs(n)<75?1:0),mm=`
  if (o > .2 && D < 170.) {
    const vec2 RC = vec2(${fo.toFixed(1)}, ${po.toFixed(1)}); vec2 sg = normalize(uSun.xz), tg = vec2(-sg.y, sg.x), P = vec2(dot(vW.xz, sg), dot(vW.xz, tg)), ci = floor(P / RC);
    vec3 b = floor(texelFetch(uNoise, ivec2(mod(ci * vec2(37., 59.) + vec2(11., 23.), 512.)), 0).rgb * 255. + .5);
    vec4 u = fract(vec4(dot(b, vec3(31., 17., 7.)) / 97., dot(b, vec3(13., 29., 53.)) / 89., dot(b, vec3(7., 3., 41.)) / 83., dot(b, vec3(19., 47., 5.)) / 79.));
    vec2 c0 = vec2(RC.x - .30 - .55 * u.y, .30 + (RC.y - .60) * u.z), q = P - ci * RC - c0, wo = sg * q.x + tg * q.y, sw = sg * (ci.x * RC.x + c0.x) + tg * (ci.y * RC.y + c0.y);
    float ds = d - dot(wo, lat.xz), s_ = s - dot(wo, fwd.xz), os = max(vR.z - ds, ds - vR.w);   // the stone's own place along and across the road
    float p = (.035 + .40 * smoothstep(.56, .74, texelFetch(uNoise, ivec2(mod(floor(sw * .11), 512.)), 0).g) + .30 * smoothstep(520., 300., s_) * (ds < 0. ? 1. : .4)) * smoothstep(1.1, 2.4, os) * step(abs(ds), 75.);
    if (u.x < p) { float r = .05 + .14 * u.w * u.w, t = -q.x / (r * 10.5), wd = r * mix(1.05, .3, sat(t));
      gSun *= 1. - .92 * smoothstep(wd, wd * .4, abs(q.y)) * step(q.x, r * .5) * smoothstep(1., .7, t) * mix(1., .6, sat(t)) * smoothstep(170., 90., D); } }
`;function gm(i,e,t){let n=Math.hypot(t.x,t.z),s=[t.x/n,t.z/n],r=[-s[1],s[0]],a=e.s0+(e.n-4)*e.step,o=[],l=[1e9,1e9],c=[-1e9,-1e9];for(let d=0;d<e.n;d++){let u=[e.px[d]*s[0]+e.pz[d]*s[1],e.px[d]*r[0]+e.pz[d]*r[1]];for(let p of[0,1])l[p]=Math.min(l[p],u[p]-80),c[p]=Math.max(c[p],u[p]+80)}let h={x:0,y:0,z:0,set(d,u,p){return this.x=d,this.y=u,this.z=p,this}};for(let d=Math.floor(l[1]/po);d<=c[1]/po;d++)for(let u=Math.floor(l[0]/fo);u<=c[0]/fo;u++){let p=vM(u,d);if(p.u[0]>=.735)continue;let g=u*fo+p.a,y=d*po+p.b,f=s[0]*g+r[0]*y,m=s[1]*g+r[1]*y,x=0,S=1e18;for(let P=0;P<e.n;P+=8){let L=(f-e.px[P])**2+(m-e.pz[P])**2;L<S&&([S,x]=[L,P])}if(S>8100)continue;for(let P=Math.max(0,x-8),L=Math.min(e.n-1,x+8);P<=L;P++){let b=(f-e.px[P])**2+(m-e.pz[P])**2;b<S&&([S,x]=[b,P])}let M=e.s0+x*e.step,T=e.path(M);for(let P=0;P<3;P++)M+=(f-T.x)*Math.sin(T.th)-(m-T.z)*Math.cos(T.th),T=e.path(M);let w=(f-T.x)*Math.cos(T.th)+(m-T.z)*Math.sin(T.th);if(M<e.s0+6||M>a)continue;let[v,_]=i.edges(M);if(p.u[0]>=xM(f,m,M,w,Math.max(v-w,w-_)))continue;let E=e.at(M,w,0,h).y,R=p.u;o.push([f,E,m,p.r,R[1]*6.283,1+.5*R[2],.6+.3*R[1],.85+.45*R[0]*1.36,M])}return o}var ir=16.5,Qh=.3,$r=64,Xc=8,ed=`
uniform sampler2D tDrift; uniform float uL; varying vec4 vR; // s, d, left edge, right edge
float mapS(float s) { s = abs(s); return s > uL ? 2. * uL - s : s; }
vec2 tongue(vec2 sd) { return textureLod(tDrift, vec2((sd.y + ${Xc}.) / ${Xc*2}., (sd.x / ${Qh} + .5) / float(textureSize(tDrift, 0).y)), 0.).rg; } // metres inside the drift, drift length there
// where the plough left its clods: a broken band beside the asphalt
float clodBand(float s, float o, float side) {
#ifdef H3
  return 0.;
#endif
  float g = N2(vec2(s * .0061, side * .21 + .4)).r * .6 + N2(vec2(s * .023, side * .37 + .1)).g * .4; return smoothstep(.12, .45, o) * smoothstep(3.0, 1.0, o) * smoothstep(.40, .62, g) + smoothstep(1.5, 4., o) * smoothstep(.62, .74, g) * .35; }
`,_M=gt+ed+`
attribute vec3 aG; // metres ahead of the grid origin, d, column in the terrain table
uniform float uS0; uniform vec3 uPT; uniform sampler2D tPath, tRel, tEdge, tCr, tCl;
varying vec3 vW, vN; varying vec2 vT; varying float vReal;
#ifdef IZ
uniform sampler2D tSun; varying float vSv;
#endif
vec4 pathAt(float s) { float x = clamp((s - uPT.x) / uPT.y, 0., uPT.z - 1.01); int i = int(x); return mix(texelFetch(tPath, ivec2(i, 0), 0), texelFetch(tPath, ivec2(i + 1, 0), 0), x - float(i)); }
float relAt(float s, float c) { float x = clamp((s - uPT.x) / uPT.y, 0., uPT.z - 1.01); int i = int(x), j = int(c); vec2 f = vec2(c - float(j), x - float(i)); return mix(mix(texelFetch(tRel, ivec2(j, i), 0).r, texelFetch(tRel, ivec2(j + 1, i), 0).r, f.x), mix(texelFetch(tRel, ivec2(j, i + 1), 0).r, texelFetch(tRel, ivec2(j + 1, i + 1), 0).r, f.x), f.y); }
vec2 edgeAt(float s) { float x = min(mapS(s), uL - .6) * 2.; int i = int(x), W = textureSize(tEdge, 0).x; ivec2 a = ivec2(i % W, i / W), b = ivec2((i + 1) % W, (i + 1) / W); return mix(texelFetch(tEdge, a, 0).rg, texelFetch(tEdge, b, 0).rg, x - float(i)); }
float bank(float s, float d, vec2 e) {
#ifdef H3
  return 0.; // the land model has the real banks
#endif
  float o = max(max(e.x - d, d - e.y), 0.); return smoothstep(0., .8, o) * .13 + smoothstep(.7, 3.2, o) * .12 * (1. - smoothstep(5., 14., o)) + smoothstep(.1, 1.5, o) * .05 * sin(s * .9 + d) * sin(s * .37 - d * 1.3); }
float pile(vec2 sd) { return smoothstep(-.05, 1.1, tongue(vec2(mapS(sd.x), sd.y)).x) * .045; }
void main() {
  float s = uS0 + aG.x, d = aG.y; vec4 p = pathAt(s); vec2 e = edgeAt(s); float cs = cos(p.z), sn = sin(p.z); vR = vec4(s, d, e); vT = vec2(cs, sn);
  float h = relAt(s, aG.z) + bank(s, d, e) + pile(vec2(s, d));
  // slope of the big shapes; the small ones get theirs from the textures in the fragment shader
  float q = .12, ss = .5, dd = (bank(s, d + q, e) + pile(vec2(s, d + q)) - bank(s, d - q, e) - pile(vec2(s, d - q))) / (2. * q) + (relAt(s, min(aG.z + .5, float(textureSize(tRel, 0).x) - 1.1)) - relAt(s, max(aG.z - .5, 0.))) / max(.4, abs(d) * .16);
  float dl = (pathAt(s + ss).w + relAt(s + ss, aG.z) + bank(s + ss, d, edgeAt(s + ss)) + pile(vec2(s + ss, d)) - pathAt(s - ss).w - relAt(s - ss, aG.z) - bank(s - ss, d, edgeAt(s - ss)) - pile(vec2(s - ss, d))) / (2. * ss);
  vN = vec3(-dd * cs - dl * sn, 1., -dd * sn + dl * cs);
  float o = max(e.x - d, d - e.y), far = 1. - smoothstep(24., 90., aG.x), lod = clamp(log2(max(aG.x, 6.) / 6.) , 0., 5.); vec2 w = vec2(d * .98723 + s * .15932, s * .98723 - d * .15932);
  float edge = 1. - smoothstep(${(ir-3).toFixed(1)}, ${ir.toFixed(1)}, abs(d)), off = smoothstep(.05, .7, o);
  h += far * edge * off * ((textureLod(tCr, w / 6., 3.5 + lod).b - .45) * .085 + (textureLod(tCr, w.yx / 17.3 + .31, 3.5 + lod).b - .45) * .16 * smoothstep(.8, 3., o));
#ifdef IZ
  h += far * edge * textureLod(tCl, vec2(s, d) / 3., 2.5 + lod).b * .035 * clodBand(s, o, d < 0. ? 0. : 1.);
#else
  h += far * edge * textureLod(tCl, vec2(s, d) / 3., 2.5 + lod).b * .11 * clodBand(s, o, d < 0. ? 0. : 1.);
#endif
  vec3 P = vec3(p.x + d * cs, p.w + h, p.y + d * sn); P = warpP(P); vW = P; vReal = length(P - uCam); gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
#ifdef IZ
  vSv = texture(tSun, vec2((aG.z + .5) / 62., ((s - uPT.x) / uPT.y + .5) / uPT.z)).r;
#endif
}`,yM=gt+`
attribute vec4 aR; attribute vec2 aT; varying vec4 vR; varying vec3 vW, vN; varying vec2 vT; varying float vReal;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main() { vR = aR; vT = aT; vN = normal;
#ifdef IZ
  vSv = aSv;
#endif
 vec3 p = warpP(position); vW = p; vReal = length(p - uCam); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,vm=`uniform sampler2D tShadow; uniform mat4 uShM; uniform vec4 uSh; // range of the shadow picture in metres, its width in metres, how dark, -
float ign_(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
// the skater's long shadow: where his outline, seen from the sun, covers the ground. It softens with the distance it has travelled.
float skShadow(vec3 wp) {
  vec4 q = uShM * vec4(wp, 1.); vec3 p = q.xyz * .5 + .5; if (p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1. || uSh.z <= 0.) return 0.;
  float a = ign_(gl_FragCoord.xy + uTime * 61.) * 6.2832, zb = 0., nb = 0.; mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
  for (int i = 0; i < 5; i++) { vec2 o = i == 0 ? vec2(0.) : rot * vec2(i < 3 ? 1. : -1., i % 2 == 0 ? 1. : -1.) * .014; float z = texture(tShadow, p.xy + o).r; if (z < p.z - .003 && z < .9995) { zb += z; nb += 1.; } }
  if (nb < .5) return 0.;
  float dist = (p.z - zb / nb) * uSh.x, rad = clamp(dist * .016, .006, .10) / uSh.y, sh = 0.;
  for (int i = 0; i < 8; i++) { float t = (float(i) + .5) / 8., r = sqrt(t), th = float(i) * 2.39996; vec2 o = rot * vec2(cos(th), sin(th)) * r * rad; float z = texture(tShadow, p.xy + o).r; sh += step(z, p.z - .003) * step(z, .9995); }
  return sh / 8. * uSh.z * exp(-dist * .028);
}
`,MM=gt+qr+ed+fm+`
uniform sampler2DArray tRoad; uniform sampler2D tAs, tCr, tCl, tGr, tSc; uniform float uHalf, uBias; uniform int uScene; uniform vec3 uAsp, uPaint;
varying vec3 vW, vN; varying vec2 vT; varying float vReal;
#ifdef IZ
varying float vSv;
${vm}
// the edge posts stand in pairs about every 25 m (tPost: for every metre of road the post station before it and the one after); each throws a thin shadow, twelve times its height, away from the sun
uniform sampler2D tPost;
float postShadow(float s, float d, vec2 sunSD) {
  float len = .80 / max(uSun.y, .03) * length(sunSD), k = 0.; vec2 dir = -normalize(sunSD), st = texelFetch(tPost, ivec2(clamp(int(floor(s + 48.)), 0, 2047), 0), 0).rg;
  for (int i = 0; i < 2; i++) { float sp = i == 0 ? st.x : st.y;
    for (int j = 0; j < 2; j++) { vec2 r = vec2(s - sp, d - (j == 0 ? -3.41 : 3.41)); float al = dot(r, dir), pe = abs(r.x * dir.y - r.y * dir.x);
      float w = .05 + al * .011; k = max(k, smoothstep(w * 1.9, w * .5, pe) * smoothstep(-.02, .05, al) * smoothstep(len, len * .55, al) * exp(-al * .10)); } }
  return k;
}
#endif
void main() {
  float s = vR.x, d = vR.y, ss = mapS(s); vec2 sd = vec2(s, d); vec3 V = uCam - vW; float D = length(V); V /= D;
  vec2 gx = dFdx(sd), gy = dFdy(sd); float px = min(length(gx), length(gy)); // smallest side of a pixel on the ground, metres
  vec2 w = vec2(d * .98723 + s * .15932, s * .98723 - d * .15932);           // across the wind / along it
  float n1 = fbm(sd * .021), side = d < 0. ? 0. : 1.;
  float o = max(vR.z - d, d - vR.w) + (N2(vec2(s * .045, .3 + side * .4)).r - .5) * .34 + (N2(vec2(s * .31, .7 + side * .4)).g - .5) * .16; // metres outside the asphalt
  float bias = exp2(uBias), close = smoothstep(.030, .004, px), verge = smoothstep(-.10, .55, o); // close: 1 where stones and grains are larger than a pixel
  vec3 lat = vec3(vT.x, 0., vT.y), fwd = vec3(vT.y, 0., -vT.x), N0 = normalize(vN), sBase = lin(uNearSnow) * 1.07 * (1. + (n1 - .5) * .20);
#ifdef IZ
  sBase = vec3(.96, 1.10, 1.26) * (1. + (n1 - .5) * .14); vec2 sunSD = vec2(dot(uSun, fwd), dot(uSun, lat));
  gSun = vSv; gBack = backlit(V);
#ifndef NOSH
  gSun *= (1. - skShadow(vW)) * (1. - .7 * (D < 160. ? postShadow(s, d, sunSD) : 0.));
#endif
  ${mm}
#endif

  // ---- snow surface: calm on the road's edge, rougher outside
  vec4 cr = texture(tCr, w / 6., uBias), gr = texture(tGr, sd / .4, uBias); vec2 q1 = cr.xy * 2. - 1., q4 = gr.xy * 2. - 1.;
  float open = smoothstep(.2, 1.4, o), cm = 0., clb = 0., ao = mix(1., cr.a, .55) * mix(1., .55 + .45 * gr.a, close * .8);
  vec2 sl = vec2(q1.x * .98723 - q1.y * .15932, q1.x * .15932 + q1.y * .98723) * mix(.45, 1.15, open) + q4.yx * .55 * close; // x across, y along
  if (o > -.10) {
    vec2 wx = vec2(gx.x * .98723 - gx.y * .15932, gx.y * .98723 + gx.x * .15932) * bias / 17.3, wy = vec2(gy.x * .98723 - gy.y * .15932, gy.y * .98723 + gy.x * .15932) * bias / 17.3;
    vec4 cb = textureGrad(tCr, w.yx / 17.3 + .31, wx, wy), cl = textureGrad(tCl, sd / 3., gx / 3. * bias, gy / 3. * bias); vec2 q2 = cb.xy * 2. - 1., q3 = cl.xy * 2. - 1.;
    cm = clodBand(s, o, side) * smoothstep(.05, .30, cl.b + (gr.b - .5) * .1); clb = cl.b;
#ifdef IZ
    cm *= .3;   // nobody ploughs banks up here: the wind keeps the edge clean
#endif
 ao *= mix(1., cb.a, .45 * open) * mix(1., .35 + .65 * cl.a, cm);
    sl += vec2(-q2.x * .15932 + q2.y * .98723, q2.x * .98723 + q2.y * .15932) * 1.5 * open + q3.yx * 1.15 * cm; }
  vec3 Ns = normalize(N0 + lat * sl.x + fwd * sl.y);
  vec3 snow = sBase * domeLight(Ns, sat(ao * 1.12)), c = mix(snow, snow * 1.10 + .02, cm * smoothstep(.25, .8, clb));
#ifdef IZ
  { // crust and crystals mirror the low sun: a sheen at a glancing angle, and single glints close by
    vec3 Hs = normalize(V + uSun); float nh = max(dot(Ns, Hs), 0.), glint = N2(sd * 3.1 + V.xz * .7).r * N2(sd * 7.7 - V.zx * .9).g;
    c += uSunC * gSun * (pow(nh, 22.) * .075 + pow(nh, 7.) * .030 + smoothstep(.62, .78, glint) * pow(nh, 14.) * 1.6 * close) * sat(ao + .2); }
#endif

  // ---- road
  if (verge < 1.) {
    float lay = floor(ss / 82.); vec3 ru = vec3(d / uHalf * .5 + .5, (ss - lay * 82. + 1.6667) / 85.3333, lay); vec2 k2 = vec2(.5 / uHalf, 1. / 85.3333) * bias; float dir = (s < 0. ? -1. : 1.) * (abs(s) > uL ? -1. : 1.);
    vec3 R = textureGrad(tRoad, ru, vec2(gx.y, gx.x * dir) * k2, vec2(gy.y, gy.x * dir) * k2).rgb; vec4 as = textureGrad(tAs, sd / 1.6, gx / 1.6 * bias, gy / 1.6 * bias);
#ifdef IZ
    // the filmed road: how much snow lies on every few centimetres of it (0 bare wet tar ... 1 as white as the verge), square-root coded so that the dark tar keeps its shades
    // (no drawn snow tongues on this map: the film shows where the snow lies)
    float loose = verge, film = R.r * R.r * 1.15, fill = max(film, loose);
#else
    vec2 tg = tongue(vec2(ss, d)); float te = (N2(vec2(s * .021, d * .10)).g - .5) * 1.3 + (N2(vec2(s * .09, d * .33)).b - .5) * .7 + (cr.b - .45) * 1.5;
    float tongueK = smoothstep(-.02, .10, tg.y) * smoothstep(-.12, .34, tg.x + te * .50 * tg.y), loose = max(verge, tongueK);
    float fill = max(R.r, loose); // how much snow lies here
#endif
    float t = fill + (.5 - as.b) * .50 * close * (1. - verge) + (gr.b - .5) * .30 * close + (cr.b - .45) * .22, wd = mix(.34, .10, close);
    float cov = max(smoothstep(.56 - wd, .56 + wd, t), smoothstep(.80, 1., loose));
    vec2 na = as.xy * 2. - 1.; vec3 Nr = normalize(N0 + (lat * na.y + fwd * na.x) * .85 * close);
#ifdef IZ
    // wet, icy tar: little light of its own, but it mirrors the bright horizon, the more the flatter you look, and it throws the sun back as a glittering path
    // the darkest tar on the film is the wettest and smoothest; greyer tar carries frost and grit
    float tone = mix(.60, 1.42, smoothstep(.0, .36, film)), nv = max(dot(Nr, V), 0.), rough = clamp(mix(.27, .12, smoothstep(.75, 1.15, 2. - tone)) + (as.b - .5) * .10 * close + (N2(sd * .9).g - .5) * .10, .08, .5), a2 = rough * rough;
    vec3 asph = lin(uAsp) * mix(1., .35 + as.a * 2.55, .85 * close + .10) * mix(1., tone, .7) * domeLight(Nr, mix(1., .55 + .6 * as.b, close));
    vec3 rf = reflect(-V, Nr), env = textureLod(uPano, panoUV(normalize(vec3(rf.x, max(rf.y, .02), rf.z))), 0.).rgb; float F = .035 + .965 * pow(1. - nv, 5.);
    // the sun's path: the stones of the tar tilt every way, so the path is broad (twice the mirror's roughness and more) and made of single flashes
    float rs = clamp(rough * .55 + .12, .16, .30), s2_ = rs * rs; vec3 Hh = normalize(V + uSun); float nh = max(dot(Nr, Hh), 0.), q_ = nh * nh * (s2_ - 1.) + 1., Dg = s2_ / (PI * q_ * q_);
    float spark = .22 + 1.9 * N2(sd * 2.3 + V.xz * 1.9).r * N2(sd * 5.9 - V.zx * 1.3).b * 2.;   // ice crystals and wet grit: single flashes
    asph += env * F * (1. - rough) * (1. - rough) * .40 + uSunC * gSun * (Dg * F / (4. * max(nv, .06)) * .013 * spark);
#else
    vec3 asph = lin(uAsp) * mix(1., .35 + as.a * 2.55, .85 * close + .10) * mix(1., R.b * 2., .9) * (domeLight(Nr, mix(1., .55 + .6 * as.b, close)) * .9 + .1);
#endif
    asph = mix(asph, lin(uPaint) * (.75 + .5 * as.b), R.g * smoothstep(.12, .40, as.b + .25 - R.r * .5) * .92);
    #ifdef IZ
    vec3 packed_ = sBase * domeLight(normalize(N0 + (lat * sl.x + fwd * sl.y) * .6), sat(ao * 1.1)) * mix(.86, .97, smoothstep(.5, 1., fill));
#else
    vec3 packed_ = sBase * mix(vec3(1.), domeLight(normalize(N0 + (lat * sl.x + fwd * sl.y) * .6), sat(ao * 1.1)), .8) * mix(.86, .97, smoothstep(.5, 1., fill)); // driven-over snow is a little greyer
#endif
    asph = mix(asph, packed_, .10 + .42 * smoothstep(.12, .62, fill) * (1. - cov)); // frost between the stones
#ifndef IZ
    float nv = max(dot(Nr, V), 0.); vec3 rf = reflect(-V, Nr); asph += lin(textureLod(uPano, panoUV(normalize(vec3(rf.x, max(rf.y, .06), rf.z))), 0.).rgb) * (.03 + .55 * pow(1. - nv, 5.)) * .55;
#endif
    c = mix(asph, mix(packed_, c, loose), cov); }

  // ---- heather and grass on the snow (the bigger plants stand on the same spots, plants.js)
#ifndef IZ
  if (o > 2.) {
    vec2 gw = growth(uScene, sd); float amt = max(gw.x, gw.y * .74);
    if (amt > .02) {
      vec4 v1 = textureGrad(tSc, sd / 12., gx / 12. * bias, gy / 12. * bias), v2 = textureGrad(tSc, sd.yx / 31. + .37, gx.yx / 31. * bias, gy.yx / 31. * bias); float tone = N2(sd * vec2(.12, .21) + .2).g, bit = N2(sd * vec2(.61, .83)).b;
      float f = v1.b * .62 + v2.b * .42, th = mix(1.02, uScene == 0 ? .34 : .16, amt) - .08 * (1. - V.y) * amt, speck = (bit - .5) * .40 + (tone - .5) * .22 + (N2(sd * vec2(1.7, 2.3) + .4).g - .5) * .22 * smoothstep(.10, .02, px), vm = smoothstep(th - .03, th + .14, f + speck) * smoothstep(.02, .12, amt) * (uScene == 0 ? .82 : .94);
      vec3 v = uScene == 0 ? (d > 0. ? mix(vec3(.30, .25, .24), vec3(.56, .465, .375), gw.x) : vec3(.27, .225, .23)) : uScene == 1 ? mix(vec3(.30, .26, .28), vec3(.235, .155, .155), gw.x) : vec3(.245, .245, .275);
      c *= 1. - .22 * smoothstep(th - .34, th, f) * smoothstep(.02, .12, amt); c = mix(c, lin(v) * (.55 + .9 * tone) * (.45 + 1.5 * mix(v2.a * .5 + bit * .3, v1.a, .35 + .65 * smoothstep(.05, .01, px))), vm * smoothstep(2., 5., o)); } }
  c = dis(c);
  float dr = drift(sd, 0.) * uAtm.z, dz = smoothstep(150., 30., D); c = mix(c, uNearSnow * 1.10 + .02, sat(dr * (.62 * dz + .30)) * mix(.25, 1., 1. - verge));
  gl_FragColor = vec4(OUT(atmos(c, vW, vReal)), 1.);
#else
  // the snow that streams over the surface: lit by the sky, and glowing where you look towards the sun
  // a thin veil: looked at from above one sees the tar through it, along the surface it closes to white (the far road in the film)
  float dr = drift(sd, 0.) * min(uAtm.z, 1.), mu = dot(-V, uSun), ph = .4816 / pow(1.5184 - 1.44 * mu, 1.5), graze = max(dot(V, N0), .035);
  vec3 dc = uSkyC * 1.5 + uSunC * gSun * (.085 + min(ph, 5.) * .045); c = mix(c, dc, (1. - exp(-dr * .075 / graze)) * mix(.4, 1., 1. - verge));
  gl_FragColor = vec4(atmos(c, vW, vReal), 1.);
#endif
}`;function td(i,e,t,n,s){let r=i.meta,a=r.cols,o=Tt,l=(O,X,j,W,ae)=>{let q=new On(O,X,j,W,ae);return q.minFilter=q.magFilter=o,q.needsUpdate=!0,q},c=Math.ceil((r.L+40)/Qh),h=new Uint16Array(c*$r*2),d=Ga.toHalfFloat;for(let O=0;O<c;O++)for(let X=0;X<$r;X++){let[j,W]=i.tongueField(O*Qh,-Xc+(X+.5)*Xc*2/$r);h[(O*$r+X)*2]=d(j),h[(O*$r+X)*2+1]=d(W)}let u=new On(h,$r,c,Vn,hn);u.minFilter=u.magFilter=Ot,u.needsUpdate=!0;let p=i.edge.length/2,g=1024,y=Math.ceil(p/g),f=new Float32Array(g*y*2);f.set(i.edge);let m=l(f,g,y,Vn,rn),x=(i.extra||{}).posts||[],S=new Float32Array(2048*2);for(let O=0,X=0;O<2048;O++){let j=O-47.5;for(;X<x.length&&x[X]<=j;)X++;S[O*2]=X?x[X-1]:-1e4,S[O*2+1]=X<x.length?x[X]:1e4}let M=l(S,2048,1,Vn,rn),T=[];{let O=0,X=[];for(;O<ir;){let W=O<2.2?.275:(O<5?.07:O<8.5?.125:.25)*(_n.grid>1?1.4:1);X.push(W),O+=W}for(;X.length%8;)X.push(.25);O=0,T.push(0);for(let W of X)O+=W,T.push(O);let j=ir/O;for(let W=0;W<T.length;W++)T[W]*=j}let w=[...T.slice(1).reverse().map(O=>-O),...T],v=O=>{let X=0;for(;X<a.length-2&&a[X+1]<O;)X++;return X+Math.min(1,Math.max(0,(O-a[X])/(a[X+1]-a[X])))},_=.8*_n.grid,E=[[1.6,12.8,_/16,1],[12.8,32,_/8,2],[32,64,_/4,4],[64,128,_/2,8],[128,256,_,8]],R=[],P=[];E.forEach(([O,X,j,W],ae)=>{let q=Math.round((X-O)/j),ne=ae+1<E.length?E[ae+1][3]:W,ce=R.length/3,ue=[];for(let fe=0;fe<w.length;fe+=W)ue.push(fe);let Me=ue.length;for(let fe=0;fe<=q;fe++)for(let K of ue){let ie=fe===q&&K%ne?K-K%ne:K;R.push(O+fe*j,w[ie],v(w[ie]))}for(let fe=0;fe<q;fe++)for(let K=0;K<Me-1;K++){let ie=ce+fe*Me+K;P.push(ie,ie+1,ie+Me,ie+1,ie+Me+1,ie+Me)}});let L=new _t;L.setAttribute("aG",new Rt(new Float32Array(R),3)),L.setAttribute("position",L.getAttribute("aG")),L.setIndex(new Rt(new Uint32Array(P),1));let b=256,D=new H(.6,.42,.28),N=Ae.ASP,F=O=>O.replaceAll(".98723",Hh).replaceAll(".15932",Vh),[U,G,B]=[_M,yM,en?sm(gt,ed,vm):MM].map(F);return{scenes:i.scenes.map((O,X)=>{let j=new Float32Array(O.n*4);for(let ie=0;ie<O.n;ie++)j.set([O.px[ie],O.pz[ie],O.th[ie],O.yr[ie]],ie*4);let W={...e,tDrift:{value:u},uL:{value:r.L},uHalf:{value:i.half},uScene:{value:X},tRoad:{value:n},tAs:{value:t.asphalt},tCr:{value:t.crust},tCl:{value:t.clods},tGr:{value:t.grain},tSc:{value:t.scrub},uAsp:{value:new H(...N[X])},uPaint:{value:D}};if(wn&&Object.assign(W,{tShadow:e.tShadow,uShM:e.uShM,uSh:e.uSh}),en){let ie=V=>({value:new Je(...V)});Object.assign(W,Wc(r,s),{tRoad:{value:n.light},tRoadC:{value:n.colour},tFine:{value:n.fine},uRG:ie(r.yol.g),uRCG:ie(r.yrn.g),uHalf:{value:r.yol.half},uSeaY:{value:r.sea}})}if(ss){let ie=new On(O.sv,a.length,O.n,ns,bn);ie.minFilter=ie.magFilter=Ot,ie.unpackAlignment=1,ie.needsUpdate=!0,Object.assign(W,{tSun:{value:ie},tPost:{value:M}})}let ae={value:0},q=new lt({vertexShader:U,fragmentShader:B,uniforms:{...W,uS0:ae,uPT:{value:new H(O.s0,O.step,O.n)},tPath:{value:l(j,O.n,1,Tn,rn)},tRel:{value:l(O.rel,a.length,O.n,ns,rn)},tEdge:{value:m}}}),ne=new lt({vertexShader:G,fragmentShader:B,uniforms:W}),ce=new pn,ue=new pt(L,q);ue.frustumCulled=!1,ce.add(ue);let Me=[a.map((ie,V)=>[ie,V]).filter(ie=>Math.abs(ie[0])<=ir),a.map((ie,V)=>[ie,V]).filter(ie=>ie[0]<=-ir),a.map((ie,V)=>[ie,V]).filter(ie=>ie[0]>=ir)].map((ie,V)=>{let $=ie.length,Z=new Float32Array(O.n*$*3),oe=new Float32Array(O.n*$*4),te=new Float32Array(O.n*$*2),Se=ss?new Float32Array(O.n*$):null,we=[];for(let Ee=0;Ee<O.n;Ee++){let z=O.s0+Ee*O.step,vt=O.th[Ee],[Ve,nt]=i.edges(z);ie.forEach(([ye,rt],We)=>{let Ge=Ee*$+We;Z.set([O.px[Ee]+ye*Math.cos(vt),O.yr[Ee]+O.rel[Ee*a.length+rt]+O.bank(z,ye)-(V===0?.012:0),O.pz[Ee]+ye*Math.sin(vt)],Ge*3),oe.set([z,ye,Ve,nt],Ge*4),te.set([Math.cos(vt),Math.sin(vt)],Ge*2),Se&&(Se[Ge]=O.sv[Ee*a.length+rt]/255),Ee<O.n-1&&We<$-1&&we.push(Ge,Ge+1,Ge+$,Ge+1,Ge+$+1,Ge+$)})}let ze=new _t;ze.setAttribute("position",new Rt(Z,3)),ze.setAttribute("aR",new Rt(oe,4)),ze.setAttribute("aT",new Rt(te,2)),Se&&ze.setAttribute("aSv",new Rt(Se,1)),ze.setIndex(we),ze.computeVertexNormals();let Ue=new pt(ze,ne);return Ue.frustumCulled=!1,ce.add(Ue),{me:Ue,row:($-1)*6}}),fe=(ie,V,$)=>{V=Math.min(Math.max(Math.floor(V),0),O.n-1),$=Math.min(Math.max(Math.ceil($),V),O.n-1),ie.me.geometry.setDrawRange(V*ie.row,($-V)*ie.row)};return{group:ce,update:(ie,V)=>{ae.value=Math.floor(ie/_)*_;let $=Z=>(Z-O.s0)/O.step;fe(Me[0],$(ae.value+b-.1),$(ie+V)),fe(Me[1],$(ie-6),$(ie+V)),fe(Me[2],$(ie-6),$(ie+V))},mats:[q,ne]}}),verts:R.length/3,tris:P.length/3}}var SM=gt+co+`varying vec2 vNdc; uniform mat4 uInv;
void main() { vec4 a = uInv * vec4(vNdc, 1., 1.); vec3 d = normalize(a.xyz / a.w - uCam);
#ifdef LIT
  gl_FragColor = vec4(skyCol(d), 0.);
#else
  float sq = 1. - exp(-uAtm.y * 4.); gl_FragColor = vec4(OUT(mix(skyCol(d), uSkyLow * 1.02, sat(sq))), 0.);
#endif
}`,bM=`#define PANO 1
`+gt.replace("uNoise, uPano","uNoise").replace(/vec3 atmos\([\s\S]*?\n}\n/g,"").replace(/vec3 FIN\(.*\n/g,"")+co+`varying vec2 vNdc;
void main() { float az = vNdc.x * PI, w = vNdc.y, el = sign(w) * w * w * PI * .5; vec3 d = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)); vec3 h = normalize(vec3(d.x, max(d.y, .03), d.z));
  gl_FragColor = vec4(skyCol(h), fbm(vec2(az * 1.4 - uTime * .35, d.y * 3. + uTime * .05))); }`,xm=i=>`varying vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, ${i}, 1.); }`;async function wM(i,e){let t=await tr(Ae.dir+"gok.json"),n=new Uint16Array(await As(Ae.dir+"gok.bin")),[s,r]=t.lo,[a,o]=t.dome,l=(p,g,y,f)=>{let m=new Uint16Array(y*f*4);for(let S=0;S<y*f;S++)m[S*4]=p[g+S*3],m[S*4+1]=p[g+S*3+1],m[S*4+2]=p[g+S*3+2],m[S*4+3]=15360;let x=new On(m,y,f,Tn,hn);return x.minFilter=x.magFilter=Ot,x.needsUpdate=!0,x},c=l(n,0,s,r),h=l(n,s*r*3,a,o),d=new mn(await oo(Ae.dir+"gok.jpg"));h.wrapS=Hn,d.flipY=!1,d.generateMipmaps=!0,d.minFilter=Sn,d.anisotropy=e,d.needsUpdate=!0;let u=Math.PI/180;Object.assign(i,{tSkyD:{value:d},tSkyLo:{value:c},tDome:{value:h},uSkyWin:{value:new Je(t.win[2]*u,t.win[3]*u,t.win[4]*u,42)}})}async function _m(i,e){wn&&await wM(i,e);let t=new _t().setAttribute("position",new dt([-1,-1,0,3,-1,0,-1,3,0],3)),n={value:new Ze},s=new pt(t,new lt({vertexShader:xm(".99999"),fragmentShader:SM,uniforms:{...i,uInv:n},depthWrite:!1,depthFunc:vs}));s.frustumCulled=!1,s.renderOrder=4,s.onBeforeRender=(d,u,p)=>n.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).invert();let{uPano:r,...a}=i,o=new zt(512,192,{type:hn,minFilter:Ot,magFilter:Ot,wrapS:Hn,depthBuffer:!1});r.value=o.texture;let l=new pt(t,new lt({vertexShader:xm("0."),fragmentShader:bM,uniforms:a,depthTest:!1,depthWrite:!1})),c=new Ln,h=new vi;return l.frustumCulled=!1,c.add(l),{mesh:s,update(d){d.setRenderTarget(o),d.render(c,h)}}}var sr=3,EM="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",TM=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tC, tH, tD; uniform mat4 uM; uniform vec2 uIn, uOut, uJ; uniform float uReset;`+Gh+`
vec3 ycc(vec3 c) { return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0., -.5)), dot(c, vec3(-.25, .5, -.25))); }
vec3 rgb(vec3 c) { float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }
vec4 cubic(vec2 uv) { // Catmull-Rom in five reads
  vec2 p = uv * uOut, t1 = floor(p - .5) + .5, f = p - t1, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w12 = w1 + w2;
  vec2 a = (t1 - 1.) / uOut, b = (t1 + w2 / w12) / uOut, c = (t1 + 2.) / uOut;
  vec4 r = texture(tH, vec2(b.x, a.y)) * w12.x * w0.y + texture(tH, vec2(a.x, b.y)) * w0.x * w12.y + texture(tH, b) * w12.x * w12.y + texture(tH, vec2(c.x, b.y)) * w3.x * w12.y + texture(tH, vec2(b.x, c.y)) * w12.x * w3.y;
  return r / (w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y); }
void main() {
  vec2 P = vUv * uIn; ivec2 c0 = ivec2(floor(P + uJ)), hi = ivec2(uIn) - 1; float r = uIn.y / uOut.y, k = 1.9 / (r * r);
  vec3 sum = vec3(0.), m1 = vec3(0.), m2 = vec3(0.), lo = vec3(9.), up = vec3(-9.); float ws = 0., best = 0., z = 1.;
  for (int i = 0; i < 5; i++) { // the nearest drawn pixel and its four neighbours
    int x = i == 1 ? -1 : i == 2 ? 1 : 0, y = i == 3 ? -1 : i == 4 ? 1 : 0; ivec2 q = clamp(c0 + ivec2(x, y), ivec2(0), hi); vec3 c = ycc(enc(texelFetch(tC, q, 0).rgb)); vec2 d = vec2(c0 + ivec2(x, y)) + .5 - uJ - P; float w = exp(-dot(d, d) * k) + 1e-4;
    sum += c * w; ws += w; best = max(best, w); m1 += c; m2 += c * c; lo = min(lo, c); up = max(up, c); z = min(z, texelFetch(tD, q, 0).r); }
  vec3 cur = sum / ws; vec4 h = uM * vec4(vUv * 2. - 1., z * 2. - 1., 1.); vec2 pu = h.xy / h.w * .5 + .5; float vel = length((vUv - pu) * uOut);
  bool ok = uReset < .5 && h.w > 0. && all(greaterThan(pu, vec2(0.))) && all(lessThan(pu, vec2(1.)));
  if (!ok) { oC = vec4(max(rgb(cur), 0.), best); return; }
  vec4 H = cubic(pu); vec3 hy = ycc(max(H.rgb, 0.)); m1 /= 5.; vec3 sd = sqrt(max(m2 / 5. - m1 * m1, 0.)); float g = mix(1.9, 1.25, clamp(vel / 24., 0., 1.));
  vec3 a = max(m1 - sd * g - .002, lo - .004), b = min(m1 + sd * g + .002, up + .004), ce = (a + b) * .5, ex = (b - a) * .5 + 1e-5, v = hy - ce, u = abs(v / ex); float mu = max(u.x, max(u.y, u.z)); if (mu > 1.) hy = ce + v / mu;
  float cap = mix(18., 3.5, clamp(vel / 40., 0., 1.)), n = min(H.a / (1. + .25 * clamp(mu - 1., 0., 4.)) + best, cap);
  oC = vec4(max(rgb(mix(hy, cur, clamp(best / n, 0., 1.))), 0.), n);
}`,AM=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tC, tD, uNoise; uniform mat4 uIVP; uniform vec3 uCam, uSun, uSunC, uSkyC; uniform vec4 uPlane, uFog; uniform vec2 uWind; uniform float uTime, uFr, uSunK;`+Xr+`
float gusts(vec3 p, float h, float far) {
  vec2 q = vec2(dot(p.xz, uWind), dot(p.xz, vec2(-uWind.y, uWind.x))); float t = uTime;
  float g = texture(uNoise, vec2(q.x * .0035 - t * .040, q.y * .010)).a, s = texture(uNoise, vec2(q.x * .012 - t * .15, q.y * .085 + h * .22)).g, f = texture(uNoise, vec2(q.x * .047 - t * .52, q.y * .36 + h * .8)).b;
  return mix(smoothstep(.30, .68, g) * (.22 + 1.55 * smoothstep(.36, .80, s * .64 + f * .36)), .42, far);
}
float slab(float h0, float h1, float H) { return abs(h1 - h0) < 1e-3 ? exp(-h0 / H) : H * (exp(-min(h0, h1) / H) - exp(-max(h0, h1) / H)) / abs(h1 - h0); }
void main() {
  vec4 c = texture(tC, vUv); float z = texture(tD, vUv).r; vec4 q = uIVP * vec4(vec3(vUv, z) * 2. - 1., 1.); vec3 v = q.xyz / q.w - uCam; float D = length(v); v /= D; if (z >= 1.) D = 5000.;
  float hc = max(dot(uPlane.xyz, uCam) + uPlane.w, .05), he = (dot(uPlane.xyz, uCam + v * D) + uPlane.w) * (1. - c.a * smoothstep(420., 110., D));  // near ground follows the road's plane exactly; far land is wherever it is   // heights above the ground: camera, and where the ray ends (0 on the ground itself)
  hc += max(-he, 0.); he = max(he, 0.);   // land that lies below the road (the lake plain) has its own layer of blowing snow hugging it: seen from higher above, through less of it
  float H = uFog.y, top = H * 9., t0 = 0., t1 = 1.;
  if (he > hc) t1 = min(1., (top - hc) / (he - hc)); else if (hc > top) t0 = min(1., (hc - top) / max(hc - he, 1e-4));
  float tau = 0.;
  if (t1 > t0) {
    float ha = mix(hc, he, t0), hb = mix(hc, he, t1), L = D * (t1 - t0), j = ign(gl_FragCoord.xy + uFr * 5.588), wa = exp(-ha / H), wb = exp(-hb / H), sum = 0.;
    const int N = ${_n.fog};
    for (int i = 0; i < N; i++) {
      float u = (float(i) + j) / float(N), h = abs(hb - ha) > .02 ? -H * log(max(mix(wa, wb, u), 1e-5)) : ha, t = abs(hb - ha) > .02 ? mix(t0, t1, (h - ha) / (hb - ha)) : mix(t0, t1, u);
      vec3 p = uCam + v * (D * t); sum += gusts(p, h, smoothstep(180., 520., D * t)); }
    float dense = sum / float(N) * (abs(hb - ha) > .02 ? H * L / abs(hb - ha) * abs(wb - wa) : wa * L);
    tau = uFog.x * (dense + uFog.z * .42 * L * slab(ha, hb, H * 6.));
  }
  float T = exp(-tau), mu = dot(v, uSun), ph = .4816 / pow(1.5184 - 1.44 * mu, 1.5);   // forward-scattering snow crystals (g = .72)
  vec3 glow = uSunC * (uSunK * ph * .021) + uSkyC * 1.0;
  oC = vec4(c.rgb * T + glow * (1. - T), c.a);
}`,RM=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tT; uniform vec2 uPx; uniform float uFirst;

vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
vec3 tap(vec2 o) { vec3 c = texture(tT, vUv + o * uPx).rgb; if (uFirst > .5) { c = min(dec(c), vec3(40.)); c /= 1. + max(c.r, max(c.g, c.b)) * .04; } return c; }
void main() { oC = vec4((tap(vec2(-1., -1.)) + tap(vec2(1., -1.)) + tap(vec2(-1., 1.)) + tap(vec2(1., 1.))) * .25, 1.); } // 4 x 4 pixels into one`,ym=`
  vec3 bl = vec3(0.); vec2 gp = 1. / vec2(textureSize(tBl, 0)), gr = vec2(cos(ga), sin(ga));
  for (int i = 0; i < 5; i++) { float lv = float(i) + .6, r = exp2(lv) * .55; vec2 o = gr * r * gp;
    bl += (textureLod(tBl, vUv + o, lv).rgb + textureLod(tBl, vUv - o, lv).rgb + textureLod(tBl, vUv + vec2(-o.y, o.x), lv).rgb + textureLod(tBl, vUv - vec2(-o.y, o.x), lv).rgb) * (.035 + .0075 * float(i)); }`,CM="precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tBl; void main() { float ga = .6;"+ym+" oC = vec4(bl, 1.); }",PM=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tT, tD, tS, tS2, tBl; uniform mat4 uM; uniform vec2 uOut, uSkFit, uSkFit2; uniform vec4 uBox, uBox2, uTone, uGhost; uniform vec3 uGrade; uniform float uShut, uFr, uSharp;
uniform sampler2D tO; uniform vec4 uBoxO[${sr}], uFitO[${sr}]; uniform vec2 uO[${sr}], uLens; uniform ivec2 uNO;   // the other riders: how solid and how far away; how many of them stand behind the skater, and how many there are
${Xr}`+Gh+`
void rider(int i, inout vec3 c, vec3 bl, float far) { // shown wherever nothing stands nearer than he does
  vec2 s = gl_FragCoord.xy - uBoxO[i].xy; if (s.x <= 0. || s.y <= 0. || s.x >= uBoxO[i].z || s.y >= uBoxO[i].w) return;
  vec4 k = texture(tO, s * uFitO[i].xy + uFitO[i].zw) * (uO[i].x * smoothstep(-1.5, -.7, far - uO[i].y)); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * mix(.3, 1., min(uO[i].y / 60., 1.)) * k.a); }
float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main() {
  float z = texture(tD, vUv).r; vec4 q = uM * vec4(vec3(vUv, z) * 2. - 1., 1.); vec2 v = q.w > 0. ? (vUv - (q.xy / q.w * .5 + .5)) * uShut : vec2(0.); float l = length(v * uOut); float cap = uOut.y * .085; if (l > cap) { v *= cap / l; l = cap; }
  vec3 c; int n = int(clamp(l * .40, 0., 16.));
  if (n < 2) { // still enough to be sharp: restore the crispness the collecting took away
    vec2 e = 1. / uOut; c = texture(tT, vUv).rgb; vec3 a = texture(tT, vUv + vec2(e.x, 0.)).rgb, b = texture(tT, vUv - vec2(e.x, 0.)).rgb, d = texture(tT, vUv + vec2(0., e.y)).rgb, f = texture(tT, vUv - vec2(0., e.y)).rgb;
    vec3 mn = min(c, min(min(a, b), min(d, f))), mx = max(c, max(max(a, b), max(d, f))); c = clamp(c + (c * 4. - a - b - d - f) * uSharp * (1. - l * .25 * step(1., l)), mn, mx); }
  else { float j = ign(gl_FragCoord.xy + uFr * 5.588) - .5; c = vec3(0.); for (int i = 0; i < n; i++) c += texture(tT, vUv + v * ((float(i) + .5 + j) / float(n) - .5)).rgb; c /= float(n); }
  c = dec(c);
  // the glow of everything bright: the quarter-size picture and its ever smaller copies, each read a little spread out so no squares show
${xn?"  vec3 bl = texture(tBl, vUv).rgb;":"  float ga = ign(gl_FragCoord.xy + uFr * 3.31) * 1.5708;"+ym}
  c = mix(c, bl, uTone.z); float far = uLens.y / (z * 2. - 1. + uLens.x);
  for (int i = 0; i < uNO.x; i++) rider(i, c, bl, far);
  // the skater stands in front of most of that glow; after a fall his board is a picture of its own, in front of him or behind
  vec2 s = gl_FragCoord.xy - uBox.xy; if (s.x > 0. && s.y > 0. && s.x < uBox.z && s.y < uBox.w) { vec4 k = texture(tS, s * uSkFit); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  s = gl_FragCoord.xy - uBox2.xy; if (s.x > 0. && s.y > 0. && s.x < uBox2.z && s.y < uBox2.w) { vec4 k = texture(tS2, s * uSkFit2); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  for (int i = uNO.x; i < uNO.y; i++) rider(i, c, bl, far);

  if (uGhost.z > 0.) { vec2 g = (vUv - uGhost.xy) * vec2(uOut.x / uOut.y, 1.); float r = length(g); c += vec3(.10, .95, .50) * uGhost.z * (smoothstep(.0105, .0085, r) * .55 + .45 * exp(-r * r * 9000.)); } // the lens's own reflection of the sun
${Ae.ootf?`  c *= pow(max(dot(c, vec3(.27, .67, .06)), 1e-4) / .45, ${Ae.ootf.toFixed(2)}); // the film's own system gamma: what makes the phone's picture look crisp
`:""}  c *= uTone.x; vec3 over = max(c - uTone.y, 0.) / (1. - uTone.y); c = min(c, vec3(uTone.y)) + (1. - uTone.y) * (1. - exp(-over));   // exposure, and a soft shoulder instead of clipping
  c = pow(c, vec3(1. / 2.2));
  vec2 w = vUv - .5; c *= 1. - dot(w, w) * uGrade.z; float L = dot(c, vec3(.3, .59, .11)); c = mix(vec3(L), c, uGrade.x); c = mix(c, c * c * (3. - 2. * c), uGrade.y);
  c += (h1(gl_FragCoord.xy + fract(uFr * .137) * 91.) - .5) * .014; oC = vec4(c, 1.);
}`;function Mm(i,e){let t=new _t().setAttribute("position",new dt([-1,-1,0,3,-1,0,-1,3,0],3)),n=new pt(t),s=new Ln,r=new vi;n.frustumCulled=!1,s.add(n);let a=()=>new Te,o=j=>({value:j}),l=(j,W)=>new lt({glslVersion:ai,vertexShader:EM,fragmentShader:j,uniforms:W,depthTest:!1,depthWrite:!1}),c=l(TM,{tC:o(null),tH:o(null),tD:o(null),uM:o(new Ze),uIn:o(a()),uOut:o(a()),uJ:o(a()),uReset:o(1)}),h=l(PM,{tT:o(null),tD:o(null),tS:o(null),tS2:o(null),tBl:o(null),uM:o(new Ze),uOut:o(a()),uSkFit:o(a()),uSkFit2:o(a()),uBox:o(new Je),uBox2:o(new Je),uTone:o(new Je(Ae.exposure,Ae.knee,Ae.bloom,0)),uGhost:o(new Je),uGrade:o(new H(...Ae.grade)),uShut:o(.5),uFr:o(0),uSharp:o(.22),tO:o(null),uBoxO:o(Array.from({length:sr},()=>new Je)),uFitO:o(Array.from({length:sr},()=>new Je)),uO:o(Array.from({length:sr},a)),uLens:o(a()),uNO:o(a())}),d=ss?l(AM,{tC:o(null),tD:o(null),uNoise:e.uNoise,uIVP:o(new Ze),uCam:e.uCam,uSun:e.uSun,uSunC:e.uSunC,uSkyC:e.uSkyC,uSunK:e.uSunK,uPlane:o(new Je(0,1,0,0)),uFog:o(new Je(.11,.22,.03,0)),uWind:o(new Te(1,0)),uTime:e.uTime,uFr:o(0)}):null,u=xn?l(CM,{tBl:o(null)}):null,p=l(RM,{tT:o(null),uPx:o(a()),uFirst:o(1)}),g={minFilter:Ot,magFilter:Ot,type:hn,generateMipmaps:!1},y=1,f=1,m=1,x,S,M=[],T=null,w=null,v=[],_=null,E=0,R=0,P=0,L=!0,b=new Ze,D=new Ze,N=new Ze,F=new Je,U=(j,W)=>{let ae=1,q=0;for(;j>0;)ae/=W,q+=ae*(j%W),j=Math.floor(j/W);return q},G=(j,W)=>{n.material=j,i.setRenderTarget(W),W&&i.clear(!0,!1,!1),i.render(s,r)};function B(j,W,ae){let q=9,ne=9,ce=-9,ue=-9,Me=0;for(let fe of j){if(F.set(fe.x,fe.y,fe.z,1).applyMatrix4(b),Me+=F.w/j.length,F.w<.15)continue;let K=F.w,ie=fe.w*ae[0]/K,V=fe.w*ae[5]/K;q=Math.min(q,F.x/K-ie),ce=Math.max(ce,F.x/K+ie),ne=Math.min(ne,F.y/K-V),ue=Math.max(ue,F.y/K+V)}return{x0:Math.max(0,Math.floor((q*.5+.5)*y)-8),y0:Math.max(0,Math.floor((ne*.5+.5)*f)-8),x1:Math.min(y,Math.ceil((ce*.5+.5)*y)+8),y1:Math.min(f,Math.ceil((ue*.5+.5)*f)+8),w:Me}}function J(j,W,{x0:ae,y0:q,x1:ne,y1:ce},ue,Me,fe,K=0,ie=ue.width){let V=ne-ae,$=ce-q;if(V<=0||$<=0)return Me.set(0,0,0,0);let Z=Math.min(1,ie/V,ue.height/$),oe=Math.min(ie,Math.ceil(V*Z)),te=Math.min(ue.height,Math.ceil($*Z));W.setViewOffset(y*Z,f*Z,ae*Z,f*Z-q*Z-te,oe,te),ue.viewport.set(K,0,oe,te),ue.scissor.set(K,0,oe,te),ue.scissorTest=!0,i.setRenderTarget(ue),i.setClearColor(0,0),i.clear(),i.render(j,W),W.clearViewOffset(),Me.set(ae,q,V,$),fe.set(Z/ue.width,Z/ue.height,K/ue.width,0)}function O(j){E=j,_?.dispose(),R=Math.min(y,Math.ceil(f*.46)),_=j?new zt(R*j,Math.ceil(f*.46),{...g,samples:4}):null}let X={get scale(){return m},get width(){return y},get height(){return f},get inner(){return[x.width,x.height]},final:h,gather:c,fog:d,off:{fog:!1,glow:!1},resize(j,W,ae){y=j,f=W;for(let q of M)q.dispose();T?.dispose(),w?.dispose();for(let q of v)q.dispose();M=[0,1].map(()=>new zt(y,f,{...g,depthBuffer:!1})),T=new zt(Math.ceil(y/4),Math.ceil(f/4),{...g,depthBuffer:!1,generateMipmaps:!0,minFilter:Sn}),w=u?new zt(T.width,T.height,{...g,depthBuffer:!1}):null,v=[[.64,.7],[.3,.2]].map(([q,ne])=>new zt(Math.min(y,Math.ceil(f*q)),Math.ceil(f*ne),{...g,samples:4})),O(E),L=!0,X.setScale(ae??m)},riders(j){j!==E&&O(Math.min(j,sr))},setScale(j){m=j,x?.dispose(),S?.dispose();let W=Math.max(16,Math.round(y*m)),ae=Math.max(16,Math.round(f*m));x=new zt(W,ae,g),x.depthTexture=new Jn(W,ae,rn),S=d?new zt(W,ae,{...g,minFilter:Tt,magFilter:Tt,depthBuffer:!1}):null},cut(){L=!0},render({cam:j,dt:W,shutter:ae,worldScene:q,skater:ne,others:ce=[],overlay:ue,sunAt:Me,rehearse:fe}){j.updateMatrixWorld(),b.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),D.copy(b).invert(),L&&N.copy(b),P++;let K=x.width,ie=x.height,V=Math.max(8,Math.min(32,Math.round(8/(m*m)))),$=P%V+1,Z=U($,2)-.5,oe=U($,3)-.5,te=j.projectionMatrix.elements,Se=te[8],we=te[9];te[8]=Se-2*Z/K,te[9]=we-2*oe/ie,i.setRenderTarget(x),i.setClearColor(0,0),i.clear(),i.render(q,j);let ze=d&&!X.off.fog;if(ze){let I=d.uniforms;I.uIVP.value.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse).invert(),I.tC.value=x.texture,I.tD.value=x.depthTexture,I.uFr.value=P%1024,G(d,S)}te[8]=Se,te[9]=we;let Ue=c.uniforms,Ee=h.uniforms,z=M[P&1],vt=M[1-(P&1)];Ue.tC.value=(ze?S:x).texture,Ue.tD.value=x.depthTexture,Ue.tH.value=vt.texture,Ue.uM.value.multiplyMatrices(N,D),Ue.uIn.value.set(K,ie),Ue.uOut.value.set(y,f),Ue.uJ.value.set(Z,oe),Ue.uReset.value=L?1:0,G(c,z),X.off.glow||(p.uniforms.tT.value=z.texture,p.uniforms.uPx.value.set(1/y,1/f),G(p,T),u&&(u.uniforms.tBl.value=T.texture,G(u,w)));let[Ve,nt]=ne.parts.map(I=>B(I.balls,j,te)),ye={x0:Math.min(Ve.x0,nt.x0),y0:Math.min(Ve.y0,nt.y0),x1:Math.max(Ve.x1,nt.x1),y1:Math.max(Ve.y1,nt.y1)},rt=fe||ne.loose&&Math.min(v[0].width/(ye.x1-ye.x0),v[0].height/(ye.y1-ye.y0))<.85,We=ne.mesh.geometry;if(Ee.uBox2.value.set(0,0,0,0),Ee.tS.value=Ee.tS2.value=v[0].texture,!rt)J(ne.scene,j,ye,v[0],Ee.uBox.value,Ee.uSkFit.value);else{let I=nt.w<Ve.w;ne.parts.forEach((A,Q)=>{let pe=I===(Q===1);We.setDrawRange(A.from,A.count),J(ne.scene,j,Q?nt:Ve,v[Q],(pe?Ee.uBox2:Ee.uBox).value,(pe?Ee.uSkFit2:Ee.uSkFit).value),(pe?Ee.tS2:Ee.tS).value=v[Q].texture}),We.setDrawRange(0,1/0)}let Ge=_?ce.filter(I=>I.alpha>.01).slice(0,E).map(I=>({q:I,b:B(I.balls,j,te)})).filter(({b:I})=>I.w>.5&&I.x1>I.x0&&I.y1>I.y0).sort((I,A)=>A.b.w-I.b.w):[];Ge.forEach(({q:I,b:A},Q)=>{J(I.scene,j,A,_,Ee.uBoxO.value[Q],Ee.uFitO.value[Q],Q*R,R),Ee.uO.value[Q].set(I.alpha,A.w)}),Ee.uNO.value.set(Ge.filter(({b:I})=>I.w>=Ve.w).length,Ge.length),Ee.uLens.value.set(te[10],te[14]),Ee.tO.value=_?.texture||v[0].texture,Ee.tT.value=z.texture,Ee.tD.value=x.depthTexture,Ee.tBl.value=(w||T).texture,Ee.uM.value.copy(Ue.uM.value),Ee.uOut.value.set(y,f),Ee.uShut.value=W>0&&!L?Math.min(1,ae/W):0,Ee.uFr.value=P%1024,Me?Ee.uGhost.value.set(1-Me.x,1-Me.y,Me.z,0):Ee.uGhost.value.z=0,G(h,null),ue&&i.render(ue,j),N.copy(b),L=!1}};return X}var oi=xn?[[.45,.6],[.55,.6],[.65,.6],[.75,.62],[.87,.65],[1,.68],[1,.8]]:[[.5,.6],[.6,.6],[.75,.6],[1,.5],[1,.6],[1,.7],[1,.78],[1,.88],[1,1]],Sm=3,bm=xn?3:6,LM=864e5,wm=i=>oi[i][0]**2*(4.5+3.9*oi[i][1]**2);function Em(i,e,t){let n=i.getContext(),s=n.getExtension("EXT_disjoint_timer_query_webgl2"),r=[],a=[],o=[],l=null,c=bm,h=0,d=60,u=0,p=0,g=0,y=!1,f=!1,m=0,x=oi.length,S=0,M=0,T=0,w=_=>{M=_>c?360:0,c=_,d=40,u=p=m=0,a.length=0,e(...oi[_])},v=()=>{x=c,T=M>0?T+1:1,c>(g<13&&!y?Sm:0)?w(c-1):!y&&(g<13||xn)&&(y=!0,x=oi.length,S=T=0,w(bm+1))};return{get info(){return{level:c,scale:oi[c],gpu:+u.toFixed(2),refresh:+g.toFixed(2),half:y,timer:!!s}},get now(){return oi[c]},measure(_){o.length=0,h=_},measuring(_){if(!h)return!1;if(o.push(_)<=h)return!0;let E=o.slice(1).sort((R,P)=>R-P)[h/3|0];return h=0,d=Math.max(d,20),E>45||Math.abs(E-g)<g*.15||(g=Math.max(4,E),y=xn&&E<13,x=oi.length,S=T=a.length=0,t?.()),!1},skip(){return y&&(f=!f)},begin(){s&&!l&&r.length<4&&(l=n.createQuery(),n.beginQuery(s.TIME_ELAPSED_EXT,l))},end(){l&&(n.endQuery(s.TIME_ELAPSED_EXT),r.push(l),l=null)},update(_,E){if(s)for(;r.length&&n.getQueryParameter(r[0],n.QUERY_RESULT_AVAILABLE);){let F=r.shift();if(!n.getParameter(s.GPU_DISJOINT_EXT)){let U=n.getQueryParameter(F,n.QUERY_RESULT)/1e6;u=p?u+(U-u)*.06:U,p++}n.deleteQuery(F)}if(y&&!f)return;if(d>0){d--;return}if(!g||_<3||_>120)return;let R=g*(y?2:1);a.push(_>R*1.45),a.length>300&&a.shift();let P=a.length,L=0,b=0;for(let F=0;F<P;F++)a[F]&&(b++,F>=P-60&&L++);if(m=L<2?m+1:0,M>0&&--M===0&&(S=T=0,x=oi.length),P>40&&L>7||P>=300&&b>5||M>0&&P>24&&L>3){v();return}if(c>=oi.length-1||m<90)return;let D=s&&p>20&&u*wm(c+1)/wm(c)<R*.7,N=E&&m>150&&S<5||m>360&&S<9;(D||N)&&(c+1<x||m>1500*Math.min(4,T))&&(D||S++,w(c+1))},get state(){return{level:c,half:y,hz:g?Math.round(1e3/g):0,at:Date.now()}},restore(_){return!g||!_||!(_.level>=0&&_.level<oi.length)||Math.abs(_.hz-1e3/g)>6||(y=g<13?!!_.half||xn:!!_.half&&xn&&Date.now()-_.at<LM,!y&&g<13&&_.level<Sm)?!1:(x=oi.length,S=T=0,w(_.level),M=360,!0)},pause(){a.length=0,d=Math.max(d,40),m=0}}}var rr=H,Tm=()=>{let i=new Ys;return i.setAttribute("position",new dt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i},IM=()=>new _t().setAttribute("position",new dt([-1,-1,0,3,-1,0,-1,3,0],3)),Yc={transparent:!0,depthWrite:!1,depthTest:!1,blending:kr,blendSrc:Br,blendDst:Ks,side:Kt},DM=gt+`
attribute vec4 aB; uniform vec3 uRel, uBox, uFlow; uniform float uShut, uAsp, uCount; varying float vA, vS; varying vec2 vQ;
void main() {
  vec3 p = mod(aB.xyz * uBox + uFlow - uCam, uBox) - uBox * .5; p.z -= uBox.z * .36; p.y += 1.2;
  vec3 w0 = uCam + p; w0.xy += vec2(sin(uTime * 1.7 + aB.w * 40.), cos(uTime * 1.3 + aB.w * 23.)) * .12; vec3 w1 = w0 - uRel * uShut;
  vec4 a = projectionMatrix * viewMatrix * vec4(w0, 1.), b = projectionMatrix * viewMatrix * vec4(w1, 1.);
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), dir = B - A; float L = length(dir); dir = L > 1e-5 ? dir / L : vec2(1., 0.); vec2 nn = vec2(-dir.y, dir.x);
  float D = length(p), r = (.0036 + .0034 * aB.w) * 1.7 / max(D, 1.2) * 2.2; r = max(r, .0010); vec2 q = position.xy, o = (q.x > 0. ? B : A) + dir * q.x * r + nn * q.y * r; vQ = q; vS = L / r;
  vA = smoothstep(uBox.z * .8, uBox.z * .3, D) * smoothstep(1.4, 3.2, D) * (.35 + .65 * aB.w) * clamp(r * 2.4 / (L + r * 2.), .10, 1.);
  if (a.w < .3 || b.w < .3 || float(gl_InstanceID) > uCount) vA = 0.; gl_Position = vec4(vA > 0. ? o / vec2(uAsp, 1.) : vec2(9.), 0., 1.); }`,NM=`precision highp float; varying float vA, vS; varying vec2 vQ; uniform vec3 uSkyLow;
void main() { float a = vA * smoothstep(1., .15, abs(vQ.y)) * smoothstep(1., .55, abs(vQ.x)); gl_FragColor = vec4(mix(uSkyLow, vec3(1.), .72) * a, a); }`,FM=gt+`
attribute vec4 aP, aV, aS; uniform vec3 uCamV; uniform float uShut, uAsp; varying vec2 vQ; varying float vA, vK, vR, vH;
void main() {
  vQ = position.xy; vA = aV.w; vK = aS.x; vR = aS.y; vH = aS.z; float D = length(aP.xyz - uCam);
  vec4 a = projectionMatrix * viewMatrix * vec4(aP.xyz, 1.), b = projectionMatrix * viewMatrix * vec4(aP.xyz - (aV.xyz - uCamV) * uShut, 1.);
  if (vA <= 0. || a.w < .35 || b.w < .35) { gl_Position = vec4(9., 9., 0., 1.); return; }
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), m = (A + B) * .5, d = B - A; float L = length(d); d = L > 1e-5 ? d / L : vec2(1., 0.);
  float r = aP.w * projectionMatrix[1][1] / a.w; vA *= smoothstep(.5, 1.7, D) * r / (r + L * mix(.35, .8, vK));
  vec2 o = m + d * position.x * (r + L * .5) + vec2(-d.y, d.x) * position.y * r; gl_Position = vec4(o / vec2(uAsp, 1.), 0., 1.); }`,UM=gt+`
varying vec2 vQ; varying float vA, vK, vR, vH; uniform vec3 uCol;
void main() {
  float r = dot(vQ, vQ); if (r > 1.) discard; float a;
  if (vK > .5) a = smoothstep(1., .35, r);
  else { float c = cos(vR * 6.28), s = sin(vR * 6.28); vec2 q = mat2(c, -s, s, c) * vQ; float n = N2(q * .11 + vR).r * .55 + N2(q * .27 + vR * 1.7).g * .30 + N2(q * .7 + vR * 2.3).b * .15; a = (1. - r) * (1. - r) * smoothstep(.22, .72, n + (1. - r) * .22); }
  a *= vA; vec3 col = uCol * mix(.90, 1.06, smoothstep(-.7, .8, vQ.y * .5 + vH)); gl_FragColor = vec4(min(col, 1.) * a, a); }`,OM="varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",kM=gt+`
varying vec2 vU; uniform float uK, uAsp; uniform vec3 uCol;
void main() {
  vec2 p = vec2(vU.x * uAsp, vU.y); p.y += .06 * sin(p.x * 2.1 + uTime * 3.);
  float n = N2(vec2(p.x * .11 - uTime * .62, p.y * .24 + uTime * .05)).r * .5 + N2(vec2(p.x * .27 - uTime * 1.25, p.y * .62 - uTime * .07)).g * .32 + N2(vec2(p.x * .6 - uTime * 2.3, p.y * 1.7)).b * .18;
  // it comes in from the left, thicker near the ground, and leaves to the right
  float side = uK < 0. ? 1. - vU.x : vU.x, k = abs(uK), a = smoothstep(0., .62, k * 2.2 - side * .62 - vU.y * .22 - n * 1.05); a = mix(a, 1., smoothstep(.88, 1., k));
  float st = N2(vec2(p.x * .33 - uTime * 2.9, p.y * 2.3 + n * .2)).g; vec3 c = mix(uCol, vec3(.95), .4) * mix(vec3(.84, .87, .91), vec3(1.03), sat(n * .9 + st * .55 - .12)); gl_FragColor = vec4(min(c, 1.) * a, a); }`,BM=gt+"attribute vec2 aE; varying vec2 vE; varying vec3 vW; void main() { vE = aE; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",zM=gt+`varying vec2 vE; varying vec3 vW;
void main() { float x = abs(vE.x), n = N2(vW.xz * vec2(1.9, 1.7)).b, m = N2(vW.xz * .43 + .3).g, deep = smoothstep(.75, .25, x + (n - .5) * .5) * smoothstep(.15, .65, m + n * .4), rim = smoothstep(.55, .80, x) * smoothstep(1., .85, x) * n * .55; float a = vE.y * max(deep * .52, rim);
  
#ifdef LIT
  gl_FragColor = vec4(mix((uSkyC + uSunC * uSun.y * uSunK) * 1.12, uSkyC * .85, step(rim, deep)) * a, a);
#else
  gl_FragColor = vec4(OUT(mix(uNearSnow * 1.12, uNearSnow * vec3(.66, .73, .82), step(rim, deep))) * a, a);
#endif
}`,$c=4,Zr=80,HM=.07;function Am(i,e){let t=new Ln,n=2600,s=Tm();s.setAttribute("aB",new Ii(new Float32Array(n*4).map(()=>Math.random()),4)),s.instanceCount=n;let r=new lt({vertexShader:DM,fragmentShader:NM,uniforms:{...e,uRel:{value:new rr},uFlow:{value:new rr},uBox:{value:new rr(26,11,30)},uShut:{value:1/60},uAsp:{value:1},uCount:{value:300}},...Yc}),a=new pt(s,r);a.frustumCulled=!1,a.renderOrder=2,t.add(a);let o=900,l=Tm(),c=D=>{let N=new Ii(new Float32Array(o*4),4);return N.setUsage(to),l.setAttribute(D,N),N},h=c("aP"),d=c("aV"),u=c("aS");l.instanceCount=0;let p=new lt({vertexShader:FM,fragmentShader:UM,uniforms:{...e,uCamV:{value:new rr},uShut:{value:1/90},uAsp:{value:1},uCol:{value:new rr}},...Yc}),g=new pt(l,p);g.frustumCulled=!1,g.renderOrder=1,t.add(g);let y=new lt({vertexShader:OM,fragmentShader:kM,uniforms:{...e,uK:{value:0},uAsp:{value:1},uCol:p.uniforms.uCol},...Yc}),f=new pt(IM(),y);f.frustumCulled=!1,f.renderOrder=3,f.visible=!1,t.add(f);let m=Array.from({length:o},()=>({x:new rr,v:new rr,l:0,m:1,r:.1,g:1,a:0,k:0,q:0,h:0})),x=0;function S(D,N,F,U){let G=U.path(F.s).th+F.phi,B=Math.sin(G),J=Math.cos(G),O=Math.min(1,Math.abs(F.slip)*2.2+F.brake*.9+F.deep*.7+N*.3);for(let X=0;X<D*2;X++){let j=m[x=(x+1)%o],W=Math.random()<.34,ae=Math.random()<.4?.36:-.38,q=Math.random()<.5?-.1:.1;U.at(F.s,F.d,.02,j.x),j.x.x+=B*ae+J*q,j.x.z+=-J*ae+B*q;let ne=(Math.sign(q)*(.5+Math.random()*1.1)-F.slip*6.5)*(.5+O)+(Math.random()-.5)*N*2.4,ce=F.v*(.3+Math.random()*.42),ue=(.35+Math.random()*(W?2.2:1.3))*(.5+O*.9);j.v.set(B*ce+J*ne,ue,-J*ce+B*ne),j.k=W?1:0,j.q=Math.random(),j.h=Math.random()-.3,j.m=j.l=W?.3+Math.random()*.35:.45+Math.random()*.75+N*.1,j.r=W?.003+Math.random()*Math.random()*.011:.05+Math.random()*.09,j.g=W?0:.22+O*.55,j.a=W?.95:(.13+Math.random()*.2)*(.45+.75*O)*(N?.62:1)}}function M(D,N,F,U,G){if(!N.length)return;let B=Math.hypot(F.x,F.z);for(let J=0;J<D;J++){let O=m[x=(x+1)%o],X=N[Math.floor(Math.random()*N.length)],j=Math.random()<.6,W=Math.random()*6.283,ae=(.3+Math.random())*(.5+B*.07+U*1.3),q=.25+Math.random()*.5;O.x.set(X.x+(Math.random()-.5)*.3,X.y+.03,X.z+(Math.random()-.5)*.3),O.v.set(F.x*q+Math.cos(W)*ae,(.4+Math.random()*(j?2:1.2))*(.45+B*.045+U*.8),F.z*q+Math.sin(W)*ae),O.k=j?1:0,O.q=Math.random(),O.h=Math.random()-.3,O.m=O.l=j?.3+Math.random()*.45:.5+Math.random()*.8+U*.25,O.r=j?.003+Math.random()*Math.random()*.014:.06+Math.random()*.12,O.g=j?0:.28+U*.3+B*.015,O.a=j?.95:(.07+Math.random()*.15)*(.45+.6*G)}}function T(D,N){f.visible=D>.004,y.uniforms.uK.value=N?D:-D}function w(D,N,F,U,G){let B=N.aspect;r.uniforms.uAsp.value=p.uniforms.uAsp.value=y.uniforms.uAsp.value=B,r.uniforms.uCount.value=Math.min(n,G),D>0&&r.uniforms.uFlow.value.addScaledVector(U,D),r.uniforms.uRel.value.copy(U).sub(F),p.uniforms.uCamV.value.copy(F),p.uniforms.uCol.value.copy(e.uNearSnow.value).multiplyScalar(1.15);let J=0;for(let O of m){if(O.l<=0||(O.l-=D,O.l<=0))continue;let X=1-O.l/O.m;if(O.k)O.v.y-=9.8*D,O.v.multiplyScalar(1-.9*D);else{let j=Math.min(1,3.4*D);O.v.x+=(U.x*.35-O.v.x)*j,O.v.z-=O.v.z*j*.8,O.v.y+=(.1-O.v.y)*j*.7}O.x.addScaledVector(O.v,D),h.array.set([O.x.x,O.x.y,O.x.z,O.r+O.g*Math.sqrt(X)],J*4),d.array.set([O.v.x,O.v.y,O.v.z,O.a*(O.k?1-X*X:(1-X)*(1-X)*Math.min(1,X*14))],J*4),u.array.set([O.k,O.q,O.h,0],J*4),J++}l.instanceCount=J,g.visible=J>0,h.needsUpdate=d.needsUpdate=u.needsUpdate=!0}let v=new _t,_=new Rt(new Float32Array($c*Zr*6),3),E=new Rt(new Float32Array($c*Zr*4),2),R=[];_.setUsage(to),E.setUsage(to);for(let D=0;D<$c;D++)for(let N=0;N<Zr-1;N++){let F=(D*Zr+N)*2;R.push(F,F+1,F+2,F+1,F+3,F+2)}v.setAttribute("position",_),v.setAttribute("aE",E),v.setIndex(R);let P=new pt(v,new lt({vertexShader:BM,fragmentShader:zM,uniforms:e,...Yc}));P.frustumCulled=!1,P.renderOrder=4.3;let L=Array.from({length:$c},()=>[]);function b(D,N){let F=0;D.forEach((U,G)=>{let B=L[G],J=B[1];(!J||Math.hypot(U.x-J.x,U.z-J.z)>HM)&&(J&&Math.hypot(U.x-J.x,U.z-J.z)>2.5&&(B.length=0),B.unshift({x:U.x,y:U.y,z:U.z,a:0}),B.length>Zr&&B.pop()),B[0].x=U.x,B[0].y=U.y,B[0].z=U.z,B[0].a=N[G];for(let O=0;O<Zr;O++,F++){let X=B[Math.min(O,B.length-1)],j=B[Math.min(O+1,B.length-1)],W=B[Math.max(0,Math.min(O,B.length-1)-1)],ae=W.x-j.x,q=W.z-j.z,ne=Math.hypot(ae,q)||1,ce=.03;ae*=ce/ne,q*=ce/ne;let ue=O<B.length?X.a*Math.min(1,(B.length-1-O)/12):0;_.array.set([X.x-q,X.y+.012,X.z+ae,X.x+q,X.y+.012,X.z-ae],F*6),E.array.set([-1,ue,1,ue],F*4)}}),_.needsUpdate=E.needsUpdate=!0}return{overlay:t,tracks:P,roll:b,emit:S,scrape:M,veil:T,update:w,clear(){for(let D of m)D.l=0;for(let D of L)D.length=0}}}var Jt=(i,e,t)=>new H(i,e,t),li=Math.PI/180;var sd=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),rd=(i,e=0,t=0)=>new ct().setFromEuler(new un(e*li,i*li,t*li,"YXZ")),nd=(i,e=0,t=0)=>new ct().setFromAxisAngle(Jt(0,0,1),-t*li).multiply(rd(i,e,0)),Pt=21.8,Zc=(i,e,t,n)=>{let s=Math.cos(i*li),r=Math.sin(i*li);return[e*s-t*r,Pt,e*r+t*s,n-i,0]},Rm={ride:{hip:[-9,74,0],P:[104,12,0],C:[128,24,0],H:[168,4,0],fL:[-3,Pt,-25,128,0],fR:[-5,Pt,23,96,0],k:[-34,24],hL:[2,-30,-50],hR:[16,-30,46],e:[5,-10],c:.35},cross:{hip:[-5,80,-1],P:[112,10,0],C:[146,16,0],H:[174,4,0],fL:[-3,Pt,-25,127,0],fR:[-5,Pt,23,96,0],k:[-32,24],hL:[-44,-4,-26],hR:[46,-10,16],e:[-6,-14],c:.3},stand:{hip:[-1,86,4],P:[158,4,0],C:[168,8,0],H:[180,2,0],fL:[-3,Pt,-20,160,0],fR:[22,10.2,14,160,0],k:[-17,-5],hL:[-27,-44,-8],hR:[27,-45,-4],e:[18,-30],c:.45},tuck:{hip:[-3,62,16],P:[158,62,0],C:[170,84,0],H:[180,34,0],fL:[-1,Pt,-20,150,0],fR:[1,Pt+6,14,158,34],k:[-15,-6],hL:[-8,5,38],hR:[9,8,40],e:[83,-85],c:.5},carveR:{hip:[37,76,-1],P:[112,8,29],C:[150,12,35],H:[163,3,14],fL:[-3,Pt,-25,126,0],fR:[-5,Pt,23,96,0],k:[-23,33],hL:[-44,53,-6],hR:[33,-51,-4],e:[-30,-30],c:.25},carveL:{hip:[-42,57,4],P:[120,26,-24],C:[158,28,-34],H:[192,6,-10],fL:[-3,Pt,-25,126,0],fR:[-5,Pt,23,96,0],k:[-41,23],hL:[-36,-38,-8],hR:[52,8,-14],e:[0,-10],c:.25},lowR:{hip:[35,45,3],P:[118,14,34],C:[164,36,45],H:[160,-2,12],fL:[-3,Pt,-26,124,0],fR:[-5,Pt,24,94,0],k:[-45,-32],hL:[-50,24,-4],hR:[93,6,1,"w"],e:[-30,-46],c:.1,gR:[.55,0,.8]},lowL:{hip:[-52,35,10],P:[126,32,-36],C:[168,36,-48],H:[196,2,-10],fL:[-3,Pt,-26,124,0],fR:[-5,Pt,24,94,0],k:[-18,40],hL:[-92,6,-2,"w"],hR:[54,20,-10],e:[-10,0],c:.1,gL:[-.5,0,.85]},driftR:{hip:[39,45,3],P:[112,14,34],C:[166,36,45],H:[170,-2,12],fL:Zc(38,-3,-26,126),fR:Zc(38,-5,24,96),k:[-45,-20],hL:[-48,28,-8],hR:[97,6,2,"w"],e:[-30,-46],c:.1,board:[38,0],gR:[.45,0,.9]},driftL:{hip:[-52,36,8],P:[134,32,-35],C:[172,36,-48],H:[190,2,-10],fL:Zc(-38,-3,-26,126),fR:Zc(-38,-5,24,96),k:[-18,40],hL:[-93,6,0,"w"],hR:[54,20,-12],e:[-10,0],c:.1,board:[-38,0],gL:[-.4,0,.9]},slide:{hip:[-40,37,14],P:[148,34,-30],C:[174,42,-50],H:[184,2,-8],fL:[27,Pt,-8,168,0],fR:[-18,Pt,4,176,0],k:[33,-45],hL:[-88,6,6,"w"],hR:[56,14,-14],e:[18,-30],c:.08,board:[62,6],gL:[-.35,0,.9]},push0:{hip:[1,78,-6],P:[172,20,2],C:[176,26,0],H:[180,6,0],fL:[-2,Pt,-20,172,0],fR:[21,12,-30,176,-8],k:[-8,1],hL:[-26,-34,-26],hR:[30,-34,16],e:[17,-40],c:.5},push1:{hip:[3,74,-4],P:[174,24,3],C:[174,28,0],H:[180,6,0],fL:[-2,Pt,-20,172,0],fR:[22,10.2,6,176,4],k:[-7,6],hL:[-28,-38,-8],hR:[30,-38,-8],e:[20,-30],c:.5},push2:{hip:[1,75,-8],P:[178,32,2],C:[170,36,0],H:[180,8,0],fL:[-2,Pt,-20,172,0],fR:[21,20,52,176,48],k:[-1,15],hL:[-28,-30,20],hR:[26,-30,-30],e:[32,-21],c:.5},push3:{hip:[0,77,-8],P:[178,28,0],C:[173,32,0],H:[180,8,0],fL:[-2,Pt,-20,172,0],fR:[19,38,40,176,62],k:[-2,27],hL:[-28,-34,4],hR:[27,-34,-16],e:[23,-26],c:.5},half:{hip:[-6,68,8],P:[132,36,0],C:[150,54,0],H:[176,18,0],fL:[-2,Pt,-22,140,0],fR:[-2,Pt+2.4,19,126,13],k:[-24,12],hL:[-36,-24,24],hR:[36,-22,30],e:[42,-48],c:.42},halfR:{hip:[18,69,7],P:[128,32,18],C:[152,46,24],H:[168,14,9],fL:[-2,Pt,-22,140,0],fR:[-2,Pt+2.4,19,126,13],k:[-26,14],hL:[-56,12,10],hR:[36,-42,16],e:[6,-30],c:.36},halfL:{hip:[-26,64,8],P:[138,38,-16],C:[160,50,-20],H:[188,14,-8],fL:[-2,Pt,-22,140,0],fR:[-2,Pt+2.4,19,126,13],k:[-30,12],hL:[-42,-38,10],hR:[56,-2,4],e:[20,-14],c:.36},tuckR:{hip:[19,58,15],P:[150,60,16],C:[162,80,22],H:[172,34,9],fL:[-1,Pt,-20,150,0],fR:[1,Pt+6,14,158,34],k:[-17,-8],hL:[-6,8,38],hR:[10,6,40],e:[94,-78],c:.5},tuckL:{hip:[-26,58,15],P:[168,60,-16],C:[186,80,-20],H:[190,34,-9],fL:[-1,Pt,-20,150,0],fR:[1,Pt+6,14,158,34],k:[-20,-12],hL:[-12,4,38],hR:[5,11,40],e:[77,-96],c:.5}},yi=Object.keys(Rm);var ar=yi.map(i=>{let e=Rm[i],t=e.board||[0,0];return{hip:Jt(...e.hip),P:nd(...e.P),C:nd(...e.C),H:nd(...e.H),fL:Jt(...e.fL),fR:Jt(...e.fR),qL:rd(e.fL[3],e.fL[4]),qR:rd(e.fR[3],e.fR[4]),k:e.k,e:e.e,r:e.r||[0,0],hL:Jt(...e.hL),hR:Jt(...e.hR),gL:e.gL&&Jt(...e.gL).normalize(),gR:e.gR&&Jt(...e.gR).normalize(),wL:e.hL[3]==="w"?1:0,wR:e.hR[3]==="w"?1:0,c:e.c,by:t[0],br:t[1],on:[e.fL,e.fR].map(n=>n[1]>=Pt-1&&n[1]<=Pt+7?1:0)}});function id(i,e){let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=new H().crossVectors(n,t);return new Ze().makeBasis(t,s,n)}function Cm(i){let e=i.map(O=>Jt(O.w[12],O.w[13],O.w[14])),t=i.map(O=>O.p),n=Object.fromEntries(i.map((O,X)=>[O.n.replace("Bip01_",""),X])),s=i.length,r=i.map(()=>new ct),a=i.map(()=>Jt(0,0,0)),o=new Array(s).fill(!1),l=O=>n[O],c=new Ze,h=[];{let O=new Set,X=j=>{O.has(j)||(t[j]>=0&&X(t[j]),O.add(j),h.push(j))};for(let j=0;j<s;j++)X(j)}let d=O=>{let X=t[O];a[O].copy(e[O]).sub(e[X]).applyQuaternion(r[X]).add(a[X])},u=["L","R"].map((O,X)=>{let j=q=>e[l(O+"_Finger"+q)].clone(),W=j(2).sub(e[l(O+"_Hand")]).normalize(),ae=j(4).sub(j(1)).normalize();return id(W,ae.cross(W).multiplyScalar(X?-1:1)).transpose()});function p(O,X,j,W,ae,q,ne,ce){let ue=l(O),Me=l(X),fe=l(j),K=r[l(W)];d(ue);let ie=e[Me].clone().sub(e[ue]),V=e[fe].clone().sub(e[Me]),$=ie.length(),Z=V.length(),oe=ae.clone().sub(a[ue]),te=Math.max(Math.min(ce||oe.length(),($+Z)*.996),Math.abs($-Z)+1);oe.normalize();let Se=($*$+te*te-Z*Z)/(2*$*te),we=$*Math.sqrt(Math.max(0,1-Se*Se)),ze=e[fe].clone().sub(e[ue]).normalize(),Ue=q.clone().addScaledVector(ze,-q.dot(ze)).normalize().applyQuaternion(g.setFromUnitVectors(ze,f.copy(oe).applyQuaternion(y.copy(K).invert()))).applyQuaternion(K).applyAxisAngle(oe,ne*li),Ee=Ue.clone().cross(oe),z=a[ue].clone().addScaledVector(oe,Se*$).addScaledVector(Ue,we),vt=a[ue].clone().addScaledVector(oe,te),Ve=(nt,ye,rt)=>{let We=ye.normalize();c.makeBasis(We,Ee,new H().crossVectors(We,Ee)).multiply(id(rt,q).transpose()),r[nt].setFromRotationMatrix(c),o[nt]=!0};Ve(ue,z.clone().sub(a[ue]),ie),d(Me),Ve(Me,vt.sub(z),V),d(fe)}let g=new ct,y=new ct,f=Jt(0,0,0),m=Jt(0,0,0),x=[0,0],S=[0,0],M=[0,0],T=[0,0],w=Jt(0,6.5,0),v=new ct,_=new ct,E=Jt(0,0,1),R=Jt(0,-.25,-1),P=Jt(0,-1,0),L={by:0,br:0},b={hip:Jt(),hL:Jt(),hR:Jt(),fL:Jt(),fR:Jt(),P:new ct,C:new ct,H:new ct,qL:new ct,qR:new ct};function D(O,X,j=O){let W=0,ae=0;for(let V of["hip","hL","hR","fL","fR"])b[V].set(0,0,0);x.fill(0),S.fill(0),M.fill(0),T.fill(0);let q=0,ne=0,ce=0,ue=0,Me=0,fe=(V,$,Z,oe)=>{oe===0?V.copy($):V.slerp($,Z/(oe+Z))};for(let V=0;V<ar.length;V++){let $=O[V],Z=j[V],oe=ar[V];if($>1e-4){for(let te of["hip","fL","fR"])b[te].addScaledVector(oe[te],$);for(let te=0;te<2;te++)x[te]+=oe.k[te]*$,T[te]+=oe.on[te]*$;fe(b.P,oe.P,$,W),fe(b.qL,oe.qL,$,W),fe(b.qR,oe.qR,$,W),W+=$,ue+=oe.by*$,Me+=oe.br*$}if(Z>1e-4){for(let te=0;te<2;te++)S[te]+=oe.e[te]*Z,M[te]+=oe.r[te]*Z;fe(b.C,oe.C,Z,ae),fe(b.H,oe.H,Z,ae),ae+=Z,q+=oe.c*Z,ne+=oe.wL*Z,ce+=oe.wR*Z}}if(o.fill(!1),L.by=ue,L.br=Me,v.copy(b.H),X&&(b.hip.add(X.hip),b.P.premultiply(X.P),b.C.premultiply(X.C),b.H.premultiply(X.H),v.premultiply(X.C),X.deck)){let V=ue*li;for(let[$,Z,oe]of[[b.fL,b.qL,0],[b.fR,b.qR,1]])g.setFromAxisAngle(f.set(Math.sin(V),0,-Math.cos(V)),X.deck*T[oe]*li),$.sub(w).applyQuaternion(g).add(w),Z.premultiply(g)}let K=l("Pelvis");a[K].copy(b.hip),r[K].copy(b.P),o[K]=!0,["Spine","Spine1","Spine2"].forEach((V,$)=>{let Z=l(V);d(Z),r[Z].copy(b.P).slerp(b.C,[.3,.7,1][$]),o[Z]=!0});{let V=l("Neck");d(V),r[V].copy(b.C).slerp(b.H,.5),o[V]=!0;let $=l("Head");d($),r[$].copy(b.H),o[$]=!0}p("L_Thigh","L_Calf","L_Foot","Pelvis",b.fL,E,x[0]),p("R_Thigh","R_Calf","R_Foot","Pelvis",b.fR,E,x[1]);for(let[V,$]of[["L_Foot",b.qL],["R_Foot",b.qR]]){let Z=l(V);d(Z),r[Z].copy($),o[Z]=!0}let ie=a[l("Spine2")];for(let V=0;V<ar.length;V++){let $=j[V];if($<1e-4)continue;let Z=ar[V];for(let[oe,te,Se]of[[b.hL,Z.hL,Z.wL],[b.hR,Z.hR,Z.wR]])m.copy(te),Se||(X&&m.applyQuaternion(X.C),m.add(ie)),oe.addScaledVector(m,$)}for(let[V,$,Z,oe,te]of[["L",b.hL,S[0],1,M[0]],["R",b.hR,S[1],-1,M[1]]]){let Se=l(V+"_UpperArm"),we=l(V+"_Clavicle"),ze=Ve=>{let nt=a[l("Spine2")].clone().add(e[Se].clone().sub(e[l("Spine2")]).applyQuaternion(b.C)),ye=Ve.clone().sub(nt).normalize(),rt=Jt(oe,0,0).applyQuaternion(b.C),We=new H().crossVectors(rt,Jt(0,1,0).applyQuaternion(b.C)).normalize();r[we].copy(b.C).premultiply(new ct().setFromAxisAngle(We,(ye.y*14+4)*li)),d(Se)};a[we].copy(e[we]).sub(e[t[we]]).applyQuaternion(_.copy(b.C).slerp(v,.5)).add(a[t[we]]),o[we]=!0,ze($);let Ue=$.distanceTo(a[Se]);X&&ze($.add(oe>0?X.hL:X.hR)),p(V+"_UpperArm",V+"_Forearm",V+"_Hand",V+"_Clavicle",$,R,Z,Ue);let Ee=l(V+"_Forearm"),z=l(V+"_Hand");d(z),r[z].copy(r[Ee]).multiply(g.setFromAxisAngle(f.copy(e[z]).sub(e[Ee]).normalize(),te*li));let vt=0;f.set(0,0,0);for(let Ve=0;Ve<ar.length;Ve++){let nt=oe>0?ar[Ve].gL:ar[Ve].gR;!nt||j[Ve]<1e-4||(f.addScaledVector(nt,j[Ve]),vt+=j[Ve])}vt&&r[z].slerp(g.setFromRotationMatrix(c.multiplyMatrices(id(f,P),u[oe>0?0:1])),sd(.35,1,vt)),o[z]=!0}return N(q),L.wl=ne,L.wr=ce,L}function N(O){for(let X of h){if(o[X]||t[X]<0)continue;d(X);let j=/^Bip01_([LR])_Finger(\d)(\d?)$/.exec(i[X].n);if(r[X].copy(r[t[X]]),j){let W=j[1]==="L",ae=+j[2],q=j[3]===""?0:+j[3];if(ae>0){let ne=e[l(j[1]+"_Finger"+ae+"1")].clone().sub(e[l(j[1]+"_Finger"+ae)]).normalize(),ce=e[l(j[1]+"_Finger4")].clone().sub(e[l(j[1]+"_Finger1")]).normalize(),ue=ce.addScaledVector(ne,-ce.dot(ne)).normalize(),Me=(O*(q===0?62:q===1?78:48)+(ae-2.5)*3*O)*li*(W?1:-1);r[X].multiply(new ct().setFromAxisAngle(ue,Me))}}}}function F(O,X,j){o.fill(!1);let W=(ae,q)=>{let ne=l(ae);ae==="Pelvis"?a[ne].copy(O):d(ne),r[ne].copy(q),o[ne]=!0};W("Pelvis",X.Pelvis),["Spine","Spine1","Spine2"].forEach((ae,q)=>W(ae,g.copy(X.Pelvis).slerp(X.Spine2,[.3,.7,1][q]))),W("Neck",g.copy(X.Spine2).slerp(X.Head,.5)),W("Head",X.Head);for(let ae of["L_","R_"]){W(ae+"Clavicle",X.Spine2);for(let q of["UpperArm","Forearm","Hand","Thigh","Calf","Foot"])W(ae+q,X[ae+q])}N(j)}let U=Jt(1,1,1),G=new Ze,B=new Ze;return{solve:D,play:F,mats:O=>{for(let X=0;X<s;X++)G.makeTranslation(-e[X].x,-e[X].y,-e[X].z),B.compose(a[X],r[X],U).multiply(G),B.toArray(O,X*16);return O},X:a,Q:r,rest:e,id:n,par:t,N:s,out:L}}var ti=Object.fromEntries(yi.map((i,e)=>[i,e]));function Pm(i,e){e.fill(0);let t=1,n=i.brake;e[ti.slide]=t*n,t*=1-n;let s=i.push;if(s>0){let g=(i.ph%1+1)%1,y=[.05,.3,.56,.8,1.05],f=0,m=g<.05?g+1:g;for(;f<3&&m>=y[f+1];)f++;let x=sd(0,1,(m-y[f])/(y[f+1]-y[f]));e[ti["push"+f]]+=t*s*(1-x),e[ti["push"+(f+1)%4]]+=t*s*x,t*=1-s}e[ti.stand]=t*i.stand,t*=1-i.stand;let r=Math.min(1,Math.abs(i.lean)),a=i.lean>0?"R":"L",o=.6*r+.4*sd(0,1,r),l=i.tuck,c=1-Math.abs(2*l-1),h=Math.max(0,2*l-1),d=Math.max(0,1-2*l),u=i.deep||0,p=Math.min(1,Math.max(0,(i.drift||0)*(i.lean>0?1:-1)));return e[ti.ride]=t*d*(1-o)*(1-i.busy),e[ti.cross]=t*d*(1-o)*i.busy,e[ti.half]=t*c*(1-o),e[ti.tuck]=t*h*(1-o),e[ti["half"+a]]=t*c*o,e[ti["tuck"+a]]=t*h*o,e[ti["carve"+a]]=t*d*o*(1-u),e[ti["low"+a]]=t*d*o*u*(1-p),e[ti["drift"+a]]=t*d*o*u*p,e}var VM=.13,Kr=20,Kc=32767,GM=1e4;function Lm(i,e){let{cols:t,parts:n,list:s,shapes:r}=e,a={name:"",no:-1,hit:0,w:0,side:0,ahead:0,up:0,turn:Object.fromEntries(n.map(h=>[h,new ct])),board:{side:0,ahead:0,up:0,turn:new ct},shape:new Float32Array(r)},o=null;function l(h){let d=Math.abs(h.slip)>.3&&h.snow<.6,u=d?-h.fdir:h.fdir,p=(d?"H":"")+(u>0?"R":"L"),g=h.v+(Math.random()-.5)*3;return o=s[h.which]||s.filter(y=>y.kind===p).reduce((y,f)=>Math.abs(f.v-g)<Math.abs(y.v-g)?f:y),a.name=o.name,a.no=s.indexOf(o),a.hit=o.hit,c(0)}function c(h){let d=tt(h*60,0,o.n-1.001),u=Math.floor(d),p=d-u,g=(o.row+u)*t,y=g+t,f=(S,M)=>(i[g+S]*(1-p)+i[y+S]*p)/M,m=(S,M)=>S.set(f(M,Kc),f(M+1,Kc),f(M+2,Kc),f(M+3,Kc)).normalize();a.w=St(0,VM,h),a.side=f(0,Kr*100),a.up=f(1,Kr),a.ahead=f(2,Kr*100);let x=3;for(let S of n)m(a.turn[S],x),x+=4;a.board.side=f(x,Kr*100),a.board.up=f(x+1,Kr),a.board.ahead=f(x+2,Kr*100),m(a.board.turn,x+3),x+=7;for(let S=0;S<r;S++)a.shape[S]=f(x+S,GM);return a}return{begin:l,read:c,now:a}}var Im=gt+`
attribute float aLap; varying vec3 vW,vP,vN; varying float vLap;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main(){ vP=position; vN=normal; vLap=aLap;
#ifdef IZ
 vSv=aSv;
#endif
 vec3 p=warpP(position); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,Dm=gt+co+`
uniform sampler2D uRock,uPhoto; uniform vec4 uPC,uPQ; // photo cam pos+yaw ; hy f roll yLimit
uniform vec4 uPC2; uniform int uScene; varying vec3 vW,vP,vN; varying float vLap;
vec3 R(vec2 p){return texture(uRock,p).rgb;}
#ifdef IZ
varying float vSv;
// Iceland: no photograph on the land - the terrain model lit by the low sun, snow everywhere but on the steep and wind-scoured rock
void main(){ vec3 n=normalize(vN); vec3 P=vP; float real=length(vW-uCam), slope=1.-n.y; gSun=vSv; vec3 V=normalize(uCam-vW); gBack=mix(backlit(V),1.,smoothstep(.10,.30,slope));   // steep faces are lit or not as the model says; flat snow is rippled
  float big=fbm(P.xz*.0021), mid=fbm(P.xz*.0093+.2), fine=fbm(P.xz*.041+.6);
  float hx=abs(n.x)/(abs(n.x)+abs(n.z)+1e-3); vec2 a=vec2(P.z,-P.y*1.05), b=vec2(P.x,-P.y*1.05);
  vec3 r1=mix(R(b/82.),R(a/82.+.37),smoothstep(.35,.65,hx)), r2=mix(R(b/31.+.2),R(a/31.),smoothstep(.35,.65,hx));
  float bare=smoothstep(.055,.19,slope+.13*(mid-.5)-vLap*.02)*smoothstep(.34,.66,min(r1.r,mix(1.,r2.r,.6))*-.9+1.+.35*(big-.5));   // rock shows from about 20 degrees of slope, and on scoured ridges
  bare=max(bare,smoothstep(.56,.70,mid*.6+fine*.4)*smoothstep(.03,.10,slope)*.55);                 // stones and tussocks showing through
  float near=smoothstep(2600.,300.,real); vec3 nn=normalize(n+vec3(r2.g-.5,0.,r1.g-.5)*.9*near+vec3(mid-.5,0.,big-.5)*.25);   // wind-carved relief the model is too coarse for
  vec3 snow=domeLight(nn,.82+.18*r1.b)*(.94+.12*big), rock=mix(vec3(.105,.11,.125),vec3(.15,.125,.10),smoothstep(.35,.7,big))*(.55+.9*r2.r)*domeLight(n,.8);   // grey basalt, and the ochre of old lava and withered grass
  vec3 c=mix(snow,rock,bare*.92);
  float glint=pow(max(dot(reflect(-V,nn),uSun),0.),70.); c+=uSunC*gSun*glint*.16*(1.-bare);                   // snow glints towards the sun: a narrow path under it
  gl_FragColor=vec4(atmos(c,vW,real),1.); }
#else
void main(){ vec3 n=normalize(vN); vec3 P=vP; float real=length(P-vec3(0.)); float slope=1.-n.y;
  float big=fbm(P.xz*.0021), mid=fbm(P.xz*.0093+.2);
  float hx=abs(n.x)/(abs(n.x)+abs(n.z)+1e-3); vec2 a=vec2(P.z,-P.y*1.05), b=vec2(P.x,-P.y*1.05); 
  vec3 r1=mix(R(b/82.),R(a/82.+.37),smoothstep(.35,.65,hx)), r2=mix(R(b/31.+.2),R(a/31.),smoothstep(.35,.65,hx)); vec3 rt=R(P.xz/56.);
  float cliff=smoothstep(.13,.30,slope+.16*(mid-.5)+vLap*.012); 
  float rk=min(r1.r,mix(1.,r2.r,.6)); float t=1.;
  t=mix(t,rk,cliff*smoothstep(.26,.50,big*.45+mid*.55+cliff*.16));
  float tuft=smoothstep(.035,.13,slope)*(1.-cliff)*smoothstep(.34,.60,mid); t=min(t,mix(1.,mix(r1.g,r2.g,.5),tuft));
  t=min(t,mix(1.,mix(r1.g,r2.g,.35),smoothstep(.42,.66,mid+.2*(big-.5))*.9)); float low=smoothstep(120.,18.,P.y)*smoothstep(.36,.60,mid+.35*(big-.5)); t=min(t,mix(1.,rt.b,low*.95));
  float light=sat(dot(n,uSun)*.62+.38); float alt=smoothstep(uCl.w*.25,uCl.w,P.y); 
  vec3 snow=mix(uShade,uLit,sat(alt*.72+(light-.55)*1.25+(big-.5)*.35)); snow*=.93+.13*light;
  vec3 rock=mix(vec3(.27,.30,.34),vec3(.42,.43,.46),mid); vec3 c=mix(rock,snow,smoothstep(.36,.95,t));
  // the video frame itself, projected from the place it was filmed
  vec3 q=P-uPC.xyz; float cy=cos(uPC.w),sy=sin(uPC.w); float fw=-(q.z*cy)+q.x*sy, rt_=q.x*cy+q.z*sy; 
  if(fw>200.){ float X=rt_/fw*uPQ.y, Y=q.y/fw*uPQ.y; float px=1080.+X, py=uPQ.x-Y-uPQ.z*X; vec2 uv=vec2(px/2160.,py/2048.);
    float yv=smoothstep(uPQ.w,uPQ.w-.16,uv.y), rg=smoothstep(300.,620.,fw)*(uScene==0?smoothstep(2300.,1700.,fw):1.);
    vec2 cu=clamp(uv,vec2(.10,.04),vec2(.90,uPQ.w-.05)); float outX=max(max(-uv.x,uv.x-1.),0.); float ty=exp(-outX*(uScene==2?.55:1.6))*yv*rg;
    vec3 av=textureLod(uPhoto,vec2(mix(cu.x,.5,.5),cu.y),8.).rgb; float la=dot(av,vec3(.33)), lc=dot(mix(rock,snow,.86),vec3(.33)); c*=mix(1.,clamp(la/lc,.72,1.18),ty*.8);
    float e=(N2(P.xz*.0016+P.y*.003).r-.5)*.30; float w=smoothstep(.0,.20,uv.x+e*.6*step(uv.x,.5))*smoothstep(1.,.80,uv.x+e*.6*step(.5,uv.x))*yv*smoothstep(.0,.03,uv.y)*rg; if(uv.x<=0.||uv.x>=1.||uv.y<=0.) w=0.;
    c=mix(c,texture(uPhoto,clamp(uv,.002,.998)).rgb,w); }
  vec3 dir=normalize(vW-uCam); vec3 col=atmos(c,vW,real*.8);
  if(uAtm.w>0.){ float el=asin(dir.y); float hide=smoothstep(1500.,2700.,real)*smoothstep(.030,.075,el+(fbm(vec2(atan(dir.x,-dir.z)*2.,el*5.))-.5)*.04); col=mix(col,skyCol(dir),sat(hide)*uAtm.w); }
  gl_FragColor=vec4(OUT(col),1.); }
#endif
`,Nm=gt+"attribute vec2 aSD; uniform float uH; varying vec2 vSD; varying vec3 vW; varying float vE; void main(){ vSD=aSD; vec3 p=position; p.y+=uH; p=warpP(p); vW=p; vE=smoothstep(17.,9.,abs(aSD.y)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",Fm=gt+qr+`varying vec2 vSD; varying vec3 vW; varying float vE; uniform float uH; void main(){ float D=length(vW-uCam); float g=abs(dot(normalize(cross(dFdx(vW),dFdy(vW))),(vW-uCam)/D)); // seen edge-on a layer would show as a line
 float a=drift(vSD+vec2(uH*3.,uH*7.),uH)*uAtm.z*vE*exp(-uH*5.2)*.42*smoothstep(1.5,7.,D)*smoothstep(190.,90.,D)*smoothstep(.003,.030,g);
#ifdef LIT
 a*=.62;
#endif

#ifdef LIT
 float mu=dot((vW-uCam)/D,uSun), ph=.4816/pow(1.5184-1.44*mu,1.5); vec3 c=uSkyC*1.5+uSunC*uSunK*(.06+min(ph,5.)*.05); gl_FragColor=vec4(atmos(c,vW,D),a*1.25);
#else
 vec3 c=uNearSnow*1.12+.03; gl_FragColor=vec4(OUT(atmos(c,vW,D)),a);
#endif
 }`,ad="precision highp isampler2DArray;"+gt+`
in float aMat; in vec4 aSI,aSW; uniform isampler2DArray tD,tF; uniform sampler2DArray tS; uniform sampler2D tB; uniform int uK[12]; uniform vec2 uWk[12]; uniform vec2 uFl; uniform int uNG,uFF; uniform float uDS; uniform vec4 uCa[12],uCb[12];
out vec2 vUv; out vec3 vN,vW,vL; out vec2 vSG; flat out float vM;
vec3 octD(vec2 e){ vec3 v=vec3(e,1.-abs(e.x)-abs(e.y)); if(v.z<0.) v.xy=(1.-abs(v.yx))*vec2(v.x>=0.?1.:-1.,v.y>=0.?1.:-1.); return normalize(v); }
vec3 qr(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
void main(){ vUv=uv; vL=position; vM=aMat; int id=gl_VertexID; ivec2 c=ivec2(id&1023,id>>10); vec4 r0=vec4(0.),r1=vec4(0.),r2=vec4(0.),q=vec4(0.),qa=vec4(0.);
 for(int i=0;i<4;i++){ float w=aSW[i]; if(w<=0.) continue; int b=int(aSI[i]+.5); r0+=texelFetch(tB,ivec2(b,0),0)*w; r1+=texelFetch(tB,ivec2(b,1),0)*w; r2+=texelFetch(tB,ivec2(b,2),0)*w; vec4 k=texelFetch(tB,ivec2(b,3),0); if(i==0) qa=k; q+=k*w*(dot(k,qa)<0.?-1.:1.); } q=normalize(q);
 vec4 p=vec4(position,1.); vec3 P=vec3(dot(r0,p),dot(r1,p),dot(r2,p)); vec3 d=vec3(0.),n=vec3(0.); vec2 sg=vec2(0.); float open=0.;
 float up=vM==2.?0.:max(smoothstep(92.,120.,position.y),smoothstep(22.,32.,abs(position.x)));   // chest, sleeves and head run ahead of hips and legs
 for(int i=0;i<12;i++){ if(uWk[i]==vec2(0.)) break; float w=mix(uWk[i].x,uWk[i].y,up); vec2 s=texelFetch(tS,ivec3(c,uK[i]),0).rg*w; if(uK[i]<uFF) sg+=s; else open+=s.x; if(id<uNG){ ivec4 t=texelFetch(tD,ivec3(c,uK[i]),0); d+=vec3(t.xyz)*uDS*w; n+=octD(vec2(float((t.w&255)-128),float(((t.w>>8)&255)-128))/127.)*w; } }
 if(id<uNG){ d+=vec3(texelFetch(tF,ivec3(c,0),0).xyz)*(uFl.x/60.)+vec3(texelFetch(tF,ivec3(c,1),0).xyz)*(uFl.y/60.); n=normalize(n)+vec3(texelFetch(tF,ivec3(c,2),0).xyz)*(uFl.x/90.)+vec3(texelFetch(tF,ivec3(c,3),0).xyz)*(uFl.y/90.); } else {
  n=normal; if(aMat>4.5&&aMat<5.5&&position.y<55.) d-=n*3.4*(1.-smoothstep(.02,.14,sg.x+sg.y+open)); } // socks: whatever the trousers cover draws in, or it would show through between two poses
 P+=qr(q,d); n=qr(q,n);
 // tumbling, up and down change all the time: how open a point is comes with the shape and from where his limbs are now, what it sees there - sky, or the ground darkened by himself - follows from where it faces
 if(open>0.){ vec3 u=normalize(n),x=P*.01; float y=.5+.5*u.y;
  if(aMat<6.5) for(int i=0;i<11;i++){ vec3 a=uCa[i].xyz,b=uCb[i].xyz-a,e=a+b*clamp(dot(x-a,b)/dot(b,b),0.,1.)-x; float l=dot(e,e); open*=max(.02,1.-1.2*max(0.,dot(e,u))*inversesqrt(l)*min(1.,uCa[i].w*uCa[i].w/l)); }
  sg+=min(open*1.5,1.)*vec2(y,(1.-y)*mix(.22,1.,smoothstep(0.,70.,P.y))); }
 vSG=max(sg,0.); vN=mat3(modelMatrix)*n; vec4 w=modelMatrix*vec4(P,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,Um=gt+`in vec2 vUv; in vec3 vN,vW,vL; in vec2 vSG; flat in float vM; out vec4 oC; uniform sampler2D aA,aN,bA,bN; uniform vec3 uGc; uniform float uSnowy,uAir; uniform vec4 uTint;
void main(){
 // where two blended poses make cloth layers cross, the inner side and the covered parts step back a little, so no holes show
 float zv=1./gl_FragCoord.w, push=vM<2.5?(gl_FrontFacing?0.:.055)+(1.-smoothstep(.02,.20,vSG.x+vSG.y))*.022:0.; gl_FragDepth=gl_FragCoord.z+.12*(1./zv-1./(zv+push));
 vec3 n=normalize(vN); float bk=gl_FrontFacing?1.:-1.; n*=bk; bool A=vM<2.5; vec3 al=lin(A?texture(aA,vUv).rgb:texture(bA,vUv).rgb), nm=A?texture(aN,vUv).rgb:texture(bN,vUv).rgb; float ro=nm.b; al*=vM<1.5?vec3(1.0,.70,.70):(vM<2.5?vec3(1.32,1.34,1.38):(vM>3.5&&vM<4.5?vec3(1.35):(vM>5.5&&vM<6.5?vec3(1.15):vec3(1.)))); if(uTint.a>0.&&vM<1.5) al=mix(al,uTint.rgb*al.r,uTint.a); vec2 m=(nm.rg*2.-1.)*(A?1.15:1.); vec3 ng=n;
 vec3 dp1=dFdx(vW),dp2=dFdy(vW); vec2 du1=dFdx(vUv),du2=dFdy(vUv); vec3 p2=cross(dp2,n),p1=cross(n,dp1); vec3 T=p2*du1.x+p1*du2.x,B=p2*du1.y+p1*du2.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20)); n=normalize(T*iv*m.x-B*iv*m.y+n*sqrt(max(.05,1.-dot(m,m))));
 vec3 V=normalize(uCam-vW); if(dot(n,V)<.02) n=normalize(n+V*(.02-dot(n,V)));
 float S=vSG.x,G=vSG.y; { float t=S+G, k=vM>5.5?min(1.6,1.25+.0*t):pow(t,.55)*1.02; S*=k; G*=k; if(vM>5.5){ S=S*1.2+.04; G=G*1.25+.07; } if(vM>8.5) G+=.05; } if(bk<0.){ bool leg=vM>1.5&&vM<2.5; S*=leg?.45:.30; G*=leg?.80:.45; } float occ=sat(1.-S-G);
 // light: overcast dome + snow bounce, both already traced per vertex for this pose; the normal map only redistributes it
 vec3 sky=lin(mix(uSkyLow,uSkyTop,.45)), gr=uGc;
#ifdef LIT
 sky=uSkyC*1.55;
#endif
 float up=n.y-ng.y; float s=S*max(.0,1.+up*1.05), g=G*max(.0,1.-up*.95); float key=pow(sat(dot(n,normalize(uSun+vec3(-.55,-.15,.25)))*.66+.34),2.);
#ifdef LIT
 // the sun stands low ahead: it catches only what leans towards it - the rims of the figure - and shines through the edge of the cloth
 float nl=max(dot(n,uSun),0.), rim=pow(1.-sat(dot(ng,V)),3.)*sat(dot(-V,uSun)*.5+.6); vec3 sunL=uSunC*uSunK*(nl*.52+rim*.20)*smoothstep(.0,.32,S+.12);
 vec3 L=sky*s*.92+gr*g*.72+sunL;
#else
 vec3 L=sky*s*.92+gr*g*.66+lin(uLit)*key*.74*smoothstep(.02,.50,S);
#endif
 vec3 bounce=mix(sky,gr,.5)*occ*.55; vec3 c=al*(L+bounce*(al*1.6+.05));
 // reflections: glossy shell fabric, wheels, trucks; soft fuzz on wool and denim
 float metal=(vM>7.5&&vM<8.5)?1.:0.; float nv=mix(sat(dot(ng,V)),sat(dot(n,V)),vM<2.5?.15:.6); vec3 r=reflect(-V,n); float rs=mix(.18,.75,ro); vec3 env=mix(gr*.62,sky*.95,smoothstep(-rs,rs,r.y+.05)); 
#ifdef LIT
 env+=uSunC*uSunK*pow(sat(dot(r,uSun)),mix(40.,5.,ro))*.5;
#else
 env+=lin(uLit)*pow(sat(dot(r,uSun)),mix(26.,3.,ro))*.35;
#endif
 float F=.035+.7*pow(1.-nv,5.)*(1.-ro*.85)*.8; float so=sat((S+G)*1.35-.12); so*=so*(1.-.75*smoothstep(.18,.55,length(m))); c+=env*so*mix(vec3(F*(1.25-ro*.75)*(vM<1.5?1.55:1.)),al*1.35,metal); c*=1.-metal*.45;
 float fz=(vM<2.5&&vM>1.5)?.10:((vM>3.5&&vM<5.5)?.12:.03); c+=mix(gr,sky,.5)*(al*.6+.02)*pow(1.-nv,2.5)*fz*4.*(S+G);
 // a few flakes that settled on hood, shoulders and cap
 float up2=smoothstep(.70,.98,ng.y)*smoothstep(.34,.52,S); vec3 q=vL*.55; float f1=N2(q.xz*.021+q.y*.013).b, f2=N2(q.xz*.36+q.yx*.29).g, f3=N2(q.zx*.93+q.yz*.61).r; float sn=smoothstep(.60,.86,f1*.34+f2*.36+f3*.36+uSnowy*.08)*up2*uSnowy*step(vM,4.5)*step(.5,abs(vM-3.)); c=mix(c,(sky*S*1.2+gr*G)*.80,sn*.55);
 if(uAir>0.) c=FIN(c,vW,length(vW-uCam));   // anybody but the one the camera follows stands in the haze like the land around him
 oC=vec4(max(c,0.),1.); }`,Om=gt+"uniform float uHalf; out vec2 vP; void main(){ vP=position.xz*uHalf; vec4 w=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }",km=`precision highp float; precision highp sampler2DArray; in vec2 vP; out vec4 oC; uniform sampler2DArray tG; uniform int uK[12],uFF; uniform vec2 uWk[12]; uniform vec4 uCa[12],uCb[12]; uniform float uHalf,uGR,uA;
float free(vec3 p){ float o=1.; for(int i=0;i<12;i++){ vec3 a=uCa[i].xyz,b=uCb[i].xyz-a; float r=uCa[i].w,h=clamp(dot(p-a,b)/dot(b,b),0.,1.); vec3 d=a+b*h-p; float l=length(d),k=clamp(1.-max(0.,d.y)*r*r/(l*l*l),0.,1.); o*=k*sqrt(k); } return o; }
void main(){ float g=0.,f=0.; vec2 u=vP/(2.*uGR)+.5; for(int i=0;i<12;i++){ if(uWk[i]==vec2(0.)) break; float w=(uWk[i].x+uWk[i].y)*.5; if(uK[i]<uFF) g+=texture(tG,vec3(u,float(uK[i]))).r*w; else f+=w; }
 if(f>0.) g+=f*free(vec3(vP.x,0.,vP.y)); float e=max(abs(vP.x),abs(vP.y))/uHalf, a=(1.-pow(clamp(g,0.,1.),.85))*smoothstep(1.,.72,e)*uA; oC=vec4(vec3(.0001,.0002,.0003)*a,a); }`,mo=gt+"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",go=gt+`varying vec3 vW; void main(){ float D=length(vW-uCam); float a=.45*exp(-D*uAtm.y*.09)*smoothstep(420.,120.,D); 
#ifdef LIT
#ifdef H3
 a*=.62*smoothstep(330.,60.,D);
#endif
 gl_FragColor=vec4(.10,.11,.13,min(1.,a*1.3));
#else
 gl_FragColor=vec4(OUT(vec3(.50,.56,.63)),a);
#endif
 }`,Bm=gt+"varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uTime*5.+uv.x*9.)*.07*(1.-abs(uv.x*2.-1.)); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",zm=gt+`varying vec2 vUv; varying vec3 vW; uniform sampler2D uFl; void main(){ vec3 c=texture(uFl,vUv).rgb*(.86+.10*sin(uTime*5.+vUv.x*9.+.8)); 
#ifdef LIT
 gl_FragColor=vec4(atmos(lin(c)*(uSkyC*2.6+uSunC*uSunK*.30),vW,length(vW-uCam)),0.);   // the low sun shines through the cloth
#else
 gl_FragColor=vec4(OUT(atmos(c*mix(vec3(1.),uCloud*1.1,.4),vW,length(vW-uCam))),1.);
#endif
 }`;var Oi=(i=0,e=0,t=0)=>new H(i,e,t),ki=Math.PI/180,Jc=12,qM={int8:Int8Array,uint8:Uint8Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array};async function XM(i){let e=new Uint8Array(await new Response(new Blob([await As("sk.gz")]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t={},n=0;for(let[s,[r,a]]of Object.entries(i)){let o=qM[r],l=o.BYTES_PER_ELEMENT,c=a[0],h=a.slice(1).reduce((u,p)=>u*p,1),d=new o(c*h);for(let u=0;u<h;u++,n+=c*l){let p=n+c,g=p+c,y=g+c,f=0;if(l===1)for(let m=0,x=u;m<c;m++,x+=h)d[x]=f=f+e[n+m]|0;else if(l===2)for(let m=0,x=u;m<c;m++,x+=h)d[x]=f=f+(e[n+m]|e[p+m]<<8)|0;else for(let m=0,x=u;m<c;m++,x+=h)d[x]=f=f+(e[n+m]|e[p+m]<<8|e[g+m]<<16|e[y+m]<<24)|0}t[s]=d}return t}function od(i,e,{order:t,from:n}){let s=t.length;for(let r of t){let[a,o=a]=n[r];if(a!==void 0)for(let l=0;l<i.length;l+=s*e)for(let c=0;c<e;c++)i[l+r*e+c]+=i[l+a*e+c]+i[l+o*e+c]>>1}}function YM(i,e){let t=new Float32Array(e*3);for(let n=0;n<e;n++){let s=i[n*2]/127,r=i[n*2+1]/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let l=(1-Math.abs(r))*(s>=0?1:-1),c=(1-Math.abs(s))*(r>=0?1:-1);s=l,r=c}let o=Math.hypot(s,r,a);t.set([s/o,r/o,a/o],n*3)}return t}function jc(i,e,t,n,s){let r=new Gs(i,e,t,n);return Object.assign(r,{minFilter:Tt,magFilter:Tt,generateMipmaps:!1,unpackAlignment:1},s),r.needsUpdate=!0,r.onUpdate=()=>r.image.data=null,r}async function Hm(i,e){let t=await tr("sk.json"),n=await XM(t.parts),s=t.n,r=t.ng,a=t.keys.length,o=a-t.falls.shapes;od(n.d,3,t),od(n.dn,2,t),od(n.sg,2,t);let l=new _t,c=(F,U,G,B)=>l.setAttribute(F,new Rt(U,G,B));c("position",Float32Array.from(n.pos,F=>F/150),3),c("normal",YM(n.nor,s),3),c("uv",n.uv,2,!0),c("aMat",Float32Array.from(n.mat),1),c("aSI",Float32Array.from(n.si),4),c("aSW",n.sw,4,!0),l.setIndex(new Rt(n.idx,1));let h=1024,d=Math.ceil(r/h),u=Math.ceil(s/h),p=new Int16Array(h*d*a*4),g=new Uint8Array(h*u*a*2),y=new Int8Array(h*d*4*4);for(let F=0;F<a;F++){for(let U=0,G=F*h*d*4;U<r;U++,G+=4){let B=U*a+F;p[G]=n.d[B*3],p[G+1]=n.d[B*3+1],p[G+2]=n.d[B*3+2],p[G+3]=n.dn[B*2]*2+128|n.dn[B*2+1]*2+128<<8}for(let U=0,G=F*h*u*2;U<s;U++,G+=2){let B=U*a+F;g[G]=n.sg[B*2]*5.1,g[G+1]=n.sg[B*2+1]*5.1}}for(let F=0;F<4;F++)for(let U=0;U<r;U++)for(let G=0;G<3;G++)y[(F*h*d+U)*4+G]=n.fl[U*12+F*3+G];let f=jc(p,h,d,a,{format:js,type:$a,internalFormat:"RGBA16I"}),m=jc(g,h,u,a,{format:Vn,type:bn}),x=jc(y,h,d,4,{format:js,type:Ya,internalFormat:"RGBA8I"}),S=jc(n.ga,t.gn,t.gn,o,{format:ns,type:bn,minFilter:Ot,magFilter:Ot}),[M,T,w,v]=await Promise.all(["A_alb.jpg","A_nor.jpg","B_alb.jpg","B_nor.jpg"].map(F=>i(F))),_=F=>({value:F}),E=t.bones,R=_(o),P=[["Pelvis","Spine2",.17],["Spine2","Neck",.18],["Head","Head",.11],["L_UpperArm","L_Forearm",.075],["R_UpperArm","R_Forearm",.075],["L_Forearm","L_Hand",.065],["R_Forearm","R_Hand",.065],["L_Thigh","L_Calf",.1],["R_Thigh","R_Calf",.1],["L_Calf","L_Foot",.08],["R_Calf","R_Foot",.08]],L=yi.map(F=>t.keys.indexOf(F)),b=["tuck","tuckL","tuckR"].map(F=>yi.indexOf(F)),D=t.keys.flatMap((F,U)=>F.includes("+")?[[...F.split("+").map(G=>yi.indexOf(G)),U]]:[]);function N(F={}){let U=new Float32Array(E*4*4),G=new On(U,E,4,Tn,rn),B=_(new Int32Array(Jc)),J=_(new Float32Array(Jc*2)),O=_(new Te),X=_(1),j=new lt({glslVersion:ai,vertexShader:ad,fragmentShader:Um,side:Kt,uniforms:{...e,tD:_(f),tS:_(m),tF:_(x),tB:_(G),uK:B,uWk:J,uFl:O,uFF:R,uNG:_(r),uDS:_(t.ds),aA:_(M),aN:_(T),bA:_(w),bN:_(v),uGc:_(Oi(.3,.33,.38)),uSnowy:_(.5),uTint:_(new Je(...F.tint||[0,0,0,0])),uAir:_(F.away?1:0)}}),W=new lt({glslVersion:ai,vertexShader:ad,fragmentShader:"precision highp float; out vec4 oC; void main() { oC = vec4(1.); }",side:Kt,uniforms:j.uniforms}),ae=new pt(l,j),q=new pn;ae.frustumCulled=!1,ae.matrixAutoUpdate=q.matrixAutoUpdate=!1,q.add(ae);let ne=new pt(new es(2,2).rotateX(-Math.PI/2),new lt({glslVersion:ai,vertexShader:Om,fragmentShader:km,uniforms:{...e,tG:_(S),uK:B,uWk:J,uA:X},transparent:!0,depthWrite:!1,depthTest:!1,blending:kr,blendSrc:Br,blendDst:Ks})),ce=_(Array.from({length:P.length+1},()=>new Je)),ue=_(Array.from({length:P.length+1},()=>new Je)),Me=_(t.gr/100);Object.assign(j.uniforms,{uCa:ce,uCb:ue}),Object.assign(ne.material.uniforms,{uCa:ce,uCb:ue,uHalf:Me,uFF:R,uGR:_(t.gr/100)}),ne.matrixAutoUpdate=!1,ne.renderOrder=4.5,ne.frustumCulled=!1;let fe=Cm(t.names.map((re,xe)=>({n:re,p:t.parent[xe],w:[1,0,0,0,0,1,0,0,0,0,1,0,...t.rest[xe],1]}))),K=Lm(n.fm,t.falls),ie=Object.fromEntries(t.falls.parts.map(re=>[re,new ct])),V=Oi(),$=new Float32Array(yi.length),Z=[new Float32Array(yi.length),new Float32Array(yi.length)],oe=[new Float32Array(a),new Float32Array(a)],te=!0,Se=0,we={hip:Oi(),P:new ct,C:new ct,H:new ct,hL:Oi(),hR:Oi(),deck:0},ze=new un(0,0,0,"YXZ"),Ue=new Ze,Ee=new Ze,z=new Ze,vt=new Ze,Ve=new Ze,nt=[new Ze,new Ze],ye=new ct,rt=Oi(),We=Oi(1,1,1),Ge=Oi(),I=[["Pelvis",.36],["Spine2",.38],["Head",.38],["L_Hand",.26],["R_Hand",.26],["L_Forearm",.2],["R_Forearm",.2],["L_Calf",.22],["R_Calf",.22],["L_Foot",.28],["R_Foot",.28]].map(([re,xe])=>[fe.id[re],xe]),A=Array.from({length:I.length+4},()=>new Je),Q=t.wheels.map(()=>Oi()),pe=(re,xe,Oe,k)=>Math.sin(re*xe+k)*.6+Math.sin(re*Oe+k*1.7)*.4;function ve(re,xe,Oe){let k=xe.elements;for(let he=0;he<3;he++)U.set([k[he],k[4+he],k[8+he],k[12+he]],(he*E+re)*4);U.set([Oe.x,Oe.y,Oe.z,Oe.w],(3*E+re)*4)}let Pe=12,Ie=10;function de(re,xe,Oe){let k=Math.min(.05,Math.max(0,xe.t-Se)),he=te||xe.snap,me=xe.t,be=xe.m,Ce=Math.min(1,xe.speed/17),Re=xe.fall,qe=1-(Re?Re.w:0);Se=xe.t;for(let ke=0;ke<2;ke++){let at=Z[ke];if(Pm({...xe,lean:ke?be.up:be.low,tuck:be.tuck,deep:be.deep,drift:be.drift,busy:be.busy},$),xe.force){$.fill(0);for(let[bt,Yn]of Object.entries(xe.force))$[yi.indexOf(bt)]=Yn}let Ht=0;for(let bt=0;bt<$.length;bt++)at[bt]=he?$[bt]:at[bt]+($[bt]-at[bt])*Math.min(1,k*30),at[bt]<.002&&(at[bt]=0),Ht+=at[bt];for(let bt=0;bt<at.length;bt++)at[bt]/=Ht}te=!1;let _e=xe.vib*(Math.sin(me*58)*.22+Math.sin(me*31+1)*.3+Math.sin(me*11.3)*.5),ut=(be.up-be.low)*qe;we.hip.set(pe(me,1.7,3.9,0)*1.1*Ce,(pe(me,1.35,2.9,2)+_e+be.rise)*qe,pe(me,1.1,2.3,4)*1.2*Ce),we.P.setFromEuler(ze.set(pe(me,1.5,3.3,1)*1.2*ki,0,pe(me,1.9,4.1,3)*1.4*Ce*ki)),we.C.setFromEuler(ze.set((pe(me,1.4,3.1,5)*1.5+_e*.5)*ki,(pe(me,.9,2.1,1)*2.2-ut*16)*ki,pe(me,1.6,3.7,6)*1.8*Ce*ki)),we.H.setFromEuler(ze.set(pe(me,.8,1.9,2)*1.6*ki,(pe(me,.5,1.3,8)*3-be.look*20)*ki*qe,0)),we.deck=be.deck*Pe*qe;let $e=1-.8*b.reduce((ke,at)=>ke+Z[1][at],0),De=be.arm*qe;we.hL.set(pe(me,2.1,4.7,1)*2.4+De,pe(me,1.8,5.1,2)*3*(.4+Ce)+_e+Math.abs(De)*.35,pe(me,1.3,3.8,3)*2.2).multiplyScalar($e),we.hR.set(pe(me,1.9,4.3,7)*2.4+De,pe(me,2.2,4.9,5)*3*(.4+Ce)+_e+Math.abs(De)*.35,pe(me,1.5,3.4,9)*2.2).multiplyScalar($e);let ht=qe>0?fe.solve(Z[0],we,Z[1]):fe.out;if(Re){if(V.set(0,Re.up,0),qe>0){V.lerp(fe.X[fe.id.Pelvis],qe);for(let ke in ie)ie[ke].copy(fe.Q[fe.id[ke]]).slerp(Re.turn[ke],Re.w)}fe.play(V,qe>0?ie:Re.turn,.25)}for(let ke=0;ke<fe.N;ke++)Ue.makeTranslation(-fe.rest[ke].x,-fe.rest[ke].y,-fe.rest[ke].z),Ee.compose(fe.X[ke],fe.Q[ke],We).multiply(Ue),ve(ke,Ee,fe.Q[ke]);let jt=Ve.copy(re).invert().multiply(Oe).multiply(Ue.makeRotationY(-ht.by*qe*ki));Ue.makeTranslation(0,6.5,0).multiply(Ee.makeRotationZ(-(ht.br*qe+we.deck)*ki)).multiply(z.makeTranslation(0,-6.5,0)),vt.multiplyMatrices(jt,Ue),vt.decompose(rt,ye,Ge),ve(fe.N,vt,ye);for(let ke=0;ke<2;ke++){let at=ke?37:-37;Ue.makeTranslation(0,0,at).multiply(Ee.makeRotationY((ke?1:-1)*we.deck*Ie*ki/Pe)).multiply(z.makeTranslation(0,0,-at)),nt[ke].multiplyMatrices(jt,Ue),nt[ke].decompose(rt,ye,Ge),ve(fe.N+5+ke,nt[ke],ye)}t.wheels.forEach((ke,at)=>{Ue.makeTranslation(ke[0],ke[1],ke[2]).multiply(Ee.makeRotationX(xe.roll)).multiply(z.makeTranslation(-ke[0],-ke[1],-ke[2])),Ee.multiplyMatrices(nt[ke[2]>0?1:0],Ue),Ee.decompose(rt,ye,Ge),ve(fe.N+1+at,Ee,ye)}),G.needsUpdate=!0;for(let ke=0;ke<2;ke++){let at=Z[ke],Ht=oe[ke];Ht.fill(0);for(let bt=0;bt<at.length;bt++)Ht[L[bt]]+=at[bt];for(let[bt,Yn,bi]of D){let Ds=4*at[bt]*at[Yn];Ds&&(Ht[bi]+=Ds,Ht[L[bt]]-=Ds/2,Ht[L[Yn]]-=Ds/2)}if(Re){for(let bt=0;bt<o;bt++)Ht[bt]*=qe;Re.shape.forEach((bt,Yn)=>Ht[o+Yn]=bt*Re.w)}}let Nn=ke=>Math.abs(oe[0][ke])+Math.abs(oe[1][ke]),aa=Array.from(oe[0],(ke,at)=>at).filter(ke=>Nn(ke)>.006).sort((ke,at)=>Nn(at)-Nn(ke)).slice(0,Jc),oa=[0,1].map(ke=>aa.reduce((at,Ht)=>at+oe[ke][Ht],0));for(let ke=0;ke<Jc;ke++){let at=aa[ke];B.value[ke]=at??0;for(let Ht=0;Ht<2;Ht++)J.value[ke*2+Ht]=at===void 0?0:oe[Ht][at]/oa[Ht]}let Co=(.1+.62*Ce*Ce)*qe+(xe.gust||0)*.3,la=.45*pe(me,6.1,9.7,2);if(O.value.set(Co*(pe(me,23,37,0)*.6+la),Co*(pe(me,27,33,3)*.6-la)),q.matrix.copy(re),q.matrixWorldNeedsUpdate=!0,I.forEach(([ke,at],Ht)=>{rt.copy(fe.X[ke]).applyMatrix4(re),A[Ht].set(rt.x,rt.y,rt.z,at)}),Me.value=Re?2.4:t.gr/100,Re){P.forEach(([ke,at,Ht],bt)=>{let Yn=fe.X[fe.id[ke]],bi=fe.X[fe.id[at]];ce.value[bt].set(Yn.x/100,Yn.y/100,Yn.z/100,Ht),ue.value[bt].set(bi.x/100,bi.y/100+.001,bi.z/100,Ht)});for(let[ke,at]of[[ce,44],[ue,-44]])rt.set(0,10.8,at).applyMatrix4(Ve).multiplyScalar(.01),ke.value[P.length].set(rt.x,rt.y,rt.z,.1)}Ue.copy(re).multiply(Ve),t.wheels.forEach((ke,at)=>Q[at].set(ke[0],0,ke[2]).applyMatrix4(Ue));for(let ke=0;ke<4;ke++)rt.set(ke&1?14:-14,8,ke&2?52:-52).applyMatrix4(Ue),A[I.length+ke].set(rt.x,rt.y,rt.z,.16)}return{group:q,mesh:ae,shadow:ne,update:de,falls:K,parts:[{balls:A.slice(0,I.length),from:0,count:t.ni},{balls:A.slice(I.length),from:t.ni,count:t.nt*3-t.ni}],half:()=>Me.value,touching:()=>ce.value.slice(0,P.length).flatMap((re,xe)=>[re,ue.value[xe]].filter(Oe=>Oe.y-Oe.w<.09).map(Oe=>Oi(Oe.x*100,0,Oe.z*100).applyMatrix4(q.matrix))),wheels:Q,depthMat:W,weights:()=>Object.fromEntries(yi.map((re,xe)=>[re,+Z[0][xe].toFixed(2),+Z[1][xe].toFixed(2)]).filter(re=>re[1]||re[2]).map(re=>[re[0],[re[1],re[2]]])),meta:t,another:N,dark:X}}return N()}var $M=.61,Bi=()=>({x:0,v:0});function os(i,e,t,n,s){return i.v+=((e-i.x)*t*t-2*n*t*i.v)*s,i.x+=i.v*s,i.x}function Vm(){let i=Bi(),e=Bi(),t=Bi(),n=Bi(),s=Bi(),r=Bi(),a=Bi(),o=Bi(),l=Bi(),c=Bi(),h=[i,e,t,n,s,r,a,o,l,c],d=0,u=0,p=0,g={look:0,up:0,low:0,deck:0,rise:0,arm:0,tuck:0,deep:0,drift:0,busy:0};function y(f,m,x,S){if(!(S>0))return g;let M=f.fall>0,T=tt((f.psi-d)/Math.max(S,1e-4)+x*f.v,-2,2);d=f.psi,u+=(Math.atan(f.v*T/9.81)/$M-u)*Math.min(1,S*15),p=Math.abs(f.steer)>.7?p+S:0;let w=Math.max(1,Math.ceil(S*120)),v=S/w,_=Math.abs(f.slip),E=M?0:tt(f.steer*.6*tt(f.v/9,.2,1)+u*.58+tt(f.slip*1.7,-.75,.75),-1.25,1.25)*(1-.6*f.brake),R=M?0:Math.max(St(.5,1,p)*St(9,13,f.v),St(.1,.26,_)*St(4,8,f.v))*(1-f.brake),P=M?0:St(.08,.26,_)*St(.3,.7,f.snow)*St(4,8,f.v)*(1-f.brake),L=Math.max(St(.45,.9,Math.abs(E)),R);for(let b=0;b<w;b++){let D=Math.abs(E)<Math.abs(t.x)&&E*t.x>=0?.74:1,N=t.v;os(i,tt(m*.75+E*.45,-1,1),15,1,v),os(e,tt(E+m*.1,-1.25,1.25),13.5*D,.82,v),os(t,E,10.5*D,.8,v),os(n,tt(t.x*.6+u*.55,-1,1),15,.9,v),os(s,5.5*tt(Math.abs(t.v)/4.5,0,1)*(1-Math.min(1,Math.abs(t.x)))**2-4.5*Math.min(1,Math.abs(u)),13,.8,v),r.v+=(tt((t.v-N)/v,-60,60)*-9-r.x*70-r.v*8)*v,r.x+=r.v*v,os(a,L,L>a.x?9:3.6,1,v),os(o,R,R>o.x?8:5,1,v),os(l,P*Math.sign(f.slip||1),8,1,v);let F=St(.25,.7,Math.abs(t.x));os(c,F,F>c.x?9:2.2,1,v)}return g.look=i.x,g.up=e.x,g.low=t.x,g.deck=tt(n.x,-1.05,1.05)*(1-f.push),g.rise=s.x,g.arm=tt(r.x,-16,16),g.tuck=f.tuck*(1-tt(a.x,0,1)),g.deep=tt(o.x,0,1),g.drift=tt(l.x,-1,1),g.busy=tt(c.x,0,1),g}return{m:g,step:y,reset(f){for(let m of h)m.x=m.v=0;d=f.psi,u=p=0}}}var ZM=(i,e,t,n)=>i<e?e-n*(1-Math.exp((i-e)/n)):i>t?t+n*(1-Math.exp((t-i)/n)):i;function Qc(){let i={back:4.9,d:.4,yaw:0,roll:0,fov:36,low:0},e=Vm(),t=new Ze,n=new Ze,s=new H,r=new H,a=new H,o=new H,l=new H(.01,.01,.01),c=new ct,h=new ct,d=new un(0,0,0,"YXZ"),u={d:0,ahead:0,tilt:0,struck:!1,d0:0,s0:0,yaw:0,off:0},p={},g=null,y=null,f=null,m=!1;function x(_,E,R,P,L,b){return E.at(R,P,0,a),E.at(R+.5,P,0,r),_.setFromEuler(d.set(Math.asin(tt(r.sub(a).normalize().y,-1,1)),-L,b))}function S(_){return!f||_.fall>0?!1:(f=null,u.ahead=u.tilt=0,i.back=4.85,i.d=_.d*.72+.06,i.yaw=i.roll=i.low=0,e.reset(_),m=!0,!0)}function M(_,E,R,P,L,b){let D=(X,j,W)=>X+(j-X)*Math.min(1,P*W),N=!!f,F=N?u.d:E.d,U=E.mode==="end";i.d=D(i.d,N?F*.9:F*.72+.06,N?5:3.6),i.back=D(i.back,4.75+.55*tt(E.v/18,0,1)-.25*E.tuck+(N?-.25-u.ahead*.92:0)+(U?2:0),U?1:N?3.2:1.8),i.yaw=D(i.yaw,E.psi*.55,3),i.roll=D(i.roll,-E.phi*.16*(N?.7:1)-e.m.low*.03,3),i.fov=D(i.fov,37+tt(E.v-8,0,14)*.5,2),i.low=D(i.low,N?1:0,2.4),E.shake=Math.max(0,E.shake-P*.5);let G=E.t,B=.0016*(E.v/17)+E.shake*.035,J=b?.h??1.56-.44*i.low,O=E.s-i.back;if(R.at(O,i.d,0,a),a.y=Math.max(a.y,R.at(O,0,0,r).y)+J,R.at(O+30,i.d*.55+F*.2,0,r),r.y+=J-1.08,_.position.copy(a),_.up.set(0,1,0),_.lookAt(r),_.rotateY(-i.yaw*.5+(Math.sin(G*7.3)+Math.sin(G*12.7+1))*B),_.rotateX((Math.sin(G*8.9+2)+Math.sin(G*15.1))*B-.06*i.low),_.rotateZ(i.roll),_.aspect=L,_.fov=b?.fov??(L<1.2?i.fov*1.25:i.fov),b?.free){let X=b.free;R.at(E.s+(N?u.ahead:0),F,0,a),_.position.set(a.x+X[0],a.y+X[1],a.z+X[2]),_.lookAt(a.x+X[3],a.y+X[4],a.z+X[5]),X[6]&&_.rotateZ(X[6])}_.updateProjectionMatrix(),_.updateMatrixWorld(!0)}function T(_,E,R,P,L){e.step(_,R,E.kappa(_.s),P),_.fall>0&&g&&(f||(f=g.begin(_),Object.assign(u,{struck:!1,d0:_.d,s0:_.s,yaw:_.phi,off:Math.sin(_.psi)})),g.read(_.fall*_i));let b=f?f.w:0,[D,N]=f?y(_.s):[0,0],F=u.d0+u.off*(_.s-u.s0),U=B=>ZM(B,Math.min(u.d0,D-.5),Math.max(u.d0,N+.5),.9);if(f){u.ahead=b*f.ahead,u.d=U(F+b*f.side);let B=_.s+u.ahead,[J,O]=[-.5,.5].map(X=>E.at(B,u.d+X,0,r).y);u.tilt+=(b*Math.atan(O-J)-u.tilt)*Math.min(1,P*9),E.at(B,u.d,0,s),x(c,E,B,u.d,E.path(B).th+u.yaw,u.tilt)}else E.at(_.s,_.d,0,s),x(c,E,_.s,_.d,E.path(_.s).th+_.phi,0);if(t.compose(s,c,l),n.copy(t),f){let B=f.board,J=_.s+B.ahead,O=U(F+B.side);x(h,E,J,O,E.path(J).th+u.yaw,0).multiply(B.turn),E.at(J,O,B.up/100,o).add(r.set(0,-.108,0).applyQuaternion(h)),E.at(_.s,F,0,a),n.compose(a.lerp(o,b),c.clone().slerp(h,b),l)}let G=m||L?.snap;return m=!1,Object.assign(p,{push:_.push,ph:_.ph,brake:_.brake,m:e.m,t:_.t,fall:f,vib:_.vib,roll:-_.roll,speed:_.v,stand:_.stand,gust:_.gust,snap:G,force:L?.force})}function w(_){return!f||u.struck||_.fall*_i<f.hit?!1:u.struck=!0}function v(_,E){a.copy(s).y+=.012,_.compose(a,c,r.set(E,1,E))}return{view:i,motion:e,root:t,board:n,at:s,body:u,camera:M,place:T,under:v,back:S,struck:w,get falling(){return f},use(_,E){g=_,y=E}}}var eu=.55,Gm={near:.68,far:.92,shadow:.5,fade:[.45,2.1],least:0,back:[-.9,.5]},KM={near:1,far:1,shadow:.9,fade:[.15,.85],least:.3,back:[-2.6,-1.4]};function Wm(i,e){let t=i.another({away:!0}),n=Qc(),s=new Ln,r=t.mesh.material.uniforms,a={s:Bn,d:eu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,snow:0,fall:0,which:-1,t:0,ph:.7,vib:0,roll:0,stand:1,gust:0},o={R:a,scene:s,who:t,shadow:t.shadow,balls:t.parts.flatMap(d=>d.balls),head:t.parts[0].balls[2],ahead:0,alpha:0,player:null,name:""},l=0,c=!0,h=Gm;return n.use(t.falls,e.edges),s.add(t.group),t.shadow.visible=!1,o.be=(d,u="",p=Ae.ghost,g=!1)=>{o.player=d,o.name=u,h=g?KM:Gm,r.uTint.value.set(...p),o.reset()},o.reset=()=>{a.fall=0,Object.assign(a,{s:Bn,d:eu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,which:-1,ph:.7,stand:1}),n.back(a),n.motion.reset(a),l=0,c=!0},o.step=(d,u,p,g,y)=>{if(o.alpha=0,t.shadow.visible=!1,!o.player)return;let f=a.fall>0;o.player.read(d,a),f&&!(a.fall>0)&&(n.back(a),n.motion.reset(a),l=0,c=!0);let[m,x]=e.edges(a.s),S=a.s>p.s0+1&&a.s<p.s0+(p.n-3)*p.step,M=a.s-u.s,T=a.d-u.d;a.snow+=((a.d<m||a.d>x?1:e.snowAt(a.s,a.d))-a.snow)*Math.min(1,g*14),a.t=u.t+3.7,a.ph=a.push>.05?a.ph+g*1.28:.7,a.vib=tt(a.v/18,0,1)*kt(1,.35,a.snow),a.roll+=a.v*g/.037,a.gust=u.gust,a.stand+=((a.v<.5&&a.push<.2&&!(a.fall>0)?1:0)-a.stand)*Math.min(1,g*5);let w=kt(h.least,1,St(...h.fade,Math.hypot(M*.7,T)))*St(...h.back,M),v=1-St(o.player.total+.4,o.player.total+1.8,d),_=1-St(.86,.99,a.fall);l+=((S?1:0)-l)*Math.min(1,g*4);let E=l*w*v*_*(1-St(210,260,M));o.ahead=M,!(!S||M<h.back[0])&&(t.update(n.root,n.place(a,p,a.steer,g,c?{snap:!0}:null),n.board),c=!1,n.under(t.shadow.matrix,t.half()),t.shadow.matrixWorldNeedsUpdate=!0,y(r,a,p),r.uSnowy.value=Ae.snowy(a.s,St),o.alpha=E*kt(h.near,h.far,St(12,60,M)),t.dark.value=E*h.shadow*(1-St(30,55,M)),t.shadow.visible=t.dark.value>.01)},o}var or=10,lr=[["s",100],["d",100],["phi",250],["psi",250],["steer",50],["push",15],["tuck",15],["brake",15]],qn=lr.length,qm=1;function Xm(){let i=[],e=[],t=null,n=0,s=r=>lr.map(([a])=>r[a]);return{start(r){i.length=e.length=0,n=0,t=s(r),t.forEach((a,o)=>i.push(Math.round(a*lr[o][1])))},note(r,a){let o=s(r);for(let l=i.length/qn;l/or<=a;l++){let c=a>n?(l/or-n)/(a-n):1;o.forEach((h,d)=>i.push(Math.round(kt(t[d],h,c)*lr[d][1])))}t=o,n=a},fell(r,a){e.push([Math.max(0,r),a])},ride:r=>({t:r,rows:Int32Array.from(i),falls:e.map(a=>[...a])})}}async function Ym(i,e){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new e("deflate"))).arrayBuffer())}async function tu({t:i,rows:e,falls:t}){let n=[qm],s=e.length/qn,r=o=>{for(o=o<0?-2*o-1:2*o;o>127;o=Math.floor(o/128))n.push(o%128+128);n.push(o)};r(Math.round(i*1e3)),r(s),r(t.length);for(let[o,l]of t)r(Math.round(o*100)),r(l);for(let o=0;o<qn;o++)for(let l=0,c=0;l<s;l++)r(e[l*qn+o]-c),c=e[l*qn+o];let a="";for(let o of await Ym(Uint8Array.from(n),CompressionStream))a+=String.fromCharCode(o);return btoa(a).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}async function $m(i){try{let e=await Ym(Uint8Array.from(atob(i.replaceAll("-","+").replaceAll("_","/")),l=>l.charCodeAt(0)),DecompressionStream),t=0,n=()=>{let l=0,c=1;for(;;){let h=e[t++];if(h===void 0)throw 0;if(l+=h%128*c,h<128)break;c*=128}return l%2?-(l+1)/2:l/2};if(e[t++]!==qm)return null;let s=n()/1e3,r=n(),a=Array.from({length:Math.min(99,n())},()=>[n()/100,n()]);if(!(r>10&&r<6100)||Math.abs(r/or-s)>.25)return null;let o=new Int32Array(r*qn);for(let l=0;l<qn;l++)for(let c=0,h=0;c<r;c++)o[c*qn+l]=h+=n();for(let l=1;l<r;l++)if(o[l*qn]<o[l*qn-qn])return null;return o[(r-1)*qn]/lr[0][1]>ei-3?{t:s,rows:o,falls:a}:null}catch{return null}}function Zm({t:i,rows:e,falls:t},n){let s=e.length/qn,r=(a,o)=>e[Math.min(s-1,Math.max(0,a))*qn+o]/lr[o][1];return{total:i,read(a,o){let l=Math.max(0,a*or),c=Math.min(Math.floor(l),s-2),h=Math.min(l-c,1);lr.forEach(([d],u)=>{let p=r(c,u),g=r(c+1,u);if(u>1)o[d]=kt(p,g,h);else{let y=g-p,f=c>0?(g-r(c-1,u))/2:y,m=c+2<s?(r(c+2,u)-p)/2:y;o[d]=p+h*(f+h*(3*y-2*f-m+h*(f+m-2*y))),u||(o.v=Math.max(0,(f+h*(2*(3*y-2*f-m)+3*h*(f+m-2*y)))*or/Math.cos(o.psi||0)))}}),l>s-1&&(o.s+=o.v*(l-s+1)/or),o.slip=o.phi-o.psi,o.fall=0,o.which=-1;for(let[d,u]of t)a>d&&a<d+n&&(o.fall=(a-d)/n,o.which=u);return o},when(a){let o=0,l=s-1;if(a>=r(l,0))return i;for(;l-o>1;){let h=o+l>>1;r(h,0)<=a?o=h:l=h}let c=r(l,0)-r(o,0);return(o+(c>0?Math.min(1,Math.max(0,(a-r(o,0))/c)):0))/or}}}var nu={apiKey:"AIzaSyC51hZj2Tz34ta0u2X6G4ji5ea_694EFwY",authDomain:"bogaz-taksi-bda1d.firebaseapp.com",projectId:"bogaz-taksi-bda1d",appId:"1:875844678581:web:04a8db0c0e332f1c82dffc",databaseURL:"https://bogaz-taksi-bda1d-default-rtdb.europe-west1.firebasedatabase.app"},vo=new URLSearchParams(location.search).get("net")==="local",Jr=`${Yr}/${Ae.id}`,JM=9e3,Km=50,ni=vo||!!window.__N;async function cr(i,e="",t){if(vo)return QM(i,e,t);let n=await fetch(`${nu.databaseURL}/ky/${i}.json${e}`,{signal:AbortSignal.timeout(JM),cache:"no-store",...t});if(!n.ok)throw new Error("board "+n.status);return n.json()}var Jm=null,cd=()=>Jm??=import(new URL(window.__N,document.baseURI).href).catch(i=>{throw Jm=null,i});async function ld(){return vo?(Et.get("sahte.ben")||Et.set("sahte.ben","u"+Math.random().toString(36).slice(2,9)),{uid:Et.get("sahte.ben"),token:async()=>""}):(await cd()).signIn(nu)}var Qm=([i,e])=>e&&typeof e.n=="string"&&e.t>0?[{id:i,n:e.n,t:+e.t,falls:+e.d||0,phone:e.c==="t",at:+e.z||0}]:[],jM=i=>Object.entries(i||{}).flatMap(Qm).sort((e,t)=>e.t-t.t||e.at-t.at),ur=null,jm=0,dn={get id(){return Et.get("no")},async top(i=!1){return ur&&!i&&Date.now()-jm<2e4||(ur=jM(await cr(Jr+"/t",`?orderBy=${encodeURIComponent('"t"')}&limitToFirst=${Km}`)),jm=Date.now()),ur},async place(i){let e=await dn.top();return e.length<Km||i<=e.at(-1).t?e.filter(t=>t.t<i).length+1:Object.keys(await cr(Jr+"/t",`?orderBy=${encodeURIComponent('"t"')}&endAt=${i-1}&limitToFirst=3000`)||{}).length+1},async one(i){return Qm([i,await cr(`${Jr}/t/${encodeURIComponent(i)}`)])[0]||null},async ghost(i,e){let t=await cr(`${Jr}/g/${encodeURIComponent(i)}`);return t&&t.t===e&&typeof t.k=="string"?t.k:null},async send({n:i,t:e,falls:t,k:n}){let s=await ld();await cr(Jr,"?auth="+await s.token(),{method:"PATCH",body:JSON.stringify({["t/"+s.uid]:{n:i,t:e,d:Math.min(99,t),c:xn?"t":"b",z:{".sv":"timestamp"}},["g/"+s.uid]:{t:e,k:n}})}),Et.set("no",s.uid),ur=null},async rename(i,e){let t=await ld(),n="?auth="+await t.token();for(let s of e)await cr(`${Yr}/${s}/t/${t.uid}`,n,{method:"PATCH",body:JSON.stringify({n:i})});ur=null},async erase(){let i=await ld();await cr(Jr,"?auth="+await i.token(),{method:"PATCH",body:JSON.stringify({["t/"+i.uid]:null,["g/"+i.uid]:null})}),ur=null}};async function QM(i,e,t){if(await new Promise(u=>setTimeout(u,120)),Et.get("sahte.kopuk")==="1")throw new Error("board offline");let n=JSON.parse(Et.get("sahte")||"{}"),s=u=>u.split("/").reduce((p,g)=>p?.[g],n);if(!t){let u=new URLSearchParams(e),p=s(i)??null;if(!u.has("orderBy")||!p)return p;let g=u.has("endAt")?+u.get("endAt"):1/0;return Object.fromEntries(Object.entries(p).filter(([,y])=>y.t<=g).sort((y,f)=>y[1].t-f[1].t).slice(0,+u.get("limitToFirst")))}let r=Et.get("sahte.ben"),a=JSON.parse(JSON.stringify(n));for(let[u,p]of Object.entries(JSON.parse(t.body))){let g=`${i}/${u}`.split("/"),y=g.pop(),f=g.reduce((m,x)=>m[x]??={},n);p===null?delete f[y]:f[y]=p?.z?{...p,z:Date.now()}:p}let[o,l]=i.split("/"),c=n[o]?.[l]?.t?.[r],h=n[o]?.[l]?.g?.[r],d=a[o]?.[l]?.t?.[r];if(c&&(c.t!==h?.t||c.t>(d?.t??6e5)||c.t<2e4||h.k.length>14e3||h.k.length<200))throw new Error("board 401");return Et.set("sahte",JSON.stringify(n)),{}}var e0=i=>i.replace(/[a-z]/g,e=>String.fromCharCode((e.charCodeAt(0)-97+13)%26+97)).split(" "),t0=i=>i.replace(/(.)\1+/gu,"$1"),eS=e0("bebfch lneenx lnenx fvxgve fvxrlvz fvxvf fvxvx nzpvx nzvanx tning crmrirax xnucr voar fheghx tbgirera frersfvm trevmrxnyv xnygnx shpx avttre avttn snttbg ovgpu juber cravf intvan uvgyre encvfg cbea crqbsvy").map(t0),tS=e0("fvx nzx nzd nd bp cvp tbg qvpx pbpx nffubyr fuvg phag fyhg anmv"),nS=i=>i.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu,"").replaceAll("\u0131","i").replace(/[013457]/g,e=>({0:"o",1:"i",3:"e",4:"a",5:"s",7:"t"})[e]),ud=i=>[...String(i).normalize("NFC").replace(/[^\p{L}\p{M}\p{N} ._-]/gu,"").replace(/\s+/g," ").trim()].slice(0,16).join("").trim();function xo(i){let e=ud(i),t=nS(e);if([...e].length<2||!/[\p{L}\p{N}]/u.test(e))return"n_short";let n=t0(t.replace(/[^\p{L}]/gu,""));return eS.some(s=>n.includes(s))||t.split(/[^\p{L}]+/u).some(s=>tS.includes(s))?"n_bad":""}var Lt=i=>document.getElementById(i),_o=["up","top","me","off"],iu=i=>Wn(i/1e3,2),hd=new URLSearchParams(location.search).get("hayalet");function n0({ui:i,against:e,begin:t}){let n=ni?Et.get("rakip")||"up":"me",s=null,r=0,a=!1,o=null;_o.includes(n)||(n="up"),hd&&ni&&(n="#"+hd);let l=()=>{try{let b=JSON.parse(Et.get("kayit."+Ae.id)||"null");return b&&b.v===Yr&&b.t>0&&b.k?b:null}catch{return null}},c=b=>Et.set("kayit."+Ae.id,JSON.stringify({v:Yr,...b})),h=()=>Et.get("ad")||"",d=new Map;async function u(b){let D=b.id+b.t;if(!d.has(D)){let N=await $m(b.k||await dn.ghost(b.id,b.t)||"");d.set(D,N&&Math.abs(N.t*1e3-b.t)<2?N:null)}return d.get(D)}async function p(){let b=l(),D=b&&{id:"me",n:Le("g_you"),t:b.t,k:b.k,me:!0};if(n==="off")return null;if(n==="me"||!ni)return D;try{if(n[0]==="#"){let U=n.slice(1);return U===dn.id?D:(await dn.top()).find(G=>G.id===U)||await dn.one(U)||D}let N=(await dn.top()).filter(U=>U.id!==dn.id),F=b?N.filter(U=>U.t<b.t):N;return(n==="top"?F[0]:F.at(-1))||D}catch{return D}}async function g(){let b=++r;y(!0);let D=await p(),N=null;try{N=D&&await u(D)}catch{}if(b!==r)return!1;if(D&&!N&&!D.me){let F=l();if(D=F&&{id:"me",n:Le("g_you"),t:F.t,k:F.k,me:!0},N=D&&await u(D),b!==r)return!1}return s=N?D:null,e(N,s&&(s.me?Le("g_you"):s.n)),y(),!!N}function y(b){let D=n[0]==="#"?"":Le("g_"+n);Lt("riv").hidden=!ni&&!l(),Lt("riv").textContent=Le("g_vs",b?Le("g_wait"):s?s.me?`${Le("g_me")} \xB7 ${Le("sec",iu(s.t))}`:`${s.n} \xB7 ${Le("sec",iu(s.t))}${D?` (${D})`:""}`:Le("g_off"))}Lt("riv").addEventListener("click",async b=>{b.currentTarget.blur();let D=s?.id;for(let N=0;N<_o.length&&(n=_o[(_o.indexOf(n)+1)%_o.length],(await p())?.id===D);N++);Et.set("rakip",n),g()});let f=b=>Lt("erank").textContent=b;function m(){let b=l();Lt("esave").hidden=!ni||!b||!!b.s||!!h(),Lt("share").hidden=!ni||!b?.s}async function x(b){let D=l();if(!ni||!D||!h()||a)return;a=!0,b||f(Le("r_send"));let N=h();try{await dn.send({n:N,t:D.t,falls:D.d,k:D.k}),c({...l(),s:N}),f(Le("r_place",await dn.place(D.t)))}catch{f(b?"":Le("r_fail"))}a=!1,m(),g()}async function S(b,D){f(""),m();let N=l();if(b.ok&&D){let F=Math.round(b.t*1e3);if(!N||F<N.t)return c(N={t:F,d:b.falls,k:await tu(D),s:""}),d.delete("me"+F),m(),h()?x():g()}if(!(!ni||!N)){if(!N.s)return x();dn.place(N.t).then(F=>f(Le("r_place",F)),()=>{})}}let M="menu",T=(b,D,N)=>{let F=document.createElement(b);return D&&(F.className=D),N!==void 0&&(F.textContent=N),F},w=b=>b?new Date(b).toLocaleDateString(lo(),{day:"numeric",month:"short"}):"";function v(b,D){let N=b.id===dn.id,F=T("li",N?"me":""),U=T("button","quiet",Le("b_race")),G=xo(b.n)==="n_bad";return F.append(T("b","",String(D)),T("span","nm",N?Le("b_you",b.n):G?"\u2022\u2022\u2022":b.n),T("span","tm",iu(b.t)),T("span","x",b.falls?b.falls===1?Le("b_fall1"):Le("b_falls",b.falls):Le("b_fall0")),T("span","x",w(b.at)),U),U.addEventListener("click",async()=>{U.textContent="\u2026",n=N?"me":"#"+b.id,await g()?t():(i.toast(Le("g_gone")),U.textContent=Le("b_race"))}),F}async function _(){let b=Lt("rows"),D=Lt("bnote"),N=l();Lt("bname").textContent=Le(h()?"n_edit":"n_new"),Lt("bname").hidden=!h()&&!N,Lt("bdel").hidden=!N?.s,Lt("bdel").textContent=Le("n_del"),b.children.length||(D.textContent=Le("b_wait"));try{let F=await dn.top(!0),U=F.map((G,B)=>v(G,B+1));if(N?.s&&!F.some(G=>G.id===dn.id)){let G=await dn.one(dn.id);G&&U.push(v(G,await dn.place(G.t)))}D.textContent=F.length?"":Le("b_none"),b.replaceChildren(...U),b.querySelector(".me")?.scrollIntoView({block:"center"})}catch{D.textContent=Le("b_off"),b.replaceChildren()}}let E={open(){M=document.documentElement.dataset.scr,Lt("rows").replaceChildren(),i.show("board"),_()},close(){if(R())return L();i.show(M)},get busy(){return R()||document.documentElement.dataset.scr==="board"},done:S,pick:g,named:b=>h()?b():P(b),async start(){let b=l();b&&!b.s&&h()?await x(!0):await g()&&hd&&s&&!s.me&&i.toast(Le("g_call",s.n)),m()},paint(){y(),f("")}};Lt("tab1").hidden=Lt("tab2").hidden=!ni,Lt("tab1").addEventListener("click",E.open),Lt("tab2").addEventListener("click",E.open),Lt("bclose").addEventListener("click",E.close),Lt("bdel").addEventListener("click",async b=>{let D=b.currentTarget;if(D.textContent!==Le("n_del2"))return D.textContent=Le("n_del2");try{await dn.erase(),c({...l(),s:""}),Et.set("ad",""),i.toast(Le("n_gone"))}catch{i.toast(Le("b_off"))}m(),_(),g()});let R=()=>Lt("name").classList.contains("on");function P(b){o=b,Lt("nin").value=h(),Lt("nin").placeholder=ao()?Le("n_title"):"",Lt("nerr").textContent="",Lt("name").classList.add("on"),Lt("nin").focus()}function L(){Lt("nin").blur(),Lt("name").classList.remove("on"),setTimeout(()=>scrollTo(0,0),80)}return Lt("name").addEventListener("submit",async b=>{b.preventDefault();let D=ud(Lt("nin").value),N=xo(D);if(N)return Lt("nerr").textContent=Le(N);let F=h();if(Et.set("ad",D),L(),F&&F!==D){let U=Object.keys(er).filter(G=>{try{return JSON.parse(Et.get("kayit."+G)||"null")?.s}catch{return!1}});try{U.length&&await dn.rename(D,U)}catch{i.toast(Le("b_off")),Et.set("ad",F)}}o?.()}),Lt("ncancel").addEventListener("click",L),Lt("esave").addEventListener("click",()=>P(()=>x())),Lt("bname").addEventListener("click",()=>P(async()=>{l()&&!l().s&&await x(),_()})),Lt("share").addEventListener("click",b=>{b.currentTarget.blur();let D=l(),N=`${location.origin}${location.pathname}?h=${Ae.id}&hayalet=${dn.id}`;i.share(Le("sharet",Le(Ae.id+"_name"),iu(D.t)),N)}),m(),E}var iS="ky/oda";async function i0(){return vo?rS():(await cd()).rooms(nu,iS)}var sS="s"+Math.random().toString(36).slice(2,9);async function rS(){let i=new BroadcastChannel("karliyol.oda"),e=new Set,t={},n=[],s=!1,r=u=>u.split("/").filter(Boolean),a=u=>r(u).reduce((p,g)=>p?.[g],t)??null,o=u=>u==null?null:JSON.parse(JSON.stringify(u),(p,g)=>g?.[".sv"]?Date.now():g);function l(u,p){let g=r(u),y=g.pop(),f=t,m=[];for(let x of g)m.push([f,x]),f=f[x]??={};p===null?delete f[y]:f[y]=p;for(let[x,S]of m.reverse())Object.keys(x[S]).length||delete x[S]}function c(u,p=!0){p&&(u=Object.fromEntries(Object.entries(u).map(([y,f])=>[y,o(f)])));let g=Object.keys(u);for(let y of g)l(y,o(u[y]));p&&i.postMessage({o:u});for(let y of[...n])g.some(f=>`${f}/`.startsWith(`${y.p}/`)||`${y.p}/`.startsWith(`${f}/`))&&y.run()}i.onmessage=({data:u})=>{u.ask?i.postMessage({tree:t}):u.tree?(s||(t=u.tree),s=!0):c(u.o,!1)},i.postMessage({ask:1}),await new Promise(u=>setTimeout(u,120)),s=!0;let h=()=>{e.size&&c(Object.fromEntries([...e].map(u=>[u,null]))),e.clear()};addEventListener("pagehide",h);let d=(u,p)=>{let g={p:u,run:p};return n.push(g),()=>n=n.filter(y=>y!==g)};return{uid:sS,now:()=>Date.now(),get:async u=>o(a(u)),set:async(u,p)=>c({[u]:p}),update:async(u,p)=>c(Object.fromEntries(Object.entries(p).map(([g,y])=>[`${u}/${g}`,y]))),remove:async u=>c({[u]:null}),on(u,p){return p(o(a(u))),d(u,()=>p(o(a(u))))},each(u,p){let g=new Map,y=()=>{for(let[f,m]of Object.entries(a(u)||{})){let x=JSON.stringify(m);g.get(f)!==x&&(g.set(f,x),p(f,o(m)))}};return y(),d(u,y)},connected(u){return u(!0),()=>{}},whenGone:async u=>e.add(u),stay:async u=>e.delete(u),stamp:{".sv":"timestamp"},close:h,open(){}}}var dd=i=>Math.round(tt(i,0,1)*15),s0=(i,e,t,n)=>[i*1e3,e.s*100,e.d*100,e.v*50,e.phi*250,e.psi*250,e.steer*50,dd(e.push)+16*dd(e.tuck)+256*dd(e.brake),t,n*100].map(Math.round).join();function r0(i){let e=null,t=0,n=0,s=-1,r=[],a={phi:0,psi:0,steer:0,push:0,tuck:0,brake:0},o=(l,c)=>{let h=tt(c-l.t,0,.9);return[l.s+l.v*Math.cos(l.psi)*h,l.d+l.v*Math.sin(l.psi)*Math.min(h,.4)]};return{get total(){return e?e.t+2.6:1e9},get heard(){return e?e.t:-1},gone:l=>!!e&&l-e.t>3&&e.s<ei,push(l){let c=String(l).split(",").map(Number);if(c.length!==10||!c.every(Number.isFinite))return;let h={t:c[0]/1e3,s:tt(c[1]/100,0,1e4),d:tt(c[2]/100,-12,12),v:tt(c[3]/50,0,30),phi:tt(c[4]/250,-1.5,1.5),psi:tt(c[5]/250,-1.5,1.5),steer:tt(c[6]/50,-1,1),push:(c[7]&15)/15,tuck:(c[7]>>4&15)/15,brake:(c[7]>>8&15)/15,which:c[8],fell:c[9]/100};if(!(e&&h.t<=e.t)){if(e&&s>=0){let[d,u]=o(e,s),[p,g]=o(h,s);t+=d-p,n+=u-g,Math.hypot(t,n)>9&&(t=n=0)}e=h,r.push([h.t,h.s])}},read(l,c){let h=s<0?1:tt(l-s,0,.25);if(s=l,!e)return Object.assign(c,{s:Bn,d:i,v:0,phi:0,psi:0,slip:0,steer:0,push:0,tuck:0,brake:0,fall:0,which:-1});let d=Math.exp(-h/.16),u=1-Math.exp(-h*15),[p,g]=o(e,l);t*=d,n*=d,c.s=p+t,c.d=g+n,c.v=l-e.t>1?0:e.v;for(let f in a)c[f]=a[f]+=(e[f]-a[f])*u;c.slip=c.phi-c.psi;let y=e.which>=0?(l-e.fell)/_i:0;return c.fall=y>0&&y<1?y:0,c.which=e.which,c},when(l){if(!e)return 0;if(l>e.s)return e.t+(l-e.s)/Math.max(e.v,4);let c=r.length-1;for(;c>0&&r[c][1]>l;)c--;let[h,d]=r[c],[u,p]=r[c+1]||r[c];return p>d?h+(tt((l-d)/(p-d),0,1)||0)*(u-h):h}}}var an=i=>document.getElementById(i),a0="ABCDEFGHJKLMNPRSTUVYZ",aS=4600,oS=.1,jr=[[[0,0,0,0],"#e0404a"],[[.12,.42,1.9,1],"#5b8cff"],[[1.7,.85,.05,1],"#f5b02e"],[[.25,1.3,.35,1],"#3ecb74"]],su=jr.length;function o0({ui:i,askName:e,race:t,back:n}){let s=null,r="",a=null,o={},l=[],c=0,h=0,d=0,u=new Map,p=-1,g=[-1,0],y=0,f=0,m=0,x=new Map,S="",M=()=>Object.entries(o).map(([K,ie])=>({id:K,...ie,me:K===s?.uid})).sort((K,ie)=>K.z-ie.z||(K.id<ie.id?-1:1)),T=()=>Et.get("ad")||"",w=K=>Math.min(su-1,Math.max(0,K.r|0)),v=(K,ie)=>{let[V,$,Z]=String(K.b||"").split(":").map(Number);return V===ie?{ms:$,falls:Z}:null},_=K=>xo(K.n)==="n_bad"?"\u2022\u2022\u2022":K.n,E=()=>!!a&&a.s===s?.uid,R=()=>!!a?.y&&!!a.t&&s.now()<a.t+(uo+6)*1e3&&M().some(K=>K.h===a.y&&!v(K,a.y)),P=()=>(s.now()-d)/1e3,L=K=>Promise.race([K,new Promise((ie,V)=>setTimeout(()=>V(new Error("no answer")),12e3))]);async function b(K){if(f||r)return;let ie=f=++m,V=()=>{if(ie!==f)throw"gone"};S="",Me();let $="";try{s??=await L(i0()),V();let Z=s.uid,oe={n:T(),z:s.stamp};if(K){let te=await L(s.get(K)),Se=Object.entries(te?.k||{}).filter(([we])=>we!==Z);if(V(),!Se.length||!te.b)throw"l_none";if(te.b.h!==Ae.id){if(!er[te.b.h])throw"l_none";s.close(),location.search=`?h=${te.b.h}&oda=${K}${/[?&]net=local\b/.test(location.search)?"&net=local":""}`;return}if(Se.length>=su)throw"l_full";oe.r=D(Se.map(([,we])=>we.r)),c=te.b.y,$=K,await L(N($)),await L(s.set(`${$}/k/${Z}`,oe))}else{for(let te=0;te<9&&!$;te++){let Se=Array.from({length:4},()=>a0[Math.floor(Math.random()*a0.length)]).join("");await L(s.get(Se+"/k"))||($=Se)}if(V(),!$)throw"l_off";c=0,await L(N($)),await L(s.update($,{b:{h:Ae.id,s:Z,y:0,t:0,z:s.stamp},["k/"+Z]:{...oe,r:0}}))}V(),r=$,x.clear(),G()}catch(Z){if(ie!==f)return f||r||F();S=typeof Z=="string"?Z:"l_off",typeof Z!="string"&&console.warn(Z),F()}f=0,Me()}let D=K=>[0,1,2,3].find(ie=>!K.includes(ie))??su-1,N=K=>Promise.all([s.whenGone(`${K}/k/${s.uid}`),s.whenGone(`${K}/p/${s.uid}`)]);function F(){for(let K of l)K();l=[],s?.close(),s=null,a=null,o={},u.clear(),h=0}async function U(){let K=s,ie=r,V=s?.uid,$=E()&&M().length<2;if(r="",f=0,K&&ie)try{for(let Z of l)Z();l=[],await Promise.race([Promise.all([K.update(ie,{["k/"+V]:null,["p/"+V]:null,...$&&{b:null}}),K.stay(`${ie}/k/${V}`),K.stay(`${ie}/p/${V}`)]),new Promise(Z=>setTimeout(Z,1500))])}catch{}s===K&&F(),Me()}function G(){let K=s.uid,ie=()=>{S="l_off",r="",F(),Me()},V=!0;l=[s.on(`${r}/k`,$=>{for(let[te,Se]of Object.entries(o))!$?.[te]&&a?.y&&v(Se,a.y)&&x.set(te,Se);o=$||{};let Z=M();if(!o[K])return Me();let oe=o[K];Z.some(te=>!te.me&&te.r===oe.r&&(te.z<oe.z||te.z===oe.z&&te.id<K))&&s.update(`${r}/k/${K}`,{r:D(Z.filter(te=>!te.me).map(te=>te.r))}),a&&!o[a.s]&&Z[0]?.me&&s.update(`${r}/b`,{s:K,z:s.stamp}),J(),Me()},ie),s.on(`${r}/b`,$=>{a=$,J(),Me()},ie),s.each(`${r}/p`,($,Z)=>$!==K&&u.get($)?.push(Z),ie),s.connected(async $=>{if($&&!V&&r){let Z=o[K]||{n:T(),r:D(M().map(oe=>oe.r))};await N(r),await s.set(`${r}/k/${K}`,{...Z,n:T(),z:s.stamp})}V=$})]}let B=K=>K.z<=a.z;function J(){let K=o[s?.uid];!a||!K||a.y<=c||(c=a.y,B(K)&&a.t>s.now()-uo*1e3&&X())}async function O(){!E()||R()||await s.update(`${r}/b`,{y:a.y+1,t:Math.round(s.now())+aS,z:s.stamp})}function X(){let K=M().filter(B).sort((Z,oe)=>Z.r-oe.r);x.clear(),h=a.y,d=a.t,p=-1,y=0,g=[-1,0],u=new Map;let ie=Z=>eu+(Z-(K.length-1)/2)*1.5,V=K.flatMap((Z,oe)=>{if(Z.me)return[];let te=r0(ie(oe));return u.set(Z.id,te),[{name:_(Z),tint:jr[w(Z)][0],css:jr[w(Z)][1],player:te}]}),$=Math.max(0,K.findIndex(Z=>Z.me));s.update(`${r}/k/${s.uid}`,{h,b:null}),t({d:ie($),tint:jr[w(K[$]||{r:0})][0],css:jr[w(K[$]||{r:0})][1],others:V.slice(0,su-1)})}function j(K,ie){if(!h||!s)return;let V=P();ie&&g[0]<0&&(g=[ie.no,V-K.fall*_i]),ie||(g=[-1,0]),!(V<p+oS||y&&V>y+3)&&(p=V,s.set(`${r}/p/${s.uid}`,s0(V,K,...g)))}function W(K){!h||!s||(y=P(),s.update(`${r}/k/${s.uid}`,{b:`${h}:${K.ok?Math.round(K.t*1e3):-1}:${Math.min(99,K.falls)}`}))}let ae=(K,ie,V)=>{let $=document.createElement(K);return ie&&($.className=ie),V!==void 0&&($.textContent=V),$},q=()=>[...x].filter(([K,ie])=>!o[K]&&v(ie,a?.y)).map(([K,ie])=>({id:K,...ie,left:!0}));function ne(){let K=a?.y||0;return[...M(),...q()].map(ie=>({...ie,res:K?v(ie,K):null,on:K>0&&ie.h===K})).sort((ie,V)=>ce(ie)-ce(V)||ie.z-V.z)}let ce=K=>K.res?K.res.ms>0?K.res.ms:2e9:K.on?1e9:3e9,ue="";function Me(){let K=!!r,ie=K&&R(),V=K&&ne().find(Se=>Se.me);if(an("lout").hidden=K,an("lin").hidden=!K,an("lerr").textContent=f?Le("b_wait"):S?Le(S):"",an("lmake").disabled=!!f,an("lclose").textContent=Le(K?"l_leave":"close"),an("lback").hidden=!(K&&h&&!y&&ie),!K)return;an("lkod").textContent=r;let $=ne().map((Se,we)=>{let ze=ae("li",Se.me?"me":""),Ue=ae("i");return Ue.style.background=jr[w(Se)][1],ze.append(ae("b","",Se.res?.ms>0?String(we+1):""),Ue,ae("span","nm",Se.me?Le("b_you",Se.n):_(Se)),ae("span","x",Se.left?Le("l_left"):Se.id===a?.s?Le("l_host"):""),ae("span","tm",Se.res?Se.res.ms>0?Wn(Se.res.ms/1e3,2):Le("l_late"):Se.on?Le("l_riding"):Le("l_ready"))),ze}),Z=$.map(Se=>Se.outerHTML).join("");Z!==ue&&an("lmen").replaceChildren(...$),ue=Z;let oe=M().length<2,te=M().find(Se=>Se.id===a?.s);an("lgo").hidden=!E()||ie,an("lgo").disabled=oe,an("lgo").textContent=Le(a?.y?"l_again":"l_go"),an("lnote").textContent=ie?V?.on&&!V.res?"":Le("l_wait"):oe?Le("l_alone"):E()?"":Le("l_host2",te?_(te):"\u2026")}setInterval(()=>r&&document.documentElement.dataset.scr==="room"&&Me(),1e3);let fe={open(){S="",i.show("room"),Me()},async close(){(r||f)&&await U(),i.show("menu"),n()},get busy(){return document.documentElement.dataset.scr==="room"},get racing(){return h>0&&!!r},get inRoom(){return!!r},time:P,step:j,finish:W,paint:Me,rank(K){let ie=[...M().filter(Z=>Z.h===h||Z.me),...q()],V=P(),$=1;for(let Z of ie){if(Z.me)continue;let oe=v(Z,h);(oe?oe.ms>0&&oe.ms<V*1e3:(u.get(Z.id)?.heard??-1)>=0&&u.get(Z.id).when(K.s)<V)&&$++}return[$,ie.length]},show(){i.show("room"),Me()},renamed(){r&&s.update(`${r}/k/${s.uid}`,{n:T()})},async start(){let K=new URLSearchParams(location.search).get("oda");!ni||!/^[A-Za-z]{4}$/.test(K||"")||(fe.open(),e(()=>b(K.toUpperCase())))}};return an("live1").hidden=!ni,an("live1").addEventListener("click",fe.open),an("lclose").addEventListener("click",fe.close),an("lback").addEventListener("click",()=>i.show("hud")),an("lmake").addEventListener("click",()=>e(()=>b())),an("lgo").addEventListener("click",K=>{K.currentTarget.blur(),O()}),an("lform").addEventListener("submit",K=>{K.preventDefault();let ie=an("lcode").value.trim().toUpperCase();an("lcode").blur(),/^[A-Z]{4}$/.test(ie)?e(()=>b(ie)):(S="l_bad",Me())}),an("lshare").addEventListener("click",K=>{K.currentTarget.blur(),i.share(Le("l_text",Le(Ae.id+"_name"),r),`${location.origin}${location.pathname}?h=${Ae.id}&oda=${r}`)}),addEventListener("pagehide",()=>r&&s?.close()),addEventListener("pageshow",K=>K.persisted&&r&&s?.open()),fe}var l0=[.98,.69,.06,6],c0=[.9,.87,.79,6],fd=[.62,.66,.68,0],pd=[.45,.52,.55,0],u0=[.73,.71,.68,2],ru=[.42,.38,.35,2],md=[.12,.3,.26,0],h0=[.5,.55,.57,1],lS=[.5,.53,.56,1],gd=[.13,.17,.15,0],Qr=[.9,.92,.93,0],cS=[.86,.84,.77,5],uS=[.5,.6,.7,0],d0=[.8,.84,.87,0],hS=[.24,.3,.36,0],vd=[.14,.19,.24,0],dS=[.6,.56,.5,2];function f0({W:i,S:e,U:t,at:n,put:s,group:r,random:a,tools:{tube:o,box:l,merge:c,paint:h,roundStone:d}}){let u=i.extra,p=a(907),g=(q=0,ne=0,ce=0)=>new H(q,ne,ce),y=e.s0+(e.n-4)*e.step,f=(q,ne,ce)=>h(new Ms(new Qi(q.map(([ue,Me])=>new Te(ue,Me))),{depth:ne,bevelEnabled:!1}).translate(0,0,-ne/2),ce),m=.052,x=(q,ne,ce)=>{let ue=[f([[-m,-.35],[m,-.35],[m,.99],[-m,.93]],.022,q),f([[-m,.93],[m,.99],[m,1.12],[-m,1.05]],.024,ne),f([[-m,1.05],[m,1.12],[m,1.135],[-m,1.065]],.026,q)];return ce&&ue.push(f([[-m-.001,.76],[m+.001,.79],[m+.001,.86],[-m-.001,.83]],.026,pd)),c(ue)},S=(q,ne,ce)=>q.filter(([ue,,Me])=>!!Me===ne&&ue>e.s0+6&&ue<y).map(([ue,Me])=>n(ue,Me,-.02,ce+(p()-.5)*.22,(p()-.5)*.09));s(x(l0,fd,!1),S(u.right,!1,0)),s(x(c0,fd,!1),S(u.right,!0,0)),s(x(l0,pd,!0),S(u.left,!1,Math.PI)),s(x(c0,pd,!0),S(u.left,!0,Math.PI));let M=[],T=(q,ne,ce,ue=14)=>{for(let Me=0;Me<ue;Me++)for(let fe of[Me,Me+1]){let K=fe/ue;M.push(q.x+(ne.x-q.x)*K,q.y+(ne.y-q.y)*K-4*K*(1-K)*ce,q.z+(ne.z-q.z)*K)}},w=c([o(.15,.105,10.1,-.5,u0,10),l(2.1,.11,.1,0,9.05,.12,ru),...[-.95,.95].map(q=>o(.045,.05,.2,9.1,md,7).translate(q,0,.12)),o(.045,.05,.2,9.6,md,7)]),v=u.line.map(([q,ne])=>e.at(q,ne,0,g())),_=v.map((q,ne)=>{let ce=v[Math.max(0,ne-1)],ue=v[Math.min(v.length-1,ne+1)];return Math.atan2(ue.x-ce.x,ue.z-ce.z)}),E=(q,ne)=>(ne?g(ne*.95*Math.cos(_[q]),9.3,-ne*.95*Math.sin(_[q])):g(0,9.8,0)).add(v[q]),R=new ct;s(w,v.map((q,ne)=>new Ze().compose(q,R.setFromEuler(new un(0,_[ne],0)).clone(),g(1,1,1))));for(let q=0;q<v.length-1;q++)for(let ne of[-1,0,1])T(E(q,ne),E(q+1,ne),E(q,ne).distanceTo(E(q+1,ne))*.013);let[P,L]=u.trafo,b=u.line.reduce((q,ne,ce)=>Math.abs(ne[0]-P)<Math.abs(u.line[q][0]-P)?ce:q,0),D=(q,ne)=>o(.14,.11,9.2,-.5,u0,10).applyMatrix4(new Ze().makeRotationZ(ne)).translate(q,0,0);s(c([D(-.95,-.02),D(.95,.02),l(2.5,.2,.2,0,8.6,0,ru),l(.62,.95,.5,.28,5.95,0,h0),l(1.9,.09,.09,0,5.45,.18,ru),l(1.9,.09,.09,0,6.05,.18,ru),...[.1,.28,.46].map(q=>o(.035,.05,.32,6.42,fd,7).translate(q,0,0)),...[-.9,0,.9].map(q=>o(.05,.06,.2,8.7,md,7).translate(q,0,0))]),[n(P,L,0,.35,0)]);let N=e.at(P,L,8.85,g());T(E(b,1),N,.5);let F=[],U=g();for(let q=196;q<436;q+=1.7){e.at(q-80,0,1.6,U);let ne=-20,ce=-9;for(let ue=-14;ue>-150;ue-=2){let Me=e.at(q,ue,0,g()),fe=(Me.y-U.y)/Math.hypot(Me.x-U.x,Me.z-U.z);fe>ce&&(ce=fe,ne=ue)}for(let ue=0;ue<2;ue++){if(p()<.38)continue;let Me=.22+p()**2.2*.85,fe=e.at(q+p()*1.7,ne+(p()-.6)*5,Me*.18,g());F.push(new Ze().compose(fe,R.setFromEuler(new un((p()-.5)*.6,p()*6.3,(p()-.5)*.6)).clone(),g(Me*(.9+p()*.8),Me*(.45+p()*.45),Me*(.8+p()*.6))))}}s(h(d(1),[.33,.31,.3,7]),F);let G=[];for(let[q,ne]of u.fence){let ce=Math.hypot(ne[0]-q[0],ne[1]-q[1]),ue=Math.atan2(ne[0]-q[0],ne[1]-q[1]);for(let Me=0;Me<ce;Me+=.185)G.push(n(q[0]+(ne[0]-q[0])*Me/ce,q[1]+(ne[1]-q[1])*Me/ce,-.03+(p()-.5)*.05,ue,(p()-.5)*.05))}s(c([l(.095,1.5,.02,0,.75,0,gd),l(.19,.08,.04,0,.42,-.03,gd),l(.19,.08,.04,0,1.12,-.03,gd)]),G);let B=({w:q,d:ne,h:ce,rise:ue,wall:Me,roof:fe,over:K=.3,wins:ie=[],ends:V=[],door:$})=>{let Z=[l(q,ce+1.2,ne,0,(ce-1.2)/2,0,Me)],oe=-K*(ue/(ne/2)),te=(we,ze,Ue,Ee=0)=>{let z=new Qi(we.map(([vt,Ve])=>new Te(vt,Ve)));Z.push(h(new Ms(z,{depth:ze,bevelEnabled:!1}).translate(0,ce,-ze/2).rotateY(Math.PI/2).translate(Ee,0,0),Ue))};te([[-ne/2,0],[0,ue],[ne/2,0]],q,Me);let Se=ne/2+K;te([[-Se,oe],[0,ue],[Se,oe],[Se,oe+.09],[0,ue+.1],[-Se,oe+.09]],q+K*2,fe);for(let we of[-1,1])te([[-Se,oe-.1],[0,ue-.08],[Se,oe-.1],[Se,oe+.1],[0,ue+.11],[-Se,oe+.1]],.06,hS,we*(q/2+K));for(let[we,ze,Ue,Ee,z]of ie)Z.push(l(Ue+.18,Ee+.18,.14,we,z,ze*(ne/2),Qr),l(Ue,Ee,.26,we,z,ze*(ne/2),vd),l(.07,Ee,.38,we+Ue*.12,z,ze*(ne/2),Qr));for(let[we,ze,Ue,Ee,z]of V)Z.push(l(.2,Ee,Ue,ze*(q/2),z,we,vd),l(.32,Ee,.07,ze*(q/2),z,we,Qr));return $&&Z.push(l(.12,1.85,1.1,$*(q/2),.95,0,Qr),l(.24,.95,.72,$*(q/2),1.25,0,vd)),c(Z)},J=Math.PI/2;s(B({w:3.4,d:2.7,h:1.95,rise:.62,wall:cS,roof:uS,over:.28,door:1}),[n(u.hut[0],u.hut[1],.05,J-.12,0)]);let[O,X,j]=u.house;s(B({w:15.5,d:8.4,h:2.65,rise:1.35,wall:Qr,roof:d0,over:.45,wins:[[-4.6,1,1.5,1.15,1.6],[-.4,1,1.5,1.15,1.6],[4.2,1,.9,.8,1.7],[-4,-1,1.5,1.1,1.6],[3,-1,1.5,1.1,1.6]],ends:[[-1.7,1,1.5,1.15,1.6],[1.9,1,1.5,1.15,1.6],[0,-1,1.4,1.1,1.6]]}),[n(O,X,.1,j,0)]),s(B({w:9,d:5.6,h:2.5,rise:.8,wall:Qr,roof:d0,over:.35,wins:[[-2.4,1,.8,.7,1.7],[1.6,1,.8,.7,1.7]]}),[n(O+4.8,X-10.5,.1,j,0)]);for(let[q,ne,ce,ue,Me,fe]of u.barn)s(B({w:ce,d:ue,h:Me,rise:ue*.16,wall:[.72,.75,.76,0],roof:[.56,.58,.58,0],over:.4,ends:[[0,1,2.6,2.4,1.3]]}),[n(q,ne,0,J+fe,0)]);s(o(.045,.04,1.35,-.3,dS,7),u.stakes.map(([q,ne])=>n(q,ne,0,0,(p()-.5)*.12))),s(c([o(.034,.034,2.9,-.4,lS,9),l(.02,.42,.62,.05,2.2,0,h0)]),u.sign.map(([q,ne],ce)=>n(q,ne,0,.12-ce*.3,.015)));let W=new _t;W.setAttribute("position",new dt(M,3));let ae=new _s(W,new lt({vertexShader:mo,fragmentShader:go,uniforms:{...t},transparent:!0,depthWrite:!1}));return ae.frustumCulled=!1,r.add(ae),r}var ea=[.66,.69,.72,1],ls=[.6,.635,.665,1],p0=[.4,.43,.46,1],yo=[.93,.17,.15,0],zi=[.98,.98,.98,0],xd=[.43,.39,.37,2],fS=[.4,.4,.41,5],_d=[.29,.32,.35,0],au=[.09,.1,.12,0],pS=[.8,.43,.07,6],mS=[.16,.16,.18,6],m0=[.2,.185,.17,7],gS=gt+`
attribute vec4 color; varying vec4 vC; varying vec3 vW, vN, vO;
void main() {
  vC = color; vO = position; vec4 w = vec4(position, 1.); mat3 m = mat3(modelMatrix);
  vec3 n = normal;
  #ifdef USE_INSTANCING
    mat3 im = mat3(instanceMatrix); w = instanceMatrix * w; n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));   // right for stretched things too
  #endif
  vN = m * n; w = modelMatrix * w; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,vS=gt+`
varying vec4 vC; varying vec3 vW, vN, vO;
void main() {
  vec3 N = normalize(vN), V = uCam - vW; float D = length(V), k = vC.a; V /= D; vec3 sun = lin(uNearSnow) * 1.07;
#ifdef LIT
  sun = vec3(1.); gSun = uSunK; vec3 windward = vec3(-.375, .05, .927);
  if (k > 3.5 && k < 4.5) { gl_FragColor = vec4(atmos(lin(vC.rgb) * (uSkyC * 2.6 + uSunC * uSunK * .10), vW, D), 1.); return; }
#else
  vec3 windward = vec3(-.985, .05, -.16);
  if (k > 3.5 && k < 4.5) { gl_FragColor = vec4(OUT(atmos(vC.rgb, vW, D)), 1.); return; }
#endif
  vec2 q = vec2(vW.x * 1.3 + vW.z * 1.1, vW.y); float n1 = N2(q * vec2(.9, .11)).r, n2 = N2(q * vec2(2.7, .9) + .3).g, n3 = N2(q * vec2(6.1, 5.3) + .7).b; vec3 al = lin(vC.rgb);
  if (k > .5 && k < 1.5) al *= .80 + .26 * n1 + .22 * (n3 - .5);                 // zinc: long stains, fine crystals
  else if (k > 1.5 && k < 2.5) al *= .55 + .95 * N2(q * vec2(4.3, .06)).g;        // weathered grain
  else if (k > 4.5 && k < 5.5) al *= (.72 + .5 * n1) * mix(1., smoothstep(.0, .22, abs(fract(vO.y * 5.) - .5)), smoothstep(90., 25., D)); // boards
  else if (k > 6.5) al *= .5 + 1.2 * n3;                                         // basalt: dull, pitted
  vec3 c = al * domeLight(N, .9) * sun * 1.18;
#ifdef LIT
#ifdef H3
  if (k > 5.5 && k < 6.5) c = al * (uSkyC * .55 + uSunC * (.16 + .34 * max(dot(N, uSun), 0.)));   // the posts: thin bright plastic that the sun fills with light from any side
#else
  if (k > 5.5) c += al * uSunC * (gSun * .10 * max(dot(-N, uSun), 0.));          // backlit plastic glows
#endif
#endif
  if (k > .5 && k < 1.5) { vec3 r = reflect(-V, N), e = textureLod(uPano, panoUV(normalize(vec3(r.x, max(r.y, .02), r.z))), 0.).rgb;
#ifndef LIT
    e = lin(e);
#endif
    c = mix(c, e * (.5 + .5 * n1), .16 + .5 * pow(1. - max(dot(N, V), 0.), 4.)); }
  // snow blown against the windward side, lying on top and splashed round the foot
  float wind = dot(N, windward) + (n1 - .5) * .9 + (n2 - .5) * .8 + (n3 - .5) * .5 + uAtm.z * .22, s = smoothstep(.72, 1.02, wind) * (k > 6.5 ? .85 : k > 4.5 ? 0. : k > 1.5 ? .35 : .92);
#ifdef H3
  s *= .12; k = 5.;   // hardly any snow stays on things here
#endif
  s = max(s, smoothstep(.55, .82, N.y + (n3 - .5) * .3)); s = max(s, smoothstep(.42, .05, vO.y + (n2 - .5) * .5) * step(-.45, vO.y) * step(k, 4.5) * .9); if (k > 2.5 && k < 3.5) s = 1.;
#ifdef H3
  s *= .25;
#endif
  c = mix(c, sun * domeLight(N, .92) * (.94 + .12 * n3), s);
  gl_FragColor = vec4(FIN(c, vW, D), 0.); }`,Xn=(i=0,e=0,t=0)=>new H(i,e,t),yd=i=>()=>(i=i*16807%2147483647)/2147483647,hr=(i,e)=>{let t=i.attributes.position.count,n=new Float32Array(t*4);for(let s=0;s<t;s++)n.set(e,s*4);return i.setAttribute("color",new Rt(n,4)),i},Wt=(i,e,t,n,s,r=10)=>{let a=new Lr(e,i,t,r,1);return a.translate(0,n+t/2,0),hr(a,s)},Dt=(i,e,t,n,s,r,a)=>{let o=new ys(i,e,t);return o.translate(n,s,r),hr(o,a)},ou=(i,e,t,n)=>{let s=new Lr(i,i,.012,18);return s.rotateX(Math.PI/2),s.translate(0,e,t),hr(s,n)};function Hi(i){let e=0,t=0;for(let l of i)e+=l.attributes.position.count,t+=l.index?l.index.count:l.attributes.position.count;let n={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*4)},s=new Uint32Array(t),r=0,a=0;for(let l of i){let c=l.attributes.position.count;for(let h in n)n[h].set(l.attributes[h].array,r*(h==="color"?4:3));if(l.index)for(let h of l.index.array)s[a++]=h+r;else for(let h=0;h<c;h++)s[a++]=h+r;r+=c}let o=new _t;for(let l in n)o.setAttribute(l,new Rt(n[l],l==="color"?4:3));return o.setIndex(new Rt(s,1)),o}var _0=i=>new lt({vertexShader:gS,fragmentShader:vS,uniforms:{...i}}),xS=i=>Hi([Wt(.112,.105,.06,-.02,ls,16),Wt(.092,.082,4.62,-.4,ea,16),Wt(.082,.064,.1,4.22,ls,16),Wt(.064,.048,3.9,4.3,ls,14),Dt(.1,.36,.05,i*.02,.98,.075,ls),Dt(.62,.045,.05,i*.3,8.15,0,ls),Dt(.5,.055,.21,i*.66,8.145,0,p0),Dt(.34,.05,.15,i*.6,8.19,0,p0),Dt(.4,.012,.16,i*.68,8.112,0,[.8,.82,.8,0]),Wt(.095,.095,.1,.55,zi,16)]),_S=()=>Hi([Wt(.021,.021,.78,-.1,yo,8),Wt(.0225,.0225,.07,.68,zi,8),Wt(.02,.02,.62,.75,yo,8),Wt(.0215,.0215,.07,1.37,zi,8),Wt(.018,.016,.36,1.44,yo,8)]),g0=i=>Hi([Wt(.032,.03,2.75,-.3,_d),Wt(.036,.036,.1,.46,zi),...i?[Dt(.17,.46,.03,0,2.6,.045,au),ou(.052,2.71,.064,zi),ou(.052,2.49,.064,zi)]:[Dt(.17,.5,.03,0,2.62,.045,au),Dt(.082,.36,.012,0,2.62,.064,zi)]]);function yS(i,e,t,n){let s=[.23,.195,.19,5],r=[.78,.78,.76,0],a=[.4,.46,.53,0],o=[1.02,.76,.44,4],l=e*.24,c=[Dt(i,t+.15,e,0,t/2-.075,0,s),Dt(i-.3,6,e-.3,0,-3.1,0,fS),Dt(.5,1.2,.5,i*.2,t+l+.1,0,[.3,.28,.29,0])],h=(g,y,f)=>{let m=new Qi(g.map(([x,S])=>new Te(x,S)));c.push(hr(new Ms(m,{depth:y,bevelEnabled:!1}).translate(0,t,-y/2).rotateY(Math.PI/2),f))},d=e/2+.45,u=-.45*(l/(e/2));h([[-e/2,0],[0,l],[e/2,0]],i,s),h([[-d,u],[0,l],[d,u],[d,u+.12],[0,l+.12],[-d,u+.12]],i+.9,s),h([[-d-.06,u+.1],[0,l+.1],[d+.06,u+.1],[d,u+.4],[0,l+.46],[-d,u+.4]],i+1,[.85,.9,.95,3]);let p=(g,y,f,m)=>{for(let x of[Dt(1.16,1.12,.05,0,0,0,r),Dt(.96,.92,.07,0,0,0,m?o:a),Dt(.06,.92,.09,0,0,0,r)])c.push(x.rotateY(f).translate(g,t*.55,y))};for(let g=-i/2+1.4;g<i/2-1;g+=2.6)for(let y of[-e/2,e/2])p(g,y,0,n&&g<-i/2+3);return p(-i/2,0,Math.PI/2,n),Hi(c)}var MS=[.93,.74,.12,0],v0=[.3,.26,.24,2],SS=()=>Hi([Dt(.118,.92,.028,0,.34,0,pS),Dt(.122,.165,.032,0,.72,0,mS)]),bS=()=>{let i=[Dt(4.6,.16,.16,0,8.3,0,v0)];for(let e of[-1.75,1.75])i.push(Wt(.15,.11,9.6,-.6,v0,9).translate(e,0,0));for(let e of[-2.15,0,2.15])i.push(Wt(.05,.06,.5,7.72,[.42,.33,.3,0],8).translate(e,0,0));return Hi(i)},x0=i=>{let e=[Wt(.03,.03,2.85,-.4,ea,10)];if(i==="limit")e.push(ou(.36,2.05,.04,yo),ou(.275,2.05,.052,zi),Dt(.22,.045,.012,0,2.05,.058,au)),e.push(Dt(.4,.4,.02,0,0,0,zi).rotateZ(Math.PI/4).translate(0,1.32,.04),Dt(.3,.3,.02,0,0,0,MS).rotateZ(Math.PI/4).translate(0,1.32,.052));else{let t=[.2,.21,.23,0],n=[.05,.055,.06,0],s=[.42,.43,.4,0];e.length=0;for(let r of[-.85,.85])e.push(Wt(.06,.06,2.2,-.4,ea,10).translate(r,0,0));e.push(Dt(3,1.25,.14,0,2.38,0,t),Dt(2.76,.2,.02,0,2.82,.075,s),Dt(1.98,.46,.02,-.38,2.38,.075,n),Dt(.56,.46,.02,1.02,2.38,.075,n),Dt(2.76,.22,.02,0,1.94,.075,[.24,.25,.27,0])),e.push(Dt(.34,.46,.26,.85,.42,.02,ls),Wt(.012,.012,.28,3,ea,6).translate(-.82,0,0),Wt(.016,.016,.16,3,ea,6).translate(.72,0,0),Dt(.09,.09,.09,.72,3.2,0,ls))}return Hi(e)},Md=i=>{let e=new Ha(1,i),t=e.attributes.position,n=Xn();for(let r=0;r<t.count;r++){n.fromBufferAttribute(t,r);let a=1+.16*Math.sin(n.x*3.1+1.3)*Math.sin(n.y*2.3+.4)+.12*Math.sin(n.z*4.3+n.x*1.7);t.setXYZ(r,n.x*a,n.y*a,n.z*a)}let s=e.attributes.normal;for(let r=0;r<t.count;r++)n.fromBufferAttribute(t,r).normalize(),s.setXYZ(r,n.x,n.y,n.z);return e},wS=()=>Hi([Wt(.055,.04,10.2,-.3,ea,8),Dt(1.2,.04,.04,0,9.4,0,ls),Wt(.06,.06,.16,9.42,au,8).translate(-.58,0,0),Dt(.05,.26,.3,.58,9.55,0,zi),Dt(.62,.5,.05,0,2.5,.12,[.1,.12,.2,0]),Dt(.4,.5,.24,0,1.6,.14,ls)]);function ES(i,e,t,n,s,r){let a=yd(4711),o=[],l=e.s0+(e.n-4)*e.step;for(let L of(i.extra||{}).posts||[])if(L>e.s0+6&&L<l)for(let b of[-1,1])o.push(n(L,b*3.41,-.02,b>0?0:Math.PI,(a()-.5)*.07));s(SS(),o),s(x0("limit"),[n(372,5.4,0,0,.02)]),s(x0("board"),[n(228,9.5,0,0,0)]);let c=[hr(Md(0),m0),hr(Md(1),m0)],h=new ct,d=Xn(0,1,0),u=new Map,p=r.children.length;for(let[L,b,D,N,F,U,G,B,J]of gm(i,e,Ae.PAL[0].sun.clone().normalize())){let O=Math.floor(J/80)*2+(N>.085?1:0);u.has(O)||u.set(O,[]),u.get(O).push(new Ze().compose(Xn(L,b+N*(.86-G),D),h.setFromAxisAngle(d,F),Xn(N*U,N*G,N*B)))}for(let[L,b]of u)s(c[L&1],b),r.children[r.children.length-1].userData.from=Math.floor(L/2)*80;let g=r.children.slice(p);r.userData.tick=L=>{for(let b of g)b.visible=b.userData.from>L-110&&b.userData.from<L+300};let y=i.extra||{};for(let L of y.mast||[])s(wS(),[n(L.s,L.d,0,.6,0)]);let f=[],m=[],x=L=>15+2.5*Math.sin(L*.011),S=[];for(let L=938;L<1570;L+=4)f.push(n(L,x(L),0,0,(a()-.5)*.08)),S.push([L,x(L)]);s(Wt(.045,.04,1.35,-.3,xd,7),f);for(let L=0;L<S.length-1;L++)for(let b of[.34,.66,.98]){let D=e.at(S[L][0],S[L][1],b,Xn()),N=e.at(S[L+1][0],S[L+1][1],b,Xn());m.push(D.x,D.y,D.z,N.x,N.y,N.z)}let M=(y.towers||[]).map(L=>{let b=Math.abs(L.d)<11?L.d<0?-11.5:11.5:L.d;return Math.abs(b)<168&&L.s>e.s0+6&&L.s<l?e.at(L.s,b,0,Xn()):Xn(L.x,L.y,L.z)}),T=[],w=new ct,v=1.17,_=1.6,E=Xn(v,_,v);M.forEach((L,b)=>{let D=M[Math.max(0,b-1)],N=M[Math.min(M.length-1,b+1)];L.yaw=Math.atan2(N.x-D.x,N.z-D.z),T.push(new Ze().compose(L,w.setFromEuler(new un(0,L.yaw,0)),E))}),s(bS(),T);for(let L=0;L<M.length-1;L++)for(let b of[-2.15,0,2.15]){let D=G=>Xn(G.x+b*v*Math.cos(G.yaw),G.y+7.72*_,G.z-b*v*Math.sin(G.yaw)),N=D(M[L]),F=D(M[L+1]),U=N.distanceTo(F)*.022;for(let G=0;G<12;G++)for(let B of[G,G+1]){let J=B/12,O=N.clone().lerp(F,J);m.push(O.x,O.y-4*J*(1-J)*U,O.z)}}let R=new _t;R.setAttribute("position",new dt(m,3));let P=new _s(R,new lt({vertexShader:mo,fragmentShader:go,uniforms:{...t},transparent:!0,depthWrite:!1}));return P.frustumCulled=!1,r.add(P),r}function y0(i,e,t){let n=new pn,s=yd(77+e.k*991),r=_0(t),a=Xn(),o=e.s0+4,l=e.s0+(e.n-4)*e.step,c=(f,m,x=0,S=0,M=0)=>(e.at(f,m,x,a),new Ze().compose(a,new ct().setFromEuler(new un(0,S-e.path(f).th,0)).multiply(new ct().setFromAxisAngle(Xn(0,0,1),M)),Xn(1,1,1))),h=(f,m)=>{if(!m.length)return;let x=new Ca(f,r,m.length);m.forEach((S,M)=>x.setMatrixAt(M,S)),x.frustumCulled=!1,n.add(x)},d=(f,m,x)=>{for(let S=Math.ceil(o/f)*f+m;S<l;S+=f)x(S,i.edges(S))};if(ss)return ES(i,e,t,c,h,n);if(en)return f0({W:i,S:e,U:t,at:c,put:h,group:n,random:yd,tools:{tube:Wt,box:Dt,merge:Hi,paint:hr,roundStone:Md}});let u=[],p=[],g=[],y=[];if(e.k<2?(d(43,12,(f,m)=>u.push(c(f,e.k===0?Math.max(m[1],2.6)+2.15:Math.min(m[0],-2.9)-1.7))),d(20.5,0,(f,m)=>{let x=(s()-.5)*2;p.push(c(f+x,Math.max(m[1],2.5)+.85+s()*.25,0,0,-.1-s()*.1),c(f+6+x,Math.min(m[0],-2.6)-.95-s()*.3,0,0,.13+s()*.13))})):(d(25,0,(f,m)=>{s()>.55&&p.push(c(f+s()*6,Math.min(i.edges(f)[0],-2.6)-1.5,0,0,.05+s()*.16))}),d(12.5,0,(f,m)=>{g.push(c(f,Math.max(m[1],2.8)+.95,0,0,(s()-.5)*.02)),y.push(c(f+4,Math.min(m[0],-2.8)-1.05,0,0,(s()-.5)*.03))})),h(xS(e.k===0?-1:1),u),h(_S(),p),h(g0(!1),g),h(g0(!0),y),e.k===0){let f=[],m=[],x=[];for(let M=-40;M<l;M+=46){let T=33+3*Math.sin(M*.02);f.push(c(M,T)),m.push(e.at(M,T,6.75,Xn()))}h(Hi([Wt(.11,.08,7.4,-.4,xd,9),Dt(1.5,.1,.1,0,6.7,0,xd),Wt(.03,.03,.16,6.75,_d,6).translate(-.65,0,0),Wt(.03,.03,.16,6.75,_d,6).translate(.65,0,0)]),f);for(let M=0;M<m.length-1;M++)for(let T of[-.65,.65])for(let w=0;w<8;w++)for(let v of[w,w+1]){let _=v/8,E=m[M].clone().lerp(m[M+1],_);x.push(E.x+T,E.y+.12-4*_*(1-_)*.9,E.z)}let S=new _t;S.setAttribute("position",new dt(x,3)),n.add(new _s(S,new lt({vertexShader:mo,fragmentShader:go,uniforms:{...t},transparent:!0,depthWrite:!1})))}for(let[f,m,x,S,M,T,w,v]of Xh[e.k])h(yS(M,T,w,v),[c(f,m,-.12,S)]);return n}function M0(i,e,t,n,s){let r=new pn,a=i.edges(n),o=a[0]-1.3,l=a[1]+1.3,c=l-o,h=_0(t),d=Wt(.06,.06,4.6,-.3,yo,12);for(let m of[o,l]){let x=new pt(d,h);e.at(n,m,0,x.position),r.add(x)}let u=document.createElement("canvas");u.width=1024,u.height=160;let p=u.getContext("2d"),g=new La(u);g.anisotropy=8;let y=()=>{p.fillStyle="#b3202a",p.fillRect(0,0,1024,160),p.fillStyle="#f3f6fa",p.font='700 118px "Barlow Condensed","Arial Narrow",Arial,sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillText(Le(s),512,86);for(let m=0;m<6;m++)for(let x=0;x<4;x++)(m+x)%2&&(p.fillRect(m*27,x*40,27,40),p.fillRect(1024-(m+1)*27,x*40,27,40));g.needsUpdate=!0};y();let f=new pt(new es(c,c*.155,40,1),new lt({vertexShader:Bm,fragmentShader:zm,uniforms:{...t,uFl:{value:g}},side:Kt}));return e.at(n,(o+l)/2,3.85,f.position),f.rotation.y=-e.path(n).th,r.add(f),r.userData.relabel=y,r}var TS=gt+`
attribute vec4 aI, aJ, aK; // foot + size | picture (x, y, w, h) | ground slope x, z, phase, width
varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.1 + aK.z * 40.) * .6 + sin(uTime * 5.3 + aK.z * 90.) * .4; q.x += sway * (.006 + .010 * uAtm.z) * q.y * q.y;
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .12; // a little towards the viewer, so snow bumps do not cut it
  vW = w; float u = fract(aK.z * 7.3) < .5 ? position.x + .5 : .5 - position.x; vUv = aJ.xy + vec2(u, position.y) * aJ.zw; vFade = smoothstep(260., 170., D) * smoothstep(1.2, 2.6, D); vTone = .84 + .32 * fract(aK.z * 13.1);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,AS=gt+Xr+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard;
  vec3 c = lin(t.rgb) * lin(uNearSnow) * 1.12 * vTone; gl_FragColor = vec4(FIN(c, vW, length(vW - uCam)), 1.); }`,RS=gt+Wh+`
attribute vec4 aI, aJ, aK, aL; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.3 + aK.z * 40. + aI.x * .35) * .6 + sin(uTime * 5.9 + aK.z * 90.) * .4; q.x += (sway * (.010 + .025 * uAtm.z)) * q.y * (aL.w > .5 ? 1. : q.y * .06);
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .10;
  vW = w; vUv = aJ.xy + vec2(position.x + .5, position.y) * aJ.zw; vFade = smoothstep(aL.z, aL.z * .72, D) * smoothstep(1., 2.2, D);
  vec3 F = sideAt(aL.x, aL.y); vC = (aL.w < 0. ? vec3(.92, 1., 1.06) * -aL.w : mix(vec3(1.), clamp(F / vec3(.57, .35, .155), .25, 1.7), aL.w)) * (.86 + .28 * fract(aK.z * 13.1)) * 1.4;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,CS=gt+Xr+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard; gl_FragColor = vec4(lin(t.rgb) * vC, 0.); }`,PS=i=>()=>(i=i*16807%2147483647)/2147483647,Sd=(i,e)=>[i*512,e*256,512,256],LS={scrub:[[0,0],[1,0],[2,0],[3,0]].map(i=>[...Sd(...i),1.7,.85]),heather:[[0,1],[1,1],[2,1],[3,1]].map(i=>[...Sd(...i),1.4,.7]),straw:[[0,2],[1,2],[2,2],[3,2]].map(i=>[...Sd(...i),1.2,.6]),belt:[[0,768,1024,256,3.4,.85],[1024,768,1024,256,3.4,.85]],birch:[0,1,2,3].map(i=>[i*512,1024,512,512,2.4,2.4])},IS={tuft:[0,1,2,3].map(i=>[i*512,0,512,256,1.3,.65]),sward:[0,1].map(i=>[i*1024,256,1024,256,3.4,.85]),poplar:[0,1,2,3].map(i=>[i*512,512,512,512,9,9]),bush:[0,1,2].map(i=>[i*512,1024,512,512,2.4,2.4]),scrub:[0,1].map(i=>[1536,1024+i*256,512,256,1.7,.85])},DS={tuft:110,sward:230,scrub:700,bush:700,poplar:1200},NS={scrub:.62,bush:.6,poplar:.5},FS=({ot:i,otData:e})=>(t,n)=>{let s=Math.min(Math.max(Math.round((t-i.t0)/i.dt),0),i.n-1),r=Math.round((n-i.d0)/i.dd);return r<0||r>=i.m?0:e[s*i.m+r]/255};function S0(i,e,t,n,s){let r=PS(131+e.k*77),a=[],o=new H,l=new H,c=new H,h=2048,d=1536,u=e.s0+2,p=e.s0+(e.n-4)*e.step,g=(T,w,v,_,E=.02)=>{let R=(en?IS:LS)[T],P=R[r()*R.length|0];e.at(w,v,-E*_,o),e.at(w,v-.6,0,l),e.at(w,v+.6,0,c);let L=e.path(w).th,b=(c.y-l.y)/1.2;e.at(w-.6,v,0,l),e.at(w+.6,v,0,c);let D=(c.y-l.y)/1.2,N=Math.cos(L),F=Math.sin(L);a.push([w,o.x,o.y,o.z,P[5]*_,P[0]/h,(P[1]+P[3])/d,P[2]/h,-P[3]/d,b*N+D*F,b*F-D*N,r(),P[4]*_,w,v,DS[T],T==="tuft"||T==="sward"?.8:-NS[T]])},y=(T,w,v,_)=>{for(let E=u;E<p;E+=T)for(let R=w;R<v;R+=T){let P=E+r()*T,L=R+r()*T;_(P,L,pm(e.k,P,L),r())}};if(en){let T=FS(i.meta.grass),w=xn?.6:1,v=(_,E,R,P)=>{for(let L of[-1,1])for(let b=u;b<p;b+=_)for(let D=E;D<R;D+=_){let N=b+r()*_,F=L*(D+r()*_);P(N,F,T(N,F)*w,r())}};v(.8,4.75,9,(_,E,R,P)=>P<R*.62&&g("tuft",_,E,.42+r()*.45,.05)),v(1.2,9,22,(_,E,R,P)=>P<R*.55&&g(r()<.45?"sward":"tuft",_,E,.5+r()*.45,.06)),v(2.3,22,58,(_,E,R,P)=>P<R*.5&&g("sward",_,E,.75+r()*.5,.07));for(let[_,E,R,P]of(i.extra||{}).plants||[])g(_,E,R,P,.03)}else if(e.k===0){y(1.25,8,52,(T,w,[v,_],E)=>{E<v*.78?g(r()<.8?"straw":"heather",T,w,.62+r()*.75):E<_*.16&&g("heather",T,w,.6+r()*.5,.06)}),y(1.5,-84,-11,(T,w,[v,_],E)=>{E<v*.8?g(r()<.3?"scrub":"heather",T,w,.7+r()*.6):E<_*.14&&g("heather",T,w,.55+r()*.5,.06)});for(let T=u;T<p;T+=9)r()<.16&&g("birch",T,-(9+r()*34),.55+r()*.45),r()<.1&&g("birch",T,14+r()*30,.5+r()*.4)}else if(e.k===1){y(1.55,8,50,(T,w,[v,_],E)=>{E<v*.95?g(r()<.55?"belt":"scrub",T,w,.72+r()*.5):E<_*.3&&g(r()<.4?"scrub":"heather",T,w,.5+r()*.5,.07)}),y(1.7,-72,-8.5,(T,w,[,v],_)=>{_<v*.26&&g(r()<.25?"scrub":"heather",T,w,.55+r()*.6,.07)});for(let T=u;T<p;T+=8)r()<.34&&g("birch",T,15+r()*46,.6+r()*.6),r()<.12&&g("birch",T,-(12+r()*40),.5+r()*.4)}else{y(1.7,-70,70,(T,w,[,v],_)=>{Math.abs(w)>8&&_<v*.24&&g(r()<.4?"scrub":"heather",T,w,.55+r()*.65,.05)});for(let T=u;T<p;T+=8)r()<.24&&g("birch",T,(r()<.55?1:-1)*(8+r()*34),.5+r()*.5)}let f=40,m=[],x=new pn,S={value:0},M=new lt({vertexShader:en?RS:TS,fragmentShader:en?CS:AS,uniforms:{...t,uPl:{value:n},uFrame:S,...en?Wc(i.meta,s):null},side:Kt});for(let T of a)(m[Math.floor((T[0]-e.s0)/f)]??=[]).push(T);return m.forEach((T,w)=>{T.sort((R,P)=>R[0]-P[0]);let v=T.length,_=new Ys;_.setAttribute("position",new dt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),_.setIndex([0,1,2,0,2,3]),_.instanceCount=v,[["aI",1],["aJ",5],["aK",9],...en?[["aL",13]]:[]].forEach(([R,P])=>_.setAttribute(R,new Ii(Float32Array.from({length:v*4},(L,b)=>T[b>>2][P+(b&3)]),4)));let E=new pt(_,M);E.frustumCulled=!1,E.renderOrder=1+w*.01,E.userData.s=e.s0+w*f,x.add(E)}),{group:x,count:a.length,update(T){S.value=(S.value+1)%1024;for(let w of x.children)w.visible=w.userData.s+f>T+1&&w.userData.s<T+(en?900:262)}}}var qt=null,na,ta=null,Mo=!0,bd=null,b0=4,wd=48e3;function w0(){let i=b0*wd,e=new Float32Array(i),t=wd*.2,n=0;for(let s=0;s<i;s++)n=n*.6+(Math.random()*2-1)*.4,e[s]=n;for(let s=0;s<t;s++){let r=s/t;e[s]=e[s]*r+e[i-t+s]*(1-r)}bd=e}var lu=null;function cu(i,e,t,n){lu||(lu=qt.createBuffer(1,bd.length,wd),lu.copyToChannel(bd,0));let s=lu,r=qt.createBufferSource(),a=qt.createBiquadFilter(),o=qt.createGain();return r.buffer=s,r.loop=!0,r.loopEnd=b0-.2,a.type=i,a.frequency.value=e,a.Q.value=t,o.gain.value=0,r.connect(a).connect(o).connect(na),r.start(0,n),{filter:a,gain:o}}function So(i,e,t,n,s,r,a=0){if(!qt)return;let o=qt.createOscillator(),l=qt.createGain(),c=qt.currentTime+a;o.type=i,o.frequency.setValueAtTime(e,c),t!==e&&o.frequency.exponentialRampToValueAtTime(t,c+r*.6),l.gain.setValueAtTime(0,c),l.gain.linearRampToValueAtTime(n,c+s),l.gain.exponentialRampToValueAtTime(.001,c+r),o.connect(l).connect(na),o.start(c),o.stop(c+r+.1)}var Dn={start(){if(qt){qt.resume();return}try{qt=new(window.AudioContext||window.webkitAudioContext),na=qt.createGain(),na.gain.value=Mo?.8:0;let i=qt.createDynamicsCompressor();i.threshold.value=-9,i.knee.value=9,i.ratio.value=12,i.attack.value=.003,i.release.value=.2,na.connect(i).connect(qt.destination),ta={wind:cu("lowpass",300,.3,0),roll:cu("bandpass",180,.8,.9),grit:cu("bandpass",900,1.2,1.7),hiss:cu("highpass",2600,.4,2.6)}}catch{qt=null}},wake(){qt?.state==="suspended"&&!document.hidden&&qt.resume()},toggle(){return Mo=!Mo,qt&&na.gain.setTargetAtTime(Mo?.8:0,qt.currentTime,.05),Mo},quiet(){if(qt)for(let i of Object.values(ta))i.gain.gain.setTargetAtTime(0,qt.currentTime,.1)},sleep(i){qt&&(i?(Dn.quiet(),setTimeout(()=>document.hidden&&qt.suspend(),250)):qt.resume())},update({v:i,snow:e,wind:t,brake:n,fall:s,on:r}){if(!qt)return;let a=qt.currentTime,o=i/18,l=s>0?0:1,c=.75+.25*Math.sin(a*.7)*Math.sin(a*1.9),h=(d,u,p,g=.1)=>{d.gain.gain.setTargetAtTime(r?u:0,a,g),p&&d.filter.frequency.setTargetAtTime(p,a,g)};h(ta.wind,(.03+t*.08+o*o*.12)*c,230+t*150+o*230+50*Math.sin(a*.9),.3),h(ta.roll,o*(1-e)*.42*l,90+o*170),h(ta.grit,o*(1-e)*.045*l,450+o*700),h(ta.hiss,(o*e*.11+n*o*.16)*l+(s>0?o*.2:0))},beep(i){So("sine",i?880:520,i?880:520,.22,.01,i?.5:.18)},knock(){So("triangle",420,170,.34,.002,.09),So("triangle",300,120,.2,.002,.11,.07)},thud(){So("sine",130,38,.6,.004,.35)},win(){[523,659,784].forEach((i,e)=>So("triangle",i,i,.18,.02,.7,e*.13))}};var st=i=>document.getElementById(i),US=["load","menu","pause","end","maps","board","room"],E0=i=>ao()||st(i).focus({preventScroll:!0});function T0(){let i={},e=[0,0,0],t="",n=!1,s=null,r=0,a=0,o=0;for(let[d,u]of[["go","start"],["resume","resume"],["again","again"],["snd","mute"],["maps1","maps"],["maps2","maps"],["bp","pause"],["again2","again"],["maps3","maps"]])st(d).addEventListener("click",p=>{i[u]?.(),p.currentTarget.blur()});st("retry").addEventListener("click",()=>location.reload());let l={on(d,u){i[d]=u},progress(d){d=Math.min(1,d),st("bar").style.width=Math.round(d*100)+"%",st("pct").textContent=Le("load",Math.round(d*100))},fail(d=""){st("pct").textContent=Le(d?"fail_"+d:"fail"),st("retry").hidden=!d},show(d){clearTimeout(r),clearTimeout(a);let u=st("load"),p=d==="menu"&&!u.hidden;for(let g of US)st(g).hidden=g!==d;document.documentElement.dataset.scr=d,u.classList.toggle("out",p),p&&(u.hidden=!1,a=setTimeout(()=>u.hidden=!0,700)),st("hud").hidden=["load","menu","maps","board","room"].includes(d),st("bl").hidden=d==="end"||d==="pause",d==="menu"&&E0("go")},choose(){for(let d of Object.keys(er)){let u=parseFloat(Et.get("best."+d))||d==="no"&&parseFloat(Et.get("best"))||null;st("b-"+d).dataset.best=u?Wn(u):""}c(),l.show("maps")},best(d){s=d,st("best").textContent=d?Le("best",Wn(d)):""},mute(d){n=!d,st("snd").textContent=Le(d?"son":"soff"),st("snd").setAttribute("aria-pressed",String(!d))},toast(d){let u=st("toast");u.textContent=d,u.classList.add("on"),clearTimeout(o),o=setTimeout(()=>u.classList.remove("on"),1300)},count(d){if(d===t)return;t=d;let u=st("count");u.textContent=d,u.classList.remove("pop"),u.offsetWidth,d&&u.classList.add("pop")},hud(d){let u=Math.max(0,d.time),p=d.deep>.1?"deep":d.snow>.5?"ice":"grip",g=(y,f)=>{let m=st(y);m.textContent!==f&&(m.textContent=f)};g("time",Wn(u)),st("time").classList.toggle("low",u<12),g("spd",String(Math.round(d.v))),g("grip",Le(p==="deep"&&en?"h3deep":p)),g("bu",Le(d.push?"b_push":"b_tuck")),st("grip").className=p,g("where",Le(d.scene)+(d.gust>.45?" \xB7 "+Le("gust"):"")),st("fill").style.width=Math.min(100,Math.max(0,d.s*100)).toFixed(1)+"%";for(let y=0;y<3;y++){let f=st("gm"+y),m=d.others[y];f.hidden=!m,m&&(f.style.left=Math.min(100,Math.max(0,m.s*100)).toFixed(1)+"%")}if(st("gap").hidden=!d.gap,d.gap){let y=Math.round(d.gap.by*10)/10;g("gap",`${d.gap.rank?d.gap.rank.join("/")+"  ":""}${d.gap.name} ${y>0?"+":y<0?"\u2212":""}${Wn(Math.abs(y))}`),st("gap").className=y>0?"late":""}["j1","j2"].forEach((y,f)=>{st(y).hidden=d.joins[f]===void 0,d.joins[f]!==void 0&&(st(y).style.left=d.joins[f]*100+"%")})},tags(d){let u=[];for(let p of d){let g=st("tag"+p.i);if(g.style.opacity=p.on.toFixed(2),!(p.on>0))continue;let y=p.x*innerWidth,f=(e[p.i]||=g.firstChild.offsetWidth)/2+3,m=p.y*innerHeight;for(let x of u)Math.abs(x.x-y)<x.w+f&&Math.abs(x.y-m)<19&&(m=x.y-19);u.push({x:y,y:m,w:f}),g.style.transform=`translate(${y.toFixed(1)}px,${m.toFixed(1)}px)`}},along(d){for(let u=0;u<3;u++){let p=st("tag"+u);p.firstChild.textContent=d[u]?.name||"",e[u]=0,p.style.opacity=0;for(let g of[p,st("gm"+u)])g.style.setProperty("--c",d[u]?.css||"#8fcaff")}},async share(d,u){try{navigator.share&&matchMedia("(pointer:coarse)").matches?await navigator.share({title:Le("title"),text:d,url:u}):(await navigator.clipboard.writeText(`${d} ${u}`),l.toast(Le("shared")))}catch{}},meter(d){st("olc").textContent=d},end(d,u){st("etitle").textContent=Le(d.ok?d.rec?"rec":"done":"late"),st("ebig").textContent=d.ok?Le("sec",Wn(d.t,2)):Le("left",Math.round(d.left)),st("e1").textContent=Math.round(d.avg)+" "+Le("kmh"),st("e2").textContent=String(d.falls),st("e3").textContent=Le("pc",Math.round(d.snow*100)),st("e4").textContent=d.best?Le("sec",Wn(d.best,2)):"\u2013",r=setTimeout(()=>{if(u)return u();l.show("end"),E0("again")},d.ok?1100:300)}},c=()=>{document.documentElement.lang=lo(),document.title=Le("title")+(ro?" \xB7 "+Le(Ae.id+"_name"):"");for(let d of document.querySelectorAll("[data-t]"))d.textContent=Le(d.dataset.t.replace("@",Ae.id+"_"),Ae.LIMIT);for(let d of document.querySelectorAll("[data-best]"))d.textContent=d.dataset.best?Le("bestm",d.dataset.best):Le("nobest");st("bp").ariaLabel=Le("pause"),st("bu").textContent=Le("b_push"),st("how1").textContent=Le(Hc()?"how1r":"how1");for(let d of["side","side2"])st(d).textContent=Le("side"+ +Hc());for(let d of["full","full2"])st(d).textContent=Le(rs.on?"full1":"full"),st(d).hidden=jp;l.mute(!n),l.best(s)};c();for(let d of["side","side2"])st(d).addEventListener("click",()=>{Kp(),c()});let h=d=>st("inst").classList.toggle("on",d);for(let d of["full","full2"])st(d).addEventListener("click",()=>{if(!rs.can)return h(!0);Et.set("tam",rs.on?0:1),rs.set(!rs.on)});st("instok").addEventListener("click",()=>h(!1));for(let d of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(d,c);for(let d of["lang","lang2"])st(d).addEventListener("click",u=>{im(lo()==="tr"?"en":"tr"),c(),i.lang?.(),u.currentTarget.blur()});return st("time").textContent=Wn(Ae.LIMIT),l}var bo=i=>document.getElementById(i);function A0(i){let e=bo("pad"),t=bo("knob"),n=bo("hold"),s=bo("bu"),r=bo("bd"),a=null,o=0,l=0,c=null,h=()=>tt(innerWidth*.075,46,74);function d(m){let x=h(),S=m-o;Math.abs(S)>x*1.35&&(o=m-Math.sign(S)*x*1.35,S=m-o);let M=tt(S/x,-1,1),T=Math.max(0,Math.abs(M)-.06)/.94,w=T**1.25;i.r=M>0?w:0,i.l=M<0?w:0,t.style.setProperty("--x",(M*x*.8).toFixed(1)+"px")}function u(){a=null,i.l=i.r=0,t.classList.remove("on")}e.addEventListener("pointerdown",m=>{m.preventDefault(),a=m.pointerId,o=m.clientX;let x=e.getBoundingClientRect();t.style.left=m.clientX-x.left+"px",t.style.top=m.clientY-x.top+"px",t.classList.add("on"),f(e,m),d(m.clientX),++l>6&&e.classList.add("known")}),e.addEventListener("pointermove",m=>m.pointerId===a&&d(m.clientX));let p=(m,x)=>{let S=m.getBoundingClientRect();return Math.hypot(x.clientX-S.left-S.width/2,x.clientY-S.top-S.height/2)/(S.width/2)};function g(m){i.u=m===s?1:0,i.d=m===r?1:0,s.classList.toggle("on",m===s),r.classList.toggle("on",m===r)}let y=m=>g(p(r,m)<1.9&&p(r,m)<p(s,m)?r:s);n.addEventListener("pointerdown",m=>{m.preventDefault(),c=m.pointerId,f(n,m),y(m)}),n.addEventListener("pointermove",m=>m.pointerId===c&&y(m));function f(m,x){try{m.setPointerCapture(x.pointerId)}catch{}}for(let[m,x,S]of[[e,()=>a,u],[n,()=>c,()=>{c=null,g(null)}]]){for(let M of["pointerup","pointercancel","lostpointercapture"])m.addEventListener(M,T=>T.pointerId===x()&&S());m.addEventListener("touchstart",M=>M.cancelable&&M.preventDefault(),{passive:!1}),m.addEventListener("contextmenu",M=>M.preventDefault())}return{release(){u(),c=null,g(null)}}}var nn=H,Ld=window.__dbgMode|0,OS=1/180,Eo=Ae.PAL,O0=document.getElementById("c"),Nt=T0(),Mi=new Un(36,1,.12,Ae.far||9e3),hu=new Ln,Fd=new Ln,ln,ft,tn,us,ge,dr,on,Wi,Id,ra,yn,En,fu=[],k0=[],zn=null,Si,Is,Yt;async function kS(){let i=await nm(x=>Nt.progress(x*.9))?.9:0,e=0,t=25,n=0,s=()=>Nt.progress(n=Math.max(n,i+(1-i)*++e/Math.max(t,e)));ln=new Oc({canvas:O0,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1});{let x=ln.getContext();if(!x.getExtension("EXT_color_buffer_float")&&!x.getExtension("EXT_color_buffer_half_float"))throw new Error("no float render targets")}ln.autoClear=!1,ln.toneMapping=ri,Mt.enabled=!1,ln.outputColorSpace=Vs;let r=Math.min(_n.aniso,ln.capabilities.getMaxAnisotropy()),a=x=>({value:x});ft={uCam:a(new nn),uTime:a(0),uNoise:a(hm()),uPano:a(null),uSkyTop:a(new nn),uSkyMid:a(new nn),uSkyLow:a(new nn),uCloud:a(new nn),uLit:a(new nn),uShade:a(new nn),uNearSnow:a(new nn),uSun:a(new nn(0,1,0)),uAtm:a(new Je),uCl:a(new Je),uShear:a(0),uWarp:a(new nn),uBias:a(-.5)},wn&&(zn={rt:new zt(_n.shadow,_n.shadow,{minFilter:Tt,magFilter:Tt}),cam:new Nr(-1.75,1.75,1.75,-1.75,.2,26)},zn.rt.depthTexture=new Jn(_n.shadow,_n.shadow),zn.rt.depthTexture.minFilter=zn.rt.depthTexture.magFilter=Tt,Object.assign(ft,{uSunC:a(new nn(...Ae.sunC)),uSkyC:a(new nn(...Ae.skyC)),uSunK:a(1),tShadow:a(zn.rt.depthTexture),uShM:a(new Ze),uSh:a(new Je(25.8,3.5,.8,0))}));let o=async(x,S)=>{let M=new mn(await oo(x));return M.flipY=!1,M.generateMipmaps=!0,M.minFilter=Sn,M.anisotropy=r,S&&(M.wrapS=M.wrapT=Hn),M.needsUpdate=!0,s(),M};tn=await cm(),en&&(t=16+["yol","yrn","yan","rnk"].reduce((x,S)=>x+tn.meta[S].n,4)),us=lm(tn,{spray:(x,S)=>Xt.falling||Wi.emit(S?x*kt(.25,.8,Math.max(ge.snow,ge.deep)):x,S,ge,tn.scenes[nr(ge.s-hs.back)]),thud:()=>Dn.knock(),end:YS}),{G:ge,K:dr}=us,s(),Id=await _m(ft,r),hu.add(Id.mesh),Wi=Am(tn,ft),yn=Mm(ln,ft),En=Em(ln,pu,()=>{try{let x=JSON.parse(Et.get("kalite."+Ae.id)||"null");x&&Math.abs(x.px/G0()-1)<.12&&En.restore(x)}catch{}});let l=async(x,S)=>R0(x,S.n,s,r),{meta:c}=tn,h=null;if(en){let[x,S,M,T,w]=[await l("yol",c.yol),await l("yrn",c.yrn),await l("ince",{n:4}),await l("yan",c.yan),await l("rnk",c.rnk)];h={light:T,colour:w},ra=td(tn,ft,$h(ln),{light:x,colour:S,fine:M},h)}else ra=td(tn,ft,$h(ln),await R0("yol",c.tiles,s,r));s();let d=await o("rock.jpg",!0),u=await Promise.all(Ae.photos.map(x=>o(Ae.dir+x))),p=Ae.photoLimit,g=en?await o(Ae.dir+"uzak.webp"):null,y=en?await o(Ae.dir+"ucurum.webp"):null,f=wn&&!en?null:await o(Ae.dir+"bitki.webp"),m=tn.scenes.length-1;tn.scenes.forEach((x,S)=>{let M=ra.scenes[S].group,T=x.cam||{x:0,y:0,z:0,yaw:0,hy:0,f:1,roll:0},w=g?rm(ft,Yh(x),g,y,tn.meta.uzak,tn.meta.ucurum):new pt(Yh(x),new lt({vertexShader:Im,fragmentShader:Dm,side:Kt,uniforms:{...ft,uRock:a(d),uPhoto:a(u[S]||null),uPC:a(new Je(T.x,T.y,T.z,T.yaw)),uPQ:a(new Je(T.hy,T.f,T.roll,(p?.[S]||0)/2048)),uScene:a(S)}}));w.frustumCulled=!1,w.renderOrder=3,fu[S]=f?S0(tn,x,ft,f,h):{group:new pn,update(){}},x.props=y0(tn,x,ft),M.add(w,x.props,fu[S].group),g&&M.add(am(ft,g,tn.meta.uzak,tn.meta.sea,x.meta.far.slice(3)));for(let[v,_,E]of[[Bn+9,"start",S===0],[ei,"finish",S===m]])if(E){let R=M0(tn,x,ft,v,_);k0.push(R),M.add(R)}M.add(zS(x)),M.visible=!1,hu.add(M)}),on=await Hm(x=>o(x),ft),Xt.use(on.falls,tn.edges),Fd.add(on.group),Si=[0,1,2].map(()=>Wm(on,tn)),hu.add(on.shadow,...Si.map(x=>x.shadow),Wi.tracks),w0();for(let x of[...u,d])ln.initTexture(x)}var BS=new Set(["yrn","rnk"]);async function R0(i,e,t,n){let s=Ae.roadFile||"jpg",r=ln.getContext(),a=r.TEXTURE_2D_ARRAY,[o,l]=s==="webp"&&!BS.has(i)?[r.R8,r.RED]:[r.RGBA8,r.RGBA],c=r.createTexture(),h=()=>ln.state.bindTexture(a,c);for(let u=0;u<e;u++){let p=await oo(`${Ae.dir}${i}${String(u).padStart(2,"0")}.${s}`);h(),u||r.texStorage3D(a,Math.floor(Math.log2(Math.max(p.width,p.height)))+1,o,p.width,p.height,e),r.texSubImage3D(a,0,0,0,u,p.width,p.height,1,l,r.UNSIGNED_BYTE,p),p.close(),t()}r.generateMipmap(a);for(let[u,p]of[[r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR],[r.TEXTURE_MAG_FILTER,r.LINEAR],[r.TEXTURE_WRAP_S,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE],[r.TEXTURE_WRAP_T,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE]])r.texParameteri(a,u,p);let d=r.getExtension("EXT_texture_filter_anisotropic");return d&&r.texParameterf(a,d.TEXTURE_MAX_ANISOTROPY_EXT,n),new qs(c)}function zS(i){let e=[-16,-11,-7,-4.5,-2.5,0,2.5,4.5,7,11,16],t=e.length,n=[],s=[],r=[],a=new pn;for(let l=0;l<i.n;l++){let c=i.s0+l*i.step;for(let h of e)n.push(i.px[l]+h*Math.cos(i.th[l]),i.yr[l]+i.relAt(c,h)+i.bank(c,h),i.pz[l]+h*Math.sin(i.th[l])),s.push(c,h)}for(let l=0;l<i.n-1;l++)for(let c=0;c<t-1;c++){let h=l*t+c;r.push(h,h+1,h+t,h+1,h+t+1,h+t)}let o=new _t;return o.setAttribute("position",new dt(n,3)),o.setAttribute("aSD",new dt(s,2)),o.setIndex(r),i.shell=o,i.shellRow=(t-1)*6,i.layers=[],[.03,.08,.15,.24,.36,.52].forEach((l,c)=>{let h=new pt(o,new lt({vertexShader:Nm,fragmentShader:Fm,uniforms:{...ft,uH:{value:l}},transparent:!0,depthWrite:!1,side:Kt}));h.frustumCulled=!1,h.renderOrder=5+c,h.userData.k=Math.exp(-l*5.2),i.layers.push(h),a.add(h)}),a}function HS(i){let e=as.map(c=>St(c-45,c+45,i)),t=as.length>1&&e[1]>0?1:0,n=as.length?e[t]:0,s=Eo[t],r=Eo[Math.min(t+1,Eo.length-1)],a=c=>kt(s[c],r[c],n);for(let[c,h]of[["uSkyTop","top"],["uSkyMid","mid"],["uSkyLow","low"],["uCloud","cloud"],["uLit","lit"],["uShade","shade"],["uNearSnow","near"],["uSun","sun"]])ft[c].value.copy(s[h]).lerp(r[h],n);ft.uSun.value.normalize();let o=Math.max(0,...as.map(c=>Math.exp(-(((i-c+2)/34)**4)))),l=Math.max(0,...as.map(c=>Math.exp(-(((i-c)/80)**2))));return ft.uAtm.value.set(a("fog"),o*1.45+l*.022,Math.min(1.15,(a("drift")+l*.6)*(wn?.42+.8*ge.gust:1)),a("hide")),ft.uCl.value.set(...s.cl.map((c,h)=>kt(c,r.cl[h],n))),{flakes:a("flakes")+l*1300,wind:a("wind")+l*7}}var C0=new nn,Vi=new nn;function VS(i,e,t){let n=e.sunAt(ge.s);ft.uSunK.value+=(n-ft.uSunK.value)*Math.min(1,i>0?i*2:1);let s=ft.uSunK.value;ft.uNearSnow.value.set(kt(.5,.8,s),kt(.6,.79,s),kt(.74,.76,s));let r=Xt.falling?Xt.falling.w:0,a=1.75+.85*r;Ed.copy(Xt.at).y+=.9-.4*r,zn.cam.right!==a&&(Object.assign(zn.cam,{left:-a,right:a,top:a,bottom:-a}).updateProjectionMatrix(),ft.uSh.value.y=2*a),zn.cam.position.copy(Ed).addScaledVector(ft.uSun.value,12),zn.cam.up.set(0,1,0),zn.cam.lookAt(Ed),zn.cam.updateMatrixWorld(!0),ft.uShM.value.multiplyMatrices(zn.cam.projectionMatrix,zn.cam.matrixWorldInverse),ft.uSh.value.z=.55+.3*s;let o=on.mesh.material;if(on.mesh.material=on.depthMat,ln.setRenderTarget(zn.rt),ln.clear(),ln.render(Fd,zn.cam),on.mesh.material=o,yn.fog){let h=yn.fog.uniforms,d=e.path(t),u=Math.cos(d.th),p=Math.sin(d.th);e.at(t,hs.d,0,Td),e.at(t+8,hs.d,0,Ad),Ad.sub(Td).normalize(),Cs.set(u,0,p).cross(Ad).normalize(),Cs.y<0&&Cs.negate(),h.uPlane.value.set(Cs.x,Cs.y,Cs.z,-Cs.dot(Td)),h.uWind.value.set(u*Ae.windDir[0]+p*Ae.windDir[1],p*Ae.windDir[0]-u*Ae.windDir[1]),h.uFog.value.x=.13*(.5+.9*ge.gust)*Eo[0].drift}C0.copy(Mi.position).addScaledVector(ft.uSun.value,1e3),Vi.copy(C0).project(Mi);let l=Vi.z<1&&Math.abs(Vi.x)<1.15&&Math.abs(Vi.y)<1.15,c=Math.hypot(Vi.x,Vi.y*.6);Vi.set(Vi.x*.5+.5,Vi.y*.5+.5,l?.55*s*St(.16,.34,c):0)}var Xt=Qc(),{view:hs}=Xt,Ed=new nn,Td=new nn,Ad=new nn,Cs=new nn,Rd=new nn,wo=new nn,Cd=new nn,P0=new nn,ia=new nn,Ro=Xm(),L0=!1,cs=0,mu=0,ci=null,sa=null;function I0(i,e){sa={ride:i,name:e},!Yt?.racing&&(ge.mode==="menu"||ge.mode==="count")&&Ud()}function Ud(){sa&&(ci=sa.ride&&{name:sa.name,player:Zm(sa.ride,_i)}),sa=null,Si.forEach((i,e)=>i.be(!e&&ci?.player||null,ci?.name)),B0(ci?[ci]:[],[0,0,0,0])}function B0(i,e){yn.riders(i.length),Nt.along(i),on.mesh.material.uniforms.uTint.value.set(...e)}var GS=0,Ps=0,D0=-1,Od=null;function WS(i){let e=Xt.falling;if(e&&i>0){ia.copy(Xt.at).sub(P0).divideScalar(i),ia.length()>40&&ia.set(0,0,0);let t=Math.hypot(ia.x,ia.z),n=Math.max(ge.snow,ge.deep,.12),s=Xt.struck(ge),r=t*i*(2+13*n)+(s?10+44*n:0);Wi.scrape(Math.floor(r)+(Math.random()<r%1?1:0),on.touching(),ia,s?1.1:0,n),s&&(Dn.thud(),ge.shake=Math.max(ge.shake,.3))}P0.copy(Xt.at),Ps=e?St(.85,.995,ge.fall):Math.max(0,Ps-i/.8),Wi.veil(e?Ps:Ps*Ps,!!e)}function z0(i,e){if(wn){let t=ft.uSkyC.value,n=ft.uSunC.value,s=ft.uSun.value.y*ft.uSunK.value,r=kt(.42,1,e.snow);i.uGc.value.set((t.x+n.x*s)*r,(t.y+n.y*s)*r,(t.z+n.z*s)*r)}else{let t=ft.uNearSnow.value,n=kt(.8,.98,e.snow);i.uGc.value.set((t.x*n)**2.2,(t.y*n)**2.2,(t.z*n)**2.2)}}function qS(i,e){on.update(Xt.root,Xt.place(ge,i,ge.mode==="run"?dr.r-dr.l:0,e,Od),Xt.board);let t=!!Xt.falling;t&&!L0&&Ro.fell(ge.runT-ge.fall*_i,Xt.falling.no),L0=t,z0(on.mesh.material.uniforms,ge);{let n=i.path(ge.s).th,s=Math.sin(n),r=Math.cos(n),[a,o]=tn.edges(ge.s);Wi.roll(on.wheels,on.wheels.map(l=>{let c=l.x-Xt.at.x,h=l.z-Xt.at.z,d=ge.s+s*c-r*h,u=ge.d+r*c+s*h;return t||ge.mode==="menu"?0:u<a||u>o?1:tn.snowAt(d,u)}))}on.mesh.material.uniforms.uSnowy.value=Ae.snowy(ge.s,St),Xt.under(on.shadow.matrix,on.half()),on.shadow.matrixWorldNeedsUpdate=!0,WS(e)}function Ao(i,e=!1){let t=Xt.back(ge),n=ge.s-hs.back,s=nr(n),r=tn.scenes[s],a=HS(n);ra.scenes.forEach((l,c)=>{l.group.visible=c===s}),ra.scenes[s].update(n,Ae.view[s]),fu[s].update(n),r.props.userData.tick?.(ge.s),ft.uShear.value=r.m,r.warp?ft.uWarp.value.set(r.warp.u0,r.warp.c,r.warp.w):ft.uWarp.value.set(0,0,1);let o=tt(Math.floor((n-4-r.s0)/r.step),0,r.n-2);r.shell.setDrawRange(o*r.shellRow,Math.min(r.n-1-o,68)*r.shellRow);for(let l of r.layers)l.visible=l.userData.k*ft.uAtm.value.z>.055;us.setBack(hs.back),Xt.camera(Mi,ge,r,i,yn.width/yn.height,Od),qS(r,i);for(let l of Si)l.step(cs,ge,r,i,z0);if(Nt.tags(Si.map((l,c)=>{let h=l.player&&l.alpha>.05?St(6,13,l.ahead)*Math.min(1,l.alpha*1.6):0,d=Cs.set(l.head.x,l.head.y+.42,l.head.z).project(Mi);return{i:c,on:h,x:d.x*.5+.5,y:.5-d.y*.5,far:l.ahead}}).sort((l,c)=>l.far-c.far)),ft.uCam.value.copy(Mi.position),ft.uTime.value=ge.t,ft.uBias.value=Math.log2(yn.scale)-.35,(s!==D0||t)&&(yn.cut(),Rd.copy(Mi.position),D0=s),wn){let l=r.path(n).th,c=a.wind*(.8+.6*ge.gust),[h,d]=Ae.windDir;Cd.set(c*(Math.cos(l)*h+Math.sin(l)*d),-.25,c*(Math.sin(l)*h-Math.cos(l)*d))}else Cd.set(a.wind*(.8+.5*ge.gust),-.9,1.2);i>0?wo.copy(Mi.position).sub(Rd).divideScalar(i):wo.set(0,0,0),wo.length()>40&&wo.set(0,0,0),Rd.copy(Mi.position),Wi.update(i,Mi,wo,Cd,a.flakes),(!wn||GS++<3)&&Id.update(ln),wn&&VS(i,r,n),yn.render({cam:Mi,dt:i,shutter:OS,worldScene:hu,skater:{scene:Fd,mesh:on.mesh,parts:on.parts,loose:!!Xt.falling},others:Si.filter(l=>l.player),overlay:Wi.overlay,sunAt:wn?Vi:null,rehearse:e})}function pu(i=En.now[0],e=En.now[1]){let t=Math.min(_n.dpr,devicePixelRatio||1),n=Math.max(320,innerWidth)*t,s=Math.max(240,innerHeight)*t,r=i*Math.min(1,Math.sqrt(_n.px/(n*s)),ln.capabilities.maxTextureSize/Math.max(n,s));n=Math.round(n*r),s=Math.round(s*r),n!==yn.width||s!==yn.height?(ln.setPixelRatio(1),ln.setSize(n,s,!1),yn.resize(n,s,e),En.pause()):e!==yn.scale&&yn.setScale(e)}var N0=0;function Dd(){pu();let i=()=>ge.mode==="pause"&&!Vc();i()&&(Ao(0),clearTimeout(N0),N0=setTimeout(()=>{for(let e=0;e<12&&i();e++)Ao(0)},150))}var kd=null,H0=0,To=null;function Ls(i){!i&&Yt.inRoom||(Dn.start(),rs.can&&Et.get("tam")==="1"&&rs.set(!0),clearTimeout(H0),us.restart(),Xt.back(ge),Xt.motion.reset(ge),i?(ge.d=i.d,Si.forEach((e,t)=>e.be(i.others[t]?.player||null,i.others[t]?.name,i.others[t]?.tint,!0)),B0(i.others,i.tint)):Ud(),cs=mu=0,Ro.start(ge),Object.assign(Gi,{n:0,ms:0,slow:0,worst:0}),Wi.clear(),Ps=0,hs.d=.4,kd=null,Nt.show("hud"),yn.cut(),En.measure(9))}function uu(){if(!(ge.mode!=="run"&&ge.mode!=="count")){if(Yt.racing)return To.release(),Yt.show();kd=ge.mode,ge.mode="pause",To.release(),Nt.show("pause"),Dn.quiet()}}function XS(){let i=Dn.toggle();Nt.mute(i),Nt.toast(Le(i?"son":"soff"))}function Pd(){ge.mode==="pause"&&(Dn.start(),ge.mode=kd,En.pause(),En.measure(9),Nt.show("hud"))}var V0=()=>parseFloat(Et.get("best."+Ae.id))||Ae.id==="no"&&parseFloat(Et.get("best"))||null,G0=()=>Math.round(innerWidth*innerHeight*(devicePixelRatio||1)**2);function YS(i){Et.set("kalite."+Ae.id,JSON.stringify({...En.state,px:G0()}));let e=V0(),t=i.ok&&(!e||i.t<e);t&&Et.set("best."+Ae.id,i.t),i.ok&&Dn.win(),Jp&&Nt.meter($S()),Nt.end({...i,rec:t,best:t?i.t:e},Yt.racing&&Yt.show),Yt.racing?Yt.finish(i):ci&&(mu=(i.ok?i.t:ge.runT)-(i.ok?ci.player.total:ci.player.when(ge.s))),Is.done(i,i.ok&&jS?Ro.ride(i.t):null)}var Gi={n:0,ms:0,slow:0,worst:0};function $S(){let i=En.info,e=1e3/i.refresh;return`${Le("fps",Wn(1e3*Gi.n/Math.max(1,Gi.ms)))} \xB7 >34 ms: ${Gi.slow} \xB7 max ${Math.round(Gi.worst)} ms \xB7 ${yn.width}\xD7${yn.height} (${i.level}${i.half?"\xBD":""}) \xB7 ${[30,60,90,120].find(t=>Math.abs(t-e)<t*.12)||Math.round(e)} Hz`}var F0={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d"};function ZS(){To=A0(dr),addEventListener("pointerdown",e=>e.pointerType==="touch"&&zc(!0),!0),zh.addEventListener("change",()=>Vc()?Yt.racing?To.release():uu():Dd());for(let e of["pointerup","touchend","keydown"])addEventListener(e,Dn.wake,!0);addEventListener("keydown",e=>{if(Is.busy){e.code==="Escape"&&Is.close();return}if(Yt.busy){e.code==="Escape"&&!Yt.inRoom?Yt.close():(e.code==="Escape"||e.code==="KeyP")&&Yt.racing&&(ge.mode==="run"||ge.mode==="count")&&Nt.show("hud");return}if(e.metaKey||e.ctrlKey||e.altKey||ge.mode==="load")return;let t=F0[e.code],n=e.code==="Enter"||e.code==="Space";if(!(n&&e.target.closest?.("a, button"))){if(t){dr[t]=1,zc(!1),e.preventDefault(),ge.mode==="menu"&&t==="u"&&!e.repeat&&Ls();return}e.repeat||(n?(e.preventDefault(),ge.mode==="menu"||ge.mode==="end"?Ls():ge.mode==="pause"&&Pd()):e.code==="KeyR"?Ls():e.code==="KeyM"?XS():(e.code==="Escape"||e.code==="KeyP")&&(ge.mode==="pause"?Pd():uu()))}}),addEventListener("keyup",e=>{let t=F0[e.code];t&&(dr[t]=0)});let i=()=>{us.release(),Yt.racing?To.release():Ld!==1&&uu()};addEventListener("blur",i),document.addEventListener("visibilitychange",()=>{document.hidden&&i(),Dn.sleep(document.hidden)}),Nt.on("lang",()=>{k0.forEach(e=>e.userData.relabel()),Is.paint(),Yt.paint()}),Nt.on("maps",()=>location.search=""),Nt.on("start",()=>Ls()),Nt.on("again",()=>Ls()),Nt.on("resume",Pd),Nt.on("pause",uu),Nt.on("mute",()=>Nt.mute(Dn.toggle())),addEventListener("resize",Dd),O0.addEventListener("webglcontextlost",e=>{e.preventDefault(),ge.mode="load",us.release(),Dn.sleep(!0),Nt.show("load"),Nt.fail("lost")})}function KS(){if(!Yt.racing)return ci&&{name:ci.name,by:mu};let i=Si.filter(e=>e.player&&!e.player.gone(cs)).map(e=>({name:e.name,by:cs-e.player.when(ge.s)})).sort((e,t)=>Math.abs(e.by)-Math.abs(t.by))[0];return i&&ge.mode==="run"?{...i,rank:Yt.rank(ge)}:null}function JS(){Object.assign(ge,{mode:"menu",count:0,s:Ae.menu[0],d:Ae.menu[1],v:0,fall:0,psi:0,phi:0,slip:0,tuck:0,push:0,brake:0,steer:0,stand:1}),Xt.back(ge),Xt.motion.reset(ge),Object.assign(hs,{back:4.75,d:ge.d*.72+.06,yaw:0,roll:0,low:0,fov:37}),Ud(),cs=0,Dn.quiet(),yn.cut()}var W0=location.hash==="#demo",jS=!W0||/[?&]net=local\b/.test(location.search),Nd=()=>`${screen.width},${screen.height},${screen.availLeft},${screen.availTop},${devicePixelRatio}`,du=0,U0=Nd();function q0(i){requestAnimationFrame(q0);let e=i-du;if(Nd()!==U0&&(U0=Nd(),Dd(),En.measure(9)),ge.mode==="pause"||ge.mode==="load"||Vc()||En.measuring(e)){du=i;return}if(En.update(e,ge.mode!=="run"),En.skip())return;ge.mode==="run"&&e<1e3&&(Gi.n++,Gi.ms+=e,e>34.5&&Gi.slow++,Gi.worst=Math.max(Gi.worst,e)),du=i;let t=tt(e/1e3,.001,.05);if(ge.mode==="count"){let n=Math.ceil(ge.count);ge.count=Yt.racing?-Yt.time():ge.count-t;let s=Math.ceil(ge.count);s!==n&&(s<=0&&(ge.mode="run"),Dn.beep(s<=0)),Nt.count(ge.mode==="run"?Le("go"):s>3&&Yt.racing?Le("l_set"):String(tt(s,1,3))),ge.mode==="run"&&(H0=setTimeout(()=>Nt.count(""),700)),ge.t+=t}else ge.mode==="menu"&&(ge.t+=t,ge.s=Ae.menu[0],ge.d=Ae.menu[1],ge.v=0);if(ge.stand+=((ge.v<.5&&ge.push<.2&&!(ge.fall>0)?1:0)-ge.stand)*Math.min(1,t*5),W0&&ge.mode==="run"&&us.demo(),ge.mode==="run"||ge.mode==="end"){let n=Math.ceil(t*90-1e-6);for(let s=0;s<n;s++)us.step(t/n),ge.mode==="run"&&Ro.note(ge,ge.runT);if(cs+=t,Yt.racing){cs=Yt.time();let s=cs-ge.runT;ge.mode==="run"&&s>.12&&(ge.runT+=s,ge.time-=s),Yt.step(ge,Xt.falling)}else ci&&ge.mode==="run"&&(mu=ge.runT-ci.player.when(ge.s))}En.begin(),Ao(t),En.end(),ge.mode!=="menu"&&Nt.hud({time:ge.time,v:ge.v*3.6,s:(ge.s-Bn)/(ei-Bn),joins:as.map(n=>(n-Bn)/(ei-Bn)),push:ge.v<qh,snow:ge.snow,deep:ge.deep,gust:Ae.gustHud(ge.s)?ge.gust:0,scene:Ae.id+nr(ge.s),others:Si.filter(n=>n.player).map(n=>({s:(n.R.s-Bn)/(ei-Bn)})),gap:KS()}),Dn.update({v:ge.v,snow:Math.max(ge.snow,ge.deep),wind:Eo[nr(ge.s)].wind/12+ft.uAtm.value.y*.4+ge.gust*.4,brake:ge.brake,fall:ge.fall,on:ge.mode!=="menu"})}(async()=>{if(!ro)return Nt.choose();let i=!1;try{await kS(),pu(),ge.mode="menu",ge.s=Ae.menu[0],ge.d=Ae.menu[1],Object.assign(hs,{back:4.75,d:ge.d*.72+.06,fov:37});for(let e=0;e<12;e++)ge.t+=1/60,e<3&&(Ps=.5),e===3&&(Ps=0),Ao(1/60,e<3);Nt.best(V0()),Is=n0({ui:Nt,against:I0,begin:Ls}),Yt=o0({ui:Nt,askName:Is.named,race:Ls,back:JS}),ZS(),Nt.show("menu"),Is.start(),Yt.start(),i=!0}catch(e){console.error(e),Nt.fail(/^\S+ \d{3}$|fetch|network|load failed/i.test(String(e?.message))?"net":"")}i&&(Ld&&(window.__g={G:ge,K:dr,W:tn,U:ft,view:hs,plants:fu,frame:Ao,game:us,begin:Ls,resize:pu,ui:Nt,pipe:yn,quality:En,cam:Mi,gl:ln,SK:on,get ghost(){return Si[0]},crew:Si,board:Is,live:Yt,against:I0,pack:tu,foeAt:e=>{cs=e},notes:Ro,fx:Wi,ground:ra,set:e=>{Od=e},sceneIdx:nr},window.__ready=!0),Ld!==1&&(En.measure(26),requestAnimationFrame(e=>{du=e,q0(e)})))})();})();
