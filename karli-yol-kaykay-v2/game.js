(()=>{var Zf=0,gh=1,Kf=2;var io=1,Jf=2,jr=3,Ns=0,Gn=1,Jt=2,cr=0,Qr=1,vh=2,xh=3,yh=4,ea=5;var ur=100,$f=101,jf=102,Qf=103,ep=104,tp=200,ta=201,np=202,ip=203,_h=204,hr=205,sp=206,rp=207,ap=208,op=209,lp=210,cp=211,up=212,hp=213,dp=214,Ml=0,bl=1,wl=2,Ts=3,Sl=4,El=5,Tl=6,Al=7,Mh=0,fp=1,pp=2,li=0,bh=1,wh=2,Sh=3,Eh=4,Th=5,Ah=6,Rh=7;var Ch=300,ls=301,Fs=302,so=303,ro=304,Vn=1e3,Ii=1001,Rl=1002,wt=1003,oc=1004;var Lh=1005;var Ct=1006,mp=1007;var Sn=1008;var En=1009,ao=1010,oo=1011,na=1012,lc=1013,wi=1014,on=1015,$t=1016,cc=1017,uc=1018,dr=1020,Ph=35902,Ih=35899,Dh=1021,Nh=1022,Rn=1023,Ni=1026,ki=1027,ci=1028,hc=1029,qn=1030,dc=1031;var fr=1033,lo=33776,co=33777,uo=33778,ho=33779,fc=35840,pc=35841,mc=35842,gc=35843,vc=36196,xc=37492,yc=37496,_c=37488,Mc=37489,fo=37490,bc=37491,wc=37808,Sc=37809,Ec=37810,Tc=37811,Ac=37812,Rc=37813,Cc=37814,Lc=37815,Pc=37816,Ic=37817,Dc=37818,Nc=37819,Fc=37820,Uc=37821,Oc=36492,kc=36494,Bc=36495,zc=36283,Hc=36284,po=36285,Vc=36286;var Na=2300,Cl=2301,yl=2302,ah=2303,oh=2400,lh=2401,ch=2402;var gp=3200;var Fh=0,vp=1,cs="",ei="srgb",ir="srgb-linear",Fa="linear",kt="srgb";var _l=7680;var xp=519,yp=512,_p=513,Mp=514,Uh=515,bp=516,wp=517,Oh=518,kh=519,Sp=35044,mo=35048;var ui="300 es",oi=2e3,Ua=2001;function wg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sg.Float16Array=Float16Array);function Eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ep(){let i=Oa("canvas");return i.style.display="block",i}var df={},Wr=null;function Bh(...i){let e="THREE."+i.shift();Wr?Wr("log",e,...i):console.log(e,...i)}function Tp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Tp(i);let e="THREE."+i.shift();if(Wr)Wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=Tp(i);let e="THREE."+i.shift();if(Wr)Wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Di(...i){let e=i.join(" ");e in df||(df[e]=!0,nt(...i))}function Ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Rp={[Ml]:Ml,[wl]:Tl,[Sl]:Sl,[Ts]:El,[bl]:bl,[Tl]:wl,[Al]:Al,[El]:Ts},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Du=Math.PI/180,Ll=180/Math.PI;function ia(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Tg(i,e){return(i%e+e)%e}function Nu(i,e,t){return(1-t)*i+t*e}function Gc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ag(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Rg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=zh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],g=n[s+3],d=r[a+0],u=r[a+1],p=r[a+2],_=r[a+3];if(g!==_||l!==d||c!==u||h!==p){let f=l*d+c*u+h*p+g*_;f<0&&(d=-d,u=-u,p=-p,_=-_,f=-f);let m=1-o;if(f<.9995){let x=Math.acos(f),b=Math.sin(x);m=Math.sin(m*x)/b,o=Math.sin(o*x)/b,l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,g=g*m+_*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,g=g*m+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=x,c*=x,h*=x,g*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],g=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return e[t]=o*p+h*g+l*u-c*d,e[t+1]=l*p+h*d+c*g-o*u,e[t+2]=c*p+h*u+o*d-l*g,e[t+3]=h*p-o*g-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),g=o(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*g+c*u*p,this._y=c*u*g-d*h*p,this._z=c*h*p+d*u*g,this._w=c*h*g-d*u*p;break;case"YXZ":this._x=d*h*g+c*u*p,this._y=c*u*g-d*h*p,this._z=c*h*p-d*u*g,this._w=c*h*g+d*u*p;break;case"ZXY":this._x=d*h*g-c*u*p,this._y=c*u*g+d*h*p,this._z=c*h*p+d*u*g,this._w=c*h*g-d*u*p;break;case"ZYX":this._x=d*h*g-c*u*p,this._y=c*u*g+d*h*p,this._z=c*h*p-d*u*g,this._w=c*h*g+d*u*p;break;case"YZX":this._x=d*h*g+c*u*p,this._y=c*u*g+d*h*p,this._z=c*h*p-d*u*g,this._w=c*h*g-d*u*p;break;case"XZY":this._x=d*h*g-c*u*p,this._y=c*u*g-d*h*p,this._z=c*h*p+d*u*g,this._w=c*h*g+d*u*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],g=t[10],d=n+o+g;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>g){let u=2*Math.sqrt(1+n-o-g);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>g){let u=2*Math.sqrt(1+o-n-g);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+g-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+l*c+a*g-o*h,this.y=n+l*h+o*c-r*g,this.z=s+l*g+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fu.copy(this).projectOnVector(e),this.sub(Fu)}reflect(e){return this.sub(Fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fu=new X,ff=new ft,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],d=n[2],u=n[5],p=n[8],_=s[0],f=s[3],m=s[6],x=s[1],b=s[4],M=s[7],T=s[2],S=s[5],v=s[8];return r[0]=a*_+o*x+l*T,r[3]=a*f+o*b+l*S,r[6]=a*m+o*M+l*v,r[1]=c*_+h*x+g*T,r[4]=c*f+h*b+g*S,r[7]=c*m+h*M+g*v,r[2]=d*_+u*x+p*T,r[5]=d*f+u*b+p*S,r[8]=d*m+u*M+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=h*a-o*c,d=o*l-h*r,u=c*r-a*l,p=t*g+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=g*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uu.makeScale(e,t)),this}rotate(e){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uu.makeRotation(-e)),this}translate(e,t){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uu=new ut,pf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),i}var bt=Cg();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cr===void 0&&(Cr=Oa("canvas")),Cr.width=e.width,Cr.height=e.height;let s=Cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(is(t[n]/255)*255):t[n]=is(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lg=0,qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ou(s[a].image)):r.push(Ou(s[a]))}else r=Ou(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ou(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Pg=0,ku=new X,mn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=Ct,a=Sn,o=Rn,l=En,c=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=ia(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ku).x}get height(){return this.source.getSize(ku).y}get depth(){return this.source.getSize(ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Ch;mn.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],g=l[8],d=l[1],u=l[5],p=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(g-_)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(g+_)<.1&&Math.abs(p+f)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(u+1)/2,T=(m+1)/2,S=(h+d)/4,v=(g+_)/4,y=(p+f)/4;return b>M&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((f-p)*(f-p)+(g-_)*(g-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-p)/x,this.y=(g-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Il{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ye=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,g,d,u,p,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,g,d,u,p,_,f)}set(e,t,n,s,r,a,o,l,c,h,g,d,u,p,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=g,m[14]=d,m[3]=u,m[7]=p,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Lr.setFromMatrixColumn(e,0).length(),r=1/Lr.setFromMatrixColumn(e,1).length(),a=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*g,p=o*h,_=o*g;t[0]=l*h,t[4]=-l*g,t[8]=c,t[1]=u+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*g,p=c*h,_=c*g;t[0]=d+_*o,t[4]=p*o-u,t[8]=a*c,t[1]=a*g,t[5]=a*h,t[9]=-o,t[2]=u*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*g,p=c*h,_=c*g;t[0]=d-_*o,t[4]=-a*g,t[8]=p+u*o,t[1]=u+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*g,p=o*h,_=o*g;t[0]=l*h,t[4]=p*c-u,t[8]=d*c+_,t[1]=l*g,t[5]=_*c+d,t[9]=u*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*g,t[8]=p*g+u,t[1]=g,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*g+p,t[10]=d-_*g}else if(e.order==="XZY"){let d=a*l,u=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-g,t[8]=c*h,t[1]=d*g+_,t[5]=a*h,t[9]=u*g-p,t[2]=p*g-u,t[6]=o*h,t[10]=_*g+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ig,e,Dg)}lookAt(e,t,n){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),bs.crossVectors(n,jn),bs.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),bs.crossVectors(n,jn)),bs.normalize(),Go.crossVectors(jn,bs),s[0]=bs.x,s[4]=Go.x,s[8]=jn.x,s[1]=bs.y,s[5]=Go.y,s[9]=jn.y,s[2]=bs.z,s[6]=Go.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],d=n[9],u=n[13],p=n[2],_=n[6],f=n[10],m=n[14],x=n[3],b=n[7],M=n[11],T=n[15],S=s[0],v=s[4],y=s[8],C=s[12],w=s[1],P=s[5],R=s[9],E=s[13],I=s[2],F=s[6],k=s[10],D=s[14],H=s[3],U=s[7],J=s[11],q=s[15];return r[0]=a*S+o*w+l*I+c*H,r[4]=a*v+o*P+l*F+c*U,r[8]=a*y+o*R+l*k+c*J,r[12]=a*C+o*E+l*D+c*q,r[1]=h*S+g*w+d*I+u*H,r[5]=h*v+g*P+d*F+u*U,r[9]=h*y+g*R+d*k+u*J,r[13]=h*C+g*E+d*D+u*q,r[2]=p*S+_*w+f*I+m*H,r[6]=p*v+_*P+f*F+m*U,r[10]=p*y+_*R+f*k+m*J,r[14]=p*C+_*E+f*D+m*q,r[3]=x*S+b*w+M*I+T*H,r[7]=x*v+b*P+M*F+T*U,r[11]=x*y+b*R+M*k+T*J,r[15]=x*C+b*E+M*D+T*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],g=e[6],d=e[10],u=e[14],p=e[3],_=e[7],f=e[11],m=e[15],x=l*u-c*d,b=o*u-c*g,M=o*d-l*g,T=a*u-c*h,S=a*d-l*h,v=a*g-o*h;return t*(_*x-f*b+m*M)-n*(p*x-f*T+m*S)+s*(p*b-_*T+m*v)-r*(p*M-_*S+f*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=e[9],d=e[10],u=e[11],p=e[12],_=e[13],f=e[14],m=e[15],x=t*o-n*a,b=t*l-s*a,M=t*c-r*a,T=n*l-s*o,S=n*c-r*o,v=s*c-r*l,y=h*_-g*p,C=h*f-d*p,w=h*m-u*p,P=g*f-d*_,R=g*m-u*_,E=d*m-u*f,I=x*E-b*R+M*P+T*w-S*C+v*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return e[0]=(o*E-l*R+c*P)*F,e[1]=(s*R-n*E-r*P)*F,e[2]=(_*v-f*S+m*T)*F,e[3]=(d*S-g*v-u*T)*F,e[4]=(l*w-a*E-c*C)*F,e[5]=(t*E-s*w+r*C)*F,e[6]=(f*M-p*v-m*b)*F,e[7]=(h*v-d*M+u*b)*F,e[8]=(a*R-o*w+c*y)*F,e[9]=(n*w-t*R-r*y)*F,e[10]=(p*S-_*M+m*x)*F,e[11]=(g*M-h*S-u*x)*F,e[12]=(o*C-a*P-l*y)*F,e[13]=(t*P-n*C+s*y)*F,e[14]=(_*b-p*T-f*x)*F,e[15]=(h*T-g*b+d*x)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,g=o+o,d=r*c,u=r*h,p=r*g,_=a*h,f=a*g,m=o*g,x=l*c,b=l*h,M=l*g,T=n.x,S=n.y,v=n.z;return s[0]=(1-(_+m))*T,s[1]=(u+M)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(u-M)*S,s[5]=(1-(d+m))*S,s[6]=(f+x)*S,s[7]=0,s[8]=(p+b)*v,s[9]=(f-x)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),l=Lr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,g=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=g,gi.elements[9]*=g,gi.elements[10]*=g,t.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2*r/(t-e),g=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===oi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ua)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=g,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2/(t-e),g=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===oi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ua)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=g,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Lr=new X,gi=new Ye,Ig=new X(0,0,0),Dg=new X(1,1,1),bs=new X,Go=new X,jn=new X,gf=new Ye,vf=new ft,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],g=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-g,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vf.setFromEuler(this),this.setFromQuaternion(vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ng=0,xf=new X,Pr=new ft,$i=new Ye,Wo=new X,Sa=new X,Fg=new X,Ug=new ft,yf=new X(1,0,0),_f=new X(0,1,0),Mf=new X(0,0,1),bf={type:"added"},Og={type:"removed"},Ir={type:"childadded",child:null},Bu={type:"childremoved",child:null},zu=!0,Hu=!0,Mi=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new hn,n=new ft,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new ut}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=zu,this.matrixWorldAutoUpdate=Hu,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(yf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(Mf,e)}translateOnAxis(e,t){return xf.copy(e).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(Mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wo.copy(e):Wo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Sa,Wo,this.up):$i.lookAt(Wo,Sa,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix($i),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Og),Bu.child=e,this.dispatchEvent(Bu),Bu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Ug,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),g=a(e.shapes),d=a(e.skeletons),u=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hu=e}};Mi.DEFAULT_UP=new X(0,1,0);var bn=class extends Mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},kg={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],d=h.position.distanceTo(g.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Vu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Tg(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vu(a,r,e+1/3),this.g=Vu(a,r,e),this.b=Vu(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=ei){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){let n=Cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return bt.workingToColorSpace(Fn.copy(this),e),Math.round(_t(Fn.r*255,0,255))*65536+Math.round(_t(Fn.g*255,0,255))*256+Math.round(_t(Fn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=ei){bt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL($s),vi.s===0&&(vi.h=$s.h),$s.s===0&&($s.h=vi.h);let n=Nu(vi.h,$s.h,t),s=Nu(vi.s,$s.s,t),r=Nu(vi.l,$s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Lt;Lt.NAMES=Cp;var Un=class extends Mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new X,ji=new X,Gu=new X,Qi=new X,Dr=new X,Nr=new X,wf=new X,Wu=new X,qu=new X,Xu=new X,Yu=new Ze,Zu=new Ze,Ku=new Ze,Ba=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xi.subVectors(s,t),ji.subVectors(n,t),Gu.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(ji),l=xi.dot(Gu),c=ji.dot(ji),h=ji.dot(Gu),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let d=1/g,u=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Yu.setScalar(0),Zu.setScalar(0),Ku.setScalar(0),Yu.fromBufferAttribute(e,t),Zu.fromBufferAttribute(e,n),Ku.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yu,r.x),a.addScaledVector(Zu,r.y),a.addScaledVector(Ku,r.z),a}static isFrontFacing(e,t,n,s){return xi.subVectors(n,t),ji.subVectors(e,t),xi.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),xi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Dr.subVectors(s,n),Nr.subVectors(r,n),Wu.subVectors(e,n);let l=Dr.dot(Wu),c=Nr.dot(Wu);if(l<=0&&c<=0)return t.copy(n);qu.subVectors(e,s);let h=Dr.dot(qu),g=Nr.dot(qu);if(h>=0&&g<=h)return t.copy(s);let d=l*g-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Dr,a);Xu.subVectors(e,r);let u=Dr.dot(Xu),p=Nr.dot(Xu);if(p>=0&&u<=p)return t.copy(r);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Nr,o);let f=h*p-u*g;if(f<=0&&g-h>=0&&u-p>=0)return wf.subVectors(r,s),o=(g-h)/(g-h+(u-p)),t.copy(s).addScaledVector(wf,o);let m=1/(f+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(Dr,a).addScaledVector(Nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ui=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ea),Xo.subVectors(this.max,Ea),Fr.subVectors(e.a,Ea),Ur.subVectors(e.b,Ea),Or.subVectors(e.c,Ea),!Ju(Bg,Fr,Ur,Or,Xo)))return!1;ws.subVectors(Ur,Fr),Ss.subVectors(Or,Ur),js.subVectors(Fr,Or);let t=[0,-ws.z,ws.y,0,-Ss.z,Ss.y,0,-js.z,js.y,ws.z,0,-ws.x,Ss.z,0,-Ss.x,js.z,0,-js.x,-ws.y,ws.x,0,-Ss.y,Ss.x,0,-js.y,js.x,0];return Ju(t,Fr,Ur,Or,Xo)?(Yo.crossVectors(ws,Ss),t=[Yo.x,Yo.y,Yo.z],Ju(t,Fr,Ur,Or,Xo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new X,new X,new X,new X,new X,new X,new X,new X],yi=new X,qo=new Ui,Fr=new X,Ur=new X,Or=new X,ws=new X,Ss=new X,js=new X,Ea=new X,Xo=new X,Yo=new X,Qs=new X,Bg=[1,0,0,0,1,0,0,0,1];function Ju(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qs.fromArray(i,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=e.dot(Qs),c=t.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var un=new X,Zo=new Te,zg=0,At=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sp,this.updateRanges=[],this.gpuType=on,this.version=0,this._normalizationScale=e!==void 0?zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix3(e),this.setXY(t,Zo.x,Zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ag(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Rg(e,this.array)}};var za=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ha=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hg=new Ui,Ta=new X,$u=new X,ss=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);let t=Ta.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ta,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add($u)),this.expandByPoint(Ta.copy(e.center).sub($u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vg=0,ai=new Ye,ju=new Mi,kr=new X,Qn=new Ui,Aa=new Ui,Li=new X,Ko=new X,Jo=new X,St=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wg(e)?Ha:za)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return ju.lookAt(e),ju.updateMatrix(),this.applyMatrix4(ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ko.addVectors(this.boundingBox.min,Qn.min),Jo.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Ko),this.boundingBox.expandByPoint(Jo)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(Ko.addVectors(Qn.min,Aa.min),Jo.addVectors(Qn.max,Aa.max),Qn.expandByPoint(Ko),Qn.expandByPoint(Jo)):(Qn.expandByPoint(Aa.min),Qn.expandByPoint(Aa.max))}Qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Li));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Li.fromBufferAttribute(o,c),l&&(kr.fromBufferAttribute(e,c),Li.add(kr)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new X,l[C]=new X;let h=new X,g=new X,d=new X,u=new Te,p=new Te,_=new Te,f=new X,m=new X;function x(C,w,P){c[C]=c[w]=c[P]=1,h.fromBufferAttribute(n,C),g.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,P),g.sub(h),d.sub(h),p.sub(u),_.sub(u);let R=1/(p.x*_.y-_.x*p.y);isFinite(R)&&(f.copy(g).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(g,-_.x).multiplyScalar(R),o[C].add(f),o[w].add(f),o[P].add(f),l[C].add(m),l[w].add(m),l[P].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,w=b.length;C<w;++C){let P=b[C],R=P.start,E=P.count;for(let I=R,F=Math.min(e.count,R+E);I<F;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new X,T=new X,S=new X,v=new X;function y(C){S.fromBufferAttribute(s,C),v.copy(S);let w=o[C];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,w);let R=T.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,w=n.count;C<w;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,g=new X;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,g=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[u++]}return new At(d,h,g)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,g=c.length;h<g;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,d=c.length;g<d;g++){let u=c[g];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],g=r[c];for(let d=0,u=g.length;d<u;d++)h.push(g[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qu=new X,Gg=new X,Wg=new ut,_i=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qu.subVectors(n,t).cross(Gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Qu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wg.getNormalMatrix(e),s=this.coplanarPoint(Qu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qg=0,As=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=Qr,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=hr,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new X,eh=new X,$o=new X,jo=new X,Va=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eh.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),jo.copy(this.origin).sub(eh);let r=e.distanceTo(t)*.5,a=-this.direction.dot($o),o=jo.dot(this.direction),l=-jo.dot($o),c=jo.lengthSq(),h=Math.abs(1-a*a),g,d,u,p;if(h>0)if(g=a*l-o,d=a*o-l,p=r*h,g>=0)if(d>=-p)if(d<=p){let _=1/h;g*=_,d*=_,u=g*(g+a*d+2*o)+d*(a*g+d+2*l)+c}else d=r,g=Math.max(0,-(a*d+o)),u=-g*g+d*(d+2*l)+c;else d=-r,g=Math.max(0,-(a*d+o)),u=-g*g+d*(d+2*l)+c;else d<=-p?(g=Math.max(0,-(-a*r+o)),d=g>0?-r:Math.min(Math.max(-r,-l),r),u=-g*g+d*(d+2*l)+c):d<=p?(g=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(g=Math.max(0,-(a*r+o)),d=g>0?r:Math.min(Math.max(-r,-l),r),u=-g*g+d*(d+2*l)+c);else d=a>0?-r:r,g=Math.max(0,-(a*d+o)),u=-g*g+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(eh).addScaledVector($o,d),u}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-d.z)*g,l=(e.max.z-d.z)*g):(o=(e.max.z-d.z)*g,l=(e.min.z-d.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=e.x-a.x,d=e.y-a.y,u=e.z-a.z,p=t.x-a.x,_=t.y-a.y,f=t.z-a.z,m=n.x-a.x,x=n.y-a.y,b=n.z-a.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(h),v,y,C,w,P,R,E,I,F,k,D,H;if(M>=T&&M>=S?(C=l,R=g,F=p,H=m,l>=0?(v=c,y=h,w=d,P=u,E=_,I=f,k=x,D=b):(v=h,y=c,w=u,P=d,E=f,I=_,k=b,D=x)):T>=S?(C=c,R=d,F=_,H=x,c>=0?(v=h,y=l,w=u,P=g,E=f,I=p,k=b,D=m):(v=l,y=h,w=g,P=u,E=p,I=f,k=m,D=b)):(C=h,R=u,F=f,H=b,h>=0?(v=l,y=c,w=g,P=d,E=p,I=_,k=m,D=x):(v=c,y=l,w=d,P=g,E=_,I=p,k=x,D=m)),C===0)return null;let U=v/C,J=y/C,q=1/C,Q=w-U*R,Z=P-J*R,Y=E-U*F,se=I-J*F,B=k-U*H,j=D-J*H,ee=B*se-j*Y,oe=Q*j-Z*B,ge=Y*Z-se*Q;if(s){if(ee<0||oe<0||ge<0)return null}else if((ee<0||oe<0||ge<0)&&(ee>0||oe>0||ge>0))return null;let Me=ee+oe+ge;if(Me===0)return null;let V=q*(ee*R+oe*F+ge*H);return(Me>0?V<0:V>0)?null:this.at(V/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nl=class extends As{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sf=new Ye,er=new Va,Qo=new ss,Ef=new X,el=new X,tl=new X,nl=new X,Tf=new X,Af=new X,Rf=new X,il=new Te,sl=new Te,rl=new Te,th=new Ze,al=new Ze,Cf=new X,ol=new X,gt=class extends Mi{constructor(e=new St,t=new Nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){al.setScalar(0);for(let c=0,h=a.length;c<h;c++){let g=l[c];g!==0&&(th.fromBufferAttribute(a[c],t),o?al.addScaledVector(th,g):al.addScaledVector(th.sub(n),g))}n.add(al)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),er.copy(e.ray).recast(e.near),!(Qo.containsPoint(er.origin)===!1&&(er.intersectSphere(Qo,Ef)===null||er.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(Sf.copy(r).invert(),er.copy(e.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let f=d[p],m=a[f.materialIndex],x=Math.max(f.start,u.start),b=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let M=x,T=b;M<T;M+=3){let S=o.getX(M),v=o.getX(M+1),y=o.getX(M+2);s=ll(this,m,e,n,c,h,g,S,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let f=p,m=_;f<m;f+=3){let x=o.getX(f),b=o.getX(f+1),M=o.getX(f+2);s=ll(this,a,e,n,c,h,g,x,b,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let f=d[p],m=a[f.materialIndex],x=Math.max(f.start,u.start),b=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let M=x,T=b;M<T;M+=3){let S=M,v=M+1,y=M+2;s=ll(this,m,e,n,c,h,g,S,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let f=p,m=_;f<m;f+=3){let x=f,b=f+1,M=f+2;s=ll(this,a,e,n,c,h,g,x,b,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Xg(i,e,t,n,s,r,a,o){let l;if(e.side===Gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ns,o),l===null)return null;ol.copy(o),ol.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ol);return c<t.near||c>t.far?null:{distance:c,point:ol.clone(),object:i}}function ll(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,el),i.getVertexAttribute("position",l,tl),i.getVertexAttribute("position",c,nl);let h=Xg(i,e,t,n,el,tl,nl,Cf);if(h){let g=new X;Ba.getBarycoord(Cf,el,tl,nl,g),s&&(i.getVertexAttribute("uv",o,il),i.getVertexAttribute("uv",l,sl),i.getVertexAttribute("uv",c,rl),h.uv=new Te().addScaledVector(il,g.x).addScaledVector(sl,g.y).addScaledVector(rl,g.z)),r&&(i.getVertexAttribute("uv1",o,il),i.getVertexAttribute("uv1",l,sl),i.getVertexAttribute("uv1",c,rl),h.uv1=new Te().addScaledVector(il,g.x).addScaledVector(sl,g.y).addScaledVector(rl,g.z)),a&&(i.getVertexAttribute("normal",o,Tf),i.getVertexAttribute("normal",l,Af),i.getVertexAttribute("normal",c,Rf),h.normal=new X().addScaledVector(Tf,g.x).addScaledVector(Af,g.y).addScaledVector(Rf,g.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new X,materialIndex:0};Ba.getNormal(el,tl,nl,d.normal),h.face=d,h.barycoord=g}return h}var wn=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=wt,h=wt,g,d){super(null,a,o,l,c,h,s,r,g,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Br=new Ye,Lf=new Ye,cl=[],Pf=new Ui,Yg=new Ye,Ra=new gt,Ca=new ss,Ga=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Pf.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Ca.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(n),e.ray.intersectsSphere(Ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),Lf.multiplyMatrices(n,Br),Ra.matrixWorld=Lf,Ra.raycast(e,cl);for(let a=0,o=cl.length;a<o;a++){let l=cl[a];l.instanceId=r,l.object=this,t.push(l)}cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wn(new Float32Array(s*this.count),s,this.count,ci,on));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tr=new ss,Zg=new Te(.5,.5),ul=new X,rr=class{constructor(e=new _i,t=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],g=r[5],d=r[6],u=r[7],p=r[8],_=r[9],f=r[10],m=r[11],x=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,m-p,T-x).normalize(),s[1].setComponents(c+a,u+h,m+p,T+x).normalize(),s[2].setComponents(c+o,u+g,m+_,T+b).normalize(),s[3].setComponents(c-o,u-g,m-_,T-b).normalize(),n)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,u-d,m-f,T-M).normalize();else if(s[4].setComponents(c-l,u-d,m-f,T-M).normalize(),t===oi)s[5].setComponents(c+l,u+d,m+f,T+M).normalize();else if(t===Ua)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=Zg.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ul.x=s.normal.x>0?e.max.x:e.min.x,ul.y=s.normal.y>0?e.max.y:e.min.y,ul.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},If=new Ye,Fl=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];If.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rr),n[s].setFromProjectionMatrix(If,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ul=class extends As{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ol=new X,kl=new X,Df=new Ye,La=new Va,hl=new ss,nh=new X,Nf=new X,Bl=class extends Mi{constructor(e=new St,t=new Ul){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ol.fromBufferAttribute(t,s-1),kl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ol.distanceTo(kl);e.setAttribute("lineDistance",new mt(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;Df.copy(s).invert(),La.copy(e.ray).applyMatrix4(Df);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=u,f=p-1;_<f;_+=c){let m=h.getX(_),x=h.getX(_+1),b=dl(this,e,La,l,m,x,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(p-1),f=h.getX(u),m=dl(this,e,La,l,_,f,p-1);m&&t.push(m)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=u,f=p-1;_<f;_+=c){let m=dl(this,e,La,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=dl(this,e,La,l,p-1,u,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function dl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ol.fromBufferAttribute(o,s),kl.fromBufferAttribute(o,r),t.distanceSqToSegment(Ol,kl,nh,Nf)>n)return;nh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nh);if(!(c<e.near||c>e.far))return{distance:c,point:Nf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ff=new X,Uf=new X,Rs=class extends Bl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ff.fromBufferAttribute(t,s),Uf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ff.distanceTo(Uf);e.setAttribute("lineDistance",new mt(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wa=class extends mn{constructor(e=[],t=ls,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends mn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends mn{constructor(e,t,n=wi,s,r,a,o=wt,l=wt,c,h=Ni,g=1){if(h!==Ni&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:g};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xa=class extends ti{constructor(e,t=wi,n=ls,s,r,a=wt,o=wt,l,c=Ni){let h={width:e,height:e,depth:1},g=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ar=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rs=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],g=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(g,2));function p(_,f,m,x,b,M,T,S,v,y,C){let w=M/v,P=T/y,R=M/2,E=T/2,I=S/2,F=v+1,k=y+1,D=0,H=0,U=new X;for(let J=0;J<k;J++){let q=J*P-E;for(let Q=0;Q<F;Q++){let Z=Q*w-R;U[_]=Z*x,U[f]=q*b,U[m]=I,c.push(U.x,U.y,U.z),U[_]=0,U[f]=0,U[m]=S>0?1:-1,h.push(U.x,U.y,U.z),g.push(Q/v),g.push(1-J/y),D+=1}}for(let J=0;J<y;J++)for(let q=0;q<v;q++){let Q=d+q+F*J,Z=d+q+F*(J+1),Y=d+(q+1)+F*(J+1),se=d+(q+1)+F*J;l.push(Q,Z,se),l.push(Z,Y,se),H+=6}o.addGroup(u,H,C),u+=H,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Yr=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],g=[],d=[],u=[],p=0,_=[],f=n/2,m=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(u,2));function x(){let M=new X,T=new X,S=0,v=(t-e)/n;for(let y=0;y<=r;y++){let C=[],w=y/r,P=w*(t-e)+e;for(let R=0;R<=s;R++){let E=R/s,I=E*l+o,F=Math.sin(I),k=Math.cos(I);T.x=P*F,T.y=-w*n+f,T.z=P*k,g.push(T.x,T.y,T.z),M.set(F,v,k).normalize(),d.push(M.x,M.y,M.z),u.push(E,1-w),C.push(p++)}_.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let w=_[C][y],P=_[C+1][y],R=_[C+1][y+1],E=_[C][y+1];(e>0||C!==0)&&(h.push(w,P,E),S+=3),(t>0||C!==r-1)&&(h.push(P,R,E),S+=3)}c.addGroup(m,S,0),m+=S}function b(M){let T=p,S=new Te,v=new X,y=0,C=M===!0?e:t,w=M===!0?1:-1;for(let R=1;R<=s;R++)g.push(0,f*w,0),d.push(0,w,0),u.push(.5,.5),p++;let P=p;for(let R=0;R<=s;R++){let I=R/s*l+o,F=Math.cos(I),k=Math.sin(I);v.x=C*k,v.y=f*w,v.z=C*F,g.push(v.x,v.y,v.z),d.push(0,w,0),S.x=F*.5+.5,S.y=k*.5*w+.5,u.push(S.x,S.y),p++}for(let R=0;R<s;R++){let E=T+R,I=P+R;M===!0?h.push(I,I+1,E):h.push(I+1,I,E),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zl=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let b=new X,M=new X,T=new X;for(let S=0;S<t.length;S+=3)u(t[S+0],b),u(t[S+1],M),u(t[S+2],T),l(b,M,T,x)}function l(x,b,M,T){let S=T+1,v=[];for(let y=0;y<=S;y++){v[y]=[];let C=x.clone().lerp(M,y/S),w=b.clone().lerp(M,y/S),P=S-y;for(let R=0;R<=P;R++)R===0&&y===S?v[y][R]=C:v[y][R]=C.clone().lerp(w,R/P)}for(let y=0;y<S;y++)for(let C=0;C<2*(S-y)-1;C++){let w=Math.floor(C/2);C%2===0?(d(v[y][w+1]),d(v[y+1][w]),d(v[y][w])):(d(v[y][w+1]),d(v[y+1][w+1]),d(v[y+1][w]))}}function c(x){let b=new X;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let x=new X;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let M=f(x)/2/Math.PI+.5,T=m(x)/Math.PI+.5;a.push(M,1-T)}p(),g()}function g(){for(let x=0;x<a.length;x+=6){let b=a[x+0],M=a[x+2],T=a[x+4],S=Math.max(b,M,T),v=Math.min(b,M,T);S>.9&&v<.1&&(b<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,b){let M=x*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){let x=new X,b=new X,M=new X,T=new X,S=new Te,v=new Te,y=new Te;for(let C=0,w=0;C<r.length;C+=9,w+=6){x.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),S.set(a[w+0],a[w+1]),v.set(a[w+2],a[w+3]),y.set(a[w+4],a[w+5]),T.copy(x).add(b).add(M).divideScalar(3);let P=f(T);_(S,w+0,x,P),_(v,w+2,b,P),_(y,w+4,M,P)}}function _(x,b,M,T){T<0&&x.x===1&&(a[b]=x.x-1),M.x===0&&M.z===0&&(a[b]=T/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Te:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,s=[],r=[],a=[],o=new X,l=new Ye;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),g=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_t(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(_t(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zr=class extends ni{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),g=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*g+this.aX,c=d*g+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hl=class extends Zr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,g){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+g)+(l-o)/g;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Of=new X,kf=new X,ih=new Hh,sh=new Hh,rh=new Hh,Vl=class extends ni{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(kf.subVectors(s[0],s[1]).add(s[0]),c=kf);let g=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Of.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Of),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(g),u),_=Math.pow(g.distanceToSquared(d),u),f=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),f<1e-4&&(f=_),ih.initNonuniformCatmullRom(c.x,g.x,d.x,h.x,p,_,f),sh.initNonuniformCatmullRom(c.y,g.y,d.y,h.y,p,_,f),rh.initNonuniformCatmullRom(c.z,g.z,d.z,h.z,p,_,f)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(c.x,g.x,d.x,h.x,this.tension),sh.initCatmullRom(c.y,g.y,d.y,h.y,this.tension),rh.initCatmullRom(c.z,g.z,d.z,h.z,this.tension));return n.set(ih.calc(l),sh.calc(l),rh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Kg(i,e){let t=1-i;return t*t*e}function Jg(i,e){return 2*(1-i)*i*e}function $g(i,e){return i*i*e}function Ia(i,e,t,n){return Kg(i,e)+Jg(i,t)+$g(i,n)}function jg(i,e){let t=1-i;return t*t*t*e}function Qg(i,e){let t=1-i;return 3*t*t*i*e}function ev(i,e){return 3*(1-i)*i*i*e}function tv(i,e){return i*i*i*e}function Da(i,e,t,n,s){return jg(i,e)+Qg(i,t)+ev(i,n)+tv(i,s)}var Ya=class extends ni{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Da(e,s.x,r.x,a.x,o.x),Da(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gl=class extends ni{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Da(e,s.x,r.x,a.x,o.x),Da(e,s.y,r.y,a.y,o.y),Da(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends ni{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends ni{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends ni{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ia(e,s.x,r.x,a.x),Ia(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends ni{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ia(e,s.x,r.x,a.x),Ia(e,s.y,r.y,a.y),Ia(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(Bf(o,l.x,c.x,h.x,g.x),Bf(o,l.y,c.y,h.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},uh=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:Vl,CubicBezierCurve:Ya,CubicBezierCurve3:Gl,EllipseCurve:Zr,LineCurve:Za,LineCurve3:Wl,QuadraticBezierCurve:Ka,QuadraticBezierCurve3:ql,SplineCurve:Ja}),Xl=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new uh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$a=class extends Xl{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Za(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ka(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ya(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ja(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Zr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},as=class extends $a{constructor(e){super(e),this.uuid=ia(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $a().fromJSON(s))}return this}};function nv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Lp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=ov(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,g=l;for(let d=t;d<s;d+=t){let u=i[d],p=i[d+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>g&&(g=p)}c=Math.max(h-o,g-l),c=c!==0?32767/c:0}return ja(r,a,t,o,l,c,0),a}function Lp(i,e,t,n,s){let r;if(s===xv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=zf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=zf(a/n|0,i[a],i[a+1],r);return r&&Kr(r,r.next)&&(eo(r),r=r.next),r}function or(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Kr(t,t.next)||tn(t.prev,t,t.next)===0)){if(eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ja(i,e,t,n,s,r,a){if(!i)return;!a&&r&&dv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?sv(i,n,s,r):iv(i)){e.push(l.i,i.i,c.i),eo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=rv(or(i),e),ja(i,e,t,n,s,r,2)):a===2&&av(i,e,t,n,s,r):ja(or(i),e,t,n,s,r,1);break}}}function iv(i){let e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),g=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=g&&p.y<=u&&Pa(s,o,r,l,a,c,p.x,p.y)&&tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,g=r.y,d=a.y,u=Math.min(o,l,c),p=Math.min(h,g,d),_=Math.max(o,l,c),f=Math.max(h,g,d),m=hh(u,p,e,t,n),x=hh(_,f,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=x;){if(b.x>=u&&b.x<=_&&b.y>=p&&b.y<=f&&b!==s&&b!==a&&Pa(o,h,l,g,c,d,b.x,b.y)&&tn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=u&&M.x<=_&&M.y>=p&&M.y<=f&&M!==s&&M!==a&&Pa(o,h,l,g,c,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=u&&b.x<=_&&b.y>=p&&b.y<=f&&b!==s&&b!==a&&Pa(o,h,l,g,c,d,b.x,b.y)&&tn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=u&&M.x<=_&&M.y>=p&&M.y<=f&&M!==s&&M!==a&&Pa(o,h,l,g,c,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function rv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Kr(n,s)&&Ip(n,t,t.next,s)&&Qa(n,s)&&Qa(s,n)&&(e.push(n.i,t.i,s.i),eo(t),eo(t.next),t=i=s),t=t.next}while(t!==i);return or(t)}function av(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mv(a,o)){let l=Dp(a,o);a=or(a,a.next),l=or(l,l.next),ja(a,e,t,n,s,r,0),ja(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ov(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Lp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(pv(c))}s.sort(lv);for(let r=0;r<s.length;r++)t=cv(s[r],t);return t}function lv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cv(i,e){let t=uv(i,e);if(!t)return e;let n=Dp(t,i);return or(n,n.next),or(t,t.next)}function uv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Kr(i,t))return t;do{if(Kr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let g=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,a=t.x<t.next.x?t:t.next,g===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let g=Math.abs(s-t.y)/(n-t.x);Qa(t,i)&&(g<h||g===h&&(t.x>a.x||t.x===a.x&&hv(a,t)))&&(a=t,h=g)}t=t.next}while(t!==o);return a}function hv(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function dv(i,e,t,n){let s=i;do s.z===0&&(s.z=hh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fv(s)}function fv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function hh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function pv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Pa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Pp(i,e,t,n,s,r,a,o)}function mv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gv(i,e)&&(Qa(i,e)&&Qa(e,i)&&vv(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||Kr(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Kr(i,e){return i.x===e.x&&i.y===e.y}function Ip(i,e,t,n){let s=pl(tn(i,e,t)),r=pl(tn(i,e,n)),a=pl(tn(t,n,i)),o=pl(tn(t,n,e));return!!(s!==r&&a!==o||s===0&&fl(i,t,e)||r===0&&fl(i,n,e)||a===0&&fl(t,i,n)||o===0&&fl(t,e,n))}function fl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function pl(i){return i>0?1:i<0?-1:0}function gv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ip(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qa(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function vv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Dp(i,e){let t=dh(i.i,i.x,i.y),n=dh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zf(i,e,t,n){let s=dh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var fh=class{static triangulate(e,t,n=2){return nv(e,t,n)}},nr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Hf(e),Vf(n,e);let a=e.length;t.forEach(Hf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Vf(n,t[l]);let o=fh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Hf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Cs=class i extends St{constructor(e=new as([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:yv,b,M=!1,T,S,v,y;if(m){b=m.getSpacedPoints(h),M=!0,d=!1;let W=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,W),S=new X,v=new X,y=new X}d||(f=0,u=0,p=0,_=0);let C=o.extractPoints(c),w=C.shape,P=C.holes;!nr.isClockWise(w)&&(w=w.reverse());for(let W=0,z=P.length;W<z;W++){let K=P[W];nr.isClockWise(K)&&(P[W]=K.reverse())}function E(W){let K=10000000000000001e-36,te=W[0];for(let ne=1;ne<=W.length;ne++){let ve=ne%W.length,we=W[ve],Re=we.x-te.x,Xe=we.y-te.y,Ve=Re*Re+Xe*Xe,G=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(te.x),Math.abs(te.y)),Qe=K*G*G;if(Ve<=Qe){W.splice(ve,1),ne--;continue}te=we}}E(w),P.forEach(E);let I=P.length,F=w;for(let W=0;W<I;W++){let z=P[W];w=w.concat(z)}function k(W,z,K){return z||st("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(z,K)}let D=w.length;function H(W,z,K){let te,ne,ve,we=W.x-z.x,Re=W.y-z.y,Xe=K.x-W.x,Ve=K.y-W.y,G=we*we+Re*Re,Qe=we*Ve-Re*Xe;if(Math.abs(Qe)>Number.EPSILON){let Ie=Math.sqrt(G),at=Math.sqrt(Xe*Xe+Ve*Ve),Ee=z.x-Re/Ie,pt=z.y+we/Ie,Fe=K.x-Ve/at,$e=K.y+Xe/at,N=((Fe-Ee)*Ve-($e-pt)*Xe)/(we*Ve-Re*Xe);te=Ee+we*N-W.x,ne=pt+Re*N-W.y;let A=te*te+ne*ne;if(A<=2)return new Te(te,ne);ve=Math.sqrt(A/2)}else{let Ie=!1;we>Number.EPSILON?Xe>Number.EPSILON&&(Ie=!0):we<-Number.EPSILON?Xe<-Number.EPSILON&&(Ie=!0):Math.sign(Re)===Math.sign(Ve)&&(Ie=!0),Ie?(te=-Re,ne=we,ve=Math.sqrt(G)):(te=we,ne=Re,ve=Math.sqrt(G/2))}return new Te(te/ve,ne/ve)}let U=[];for(let W=0,z=F.length,K=z-1,te=W+1;W<z;W++,K++,te++)K===z&&(K=0),te===z&&(te=0),U[W]=H(F[W],F[K],F[te]);let J=[],q,Q=U.concat();for(let W=0,z=I;W<z;W++){let K=P[W];q=[];for(let te=0,ne=K.length,ve=ne-1,we=te+1;te<ne;te++,ve++,we++)ve===ne&&(ve=0),we===ne&&(we=0),q[te]=H(K[te],K[ve],K[we]);J.push(q),Q=Q.concat(q)}let Z;if(f===0)Z=nr.triangulateShape(F,P);else{let W=[],z=[];for(let K=0;K<f;K++){let te=K/f,ne=u*Math.cos(te*Math.PI/2),ve=p*Math.sin(te*Math.PI/2)+_;for(let we=0,Re=F.length;we<Re;we++){let Xe=k(F[we],U[we],ve);oe(Xe.x,Xe.y,-ne),te===0&&W.push(Xe)}for(let we=0,Re=I;we<Re;we++){let Xe=P[we];q=J[we];let Ve=[];for(let G=0,Qe=Xe.length;G<Qe;G++){let Ie=k(Xe[G],q[G],ve);oe(Ie.x,Ie.y,-ne),te===0&&Ve.push(Ie)}te===0&&z.push(Ve)}}Z=nr.triangulateShape(W,z)}let Y=Z.length,se=p+_;for(let W=0;W<D;W++){let z=d?k(w[W],Q[W],se):w[W];M?(v.copy(T.normals[0]).multiplyScalar(z.x),S.copy(T.binormals[0]).multiplyScalar(z.y),y.copy(b[0]).add(v).add(S),oe(y.x,y.y,y.z)):oe(z.x,z.y,0)}for(let W=1;W<=h;W++)for(let z=0;z<D;z++){let K=d?k(w[z],Q[z],se):w[z];M?(v.copy(T.normals[W]).multiplyScalar(K.x),S.copy(T.binormals[W]).multiplyScalar(K.y),y.copy(b[W]).add(v).add(S),oe(y.x,y.y,y.z)):oe(K.x,K.y,g/h*W)}for(let W=f-1;W>=0;W--){let z=W/f,K=u*Math.cos(z*Math.PI/2),te=p*Math.sin(z*Math.PI/2)+_;for(let ne=0,ve=F.length;ne<ve;ne++){let we=k(F[ne],U[ne],te);oe(we.x,we.y,g+K)}for(let ne=0,ve=P.length;ne<ve;ne++){let we=P[ne];q=J[ne];for(let Re=0,Xe=we.length;Re<Xe;Re++){let Ve=k(we[Re],q[Re],te);M?oe(Ve.x,Ve.y+b[h-1].y,b[h-1].x+K):oe(Ve.x,Ve.y,g+K)}}}B(),j();function B(){let W=s.length/3;if(d){let z=0,K=D*z;for(let te=0;te<Y;te++){let ne=Z[te];ge(ne[2]+K,ne[1]+K,ne[0]+K)}z=h+f*2,K=D*z;for(let te=0;te<Y;te++){let ne=Z[te];ge(ne[0]+K,ne[1]+K,ne[2]+K)}}else{for(let z=0;z<Y;z++){let K=Z[z];ge(K[2],K[1],K[0])}for(let z=0;z<Y;z++){let K=Z[z];ge(K[0]+D*h,K[1]+D*h,K[2]+D*h)}}n.addGroup(W,s.length/3-W,0)}function j(){let W=s.length/3,z=0;ee(F,z),z+=F.length;for(let K=0,te=P.length;K<te;K++){let ne=P[K];ee(ne,z),z+=ne.length}n.addGroup(W,s.length/3-W,1)}function ee(W,z){let K=W.length;for(;--K>=0;){let te=K,ne=K-1;ne<0&&(ne=W.length-1);for(let ve=0,we=h+f*2;ve<we;ve++){let Re=D*ve,Xe=D*(ve+1),Ve=z+te+Re,G=z+ne+Re,Qe=z+ne+Xe,Ie=z+te+Xe;Me(Ve,G,Qe,Ie)}}}function oe(W,z,K){l.push(W),l.push(z),l.push(K)}function ge(W,z,K){V(W),V(z),V(K);let te=s.length/3,ne=x.generateTopUV(n,s,te-3,te-2,te-1);he(ne[0]),he(ne[1]),he(ne[2])}function Me(W,z,K,te){V(W),V(z),V(te),V(z),V(K),V(te);let ne=s.length/3,ve=x.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);he(ve[0]),he(ve[1]),he(ve[3]),he(ve[1]),he(ve[2]),he(ve[3])}function V(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function he(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _v(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uh[s.type]().fromJSON(s)),new i(n,e.options)}},yv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,a),new Te(o,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],g=e[n*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],_=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-g),new Te(d,1-p),new Te(_,1-m)]:[new Te(o,1-l),new Te(h,1-g),new Te(u,1-p),new Te(f,1-m)]}};function _v(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var to=class i extends zl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var os=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,g=e/o,d=t/l,u=[],p=[],_=[],f=[];for(let m=0;m<h;m++){let x=m*d-a;for(let b=0;b<c;b++){let M=b*g-r;p.push(M,-x,0),_.push(0,0,1),f.push(b/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let b=x+c*m,M=x+c*(m+1),T=x+1+c*(m+1),S=x+1+c*m;u.push(b,M,S),u.push(M,T,S)}this.setIndex(u),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function pr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Gf(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Gf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=pr(i[t]);for(let s in n)e[s]=n[s]}return e}function Gf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Np={clone:pr,merge:On},bv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends As{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bv,this.fragmentShader=wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=Mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yl=class extends ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zl=class extends As{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends As{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ml(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:r=e,o=2*t-n;break;case ch:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:a=e,l=2*n-t;break;case ch:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(s-t),_=p*p,f=_*p,m=-d*f+2*d*_-d*p,x=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-u)*f+(1.5+u)*_+.5*p,M=u*f-u*_;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+x*a[c+T]+b*a[l+T]+M*a[g+T];return r}},$l=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),g=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*g+a[l+d]*h;return r}},jl=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ql=class extends Ls{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let p=(n-t)/(s-t),_=1-p;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*p;return r}let d=o*2,u=e-1;for(let p=0;p!==o;++p){let _=a[c+p],f=a[l+p],m=u*d+p*2,x=g[m],b=g[m+1],M=e*d+p*2,T=h[M],S=h[M+1],v=Ev(n,t,x,T,s);r[p]=Fp(v,_,b,S,f)}return r}};function Fp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ev(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Fp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Sv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zr(t,this.TimeBufferType),this.values=zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zr(e.times,Array),values:zr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ml(e.settings)&&(n.settings={inTangents:zr(e.settings.inTangents,Array),outTangents:zr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ql(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Na:t=this.InterpolantFactoryMethodDiscrete;break;case Cl:t=this.InterpolantFactoryMethodLinear;break;case yl:t=this.InterpolantFactoryMethodSmooth;break;case ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ml(this.settings)&&(Wf(this.settings.inTangents,e),Wf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ml(this.settings)&&(qf(this.settings.inTangents,e),qf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Eg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*n,d=g-n,u=g+n;for(let p=0;p!==n;++p){let _=t[g+p];if(_!==t[d+p]||_!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[g+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ml(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Cl;var Ps=class extends ii{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Na;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};ec.prototype.ValueTypeName="color";var tc=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};tc.prototype.ValueTypeName="number";var nc=class extends Ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ft.slerpFlat(r,0,a,c-o,a,c,l);return r}},no=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ii{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Na;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};ic.prototype.ValueTypeName="vector";var sc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,d=c.length;g<d;g+=2){let u=c[g],p=c[g+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Up=new sc,rc=class{constructor(e){this.manager=e!==void 0?e:Up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var gl=new X,vl=new ft,Pi=new X,bi=class extends Mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gl,vl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,vl,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(gl,vl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,vl,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Es=new X,Xf=new Te,Yf=new Te,Hn=class extends bi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ll*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Du*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(Du*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,Xf,Yf),t.subVectors(Yf,Xf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Du*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Jr=class extends bi{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var lr=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Hr=-90,Vr=1,$r=class extends Mi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(Hr,Vr,e,t);s.layers=this.layers,this.add(s);let r=new Hn(Hr,Vr,e,t);r.layers=this.layers,this.add(r);let a=new Hn(Hr,Vr,e,t);a.layers=this.layers,this.add(a);let o=new Hn(Hr,Vr,e,t);o.layers=this.layers,this.add(o);let l=new Hn(Hr,Vr,e,t);l.layers=this.layers,this.add(l);let c=new Hn(Hr,Vr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,g=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(g,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ac=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Gh="\\[\\]\\.:\\/",Tv=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",Av="[^"+Gh.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",Wh),Cv=/(WCOD+)?/.source.replace("WCOD",Av),Lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),Pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),Iv=new RegExp("^"+Rv+Cv+Lv+Pv+"$"),Dv=["material","materials","bones","map"],xl=["__proto__","constructor","prototype"],ph=class{constructor(e,t,n){let s=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tv,"")}static parseTrackName(e){let t=Iv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(xl.includes(n)||xl.includes(t.objectIndex)||xl.includes(s)||xl.includes(r)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=ph;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nw=new Float32Array(1);var mh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ns=Nv();function Nv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Fv(i){Math.abs(i)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),i=_t(i,-65504,65504),ns.floatView[0]=i;let e=ns.uint32View[0],t=e>>23&511;return ns.baseTable[t]+((e&8388607)>>ns.shiftTable[t])}function Uv(i){let e=i>>10;return ns.uint32View[0]=ns.mantissaTable[ns.offsetTable[e]+(i&1023)]+ns.exponentTable[e],ns.floatView[0]}var Ds=class{static toHalfFloat(e){return Fv(e)}static fromHalfFloat(e){return Uv(e)}};function qh(i,e,t,n){let s=Ov(n);switch(t){case Dh:return i*e;case ci:return i*e/s.components*s.byteLength;case hc:return i*e/s.components*s.byteLength;case qn:return i*e*2/s.components*s.byteLength;case dc:return i*e*2/s.components*s.byteLength;case Nh:return i*e*3/s.components*s.byteLength;case Rn:return i*e*4/s.components*s.byteLength;case fr:return i*e*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(i,16)*Math.max(e,8)/4;case fc:case mc:return Math.max(i,8)*Math.max(e,8)/2;case vc:case xc:case _c:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:case fo:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oc:case kc:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case po:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ov(i){switch(i){case En:case ao:return{byteLength:1,components:1};case na:case oo:case $t:return{byteLength:2,components:1};case cc:case uc:return{byteLength:2,components:4};case wi:case lc:case on:return{byteLength:4,components:1};case Ph:case Ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bv(i){let e=new WeakMap;function t(l,c){let h=l.array,g=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,g),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let g=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,g);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let _=d[u],f=d[p];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++u,d[u]=f)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){let f=d[p];i.bufferSubData(h,f.start*g.BYTES_PER_ELEMENT,g,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var zv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hv=`#ifdef USE_ALPHAHASH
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
#endif`,Vv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xv=`#ifdef USE_AOMAP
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
#endif`,Yv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zv=`#ifdef USE_BATCHING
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
#endif`,Kv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qv=`#ifdef USE_IRIDESCENCE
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
#endif`,ex=`#ifdef USE_BUMPMAP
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cx=`#define PI 3.141592653589793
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
} // validated`,ux=`vec3 transformedNormal = objectNormal;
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
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tx=`#ifdef USE_GRADIENTMAP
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
}`,Ax=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Px=`#ifdef USE_ANISOTROPY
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
#endif`,Ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ux=`PhysicalMaterial material;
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
#endif`,Ox=`uniform sampler2D dfgLUT;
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
}`,kx=`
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,Jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qx=`#if defined( USE_MORPHCOLORS )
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
#endif`,e1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`#ifdef USE_MORPHTARGETS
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
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l1=`#ifdef USE_NORMALMAP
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
#endif`,c1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,E1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z1=`uniform sampler2D t2D;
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform float backgroundBlurriness;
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`#include <common>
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
}`,X1=`#if DEPTH_PACKING == 3200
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
}`,Y1=`#define DISTANCE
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
}`,Z1=`#define DISTANCE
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#define LAMBERT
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,ry=`#define NORMAL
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
}`,ay=`#define NORMAL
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
}`,oy=`#define PHONG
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
}`,ly=`#define PHONG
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
}`,cy=`#define STANDARD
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
}`,uy=`#define STANDARD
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
}`,hy=`#define TOON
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
}`,dy=`#define TOON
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
}`,fy=`uniform float size;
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#include <common>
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
}`,gy=`uniform vec3 color;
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
}`,vy=`uniform float rotation;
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
}`,xy=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:zv,alphahash_pars_fragment:Hv,alphamap_fragment:Vv,alphamap_pars_fragment:Gv,alphatest_fragment:Wv,alphatest_pars_fragment:qv,aomap_fragment:Xv,aomap_pars_fragment:Yv,batching_pars_vertex:Zv,batching_vertex:Kv,begin_vertex:Jv,beginnormal_vertex:$v,bsdfs:jv,iridescence_fragment:Qv,bumpmap_pars_fragment:ex,clipping_planes_fragment:tx,clipping_planes_pars_fragment:nx,clipping_planes_pars_vertex:ix,clipping_planes_vertex:sx,color_fragment:rx,color_pars_fragment:ax,color_pars_vertex:ox,color_vertex:lx,common:cx,defaultnormal_vertex:ux,displacementmap_pars_vertex:hx,displacementmap_vertex:dx,emissivemap_fragment:fx,emissivemap_pars_fragment:px,colorspace_fragment:mx,colorspace_pars_fragment:gx,envmap_fragment:vx,envmap_common_pars_fragment:xx,envmap_pars_fragment:yx,envmap_pars_vertex:_x,envmap_physical_pars_fragment:Px,envmap_vertex:Mx,fog_vertex:bx,fog_pars_vertex:wx,fog_fragment:Sx,fog_pars_fragment:Ex,gradientmap_pars_fragment:Tx,lightmap_pars_fragment:Ax,lights_lambert_fragment:Rx,lights_lambert_pars_fragment:Cx,lights_pars_begin:Lx,lights_toon_fragment:Ix,lights_toon_pars_fragment:Dx,lights_phong_fragment:Nx,lights_phong_pars_fragment:Fx,lights_physical_fragment:Ux,lights_physical_pars_fragment:Ox,lights_fragment_begin:kx,lights_fragment_maps:Bx,lights_fragment_end:zx,lightprobes_pars_fragment:Hx,logdepthbuf_fragment:Vx,logdepthbuf_pars_fragment:Gx,logdepthbuf_pars_vertex:Wx,logdepthbuf_vertex:qx,map_fragment:Xx,map_pars_fragment:Yx,map_particle_fragment:Zx,map_particle_pars_fragment:Kx,metalnessmap_fragment:Jx,metalnessmap_pars_fragment:$x,morphinstance_vertex:jx,morphcolor_vertex:Qx,morphnormal_vertex:e1,morphtarget_pars_vertex:t1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:s1,normal_pars_fragment:r1,normal_pars_vertex:a1,normal_vertex:o1,normalmap_pars_fragment:l1,clearcoat_normal_fragment_begin:c1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:h1,iridescence_pars_fragment:d1,opaque_fragment:f1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:v1,dithering_pars_fragment:x1,roughnessmap_fragment:y1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:M1,shadowmap_pars_vertex:b1,shadowmap_vertex:w1,shadowmask_pars_fragment:S1,skinbase_vertex:E1,skinning_pars_vertex:T1,skinning_vertex:A1,skinnormal_vertex:R1,specularmap_fragment:C1,specularmap_pars_fragment:L1,tonemapping_fragment:P1,tonemapping_pars_fragment:I1,transmission_fragment:D1,transmission_pars_fragment:N1,uv_pars_fragment:F1,uv_pars_vertex:U1,uv_vertex:O1,worldpos_vertex:k1,background_vert:B1,background_frag:z1,backgroundCube_vert:H1,backgroundCube_frag:V1,cube_vert:G1,cube_frag:W1,depth_vert:q1,depth_frag:X1,distance_vert:Y1,distance_frag:Z1,equirect_vert:K1,equirect_frag:J1,linedashed_vert:$1,linedashed_frag:j1,meshbasic_vert:Q1,meshbasic_frag:ey,meshlambert_vert:ty,meshlambert_frag:ny,meshmatcap_vert:iy,meshmatcap_frag:sy,meshnormal_vert:ry,meshnormal_frag:ay,meshphong_vert:oy,meshphong_frag:ly,meshphysical_vert:cy,meshphysical_frag:uy,meshtoon_vert:hy,meshtoon_frag:dy,points_vert:fy,points_frag:py,shadow_vert:my,shadow_frag:gy,sprite_vert:vy,sprite_frag:xy},xo=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:cr});r.uniforms.tEquirect.value=t;let a=new gt(s,r),o=t.minFilter;return t.minFilter===Sn&&(t.minFilter=Ct),new $r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Xc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $r(1,10,null),this._boxMesh=new gt(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ls||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Op(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yc(i,e,t){return new xo(i,{minFilter:Sn,generateMipmaps:e,type:$t,colorSpace:ir,depthBuffer:t})}function ra(i,e,t){return new ht({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Gn,blending:cr,depthTest:!1,depthWrite:!1})}function Op(i){return ra(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kp(i){return ra(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yy=256,Bp=256,_y=512,Zh=class{constructor(e){this._cubeMapGenerator=new Xc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Gc(6/r),16),yy),o=Math.min(2*a,Bp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yc(a,!1,!1),n.texture.minFilter=Ct);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=My());let d=this._blurMaterial.uniforms;return d.envMap.value=g.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(g.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ls||e.mapping===Fs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Gc(s),Bp),_y);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function My(){return ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},zi={basic:{uniforms:On([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:On([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:On([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:On([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:On([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Lt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:On([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:On([ze.points,ze.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:On([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:On([ze.common,ze.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:On([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:On([ze.sprite,ze.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:On([ze.common,ze.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:On([ze.lights,ze.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};zi.physical={uniforms:On([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Wc={r:0,b:0,g:0},by=new Ye,rm=new ut;rm.set(-1,0,0,0,1,0,0,0,1);function wy(i,e,t,n,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,h=null,g=0,d=null,u=new WeakMap,p=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=S.mapping;(v===ls||v===Fs||v===so||v===ro)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(T):S=e.get(S)}return S}function f(T){let S=T.background,v=u.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(T,v));let y=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==y){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Zh(i)),v.renderTarget=p.fromTexture(S,y,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function m(T){let S=!1,v=_(T);v===null?b(a,o):v&&v.isColor&&(b(v,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,S){let v=_(S);v&&v.isCubeTexture?(c===void 0&&(c=new gt(new rs(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:pr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rm),c.material.toneMapped=bt.getTransfer(v.colorSpace)!==kt,(h!==v||g!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,g=v.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new gt(new os(2,2),new ht({name:"BackgroundMaterial",uniforms:pr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=bt.getTransfer(v.colorSpace)!==kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||g!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,g=v.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,S){T.getRGB(Wc,Vh(i)),t.buffers.color.setClear(Wc.r,Wc.g,Wc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:m,addToRenderList:x,dispose:M}}function Sy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,R,E,I,F){let k=!1,D=g(P,I,E,R);r!==D&&(r=D,c(r.object)),k=u(P,I,E,F),k&&p(P,I,E,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(P,R,E,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function g(P,R,E,I){let F=I.wireframe===!0,k=n[R.id];k===void 0&&(k={},n[R.id]=k);let D=P.isInstancedMesh===!0?P.id:0,H=k[D];H===void 0&&(H={},k[D]=H);let U=H[E.id];U===void 0&&(U={},H[E.id]=U);let J=U[F];return J===void 0&&(J=d(l()),U[F]=J),J}function d(P){let R=[],E=[],I=[];for(let F=0;F<t;F++)R[F]=0,E[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:E,attributeDivisors:I,object:P,attributes:{},index:null}}function u(P,R,E,I){let F=r.attributes,k=R.attributes,D=0,H=E.getAttributes();for(let U in H)if(H[U].location>=0){let q=F[U],Q=k[U];if(Q===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function p(P,R,E,I){let F={},k=R.attributes,D=0,H=E.getAttributes();for(let U in H)if(H[U].location>=0){let q=k[U];q===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),F[U]=Q,D++}r.attributes=F,r.attributesNum=D,r.index=I}function _(){let P=r.newAttributes;for(let R=0,E=P.length;R<E;R++)P[R]=0}function f(P){m(P,0)}function m(P,R){let E=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;E[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),F[P]!==R&&(i.vertexAttribDivisor(P,R),F[P]=R)}function x(){let P=r.newAttributes,R=r.enabledAttributes;for(let E=0,I=R.length;E<I;E++)R[E]!==P[E]&&(i.disableVertexAttribArray(E),R[E]=0)}function b(P,R,E,I,F,k,D){D===!0?i.vertexAttribIPointer(P,R,E,F,k):i.vertexAttribPointer(P,R,E,I,F,k)}function M(P,R,E,I){_();let F=I.attributes,k=E.getAttributes(),D=R.defaultAttributeValues;for(let H in k){let U=k[H];if(U.location>=0){let J=F[H];if(J===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){let q=J.normalized,Q=J.itemSize,Z=e.get(J);if(Z===void 0)continue;let Y=Z.buffer,se=Z.type,B=Z.bytesPerElement,j=se===i.INT||se===i.UNSIGNED_INT||J.gpuType===lc;if(J.isInterleavedBufferAttribute){let ee=J.data,oe=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,ge=J.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Me=0;Me<U.locationSize;Me++)m(U.location+Me,ee.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<U.locationSize;Me++)f(U.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Me=0;Me<U.locationSize;Me++)b(U.location+Me,Q/U.locationSize,se,q,oe*B,(ge+Q/U.locationSize*Me)*B,j)}else{if(J.isInstancedBufferAttribute){for(let ee=0;ee<U.locationSize;ee++)m(U.location+ee,J.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ee=0;ee<U.locationSize;ee++)f(U.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ee=0;ee<U.locationSize;ee++)b(U.location+ee,Q/U.locationSize,se,q,Q*B,Q/U.locationSize*ee*B,j)}}else if(D!==void 0){let q=D[H];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(U.location,q);break;case 3:i.vertexAttrib3fv(U.location,q);break;case 4:i.vertexAttrib4fv(U.location,q);break;default:i.vertexAttrib1fv(U.location,q)}}}}x()}function T(){C();for(let P in n){let R=n[P];for(let E in R){let I=R[E];for(let F in I){let k=I[F];for(let D in k)h(k[D].object),delete k[D];delete I[F]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let R=n[P.id];for(let E in R){let I=R[E];for(let F in I){let k=I[F];for(let D in k)h(k[D].object),delete k[D];delete I[F]}}delete n[P.id]}function v(P){for(let R in n){let E=n[R];for(let I in E){let F=E[I];if(F[P.id]===void 0)continue;let k=F[P.id];for(let D in k)h(k[D].object),delete k[D];delete F[P.id]}}}function y(P){for(let R in n){let E=n[R],I=P.isInstancedMesh===!0?P.id:0,F=E[I];if(F!==void 0){for(let k in F){let D=F[k];for(let H in D)h(D[H].object),delete D[H];delete F[k]}delete E[I],Object.keys(E).length===0&&delete n[R]}}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:f,disableUnusedAttributes:x}}function Ey(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ty(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Rn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let y=v===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==En&&v!==on&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:S}}function Ay(i){let e=this,t=null,n=0,s=!1,r=!1,a=new _i,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,d){let u=g.length!==0||d||n!==0||s;return s=d,n=g.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,d){t=h(g,d,0)},this.setState=function(g,d,u){let p=g.clippingPlanes,_=g.clipIntersection,f=g.clipShadows,m=i.get(g);if(!s||p===null||p.length===0||r&&!f)r?h(null):c();else{let x=r?0:n,b=x*4,M=m.clippingState||null;l.value=M,M=h(p,d,b,u);for(let T=0;T!==b;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(g,d,u,p){let _=g!==null?g.length:0,f=null;if(_!==0){if(f=l.value,p!==!0||f===null){let m=u+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let b=0,M=u;b!==_;++b,M+=4)a.copy(g[b]).applyMatrix4(x,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var zp=256,Ry=3,Cy=20,am=256,om=16,Ly=3,Py=new X,Iy=new Lt,Zc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Py}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Iy));let f=new $r(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=g,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zp,Gc(e))}_fromTexture(e,t){e.mapping===ls||e.mapping===Fs?this._setSize(e.image.length===0?zp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yc(e,!1,!1),n=Math.log2(e)-Ry;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dy(),this._integrationMaterial=Ny());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/om);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ly)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(am*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Dy(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${am}u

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
	`)}function Ny(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:om}},`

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
	`)}function Fy(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cy}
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
	`)}function Uy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===so||u===ro)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new xo(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===so||u===ro,_=u===ls||u===Fs;if(p||_){let f=t.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Zc(i)),f=p?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let x=d.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Zc(i)),f=p?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,u){return u===so?d.mapping=ls:u===ro&&(d.mapping=Fs),d}function l(d){let u=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Oy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function ky(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let f in _)e.update(_[f],i.ARRAY_BUFFER)}function g(p){let _=p.index,f=p.attributes.position,m=0;if(f===void 0)return;let x=_!==null?_.count:f.count-1,b=f.count>=65535?Ha:za,M=new b(Math.ceil(x/3)*6,1),T=M.array;if(_!==null){let v=_.array;m=_.version;for(let y=0,C=0;y<x;y+=3){let w=v[y+0],P=v[y+1],R=v[y+2];T[C++]=w,T[C++]=P,T[C++]=P,T[C++]=R,T[C++]=R,T[C++]=w}}else{m=f.version;for(let v=0,y=0;v<x;v+=3){let C=v+0,w=v+1,P=v+2;T[y++]=C,T[y++]=w,T[y++]=w,T[y++]=P,T[y++]=P,T[y++]=C}}M.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function d(p){let _=r.get(p);if(_){let f=p.index;f!==null&&_.version<f.version&&g(p)}else g(p);return r.get(p)}function u(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function By(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,d){i.drawElements(n,d,r,g*a),t.update(d,n,1)}function c(g,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,g*a,u),t.update(d,n,u))}function h(g,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,g,0,u);let _=0;for(let f=0;f<u;f++)_+=d[f];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hy(i,e,t){let n=new WeakMap,s=new Ze;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==g){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*T*4*g),v=new sr(S,M,T,g);v.type=on,v.needsUpdate=!0;let y=b*4;for(let w=0;w<g;w++){let P=f[w],R=m[w],E=x[w],I=M*T*4*w;for(let F=0;F<P.count;F++){let k=F*y;u===!0&&(s.fromBufferAttribute(P,F),S[I+k+0]=s.x,S[I+k+1]=s.y,S[I+k+2]=s.z,S[I+k+3]=0),p===!0&&(s.fromBufferAttribute(R,F),S[I+k+4]=s.x,S[I+k+5]=s.y,S[I+k+6]=s.z,S[I+k+7]=0),_===!0&&(s.fromBufferAttribute(E,F),S[I+k+8]=s.x,S[I+k+9]=s.y,S[I+k+10]=s.z,S[I+k+11]=E.itemSize===4?s.w:1)}}d={count:g,texture:v,size:new Te(M,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Vy(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,g=c.geometry,d=e.get(c,g);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Gy={[bh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function Wy(i,e,t,n,s,r){let a=new Bt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new St;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let g=new Yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new gt(h,g),u=new Jr(-1,1,1,-1,0,1),p=null,_=null,f=!1,m,x=null,b=[],M=!1,T=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let y=0;y<b.length;y++){let C=b[y];C.setSize&&C.setSize(S,v)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;let v=a.width,y=a.height;b.length>0&&o===null&&(o=new Bt(v,y,{type:$t,depthBuffer:!1,stencilBuffer:!1}),l=new Bt(v,y,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(w=>w.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ti(v,y),r===!0&&(c.format=ki,c.type=dr)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let w=0;w<b.length;w++){let P=b[w];P.setSize&&P.setSize(v,y),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,v){if(f||S.toneMapping===li&&b.length===0)return!1;if(x=v,v!==null){let y=v.width,C=v.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=li,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,f=!0;let v=performance.now(),y=(v-T)/1e3;T=v;let C=a,w=o;for(let P=0;P<b.length;P++){let R=b[P];R.enabled!==!1&&(R.render(S,w,C,y),R.needsSwap!==!1&&(C=w,w=w===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,g.defines={},bt.getTransfer(p)===kt&&(g.defines.SRGB_TRANSFER="");let P=Gy[_];P&&(g.defines[P]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(x),S.render(d,u),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),g.dispose()}}var lm=new mn,cm=new ti(1,1),um=new Xa(1),hm=new sr,dm=new Dl,fm=new Wa,Hp=[],Vp=[],Gp=new Float32Array(16),Wp=new Float32Array(9),qp=new Float32Array(4);function aa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jc(i,e){let t=Vp[e];t===void 0&&(t=new Int32Array(e),Vp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),vn(t,e)}}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),vn(t,e)}}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),vn(t,e)}}function Ky(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;qp.set(n),i.uniformMatrix2fv(this.addr,!1,qp),vn(t,n)}}function Jy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),vn(t,n)}}function $y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Gp.set(n),i.uniformMatrix4fv(this.addr,!1,Gp),vn(t,n)}}function jy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),vn(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),vn(t,e)}}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),vn(t,e)}}function n_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),vn(t,e)}}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),vn(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),vn(t,e)}}function $c(i){return i.version===0&&(i.compareFunction=kh,i.needsUpdate=!0),i}function a_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$c(cm):r=lm,t.setTexture2D(e||r,s)}function o_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dm,s)}function l_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$c(um):r=fm,t.setTextureCube(e||r,s)}function c_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hm,s)}function u_(i){switch(i){case 5126:return qy;case 35664:return Xy;case 35665:return Yy;case 35666:return Zy;case 35674:return Ky;case 35675:return Jy;case 35676:return $y;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function h_(i,e){i.uniform1fv(this.addr,e)}function d_(i,e){let t=aa(e,this.size,2);i.uniform2fv(this.addr,t)}function f_(i,e){let t=aa(e,this.size,3);i.uniform3fv(this.addr,t)}function p_(i,e){let t=aa(e,this.size,4);i.uniform4fv(this.addr,t)}function m_(i,e){let t=aa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g_(i,e){let t=aa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v_(i,e){let t=aa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x_(i,e){i.uniform1iv(this.addr,e)}function y_(i,e){i.uniform2iv(this.addr,e)}function __(i,e){i.uniform3iv(this.addr,e)}function M_(i,e){i.uniform4iv(this.addr,e)}function b_(i,e){i.uniform1uiv(this.addr,e)}function w_(i,e){i.uniform2uiv(this.addr,e)}function S_(i,e){i.uniform3uiv(this.addr,e)}function E_(i,e){i.uniform4uiv(this.addr,e)}function T_(i,e,t){let n=this.cache,s=e.length,r=Jc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$c(cm):a=lm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function A_(i,e,t){let n=this.cache,s=e.length,r=Jc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||dm,r[a])}function R_(i,e,t){let n=this.cache,s=e.length,r=Jc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$c(um):a=fm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function C_(i,e,t){let n=this.cache,s=e.length,r=Jc(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hm,r[a])}function L_(i){switch(i){case 5126:return h_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return v_;case 5124:case 35670:return x_;case 35667:case 35671:return y_;case 35668:case 35672:return __;case 35669:case 35673:return M_;case 5125:return b_;case 36294:return w_;case 36295:return S_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}var Kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L_(t.type)}},$h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function Xp(i,e){i.seq.push(e),i.map[e.id]=e}function P_(i,e,t){let n=i.name,s=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),a=Xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xp(t,c===void 0?new Kh(o,i,e):new Jh(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new $h(o),Xp(t,g)),t=g}}}var sa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);P_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var I_=37297,D_=0;function N_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zp=new ut;function F_(i){bt._getMatrix(Zp,bt.workingColorSpace,i);let e=`mat3( ${Zp.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case Fa:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N_(i.getShaderSource(e),o)}else return r}function U_(i,e){let t=F_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O_={[bh]:"Linear",[wh]:"Reinhard",[Sh]:"Cineon",[Eh]:"ACESFilmic",[Ah]:"AgX",[Rh]:"Neutral",[Th]:"Custom"};function k_(i,e){let t=O_[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new X;function B_(){bt.getLuminanceCoefficients(qc);let i=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function H_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function vo(i){return i!==""}function Jp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $p(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(i){return i.replace(G_,W_)}function W_(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jh(t)}var q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(i){return i.replace(q_,X_)}function X_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Y_={[io]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function Z_(i){return Y_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K_={[Fs]:"ENVMAP_MODE_REFRACTION"};function J_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $_={[Mh]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[pp]:"ENVMAP_BLENDING_ADD"};function j_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$_[i.combine]||"ENVMAP_BLENDING_NONE"}function Q_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Z_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J_(t),g=j_(t),d=z_(t),u=H_(r),p=s.createProgram(),_,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(vo).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(vo).join(`
`),f.length>0&&(f+=`
`)):(_=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),f=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?vt.tonemapping_pars_fragment:"",t.toneMapping!==li?k_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,U_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),a=jh(a),a=Jp(a,t),a=$p(a,t),o=jh(o),o=Jp(o,t),o=$p(o,t),a=jp(a),o=jp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===ui?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ui?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=m+_+a,b=m+f+o,M=Yp(s,s.VERTEX_SHADER,x),T=Yp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(M)||"",E=s.getShaderInfoLog(T)||"",I=P.trim(),F=R.trim(),k=E.trim(),D=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let U=Kp(s,M,"vertex"),J=Kp(s,T,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+U+`
`+J)}else I!==""?nt("WebGLProgram: Program Info Log:",I):(F===""||k==="")&&(H=!1);H&&(w.diagnostics={runnable:D,programLog:I,vertexShader:{log:F,prefix:_},fragmentShader:{log:k,prefix:f}})}s.deleteShader(M),s.deleteShader(T),v=new sa(s,p),y=V_(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,I_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var eM=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ed(e),t.set(e,n)),n}},ed=class{constructor(e){this.id=eM++,this.code=e,this.usedTimes=0}};function tM(i){return i===qn||i===fo||i===po}function nM(i,e,t,n,s,r){let a=new ka,o=new Qh,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,C,w,P,R){let E=w.fog,I=P.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=e.get(v.envMap||F,k),H=d[v.type],U=n.precision;v.precision!==null&&(U=n.getMaxPrecision(v.precision),U!==v.precision&&nt("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=J!==void 0?J.length:0,Q=0;I.morphAttributes.position!==void 0&&(Q=1),I.morphAttributes.normal!==void 0&&(Q=2),I.morphAttributes.color!==void 0&&(Q=3);let Z,Y,se,B;if(H){let ke=zi[H];Z=ke.vertexShader,Y=ke.fragmentShader}else{Z=v.vertexShader,Y=v.fragmentShader;let ke=o.getVertexShaderStage(v),dt=o.getFragmentShaderStage(v);o.update(v,ke,dt),se=ke.id,B=dt.id}let j=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),oe=P.isInstancedMesh===!0,ge=P.isBatchedMesh===!0,Me=!!v.map,V=!!v.matcap,he=!!D,W=he&&D.isPMREMTexture===!0,z=!!v.aoMap,K=!!v.lightMap,te=!!v.bumpMap&&v.wireframe===!1,ne=!!v.normalMap,ve=!!v.displacementMap,we=!!v.emissiveMap,Re=!!v.metalnessMap,Xe=!!v.roughnessMap,Ve=v.anisotropy>0,G=v.clearcoat>0,Qe=v.diffuseRoughness>0,Ie=v.dispersion>0,at=v.retroreflectivity>0,Ee=v.iridescence>0,pt=v.sheen>0,Fe=v.transmission>0,$e=Ve&&!!v.anisotropyMap,N=G&&!!v.clearcoatMap,A=G&&!!v.clearcoatNormalMap,ie=G&&!!v.clearcoatRoughnessMap,me=Qe&&!!v.diffuseRoughnessMap,fe=Ee&&!!v.iridescenceMap,_e=Ee&&!!v.iridescenceThicknessMap,Le=pt&&!!v.sheenColorMap,de=pt&&!!v.sheenRoughnessMap,pe=!!v.specularMap,Ne=!!v.specularColorMap,Ce=!!v.specularIntensityMap,O=Fe&&!!v.transmissionMap,le=Fe&&!!v.thicknessMap,ye=!!v.gradientMap,be=!!v.alphaMap,Ae=v.alphaTest>0,Pe=!!v.alphaHash,tt=!!v.extensions,xe=li;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(xe=i.toneMapping);let je=W?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ge={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:Y,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:B,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:ge,batchingColor:ge&&P._colorsTexture!==null,instancing:oe,instancingColor:oe&&P.instanceColor!==null,instancingMorph:oe&&P.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Me,matcap:V,envMap:he,envMapMode:he&&D.mapping,envMapPMREM:W,envMapMaxLod:W?je.length-1:null,envMapSize:W?je[0].width:null,aoMap:z,lightMap:K,bumpMap:te,normalMap:ne,displacementMap:ve,emissiveMap:we,normalMapObjectSpace:ne&&v.normalMapType===vp,normalMapTangentSpace:ne&&v.normalMapType===Fh,packedNormalMap:ne&&v.normalMapType===Fh&&tM(v.normalMap.format),metalnessMap:Re,roughnessMap:Xe,anisotropy:Ve,anisotropyMap:$e,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:ie,diffuseRoughness:Qe,diffuseRoughnessMap:me,dispersion:Ie,retroreflection:at,iridescence:Ee,iridescenceMap:fe,iridescenceThicknessMap:_e,sheen:pt,sheenColorMap:Le,sheenRoughnessMap:de,specularMap:pe,specularColorMap:Ne,specularIntensityMap:Ce,transmission:Fe,transmissionMap:O,thicknessMap:le,gradientMap:ye,opaque:v.transparent===!1&&v.blending===Qr&&v.alphaToCoverage===!1,alphaMap:be,alphaTest:Ae,alphaHash:Pe,combine:v.combine,mapUv:Me&&u(v.map.channel),aoMapUv:z&&u(v.aoMap.channel),lightMapUv:K&&u(v.lightMap.channel),bumpMapUv:te&&u(v.bumpMap.channel),normalMapUv:ne&&u(v.normalMap.channel),displacementMapUv:ve&&u(v.displacementMap.channel),emissiveMapUv:we&&u(v.emissiveMap.channel),metalnessMapUv:Re&&u(v.metalnessMap.channel),roughnessMapUv:Xe&&u(v.roughnessMap.channel),anisotropyMapUv:$e&&u(v.anisotropyMap.channel),clearcoatMapUv:N&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:de&&u(v.sheenRoughnessMap.channel),specularMapUv:pe&&u(v.specularMap.channel),specularColorMapUv:Ne&&u(v.specularColorMap.channel),specularIntensityMapUv:Ce&&u(v.specularIntensityMap.channel),transmissionMapUv:O&&u(v.transmissionMap.channel),thicknessMapUv:le&&u(v.thicknessMap.channel),alphaMapUv:be&&u(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ne||Ve),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Me||be),fog:!!E,useFog:v.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&ne===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ee,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Me&&v.map.isVideoTexture===!0&&bt.getTransfer(v.map.colorSpace)===kt,decodeVideoTextureEmissive:we&&v.emissiveMap.isVideoTexture===!0&&bt.getTransfer(v.emissiveMap.colorSpace)===kt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Jt,flipSided:v.side===Gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:tt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&v.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function _(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)y.push(C),y.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(f(y,v),m(y,v)),y.push(v.customProgramCacheKey),y.join()}function f(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let y=d[v.type],C;if(y){let w=zi[y];C=Np.clone(w.uniforms)}else C=v.uniforms;return C}function b(v,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new Q_(i,y,v,s),c.push(C),h.set(y,C)),C}function M(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function iM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function em(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,p,_,f,m){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},i[e]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=p,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=f,x.group=m),e++,x}function l(d,u,p,_,f,m,x){x.reversedDepth===!0&&(f=-f);let b=o(d,u,p,_,f,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(d,u,p,_,f,m){let x=o(d,u,p,_,f,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,u){t.length>1&&t.sort(d||sM),n.length>1&&n.sort(u||em),s.length>1&&s.sort(u||em)}function g(){for(let d=e,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function rM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new tm,i.set(n,[a])):s>=r.length?(a=new tm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function aM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Lt};break;case"SpotLight":t={position:new X,direction:new X,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":t={color:new Lt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function oM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lM=0;function cM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function uM(i){let e=new aM,t=oM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new Ye,a=new Ye;function o(c){let h=0,g=0,d=0,u=0,p=0,_=0,f=0,m=0,x=0,b=0,M=0,T=0,S=0,v=0,y=0,C=0;c.sort(cM);for(let P=0,R=c.length;P<R;P++){let E=c[P],I=E.color,F=E.intensity,k=E.distance,D=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===qn?D=E.shadow.map.texture:D=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=I.r*F,g+=I.g*F,d+=I.b*F;else if(E.isSunLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,J=t.get(E);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=D;let q=U.getViewportCount();for(let Q=0;Q<q;Q++)n.sunShadowMatrix[_+Q]=U.getMatrix(Q),n.sunShadowCascade[_+Q]=U._cascadeData[Q];_+=q,p++}n.sun[u]=H,u++}else if(E.isDirectionalLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,J=t.get(E);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize=U.mapSize,n.directionalShadow[f]=J,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=E.shadow.matrix,T++}n.directional[f]=H,f++}else if(E.isSpotLight){let H=e.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(I).multiplyScalar(F),H.distance=k,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,n.spot[x]=H;let U=E.shadow;if(E.map&&(n.spotLightMap[y]=E.map,y++,U.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[x]=U.matrix,E.castShadow){let J=t.get(E);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize=U.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=D,v++}x++}else if(E.isRectAreaLight){let H=e.get(E);H.color.copy(I).multiplyScalar(F),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),n.rectArea[b]=H,b++}else if(E.isPointLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let U=E.shadow,J=t.get(E);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize=U.mapSize,J.shadowCameraNear=U.camera.near,J.shadowCameraFar=U.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=E.shadow.matrix,S++}n.point[m]=H,m++}else if(E.isHemisphereLight){let H=e.get(E);H.skyColor.copy(E.color).multiplyScalar(F),H.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[M]=H,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=d;let w=n.hash;(w.sunLength!==u||w.directionalLength!==f||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==T||w.numPointShadows!==S||w.numSpotShadows!==v||w.numSpotMaps!==y)&&(n.sun.length=u,n.directional.length=f,n.spot.length=x,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,w.sunLength=u,w.directionalLength=f,w.pointLength=m,w.spotLength=x,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=T,w.numPointShadows=S,w.numSpotShadows=v,w.numSpotMaps=y,n.version=lM++)}function l(c,h){let g=0,d=0,u=0,p=0,_=0,f=0,m=h.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let M=c[x];if(M.isSunLight){let T=n.sun[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function nm(i){let e=new uM(i),t=[],n=[],s=[];function r(g){h.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function l(){e.setup(t),s.sort((g,d)=>g.priority-d.priority||g.id-d.id)}function c(g){e.setupView(t,g)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nm(i),e.set(s,[o])):r>=a.length?(o=new nm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fM=`uniform sampler2D shadow_pass;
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
}`,pM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],mM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],im=new Ye,go=new X,Yh=new X;function gM(i,e,t){let n=new rr,s=new Te,r=new Te,a=new Ze,o=new Zl,l=new Kl,c={},h=t.maxTextureSize,g={[Ns]:Gn,[Gn]:Ns,[Jt]:Jt},d=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:dM,fragmentShader:fM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new St;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new gt(p,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let m=this.type;this.render=function(S,v,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===Jf&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(cr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let E=m!==this.type;E&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=S.length;I<F;I++){let k=S[I],D=k.shadow;if(D===void 0){nt("WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let H=D.getFrameExtents();s.multiply(H),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,D.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=U,D.map===null||E===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===jr){if(k.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Bt(s.x,s.y,{format:qn,type:$t,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),D.map.texture.name=k.name+".shadowMap",D.map.depthTexture=new ti(s.x,s.y,on),D.map.depthTexture.name=k.name+".shadowMapDepth",D.map.depthTexture.format=Ni,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=wt,D.map.depthTexture.magFilter=wt}else k.isPointLight?(D.map=new xo(s.x),D.map.depthTexture=new Xa(s.x,wi)):(D.map=new Bt(s.x,s.y),D.map.depthTexture=new ti(s.x,s.y,wi)),D.map.depthTexture.name=k.name+".shadowMap",D.map.depthTexture.format=Ni,this.type===io?(D.map.depthTexture.compareFunction=U?Oh:Uh,D.map.depthTexture.minFilter=Ct,D.map.depthTexture.magFilter=Ct):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=wt,D.map.depthTexture.magFilter=wt);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let J=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();k.isPointLight!==!0&&D.updateMatrices(k,y);let q=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:y.layers;for(let Q=0;Q<J;Q++){let Z=D.getCamera(Q);if(k.isPointLight){let Y=D.camera,se=D.matrix,B=k.distance||Y.far;B!==Y.far&&(Y.far=B,Y.updateProjectionMatrix()),go.setFromMatrixPosition(k.matrixWorld),Y.position.copy(go),Yh.copy(Y.position),Yh.add(pM[Q]),Y.up.copy(mM[Q]),Y.lookAt(Yh),Y.updateMatrixWorld(),se.makeTranslation(-go.x,-go.y,-go.z),im.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),D._frustum.setFromProjectionMatrix(im,Y.coordinateSystem,Y.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(D.map),i.clear());let Y=D.getViewport(Q);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),R.viewport(a)}n=D.getFrustum(Q),M(v,y,Z,k,q,this.type)}D.isPointLightShadow!==!0&&this.type===jr&&x(D,y),D.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(C,w,P)};function x(S,v){let y=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new Bt(s.x,s.y,{format:qn,type:$t}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,y,d,_,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,y,u,_,null)}function b(S,v,y,C){let w=null,P=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)w=P;else if(w=y.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=w.uuid,E=v.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let F=I[E];F===void 0&&(F=w.clone(),I[E]=F,v.addEventListener("dispose",T)),w=F}if(w.visible=v.visible,w.wireframe=v.wireframe,C===jr?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:g[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=y}return w}function M(S,v,y,C,w,P){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===jr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let I=e.update(S),F=S.material;if(Array.isArray(F)){let k=I.groups;for(let D=0,H=k.length;D<H;D++){let U=k[D],J=F[U.materialIndex];if(J&&J.visible){let q=b(S,J,C,P);S.onBeforeShadow(i,S,v,y,I,q,U),i.renderBufferDirect(y,null,I,q,S,U),S.onAfterShadow(i,S,v,y,I,q,U)}}}else if(F.visible){let k=b(S,F,C,P);S.onBeforeShadow(i,S,v,y,I,k,null),i.renderBufferDirect(y,null,I,k,S,null),S.onAfterShadow(i,S,v,y,I,k,null)}}let E=S.children;for(let I=0,F=E.length;I<F;I++)M(E[I],v,y,C,w,P)}function T(S){S.target.removeEventListener("dispose",T);for(let y in c){let C=c[y],w=S.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function vM(i,e){function t(){let O=!1,le=new Ze,ye=null,be=new Ze(0,0,0,0);return{setMask:function(Ae){ye!==Ae&&!O&&(i.colorMask(Ae,Ae,Ae,Ae),ye=Ae)},setLocked:function(Ae){O=Ae},setClear:function(Ae,Pe,tt,xe,je){je===!0&&(Ae*=xe,Pe*=xe,tt*=xe),le.set(Ae,Pe,tt,xe),be.equals(le)===!1&&(i.clearColor(Ae,Pe,tt,xe),be.copy(le))},reset:function(){O=!1,ye=null,be.set(-1,0,0,0)}}}function n(){let O=!1,le=!1,ye=null,be=null,Ae=null;return{setReversed:function(Pe){if(le!==Pe){let tt=e.get("EXT_clip_control");Pe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),le=Pe;let xe=Ae;Ae=null,this.setClear(xe)}},getReversed:function(){return le},setTest:function(Pe){Pe?ee(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Pe){ye!==Pe&&!O&&(i.depthMask(Pe),ye=Pe)},setFunc:function(Pe){if(le&&(Pe=Rp[Pe]),be!==Pe){switch(Pe){case Ml:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Pe}},setLocked:function(Pe){O=Pe},setClear:function(Pe){Ae!==Pe&&(Ae=Pe,le&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){O=!1,ye=null,be=null,Ae=null,le=!1}}}function s(){let O=!1,le=null,ye=null,be=null,Ae=null,Pe=null,tt=null,xe=null,je=null;return{setTest:function(Ge){O||(Ge?ee(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ge){le!==Ge&&!O&&(i.stencilMask(Ge),le=Ge)},setFunc:function(Ge,ke,dt){(ye!==Ge||be!==ke||Ae!==dt)&&(i.stencilFunc(Ge,ke,dt),ye=Ge,be=ke,Ae=dt)},setOp:function(Ge,ke,dt){(Pe!==Ge||tt!==ke||xe!==dt)&&(i.stencilOp(Ge,ke,dt),Pe=Ge,tt=ke,xe=dt)},setLocked:function(Ge){O=Ge},setClear:function(Ge){je!==Ge&&(i.clearStencil(Ge),je=Ge)},reset:function(){O=!1,le=null,ye=null,be=null,Ae=null,Pe=null,tt=null,xe=null,je=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},g={},d={},u=new WeakMap,p=[],_=null,f=!1,m=null,x=null,b=null,M=null,T=null,S=null,v=null,y=new Lt(0,0,0),C=0,w=!1,P=null,R=null,E=null,I=null,F=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,H=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=H>=2);let J=null,q={},Q=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),Y=new Ze().fromArray(Q),se=new Ze().fromArray(Z);function B(O,le,ye,be){let Ae=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(O,Pe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<ye;tt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(le+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Pe}let j={};j[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(Ts),ne(!1),ve(gh),ee(i.CULL_FACE),K(cr);function ee(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function oe(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function ge(O,le){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===le&&d[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),d[i.DRAW_FRAMEBUFFER]=le,d[i.READ_FRAMEBUFFER]=le,!0):d[O]===le?!1:(i.bindFramebuffer(O,le),d[O]=le,!0)}function Me(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function V(O,le){let ye=p,be=!1;if(O){ye=u.get(le),ye===void 0&&(ye=[],u.set(le,ye));let Ae=O.textures;if(ye.length!==Ae.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,tt=Ae.length;Pe<tt;Pe++)ye[Pe]=i.COLOR_ATTACHMENT0+Pe;ye.length=Ae.length,be=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,be=!0);be&&i.drawBuffers(ye)}function he(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let W={[ur]:i.FUNC_ADD,[$f]:i.FUNC_SUBTRACT,[jf]:i.FUNC_REVERSE_SUBTRACT};W[Qf]=i.MIN,W[ep]=i.MAX;let z={[tp]:i.ZERO,[ta]:i.ONE,[np]:i.SRC_COLOR,[_h]:i.SRC_ALPHA,[lp]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[sp]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[hr]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[rp]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[up]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[dp]:i.ONE_MINUS_CONSTANT_ALPHA};function K(O,le,ye,be,Ae,Pe,tt,xe,je,Ge){if(O===cr){f===!0&&(oe(i.BLEND),f=!1);return}if(f===!1&&(ee(i.BLEND),f=!0),O!==ea){if(O!==m||Ge!==w){if((x!==ur||T!==ur)&&(i.blendEquation(i.FUNC_ADD),x=ur,T=ur),Ge)switch(O){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vh:i.blendFunc(i.ONE,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",O);break}else switch(O){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",O);break}b=null,M=null,S=null,v=null,y.set(0,0,0),C=0,m=O,w=Ge}return}Ae=Ae||le,Pe=Pe||ye,tt=tt||be,(le!==x||Ae!==T)&&(i.blendEquationSeparate(W[le],W[Ae]),x=le,T=Ae),(ye!==b||be!==M||Pe!==S||tt!==v)&&(i.blendFuncSeparate(z[ye],z[be],z[Pe],z[tt]),b=ye,M=be,S=Pe,v=tt),(xe.equals(y)===!1||je!==C)&&(i.blendColor(xe.r,xe.g,xe.b,je),y.copy(xe),C=je),m=O,w=!1}function te(O,le){O.side===Jt?oe(i.CULL_FACE):ee(i.CULL_FACE);let ye=O.side===Gn;le&&(ye=!ye),ne(ye),O.blending===Qr&&O.transparent===!1?K(cr):K(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let be=O.stencilWrite;o.setTest(be),be&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(O){P!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),P=O)}function ve(O){O!==Zf?(ee(i.CULL_FACE),O!==R&&(O===gh?i.cullFace(i.BACK):O===Kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),R=O}function we(O){O!==E&&(D&&i.lineWidth(O),E=O)}function Re(O,le,ye){O?(ee(i.POLYGON_OFFSET_FILL),(I!==le||F!==ye)&&(I=le,F=ye,a.getReversed()&&(le=-le,ye=-ye),i.polygonOffset(le,ye))):oe(i.POLYGON_OFFSET_FILL)}function Xe(O){O?ee(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function Ve(O){O===void 0&&(O=i.TEXTURE0+k-1),J!==O&&(i.activeTexture(O),J=O)}function G(O,le,ye){ye===void 0&&(J===null?ye=i.TEXTURE0+k-1:ye=J);let be=q[ye];be===void 0&&(be={type:void 0,texture:void 0},q[ye]=be),(be.type!==O||be.texture!==le)&&(J!==ye&&(i.activeTexture(ye),J=ye),i.bindTexture(O,le||j[O]),be.type=O,be.texture=le)}function Qe(){let O=q[J];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function pt(){try{i.texSubImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function N(){try{i.texStorage2D(...arguments)}catch(O){st("WebGLState:",O)}}function A(){try{i.texStorage3D(...arguments)}catch(O){st("WebGLState:",O)}}function ie(){try{i.texImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function me(){try{i.texImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function fe(O){return g[O]!==void 0?g[O]:i.getParameter(O)}function _e(O,le){g[O]!==le&&(i.pixelStorei(O,le),g[O]=le)}function Le(O){Y.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function de(O){se.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),se.copy(O))}function pe(O,le){let ye=c.get(le);ye===void 0&&(ye=new WeakMap,c.set(le,ye));let be=ye.get(O);be===void 0&&(be=i.getUniformBlockIndex(le,O.name),i.uniformBlockBinding(le,be,be),ye.set(O,be))}function Ne(O,le,ye){let Ae=c.get(le).get(O);l[Ae]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,ye),l[Ae]=ye)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},J=null,q={},d={},l={},u=new WeakMap,p=[],_=null,f=!1,m=null,x=null,b=null,M=null,T=null,S=null,v=null,y=new Lt(0,0,0),C=0,w=!1,P=null,R=null,E=null,I=null,F=null,Y.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:oe,bindFramebuffer:ge,getBoundFramebuffer:Me,drawBuffers:V,useProgram:he,setBlending:K,setMaterial:te,setFlipSided:ne,setCullFace:ve,setLineWidth:we,setPolygonOffset:Re,setScissorTest:Xe,activeTexture:Ve,bindTexture:G,unbindTexture:Qe,compressedTexImage2D:Ie,compressedTexImage3D:at,texImage2D:ie,texImage3D:me,pixelStorei:_e,getParameter:fe,updateUBOMapping:pe,uniformBlockBinding:Ne,texStorage2D:N,texStorage3D:A,texSubImage2D:Ee,texSubImage3D:pt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:$e,scissor:Le,viewport:de,reset:Ce}}function xM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,g=new Set,d,u=new WeakMap,p=new Set,_=new FinalizationRegistry(N=>p.delete(N)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,A){return f?new OffscreenCanvas(N,A):Oa("canvas")}function x(N,A,ie){let me=1,fe=$e(N);if((fe.width>ie||fe.height>ie)&&(me=ie/Math.max(fe.width,fe.height)),me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let _e=Math.floor(me*fe.width),Le=Math.floor(me*fe.height);d===void 0&&(d=m(_e,Le));let de=A?m(_e,Le):d;return de.width=_e,de.height=Le,de.getContext("2d").drawImage(N,0,0,_e,Le),nt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+_e+"x"+Le+")."),de}else return"data"in N&&nt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),N;return N}function b(N){return N.type===on&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){i.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,A,ie,me,fe,_e=!1){if(N!==null){if(i[N]!==void 0)return i[N];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Le;me&&(Le=e.get("EXT_texture_norm16"),Le||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=A;if(A===i.RED&&(ie===i.FLOAT&&(de=i.R32F),ie===i.HALF_FLOAT&&(de=i.R16F),ie===i.UNSIGNED_BYTE&&(de=i.R8),ie===i.UNSIGNED_SHORT&&Le&&(de=Le.R16_EXT),ie===i.SHORT&&Le&&(de=Le.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(de=i.R8UI),ie===i.UNSIGNED_SHORT&&(de=i.R16UI),ie===i.UNSIGNED_INT&&(de=i.R32UI),ie===i.BYTE&&(de=i.R8I),ie===i.SHORT&&(de=i.R16I),ie===i.INT&&(de=i.R32I)),A===i.RG&&(ie===i.FLOAT&&(de=i.RG32F),ie===i.HALF_FLOAT&&(de=i.RG16F),ie===i.UNSIGNED_BYTE&&(de=i.RG8),ie===i.UNSIGNED_SHORT&&Le&&(de=Le.RG16_EXT),ie===i.SHORT&&Le&&(de=Le.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(de=i.RG8UI),ie===i.UNSIGNED_SHORT&&(de=i.RG16UI),ie===i.UNSIGNED_INT&&(de=i.RG32UI),ie===i.BYTE&&(de=i.RG8I),ie===i.SHORT&&(de=i.RG16I),ie===i.INT&&(de=i.RG32I)),A===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(de=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(de=i.RGB16UI),ie===i.UNSIGNED_INT&&(de=i.RGB32UI),ie===i.BYTE&&(de=i.RGB8I),ie===i.SHORT&&(de=i.RGB16I),ie===i.INT&&(de=i.RGB32I)),A===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),ie===i.UNSIGNED_INT&&(de=i.RGBA32UI),ie===i.BYTE&&(de=i.RGBA8I),ie===i.SHORT&&(de=i.RGBA16I),ie===i.INT&&(de=i.RGBA32I)),A===i.RGB&&(ie===i.UNSIGNED_SHORT&&Le&&(de=Le.RGB16_EXT),ie===i.SHORT&&Le&&(de=Le.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),A===i.RGBA){let pe=_e?Fa:bt.getTransfer(fe);ie===i.FLOAT&&(de=i.RGBA32F),ie===i.HALF_FLOAT&&(de=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(de=pe===kt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&Le&&(de=Le.RGBA16_EXT),ie===i.SHORT&&Le&&(de=Le.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function v(N,A){let ie;return N?A===null||A===wi||A===dr?ie=i.DEPTH24_STENCIL8:A===on?ie=i.DEPTH32F_STENCIL8:A===na&&(ie=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===wi||A===dr?ie=i.DEPTH_COMPONENT24:A===on?ie=i.DEPTH_COMPONENT32F:A===na&&(ie=i.DEPTH_COMPONENT16),ie}function y(N,A){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==wt&&N.minFilter!==Ct?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function C(N){let A=new WeakRef(N);n.get(N).__ref=A,p.add(A),_.register(N,A,A)}function w(N){let A=n.get(N).__ref;A!==void 0&&(p.delete(A),_.unregister(A))}function P(N){E(N.target)}function R(N){I(N.target)}function E(N){N.removeEventListener("dispose",P),w(N),k(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&g.delete(N)}function I(N){N.removeEventListener("dispose",R),w(N),H(N)}function F(){for(let N of p){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):E(A))}p.clear(),g.clear()}function k(N){let A=n.get(N);if(A.__webglInit===void 0)return;let ie=N.source,me=u.get(ie);if(me){let fe=me[A.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&D(N),Object.keys(me).length===0&&u.delete(ie)}n.remove(N)}function D(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let ie=N.source,me=u.get(ie);delete me[A.__cacheKey],a.memory.textures--}function H(N){let A=n.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ie=N.depthTexture;if(ie&&ie.renderTarget===N&&E(ie),N.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(A.__webglFramebuffer[fe]))for(let _e=0;_e<A.__webglFramebuffer[fe].length;_e++)i.deleteFramebuffer(A.__webglFramebuffer[fe][_e]);else i.deleteFramebuffer(A.__webglFramebuffer[fe]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[fe])}else{if(Array.isArray(A.__webglFramebuffer))for(let fe=0;fe<A.__webglFramebuffer.length;fe++)i.deleteFramebuffer(A.__webglFramebuffer[fe]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let fe=0;fe<A.__webglColorRenderbuffer.length;fe++)A.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[fe]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let me=N.textures;for(let fe=0,_e=me.length;fe<_e;fe++){let Le=n.get(me[fe]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(me[fe])}n.remove(N)}let U=0;function J(){U=0}function q(){return U}function Q(N){U=N}function Z(){let N=U;return N>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,N}function Y(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function se(N,A){let ie=n.get(N);if(N.isVideoTexture&&pt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ie.__version!==N.version){let me=N.image;if(me===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{K(ie,N,A);return}}else N.isExternalTexture&&(ie.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+A)}function B(N,A){let ie=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ie.__version!==N.version){K(ie,N,A);return}else N.isExternalTexture&&(ie.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+A)}function j(N,A){let ie=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ie.__version!==N.version){K(ie,N,A);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+A)}function ee(N,A){let ie=n.get(N);if(N.version>0&&ie.__version!==N.version){te(ie,N,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+A)}let oe={[Vn]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},ge={[wt]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[Lh]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[mp]:i.LINEAR_MIPMAP_NEAREST,[Sn]:i.LINEAR_MIPMAP_LINEAR},Me={[yp]:i.NEVER,[kh]:i.ALWAYS,[_p]:i.LESS,[Uh]:i.LEQUAL,[Mp]:i.EQUAL,[Oh]:i.GEQUAL,[bp]:i.GREATER,[wp]:i.NOTEQUAL};function V(N,A){let ie=A.magFilter,me=A.minFilter;if(A.type===on&&A.format!==Ni&&A.format!==ki&&e.has("OES_texture_float_linear")===!1&&((ie!==wt||me!==wt&&me!==oc)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=wt,me=me!==wt&&me!==Ct&&A.mipmaps.length>0?oc:wt),i.texParameteri(N,i.TEXTURE_WRAP_S,oe[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,oe[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,oe[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ge[ie]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ge[me]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Me[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===wt||A.minFilter!==Lh&&A.minFilter!==Sn||A.type===on&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function he(N,A){let ie=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",P),C(A));let me=A.source,fe=u.get(me);fe===void 0&&(fe={},u.set(me,fe));let _e=Y(A);if(_e!==N.__cacheKey){fe[_e]===void 0&&(fe[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),fe[_e].usedTimes++;let Le=fe[N.__cacheKey];Le!==void 0&&(fe[N.__cacheKey].usedTimes--,Le.usedTimes===0&&D(A)),N.__cacheKey=_e,N.__webglTexture=fe[_e].texture}return ie}function W(N,A,ie){return Math.floor(Math.floor(N/ie)/A)}function z(N,A,ie,me){let _e=N.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ie,me,A.data);else{_e.sort((Ce,O)=>Ce.start-O.start);let Le=0;for(let Ce=1;Ce<_e.length;Ce++){let O=_e[Le],le=_e[Ce],ye=O.start+O.count,be=W(le.start,A.width,4),Ae=W(O.start,A.width,4);le.start<=ye+1&&be===Ae&&W(le.start+le.count-1,A.width,4)===be?O.count=Math.max(O.count,le.start+le.count-O.start):(++Le,_e[Le]=le)}_e.length=Le+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ce=0,O=_e.length;Ce<O;Ce++){let le=_e[Ce],ye=Math.floor(le.start/4),be=Math.ceil(le.count/4),Ae=ye%A.width,Pe=Math.floor(ye/A.width),tt=be,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Pe,tt,xe,ie,me,A.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function K(N,A,ie){let me=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=i.TEXTURE_3D);let fe=he(N,A),_e=A.source;t.bindTexture(me,N.__webglTexture,i.TEXTURE0+ie);let Le=n.get(_e);if(_e.version!==Le.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let xe=bt.getPrimaries(bt.workingColorSpace),je=A.colorSpace===cs?null:bt.getPrimaries(A.colorSpace),Ge=A.colorSpace===cs||xe===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let pe=x(A.image,!1,s.maxTextureSize);pe=Fe(A,pe);let Ne=r.convert(A.format,A.colorSpace),Ce=r.convert(A.type),O=S(A.internalFormat,Ne,Ce,A.normalized,A.colorSpace,A.isVideoTexture);V(me,A);let le,ye=A.mipmaps,be=A.isVideoTexture!==!0,Ae=Le.__version===void 0||fe===!0,Pe=_e.dataReady,tt=y(A,pe);if(A.isDepthTexture)O=v(A.format===ki,A.type),Ae&&(be?t.texStorage2D(i.TEXTURE_2D,1,O,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,O,pe.width,pe.height,0,Ne,Ce,null));else if(A.isDataTexture)if(ye.length>0){be&&Ae&&t.texStorage2D(i.TEXTURE_2D,tt,O,ye[0].width,ye[0].height);for(let xe=0,je=ye.length;xe<je;xe++)le=ye[xe],be?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,Ne,Ce,le.data):t.texImage2D(i.TEXTURE_2D,xe,O,le.width,le.height,0,Ne,Ce,le.data);A.generateMipmaps=!1}else be?(Ae&&t.texStorage2D(i.TEXTURE_2D,tt,O,pe.width,pe.height),Pe&&z(A,pe,Ne,Ce)):t.texImage2D(i.TEXTURE_2D,0,O,pe.width,pe.height,0,Ne,Ce,pe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){be&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,O,ye[0].width,ye[0].height,pe.depth);for(let xe=0,je=ye.length;xe<je;xe++)if(le=ye[xe],A.format!==Rn)if(Ne!==null)if(be){if(Pe)if(A.layerUpdates.size>0){let Ge=qh(le.width,le.height,A.format,A.type);for(let ke of A.layerUpdates){let dt=le.data.subarray(ke*Ge/le.data.BYTES_PER_ELEMENT,(ke+1)*Ge/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,ke,le.width,le.height,1,Ne,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,le.width,le.height,pe.depth,Ne,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,O,le.width,le.height,pe.depth,0,le.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,le.width,le.height,pe.depth,Ne,Ce,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,O,le.width,le.height,pe.depth,0,Ne,Ce,le.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{be&&Ae&&t.texStorage2D(i.TEXTURE_2D,tt,O,ye[0].width,ye[0].height);for(let xe=0,je=ye.length;xe<je;xe++)le=ye[xe],A.format!==Rn?Ne!==null?be?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,Ne,le.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,O,le.width,le.height,0,le.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,Ne,Ce,le.data):t.texImage2D(i.TEXTURE_2D,xe,O,le.width,le.height,0,Ne,Ce,le.data)}else if(A.isDataArrayTexture)if(be){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,O,pe.width,pe.height,pe.depth),Pe)if(A.layerUpdates.size>0){let xe=qh(pe.width,pe.height,A.format,A.type);for(let je of A.layerUpdates){let Ge=pe.data.subarray(je*xe/pe.data.BYTES_PER_ELEMENT,(je+1)*xe/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,pe.width,pe.height,1,Ne,Ce,Ge)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ne,Ce,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,pe.width,pe.height,pe.depth,0,Ne,Ce,pe.data);else if(A.isData3DTexture)be?(Ae&&t.texStorage3D(i.TEXTURE_3D,tt,O,pe.width,pe.height,pe.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ne,Ce,pe.data)):t.texImage3D(i.TEXTURE_3D,0,O,pe.width,pe.height,pe.depth,0,Ne,Ce,pe.data);else if(A.isFramebufferTexture){if(Ae)if(be)t.texStorage2D(i.TEXTURE_2D,tt,O,pe.width,pe.height);else{let xe=pe.width,je=pe.height;for(let Ge=0;Ge<tt;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,O,xe,je,0,Ne,Ce,null),xe>>=1,je>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),pe.hasAttribute("drawable")||pe.setAttribute("drawable",""),pe.parentNode!==xe){xe.appendChild(pe),g.add(A),xe.onpaint=dt=>{let en=dt.changedElements;for(let Bn of g)en.includes(Bn.image)&&(Bn.needsUpdate=!0)},xe.requestPaint();return}let je;try{je=xe.getElementImageDefaultSize(pe)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;xe.requestPaint();return}let Ge=Math.ceil(je.width),ke=Math.ceil(je.height);if(Ge===0||ke===0)return;(Ae||N.__width!==Ge||N.__height!==ke)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,ke,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Ge,N.__height=ke),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,pe,{width:Ge,height:ke}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(be&&Ae){let xe=$e(ye[0]);t.texStorage2D(i.TEXTURE_2D,tt,O,xe.width,xe.height)}for(let xe=0,je=ye.length;xe<je;xe++)le=ye[xe],be?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ne,Ce,le):t.texImage2D(i.TEXTURE_2D,xe,O,Ne,Ce,le);A.generateMipmaps=!1}else if(be){if(Ae){let xe=$e(pe);t.texStorage2D(i.TEXTURE_2D,tt,O,xe.width,xe.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Ce,pe)}else t.texImage2D(i.TEXTURE_2D,0,O,Ne,Ce,pe);b(A)&&A.mipmapsAutoUpdate===!0&&M(me),Le.__version=_e.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function te(N,A,ie){if(A.image.length!==6)return;let me=he(N,A),fe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+ie);let _e=n.get(fe);if(fe.version!==_e.__version||me===!0){t.activeTexture(i.TEXTURE0+ie);let Le=bt.getPrimaries(bt.workingColorSpace),de=A.colorSpace===cs?null:bt.getPrimaries(A.colorSpace),pe=A.colorSpace===cs||Le===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Ne=A.isCompressedTexture||A.image[0].isCompressedTexture,Ce=A.image[0]&&A.image[0].isDataTexture,O=[];for(let ke=0;ke<6;ke++)!Ne&&!Ce?O[ke]=x(A.image[ke],!0,s.maxCubemapSize):O[ke]=Ce?A.image[ke].image:A.image[ke],O[ke]=Fe(A,O[ke]);let le=O[0],ye=r.convert(A.format,A.colorSpace),be=r.convert(A.type),Ae=S(A.internalFormat,ye,be,A.normalized,A.colorSpace),Pe=A.isVideoTexture!==!0,tt=_e.__version===void 0||me===!0,xe=fe.dataReady,je=y(A,le);V(i.TEXTURE_CUBE_MAP,A);let Ge;if(A.isDepthTexture){if(Ae=v(A.format===ki,A.type),tt)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,le.width,le.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ae,le.width,le.height,0,ye,be,null)}else if(Ne){Pe&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Ae,le.width,le.height);for(let ke=0;ke<6;ke++){Ge=O[ke].mipmaps;for(let dt=0;dt<Ge.length;dt++){let en=Ge[dt];A.format!==Rn?ye!==null?Pe?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,0,0,en.width,en.height,ye,en.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,Ae,en.width,en.height,0,en.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,0,0,en.width,en.height,ye,be,en.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt,Ae,en.width,en.height,0,ye,be,en.data)}}}else{if(Ge=A.mipmaps,Pe&&tt){Ge.length>0&&je++;let ke=$e(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Ae,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Ce){Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,O[ke].width,O[ke].height,ye,be,O[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ae,O[ke].width,O[ke].height,0,ye,be,O[ke].data);for(let dt=0;dt<Ge.length;dt++){let Bn=Ge[dt].image[ke].image;Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,0,0,Bn.width,Bn.height,ye,be,Bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,Ae,Bn.width,Bn.height,0,ye,be,Bn.data)}}else{Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ye,be,O[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Ae,ye,be,O[ke]);for(let dt=0;dt<Ge.length;dt++){let en=Ge[dt];Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,0,0,ye,be,en.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,dt+1,Ae,ye,be,en.image[ke])}}}b(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),_e.__version=fe.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ne(N,A,ie,me,fe,_e){let Le=r.convert(ie.format,ie.colorSpace),de=r.convert(ie.type),pe=S(ie.internalFormat,Le,de,ie.normalized,ie.colorSpace),Ne=n.get(A),Ce=n.get(ie);if(Ce.__renderTarget=A,!Ne.__hasExternalTextures){let O=Math.max(1,A.width>>_e),le=Math.max(1,A.height>>_e);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,_e,pe,O,le,A.depth,0,Le,de,null):t.texImage2D(fe,_e,pe,O,le,0,Le,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ee(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,fe,Ce.__webglTexture,0,at(A)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,fe,Ce.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(N,A,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let me=A.depthTexture,fe=me&&me.isDepthTexture?me.type:null,_e=v(A.stencilBuffer,fe),Le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(A),_e,A.width,A.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(A),_e,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_e,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,N)}else{let me=A.textures;for(let fe=0;fe<me.length;fe++){let _e=me[fe],Le=r.convert(_e.format,_e.colorSpace),de=r.convert(_e.type),pe=S(_e.internalFormat,Le,de,_e.normalized,_e.colorSpace);Ee(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(A),pe,A.width,A.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(A),pe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,pe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(N,A,ie){let me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(A.depthTexture);fe.__renderTarget=A;let _e=me?A.depthTexture.image[0]:A.depthTexture.image;(!fe.__webglTexture||_e.width!==A.width||_e.height!==A.height)&&(_e.width=A.width,_e.height=A.height,A.depthTexture.needsUpdate=!0),me?ee(A.depthTexture,0):se(A.depthTexture,0);let Le=fe.__webglTexture,de=at(A),pe=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,Ne=A.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ni)Ee(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,pe,Le,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,pe,Le,0);else if(A.depthTexture.format===ki)Ee(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,pe,Le,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,pe,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(N){let A=n.get(N),ie=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let me=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){let fe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",fe)};me.addEventListener("dispose",fe),A.__depthDisposeCallback=fe}A.__boundDepthTexture=me}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(ie)for(let me=0;me<6;me++)we(A.__webglFramebuffer[me],N,me);else N.texture.mipmaps.length>0?we(A.__webglFramebuffer[0],N,0):we(A.__webglFramebuffer,N,0);else if(ie){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=i.createRenderbuffer(),ve(A.__webglDepthbuffer[me],N,!1);else{let fe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,_e)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ve(A.__webglDepthbuffer,N,!1);else{let fe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(N,A,ie){let me=n.get(N);A!==void 0&&ne(me.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&Re(N)}function Ve(N){let A=N.texture,ie=n.get(N),me=n.get(A);N.addEventListener("dispose",R),C(N);let fe=N.textures,_e=N.isWebGLCubeRenderTarget===!0,Le=fe.length>1;if(Le||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=A.version,a.memory.textures++),_e){ie.__webglFramebuffer=[];for(let de=0;de<6;de++)if(A.mipmaps.length>0){ie.__webglFramebuffer[de]=[];for(let pe=0;pe<A.mipmaps.length;pe++)ie.__webglFramebuffer[de][pe]=i.createFramebuffer()}else ie.__webglFramebuffer[de]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ie.__webglFramebuffer=[];for(let de=0;de<A.mipmaps.length;de++)ie.__webglFramebuffer[de]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Le)for(let de=0,pe=fe.length;de<pe;de++){let Ne=n.get(fe[de]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Ee(N)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let de=0;de<fe.length;de++){let pe=fe[de];ie.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[de]);let Ne=r.convert(pe.format,pe.colorSpace),Ce=r.convert(pe.type),O=S(pe.internalFormat,Ne,Ce,pe.normalized,pe.colorSpace,N.isXRRenderTarget===!0),le=at(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,O,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ie.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(ie.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),V(i.TEXTURE_CUBE_MAP,A);for(let de=0;de<6;de++)if(A.mipmaps.length>0)for(let pe=0;pe<A.mipmaps.length;pe++)ne(ie.__webglFramebuffer[de][pe],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,pe);else ne(ie.__webglFramebuffer[de],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);b(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let de=0,pe=fe.length;de<pe;de++){let Ne=fe[de],Ce=n.get(Ne),O=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(O=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Ce.__webglTexture),V(O,Ne),ne(ie.__webglFramebuffer,N,Ne,i.COLOR_ATTACHMENT0+de,O,0),b(Ne)&&M(O)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(de=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,me.__webglTexture),V(de,A),A.mipmaps.length>0)for(let pe=0;pe<A.mipmaps.length;pe++)ne(ie.__webglFramebuffer[pe],N,A,i.COLOR_ATTACHMENT0,de,pe);else ne(ie.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,de,0);b(A)?M(de):A.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Re(N)}function G(N){let A=N.textures;for(let ie=0,me=A.length;ie<me;ie++){let fe=A[ie];if(b(fe)&&fe.mipmapsAutoUpdate===!0){let _e=T(N),Le=n.get(fe).__webglTexture;t.bindTexture(_e,Le),M(_e),t.unbindTexture()}}}let Qe=[];function Ie(N){if(N.samples>0){if(Ee(N)===!1){let A=N.textures,ie=N.width,me=N.height,fe=i.COLOR_BUFFER_BIT,_e=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(N),de=A.length>1;if(de)for(let Ne=0;Ne<A.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ne=0;Ne<A.length;Ne++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);let Ce=n.get(A[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,ie,me,0,0,ie,me,fe,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+Ne),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Qe.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ne=0;Ne<A.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);let Ce=n.get(A[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function at(N){return Math.min(s.maxSamples,N.samples)}function Ee(N){let A=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pt(N){let A=a.render.frame;h.get(N)!==A&&(h.set(N,A),N.update())}function Fe(N,A){let ie=N.colorSpace,me=N.format,fe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ie!==ir&&ie!==cs&&(bt.getTransfer(ie)===kt?(me!==Rn||fe!==En)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",ie)),A}function $e(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=J,this.getTextureUnits=q,this.setTextureUnits=Q,this.setTexture2D=se,this.setTexture2DArray=B,this.setTexture3D=j,this.setTextureCube=ee,this.rebindTextures=Xe,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Ee,this.dispose=F}function yM(i,e){function t(n,s=cs){let r,a=bt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ao)return i.BYTE;if(n===oo)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===$t)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Nh)return i.RGB;if(n===Rn)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===ci)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===qn)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===fr)return i.RGBA_INTEGER;if(n===lo||n===co||n===uo||n===ho)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===xc||n===yc||n===_c||n===Mc||n===fo||n===bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===xc)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fo)return r.COMPRESSED_RG11_EAC;if(n===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Lc||n===Pc||n===Ic||n===Dc||n===Nc||n===Fc||n===Uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oc||n===kc||n===Bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oc)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===Hc||n===po||n===Vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _M=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MM=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ht({vertexShader:_M,fragmentShader:MM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,d=null,u=null,p=null,_=typeof XRWebGLBinding<"u",f=new td,m={},x=t.getContextAttributes(),b=null,M=null,T=[],S=[],v=new Te,y=null,C=null,w=new Hn;w.viewport=new Ze;let P=new Hn;P.viewport=new Ze;let R=[w,P],E=new ac,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=T[Y];return se===void 0&&(se=new Xr,T[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=T[Y];return se===void 0&&(se=new Xr,T[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=T[Y];return se===void 0&&(se=new Xr,T[Y]=se),se.getHandSpace()};function k(Y){let se=S.indexOf(Y.inputSource);if(se===-1)return;let B=T[se];B!==void 0&&(B.update(Y.inputSource,Y.frame,c||a),B.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<T.length;Y++){let se=S[Y];se!==null&&(S[Y]=null,T[Y].disconnect(se))}I=null,F=null,f.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(b),u=null,d=null,g=null,s=null,M=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",D),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,j=null,ee=null;x.depth&&(ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=x.stencil?ki:Ni,j=x.stencil?dr:wi);let oe={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};g=this.getBinding(),d=g.createProjectionLayer(oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Bt(d.textureWidth,d.textureHeight,{format:Rn,type:En,depthTexture:new ti(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let B={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Bt(u.framebufferWidth,u.framebufferHeight,{format:Rn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function H(Y){for(let se=0;se<Y.removed.length;se++){let B=Y.removed[se],j=S.indexOf(B);j>=0&&(S[j]=null,T[j].disconnect(B))}for(let se=0;se<Y.added.length;se++){let B=Y.added[se],j=S.indexOf(B);if(j===-1){for(let oe=0;oe<T.length;oe++)if(oe>=S.length){S.push(B),j=oe;break}else if(S[oe]===null){S[oe]=B,j=oe;break}if(j===-1)break}let ee=T[j];ee&&ee.connect(B)}}function U(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let se=Y.near,B=Y.far;f.texture!==null&&(f.depthNear>0&&(se=f.depthNear),f.depthFar>0&&(B=f.depthFar)),E.near=P.near=w.near=se,E.far=P.far=w.far=B,(I!==E.near||F!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,F=E.far),E.layers.mask=Y.layers.mask|6,w.layers.mask=E.layers.mask&-5,P.layers.mask=E.layers.mask&-3;let j=Y.parent,ee=E.cameras;U(E,j);for(let oe=0;oe<ee.length;oe++)U(ee[oe],j);E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,E,j)};function J(Y,se,B){B===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(B.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ll*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(E)},this.getCameraTexture=function(Y){return m[Y]};let q=null;function Q(Y,se){if(h=se.getViewerPose(c||a),p=se,h!==null){let B=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let j=!1;B.length!==E.cameras.length&&(E.cameras.length=0,j=!0);for(let Me=0;Me<B.length;Me++){let V=B[Me],he=null;if(u!==null)he=u.getViewport(V);else{let z=g.getViewSubImage(d,V);he=z.viewport,Me===0&&(e.setRenderTargetTextures(M,z.colorTexture,z.depthStencilTexture),e.setRenderTarget(M))}let W=R[Me];W===void 0&&(W=new Hn,W.layers.enable(Me),W.viewport=new Ze,R[Me]=W),W.matrix.fromArray(V.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(V.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(he.x,he.y,he.width,he.height),Me===0&&(E.matrix.copy(W.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),j===!0&&E.cameras.push(W)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=n.getBinding();let Me=g.getDepthInformation(B[0]);Me&&Me.isValid&&Me.texture&&f.init(Me,s.renderState)}if(ee&&ee.includes("camera-access")&&_){e.state.unbindTexture(),g=n.getBinding();for(let Me=0;Me<B.length;Me++){let V=B[Me].camera;if(V){let he=m[V];he||(he=new ar,m[V]=he);let W=g.getCameraImage(V);he.sourceTexture=W}}}}for(let B=0;B<T.length;B++){let j=S[B],ee=T[B];j!==null&&ee!==void 0&&ee.update(j,se,c||a)}q&&q(Y,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),p=null}let Z=new sm;Z.setAnimationLoop(Q),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},bM=new Ye,pm=new ut;pm.set(-1,0,0,0,1,0,0,0,1);function wM(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Vh(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,x,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),g(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&u(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),p(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,x,b):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Gn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Gn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let x=e.get(m),b=x.envMap,M=x.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(pm),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,x,b){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=b*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function g(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function u(f,m,x){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let x=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function SM(i,e,t,n){let s={},r={};function a(x,b){let M=b.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,b){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",f));let T=b.program;n.updateUBOMapping(x,T);let S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let b=i.createBuffer(),M=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],M=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,v=M.length;S<v;S++){let y=M[S];if(Array.isArray(y))for(let C=0,w=y.length;C<w;C++)h(y[C],S,C,T);else h(y,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,M,T){if(d(x,b,M,T)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let y=0;for(let C=0;C<v.length;C++){let w=v[C],P=_(w,!0);g(w,x.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else g(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function g(x,b,M){typeof x=="number"||typeof x=="boolean"?b[M]=x:x.isMatrix3?(b[M]=x.elements[0],b[M+1]=x.elements[1],b[M+2]=x.elements[2],b[M+3]=0,b[M+4]=x.elements[3],b[M+5]=x.elements[4],b[M+6]=x.elements[5],b[M+7]=0,b[M+8]=x.elements[6],b[M+9]=x.elements[7],b[M+10]=x.elements[8],b[M+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-M),M):x.toArray(b,M)}function d(x,b,M,T){let S=x.value,v=b+"_"+M;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let y=T[v],C=!1;for(let w=0;w<S.length;w++)u(S[w],y,w)===!0&&(C=!0);return C}return u(S,T,v)}function u(x,b,M){if(b[M]===void 0)return typeof x=="number"||typeof x=="boolean"?b[M]=x:ArrayBuffer.isView(x)?b[M]=x.slice():b[M]=x.clone(),!0;{let T=b[M];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return b[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let b=x.uniforms,M=0,T=16;for(let v=0,y=b.length;v<y;v++){let C=Array.isArray(b[v])?b[v]:[b[v]];for(let w=0,P=C.length;w<P;w++){let R=C[w],E=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(b[v])||Array.isArray(R.value),F=M;for(let D=0,H=E.length;D<H;D++){let U=E[D],J=_(U,I),q=M%T,Q=q%J.boundary,Z=q+Q;M+=Q,Z!==0&&T-Z<J.storage&&(M+=T-Z),D===0&&(F=M),M+=J.storage}let k=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new k((M-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let S=M%T;return S>0&&(M+=T-S),x.__size=M,x.__cache={},this}function _(x,b){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(x){let b=x.target;b.removeEventListener("dispose",f),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var EM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function TM(){return Bi===null&&(Bi=new wn(EM,16,16,qn,$t),Bi.name="DFG_LUT",Bi.minFilter=Ct,Bi.magFilter=Ct,Bi.wrapS=Ii,Bi.wrapT=Ii,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var Kc=class{constructor(e={}){let{canvas:t=Ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:d=!1,outputBufferType:u=En}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=u,f=new Set([fr,dc,hc]),m=new Set([En,wi,na,dr,cc,uc]),x=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,v=[],y=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,R=null,E=null,I=null,F=null;this._outputColorSpace=ei;let k=0,D=0,H=null,U=-1,J=null,q=new Ze,Q=new Ze,Z=null,Y=new Lt(0),se=0,B=t.width,j=t.height,ee=1,oe=null,ge=null,Me=new Ze(0,0,B,j),V=new Ze(0,0,B,j),he=!1,W=new rr,z=new Fl,K=!1,te=!1,ne=new Ye,ve=new X,we=new Ze,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Ve(){return H===null?ee:1}let G=n;function Qe(L,$){return t.getContext(L,$)}let Ie,at,Ee,pt,Fe,$e,N,A,ie,me,fe,_e,Le,de,pe,Ne,Ce,O,le,ye,be,Ae,Pe;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",ke,!1),G===null){let $="webgl2";if(G=Qe($,L),G===null)throw Qe($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(L){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),st("WebGLRenderer: "+L.message),L}function tt(){Ie=new Oy(G),Ie.init(),be=new yM(G,Ie),at=new Ty(G,Ie,e,be),Ee=new vM(G,Ie),at.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),E=G.createFramebuffer(),I=G.createFramebuffer(),F=G.createFramebuffer(),pt=new zy(G),Fe=new iM,$e=new xM(G,Ie,Ee,Fe,at,be,pt),N=new Uy(w),A=new Bv(G),Ae=new Sy(G,A),ie=new ky(G,A,pt,Ae),me=new Vy(G,ie,A,Ae,pt),O=new Hy(G,at,$e),pe=new Ay(Fe),fe=new nM(w,N,Ie,at,Ae,pe),_e=new wM(w,Fe),Le=new rM,de=new hM(Ie),Ce=new wy(w,N,Ee,me,p,l),Ne=new gM(w,me,at),Pe=new SM(G,pt,at,Ee),le=new Ey(G,Ie,pt),ye=new By(G,Ie,pt),pt.programs=fe.programs,w.capabilities=at,w.extensions=Ie,w.properties=Fe,w.renderLists=Le,w.shadowMap=Ne,w.state=Ee,w.info=pt}_!==En&&(C=new Wy(_,t.width,t.height,o,s,r));let xe=new nd(w,G);this.xr=xe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let L=Ie.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ie.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(L){L===void 0||L===ee||(ee=L,this.setSize(B,j,!1))},this.getSize=function(L){return L.set(B,j)},this.setSize=function(L,$,ce=!0){if(xe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,j=$,t.width=Math.floor(L*ee),t.height=Math.floor($*ee),ce===!0&&(t.style.width=L+"px",t.style.height=$+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,L,$)},this.getDrawingBufferSize=function(L){return L.set(B*ee,j*ee).floor()},this.setDrawingBufferSize=function(L,$,ce){B=L,j=$,ee=ce,t.width=Math.floor(L*ce),t.height=Math.floor($*ce),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,L,$)},this.setEffects=function(L){if(_===En){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let $=0;$<L.length;$++)if(L[$].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(q)},this.getViewport=function(L){return L.copy(Me)},this.setViewport=function(L,$,ce,re){L.isVector4?Me.set(L.x,L.y,L.z,L.w):Me.set(L,$,ce,re),Ee.viewport(q.copy(Me).multiplyScalar(Ve()).round())},this.getScissor=function(L){return L.copy(V)},this.setScissor=function(L,$,ce,re){L.isVector4?V.set(L.x,L.y,L.z,L.w):V.set(L,$,ce,re),Ee.scissor(Q.copy(V).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(L){Ee.setScissorTest(he=L)},this.setOpaqueSort=function(L){oe=L},this.setTransparentSort=function(L){ge=L},this.getClearColor=function(L){return L.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(L=!0,$=!0,ce=!0){let re=0;if(L){let ae=!1;if(H!==null){let Ue=H.texture.format;ae=f.has(Ue)}if(ae){let Ue=H.texture.type,We=m.has(Ue),Oe=Ce.getClearColor(),He=Ce.getClearAlpha(),et=Oe.r,ot=Oe.g,Tt=Oe.b;We?(x[0]=et,x[1]=ot,x[2]=Tt,x[3]=He,G.clearBufferuiv(G.COLOR,0,x)):(b[0]=et,b[1]=ot,b[2]=Tt,b[3]=He,G.clearBufferiv(G.COLOR,0,b))}else re|=G.COLOR_BUFFER_BIT}$&&(re|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(re|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&G.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),C!==null&&C.dispose(),Ce.dispose(),Le.dispose(),de.dispose(),$e.dispose(),Fe.dispose(),N.dispose(),me.dispose(),ie.dispose(),Ae.dispose(),Pe.dispose(),fe.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",qs),xe.removeEventListener("sessionend",Ma),Ri.stop()};function je(L){L.preventDefault(),Bh("WebGLRenderer: Context Lost."),P=!0}function Ge(){Bh("WebGLRenderer: Context Restored."),P=!1;let L=pt.autoReset,$=Ne.enabled,ce=Ne.autoUpdate,re=Ne.needsUpdate,ae=Ne.type;tt(),pt.autoReset=L,Ne.enabled=$,Ne.autoUpdate=ce,Ne.needsUpdate=re,Ne.type=ae}function ke(L){st("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function dt(L){let $=L.target;$.removeEventListener("dispose",dt),en($)}function en(L){Bn(L),Fe.remove(L)}function Bn(L){let $=Fe.get(L).programs;$!==void 0&&($.forEach(function(ce){fe.releaseProgram(ce)}),(L.isShaderMaterial||L.isNodeMaterial)&&fe.releaseShaderCache(L))}this.renderBufferDirect=function(L,$,ce,re,ae,Ue){$===null&&($=Re);let We=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Oe=Zs(L,$,ce,re,ae);Ee.setMaterial(re,We);let He=ce.index,et=1;if(re.wireframe===!0){if(He=ie.getWireframeAttribute(ce),He===void 0)return;et=2}let ot=ce.drawRange,Tt=ce.attributes.position,Je=ot.start*et,Mt=(ot.start+ot.count)*et;Ue!==null&&(Je=Math.max(Je,Ue.start*et),Mt=Math.min(Mt,(Ue.start+Ue.count)*et)),He!==null?(Je=Math.max(Je,0),Mt=Math.min(Mt,He.count)):Tt!=null&&(Je=Math.max(Je,0),Mt=Math.min(Mt,Tt.count));let an=Mt-Je;if(an<0||an===1/0)return;Ae.setup(ae,re,Oe,ce,He);let Vt,Ht=le;if(He!==null&&(Vt=A.get(He),Ht=ye,Ht.setIndex(Vt)),ae.isMesh)re.wireframe===!0?(Ee.setLineWidth(re.wireframeLinewidth*Ve()),Ht.setMode(G.LINES)):Ht.setMode(G.TRIANGLES);else if(ae.isLine){let In=re.linewidth;In===void 0&&(In=1),Ee.setLineWidth(In*Ve()),ae.isLineSegments?Ht.setMode(G.LINES):ae.isLineLoop?Ht.setMode(G.LINE_LOOP):Ht.setMode(G.LINE_STRIP)}else ae.isPoints?Ht.setMode(G.POINTS):ae.isSprite&&Ht.setMode(G.TRIANGLES);if(ae.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))Ht.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let In=ae._multiDrawStarts,qe=ae._multiDrawCounts,zn=ae._multiDrawCount,Ft=He?A.get(He).bytesPerElement:1,Ks=Fe.get(re).currentProgram.getUniforms();for(let Dn=0;Dn<zn;Dn++)Ks.setValue(G,"_gl_DrawID",Dn),Ht.render(In[Dn]/Ft,qe[Dn])}else if(ae.isInstancedMesh)Ht.renderInstances(Je,an,ae.count);else if(ce.isInstancedBufferGeometry){let In=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,qe=Math.min(ce.instanceCount,In);Ht.renderInstances(Je,an,qe)}else Ht.render(Je,an)};function Pn(L,$,ce,re){R!==null&&L.isNodeMaterial&&R.setObject(re,L),K===!0&&pe.setState(L,ce,!1),L.transparent===!0&&L.side===Jt&&L.forceSinglePass===!1?(L.side=Gn,L.needsUpdate=!0,ct(L,$,re),L.side=Ns,L.needsUpdate=!0,ct(L,$,re),L.side=Jt):ct(L,$,re)}this.compile=function(L,$,ce=null){ce===null&&(ce=L),R!==null&&R.renderStart(L,$,ce),S=de.get(ce),S.init($),y.push(S),ce.traverseVisible(function(ae){ae.isLight&&ae.layers.test($.layers)&&(S.pushLight(ae),ae.castShadow&&S.pushShadow(ae))}),L!==ce&&L.traverseVisible(function(ae){ae.isLight&&ae.layers.test($.layers)&&(S.pushLight(ae),ae.castShadow&&S.pushShadow(ae))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),te=this.localClippingEnabled,K=pe.init(this.clippingPlanes,te),K===!0&&pe.setGlobalState(this.clippingPlanes,$),R!==null&&Ne.render(S.state.shadowsArray,ce,$);let re=new Set;return L.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ue=ae.material;if(Ue)if(Array.isArray(Ue))for(let We=0;We<Ue.length;We++){let Oe=Ue[We];Pn(Oe,ce,$,ae),re.add(Oe)}else Pn(Ue,ce,$,ae),re.add(Ue)}),S=y.pop(),R!==null&&R.renderEnd(),re},this.compileAsync=function(L,$,ce=null){let re=this.compile(L,$,ce);return new Promise(ae=>{function Ue(){if(re.forEach(function(We){let He=Fe.get(We).currentProgram;(He===void 0||He.isReady())&&re.delete(We)}),re.size===0){ae(L);return}setTimeout(Ue,10)}Ie.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let _n=null;function zo(L){_n&&_n(L)}function qs(){Ri.stop()}function Ma(){Ri.start()}let Ri=new sm;Ri.setAnimationLoop(zo),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(L){_n=L,xe.setAnimationLoop(L),L===null?Ri.stop():Ri.start()},xe.addEventListener("sessionstart",qs),xe.addEventListener("sessionend",Ma),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(L,$);let ce=xe.enabled===!0&&xe.isPresenting===!0,re=C!==null&&(H===null||ce)&&C.begin(w,H);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera($),$=xe.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,$,H),S=de.get(L,y.length),S.init($),S.state.textureUnits=$e.getTextureUnits(),y.push(S),ne.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?z.setFromArrayCamera($):W.setFromProjectionMatrix(ne,oi,$.reversedDepth),te=this.localClippingEnabled,K=pe.init(this.clippingPlanes,te),T=Le.get(L,v.length),T.init(),v.push(T),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let We=w.xr.getDepthSensingMesh();We!==null&&Xs(We,$,-1/0,w.sortObjects)}Xs(L,$,0,w.sortObjects),T.finish(),R!==null&&R.updateLights(S.state.lightsArray),w.sortObjects===!0&&T.sort(oe,ge),Xe=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Xe&&Ce.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),K===!0&&pe.beginShadows();let ae=S.state.shadowsArray;if(Ne.render(ae,L,$),K===!0&&pe.endShadows(),(re&&C.hasRenderPass())===!1){let We=T.opaque,Oe=T.transmissive;if(S.setupLights(),$.isArrayCamera){let He=$.cameras;if(Oe.length>0)for(let et=0,ot=He.length;et<ot;et++){let Tt=He[et];Ho(We,Oe,L,Tt)}Xe&&Ce.render(L);for(let et=0,ot=He.length;et<ot;et++){let Tt=He[et];ba(T,L,Tt,Tt.viewport)}}else Oe.length>0&&Ho(We,Oe,L,$),Xe&&Ce.render(L),ba(T,L,$)}H!==null&&D===0&&($e.updateMultisampleRenderTarget(H),$e.updateRenderTargetMipmap(H)),re&&C.end(w),L.isScene===!0&&L.onAfterRender(w,L,$),Ae.resetDefaultState(),U=-1,J=null,y.pop(),y.length>0?(S=y[y.length-1],$e.setTextureUnits(S.state.textureUnits),K===!0&&pe.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,R!==null&&R.renderEnd()};function Xs(L,$,ce,re){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)ce=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let We=$.isArrayCamera?z:W;if(!L.frustumCulled||L.intersectsFrustum(We)){re&&we.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ne);let Oe=me.update(L),He=L.material;He.visible&&T.push(L,Oe,He,ce,we.z,null,$)}}else if(L.isMesh||L.isLine||L.isPoints){let We=$.isArrayCamera?z:W;if(!L.frustumCulled||L.intersectsFrustum(We)){let Oe=me.update(L),He=L.material;if(re&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),we.copy(L.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),we.copy(Oe.boundingSphere.center)),we.applyMatrix4(L.matrixWorld).applyMatrix4(ne)),Array.isArray(He)){let et=Oe.groups;for(let ot=0,Tt=et.length;ot<Tt;ot++){let Je=et[ot],Mt=He[Je.materialIndex];Mt&&Mt.visible&&T.push(L,Oe,Mt,ce,we.z,Je,$)}}else He.visible&&T.push(L,Oe,He,ce,we.z,null,$)}}}let Ue=L.children;for(let We=0,Oe=Ue.length;We<Oe;We++)Xs(Ue[We],$,ce,re)}function ba(L,$,ce,re){let{opaque:ae,transmissive:Ue,transparent:We}=L;S.setupLightsView(ce),K===!0&&pe.setGlobalState(w.clippingPlanes,ce),re&&Ee.viewport(q.copy(re)),ae.length>0&&Ys(ae,$,ce),Ue.length>0&&Ys(Ue,$,ce),We.length>0&&Ys(We,$,ce),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Ho(L,$,ce,re){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[re.id]===void 0){let Je=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[re.id]=new Bt(1,1,{generateMipmaps:!0,type:Je?$t:En,minFilter:Sn,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ue=S.state.transmissionRenderTarget[re.id],We=re.viewport||q;Ue.setSize(We.z*w.transmissionResolutionScale,We.w*w.transmissionResolutionScale);let Oe=w.getRenderTarget(),He=w.getActiveCubeFace(),et=w.getActiveMipmapLevel();w.setRenderTarget(Ue),w.getClearColor(Y),se=w.getClearAlpha(),se<1&&w.setClearColor(16777215,.5),w.clear(),Xe&&Ce.render(ce);let ot=w.toneMapping;w.toneMapping=li;let Tt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),S.setupLightsView(re),K===!0&&pe.setGlobalState(w.clippingPlanes,re),Ys(L,ce,re),$e.updateMultisampleRenderTarget(Ue),$e.updateRenderTargetMipmap(Ue),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Mt=0,an=$.length;Mt<an;Mt++){let Vt=$[Mt],{object:Ht,geometry:In,material:qe,group:zn}=Vt;if(qe.side===Jt&&Ht.layers.test(re.layers)){let Ft=qe.side;qe.side=Gn,qe.needsUpdate=!0,wa(Ht,ce,re,In,qe,zn),qe.side=Ft,qe.needsUpdate=!0,Je=!0}}Je===!0&&($e.updateMultisampleRenderTarget(Ue),$e.updateRenderTargetMipmap(Ue))}w.setRenderTarget(Oe,He,et),w.setClearColor(Y,se),Tt!==void 0&&(re.viewport=Tt),w.toneMapping=ot}function Ys(L,$,ce){let re=$.isScene===!0?$.overrideMaterial:null;for(let ae=0,Ue=L.length;ae<Ue;ae++){let We=L[ae],{object:Oe,geometry:He,group:et}=We,ot=We.material;ot.allowOverride===!0&&re!==null&&(ot=re),Oe.layers.test(ce.layers)&&wa(Oe,$,ce,He,ot,et)}}function wa(L,$,ce,re,ae,Ue){R!==null&&ae.isNodeMaterial&&R.setObject(L,ae),L.onBeforeRender(w,$,ce,re,ae,Ue),L.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ae.onBeforeRender(w,$,ce,re,L,Ue),ae.transparent===!0&&ae.side===Jt&&ae.forceSinglePass===!1?(ae.side=Gn,ae.needsUpdate=!0,w.renderBufferDirect(ce,$,re,ae,L,Ue),ae.side=Ns,ae.needsUpdate=!0,w.renderBufferDirect(ce,$,re,ae,L,Ue),ae.side=Jt):w.renderBufferDirect(ce,$,re,ae,L,Ue),L.onAfterRender(w,$,ce,re,ae,Ue)}function Be(L){let $=0;for(let ce of L)ce.texture!==null&&$++;return $}function ct(L,$,ce){$.isScene!==!0&&($=Re);let re=Fe.get(L),ae=S.state.lights,Ue=S.state.shadowsArray,We=ae.state.version,Oe=fe.getParameters(L,ae.state,Ue,$,ce,S.state.lightProbeGridArray),He=fe.getProgramCacheKey(Oe),et=re.programs;re.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?$.environment:null,re.fog=$.fog;let ot=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;re.envMap=N.get(L.envMap||re.environment,ot),re.envMapRotation=re.environment!==null&&L.envMap===null?$.environmentRotation:L.envMapRotation,et===void 0&&(L.addEventListener("dispose",dt),et=new Map,re.programs=et,re.programVariants=new Map);let Tt=et.get(He);if(Tt!==void 0){if(re.currentProgram===Tt&&re.lightsStateVersion===We)return $n(L,Oe),Tt}else Oe.uniforms=fe.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,ce,Oe),L.onBeforeCompile(Oe,w),Tt=fe.acquireProgram(Oe,He),et.set(He,Tt),re.uniforms=Oe.uniforms;let Je=re.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Je.clippingPlanes=pe.uniform),$n(L,Oe),re.needsLights=bg(L),re.lightsStateVersion=We,re.needsLights&&(Je.ambientLightColor.value=ae.state.ambient,Je.sunLights.value=ae.state.sun,Je.sunLightShadows.value=ae.state.sunShadow,Je.directionalLights.value=ae.state.directional,Je.directionalLightShadows.value=ae.state.directionalShadow,Je.spotLights.value=ae.state.spot,Je.spotLightShadows.value=ae.state.spotShadow,Je.rectAreaLights.value=ae.state.rectArea,Je.ltc_1.value=ae.state.rectAreaLTC1,Je.ltc_2.value=ae.state.rectAreaLTC2,Je.pointLights.value=ae.state.point,Je.pointLightShadows.value=ae.state.pointShadow,Je.hemisphereLights.value=ae.state.hemi,Je.sunShadowMatrix.value=ae.state.sunShadowMatrix,Je.sunShadowCascade.value=ae.state.sunShadowCascade,Je.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Je.spotLightMatrix.value=ae.state.spotLightMatrix,Je.spotLightMap.value=ae.state.spotLightMap,Je.pointShadowMatrix.value=ae.state.pointShadowMatrix),re.numLightProbeGrids=Be(S.state.lightProbeGridArray),re.currentProgram=Tt,re.uniformsList=null,Tt}function Xt(L,$,ce,re,ae){let Ue=Fe.get(L),We=Ue.currentProgram.id+","+re+","+ae,Oe=Ue.programVariants.get(We);return Oe===void 0?(Oe=ct(L,$,ce),Ue.programVariants.set(We,Oe)):(Ue.currentProgram=Oe,Ue.uniformsList=null,Ue.outputColorSpace=re,Ue.toneMapping=ae),Oe}function Et(L){if(L.uniformsList===null){let $=L.currentProgram.getUniforms();L.uniformsList=sa.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function $n(L,$){let ce=Fe.get(L);ce.outputColorSpace=$.outputColorSpace,ce.batching=$.batching,ce.batchingColor=$.batchingColor,ce.instancing=$.instancing,ce.instancingColor=$.instancingColor,ce.instancingMorph=$.instancingMorph,ce.skinning=$.skinning,ce.morphTargets=$.morphTargets,ce.morphNormals=$.morphNormals,ce.morphColors=$.morphColors,ce.morphTargetsCount=$.morphTargetsCount,ce.numClippingPlanes=$.numClippingPlanes,ce.numIntersection=$.numClipIntersection,ce.vertexAlphas=$.vertexAlphas,ce.vertexTangents=$.vertexTangents,ce.toneMapping=$.toneMapping}function Zs(L,$,ce,re,ae){$.isScene!==!0&&($=Re),$e.resetTextureUnits();let Ue=$.fog,We=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?$.environment:null,Oe=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:bt.workingColorSpace,He=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,et=N.get(re.envMap||We,He),ot=re.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Tt=!!ce.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Je=!!ce.morphAttributes.position,Mt=!!ce.morphAttributes.normal,an=!!ce.morphAttributes.color,Vt=li;re.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Vt=w.toneMapping);let Ht=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,In=Ht!==void 0?Ht.length:0,qe=Fe.get(re),zn=S.state.lights;if(K===!0&&(te===!0||L!==J)){let Yt=L===J&&re.id===U;pe.setState(re,L,Yt)}let Ft=!1,Ks=!1;re.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==zn.state.version||ae.isBatchedMesh&&qe.batching===!1||!ae.isBatchedMesh&&qe.batching===!0||ae.isBatchedMesh&&qe.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&qe.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&qe.instancing===!1||!ae.isInstancedMesh&&qe.instancing===!0||ae.isSkinnedMesh&&qe.skinning===!1||!ae.isSkinnedMesh&&qe.skinning===!0||ae.isInstancedMesh&&qe.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&qe.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&qe.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&qe.instancingMorph===!1&&ae.morphTexture!==null||qe.envMap!==et||re.fog===!0&&qe.fog!==Ue||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==pe.numPlanes||qe.numIntersection!==pe.numIntersection)||qe.vertexAlphas!==ot||qe.vertexTangents!==Tt||qe.morphTargets!==Je||qe.morphNormals!==Mt||qe.morphColors!==an||qe.morphTargetsCount!==In||qe.numLightProbeGrids!==Be(S.state.lightProbeGridArray)?Ft=!0:(qe.outputColorSpace!==Oe||qe.toneMapping!==Vt)&&(Ks=!0):(Ft=!0,qe.__version=re.version);let Dn=qe.currentProgram;(Ft===!0||Ks===!0)&&(Dn=Ks===!0?Xt(re,$,ae,Oe,Vt):ct(re,$,ae),R&&re.isNodeMaterial&&R.onUpdateProgram(re,Dn,qe));let Vo=!1,Ms=!1,Js=!1,Dt=Dn.getUniforms(),Mn=qe.uniforms;if(Ee.useProgram(Dn.program)&&(Vo=!0,Ms=!0,Js=!0),re.id!==U&&(U=re.id,Ms=!0),Vo||J!==L){Ee.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Dt.setValue(G,"projectionMatrix",L.projectionMatrix),Dt.setValue(G,"viewMatrix",L.matrixWorldInverse);let pn=Dt.map.cameraPosition;pn!==void 0&&pn.setValue(G,ve.setFromMatrixPosition(L.matrixWorld)),at.logarithmicDepthBuffer&&Dt.setValue(G,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Dt.setValue(G,"isOrthographic",L.isOrthographicCamera===!0),J!==L&&(J=L,Ms=!0,Js=!0)}if(qe.needsLights&&(zn.state.sunShadowMap.length>0&&Dt.setValue(G,"sunShadowMap",zn.state.sunShadowMap,$e),zn.state.directionalShadowMap.length>0&&Dt.setValue(G,"directionalShadowMap",zn.state.directionalShadowMap,$e),zn.state.spotShadowMap.length>0&&Dt.setValue(G,"spotShadowMap",zn.state.spotShadowMap,$e),zn.state.pointShadowMap.length>0&&Dt.setValue(G,"pointShadowMap",zn.state.pointShadowMap,$e)),ae.isSkinnedMesh){Dt.setOptional(G,ae,"bindMatrix"),Dt.setOptional(G,ae,"bindMatrixInverse");let Yt=ae.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Dt.setValue(G,"boneTexture",Yt.boneTexture,$e))}ae.isBatchedMesh&&(Dt.setOptional(G,ae,"batchingTexture"),Dt.setValue(G,"batchingTexture",ae._matricesTexture,$e),Dt.setOptional(G,ae,"batchingIdTexture"),Dt.setValue(G,"batchingIdTexture",ae._indirectTexture,$e),Dt.setOptional(G,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Dt.setValue(G,"batchingColorTexture",ae._colorsTexture,$e));let mi=ce.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&O.update(ae,ce,Dn),(Ms||qe.receiveShadow!==ae.receiveShadow)&&(qe.receiveShadow=ae.receiveShadow,Dt.setValue(G,"receiveShadow",ae.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&$.environment!==null&&(Mn.envMapIntensity.value=$.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=TM()),Ms){if(Dt.setValue(G,"toneMappingExposure",w.toneMappingExposure),qe.needsLights&&Rr(Mn,Js),Ue&&re.fog===!0&&_e.refreshFogUniforms(Mn,Ue),_e.refreshMaterialUniforms(Mn,re,ee,j,S.state.transmissionRenderTarget[L.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Yt=M,pn=0;for(let Ci of S.state.lightProbeGridArray)Ci.texture!==null&&(Yt.textures[pn]=Ci.texture,Yt.min[pn]=Ci.boundingBox.min,Yt.max[pn]=Ci.boundingBox.max,Yt.resolution[pn]=Ci.resolution,Yt.intensity[pn]=Ci.intensity,pn++);for(let Ci in Yt)Yt[Ci].length=pn;Mn.probesSH.value=Yt.textures,Mn.probesMin.value=Yt.min,Mn.probesMax.value=Yt.max,Mn.probesResolution.value=Yt.resolution,Mn.probesIntensity.value=Yt.intensity}sa.upload(G,Et(qe),Mn,$e)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(sa.upload(G,Et(qe),Mn,$e),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Dt.setValue(G,"center",ae.center),Dt.setValue(G,"modelViewMatrix",ae.modelViewMatrix),Dt.setValue(G,"normalMatrix",ae.normalMatrix),Dt.setValue(G,"modelMatrix",ae.matrixWorld),re.uniformsGroups!==void 0){let Yt=re.uniformsGroups;for(let pn=0,Ci=Yt.length;pn<Ci;pn++){let hf=Yt[pn];Pe.update(hf,Dn),Pe.bind(hf,Dn)}}return Dn}function Rr(L,$){L.ambientLightColor.needsUpdate=$,L.sunLights.needsUpdate=$,L.sunLightShadows.needsUpdate=$,L.directionalLights.needsUpdate=$,L.directionalLightShadows.needsUpdate=$,L.pointLights.needsUpdate=$,L.pointLightShadows.needsUpdate=$,L.spotLights.needsUpdate=$,L.spotLightShadows.needsUpdate=$,L.rectAreaLights.needsUpdate=$,L.hemisphereLights.needsUpdate=$}function bg(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(L,$,ce){let re=Fe.get(L);re.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Fe.get(L.texture).__webglTexture=$,Fe.get(L.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ce,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,$){let ce=Fe.get(L);ce.__webglFramebuffer=$,ce.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(L,$=0,ce=0){H=L,k=$,D=ce;let re=null,ae=!1,Ue=!1;if(L){let Oe=Fe.get(L);if(Oe.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(G.FRAMEBUFFER,Oe.__webglFramebuffer),q.copy(L.viewport),Q.copy(L.scissor),Z=L.scissorTest,Ee.viewport(q),Ee.scissor(Q),Ee.setScissorTest(Z),U=-1;return}else if(Oe.__webglFramebuffer===void 0)$e.setupRenderTarget(L);else if(Oe.__hasExternalTextures)$e.rebindTextures(L,Fe.get(L.texture).__webglTexture,Fe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ot=L.depthTexture;if(Oe.__boundDepthTexture!==ot){if(ot!==null&&Fe.has(ot)&&(L.width!==ot.image.width||L.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(L)}}let He=L.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ue=!0);let et=Fe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(et[$])?re=et[$][ce]:re=et[$],ae=!0):L.samples>0&&$e.useMultisampledRTT(L)===!1?re=Fe.get(L).__webglMultisampledFramebuffer:Array.isArray(et)?re=et[ce]:re=et,q.copy(L.viewport),Q.copy(L.scissor),Z=L.scissorTest}else q.copy(Me).multiplyScalar(ee).round(),Q.copy(V).multiplyScalar(ee).round(),Z=he;if(ce!==0&&(re=E),Ee.bindFramebuffer(G.FRAMEBUFFER,re)&&Ee.drawBuffers(L,re),Ee.viewport(q),Ee.scissor(Q),Ee.setScissorTest(Z),ae){let Oe=Fe.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+$,Oe.__webglTexture,ce)}else if(Ue){let Oe=$;for(let He=0;He<L.textures.length;He++){let et=Fe.get(L.textures[He]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+He,et.__webglTexture,ce,Oe)}}else if(L!==null&&ce!==0){let Oe=Fe.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Oe.__webglTexture,ce)}U=-1};function uf(L){let $=Fe.get(L);return($.__readFormat!==L.format||$.__readType!==L.type)&&($.__readFormat=L.format,$.__readType=L.type,$.__formatReadable=at.textureFormatReadable(L.format),$.__typeReadable=at.textureTypeReadable(L.type)),$}this.readRenderTargetPixels=function(L,$,ce,re,ae,Ue,We,Oe=0){if(!(L&&L.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&We!==void 0&&(He=He[We]),Array.isArray(He)&&(He=He[0]),He){let et=Ee.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,He);try{let ot=L.textures[Oe],Tt=ot.format,Je=ot.type;L.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Oe);let Mt=uf(ot);if(Mt.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=L.width-re&&ce>=0&&ce<=L.height-ae&&G.readPixels($,ce,re,ae,be.convert(Tt),be.convert(Je),Ue)}finally{Ee.bindFramebuffer(G.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(L,$,ce,re,ae,Ue,We,Oe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Fe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&We!==void 0&&(He=He[We]),Array.isArray(He)&&(He=He[0]),He)if($>=0&&$<=L.width-re&&ce>=0&&ce<=L.height-ae){let et=Ee.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,He);let ot=L.textures[Oe],Tt=ot.format,Je=ot.type;L.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Oe);let Mt=uf(ot);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,an),G.bufferData(G.PIXEL_PACK_BUFFER,Ue.byteLength,G.STREAM_READ),G.readPixels($,ce,re,ae,be.convert(Tt),be.convert(Je),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(G.READ_FRAMEBUFFER,et);let Vt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ap(G,Vt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,an),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ue),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(an),G.deleteSync(Vt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,$=null,ce=0){let re=Math.pow(2,-ce),ae=Math.floor(L.image.width*re),Ue=Math.floor(L.image.height*re),We=$!==null?$.x:0,Oe=$!==null?$.y:0;$e.setTexture2D(L,0),Ee.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,ce,0,0,We,Oe,ae,Ue),Ee.unbindTexture()},this.copyTextureToTexture=function(L,$,ce=null,re=null,ae=0,Ue=0){let We,Oe,He,et,ot,Tt,Je,Mt,an,Vt=L.isCompressedTexture?L.mipmaps[Ue]:L.image;if(ce!==null)We=ce.max.x-ce.min.x,Oe=ce.max.y-ce.min.y,He=ce.isBox3?ce.max.z-ce.min.z:1,et=ce.min.x,ot=ce.min.y,Tt=ce.isBox3?ce.min.z:0;else{let Dt=Math.pow(2,-ae);We=Math.floor(L.width*Dt),Oe=Math.floor(L.height*Dt),L.isDataArrayTexture?He=Vt.depth:L.isData3DTexture?He=Math.floor(Vt.depth*Dt):He=1,et=0,ot=0,Tt=0}re!==null?(Je=re.x,Mt=re.y,an=re.z):(Je=0,Mt=0,an=0);let Ht=be.convert($.format),In=be.convert($.type),qe;$.isData3DTexture?($e.setTexture3D($,0),qe=G.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?($e.setTexture2DArray($,0),qe=G.TEXTURE_2D_ARRAY):($e.setTexture2D($,0),qe=G.TEXTURE_2D),Ee.activeTexture(G.TEXTURE0),Ee.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),Ee.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Ee.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);let zn=Ee.getParameter(G.UNPACK_ROW_LENGTH),Ft=Ee.getParameter(G.UNPACK_IMAGE_HEIGHT),Ks=Ee.getParameter(G.UNPACK_SKIP_PIXELS),Dn=Ee.getParameter(G.UNPACK_SKIP_ROWS),Vo=Ee.getParameter(G.UNPACK_SKIP_IMAGES);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,Vt.width),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Vt.height),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,et),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,ot),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,Tt);let Ms=L.isDataArrayTexture||L.isData3DTexture,Js=$.isDataArrayTexture||$.isData3DTexture;if(L.isDepthTexture){let Dt=Fe.get(L),Mn=Fe.get($),mi=Fe.get(Dt.__renderTarget),Yt=Fe.get(Mn.__renderTarget);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,mi.__webglFramebuffer),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let pn=0;pn<He;pn++)Ms&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Fe.get(L).__webglTexture,ae,Tt+pn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Fe.get($).__webglTexture,Ue,an+pn)),G.blitFramebuffer(et,ot,et+We,ot+Oe,Je,Mt,Je+We,Mt+Oe,G.DEPTH_BUFFER_BIT,G.NEAREST);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ae!==0||L.isRenderTargetTexture||Fe.has(L)){let Dt=Fe.get(L),Mn=Fe.get($);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,I),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,F);for(let mi=0;mi<He;mi++)Ms?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.__webglTexture,ae,Tt+mi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Dt.__webglTexture,ae),Js?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Mn.__webglTexture,Ue,an+mi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Mn.__webglTexture,Ue),ae!==0?G.blitFramebuffer(et,ot,et+We,ot+Oe,Je,Mt,Je+We,Mt+Oe,G.COLOR_BUFFER_BIT,G.NEAREST):Js?G.copyTexSubImage3D(qe,Ue,Je,Mt,an+mi,et,ot,We,Oe):G.copyTexSubImage2D(qe,Ue,Je,Mt,et,ot,We,Oe);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Js?L.isDataTexture||L.isData3DTexture?G.texSubImage3D(qe,Ue,Je,Mt,an,We,Oe,He,Ht,In,Vt.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(qe,Ue,Je,Mt,an,Vt.width,Vt.height,He,Ht,Vt.data):G.texSubImage3D(qe,Ue,Je,Mt,an,We,Oe,He,Ht,In,Vt):L.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ue,Je,Mt,We,Oe,Ht,In,Vt.data):L.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ue,Je,Mt,Vt.width,Vt.height,Ht,Vt.data):G.texSubImage2D(G.TEXTURE_2D,Ue,Je,Mt,We,Oe,Ht,In,Vt);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,zn),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ft),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,Ks),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,Dn),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,Vo),Ue===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&G.generateMipmap(qe),Ee.unbindTexture()},this.initRenderTarget=function(L){Fe.get(L).__webglFramebuffer===void 0&&$e.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?$e.setTextureCube(L,0):L.isData3DTexture?$e.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?$e.setTexture2DArray(L,0):$e.setTexture2D(L,0),Ee.unbindTexture()},this.resetState=function(){k=0,D=0,H=null,Ee.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Rt=(i,e,t)=>new X(i/255,e/255,t/255),mm={id:"no",dir:"no/",LIMIT:150,START:14,FINISH:1056,JOINS:[466.6,846.3],menu:[118,.9],view:[1100,1100,1e3],exposure:1,bloom:.035,knee:.86,grade:[1.07,.16,.2],PAL:[{top:Rt(150,189,228),mid:Rt(141,181,220),low:Rt(182,204,228),cloud:Rt(184,206,230),lit:Rt(214,226,240),shade:Rt(172,191,214),near:Rt(168,191,219),sun:new X(.45,.72,.28),cl:[.165,.035,.05,170],fog:1/11e3,drift:.16,hide:1,flakes:160,wind:3},{top:Rt(163,185,214),mid:Rt(172,193,220),low:Rt(182,201,225),cloud:Rt(178,198,224),lit:Rt(217,230,244),shade:Rt(168,187,213),near:Rt(160,181,208),sun:new X(-.25,.8,.3),cl:[.9,.3,.15,150],fog:1/13e3,drift:.42,hide:0,flakes:420,wind:6},{top:Rt(127,153,178),mid:Rt(130,157,182),low:Rt(134,161,186),cloud:Rt(130,157,182),lit:Rt(168,190,211),shade:Rt(144,169,194),near:Rt(138,164,190),sun:new X(-.15,.85,.35),cl:[.9,.3,.05,190],fog:1/11e3,drift:1,hide:0,flakes:1500,wind:12}],ASP:[[.315,.372,.437],[.33,.388,.452],[.325,.4,.462]],photos:["photo_1680_500.jpg","photo_1685_1180.jpg","photo_1692_250.jpg"],photoLimit:[1851,1330,1538],HOUSES:[[[190,52,-.5,.5,11,6,2.7,1],[206,60,-.5,.5,7,5,2.4,0],[430,-50,1.1,-.2,14,5,2.3,0],[560,-26,0,.15,11,6,2.6,1],[585,-36,0,.1,8,5,2.4,0],[640,24,0,-.2,10,6,2.6,0]],[[720,-120,0,.4,9,6,2.5,0]],[]],tongues:[[150,9,1,1.9],[214,10,-1,2.3],[286,9,1,2.2],[352,11,-1,2.7],[418,10,1,2.4],[520,12,-1,3],[572,11,1,2.6],[628,12,-1,2.6],[684,12,1,3],[738,11,-1,3.1],[790,12,1,2.8],[874,12,-1,3.3],[909,11,1,2.7],[944,12,-1,2.9],[978,11,1,3.2],[1010,11,-1,3],[1038,9,1,2.4],[1085,12,-1,2.6]],WARP:[null,null,{u0:260,c:2.9,w:45}],LIFT:[{net:.066,from:14,to:466.6,r0:200,r1:1700},{net:.076,from:466.6,to:846.3,r0:200,r1:1700},{net:.07,from:846.3,to:1056,r0:200,r1:1700}],wind:(i,e)=>{let t=e(800,880,i);return t+e(480,540,i)*(1-t)*.32},windPush:[.35,1.9],windDir:[.987,.159],snow:[.5,.11,.03,9],gustHud:i=>i>800,snowy:(i,e)=>.35+.6*e(500,1e3,i),ghost:[.12,.42,1.9,1],cam:[.17,.13,55]},AM={id:"iz",lit:!0,dir:"iz/",LIMIT:240,START:14,FINISH:1886,JOINS:[],menu:[64,.9],roadFile:"webp",view:[1700],exposure:.576,bloom:.05,knee:.9,grade:[1,0,.07],ootf:-.143,PAL:[{top:Rt(96,142,196),mid:Rt(150,178,206),low:Rt(214,208,190),cloud:Rt(205,200,186),lit:Rt(226,220,204),shade:Rt(120,150,190),near:Rt(188,196,206),sun:new X(.159,.082,-.984),cl:[.2,.05,.05,170],fog:1/28e4,drift:1,hide:0,flakes:260,wind:11}],ASP:[[.36,.37,.39]],sunC:[4.5,3.75,1.9],skyC:[.109,.2235,.362],photos:[],HOUSES:[[]],tongues:[],WARP:[null],LIFT:[{net:[[14,.068],[520,.06],[950,.082],[1400,.07],[1886,.084]],r0:240,r1:2600}],wind:(i,e)=>.55+.25*e(250,420,i)-.3*e(1180,1300,i)+.5*e(1480,1640,i),windPush:[.5,2.1],windDir:[.375,.927],snow:[.62,.13,.012,10],gustHud:()=>!0,snowy:()=>.25,ghost:[.12,.42,1.9,1],cam:[.45,.36,60]},RM={id:"h3",lit:!0,dir:"h3/",LIMIT:240,START:14,FINISH:1824,JOINS:[],menu:[1330,.9],roadFile:"webp",view:[1e3],far:24e3,exposure:.576,bloom:.03,knee:.9,grade:[1,0,.07],ootf:-.143,PAL:[{top:Rt(120,160,205),mid:Rt(160,182,206),low:Rt(178,194,208),cloud:Rt(200,206,212),lit:Rt(236,236,226),shade:Rt(140,160,185),near:Rt(208,212,212),sun:new X(.94,.215,.266),cl:[.2,.05,.05,170],fog:1/6e4,drift:.3,hide:0,flakes:40,wind:5}],ASP:[[.36,.37,.39]],sunC:[3,2.9,2.05],skyC:[.36,.42,.42],photos:[],HOUSES:[[]],tongues:[[120,10,1,3.3],[196,11,-1,3.2],[262,10,1,3.6],[345,12,-1,3.6],[398,10,1,3.2],[470,12,1,3.9],[540,11,-1,3.7],[596,10,1,3.4],[668,13,-1,4.2],[742,11,1,3.8],[800,11,-1,3.5],[866,12,1,4.1],[938,12,-1,4],[1e3,10,1,3.5],[1066,12,-1,4.1],[1130,11,1,3.9],[1205,12,-1,4.2],[1262,10,1,3.7],[1338,12,-1,4],[1404,11,1,4],[1476,12,1,3.7],[1540,12,-1,4.2],[1612,11,1,4],[1680,12,-1,4],[1746,11,1,3.9],[1786,9,-1,3.2]],WARP:[null],LIFT:[{net:[[14,.072],[600,.062],[1150,.082],[1824,.07]],r0:330,r1:2400,sea:[2.5,15]}],wind:(i,e)=>.12+.3*e(420,620,i)-.15*e(1250,1500,i),windPush:[.3,1.3],windDir:[.45,.893],snow:[.5,.08,.01,7],gustHud:()=>!1,snowy:()=>.06,ghost:[.12,.42,1.9,1],cam:[.45,.36,60]},mr={no:mm,iz:AM,h3:RM},yo=new URLSearchParams(location.search).get("h"),Se=mr[yo]||mm,Cn=!!Se.lit,gr=Se.id==="iz",nn=Se.id==="h3";var Ke=(i,e,t)=>Math.min(Math.max(i,e),t),Ut=(i,e,t)=>i+(e-i)*t,it=(i,e,t)=>(t=Ke((t-i)/(e-i),0,1),t*t*(3-2*t));var xt={get(i){try{return localStorage.getItem("karliyol."+i)}catch{return null}},set(i,e){try{localStorage.setItem("karliyol."+i,String(e))}catch{}}};var gm=new URLSearchParams(location.search).get("tel"),Hi=document.documentElement,xn=gm?gm==="1":matchMedia("(hover:none) and (pointer:coarse)").matches,yn=xn?{dpr:2.2,px:24e5,aniso:4,fog:5,grid:1.6,shadow:512,stone:1024,crust:2048}:{dpr:99,px:3840*2400,aniso:16,fog:12,grid:1,shadow:1024,stone:2048,crust:2048},jc=i=>Hi.classList.toggle("touch",i),_o=()=>Hi.classList.contains("touch");jc(xn);xn&&document.querySelector("meta[name=theme-color]")?.setAttribute("content","#16222e");var Qc=()=>Hi.classList.contains("flip");function vm(i=!Qc()){Hi.classList.toggle("flip",i),xt.set("ters",i?1:0)}Hi.classList.toggle("flip",xt.get("ters")==="1");var id=matchMedia("(orientation:portrait)"),eu=()=>id.matches&&_o(),xm=(()=>{try{return new URLSearchParams(location.search).has("olc")&&sessionStorage.setItem("karliyol.olc","1"),sessionStorage.getItem("karliyol.olc")==="1"}catch{return!1}})(),ym=matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches||navigator.standalone===!0,us={can:!!(Hi.requestFullscreen||Hi.webkitRequestFullscreen),get on(){return!!(document.fullscreenElement||document.webkitFullscreenElement)},async set(i){try{i&&!this.on?(await(Hi.requestFullscreen?Hi.requestFullscreen({navigationUI:"hide"}):Hi.webkitRequestFullscreen()),await screen.orientation?.lock?.("landscape")):!i&&this.on&&await(document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen())}catch{}}};var CM=/^(sk\.json|sk\.gz|A_(alb|nor)\.jpg|(no|h3)\/bitki\.webp|h3\/(yol|yan|rnk)\d\d\.webp)$/,Mm=i=>xn&&CM.test(i),LM=i=>Mm(i)?"tel/"+i:i,_m=()=>window.__A,tu=new Map;function PM(i){let e=i.startsWith("tel/"),t=e?i.slice(4):i;return t.includes("/")&&!t.startsWith("ses/")&&!t.startsWith(Se.dir)||e!==Mm(t)}var IM=i=>({jpg:"image/jpeg",webp:"image/webp"})[i.split(".").pop()]||"application/octet-stream";function DM(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n}async function bm(i,e){let t=window.__F?.[i],n=await fetch("assets/"+(t?`${t.file}?v=${t.v}`:i));if(!n.ok)throw new Error(i+" "+n.status);if(!e||!n.body)return n.arrayBuffer();let s=n.body.getReader(),r=[],a=0;for(;;){let{done:c,value:h}=await s.read();if(c)break;r.push(h),a+=h.length,e(h.length)}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o.buffer}async function wm(i){let e=window.__F;if(!e)return;let t=Object.keys(e).filter(o=>!PM(o)),n=t.reduce((o,l)=>o+e[l].size,0),s=0,r=t.sort((o,l)=>e[l].size-e[o].size),a=async()=>{for(let o;o=r.shift();)for(let l=0;;l++){let c=0;try{tu.set(o,await bm(o,h=>{c+=h,s+=h,i(Math.min(1,s/n))}));break}catch(h){if(s-=c,l>1)throw h;await new Promise(g=>setTimeout(g,800*(l+1)))}}};return await Promise.all([1,2,3,4,5,6].map(a)),!0}async function Vi(i){if(_m())return DM(_m()[i]).buffer;let e=LM(i);if(tu.has(e)){let t=tu.get(e);return tu.delete(e),t}return bm(e)}async function hs(i){return JSON.parse(new TextDecoder().decode(await Vi(i)))}async function Mo(i){let e=new Blob([await Vi(i)],{type:IM(i)});return createImageBitmap(e,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})}var NM={load:["Yol haz\u0131rlan\u0131yor\u2026 %{}","Getting the road ready\u2026 {}%"],fail:["Oyun a\xE7\u0131lamad\u0131. Bu sayfay\u0131 g\xFCncel Chrome, Edge ya da Safari ile a\xE7.","The game could not open. Try a current Chrome, Edge or Safari."],fail_net:["Oyunun dosyalar\u0131 indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.","The game\u2019s files could not be downloaded. Check your connection and reload the page."],fail_lost:["Ekran kart\u0131 g\xF6r\xFCnt\xFCy\xFC b\u0131rakt\u0131. S\xFCrmeye devam etmek i\xE7in sayfay\u0131 yenile.","The graphics card dropped the picture. Reload the page to ride on."],reload:["Sayfay\u0131 yenile","Reload the page"],back:["\u2190 Projeler","\u2190 Projects"],title:["Karl\u0131 Yol 2","Snow Road 2"],pick:["Haritan\u0131 se\xE7","Choose your map"],maps:["Harita se\xE7","Choose map"],bestm:["En iyi s\xFCren {} sn","Your best {} s"],nobest:["Hen\xFCz s\xFCre yok","No time yet"],no_name:["Norve\xE7 \xB7 Hemsedal","Norway \xB7 Hemsedal"],no_info:["Rv52 \xB7 1,0 km \xB7 kapal\u0131 hava, sonunda tipi","Rv52 \xB7 1.0 km \xB7 overcast, a blizzard at the end"],iz_name:["\u0130zlanda \xB7 Vatnalei\xF0","Iceland \xB7 Vatnalei\xF0"],iz_info:["56 numaral\u0131 yol \xB7 1,9 km \xB7 al\xE7ak g\xFCne\u015F, yerden esen kar","Road 56 \xB7 1.9 km \xB7 low sun, drifting snow"],h3_name:["\u0130zlanda \xB7 Bat\u0131 Fiyortlar\u0131","Iceland \xB7 Westfjords"],h3_info:["60 numaral\u0131 yol \xB7 1,8 km \xB7 alt\u0131n otlar, deniz k\u0131y\u0131s\u0131","Road 60 \xB7 1.8 km \xB7 golden grass beside the sea"],no_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Gri asfalt tutar ve h\u0131zland\u0131r\u0131r, beyaz kar kayd\u0131r\u0131r.","Reach the finish as fast as you can. Grey asphalt grips and is fast, white snow slides."],iz_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Islak asfalt tutar, kar kayd\u0131r\u0131r; soldan esen r\xFCzg\xE2r seni sa\u011Fa iter.","Reach the finish as fast as you can. Wet asphalt grips, snow slides; the wind from the left pushes you to the right."],h3_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Kuru asfalt tutar, beyaz \u015Feritler ve yolun kenar\u0131 kayd\u0131r\u0131r, otlar tekerle\u011Fi yakalar.","Reach the finish as fast as you can. Dry asphalt grips, white streaks and the road\u2019s edge slide, grass catches the wheels."],play:["Ba\u015Fla","Start"],lang:["English","T\xFCrk\xE7e"],turn:["Telefonu yan \xE7evir","Turn your phone sideways"],turn2:["D\xF6nm\xFCyorsa telefonun y\xF6n kilidini kapat.","If nothing happens, switch off the phone\u2019s orientation lock."],drag:["kayd\u0131r","slide"],b_push:["\u0130T","PUSH"],b_tuck:["\xC7\xD6MEL","TUCK"],b_brake:["FREN","BRAKE"],how1:["Sol ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Left thumb: slide to steer"],how1r:["Sa\u011F ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Right thumb: slide to steer"],how2:["B\xFCy\xFCk d\xFC\u011Fme: yava\u015Fken it, h\u0131zlan\u0131nca \xE7\xF6mel","Large button: push when slow, tuck when fast"],how3:["K\xFC\xE7\xFCk d\xFC\u011Fme: fren","Small button: brake"],side0:["Y\xF6n: solda","Steering: left"],side1:["Y\xF6n: sa\u011Fda","Steering: right"],full:["Tam ekran","Full screen"],full1:["Tam ekrandan \xE7\u0131k","Leave full screen"],inst0:["iPhone\u2019da taray\u0131c\u0131, sitelere tam ekran izni vermiyor. Oyunu ana ekrana eklersen adres \xE7ubu\u011Fu olmadan a\xE7\u0131l\u0131r:","On an iPhone the browser does not let a page fill the screen. Added to the home screen, the game opens without the address bar:"],inst1:["Safari\u2019de sa\u011F \xFCstteki Payla\u015F d\xFC\u011Fmesine dokun (kare ve yukar\u0131 ok).","In Safari tap Share at the top right (a square with an arrow up)."],inst2:["\u201CAna Ekrana Ekle\u201Dyi se\xE7.","Choose \u201CAdd to Home Screen\u201D."],inst3:["Ana ekrandaki Karl\u0131 Yol 2 simgesinden a\xE7.","Open it from the Snow Road 2 icon on your home screen."],ok:["Tamam","OK"],restart:["Ba\u015Ftan","Restart"],k1:["Y\xF6n ver","Steer"],k2:["Yava\u015Fken it, h\u0131zl\u0131yken \xE7\xF6mel","Push when slow, tuck when fast"],k3:["Kayarak fren","Slide to brake"],k4:["Ba\u015Ftan, duraklat, ses","Restart, pause, sound"],no_credit:["Yol, da\u011Flar ve renkler Rv52 Hemsedal videolar\u0131ndan. Arazi: Kartverket (CC BY 4.0). Yol \xE7izgisi: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, mountains and colours come from videos of Rv52, Hemsedal. Terrain: Kartverket (CC BY 4.0). Road line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],iz_credit:["Yol, g\xF6ky\xFCz\xFC ve \u0131\u015F\u0131k Sn\xE6fellsnes\u2019teki 56 numaral\u0131 yolun videosundan. Arazi: ArcticDEM (Polar Geospatial Center), Mapzen arazi karolar\u0131. Yol ve elektrik hatt\u0131: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, sky and light come from a video of road 56 on Sn\xE6fellsnes. Terrain: ArcticDEM (Polar Geospatial Center), Mapzen terrain tiles. Road and power line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],h3_credit:["Yol, yama\xE7, deniz ve g\xF6ky\xFCz\xFC, 60 numaral\u0131 yolda Foss\xE1 \xE7iftli\u011Finin \xF6n\xFCnden ge\xE7en bir videodan. Arazi: ArcticDEM (Polar Geospatial Center). Yol ve binalar: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, hillside, sea and sky come from a video driving past the farm Foss\xE1 on road 60. Terrain: ArcticDEM (Polar Geospatial Center). Road and buildings: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],lic:["Lisanslar","Licences"],tleft:["saniye","seconds"],kmh:["km/sa","km/h"],no0:["A\xE7\u0131k vadi","Open valley"],no1:["Plato","Plateau"],no2:["Tipi","Blizzard"],iz0:["Vatnalei\xF0","Vatnalei\xF0"],h30:["Foss\xE1 k\u0131y\u0131s\u0131","The Foss\xE1 shore"],gust:["Yan r\xFCzg\xE2r","Crosswind"],gust2:["Sert yan r\xFCzg\xE2r","Strong crosswind"],grip:["Asfalt tutuyor","Asphalt grips"],ice:["Kar kayd\u0131r\u0131yor","Snow slides"],deep:["Derin kar","Deep snow"],h3deep:["Yoldan \xE7\u0131kt\u0131n","Off the road"],go:["BA\u015ELA","GO"],start:["BA\u015ELANGI\xC7","START"],finish:["B\u0130T\u0130\u015E","FINISH"],paused:["Duraklat\u0131ld\u0131","Paused"],pause:["Duraklat","Pause"],resume:["Devam et","Resume"],s_on:["Ses a\xE7\u0131k","Sound on"],s_low:["Ses az","Sound low"],s_off:["Ses kapal\u0131","Sound off"],rec:["Yeni en iyi s\xFCre","New best time"],done:["Biti\u015Fe ula\u015Ft\u0131n","You reached the finish"],late:["S\xFCre doldu","Time is up"],sec:["{} sn","{} s"],left:["{} m kald\u0131","{} m to go"],pc:["%{}","{}%"],fps:["{} kare/sn","{} fps"],best:["En iyi s\xFCren {} sn","Your best {} s"],e1:["Ortalama h\u0131z","Average speed"],e2:["D\xFC\u015F\xFC\u015F","Falls"],e3:["En y\xFCksek h\u0131z","Top speed"],e4:["En iyi s\xFCre","Best time"],again:["Tekrar s\xFCr","Ride again"],ekeys:["Enter: tekrar s\xFCr \xB7 Esc: harita se\xE7","Enter: ride again \xB7 Esc: choose map"],board:["S\xFCre tablosu","Leaderboard"],b_wait:["Y\xFCkleniyor\u2026","Loading\u2026"],b_none:["Hen\xFCz kimse yok. \u0130lk s\xFCreyi sen yaz.","Nobody here yet. Set the first time."],b_off:["Tabloya ula\u015F\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","The leaderboard can\u2019t be reached. Check your connection."],b_falls:["{} d\xFC\u015F\xFC\u015F","{} falls"],b_fall1:["1 d\xFC\u015F\xFC\u015F","1 fall"],b_fall0:["d\xFC\u015Fmeden","no falls"],b_phone:["telefon","phone"],b_you:["{} (sen)","{} (you)"],b_race:["Yar\u0131\u015F","Race"],close:["Kapat","Close"],r_send:["Tabloya yaz\u0131l\u0131yor\u2026","Sending to the leaderboard\u2026"],r_place:["Tabloda {}. s\u0131radas\u0131n","You are number {} on the board"],r_fail:["Tabloya yaz\u0131lamad\u0131. Ba\u011Flant\u0131 gelince yeniden denenecek.","Could not reach the board. It will be sent when you are back online."],r_name:["S\xFCreni tabloya yaz","Put your time on the board"],share:["Arkada\u015F\u0131na g\xF6nder","Challenge a friend"],shared:["Ba\u011Flant\u0131 kopyaland\u0131","Link copied"],sharet:["Karl\u0131 Yol 2, {}: {} sn. Hayaletimi ge\xE7ebilir misin?","Snow Road 2, {}: {} s. Can you beat my ghost?"],n_title:["Tabloda g\xF6r\xFCnecek ad\u0131n","Your name on the board"],n_note:["Ad\u0131n\u0131, s\xFCreni ve s\xFCr\xFC\u015F\xFCn\xFC herkes g\xF6r\xFCr. Ger\xE7ek ad\u0131n\u0131 yazman gerekmez.","Everyone can see your name, your time and your ride. It need not be your real name."],n_short:["En az 2 harf yaz.","Use at least 2 letters."],n_bad:["Bu ad olmaz. Ba\u015Fka bir ad yaz.","This name won\u2019t do. Choose another one."],n_edit:["Ad\u0131n\u0131 de\u011Fi\u015Ftir","Change your name"],n_new:["Ad\u0131n\u0131 yaz","Enter your name"],n_del:["Kayd\u0131m\u0131 sil","Delete my record"],n_del2:["Silinsin mi? Bir daha dokun","Delete it? Tap again"],n_gone:["Kayd\u0131n silindi","Your record is deleted"],save:["Kaydet","Save"],cancel:["Vazge\xE7","Cancel"],g_vs:["Rakip: {}","Opponent: {}"],g_up:["bir \xFCst s\u0131radaki","next one up"],g_top:["birinci","first place"],g_me:["kendi en iyin","your own best"],g_off:["yok","none"],g_wait:["aran\u0131yor\u2026","looking\u2026"],g_you:["En iyi s\xFCren","Your best"],g_call:["{} seni yar\u0131\u015Fa \xE7a\u011F\u0131rd\u0131","{} challenges you"],live:["Canl\u0131 yar\u0131\u015F","Live race"],l_lead:["En \xE7ok d\xF6rt ki\u015Fi, herkes kendi cihaz\u0131nda, ayn\u0131 anda ba\u015Flar. Oda kur, kodu arkada\u015F\u0131na g\xF6nder.","Up to four riders, each on their own device, all starting together. Open a room and send the code to a friend."],l_make:["Oda kur","Open a room"],l_or:["ya da kodla kat\u0131l:","or join with a code:"],l_join:["Kat\u0131l","Join"],l_code:["Oda kodu","Room code"],l_go:["Yar\u0131\u015F\u0131 ba\u015Flat","Start the race"],l_again:["Yeni yar\u0131\u015F","New race"],l_back:["Yar\u0131\u015Fa d\xF6n","Back to the race"],l_leave:["Odadan \xE7\u0131k","Leave the room"],l_host:["oday\u0131 kuran","host"],l_ready:["haz\u0131r","ready"],l_riding:["yar\u0131\u015F\u0131yor","riding"],l_late:["bitiremedi","not finished"],l_left:["ayr\u0131ld\u0131","has left"],l_alone:["En az bir arkada\u015F\u0131n kat\u0131l\u0131nca ba\u015Flatabilirsin.","You can start as soon as a friend has joined."],l_host2:["{} ba\u015Flat\u0131nca yar\u0131\u015F ba\u015Flar.","The race starts when {} starts it."],l_wait:["Yar\u0131\u015F s\xFCr\xFCyor.","The race is on."],l_set:["HAZIR OL","GET READY"],l_none:["B\xF6yle bir oda yok. Kodu kontrol et.","There is no such room. Check the code."],l_full:["Oda dolu: en \xE7ok d\xF6rt ki\u015Fi.","The room is full: four riders at most."],l_bad:["Kod d\xF6rt harf olmal\u0131.","The code has four letters."],l_off:["Odaya ba\u011Flan\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","Could not connect to the room. Check your connection."],l_text:["Karl\u0131 Yol 2\u2019de yar\u0131\u015Fal\u0131m: {}. Oda kodu: {}","Race me in Snow Road 2: {}. Room code: {}"],g_gone:["Bu s\xFCr\xFC\u015F art\u0131k yok","This ride no longer exists"]},Us=new URLSearchParams(location.search).get("lang");try{Us||=localStorage.getItem("karliyol.dil")}catch{}Us!=="tr"&&Us!=="en"&&(Us=(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en");var bo=()=>Us,De=(i,...e)=>e.reduce((t,n)=>t.replace("{}",()=>n),(NM[i]||[i,i])[Us==="tr"?0:1]),Yn=(i,e=1)=>{let t=i.toFixed(e);return Us==="tr"?t.replace(".",","):t};function Sm(i){Us=i;try{localStorage.setItem("karliyol.dil",i)}catch{}}var yt=`
`+(Cn?`#define LIT 1
`:"")+(gr?`#define IZ 1
`:"")+(nn?`#define H3 1
`:"")+`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray;
uniform vec3 uCam; uniform float uTime; uniform sampler2D uNoise, uPano;
uniform vec3 uSkyTop, uSkyMid, uSkyLow, uCloud, uLit, uShade, uNearSnow, uSun;
uniform vec4 uAtm;    // x haze per metre, y squall, z blowing snow, w cloud in front of the peaks
uniform vec4 uCl;     // x cloud top (elevation), y softness, z mottling, w height where the light starts
uniform float uShear; uniform vec3 uWarp; // z warp: start, factor, width (factor 0 = none)
uniform vec4 uLift;   // the slope the map gives its road (world.js): x: 1 where there is one; y: z of the finish; z: 1 / (z of the start - z of the finish); w: -
uniform vec2 uLiftZ;  // between which z the land is raised (it levels off softly at both ends)
uniform vec4 uLiftA, uLiftB; // the height for a z: a polynomial in (z - finish) / (start - finish)
uniform vec4 uLiftX;  // where the road runs: x = a + b z + c z^2 + d z^3
uniform vec4 uLiftW;  // full within x metres of the road, gone at y; sea level, and the height above it from which the land begins to follow (0: no sea)
uniform float uLiftH;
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
float softplus(float x) { return x > 30. ? x : log(1. + exp(x)); }
// The road comes down towards its finish, and the land beside it with it; far land, the sea and the sky stay where they are: the start lies on high ground.
float liftAt(vec3 p) {
  if (uLift.x == 0.) return 0.;
  const float k = 55.; float z = uLiftZ.y - k * softplus((uLiftZ.y - p.z) / k); z = uLiftZ.x + k * softplus((z - uLiftZ.x) / k);
  float t = (z - uLift.y) * uLift.z, h = uLiftA.x + t * (uLiftA.y + t * (uLiftA.z + t * (uLiftA.w + t * (uLiftB.x + t * (uLiftB.y + t * uLiftB.z)))));
  float x0 = ((uLiftX.w * p.z + uLiftX.z) * p.z + uLiftX.y) * p.z + uLiftX.x, w = 1. - smoothstep(uLiftW.x, uLiftW.y, abs(p.x - x0));
  if (uLiftH > 0.) w *= clamp((p.y - uLiftW.z - uLiftW.w) / (uLiftH - uLiftW.w), 0., 1.);   // by the sea: the shore stays, the hillside between it and the road takes up the height evenly
  return h * w;
}
// world bend: the road's long slope, and the compressed distance of the long-lens third video
vec3 warpP(vec3 p) {
  p.y += uShear * p.z + liftAt(p);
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
`,wo=Cn?`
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
`,nu=`
uniform vec4 uPlane, uFog; uniform vec2 uWind; uniform float uPix;
vec4 nz(vec2 p, float f, float far) { return textureLod(uNoise, p, log2(max(far * uPix * f * 512., .001))); }
float streamers(vec2 xz, float h, float far) {
  vec2 q = vec2(dot(xz, uWind), dot(xz, vec2(-uWind.y, uWind.x))); q.x -= uTime * uFog.w; float cover = smoothstep(.33, .64, nz(vec2(q.x * .0045 + uTime * .010, q.y * .013), .013, far).a);
  vec2 w = nz(vec2(q.x * .026, q.y * .055 + .17), .055, far).rg - .5; q += vec2(w.y * 1.6, w.x * (.62 + h * 2.2)); // they bend a little, higher up more
  float n = nz(vec2(q.x * .016, q.y * .15 + h * .30), .15, far).g * .40 + nz(vec2(q.x * .045 + .31, q.y * .50 + h * .9), .50, far).b * .35;
  n += (far < 60. ? nz(vec2(q.x * .15 + .7, q.y * 1.6 + h * 2.6), 1.6, far).b : .5) * .25;
  float w1 = (.12 + .88 * cover) * smoothstep(0., .24, n - mix(.56, .41, cover) - h * .50) * 2.2; return mix(w1, .20 + .55 * cover, smoothstep(35., 130., far) * .9); }  // far away the single streamers run together
float slab(float h0, float h1, float H) { return abs(h1 - h0) < 1e-3 ? exp(-h0 / H) : H * (exp(-min(h0, h1) / H) - exp(-max(h0, h1) / H)) / abs(h1 - h0); }
// the light such snow throws towards somebody looking along v
vec3 snowLight(vec3 v) {
#ifdef LIT
  float mu = dot(v, uSun), ph = .4816 / pow(1.5184 - 1.44 * mu, 1.5); return uSunC * (uSunK * ph * .021) + uSkyC;   // crystals throw it forwards (g = .72)
#else
  return pow(uNearSnow * 1.05, vec3(2.2));
#endif
}
// what lies between the camera and a point close to the ground: rgb the light it adds, a what it lets through
vec4 before(vec3 p) {
  vec3 v = p - uCam; float D = length(v), hc = max(dot(uPlane.xyz, uCam) + uPlane.w, .05), he = max(dot(uPlane.xyz, p) + uPlane.w, 0.), H = uFog.y; v /= D; if (he > H * 8.) return vec4(0., 0., 0., 1.);
  float T = exp(-uFog.x * (streamers(p.xz - v.xz * .10, he + H * .35, D) * D * slab(he, hc, H) + uFog.z * D * slab(he, hc, H * 6.))); return vec4(snowLight(v) * (1. - T), T); }
`,oa=`
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`,sd=`
vec3 enc(vec3 c) { c = max(c, 0.); return pow(c / (1. + max(c.r, max(c.g, c.b)) * .25), vec3(1. / 2.2)); }
vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
`;var rd=`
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
`,iu=(i,e)=>{let t=s=>({value:new Ze(...s)}),n=i.yan;return{tSide:{value:e.light},tSideC:{value:e.colour},uSG:t(n.g),uSCG:t(i.rnk.g),uSide:t([n.left,n.w,n.d0,0]),uSideR:{value:new Te(n.dl,n.dr)},uLast:t([i.yol.n-1,i.yrn.n-1,n.n-1,i.rnk.n-1])}},Em=(i,e,t)=>i+e+rd+`
uniform sampler2DArray tRoad, tRoadC, tFine; uniform sampler2D tCr, tGr; uniform vec4 uRG, uRCG; uniform float uHalf, uBias, uSeaY;
varying vec3 vW, vN; varying vec2 vT; varying float vReal, vLf;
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
  if (d > 40.) { float h = vW.y - vLf - uSeaY, w1 = N2(sd * vec2(.021, .043)).g, w2 = N2(sd * vec2(.11, .19) + .3).b, far = smoothstep(90., 170., d), wet = smoothstep(mix(2.3, 7.5, far), mix(1.1, 4.5, far), h + (w1 - .5) * 1.6); F = mix(F, vec3(.034, .030, .025) * (.4 + 1.5 * w2) + F * .06, wet); }
  // what is it? Grass is golden, snow bright, tar dark
  float lum = dot(F, LW), gold = (F.r - F.b) / (F.r + .03), grass = smoothstep(.36, .60, gold) * smoothstep(3.6, 4.8, ad); vec3 c = F;
  if (px < .09 && grass < .99) c *= mix(1., max(1. + (grain(sd, gx, gy, lum) - 1.) * 1.55, .06), (1. - grass) * smoothstep(.09, .05, px) * smoothstep(60., 24., ad));
  if (grass > .01) { // stalks and tussocks
    vec4 c1 = texture(tCr, sd.yx / vec2(2.3, 3.1), uBias), g2 = texture(tGr, sd.yx / vec2(.55, 1.9) + .2, uBias); c *= exp(grass * ((c1.b - .45) * .8 * near + (g2.b - .5) * .7 * smoothstep(.034, .005, px))); }
  float sh = skShadow(vW); c *= mix(vec3(1.), vec3(.36, .40, .49), sh);
  gl_FragColor = vec4(c, 1.);
}`,FM=yt+`uniform vec3 uEye; uniform vec4 uWin; varying vec2 vF; varying vec3 vW, vN, vO; void main() { vO = position; vec3 v = position - uEye; float az = degrees(atan(v.x, -v.z)), el = degrees(atan(v.y, length(v.xz)));
  vF = vec2((az - uWin.x) / (uWin.y - uWin.x), (uWin.w - el) / (uWin.w - uWin.z)); vW = warpP(position); vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,UM=yt+`uniform sampler2D tFar, tCliff; uniform vec4 uCl0[3]; varying vec2 vF; varying vec3 vW, vN, vO;
void main() {
  vec3 R = texture(tFar, clamp(vF, vec2(.001, .004), vec2(.999, .996))).rgb, c = R * R * 1.7; float o = max(max(-vF.x, vF.x - 1.) * 30., 0.);
  if (o > 0.) { // land the strip does not hold: dark rock in layers, snow on its ledges, grass lower down
    vec3 n = normalize(vN); float g = fbm(vO.xz * .004), r = fbm(vO.xz * .031), e = N2(vec2(vO.y * .021, g * .6)).g, k = .55 + 1.1 * max(dot(n, uSun), 0.);
    vec3 l = mix(vec3(.13, .115, .10) * (.5 + e), vec3(.80, .84, .82), smoothstep(.45, .68, e * .55 + r * .35 + n.y * .18)); l = mix(vec3(.52, .37, .17) * (.7 + .6 * r), l, smoothstep(60., 130., vO.y + (g - .5) * 90.)); c = mix(c, l * k, min(o, 1.)); }
  // the cliffs above the road's end: a frame of the film, thrown back from where it was taken
  vec4 w = vec4(vO, 1.); vec3 q = vec3(dot(uCl0[0], w), dot(uCl0[1], w), dot(uCl0[2], w));
  if (q.z > 250.) { vec2 u = q.xy / q.z; float f = smoothstep(-.02, .03, u.x) * smoothstep(1., .90, u.x) * smoothstep(-.03, .01, u.y) * smoothstep(1., .93, u.y); if (f > 0.) { vec3 K = texture(tCliff, clamp(u, vec2(.002), vec2(.998))).rgb; c = mix(c, K * K * 1.7, f); } }
  gl_FragColor = vec4(c, 1.); }`,OM=yt+`uniform sampler2D tFar, tShore; uniform vec4 uWin, uShoreBox; uniform vec2 uWindW; varying vec3 vW;
// one train of waves: which way it runs, its length, how steep. Adds its slope; what is too fine to be seen from here goes into r, the roughness
void train(vec2 p, vec2 dir, float len, float steep, float t, float fp, float jit, inout vec2 sl, inout float r) {
  float k = 6.2832 / len, a = steep, f = exp(-fp * fp * k * k * .5), ph = dot(p, dir) * k - sqrt(9.81 * k) * t + jit; sl += dir * (a * cos(ph) * f); r += a * a * .5 * (1. - f * f); }
void main() {
  vec3 v = vW - uCam; float D = length(v); v /= D; float az = degrees(atan(v.x, -v.z)), el = degrees(asin(v.y)); vec2 u = vec2((az - uWin.x) / (uWin.y - uWin.x), (uWin.w - el) / (uWin.w - uWin.z));
  vec3 R = textureLod(tFar, clamp(u, vec2(.002, .02), vec2(.998, .985)), 3. * smoothstep(-.35, -1., el)).rgb, film = R * R * 1.7;
  float t = uTime; vec2 p = vW.xz, w = uWindW, x = vec2(-w.y, w.x); float fp = max(length(dFdx(p)), length(dFdy(p)));
  // the wind does not blow evenly: wide slicks of nearly smooth water lie between the ruffled patches, and the trains are bent a little so no row of crests is ruler-straight
  vec4 big = textureLod(uNoise, p * vec2(.0019, .0011) + t * vec2(.0005, .0002), 0.); float calm = smoothstep(.36, .68, big.a), ruf = mix(1., .46, calm);
  vec4 bend = textureLod(uNoise, p * .0043 + .31, 0.), bend2 = textureLod(uNoise, p * .0127 + .73, 0.); vec2 q = p + (bend.gb - .5) * 26. + (bend2.bg - .5) * 7.; float j1 = bend.a * 9., j2 = bend2.a * 7.; // the crests wander: no row of them is ruler-straight
  vec2 sl = vec2(0.); float r = 0.;
  train(q, normalize(w + x * .10), 47., .014, t, fp, j1, sl, r);            // swell from the fjord's mouth
  train(q, normalize(w - x * .32), 21., .024 * ruf, t, fp, j2 - j1, sl, r);
  train(q, normalize(w + x * .46), 8.3, .046 * ruf, t, fp, j1 * 1.7, sl, r); // the wind's own waves
  train(q, normalize(w - x * .07), 4.9, .056 * ruf, t, fp, j2 * 2.3, sl, r);
  train(q, normalize(w + x * .78), 2.7, .062 * ruf, t, fp, j1 * 3.1 + j2, sl, r);
  train(q, normalize(w - x * .61), 1.6, .060 * ruf, t, fp, j2 * 4.3 - j1, sl, r);
  { float f = exp(-fp * fp * 9.); vec2 c = p * vec2(1.9, 1.3) + t * w * .9; vec4 n = texture(uNoise, c * .11), m = texture(uNoise, c * .29 + .4); sl += (vec2(n.g - .5, n.b - .5) * .10 + vec2(m.b - .5, m.g - .5) * .07) * ruf * f; r += .0042 * ruf * ruf * (1. - f * f) + .0011 * ruf * ruf; } // ripples
  vec3 n = normalize(vec3(-sl.x, 1., -sl.y)); float nv = max(dot(-v, n), 0.), rs = sqrt(r);
  // what the water mirrors: rough water seen flat shows sky from higher up, and a blurred one
  vec3 rf = reflect(v, n); rf.y = abs(rf.y) + .02 + rs * .9; rf = normalize(rf); vec3 sky = textureLod(uPano, panoUV(rf), min(rs * 16., 4.)).rgb;
  float F = .02 + .98 * pow(1. - max(dot(-v, normalize(n + vec3(0., rs * 1.4, 0.))), 0.), 5.) * mix(.78, .62, min(rs * 5., 1.));
  // the sun on the water: every slope that happens to stand right flashes, so the rougher the water the wider and dimmer its path
  vec3 hv = normalize(uSun - v); float hn = max(dot(hv, n), 1e-3), s2 = r * 2. + .0005, tn = (1. - hn * hn) / (hn * hn); vec3 glit = uSunC * (exp(-tn / s2) / (3.1416 * s2 * hn * hn * hn * hn) * F / (4. * max(nv, .08)) * .012 * uSunK);
  // seen from above the water's own colour shows: near-black green over the deep, paler and browner where the bottom is close
  float sd = texture(tShore, (p - uShoreBox.xy) * uShoreBox.zw).r, shal = exp(-sd / 26.) * smoothstep(0., 3., sd + 1.5);
  vec3 body = mix(vec3(.020, .046, .056), vec3(.070, .098, .082), shal) * (uSkyC.g * .9 + .25) * (1. + dot(sl, v.xz) * 2.2);  // slopes turned to the eye let more of it out
  vec3 c = mix(body, sky, F) + min(glit, vec3(2.5));
  // foam: where the small waves run up the shore, broken and coming and going
  { vec4 fn = texture(uNoise, p * .071 + t * vec2(.004, -.003)), fo = texture(uNoise, p * .23 - t * vec2(.006, .002)); float lap = sin(sd * .85 - t * 1.25 + fn.a * 9.) * .5 + .5, edge = 1.3 + 2.4 * lap * fn.g + (fo.b - .5) * 1.6;
    float foam = smoothstep(edge, edge - 1.1, sd) * smoothstep(.30, .62, fo.g + fn.b * .5 + lap * .25) + smoothstep(7., 2.5, sd) * smoothstep(.70, .86, fo.a + lap * .12) * .5;
    c = mix(c, (uSkyC * 1.05 + uSunC * .22) * (.74 + .3 * fo.r), clamp(foam, 0., 1.) * .9); }
  c = mix(c, film * (1. + dot(sl, vec2(1.)) * 1.6), smoothstep(-2.6, -.7, el)); gl_FragColor = vec4(c, 1.); }`,Os=160;function Tm(i,e){let t=e.cols,n=t.length,s=[];for(let f=0;f<i.n;f+=2){let m=i.s0+f*i.step,x=i.path(m);for(let b=1;b<n;b++){if(t[b]<12)continue;let M=i.yr[f]+i.rel[f*n+b-1]-e.sea-.25,T=i.yr[f]+i.rel[f*n+b]-e.sea-.25;if(T<0){let S=M>0?t[b-1]+(t[b]-t[b-1])*M/(M-T):t[b];s.push(x.x+S*Math.cos(x.th),x.z+S*Math.sin(x.th));break}}}if(s.length<4)return{tex:new wn(new Uint16Array([Ds.toHalfFloat(Os)]),1,1,ci,$t),box:new Ze(0,0,0,0)};let r=1e9,a=-1e9,o=1e9,l=-1e9;for(let f=0;f<s.length;f+=2)r=Math.min(r,s[f]),a=Math.max(a,s[f]),o=Math.min(o,s[f+1]),l=Math.max(l,s[f+1]);r-=Os+12,o-=Os+12;let c=3,h=Math.ceil((a+Os+12-r)/c),g=Math.ceil((l+Os+12-o)/c),d=new Float32Array(h*g).fill(Os*Os),u=Math.ceil(Os/c);for(let f=0;f+3<s.length;f+=2){let m=s[f],x=s[f+1],b=s[f+2]-m,M=s[f+3]-x,T=b*b+M*M;if(T>3600)continue;let S=Math.round((m+b/2-r)/c),v=Math.round((x+M/2-o)/c);for(let y=Math.max(v-u,0);y<=Math.min(v+u,g-1);y++)for(let C=Math.max(S-u,0);C<=Math.min(S+u,h-1);C++){let w=r+(C+.5)*c-m,P=o+(y+.5)*c-x,R=Math.min(Math.max((w*b+P*M)/(T||1),0),1),E=w-b*R,I=P-M*R,F=E*E+I*I;F<d[y*h+C]&&(d[y*h+C]=F)}}let p=new Uint16Array(h*g);for(let f=0;f<p.length;f++)p[f]=Ds.toHalfFloat(Math.sqrt(d[f]));let _=new wn(p,h,g,ci,$t);return _.minFilter=_.magFilter=Ct,_.needsUpdate=!0,{tex:_,box:new Ze(r,o,1/(h*c),1/(g*c))}}function Am(i,e,t,n,s,r){return new gt(e,new ht({vertexShader:FM,fragmentShader:UM,side:Jt,uniforms:{...i,tFar:{value:t},tCliff:{value:n},uCl0:{value:[0,4,8].map(o=>new Ze(...r.slice(o,o+4)))},uEye:{value:new X(...s.eye)},uWin:{value:new Ze(...s.win)}}}))}function Rm(i,e,t,n,[s,r],a,o){let l=[],h=[],g=[];for(let u=40;u<23e3;u*=1.12)l.push(u);l.forEach(u=>{for(let p=0;p<=180;p++){let _=p/180*Math.PI*2;h.push(s+u*Math.sin(_),n-u*u/2/74e5,r-u*Math.cos(_))}});for(let u=0;u<l.length-1;u++)for(let p=0;p<180;p++){let _=u*181+p,f=_+180+1;g.push(_,_+1,f,_+1,f+1,f)}let d=new St;return d.setAttribute("position",new mt(h,3)),d.setIndex(g),new gt(d,new ht({vertexShader:yt+"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:OM,side:Jt,uniforms:{...i,tFar:{value:e},uWin:{value:new Ze(...t.win)},tShore:{value:a.tex},uShoreBox:{value:a.box},uWindW:{value:o}}}))}var{LIMIT:So,START:kn,FINISH:Zn,JOINS:ds}=Se,fs=3,Si=1.75,ad=9.5,Lm=.075,su=1.6,Eo=i=>"best."+(fs>2?fs+".":"")+i,ks=i=>{let e=0;for(;e<ds.length&&i>=ds[e];)e++;return e},Cm={s:kn,d:.55,v:0,psi:0,phi:0,steer:0,time:So,tuck:0,push:0,ph:0,brake:0,fall:0,slip:0,vib:0,inv:0,falls:0,snow:0,wasSnow:0,deep:0,gust:0,gustSoon:0,grade:Lm,windV:0,wob:0,shake:0,snowT:0,runT:0,vmax:0};function Pm(i,e){let t={...Cm,mode:"load",t:0,roll:0,fdir:1,stand:1,count:0},n={l:0,r:0,u:0,d:0},s=4.9;function r(u){t.inv>0||t.fall>0||(t.fall=1e-4,t.fdir=u||1,t.falls++,t.shake=.35,e.thud(),e.spray(46,2.6))}function a(u,p,_){if(t.fall+=u/Si,t.v=Math.max(0,t.v-8.5*u),t.s+=t.v*u,t.d=Ut(t.d,Ke(t.d,p+.5,_-.5),Math.min(1,u*2.2)),t.phi*=1-u*3,t.psi*=1-u*3,Math.random()<t.v*u*5&&e.spray(2,1.2),t.fall<1)return;t.fall=0,t.inv=1.4,t.v=3.2,t.psi=t.phi=t.slip=0;let f=0,m=9;for(let x=p+.5;x<_-.4;x+=.15){let b=i.snowAt(t.s+3,x)+i.snowAt(t.s+8,x)+Math.abs(x-t.d)*.25;b<m&&(m=b,f=x)}t.d=Ut(t.d,f,.8)}let o=(u,p)=>Ke(Se.wind(p,it),0,1.2)*it(.25,.85,.5+.5*Math.sin(u*.95+1.2)*Math.sin(u*.37+.4));function l(u){let p=i.scenes[ks(t.s-s)],_=t.mode==="run";t.t+=u,_&&(t.time-=u,t.runT+=u),t.inv>0&&(t.inv-=u);let[f,m]=i.edges(t.s),x=Math.max(f-t.d,t.d-m),b=t.deep=Ke((x-.12)/.75,0,1);t.snow+=((x>0?1:i.snowAt(t.s,t.d))-t.snow)*Math.min(1,u*14);let M=t.snow;if(t.fall>0){a(u,f,m),_&&c();return}let T=_?n.r-n.l:0;t.steer+=Ke(T-t.steer,-u*5.5,u*5.5);let S=_&&n.u,v=_&&n.d,y=S&&!v&&t.v<ad;t.brake+=((v&&t.v>.4?1:0)-t.brake)*Math.min(1,u*7),t.push+=((y?1:0)-t.push)*Math.min(1,u*6),t.tuck+=((S&&!y&&!v?1:0)-t.tuck)*Math.min(1,u*4.5),t.push>.05?t.ph+=u*1.28:t.ph=.7;let C=Ut(.42,.185,Ke(t.v/14,0,1))*Math.min(1,19/Math.max(t.v,1))**.7*Ut(1,2.1,M)*(1-.25*t.tuck),w=t.wob>0?Math.sin(t.t*38)*.05*t.wob:0;t.wob=Math.max(0,t.wob-u*1.4),t.phi+=(t.steer*C+w-t.phi)*Math.min(1,u*Ut(5.2,3,M)),t.psi+=(t.phi-t.psi)*Math.min(1,u*Ut(7.5,1.05,M)*(.35+.65*Math.min(1,9/Math.max(3,t.v)))),t.psi-=p.kappa(t.s)*t.v*u*Ut(.12,.85,M);let P=t.slip;t.slip=t.phi-t.psi,Math.abs(P)>.2&&M<.35&&t.wasSnow>.6&&t.v>9&&(t.wob=Math.min(1.4,Math.abs(P)*4),t.shake=Math.max(t.shake,.12),t.v*=.95,Math.abs(P)>.37&&r(Math.sign(P))),t.wasSnow=Ut(t.wasSnow,M,Math.min(1,u*6)),t.gust=o(t.t,t.s),t.gustSoon=Math.max(o(t.t+su/2,t.s+t.v*su/2),o(t.t+su,t.s+t.v*su)),t.windV+=((_?t.gust*Ut(Se.windPush[0],Se.windPush[1],M)*it(.4,3.5,t.v):0)-t.windV)*Math.min(1,u*3),t.grade+=(p.fall(t.s)-t.grade)*Math.min(1,u*2.5);let R=Math.sqrt(Ke((t.grade-.012)/(Lm-.012),.12,1.25)),E=(Ut(21.5,13,M)+Ut(7.5,3,M)*t.tuck)*R*(1-.7*b),I=(E-t.v)*(t.v<E?.075+.05*t.tuck:.42);if(_||(I=t.mode==="end"?-t.v*.55:0),t.push>.3){let F=t.ph%1;F>.06&&F<.56&&(I+=Ut(5.6,3,M)*t.push)}if(I-=t.brake*Ut(6.8,3,M)*(t.v>.2?1:0)+b*(2.5*it(.3,2.5,t.v)+t.v*.75),t.v=Math.max(0,t.v+I*u),_&&t.v<.6&&!S&&!v&&(t.v+=.5*u),t.s+=t.v*Math.cos(t.psi)*u,t.d+=(t.v*Math.sin(t.psi)+t.windV)*u,t.roll+=t.v*u/.037,t.vib=Ke(t.v/18,0,1)*Ut(1,.35,M),_&&t.v>t.vmax&&(t.vmax=t.v),b>.62&&t.v>6.5&&r(Math.sign(t.d)),x>1.05&&(t.d+=(t.d>0?-1:1)*(x-1.05),t.psi*=.6,t.v>4&&(t.v*=1-u*3)),_&&(M>.5&&(t.snowT+=u),c()),M>.45&&t.v>4||b>.1||t.brake>.5&&t.v>2){let F=t.v*u*(M*3.2+b*8+t.brake*3+Math.abs(t.slip)*14);e.spray(Math.floor(F)+(Math.random()<F%1?1:0),0)}}function c(){t.s>=Zn?h(!0):t.time<=0&&h(!1)}function h(u){t.mode="end";let p=u?(t.s-Zn)/Math.max(1,t.v*Math.cos(t.psi)):0,_=Math.min(So,t.runT-p);e.end({ok:u,t:_,falls:t.falls,snow:t.runT?t.snowT/t.runT:0,avg:(Math.min(t.s,Zn)-kn)/Math.max(1,_)*3.6,top:t.vmax*3.6,left:Math.max(0,Zn-t.s)})}let g={aim:.4,next:0};function d(){if(n.u=1,t.t>g.next){g.next=t.t+.25;let[p,_]=i.edges(t.s+t.v*.8),f=1e9;for(let m=p+.35;m<_-.35;m+=.12){let x=Math.abs(m-t.d)*.35+Math.max(0,.7-(m-p))*2+Math.max(0,.7-(_-m))*2;for(let b of[.35,.7,1.1,1.6])x+=i.snowAt(t.s+t.v*b,m);x<f&&(f=x,g.aim=m)}}let u=g.aim-t.d-Math.sin(t.psi)*t.v*.4;n.r=u>.1?1:0,n.l=u<-.1?1:0}return{G:t,K:n,step:l,demo:d,restart(){Object.assign(t,Cm,{count:3.2,mode:"count"}),g.next=0},release(){n.l=n.r=n.u=n.d=0},setBack(u){s=u}}}var od=Se.HOUSES,kM=new X,BM=new X;function Im(i,e,t,n=1){let s=Array.from({length:t},()=>new Float64Array(t+1));i.forEach((r,a)=>{let o=r/n,l=[1];for(let c=1;c<t;c++)l.push(l[c-1]*o);for(let c=0;c<t;c++){for(let h=0;h<t;h++)s[c][h]+=l[c]*l[h];s[c][t]+=l[c]*e[a]}});for(let r=0;r<t;r++){let a=r;for(let o=r+1;o<t;o++)Math.abs(s[o][r])>Math.abs(s[a][r])&&(a=o);[s[r],s[a]]=[s[a],s[r]];for(let o=0;o<t;o++)if(o!==r&&s[r][r]){let l=s[o][r]/s[r][r];for(let c=r;c<=t;c++)s[o][c]-=l*s[r][c]}}return s.map((r,a)=>(r[a]?r[t]/r[a]:0)/n**a)}async function Dm(){let i=await hs(Se.dir+"world.json"),e=await Vi(Se.dir+"world.bin"),t=([w,P])=>new Float32Array(e,w,P),n=([w,P])=>new Int16Array(e,w,P),s=([w,P])=>new Int8Array(e,w,P),r=t(i.edge),a=new Uint8Array(e,i.snowData[0],i.snowData[1]),o=i.L,l=w=>(w=Math.abs(w),w>o&&(w=2*o-w),Math.min(Math.max(w,0),o-.3)),c=(w,P)=>{let R=Math.min(Math.max(Math.floor(P),0),w.length-2),E=Math.min(Math.max(P-R,0),1);return w[R]+(w[R+1]-w[R])*E},h=w=>{let P=l(w)/i.edgeStep,R=Math.min(Math.floor(P),r.length/2-2),E=P-R;return[r[R*2]*(1-E)+r[R*2+2]*E,r[R*2+1]*(1-E)+r[R*2+3]*E]},[g,d,u]=i.snow,p=(w,P)=>{let R=Math.min(Math.max(l(w)/u,0),d-1.01),E=Math.min(Math.max((P/i.half*.5+.5)*g-.5,0),g-1.01),I=R|0,F=E|0,k=E-F,D=R-I,H=(U,J)=>a[U*g+J];return((H(I,F)*(1-k)+H(I,F+1)*k)*(1-D)+(H(I+1,F)*(1-k)+H(I+1,F+1)*k)*D)/255},_=Se.tongues,f=(w,P)=>{let R=-1,E=0;for(let[I,F,k,D]of _){let H=(w-I)/(F*1.3);if(Math.abs(H)>=1)continue;let U=h(w)[k<0?0:1],J=D*(1-H*H)**1.7*(1-.35*H),q=J-(P-U)*-k;q>R&&(R=q,E=J)}return[Math.min(R,3),E]},m=(w,P)=>Math.min(1,Math.max(0,f(w,P)[0]/.45)),[x,b]=i.grip||[.14,.42],M=(w,P)=>{let R=(p(w,P)-x)/b;return R=Math.min(Math.max(R,0),1),Math.max(R*R*(3-2*R),m(w,P))},T=Se.WARP,S=new URLSearchParams(location.search).get("egim"),v=i.scenes.map((w,P)=>{let R={k:P,meta:w,m:w.m,s0:w.s0,step:w.step,n:w.n,px:t(w.px),pz:t(w.pz),th:t(w.th),yr:t(w.yr),rel:w.rel16?Float32Array.from(n(w.rel16),D=>D/50):t(w.rel),hf:n(w.hf),nxf:s(w.nxf),nzf:s(w.nzf),lap:s(w.lap),sv:w.sv?new Uint8Array(e,w.sv[0],w.sv[1]):null,svf:w.svf?new Uint8Array(e,w.svf[0],w.svf[1]):null,cam:w.cam,warp:T[P]},E=Se.LIFT?.[P],I=D=>Math.min(Math.max(Math.round((D-w.s0)/w.step),0),w.n-1);if(R.liftU={on:0,zf:0,sc:1,zr:[0,1],a:[0,0,0,0],b:[0,0,0,0],x:[0,0,0,0],w:[0,1,0,0],h:0},E&&S!=="0"){let D=I(E.from??Se.START),H=I(E.to??Se.FINISH),U=Math.max(D-Math.round((E.back??200)/w.step),0),J=Math.min(H+Math.round((E.on??160)/w.step),w.n-1),q=V=>{if(S!==null)return+S;let he=E.net;if(!Array.isArray(he))return he;let W=0;for(;W<he.length-2&&V>he[W+1][0];)W++;let z=Math.min(Math.max((V-he[W][0])/(he[W+1][0]-he[W][0]),0),1);return he[W][1]+(he[W+1][1]-he[W][1])*z},Q=V=>{let he=0,W=0;for(let z=Math.max(V-22,0);z<=Math.min(V+22,w.n-1);z++,W++)he+=R.yr[z]+w.m*R.pz[z];return he/W},Z=[],Y=[],se=[],B=Q(H),j=0,ee=new Float64Array(w.n);for(let V=H+1;V<=J;V++)ee[V]=j-=q(w.s0+V*w.step)*w.step;j=0;for(let V=H-1;V>=U;V--)ee[V]=j+=q(w.s0+V*w.step)*w.step;for(let V=U;V<=J;V+=2)Z.push(R.pz[V]),Y.push(R.px[V]),se.push(ee[V]+B-Q(V));let oe=R.pz[H],ge=R.pz[D]-oe||1,Me=Im(Z.map(V=>(V-oe)/ge),se,7);R.liftU={on:1,zf:oe,sc:ge,zr:[Math.min(R.pz[U],R.pz[J]),Math.max(R.pz[U],R.pz[J])],a:Me.slice(0,4),b:[...Me.slice(4),0],x:Im(Z,Y,4,Math.max(...Z.map(Math.abs),1)),w:[E.r0??260,E.r1??2400,i.sea??0,E.sea?.[0]??0],h:i.sea!==void 0&&E.sea?E.sea[1]:0}}let F=D=>D>30?D:Math.log(1+Math.exp(D)),k=(D,H,U)=>(U=Math.min(Math.max((U-D)/(H-D),0),1),U*U*(3-2*U));return R.lift=(D,H,U)=>{let{on:J,zf:q,sc:Q,zr:Z,a:Y,b:se,x:B,w:j,h:ee}=R.liftU;if(!J)return 0;let oe=Z[1]-55*F((Z[1]-U)/55);oe=Z[0]+55*F((oe-Z[0])/55);let ge=(oe-q)/Q,Me=Y[0]+ge*(Y[1]+ge*(Y[2]+ge*(Y[3]+ge*(se[0]+ge*(se[1]+ge*se[2]))))),V=1-k(j[0],j[1],Math.abs(D-(((B[3]*U+B[2])*U+B[1])*U+B[0])));return ee>0&&(V*=Math.min(Math.max((H-j[2]-j[3])/(ee-j[3]),0),1)),Me*V},R.warpZ=D=>{if(!R.warp)return D;let{u0:H,c:U,w:J}=R.warp,q=(-D-H)/J,Q=q>30?q:Math.log(1+Math.exp(q));return D+(1-1/U)*Q*J},R.path=D=>{let H=(D-R.s0)/R.step;return{x:c(R.px,H),z:c(R.pz,H),th:c(R.th,H),y:c(R.yr,H)}},R.sunAt=D=>R.sv?R.sv[Math.min(Math.max(Math.round((D-R.s0)/R.step),0),R.n-1)*i.cols.length+30]/255:1,R.kappa=D=>{let H=(D-R.s0)/R.step;return(c(R.th,H+3)-c(R.th,H-3))/(6*R.step)},R.relAt=(D,H)=>{let U=i.cols,J=Math.min(Math.max((D-R.s0)/R.step,0),R.n-1.01),q=J|0,Q=J-q,Z=0;for(;Z<U.length-2&&U[Z+1]<H;)Z++;let Y=Math.min(Math.max((H-U[Z])/(U[Z+1]-U[Z]),0),1),se=U.length,B=(j,ee)=>R.rel[j*se+ee];return(B(q,Z)*(1-Y)+B(q,Z+1)*Y)*(1-Q)+(B(q+1,Z)*(1-Y)+B(q+1,Z+1)*Y)*Q},R.bank=(D,H)=>{if(Se.id==="h3")return 0;let[U,J]=h(D),q=Math.max(U-H,H-J,0),Q=(Z,Y,se)=>(se=Math.min(Math.max((se-Z)/(Y-Z),0),1),se*se*(3-2*se));return Q(0,.8,q)*.13+Q(.7,3.2,q)*.12*(1-Q(5,14,q))+Q(.1,1.5,q)*.05*Math.sin(D*.9+H)*Math.sin(D*.37-H*1.3)},R.at=(D,H=0,U=0,J=new X)=>{let q=R.path(D),Q=q.x+H*Math.cos(q.th),Z=q.z+H*Math.sin(q.th),Y=q.y+R.relAt(D,H)+R.bank(D,H);return J.set(Q,Y+U+R.m*Z+R.lift(Q,Y,Z),R.warpZ(Z))},R.fall=D=>(R.at(D-2,0,0,kM).y-R.at(D+2,0,0,BM).y)/4,y(R,od[P]),R});function y(w,P){let R=i.cols,E=(k,D)=>{let H=w.path(k),U=H.y+w.relAt(k,D),J=H.z+D*Math.sin(H.th);return U+w.m*J+w.lift(H.x+D*Math.cos(H.th),U,J)},I=P.map(([k,D,H])=>[k,D,E(k,D)+H]),F=[];for(let k=0;k<w.n;k++)R.forEach((D,H)=>{let U=w.s0+k*w.step,J=0,q=0;for(let[Q,Z,Y]of I){let se=1-it(6.5,16,Math.hypot(U-Q,D-Z));se>0&&(J+=se,q+=se*(Y-E(U,D)))}J&&F.push([k*R.length+H,q/Math.max(1,J)])});for(let[k,D]of F)w.rel[k]+=D}let C=Se.lit?await hs(Se.dir+"esya.json"):null;return i.ot&&(i.grass={ot:i.ot,otData:new Uint8Array(e,i.ot.data[0],i.ot.data[1])}),{meta:i,scenes:v,edges:h,edge:r,tongueField:f,snowAt:M,half:i.half,extra:C}}function ld(i){let[e,t]=i.meta.fr,n=new Float32Array(e*t*3),s=new Float32Array(e*t*3),r=new Float32Array(e*t),a=i.svf?new Float32Array(e*t):null,[o,l,c,h=0,g=0]=i.meta.far||[90,6800,64],d=new Uint32Array((e-1)*(t-1)*6);for(let _=0;_<e;_++){let f=Math.exp(Math.log(o)+(Math.log(l)-Math.log(o))*_/(e-1));for(let m=0;m<t;m++){let x=(-c+2*c*m/(t-1))*Math.PI/180,b=_*t+m;n[b*3]=h+f*Math.sin(x),n[b*3+1]=i.hf[b]/20,n[b*3+2]=g-f*Math.cos(x);let M=i.nxf[b]/127,T=i.nzf[b]/127;s[b*3]=M,s[b*3+2]=T,s[b*3+1]=Math.sqrt(Math.max(.02,1-M*M-T*T)),r[b]=i.lap[b]/60,a&&(a[b]=i.svf[b]/255)}}let u=0;for(let _=0;_<e-1;_++)for(let f=0;f<t-1;f++){let m=_*t+f;d[u++]=m,d[u++]=m+1,d[u++]=m+t,d[u++]=m+1,d[u++]=m+t+1,d[u++]=m+t}let p=new St;return p.setAttribute("position",new At(n,3)),p.setAttribute("normal",new At(s,3)),p.setAttribute("aLap",new At(r,1)),a&&p.setAttribute("aSv",new At(a,1)),p.setIndex(new At(d,1)),p}var To=`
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
`,zM=To+`
void main() { vec2 u = vUv; float n1 = fb(u, 24, 4, 11), n2 = vn(u, 900, 5), n3 = vn(u, 420, 6);
  float h = .16 + .12 * n3 + .06 * n2, al = .115 + .05 * n3 + .05 * n2; vec3 id; vec2 w = u + (vec2(vn(u, 300, 1), vn(u, 300, 2)) - .5) * .0016;
  for (int L = 0; L < 3; L++) { int per = L == 0 ? 430 : L == 1 ? 215 : 128; float den = L == 0 ? .85 : L == 1 ? .80 : .66; float m = chip(w, per, 100 + L * 9, den, L == 2 ? vec2(.36, .62) : vec2(.34, .60), id); float k = smoothstep(1.04, .86, m); if (k <= 0.) continue;
    float tone = .20 + .15 * id.z + .035 * (n1 - .5); if (id.x > .90) tone = .46 + .18 * id.y; if (id.y < .12) tone = .11; tone *= .90 + .20 * n2; float top = (L == 0 ? .40 : L == 1 ? .58 : .78) + .16 * (id.y - .5) - .10 * pow(min(m, 1.), 4.) + .05 * (n2 - .5);
    h = mix(h, top, k); al = mix(al, tone, k); al *= 1. - .45 * smoothstep(.10, .0, abs(m - 1.03)) * step(1., float(L) + .5); }
  oC = vec4(h, al, 0., 1.); }`,HM=To+`
float ridge(vec2 u, int px, int py, int seed) { float a = 0., t = 0., w = .55; for (int i = 0; i < 4; i++) { vec2 q = u; int per = px; vec2 p = q * vec2(float(px), float(py)), I = floor(p), f = p - I; f = f * f * (3. - 2. * f); ivec2 c = ivec2(I);
    #define H(o) h3(ivec2((c.x + o.x) - px * ((c.x + o.x) / px), (c.y + o.y) - py * ((c.y + o.y) / py)), 4096, seed + i).x
    float v = mix(mix(H(ivec2(0)), H(ivec2(1, 0)), f.x), mix(H(ivec2(0, 1)), H(ivec2(1)), f.x), f.y); v = 1. - abs(2. * v - 1.); a += w * v * v; t += w; w *= .5; px *= 2; py *= 2; } return a / t; }
void main() { vec2 u = vUv; vec2 wv = (vec2(fb(u, 5, 3, 3), fb(u, 5, 3, 4)) - .5); float big = fb(u, 4, 4, 21); vec2 q = fract(u + wv * .045);
  float sas = ridge(q, 5, 14, 40), rip = ridge(fract(q + .37), 12, 46, 60); float soft = fb(u + wv * .02, 22, 4, 30), rough = fb(u, 150, 4, 33), patchy = smoothstep(.42, .62, fb(u, 6, 3, 50));
  float h = .30 * big + .30 * sas * (.35 + .65 * (1. - patchy)) + .10 * rip * (1. - .5 * patchy) + .16 * soft + .075 * rough * (.35 + patchy) ; vec3 id; float c = chip(u, 46, 300, .10 + .10 * patchy, vec2(.10, .34), id); h += .10 * sqrt(max(0., 1. - min(c, 1.) * min(c, 1.))) * (.5 + .5 * id.z);
  oC = vec4(h, 1., 0., 1.); }`,VM=To+`
void main() { vec2 u = vUv; float h = 0.; vec2 w = u + (vec2(fb(u, 40, 3, 1), fb(u, 40, 3, 2)) - .5) * .020; vec3 id; float gate = smoothstep(.40, .60, fb(u, 5, 3, 9));
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 13 : L == 1 ? 29 : L == 2 ? 62 : 130; float sz = L == 0 ? 1. : L == 1 ? .52 : L == 2 ? .27 : .13; float den = (L == 0 ? .30 : L == 1 ? .42 : L == 2 ? .52 : .60) * (.25 + .75 * gate);
    float m = chip(w + float(L) * .137, per, 400 + L * 17, den, vec2(.16, .52), id); float b = sqrt(max(0., 1. - min(m, 1.) * min(m, 1.))); float n = fb(u, per * 5, 3, 500 + L); b *= .72 + .5 * n; h = max(h, h * .45 + sz * b * (.45 + .55 * id.z)); }
  h += .05 * fb(u, 160, 3, 77); oC = vec4(h, 1., 0., 1.); }`,GM=To+`
void main() { vec2 u = vUv; vec3 id; float c = chip(u, 96, 5, .9, vec2(.35, .62), id); float c2 = chip(u, 190, 8, .9, vec2(.35, .62), id); float h = .42 * fb(u, 34, 4, 3) + .30 * (1. - min(c, 1.)) + .22 * (1. - min(c2, 1.)) + .06 * vn(u, 256, 2); oC = vec4(h, 1., 0., 1.); }`,WM=To+`
void main() { vec2 u = vUv, w = u + (vec2(fb(u, 60, 4, 1), fb(u, 60, 4, 2)) - .5) * .030; float h = 0., fine = fb(u, 170, 3, 40), fib = vn(u, 420, 41); vec3 id;
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 9 : L == 1 ? 17 : L == 2 ? 33 : 61; float m = chip(w + float(L) * .211, per, 600 + L * 13, L == 0 ? .55 : .62, vec2(.30, .72), id); float b = max(0., 1. - m * m) * (.35 + .65 * id.z) * (L == 0 ? 1. : L == 1 ? .92 : L == 2 ? .80 : .66); h = max(h, b); }
  h = clamp(h * (.72 + .56 * fine) + (fib - .5) * .16 * smoothstep(.02, .2, h), 0., 1.); oC = vec4(h, clamp(.10 + .55 * fine * fine + .55 * fib * fib, 0., 1.), 0., 1.); }`,qM=`
precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tH; uniform float uStr, uMode; uniform vec2 uCav;
void main() { ivec2 s = textureSize(tH, 0), p = ivec2(gl_FragCoord.xy); 
  #define T(x, y) texelFetch(tH, (p + ivec2(x, y) + s) % s, 0).r
  float l = T(-1, 0), r = T(1, 0), d = T(0, -1), u = T(0, 1), a = T(-1, -1), b = T(1, -1), c = T(-1, 1), e = T(1, 1); vec2 g = vec2((r - l) * 2. + (b + e - a - c), (u - d) * 2. + (c + e - a - b)) / 8. * uStr; vec3 n = normalize(vec3(-g, 1.));
  vec2 ha = texelFetch(tH, p, 0).rg; float cav = 0.; for (int i = 0; i < 4; i++) { float L = uCav.x + float(i) * uCav.y; cav += textureLod(tH, vUv, L).r - ha.x; } cav *= .25; oC = vec4(n.xy * .5 + .5, ha.x, uMode > .5 ? ha.y : clamp(1. - max(cav, 0.) * 4.5 + min(cav, 0.) * -.6 - .12, 0., 1.)); }`,Nm="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }";function cd(i){let e=new gt(new St().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3))),t=new Un,n=new bi;e.frustumCulled=!1,t.add(e);let s=(c,h)=>{e.material=c,i.setRenderTarget(h),i.render(t,n)},r=new ht({glslVersion:ui,vertexShader:Nm,fragmentShader:qM,uniforms:{tH:{value:null},uStr:{value:1},uMode:{value:0},uCav:{value:new Te(3,1)}},depthTest:!1,depthWrite:!1}),a=(c,h,g,d,u,p)=>{let _={wrapS:Vn,wrapT:Vn,depthBuffer:!1},f=new Bt(h,h,{..._,type:$t,minFilter:Sn,generateMipmaps:!0}),m=new Bt(h,h,{..._,minFilter:Sn,generateMipmaps:!0,anisotropy:p}),x=new ht({glslVersion:ui,vertexShader:Nm,fragmentShader:c,depthTest:!1,depthWrite:!1});return s(x,f),r.uniforms.tH.value=f.texture,r.uniforms.uStr.value=g,r.uniforms.uMode.value=d,r.uniforms.uCav.value.set(...u),s(r,m),x.dispose(),f.dispose(),m.texture},o=c=>Math.min(c,yn.aniso,i.capabilities.getMaxAnisotropy()),l={asphalt:a(zM,yn.stone,.0035*yn.stone/1.6,1,[2,1],o(8)),crust:a(HM,yn.crust,.085*yn.crust/6,0,[4,1.2],o(6)),clods:a(VM,1024,.11*1024/3,0,[3,1],o(4)),grain:a(GM,512,.0045*512/.4,0,[2,1],o(4)),scrub:a(WM,1024,.25*1024/12,1,[2,1],o(4))};return i.setRenderTarget(null),r.dispose(),e.geometry.dispose(),l}var zt=512,ud=null;function Fm(){let i=ud=new Uint8Array(zt*zt*4),e=1234567,t=()=>(e=e*48271%2147483647)/2147483647;[[4,5],[8,5],[16,5]].forEach(([s,r],a)=>{let o=new Float32Array(zt*zt),l=1,c=9,h=-9;for(let g=0,d=s;g<r;g++,d*=2,l*=.55){let u=Float32Array.from({length:d*d},t);for(let p=0;p<zt;p++){let _=p/zt*d,f=_|0,m=_-f,x=m*m*(3-2*m),b=(f+1)%d;for(let M=0;M<zt;M++){let T=M/zt*d,S=T|0,v=T-S,y=v*v*(3-2*v),C=(S+1)%d;o[p*zt+M]+=l*((u[f*d+S]*(1-y)+u[f*d+C]*y)*(1-x)+(u[b*d+S]*(1-y)+u[b*d+C]*y)*x)}}}for(let g of o)g<c&&(c=g),g>h&&(h=g);for(let g=0;g<zt*zt;g++)i[g*4+a]=(o[g]-c)/(h-c)*255});for(let s=0;s<zt;s++)for(let r=0;r<zt;r++){let a=(o,l)=>i[((s*o+l)%zt*zt+(r*o+l)%zt)*4];i[(s*zt+r)*4+3]=a(1,0)*.55+a(2,87)*.27+a(4,210)*.18}let n=new wn(i,zt,zt);return n.wrapS=n.wrapT=Vn,n.minFilter=Sn,n.magFilter=Ct,n.generateMipmaps=!0,n.needsUpdate=!0,n}function hd(i,e,t){i=i*zt-.5,e=e*zt-.5;let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=(l,c)=>ud[((c%zt+zt)%zt*zt+(l%zt+zt)%zt)*4+t];return((o(n,s)*(1-r)+o(n+1,s)*r)*(1-a)+(o(n,s+1)*(1-r)+o(n+1,s+1)*r)*a)/255}var Um=(i,e)=>hd(i,e,3),dd=(i,e)=>ud.subarray((e*zt+i)*4,(e*zt+i)*4+4);var Om=`
// x: dense patches (scrub belt, straw), y: scattered growth. 0..1
vec2 growth(int k, vec2 sd) {
  float d = sd.y, a = abs(d), m = fbm(sd * vec2(.0085, .026) + .6), n = N2(sd * vec2(.021, .034) + .13).g, belt = 0., loose = 0.;
  if (k == 0) { belt = d > 0. ? smoothstep(8., 12., d) * smoothstep(50., 26., d) * smoothstep(.50, .62, m) : smoothstep(11., 17., a) * smoothstep(80., 34., a) * smoothstep(.555, .64, m); loose = smoothstep(13., 34., a) * smoothstep(.40, .72, n * .7 + m * .3) * .62; }
  else if (k == 1) { belt = smoothstep(8.5, 11.5, d) * smoothstep(48., 28., d) * smoothstep(.43, .53, m); loose = smoothstep(9., 26., a) * smoothstep(.36, .70, n * .7 + m * .3) * (d > 0. ? .74 : .60); }
  else loose = smoothstep(9., 24., a) * smoothstep(.38, .74, n * .65 + m * .35) * .66;
  return vec2(belt, loose);
}
`;function km(i,e,t){let n=Math.abs(t),s=Um(e*.0085+.6,t*.026+.6),r=hd(e*.021+.13,t*.034+.13,1),a=0,o=0,l=(c,h,g)=>c<h?it(c,h,g):1-it(h,c,g);return i===0?(a=t>0?l(8,12,t)*l(50,26,t)*l(.5,.62,s):l(11,17,n)*l(80,34,n)*l(.555,.64,s),o=l(13,34,n)*l(.4,.72,r*.7+s*.3)*.62):i===1?(a=l(8.5,11.5,t)*l(48,28,t)*l(.43,.53,s),o=l(9,26,n)*l(.36,.7,r*.7+s*.3)*(t>0?.74:.6)):o=l(9,24,n)*l(.38,.74,r*.65+s*.35)*.66,[a,o]}var Ao=4.4,Ro=1.5,fd=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),ru=(i,e)=>(i%e+e)%e;function XM(i,e){let[t,n,s]=dd(ru(i*37+11,512),ru(e*59+23,512)),r=[(31*t+17*n+7*s)%97/97,(13*t+29*n+53*s)%89/89,(7*t+3*n+41*s)%83/83,(19*t+47*n+5*s)%79/79];return{u:r,a:Ao-.3-.55*r[1],b:.3+(Ro-.6)*r[2],r:.05+.14*r[3]*r[3]}}var YM=(i,e,t,n,s)=>(.035+.4*fd(.56,.74,dd(ru(Math.floor(i*.11),512),ru(Math.floor(e*.11),512))[1]/255)+.3*fd(520,300,t)*(n<0?1:.4))*fd(1.1,2.4,s)*(Math.abs(n)<75?1:0),Bm=`
  if (o > .2 && D < 170.) {
    const vec2 RC = vec2(${Ao.toFixed(1)}, ${Ro.toFixed(1)}); vec2 sg = normalize(uSun.xz), tg = vec2(-sg.y, sg.x), P = vec2(dot(vW.xz, sg), dot(vW.xz, tg)), ci = floor(P / RC);
    vec3 b = floor(texelFetch(uNoise, ivec2(mod(ci * vec2(37., 59.) + vec2(11., 23.), 512.)), 0).rgb * 255. + .5);
    vec4 u = fract(vec4(dot(b, vec3(31., 17., 7.)) / 97., dot(b, vec3(13., 29., 53.)) / 89., dot(b, vec3(7., 3., 41.)) / 83., dot(b, vec3(19., 47., 5.)) / 79.));
    vec2 c0 = vec2(RC.x - .30 - .55 * u.y, .30 + (RC.y - .60) * u.z), q = P - ci * RC - c0, wo = sg * q.x + tg * q.y, sw = sg * (ci.x * RC.x + c0.x) + tg * (ci.y * RC.y + c0.y);
    float ds = d - dot(wo, lat.xz), s_ = s - dot(wo, fwd.xz), os = max(vR.z - ds, ds - vR.w);   // the stone's own place along and across the road
    float p = (.035 + .40 * smoothstep(.56, .74, texelFetch(uNoise, ivec2(mod(floor(sw * .11), 512.)), 0).g) + .30 * smoothstep(520., 300., s_) * (ds < 0. ? 1. : .4)) * smoothstep(1.1, 2.4, os) * step(abs(ds), 75.);
    if (u.x < p) { float r = .05 + .14 * u.w * u.w, t = -q.x / (r * 10.5), wd = r * mix(1.05, .3, sat(t));
      gSun *= 1. - .92 * smoothstep(wd, wd * .4, abs(q.y)) * step(q.x, r * .5) * smoothstep(1., .7, t) * mix(1., .6, sat(t)) * smoothstep(170., 90., D); } }
`;function zm(i,e,t){let n=Math.hypot(t.x,t.z),s=[t.x/n,t.z/n],r=[-s[1],s[0]],a=e.s0+(e.n-4)*e.step,o=[],l=[1e9,1e9],c=[-1e9,-1e9];for(let g=0;g<e.n;g++){let d=[e.px[g]*s[0]+e.pz[g]*s[1],e.px[g]*r[0]+e.pz[g]*r[1]];for(let u of[0,1])l[u]=Math.min(l[u],d[u]-80),c[u]=Math.max(c[u],d[u]+80)}let h={x:0,y:0,z:0,set(g,d,u){return this.x=g,this.y=d,this.z=u,this}};for(let g=Math.floor(l[1]/Ro);g<=c[1]/Ro;g++)for(let d=Math.floor(l[0]/Ao);d<=c[0]/Ao;d++){let u=XM(d,g);if(u.u[0]>=.735)continue;let p=d*Ao+u.a,_=g*Ro+u.b,f=s[0]*p+r[0]*_,m=s[1]*p+r[1]*_,x=0,b=1e18;for(let P=0;P<e.n;P+=8){let R=(f-e.px[P])**2+(m-e.pz[P])**2;R<b&&([b,x]=[R,P])}if(b>8100)continue;for(let P=Math.max(0,x-8),R=Math.min(e.n-1,x+8);P<=R;P++){let E=(f-e.px[P])**2+(m-e.pz[P])**2;E<b&&([b,x]=[E,P])}let M=e.s0+x*e.step,T=e.path(M);for(let P=0;P<3;P++)M+=(f-T.x)*Math.sin(T.th)-(m-T.z)*Math.cos(T.th),T=e.path(M);let S=(f-T.x)*Math.cos(T.th)+(m-T.z)*Math.sin(T.th);if(M<e.s0+6||M>a)continue;let[v,y]=i.edges(M);if(u.u[0]>=YM(f,m,M,S,Math.max(v-S,S-y)))continue;let C=e.at(M,S,0,h).y,w=u.u;o.push([f,C,m,u.r,w[1]*6.283,1+.5*w[2],.6+.3*w[1],.85+.45*w[0]*1.36,M])}return o}var vr=16.5,pd=.3,la=64,au=8,md=`
uniform sampler2D tDrift; uniform float uL; varying vec4 vR; // s, d, left edge, right edge
float mapS(float s) { s = abs(s); return s > uL ? 2. * uL - s : s; }
vec2 tongue(vec2 sd) { return textureLod(tDrift, vec2((sd.y + ${au}.) / ${au*2}., (sd.x / ${pd} + .5) / float(textureSize(tDrift, 0).y)), 0.).rg; } // metres inside the drift, drift length there
// where the plough left its clods: a broken band beside the asphalt
float clodBand(float s, float o, float side) {
#ifdef H3
  return 0.;
#endif
  float g = N2(vec2(s * .0061, side * .21 + .4)).r * .6 + N2(vec2(s * .023, side * .37 + .1)).g * .4; return smoothstep(.12, .45, o) * smoothstep(3.0, 1.0, o) * smoothstep(.40, .62, g) + smoothstep(1.5, 4., o) * smoothstep(.62, .74, g) * .35; }
`,ZM=yt+md+`
attribute vec3 aG; // metres ahead of the grid origin, d, column in the terrain table
uniform float uS0; uniform vec3 uPT; uniform sampler2D tPath, tRel, tEdge, tCr, tCl;
varying vec3 vW, vN; varying vec2 vT; varying float vReal, vLf;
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
  float edge = 1. - smoothstep(${(vr-3).toFixed(1)}, ${vr.toFixed(1)}, abs(d)), off = smoothstep(.05, .7, o);
  h += far * edge * off * ((textureLod(tCr, w / 6., 3.5 + lod).b - .45) * .085 + (textureLod(tCr, w.yx / 17.3 + .31, 3.5 + lod).b - .45) * .16 * smoothstep(.8, 3., o));
#ifdef IZ
  h += far * edge * textureLod(tCl, vec2(s, d) / 3., 2.5 + lod).b * .035 * clodBand(s, o, d < 0. ? 0. : 1.);
#else
  h += far * edge * textureLod(tCl, vec2(s, d) / 3., 2.5 + lod).b * .11 * clodBand(s, o, d < 0. ? 0. : 1.);
#endif
  vec3 P = vec3(p.x + d * cs, p.w + h, p.y + d * sn); vLf = liftAt(P); P = warpP(P); vW = P; vReal = length(P - uCam); gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
#ifdef IZ
  vSv = texture(tSun, vec2((aG.z + .5) / 62., ((s - uPT.x) / uPT.y + .5) / uPT.z)).r;
#endif
}`,KM=yt+`
attribute vec4 aR; attribute vec2 aT; varying vec4 vR; varying vec3 vW, vN; varying vec2 vT; varying float vReal, vLf;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main() { vR = aR; vT = aT; vN = normal;
#ifdef IZ
  vSv = aSv;
#endif
 vLf = liftAt(position); vec3 p = warpP(position); vW = p; vReal = length(p - uCam); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,Hm=`uniform sampler2D tShadow; uniform mat4 uShM; uniform vec4 uSh; // range of the shadow picture in metres, its width in metres, how dark, -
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
`,JM=yt+md+Om+`
uniform sampler2DArray tRoad; uniform sampler2D tAs, tCr, tCl, tGr, tSc; uniform float uHalf, uBias; uniform int uScene; uniform vec3 uAsp, uPaint;
varying vec3 vW, vN; varying vec2 vT; varying float vReal;
#ifdef IZ
varying float vSv;
${Hm}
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
  ${Bm}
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
#ifdef IZ
  // what the wind has carved: ridges a foot wide and some metres long that lie along it, on longer swells. In this low sun every one of them has a lit and a blue side
  float bare = 0.; if (o > .15) {
    vec2 a = w * vec2(.42, .062), b = w * vec2(.115, .021) + .37; const float e = .10, f = .5; float ha = N2(a).g, hb = N2(b).g;
    vec2 g1 = vec2(N2(a + vec2(e * .42, 0.)).g - ha, N2(a + vec2(0., e * 6. * .062)).g - ha) * vec2(1. / e, 1. / (6. * e)) * .066, g2 = vec2(N2(b + vec2(f * .115, 0.)).g - hb, N2(b + vec2(0., f * 5. * .021)).g - hb) * vec2(1. / f, 1. / (5. * f)) * .23, gg = (g1 + g2) * smoothstep(.15, 1.6, o);
    sl += vec2(gg.x * .98723 - gg.y * .15932, gg.x * .15932 + gg.y * .98723);
    // here and there it has swept the ground clean: gravel and withered grass in strips along the road
    vec2 z = vec2(s * .0062, d * .052 + side * .5); float strip = N2(z).g * .45 + N2(z * vec2(2.3, 4.6) + .3).b * .33 + N2(z * vec2(7., 13.) + .6).b * .22; bare = smoothstep(.505, .60, strip + (ha - .5) * .12) * smoothstep(1.2, 3.2, o) * smoothstep(60., 24., o); }
#endif
  vec3 Ns = normalize(N0 + lat * sl.x + fwd * sl.y);
  vec3 snow = sBase * domeLight(Ns, sat(ao * 1.12)), c = mix(snow, snow * 1.10 + .02, cm * smoothstep(.25, .8, clb));
#ifdef IZ
  if (bare > .01) { vec4 v1 = textureGrad(tSc, sd / 9., gx / 9. * bias, gy / 9. * bias); float k = smoothstep(.40, .74, bare * .78 + (v1.b - .5) * .62 + (cr.b - .5) * .45 + (N2(sd * vec2(.35, 1.9)).b - .5) * .5) * bare; vec3 earth = mix(vec3(.050, .052, .056), vec3(.115, .088, .055), smoothstep(.45, .65, n1 + (v1.a - .5) * .4)) * (.45 + 1.1 * v1.a); c = mix(c, earth * domeLight(Ns, .7) * 1.2, k * .86); }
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
    float crisp = R.r + ((.5 - as.b) * .42 + (gr.b - .5) * .36 + (cr.b - .45) * .10) * close * 4. * R.r * max(1. - R.r, 0.);   // close by, finer than the film: frost lies between the stones and the crust breaks off in grains
    float loose = verge, film = crisp * crisp * 1.15, fill = max(film, loose);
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
    // the film looked down this road the way the game does, so its picture of the road is the light itself: that much of what the white verge throws back, grain by grain
    float grain = R.r - textureLod(tRoad, ru, 3.5).r;   // what stands out of the crust
    vec3 seen = sBase * domeLight(N0, 1.) * max(film * 2.25 / (1. + .95 * film), .045) * exp(2.5 * grain) * mix(1., .35 + as.a * 2.55, (.80 * close + .10) * smoothstep(.62, .22, film));
    asph = mix(asph + env * F * (1. - rough) * (1. - rough) * .40, seen, .85) + uSunC * gSun * (Dg * F / (4. * max(nv, .06)) * .034 * spark * exp(6. * grain)) * smoothstep(-.02, .07, dot(N0, uSun));
#else
    // the film looked down this road the way the game does: every grade between wet tar and snow is its own (measured on three frames: lightness 35 for the darkest tar, 65 for the whitest track, 73 for the verge)
    float fr = clamp(R.r + ((.5 - as.b) * .30 + (gr.b - .5) * .26) * close * 4. * R.r * (1. - R.r), 0., 1.), ra = (51. + 30. * pow(fr, .65)) / 89.;
    vec3 asph = lin(uAsp) * mix(1., .35 + as.a * 2.55, .85 * close + .10) * mix(1., R.b * 2., .9) * (domeLight(Nr, mix(1., .55 + .6 * as.b, close)) * .9 + .1),
      seen = sBase * mix(vec3(1.), domeLight(N0, 1.), .8) * ra * ra * ra * mix(vec3(1.015, 1., .985), vec3(1.), fr) * mix(1., R.b * 2., .9) * mix(1., .35 + as.a * 2.55, (.45 * close + .05) * smoothstep(.6, .1, fr));
    asph = mix(asph, seen, .88);
#endif
    asph = mix(asph, mix(lin(uPaint), vec3(dot(lin(uPaint), vec3(.3, .6, .1))), .28) * (.58 + .38 * as.b), R.g * smoothstep(.12, .40, as.b + .25 - R.r * .5) * .88);
    #ifdef IZ
    vec3 packed_ = sBase * domeLight(normalize(N0 + (lat * sl.x + fwd * sl.y) * .6), sat(ao * 1.1)) * mix(.86, .97, smoothstep(.5, 1., fill));
#else
    vec3 packed_ = sBase * mix(vec3(1.), domeLight(normalize(N0 + (lat * sl.x + fwd * sl.y) * .6), sat(ao * 1.1)), .8) * mix(.86, .97, smoothstep(.5, 1., fill)); // driven-over snow is a little greyer
#endif
    cov *= mix(.45, 1., loose);
#ifndef IZ
    float nv = max(dot(Nr, V), 0.); vec3 rf = reflect(-V, Nr); asph += lin(textureLod(uPano, panoUV(normalize(vec3(rf.x, max(rf.y, .06), rf.z))), 0.).rgb) * (.03 + .55 * pow(1. - nv, 5.)) * .07;
#endif
    c = mix(asph, mix(packed_, c, loose), cov); }

  // ---- heather and grass on the snow (the bigger plants stand on the same spots, plants.js)
#ifndef IZ
  if (o > 2.) {
    vec2 gw = growth(uScene, sd); float amt = max(gw.x, gw.y * .74);
    if (amt > .02) {
      vec4 v1 = textureGrad(tSc, sd / 12., gx / 12. * bias, gy / 12. * bias), v2 = textureGrad(tSc, sd.yx / 31. + .37, gx.yx / 31. * bias, gy.yx / 31. * bias); float tone = N2(sd * vec2(.12, .21) + .2).g, bit = N2(sd * vec2(.61, .83)).b;
      float f = v1.b * .62 + v2.b * .42, th = mix(1.02, uScene == 0 ? .34 : .16, amt) - .08 * (1. - V.y) * amt, speck = (bit - .5) * .40 + (tone - .5) * .22 + (N2(sd * vec2(1.7, 2.3) + .4).g - .5) * .22 * smoothstep(.10, .02, px), vm = smoothstep(th - .03, th + .14, f + speck) * smoothstep(.02, .12, amt) * (uScene == 0 ? .82 : .94);
      vec3 v = uScene == 0 ? (d > 0. ? mix(vec3(.28, .262, .262), vec3(.50, .458, .415), gw.x) : vec3(.27, .225, .23)) : uScene == 1 ? mix(vec3(.30, .26, .28), vec3(.235, .155, .155), gw.x) : vec3(.245, .245, .275);
      c *= 1. - .22 * smoothstep(th - .34, th, f) * smoothstep(.02, .12, amt); c = mix(c, lin(v) * (.55 + .9 * tone) * (.45 + 1.5 * mix(v2.a * .5 + bit * .3, v1.a, .35 + .65 * smoothstep(.05, .01, px))), vm * smoothstep(2., 5., o)); } }
  c = dis(c);
  gl_FragColor = vec4(OUT(atmos(c, vW, vReal)), 1.);
#else
  gl_FragColor = vec4(atmos(c, vW, vReal), 1.);
#endif
}`;function gd(i,e,t,n,s){let r=i.meta,a=r.cols,o=wt,l=(Z,Y,se,B,j)=>{let ee=new wn(Z,Y,se,B,j);return ee.minFilter=ee.magFilter=o,ee.needsUpdate=!0,ee},c=Math.ceil((r.L+40)/pd),h=new Uint16Array(c*la*2),g=Ds.toHalfFloat;for(let Z=0;Z<c;Z++)for(let Y=0;Y<la;Y++){let[se,B]=i.tongueField(Z*pd,-au+(Y+.5)*au*2/la);h[(Z*la+Y)*2]=g(se),h[(Z*la+Y)*2+1]=g(B)}let d=new wn(h,la,c,qn,$t);d.minFilter=d.magFilter=Ct,d.needsUpdate=!0;let u=i.edge.length/2,p=1024,_=Math.ceil(u/p),f=new Float32Array(p*_*2);f.set(i.edge);let m=l(f,p,_,qn,on),x=(i.extra||{}).posts||[],b=new Float32Array(2048*2);for(let Z=0,Y=0;Z<2048;Z++){let se=Z-47.5;for(;Y<x.length&&x[Y]<=se;)Y++;b[Z*2]=Y?x[Y-1]:-1e4,b[Z*2+1]=Y<x.length?x[Y]:1e4}let M=l(b,2048,1,qn,on),T=[];{let Z=0,Y=[];for(;Z<vr;){let B=Z<2.2?.275:(Z<5?.07:Z<8.5?.125:.25)*(yn.grid>1?1.4:1);Y.push(B),Z+=B}for(;Y.length%8;)Y.push(.25);Z=0,T.push(0);for(let B of Y)Z+=B,T.push(Z);let se=vr/Z;for(let B=0;B<T.length;B++)T[B]*=se}let S=[...T.slice(1).reverse().map(Z=>-Z),...T],v=Z=>{let Y=0;for(;Y<a.length-2&&a[Y+1]<Z;)Y++;return Y+Math.min(1,Math.max(0,(Z-a[Y])/(a[Y+1]-a[Y])))},y=.8*yn.grid,C=[[1.6,12.8,y/16,1],[12.8,32,y/8,2],[32,64,y/4,4],[64,128,y/2,8],[128,256,y,8]],w=[],P=[];C.forEach(([Z,Y,se,B],j)=>{let ee=Math.round((Y-Z)/se),oe=j+1<C.length?C[j+1][3]:B,ge=w.length/3,Me=[];for(let he=0;he<S.length;he+=B)Me.push(he);let V=Me.length;for(let he=0;he<=ee;he++)for(let W of Me){let z=he===ee&&W%oe?W-W%oe:W;w.push(Z+he*se,S[z],v(S[z]))}for(let he=0;he<ee;he++)for(let W=0;W<V-1;W++){let z=ge+he*V+W;P.push(z,z+1,z+V,z+1,z+V+1,z+V)}});let R=new St;R.setAttribute("aG",new At(new Float32Array(w),3)),R.setAttribute("position",R.getAttribute("aG")),R.setIndex(new At(new Uint32Array(P),1));let E=256,I=new X(.6,.42,.28),F=Se.ASP,[k,D]=Se.windDir,H=Z=>Z.replaceAll(".98723",k.toFixed(4)).replaceAll(".15932",D.toFixed(4)),[U,J,q]=[ZM,KM,nn?Em(yt,md,Hm):JM].map(H);return{scenes:i.scenes.map((Z,Y)=>{let se=new Float32Array(Z.n*4);for(let z=0;z<Z.n;z++)se.set([Z.px[z],Z.pz[z],Z.th[z],Z.yr[z]],z*4);let B={...e,tDrift:{value:d},uL:{value:r.L},uHalf:{value:i.half},uScene:{value:Y},tRoad:{value:n},tAs:{value:t.asphalt},tCr:{value:t.crust},tCl:{value:t.clods},tGr:{value:t.grain},tSc:{value:t.scrub},uAsp:{value:new X(...F[Y])},uPaint:{value:I}};if(Cn&&Object.assign(B,{tShadow:e.tShadow,uShM:e.uShM,uSh:e.uSh}),nn){let z=K=>({value:new Ze(...K)});Object.assign(B,iu(r,s),{tRoad:{value:n.light},tRoadC:{value:n.colour},tFine:{value:n.fine},uRG:z(r.yol.g),uRCG:z(r.yrn.g),uHalf:{value:r.yol.half},uSeaY:{value:r.sea}})}if(gr){let z=new wn(Z.sv,a.length,Z.n,ci,En);z.minFilter=z.magFilter=Ct,z.unpackAlignment=1,z.needsUpdate=!0,Object.assign(B,{tSun:{value:z},tPost:{value:M}})}let j={value:0},ee=new ht({vertexShader:U,fragmentShader:q,uniforms:{...B,uS0:j,uPT:{value:new X(Z.s0,Z.step,Z.n)},tPath:{value:l(se,Z.n,1,Rn,on)},tRel:{value:l(Z.rel,a.length,Z.n,ci,on)},tEdge:{value:m}}}),oe=new ht({vertexShader:J,fragmentShader:q,uniforms:B}),ge=new bn,Me=new gt(R,ee);Me.frustumCulled=!1,ge.add(Me);let V=[a.map((z,K)=>[z,K]).filter(z=>Math.abs(z[0])<=vr),a.map((z,K)=>[z,K]).filter(z=>z[0]<=-vr),a.map((z,K)=>[z,K]).filter(z=>z[0]>=vr)].map((z,K)=>{let te=z.length,ne=new Float32Array(Z.n*te*3),ve=new Float32Array(Z.n*te*4),we=new Float32Array(Z.n*te*2),Re=gr?new Float32Array(Z.n*te):null,Xe=[];for(let Qe=0;Qe<Z.n;Qe++){let Ie=Z.s0+Qe*Z.step,at=Z.th[Qe],[Ee,pt]=i.edges(Ie);z.forEach(([Fe,$e],N)=>{let A=Qe*te+N;ne.set([Z.px[Qe]+Fe*Math.cos(at),Z.yr[Qe]+Z.rel[Qe*a.length+$e]+Z.bank(Ie,Fe)-(K===0?.012:0),Z.pz[Qe]+Fe*Math.sin(at)],A*3),ve.set([Ie,Fe,Ee,pt],A*4),we.set([Math.cos(at),Math.sin(at)],A*2),Re&&(Re[A]=Z.sv[Qe*a.length+$e]/255),Qe<Z.n-1&&N<te-1&&Xe.push(A,A+1,A+te,A+1,A+te+1,A+te)})}let Ve=new St;Ve.setAttribute("position",new At(ne,3)),Ve.setAttribute("aR",new At(ve,4)),Ve.setAttribute("aT",new At(we,2)),Re&&Ve.setAttribute("aSv",new At(Re,1)),Ve.setIndex(Xe),Ve.computeVertexNormals();let G=new gt(Ve,oe);return G.frustumCulled=!1,ge.add(G),{me:G,row:(te-1)*6}}),he=(z,K,te)=>{K=Math.min(Math.max(Math.floor(K),0),Z.n-1),te=Math.min(Math.max(Math.ceil(te),K),Z.n-1),z.me.geometry.setDrawRange(K*z.row,(te-K)*z.row)};return{group:ge,update:(z,K)=>{j.value=Math.floor(z/y)*y;let te=ne=>(ne-Z.s0)/Z.step;he(V[0],te(j.value+E-.1),te(z+K)),he(V[1],te(z-6),te(z+K)),he(V[2],te(z-6),te(z+K))},mats:[ee,oe]}}),verts:w.length/3,tris:P.length/3}}var $M=yt+wo+`varying vec2 vNdc; uniform mat4 uInv;
void main() { vec4 a = uInv * vec4(vNdc, 1., 1.); vec3 d = normalize(a.xyz / a.w - uCam);
#ifdef LIT
  gl_FragColor = vec4(skyCol(d), 0.);
#else
  float sq = 1. - exp(-uAtm.y * 4.); gl_FragColor = vec4(OUT(mix(skyCol(d), uSkyLow * 1.02, sat(sq))), 0.);
#endif
}`,jM=`#define PANO 1
`+yt.replace("uNoise, uPano","uNoise").replace(/vec3 atmos\([\s\S]*?\n}\n/g,"").replace(/vec3 FIN\(.*\n/g,"")+wo+`varying vec2 vNdc;
void main() { float az = vNdc.x * PI, w = vNdc.y, el = sign(w) * w * w * PI * .5; vec3 d = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)); vec3 h = normalize(vec3(d.x, max(d.y, .03), d.z));
  gl_FragColor = vec4(skyCol(h), fbm(vec2(az * 1.4 - uTime * .35, d.y * 3. + uTime * .05))); }`,QM=`precision highp float; uniform sampler2D tP; uniform float uK; varying vec2 vNdc; const float PI = 3.14159265;
vec3 sky(vec3 d) { float el = asin(clamp(d.y, -1., 1.)), w = sign(el) * sqrt(abs(el) / (PI * .5)); vec3 c = texture2D(tP, vec2(atan(d.x, -d.z) / (2. * PI) + .5, w * .5 + .5)).rgb; ${Cn?"return c;":"return pow(max(c, 0.), vec3(2.2));"} }
void main() { float az = vNdc.x * PI, el = vNdc.y * PI * .5; vec3 n = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)), t = normalize(cross(vec3(0., 1., 0.), abs(n.y) > .999 ? vec3(1., 0., 0.) : n)), b = cross(n, t), s = vec3(0.); float w = 0.;
  for (int i = 0; i < 128; i++) { float u = (float(i) + .5) / 128., ph = float(i) * 2.3999632, c = pow(1. - u, 1. / (uK + 1.)), r = sqrt(max(0., 1. - c * c)); vec3 d = t * (r * cos(ph)) + b * (r * sin(ph)) + n * c; if (d.y > 0.) { s += sky(normalize(d)); w += 1.; } }
  gl_FragColor = w > 0. ? vec4(s / w, w / 128.) : vec4(sky(normalize(vec3(n.x, .02, n.z + 1e-4))), 0.); }`,vd=i=>`varying vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, ${i}, 1.); }`;async function eb(i,e){let t=await hs(Se.dir+"gok.json"),n=new Uint16Array(await Vi(Se.dir+"gok.bin")),[s,r]=t.lo,[a,o]=t.dome,l=(u,p,_,f)=>{let m=new Uint16Array(_*f*4);for(let b=0;b<_*f;b++)m[b*4]=u[p+b*3],m[b*4+1]=u[p+b*3+1],m[b*4+2]=u[p+b*3+2],m[b*4+3]=15360;let x=new wn(m,_,f,Rn,$t);return x.minFilter=x.magFilter=Ct,x.needsUpdate=!0,x},c=l(n,0,s,r),h=l(n,s*r*3,a,o),g=new mn(await Mo(Se.dir+"gok.jpg"));h.wrapS=Vn,g.flipY=!1,g.generateMipmaps=!0,g.minFilter=Sn,g.anisotropy=e,g.needsUpdate=!0;let d=Math.PI/180;Object.assign(i,{tSkyD:{value:g},tSkyLo:{value:c},tDome:{value:h},uSkyWin:{value:new Ze(t.win[2]*d,t.win[3]*d,t.win[4]*d,42)}})}async function Vm(i,e){Cn&&await eb(i,e);let t=new St().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),n={value:new Ye},s=new gt(t,new ht({vertexShader:vd(".99999"),fragmentShader:$M,uniforms:{...i,uInv:n},depthWrite:!1,depthFunc:Ts}));s.frustumCulled=!1,s.renderOrder=4,s.onBeforeRender=(d,u,p)=>n.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).invert();let{uPano:r,...a}=i,o=new Bt(512,192,{type:$t,minFilter:Ct,magFilter:Ct,wrapS:Vn,depthBuffer:!1});r.value=o.texture;let l=new gt(t,new ht({vertexShader:vd("0."),fragmentShader:jM,uniforms:a,depthTest:!1,depthWrite:!1})),c=new Un,h=new bi;l.frustumCulled=!1,c.add(l);let g=[[32,17,1,i.uIrr],[64,33,16,i.uGls]].map(([d,u,p,_])=>{let f=new Bt(d,u,{type:$t,minFilter:Ct,magFilter:Ct,wrapS:Vn,depthBuffer:!1});return _.value=f.texture,{t:f,m:new ht({vertexShader:vd("0."),fragmentShader:QM,uniforms:{tP:{value:o.texture},uK:{value:p}},depthTest:!1,depthWrite:!1})}});return{mesh:s,update(d){let u=l.material;d.setRenderTarget(o),d.render(c,h);for(let{t:p,m:_}of g)l.material=_,d.setRenderTarget(p),d.render(c,h);l.material=u}}}var xr=3,tb="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",nb=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tC, tH, tD; uniform mat4 uM; uniform vec2 uIn, uOut, uJ; uniform float uReset;`+sd+`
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
}`,ib=yt+oa+nu+`
in vec2 vUv; out vec4 oC; uniform sampler2D tC, tD; uniform mat4 uIVP; uniform float uFr;
void main() {
  float z = textureLod(tD, vUv, 0.).r, a = textureLod(tC, vUv, 0.).a; vec4 q = uIVP * vec4(vec3(vUv, z) * 2. - 1., 1.); vec3 v = q.xyz / q.w - uCam; float D = length(v); v /= D; if (z >= 1.) D = 4000.;
  float hc = max(dot(uPlane.xyz, uCam) + uPlane.w, .05), he = (dot(uPlane.xyz, uCam + v * D) + uPlane.w) * (1. - a * smoothstep(420., 110., D)); // near ground follows the road's plane exactly; far land is wherever it is. Heights above the ground: of the camera, and where the ray ends (0 on the ground itself)
  hc += max(-he, 0.); he = max(he, 0.); // land that lies below the road (the lake plain) has its own layer hugging it: seen from higher above, through less of it
  float H = uFog.y, top = H * 9., t0 = 0., t1 = 1.; if (he > hc) t1 = min(1., (top - hc) / (he - hc)); else if (hc > top) t0 = min(1., (hc - top) / max(hc - he, 1e-4));
  float tau = 0.;
  if (t1 > t0) {
    float ha = mix(hc, he, t0), hb = mix(hc, he, t1), L = D * (t1 - t0), j = ign(gl_FragCoord.xy + uFr * 5.588), wa = exp(-ha / H), wb = exp(-hb / H), sum = 0.; bool slope = abs(hb - ha) > .02;
    const int N = ${yn.fog};
    for (int i = 0; i < N; i++) { // more steps where the snow is densest
      float u = (float(i) + j) / float(N), h = slope ? -H * log(max(mix(wa, wb, u), 1e-5)) : ha, t = slope ? mix(t0, t1, (h - ha) / (hb - ha)) : mix(t0, t1, u);
      sum += streamers((uCam + v * (D * t)).xz, h, D * t); }
    float dense = sum / float(N) * (slope ? H * L / abs(hb - ha) * abs(wb - wa) : wa * L); tau = uFog.x * (dense + uFog.z * L * slab(ha, hb, H * 6.));
#ifdef LIT
    tau *= exp(-max(D * t1 - 40., 0.) / 90.); // on clear days the far plains lie still, and in the shade of the mountains: the films show no veil over them
#endif
  }
  float T = exp(-tau); oC = vec4(snowLight(v) * (1. - T), T);
}`,sb=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tC, tD, tF; uniform vec2 uLens;
float far(vec2 p) { return uLens.y / (textureLod(tD, p, 0.).r * 2. - 1. + uLens.x); }
void main() {
  vec2 n = vec2(textureSize(tF, 0)), p = vUv * n - .5, f = fract(p); ivec2 i = ivec2(floor(p)), hi = ivec2(n) - 1; vec4 c = textureLod(tC, vUv, 0.), s = vec4(0.); float z = far(vUv), w = 0.;
  for (int k = 0; k < 4; k++) { ivec2 o = ivec2(k & 1, k >> 1), t = clamp(i + o, ivec2(0), hi); float e = far((vec2(t) + .5) / n), g = (o.x == 1 ? f.x : 1. - f.x) * (o.y == 1 ? f.y : 1. - f.y) / (.04 + abs(e - z) / min(abs(e), abs(z))) + 1e-5; s += texelFetch(tF, t, 0) * g; w += g; }
  s /= w; oC = vec4(c.rgb * s.a + s.rgb, c.a);
}`,rb=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tT; uniform vec2 uPx; uniform float uFirst;

vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
vec3 tap(vec2 o) { vec3 c = texture(tT, vUv + o * uPx).rgb; if (uFirst > .5) { c = min(dec(c), vec3(40.)); c /= 1. + max(c.r, max(c.g, c.b)) * .04; } return c; }
void main() { oC = vec4((tap(vec2(-1., -1.)) + tap(vec2(1., -1.)) + tap(vec2(-1., 1.)) + tap(vec2(1., 1.))) * .25, 1.); } // 4 x 4 pixels into one`,Gm=`
  vec3 bl = vec3(0.); vec2 gp = 1. / vec2(textureSize(tBl, 0)), gr = vec2(cos(ga), sin(ga));
  for (int i = 0; i < 5; i++) { float lv = float(i) + .6, r = exp2(lv) * .55; vec2 o = gr * r * gp;
    bl += (textureLod(tBl, vUv + o, lv).rgb + textureLod(tBl, vUv - o, lv).rgb + textureLod(tBl, vUv + vec2(-o.y, o.x), lv).rgb + textureLod(tBl, vUv - vec2(-o.y, o.x), lv).rgb) * (.035 + .0075 * float(i)); }`,ab="precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tBl; void main() { float ga = .6;"+Gm+" oC = vec4(bl, 1.); }",ob=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tT, tD, tS, tS2, tBl; uniform mat4 uM; uniform vec2 uOut, uSkFit, uSkFit2; uniform vec4 uBox, uBox2, uTone, uGhost; uniform vec3 uGrade; uniform float uShut, uFr, uSharp;
uniform sampler2D tO; uniform vec4 uBoxO[${xr}], uFitO[${xr}]; uniform vec2 uO[${xr}], uLens; uniform ivec2 uNO;   // the other riders: how solid and how far away; how many of them stand behind the skater, and how many there are
${oa}`+sd+`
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
${xn?"  vec3 bl = texture(tBl, vUv).rgb;":"  float ga = ign(gl_FragCoord.xy + uFr * 3.31) * 1.5708;"+Gm}
  c = mix(c, bl, uTone.z); float far = uLens.y / (z * 2. - 1. + uLens.x);
  for (int i = 0; i < uNO.x; i++) rider(i, c, bl, far);
  // the skater stands in front of most of that glow; after a fall his board is a picture of its own, in front of him or behind
  vec2 s = gl_FragCoord.xy - uBox.xy; if (s.x > 0. && s.y > 0. && s.x < uBox.z && s.y < uBox.w) { vec4 k = texture(tS, s * uSkFit); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  s = gl_FragCoord.xy - uBox2.xy; if (s.x > 0. && s.y > 0. && s.x < uBox2.z && s.y < uBox2.w) { vec4 k = texture(tS2, s * uSkFit2); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  for (int i = uNO.x; i < uNO.y; i++) rider(i, c, bl, far);

  if (uGhost.z > 0.) { vec2 g = (vUv - uGhost.xy) * vec2(uOut.x / uOut.y, 1.); float r = length(g); c += vec3(.10, .95, .50) * uGhost.z * (smoothstep(.0105, .0085, r) * .55 + .45 * exp(-r * r * 9000.)); } // the lens's own reflection of the sun
${Se.ootf?`  c *= pow(max(dot(c, vec3(.27, .67, .06)), 1e-4) / .45, ${Se.ootf.toFixed(2)}); // the film's own system gamma: what makes the phone's picture look crisp
`:""}  c *= uTone.x; vec3 over = max(c - uTone.y, 0.) / (1. - uTone.y); c = min(c, vec3(uTone.y)) + (1. - uTone.y) * (1. - exp(-over));   // exposure, and a soft shoulder instead of clipping
  c = pow(c, vec3(1. / 2.2));
  vec2 w = vUv - .5; c *= 1. - dot(w, w) * uGrade.z; float L = dot(c, vec3(.3, .59, .11)); c = mix(vec3(L), c, uGrade.x); c = mix(c, c * c * (3. - 2. * c), uGrade.y);
  c += (h1(gl_FragCoord.xy + fract(uFr * .137) * 91.) - .5) * .014; oC = vec4(c, 1.);
}`;function Wm(i,e){let t=new St().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),n=new gt(t),s=new Un,r=new bi;n.frustumCulled=!1,s.add(n);let a=()=>new Te,o=B=>({value:B}),l=(B,j)=>new ht({glslVersion:ui,vertexShader:tb,fragmentShader:B,uniforms:j,depthTest:!1,depthWrite:!1}),c=l(nb,{tC:o(null),tH:o(null),tD:o(null),uM:o(new Ye),uIn:o(a()),uOut:o(a()),uJ:o(a()),uReset:o(1)}),h=l(ob,{tT:o(null),tD:o(null),tS:o(null),tS2:o(null),tBl:o(null),uM:o(new Ye),uOut:o(a()),uSkFit:o(a()),uSkFit2:o(a()),uBox:o(new Ze),uBox2:o(new Ze),uTone:o(new Ze(Se.exposure,Se.knee,Se.bloom,0)),uGhost:o(new Ze),uGrade:o(new X(...Se.grade)),uShut:o(.5),uFr:o(0),uSharp:o(.22),tO:o(null),uBoxO:o(Array.from({length:xr},()=>new Ze)),uFitO:o(Array.from({length:xr},()=>new Ze)),uO:o(Array.from({length:xr},a)),uLens:o(a()),uNO:o(a())}),g={tC:o(null),tD:o(null),uIVP:o(new Ye),uFr:o(0)},d=l(ib,{...e,...g}),u=l(sb,{tC:g.tC,tD:g.tD,tF:o(null),uLens:o(a())}),p=xn?l(ab,{tBl:o(null)}):null,_=l(rb,{tT:o(null),uPx:o(a()),uFirst:o(1)}),f={minFilter:Ct,magFilter:Ct,type:$t,generateMipmaps:!1},m=1,x=1,b=1,M,T,S,v=[],y=null,C=null,w=[],P=null,R=0,E=0,I=0,F=!0,k=new Ye,D=new Ye,H=new Ye,U=new Ze,J=(B,j)=>{let ee=1,oe=0;for(;B>0;)ee/=j,oe+=ee*(B%j),B=Math.floor(B/j);return oe},q=(B,j)=>{n.material=B,i.setRenderTarget(j),j&&i.clear(!0,!1,!1),i.render(s,r)};function Q(B,j,ee){let oe=9,ge=9,Me=-9,V=-9,he=0;for(let W of B){if(U.set(W.x,W.y,W.z,1).applyMatrix4(k),he+=U.w/B.length,U.w<.15)continue;let z=U.w,K=W.w*ee[0]/z,te=W.w*ee[5]/z;oe=Math.min(oe,U.x/z-K),Me=Math.max(Me,U.x/z+K),ge=Math.min(ge,U.y/z-te),V=Math.max(V,U.y/z+te)}return{x0:Math.max(0,Math.floor((oe*.5+.5)*m)-8),y0:Math.max(0,Math.floor((ge*.5+.5)*x)-8),x1:Math.min(m,Math.ceil((Me*.5+.5)*m)+8),y1:Math.min(x,Math.ceil((V*.5+.5)*x)+8),w:he}}function Z(B,j,{x0:ee,y0:oe,x1:ge,y1:Me},V,he,W,z=0,K=V.width){let te=ge-ee,ne=Me-oe;if(te<=0||ne<=0)return he.set(0,0,0,0);let ve=Math.min(1,K/te,V.height/ne),we=Math.min(K,Math.ceil(te*ve)),Re=Math.min(V.height,Math.ceil(ne*ve));j.setViewOffset(m*ve,x*ve,ee*ve,x*ve-oe*ve-Re,we,Re),V.viewport.set(z,0,we,Re),V.scissor.set(z,0,we,Re),V.scissorTest=!0,i.setRenderTarget(V),i.setClearColor(0,0),i.clear(),i.render(B,j),j.clearViewOffset(),he.set(ee,oe,te,ne),W.set(ve/V.width,ve/V.height,z/V.width,0)}function Y(B){R=B,P?.dispose(),E=Math.min(m,Math.ceil(x*.46)),P=B?new Bt(E*B,Math.ceil(x*.46),{...f,samples:4}):null}let se={get scale(){return b},get width(){return m},get height(){return x},get inner(){return[M.width,M.height]},final:h,gather:c,snow:d,off:{fog:!1,glow:!1},resize(B,j,ee){m=B,x=j;for(let oe of v)oe.dispose();y?.dispose(),C?.dispose();for(let oe of w)oe.dispose();v=[0,1].map(()=>new Bt(m,x,{...f,depthBuffer:!1})),y=new Bt(Math.ceil(m/4),Math.ceil(x/4),{...f,depthBuffer:!1,generateMipmaps:!0,minFilter:Sn}),C=p?new Bt(y.width,y.height,{...f,depthBuffer:!1}):null,w=[[.64,.7],[.3,.2]].map(([oe,ge])=>new Bt(Math.min(m,Math.ceil(x*oe)),Math.ceil(x*ge),{...f,samples:4})),Y(R),F=!0,se.setScale(ee??b)},riders(B){B!==R&&Y(Math.min(B,xr))},setScale(B){b=B,M?.dispose(),S?.dispose(),T?.dispose();let j=Math.max(16,Math.round(m*b)),ee=Math.max(16,Math.round(x*b));M=new Bt(j,ee,f),M.depthTexture=new ti(j,ee,on),S=new Bt(j,ee,{...f,minFilter:wt,magFilter:wt,depthBuffer:!1}),T=new Bt(Math.ceil(j/2),Math.ceil(ee/2),{...f,minFilter:wt,magFilter:wt,depthBuffer:!1})},cut(){F=!0},render({cam:B,dt:j,shutter:ee,worldScene:oe,skater:ge,others:Me=[],overlay:V,sunAt:he,rehearse:W}){B.updateMatrixWorld(),k.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),D.copy(k).invert(),F&&H.copy(k),I++;let z=M.width,K=M.height,te=Math.max(8,Math.min(32,Math.round(8/(b*b)))),ne=I%te+1,ve=J(ne,2)-.5,we=J(ne,3)-.5,Re=B.projectionMatrix.elements,Xe=Re[8],Ve=Re[9];Re[8]=Xe-2*ve/z,Re[9]=Ve-2*we/K,i.setRenderTarget(M),i.setClearColor(0,0),i.clear(),i.render(oe,B);let G=!se.off.fog&&e.uFog.value.x>.002;G&&(g.uIVP.value.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse).invert(),g.tC.value=M.texture,g.tD.value=M.depthTexture,g.uFr.value=I%1024,e.uPix.value=2/Re[5]/T.height,q(d,T),u.uniforms.tF.value=T.texture,u.uniforms.uLens.value.set(Re[10],Re[14]),q(u,S)),Re[8]=Xe,Re[9]=Ve;let Qe=c.uniforms,Ie=h.uniforms,at=v[I&1],Ee=v[1-(I&1)];Qe.tC.value=(G?S:M).texture,Qe.tD.value=M.depthTexture,Qe.tH.value=Ee.texture,Qe.uM.value.multiplyMatrices(H,D),Qe.uIn.value.set(z,K),Qe.uOut.value.set(m,x),Qe.uJ.value.set(ve,we),Qe.uReset.value=F?1:0,q(c,at),se.off.glow||(_.uniforms.tT.value=at.texture,_.uniforms.uPx.value.set(1/m,1/x),q(_,y),p&&(p.uniforms.tBl.value=y.texture,q(p,C)));let[pt,Fe]=ge.parts.map(me=>Q(me.balls,B,Re)),$e={x0:Math.min(pt.x0,Fe.x0),y0:Math.min(pt.y0,Fe.y0),x1:Math.max(pt.x1,Fe.x1),y1:Math.max(pt.y1,Fe.y1)},N=W||ge.loose&&Math.min(w[0].width/($e.x1-$e.x0),w[0].height/($e.y1-$e.y0))<.85,A=ge.mesh.geometry;if(Ie.uBox2.value.set(0,0,0,0),Ie.tS.value=Ie.tS2.value=w[0].texture,!N)Z(ge.scene,B,$e,w[0],Ie.uBox.value,Ie.uSkFit.value);else{let me=Fe.w<pt.w;ge.parts.forEach((fe,_e)=>{let Le=me===(_e===1);A.setDrawRange(fe.from,fe.count),Z(ge.scene,B,_e?Fe:pt,w[_e],(Le?Ie.uBox2:Ie.uBox).value,(Le?Ie.uSkFit2:Ie.uSkFit).value),(Le?Ie.tS2:Ie.tS).value=w[_e].texture}),A.setDrawRange(0,1/0)}let ie=P?Me.filter(me=>me.alpha>.01).slice(0,R).map(me=>({q:me,b:Q(me.balls,B,Re)})).filter(({b:me})=>me.w>.5&&me.x1>me.x0&&me.y1>me.y0).sort((me,fe)=>fe.b.w-me.b.w):[];ie.forEach(({q:me,b:fe},_e)=>{Z(me.scene,B,fe,P,Ie.uBoxO.value[_e],Ie.uFitO.value[_e],_e*E,E),Ie.uO.value[_e].set(me.alpha,fe.w)}),Ie.uNO.value.set(ie.filter(({b:me})=>me.w>=pt.w).length,ie.length),Ie.uLens.value.set(Re[10],Re[14]),Ie.tO.value=P?.texture||w[0].texture,Ie.tT.value=at.texture,Ie.tD.value=M.depthTexture,Ie.tBl.value=(C||y).texture,Ie.uM.value.copy(Qe.uM.value),Ie.uOut.value.set(m,x),Ie.uShut.value=j>0&&!F?Math.min(1,ee/j):0,Ie.uFr.value=I%1024,he?Ie.uGhost.value.set(1-he.x,1-he.y,he.z,0):Ie.uGhost.value.z=0,q(h,null),V&&i.render(V,B),H.copy(k),F=!1}};return se}var hi=xn?[[.45,.6],[.55,.6],[.65,.6],[.75,.62],[.87,.65],[1,.68],[1,.8]]:[[.5,.6],[.6,.6],[.75,.6],[1,.5],[1,.6],[1,.7],[1,.78],[1,.88],[1,1]],qm=3,Xm=xn?3:6,lb=864e5,Ym=i=>hi[i][0]**2*(4.5+3.9*hi[i][1]**2);function Zm(i,e,t){let n=i.getContext(),s=n.getExtension("EXT_disjoint_timer_query_webgl2"),r=[],a=[],o=[],l=null,c=Xm,h=0,g=60,d=0,u=0,p=0,_=!1,f=!1,m=0,x=hi.length,b=0,M=0,T=0,S=y=>{M=y>c?360:0,c=y,g=40,d=u=m=0,a.length=0,e(...hi[y])},v=()=>{x=c,T=M>0?T+1:1,c>(p<13&&!_?qm:0)?S(c-1):!_&&(p<13||xn)&&(_=!0,x=hi.length,b=T=0,S(Xm+1))};return{get info(){return{level:c,scale:hi[c],gpu:+d.toFixed(2),refresh:+p.toFixed(2),half:_,timer:!!s}},get now(){return hi[c]},measure(y){o.length=0,h=y},measuring(y){if(!h)return!1;if(o.push(y)<=h)return!0;let C=o.slice(1).sort((w,P)=>w-P)[h/3|0];return h=0,g=Math.max(g,20),C>45||Math.abs(C-p)<p*.15||(p=Math.max(4,C),_=xn&&C<13,x=hi.length,b=T=a.length=0,t?.()),!1},skip(){return _&&(f=!f)},begin(){s&&!l&&r.length<4&&(l=n.createQuery(),n.beginQuery(s.TIME_ELAPSED_EXT,l))},end(){l&&(n.endQuery(s.TIME_ELAPSED_EXT),r.push(l),l=null)},update(y,C){if(s)for(;r.length&&n.getQueryParameter(r[0],n.QUERY_RESULT_AVAILABLE);){let k=r.shift();if(!n.getParameter(s.GPU_DISJOINT_EXT)){let D=n.getQueryParameter(k,n.QUERY_RESULT)/1e6;d=u?d+(D-d)*.06:D,u++}n.deleteQuery(k)}if(_&&!f)return;if(g>0){g--;return}if(!p||y<3||y>120)return;let w=p*(_?2:1);a.push(y>w*1.45),a.length>300&&a.shift();let P=a.length,R=0,E=0;for(let k=0;k<P;k++)a[k]&&(E++,k>=P-60&&R++);if(m=R<2?m+1:0,M>0&&--M===0&&(b=T=0,x=hi.length),P>40&&R>7||P>=300&&E>5||M>0&&P>24&&R>3){v();return}if(c>=hi.length-1||m<90)return;let I=s&&u>20&&d*Ym(c+1)/Ym(c)<w*.7,F=C&&m>150&&b<5||m>360&&b<9;(I||F)&&(c+1<x||m>1500*Math.min(4,T))&&(I||b++,S(c+1))},get state(){return{level:c,half:_,hz:p?Math.round(1e3/p):0,at:Date.now()}},restore(y){return!p||!y||!(y.level>=0&&y.level<hi.length)||Math.abs(y.hz-1e3/p)>6||(_=p<13?!!y.half||xn:!!y.half&&xn&&Date.now()-y.at<lb,!_&&p<13&&y.level<qm)?!1:(x=hi.length,b=T=0,S(y.level),M=360,!0)},pause(){a.length=0,g=Math.max(g,40),m=0}}}var yr=X,Km=()=>{let i=new lr;return i.setAttribute("position",new mt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i},cb=()=>new St().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),ou={transparent:!0,depthWrite:!1,depthTest:!1,blending:ea,blendSrc:ta,blendDst:hr,side:Jt},ub=yt+`
attribute vec4 aB; uniform vec3 uRel, uBox, uFlow; uniform float uShut, uAsp, uCount; varying float vA, vS; varying vec2 vQ;
void main() {
  vec3 p = mod(aB.xyz * uBox + uFlow - uCam, uBox) - uBox * .5; p.z -= uBox.z * .36; p.y += 1.2;
  vec3 w0 = uCam + p; w0.xy += vec2(sin(uTime * 1.7 + aB.w * 40.), cos(uTime * 1.3 + aB.w * 23.)) * .12; vec3 w1 = w0 - uRel * uShut;
  vec4 a = projectionMatrix * viewMatrix * vec4(w0, 1.), b = projectionMatrix * viewMatrix * vec4(w1, 1.);
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), dir = B - A; float L = length(dir); dir = L > 1e-5 ? dir / L : vec2(1., 0.); vec2 nn = vec2(-dir.y, dir.x);
  float D = length(p), r = (.0036 + .0034 * aB.w) * 1.7 / max(D, 1.2) * 2.2; r = max(r, .0010); vec2 q = position.xy, o = (q.x > 0. ? B : A) + dir * q.x * r + nn * q.y * r; vQ = q; vS = L / r;
  vA = smoothstep(uBox.z * .8, uBox.z * .3, D) * smoothstep(1.4, 3.2, D) * (.35 + .65 * aB.w) * clamp(r * 2.4 / (L + r * 2.), .10, 1.);
  if (a.w < .3 || b.w < .3 || float(gl_InstanceID) > uCount) vA = 0.; gl_Position = vec4(vA > 0. ? o / vec2(uAsp, 1.) : vec2(9.), 0., 1.); }`,hb=`precision highp float; varying float vA, vS; varying vec2 vQ; uniform vec3 uSkyLow;
void main() { float a = vA * smoothstep(1., .15, abs(vQ.y)) * smoothstep(1., .55, abs(vQ.x)); gl_FragColor = vec4(mix(uSkyLow, vec3(1.), .72) * a, a); }`,db=yt+`
attribute vec4 aP, aV, aS; uniform vec3 uCamV; uniform float uShut, uAsp; varying vec2 vQ; varying float vA, vK, vR, vH;
void main() {
  vQ = position.xy; vA = aV.w; vK = aS.x; vR = aS.y; vH = aS.z; float D = length(aP.xyz - uCam);
  vec4 a = projectionMatrix * viewMatrix * vec4(aP.xyz, 1.), b = projectionMatrix * viewMatrix * vec4(aP.xyz - (aV.xyz - uCamV) * uShut, 1.);
  if (vA <= 0. || a.w < .35 || b.w < .35) { gl_Position = vec4(9., 9., 0., 1.); return; }
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), m = (A + B) * .5, d = B - A; float L = length(d); d = L > 1e-5 ? d / L : vec2(1., 0.);
  float r = aP.w * projectionMatrix[1][1] / a.w; vA *= smoothstep(.5, 1.7, D) * r / (r + L * mix(.35, .8, vK));
  vec2 o = m + d * position.x * (r + L * .5) + vec2(-d.y, d.x) * position.y * r; gl_Position = vec4(o / vec2(uAsp, 1.), 0., 1.); }`,fb=yt+`
varying vec2 vQ; varying float vA, vK, vR, vH; uniform vec3 uCol;
void main() {
  float r = dot(vQ, vQ); if (r > 1.) discard; float a;
  if (vK > .5) a = smoothstep(1., .35, r);
  else { float c = cos(vR * 6.28), s = sin(vR * 6.28); vec2 q = mat2(c, -s, s, c) * vQ; float n = N2(q * .11 + vR).r * .55 + N2(q * .27 + vR * 1.7).g * .30 + N2(q * .7 + vR * 2.3).b * .15; a = (1. - r) * (1. - r) * smoothstep(.22, .72, n + (1. - r) * .22); }
  a *= vA; vec3 col = uCol * mix(.90, 1.06, smoothstep(-.7, .8, vQ.y * .5 + vH)); gl_FragColor = vec4(min(col, 1.) * a, a); }`,pb="varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",mb=yt+`
varying vec2 vU; uniform float uK, uAsp; uniform vec3 uCol;
void main() {
  vec2 p = vec2(vU.x * uAsp, vU.y); p.y += .06 * sin(p.x * 2.1 + uTime * 3.);
  float n = N2(vec2(p.x * .11 - uTime * .62, p.y * .24 + uTime * .05)).r * .5 + N2(vec2(p.x * .27 - uTime * 1.25, p.y * .62 - uTime * .07)).g * .32 + N2(vec2(p.x * .6 - uTime * 2.3, p.y * 1.7)).b * .18;
  // it comes in from the left, thicker near the ground, and leaves to the right
  float side = uK < 0. ? 1. - vU.x : vU.x, k = abs(uK), a = smoothstep(0., .62, k * 2.2 - side * .62 - vU.y * .22 - n * 1.05); a = mix(a, 1., smoothstep(.88, 1., k));
  float st = N2(vec2(p.x * .33 - uTime * 2.9, p.y * 2.3 + n * .2)).g; vec3 c = mix(uCol, vec3(.95), .4) * mix(vec3(.84, .87, .91), vec3(1.03), sat(n * .9 + st * .55 - .12));
#ifdef LIT
  c *= vec3(.80, .82, .85); // under a dark sky a white screen would be a flash in the eyes
#endif
  gl_FragColor = vec4(min(c, 1.) * a, a); }`,gb=yt+"attribute vec2 aE; varying vec2 vE; varying vec3 vW; void main() { vE = aE; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",vb=yt+`varying vec2 vE; varying vec3 vW;
void main() { float x = abs(vE.x), n = N2(vW.xz * vec2(1.9, 1.7)).b, m = N2(vW.xz * .43 + .3).g, deep = smoothstep(.75, .25, x + (n - .5) * .5) * smoothstep(.15, .65, m + n * .4), rim = smoothstep(.55, .80, x) * smoothstep(1., .85, x) * n * .55; float a = vE.y * max(deep * .52, rim);
  
#ifdef LIT
  gl_FragColor = vec4(mix((uSkyC + uSunC * uSun.y * uSunK) * 1.12, uSkyC * .85, step(rim, deep)) * a, a);
#else
  gl_FragColor = vec4(OUT(mix(uNearSnow * 1.12, uNearSnow * vec3(.66, .73, .82), step(rim, deep))) * a, a);
#endif
}`,lu=4,ca=80,xb=.07;function Jm(i,e){let t=new Un,n=2600,s=Km();s.setAttribute("aB",new Oi(new Float32Array(n*4).map(()=>Math.random()),4)),s.instanceCount=n;let r=new ht({vertexShader:ub,fragmentShader:hb,uniforms:{...e,uRel:{value:new yr},uFlow:{value:new yr},uBox:{value:new yr(26,11,30)},uShut:{value:1/60},uAsp:{value:1},uCount:{value:300}},...ou}),a=new gt(s,r);a.frustumCulled=!1,a.renderOrder=2,t.add(a);let o=900,l=Km(),c=I=>{let F=new Oi(new Float32Array(o*4),4);return F.setUsage(mo),l.setAttribute(I,F),F},h=c("aP"),g=c("aV"),d=c("aS");l.instanceCount=0;let u=new ht({vertexShader:db,fragmentShader:fb,uniforms:{...e,uCamV:{value:new yr},uShut:{value:1/90},uAsp:{value:1},uCol:{value:new yr}},...ou}),p=new gt(l,u);p.frustumCulled=!1,p.renderOrder=1,t.add(p);let _=new ht({vertexShader:pb,fragmentShader:mb,uniforms:{...e,uK:{value:0},uAsp:{value:1},uCol:u.uniforms.uCol},...ou}),f=new gt(cb(),_);f.frustumCulled=!1,f.renderOrder=3,f.visible=!1,t.add(f);let m=Array.from({length:o},()=>({x:new yr,v:new yr,l:0,m:1,r:.1,g:1,a:0,k:0,q:0,h:0})),x=0;function b(I,F,k,D){let H=D.path(k.s).th+k.phi,U=Math.sin(H),J=Math.cos(H),q=Math.min(1,Math.abs(k.slip)*2.2+k.brake*.9+k.deep*.7+F*.3);for(let Q=0;Q<I*2;Q++){let Z=m[x=(x+1)%o],Y=Math.random()<.34,se=Math.random()<.4?.36:-.38,B=Math.random()<.5?-.1:.1;D.at(k.s,k.d,.02,Z.x),Z.x.x+=U*se+J*B,Z.x.z+=-J*se+U*B;let j=(Math.sign(B)*(.5+Math.random()*1.1)-k.slip*6.5)*(.5+q)+(Math.random()-.5)*F*2.4,ee=k.v*(.3+Math.random()*.42),oe=(.35+Math.random()*(Y?2.2:1.3))*(.5+q*.9);Z.v.set(U*ee+J*j,oe,-J*ee+U*j),Z.k=Y?1:0,Z.q=Math.random(),Z.h=Math.random()-.3,Z.m=Z.l=Y?.3+Math.random()*.35:.45+Math.random()*.75+F*.1,Z.r=Y?.003+Math.random()*Math.random()*.011:.05+Math.random()*.09,Z.g=Y?0:.22+q*.55,Z.a=Y?.95:(.13+Math.random()*.2)*(.45+.75*q)*(F?.62:1)}}function M(I,F,k,D,H){if(!F.length)return;let U=Math.hypot(k.x,k.z);for(let J=0;J<I;J++){let q=m[x=(x+1)%o],Q=F[Math.floor(Math.random()*F.length)],Z=Math.random()<.6,Y=Math.random()*6.283,se=(.3+Math.random())*(.5+U*.07+D*1.3),B=.25+Math.random()*.5;q.x.set(Q.x+(Math.random()-.5)*.3,Q.y+.03,Q.z+(Math.random()-.5)*.3),q.v.set(k.x*B+Math.cos(Y)*se,(.4+Math.random()*(Z?2:1.2))*(.45+U*.045+D*.8),k.z*B+Math.sin(Y)*se),q.k=Z?1:0,q.q=Math.random(),q.h=Math.random()-.3,q.m=q.l=Z?.3+Math.random()*.45:.5+Math.random()*.8+D*.25,q.r=Z?.003+Math.random()*Math.random()*.014:.06+Math.random()*.12,q.g=Z?0:.28+D*.3+U*.015,q.a=Z?.95:(.07+Math.random()*.15)*(.45+.6*H)}}function T(I,F){f.visible=I>.004,_.uniforms.uK.value=F?I:-I}function S(I,F,k,D,H){let U=F.aspect;r.uniforms.uAsp.value=u.uniforms.uAsp.value=_.uniforms.uAsp.value=U,r.uniforms.uCount.value=Math.min(n,H),I>0&&r.uniforms.uFlow.value.addScaledVector(D,I),r.uniforms.uRel.value.copy(D).sub(k),u.uniforms.uCamV.value.copy(k),u.uniforms.uCol.value.copy(e.uNearSnow.value).multiplyScalar(1.15);let J=0;for(let q of m){if(q.l<=0||(q.l-=I,q.l<=0))continue;let Q=1-q.l/q.m;if(q.k)q.v.y-=9.8*I,q.v.multiplyScalar(1-.9*I);else{let Z=Math.min(1,3.4*I);q.v.x+=(D.x*.35-q.v.x)*Z,q.v.z-=q.v.z*Z*.8,q.v.y+=(.1-q.v.y)*Z*.7}q.x.addScaledVector(q.v,I),h.array.set([q.x.x,q.x.y,q.x.z,q.r+q.g*Math.sqrt(Q)],J*4),g.array.set([q.v.x,q.v.y,q.v.z,q.a*(q.k?1-Q*Q:(1-Q)*(1-Q)*Math.min(1,Q*14))],J*4),d.array.set([q.k,q.q,q.h,0],J*4),J++}l.instanceCount=J,p.visible=J>0,h.needsUpdate=g.needsUpdate=d.needsUpdate=!0}let v=new St,y=new At(new Float32Array(lu*ca*6),3),C=new At(new Float32Array(lu*ca*4),2),w=[];y.setUsage(mo),C.setUsage(mo);for(let I=0;I<lu;I++)for(let F=0;F<ca-1;F++){let k=(I*ca+F)*2;w.push(k,k+1,k+2,k+1,k+3,k+2)}v.setAttribute("position",y),v.setAttribute("aE",C),v.setIndex(w);let P=new gt(v,new ht({vertexShader:gb,fragmentShader:vb,uniforms:e,...ou}));P.frustumCulled=!1,P.renderOrder=4.3;let R=Array.from({length:lu},()=>[]);function E(I,F){let k=0;I.forEach((D,H)=>{let U=R[H],J=U[1];(!J||Math.hypot(D.x-J.x,D.z-J.z)>xb)&&(J&&Math.hypot(D.x-J.x,D.z-J.z)>2.5&&(U.length=0),U.unshift({x:D.x,y:D.y,z:D.z,a:0}),U.length>ca&&U.pop()),U[0].x=D.x,U[0].y=D.y,U[0].z=D.z,U[0].a=F[H];for(let q=0;q<ca;q++,k++){let Q=U[Math.min(q,U.length-1)],Z=U[Math.min(q+1,U.length-1)],Y=U[Math.max(0,Math.min(q,U.length-1)-1)],se=Y.x-Z.x,B=Y.z-Z.z,j=Math.hypot(se,B)||1,ee=.03;se*=ee/j,B*=ee/j;let oe=q<U.length?Q.a*Math.min(1,(U.length-1-q)/12):0;y.array.set([Q.x-B,Q.y+.012,Q.z+se,Q.x+B,Q.y+.012,Q.z-se],k*6),C.array.set([-1,oe,1,oe],k*4)}}),y.needsUpdate=C.needsUpdate=!0}return{overlay:t,tracks:P,roll:E,emit:b,scrape:M,veil:T,update:S,clear(){for(let I of m)I.l=0;for(let I of R)I.length=0}}}var jt=(i,e,t)=>new X(i,e,t),di=Math.PI/180;var _d=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),Md=(i,e=0,t=0)=>new ft().setFromEuler(new hn(e*di,i*di,t*di,"YXZ")),xd=(i,e=0,t=0)=>new ft().setFromAxisAngle(jt(0,0,1),-t*di).multiply(Md(i,e,0)),Pt=21.8,cu=(i,e,t,n)=>{let s=Math.cos(i*di),r=Math.sin(i*di);return[e*s-t*r,Pt,e*r+t*s,n-i,0]},$m={ride:{hip:[-6,75,10],P:[126,36,0],C:[156,57,0],H:[175,12,0],fL:[-3,Pt,-25,130,0],fR:[-5,Pt,23,98,0],k:[-26,18],hL:[-32,-42,-24],hR:[32,-44,-4],e:[22,-34],c:.4},cross:{hip:[-4,82,6],P:[128,26,0],C:[158,42,0],H:[176,8,0],fL:[-3,Pt,-25,129,0],fR:[-5,Pt,23,97,0],k:[-26,20],hL:[-47,-30,-24],hR:[45,-33,6],e:[8,-22],c:.32},stand:{hip:[7,86,6],P:[150,6,-3],C:[163,10,3],H:[181,4,-2],fL:[-3,Pt,-20,150,0],fR:[22,10.2,14,146,0],k:[-24,-6],hL:[-26,-42,-15],hR:[25,-45,-7],e:[10,-20],c:.6},tuck:{hip:[-2,80,21],P:[158,72,0],C:[172,92,0],H:[180,40,0],fL:[-1,Pt,-20,151,0],fR:[1,Pt+6,14,158,34],k:[-12,-8],hL:[-7,7,33],hR:[8,10,35],e:[84,-86],c:.5},carveR:{hip:[30,71,5],P:[120,26,26],C:[156,44,33],H:[170,10,12],fL:[-3,Pt,-25,128,0],fR:[-5,Pt,23,97,0],k:[-24,-20],hL:[-55,-3,-16],hR:[34,-48,-10],e:[-14,-34],c:.25},carveL:{hip:[-37,60,10],P:[128,34,-22],C:[160,50,-30],H:[186,10,-10],fL:[-3,Pt,-25,128,0],fR:[-5,Pt,23,98,0],k:[-34,24],hL:[-42,-40,12],hR:[52,-10,-26],e:[14,-8],c:.25},lowR:{hip:[36,46,4],P:[118,16,33],C:[162,40,44],H:[162,2,12],fL:[-3,Pt,-26,124,0],fR:[-5,Pt,24,94,0],k:[-45,-32],hL:[-50,12,-14],hR:[92,6,-3,"w"],e:[-22,-46],c:.14,gR:[.55,0,.8]},lowL:{hip:[-52,36,11],P:[126,34,-35],C:[166,40,-47],H:[194,4,-10],fL:[-3,Pt,-26,124,0],fR:[-5,Pt,24,94,0],k:[-18,40],hL:[-92,6,-2,"w"],hR:[53,8,-20],e:[-10,-8],c:.14,gL:[-.5,0,.85]},driftR:{hip:[39,45,4],P:[112,16,34],C:[164,40,44],H:[171,2,12],fL:cu(38,-3,-26,126),fR:cu(38,-5,24,96),k:[-45,-20],hL:[-48,16,-16],hR:[96,6,-1,"w"],e:[-22,-46],c:.14,board:[38,0],gR:[.45,0,.9]},driftL:{hip:[-52,37,9],P:[134,34,-34],C:[170,40,-47],H:[189,4,-10],fL:cu(-38,-3,-26,126),fR:cu(-38,-5,24,96),k:[-18,40],hL:[-93,6,0,"w"],hR:[53,9,-20],e:[-10,-8],c:.14,board:[-38,0],gL:[-.4,0,.9]},slide:{hip:[-40,37,14],P:[148,34,-30],C:[174,42,-50],H:[184,2,-8],fL:[27,Pt,-8,168,0],fR:[-18,Pt,4,176,0],k:[33,-45],hL:[-88,6,6,"w"],hR:[56,14,-14],e:[18,-30],c:.08,board:[62,6],gL:[-.35,0,.9]},push0:{hip:[1,78,-6],P:[172,20,2],C:[176,26,0],H:[180,6,0],fL:[-2,Pt,-20,172,0],fR:[21,12,-30,176,-8],k:[-8,1],hL:[-26,-34,-26],hR:[30,-34,16],e:[17,-40],c:.5},push1:{hip:[3,74,-4],P:[174,24,3],C:[174,28,0],H:[180,6,0],fL:[-2,Pt,-20,172,0],fR:[22,10.2,6,176,4],k:[-7,6],hL:[-28,-38,-8],hR:[30,-38,-8],e:[20,-30],c:.5},push2:{hip:[1,75,-8],P:[178,32,2],C:[170,36,0],H:[180,8,0],fL:[-2,Pt,-20,172,0],fR:[21,20,52,176,48],k:[-1,15],hL:[-28,-30,20],hR:[26,-30,-30],e:[32,-21],c:.5},push3:{hip:[0,77,-8],P:[178,28,0],C:[173,32,0],H:[180,8,0],fL:[-2,Pt,-20,172,0],fR:[19,38,40,176,62],k:[-2,27],hL:[-28,-34,4],hR:[27,-34,-16],e:[23,-26],c:.5},half:{hip:[-4,78,14],P:[142,50,0],C:[162,70,0],H:[177,24,0],fL:[-2,Pt,-22,141,0],fR:[-2,Pt+2.4,19,128,13],k:[-20,6],hL:[-36,-16,22],hR:[36,-14,28],e:[46,-52],c:.42},halfR:{hip:[17,72,13],P:[138,44,17],C:[160,62,23],H:[170,18,9],fL:[-2,Pt,-22,141,0],fR:[-2,Pt+2.4,19,128,13],k:[-22,-8],hL:[-50,-8,6],hR:[38,-36,14],e:[18,-44],c:.36},halfL:{hip:[-23,70,14],P:[144,46,-16],C:[164,64,-20],H:[186,18,-8],fL:[-2,Pt,-22,141,0],fR:[-2,Pt+2.4,19,128,13],k:[-25,8],hL:[-42,-30,16],hR:[50,-20,2],e:[32,-42],c:.36},tuckR:{hip:[17,75,20],P:[152,70,15],C:[165,89,20],H:[173,40,8],fL:[-1,Pt,-20,151,0],fR:[1,Pt+6,14,158,34],k:[-14,-9],hL:[-5,8,33],hR:[10,8,35],e:[84,-80],c:.5},tuckL:{hip:[-22,74,20],P:[166,70,-15],C:[183,89,-19],H:[189,40,-8],fL:[-1,Pt,-20,151,0],fR:[1,Pt+6,14,158,34],k:[-16,-12],hL:[-12,5,33],hR:[5,9,35],e:[78,-82],c:.5}},fi=Object.keys($m);var _r=fi.map(i=>{let e=$m[i],t=e.board||[0,0];return{hip:jt(...e.hip),P:xd(...e.P),C:xd(...e.C),H:xd(...e.H),fL:jt(...e.fL),fR:jt(...e.fR),qL:Md(e.fL[3],e.fL[4]),qR:Md(e.fR[3],e.fR[4]),k:e.k,e:e.e,r:e.r||[0,0],hL:jt(...e.hL),hR:jt(...e.hR),gL:e.gL&&jt(...e.gL).normalize(),gR:e.gR&&jt(...e.gR).normalize(),wL:e.hL[3]==="w"?1:0,wR:e.hR[3]==="w"?1:0,c:e.c,by:t[0],br:t[1],on:[e.fL,e.fR].map(n=>n[1]>=Pt-1&&n[1]<=Pt+7?1:0)}});function yd(i,e){let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=new X().crossVectors(n,t);return new Ye().makeBasis(t,s,n)}function jm(i){let e=i.map(q=>jt(q.w[12],q.w[13],q.w[14])),t=i.map(q=>q.p),n=Object.fromEntries(i.map((q,Q)=>[q.n.replace("Bip01_",""),Q])),s=i.length,r=i.map(()=>new ft),a=i.map(()=>jt(0,0,0)),o=new Array(s).fill(!1),l=q=>n[q],c=new Ye,h=[];{let q=new Set,Q=Z=>{q.has(Z)||(t[Z]>=0&&Q(t[Z]),q.add(Z),h.push(Z))};for(let Z=0;Z<s;Z++)Q(Z)}let g=q=>{let Q=t[q];a[q].copy(e[q]).sub(e[Q]).applyQuaternion(r[Q]).add(a[Q])},d=["L","R"].map((q,Q)=>{let Z=B=>e[l(q+"_Finger"+B)].clone(),Y=Z(2).sub(e[l(q+"_Hand")]).normalize(),se=Z(4).sub(Z(1)).normalize();return yd(Y,se.cross(Y).multiplyScalar(Q?-1:1)).transpose()});function u(q,Q,Z,Y,se,B,j,ee){let oe=l(q),ge=l(Q),Me=l(Z),V=r[l(Y)];g(oe);let he=e[ge].clone().sub(e[oe]),W=e[Me].clone().sub(e[ge]),z=he.length(),K=W.length(),te=se.clone().sub(a[oe]),ne=Math.max(Math.min(ee||te.length(),(z+K)*.996),Math.abs(z-K)+1);te.normalize();let ve=(z*z+ne*ne-K*K)/(2*z*ne),we=z*Math.sqrt(Math.max(0,1-ve*ve)),Re=e[Me].clone().sub(e[oe]).normalize(),Xe=B.clone().addScaledVector(Re,-B.dot(Re)).normalize().applyQuaternion(p.setFromUnitVectors(Re,f.copy(te).applyQuaternion(_.copy(V).invert()))).applyQuaternion(V).applyAxisAngle(te,j*di),Ve=Xe.clone().cross(te),G=a[oe].clone().addScaledVector(te,ve*z).addScaledVector(Xe,we),Qe=a[oe].clone().addScaledVector(te,ne),Ie=(at,Ee,pt)=>{let Fe=Ee.normalize();c.makeBasis(Fe,Ve,new X().crossVectors(Fe,Ve)).multiply(yd(pt,B).transpose()),r[at].setFromRotationMatrix(c),o[at]=!0};Ie(oe,G.clone().sub(a[oe]),he),g(ge),Ie(ge,Qe.sub(G),W),g(Me)}let p=new ft,_=new ft,f=jt(0,0,0),m=jt(0,0,0),x=[0,0],b=[0,0],M=[0,0],T=[0,0],S=jt(0,6.5,0),v=new ft,y=new ft,C=jt(0,0,1),w=jt(0,-.25,-1),P=jt(0,-1,0),R={by:0,br:0},E={hip:jt(),hL:jt(),hR:jt(),fL:jt(),fR:jt(),P:new ft,C:new ft,H:new ft,qL:new ft,qR:new ft};function I(q,Q,Z=q){let Y=0,se=0;for(let W of["hip","hL","hR","fL","fR"])E[W].set(0,0,0);x.fill(0),b.fill(0),M.fill(0),T.fill(0);let B=0,j=0,ee=0,oe=0,ge=0,Me=(W,z,K,te)=>{te===0?W.copy(z):W.slerp(z,K/(te+K))};for(let W=0;W<_r.length;W++){let z=q[W],K=Z[W],te=_r[W];if(z>1e-4){for(let ne of["hip","fL","fR"])E[ne].addScaledVector(te[ne],z);for(let ne=0;ne<2;ne++)x[ne]+=te.k[ne]*z,T[ne]+=te.on[ne]*z;Me(E.P,te.P,z,Y),Me(E.qL,te.qL,z,Y),Me(E.qR,te.qR,z,Y),Y+=z,oe+=te.by*z,ge+=te.br*z}if(K>1e-4){for(let ne=0;ne<2;ne++)b[ne]+=te.e[ne]*K,M[ne]+=te.r[ne]*K;Me(E.C,te.C,K,se),Me(E.H,te.H,K,se),se+=K,B+=te.c*K,j+=te.wL*K,ee+=te.wR*K}}if(o.fill(!1),R.by=oe,R.br=ge,v.copy(E.H),Q&&(E.hip.add(Q.hip),E.P.premultiply(Q.P),E.C.premultiply(Q.C),E.H.premultiply(Q.H),v.premultiply(Q.C),Q.deck)){let W=oe*di;for(let[z,K,te]of[[E.fL,E.qL,0],[E.fR,E.qR,1]])p.setFromAxisAngle(f.set(Math.sin(W),0,-Math.cos(W)),Q.deck*T[te]*di),z.sub(S).applyQuaternion(p).add(S),K.premultiply(p)}let V=l("Pelvis");a[V].copy(E.hip),r[V].copy(E.P),o[V]=!0,["Spine","Spine1","Spine2"].forEach((W,z)=>{let K=l(W);g(K),r[K].copy(E.P).slerp(E.C,[.3,.7,1][z]),o[K]=!0});{let W=l("Neck");g(W),r[W].copy(E.C).slerp(E.H,.5),o[W]=!0;let z=l("Head");g(z),r[z].copy(E.H),o[z]=!0}u("L_Thigh","L_Calf","L_Foot","Pelvis",E.fL,C,x[0]),u("R_Thigh","R_Calf","R_Foot","Pelvis",E.fR,C,x[1]);for(let[W,z]of[["L_Foot",E.qL],["R_Foot",E.qR]]){let K=l(W);g(K),r[K].copy(z),o[K]=!0}let he=a[l("Spine2")];for(let W=0;W<_r.length;W++){let z=Z[W];if(z<1e-4)continue;let K=_r[W];for(let[te,ne,ve]of[[E.hL,K.hL,K.wL],[E.hR,K.hR,K.wR]])m.copy(ne),ve||(Q&&m.applyQuaternion(Q.C),m.add(he)),te.addScaledVector(m,z)}for(let[W,z,K,te,ne]of[["L",E.hL,b[0],1,M[0]],["R",E.hR,b[1],-1,M[1]]]){let ve=l(W+"_UpperArm"),we=l(W+"_Clavicle"),Re=Ie=>{let at=a[l("Spine2")].clone().add(e[ve].clone().sub(e[l("Spine2")]).applyQuaternion(E.C)),Ee=Ie.clone().sub(at).normalize(),pt=jt(te,0,0).applyQuaternion(E.C),Fe=new X().crossVectors(pt,jt(0,1,0).applyQuaternion(E.C)).normalize();r[we].copy(E.C).premultiply(new ft().setFromAxisAngle(Fe,(Ee.y*14+4)*di)),g(ve)};a[we].copy(e[we]).sub(e[t[we]]).applyQuaternion(y.copy(E.C).slerp(v,.5)).add(a[t[we]]),o[we]=!0,Re(z);let Xe=z.distanceTo(a[ve]);Q&&Re(z.add(te>0?Q.hL:Q.hR)),u(W+"_UpperArm",W+"_Forearm",W+"_Hand",W+"_Clavicle",z,w,K,Xe);let Ve=l(W+"_Forearm"),G=l(W+"_Hand");g(G),r[G].copy(r[Ve]).multiply(p.setFromAxisAngle(f.copy(e[G]).sub(e[Ve]).normalize(),ne*di));let Qe=0;f.set(0,0,0);for(let Ie=0;Ie<_r.length;Ie++){let at=te>0?_r[Ie].gL:_r[Ie].gR;!at||Z[Ie]<1e-4||(f.addScaledVector(at,Z[Ie]),Qe+=Z[Ie])}Qe&&r[G].slerp(p.setFromRotationMatrix(c.multiplyMatrices(yd(f,P),d[te>0?0:1])),_d(.35,1,Qe)),o[G]=!0}return F(B),R.wl=j,R.wr=ee,R}function F(q){for(let Q of h){if(o[Q]||t[Q]<0)continue;g(Q);let Z=/^Bip01_([LR])_Finger(\d)(\d?)$/.exec(i[Q].n);if(r[Q].copy(r[t[Q]]),Z){let Y=Z[1]==="L",se=+Z[2],B=Z[3]===""?0:+Z[3];if(se>0){let j=e[l(Z[1]+"_Finger"+se+"1")].clone().sub(e[l(Z[1]+"_Finger"+se)]).normalize(),ee=e[l(Z[1]+"_Finger4")].clone().sub(e[l(Z[1]+"_Finger1")]).normalize(),oe=ee.addScaledVector(j,-ee.dot(j)).normalize(),ge=(q*(B===0?62:B===1?78:48)+(se-2.5)*3*q)*di*(Y?1:-1);r[Q].multiply(new ft().setFromAxisAngle(oe,ge))}}}}function k(q,Q,Z){o.fill(!1);let Y=(se,B)=>{let j=l(se);se==="Pelvis"?a[j].copy(q):g(j),r[j].copy(B),o[j]=!0};Y("Pelvis",Q.Pelvis),["Spine","Spine1","Spine2"].forEach((se,B)=>Y(se,p.copy(Q.Pelvis).slerp(Q.Spine2,[.3,.7,1][B]))),Y("Neck",p.copy(Q.Spine2).slerp(Q.Head,.5)),Y("Head",Q.Head);for(let se of["L_","R_"]){Y(se+"Clavicle",Q.Spine2);for(let B of["UpperArm","Forearm","Hand","Thigh","Calf","Foot"])Y(se+B,Q[se+B])}F(Z)}let D=jt(1,1,1),H=new Ye,U=new Ye;return{solve:I,play:k,mats:q=>{for(let Q=0;Q<s;Q++)H.makeTranslation(-e[Q].x,-e[Q].y,-e[Q].z),U.compose(a[Q],r[Q],D).multiply(H),U.toArray(q,Q*16);return q},X:a,Q:r,rest:e,id:n,par:t,N:s,out:R}}var si=Object.fromEntries(fi.map((i,e)=>[i,e]));function Qm(i,e){e.fill(0);let t=1,n=i.brake;e[si.slide]=t*n,t*=1-n;let s=i.push;if(s>0){let p=(i.ph%1+1)%1,_=[.05,.3,.56,.8,1.05],f=0,m=p<.05?p+1:p;for(;f<3&&m>=_[f+1];)f++;let x=_d(0,1,(m-_[f])/(_[f+1]-_[f]));e[si["push"+f]]+=t*s*(1-x),e[si["push"+(f+1)%4]]+=t*s*x,t*=1-s}e[si.stand]=t*i.stand,t*=1-i.stand;let r=Math.min(1,Math.abs(i.lean)),a=i.lean>0?"R":"L",o=.6*r+.4*_d(0,1,r),l=i.tuck,c=1-Math.abs(2*l-1),h=Math.max(0,2*l-1),g=Math.max(0,1-2*l),d=i.deep||0,u=Math.min(1,Math.max(0,(i.drift||0)*(i.lean>0?1:-1)));return e[si.ride]=t*g*(1-o)*(1-i.busy),e[si.cross]=t*g*(1-o)*i.busy,e[si.half]=t*c*(1-o),e[si.tuck]=t*h*(1-o),e[si["half"+a]]=t*c*o,e[si["tuck"+a]]=t*h*o,e[si["carve"+a]]=t*g*o*(1-d),e[si["low"+a]]=t*g*o*d*(1-u),e[si["drift"+a]]=t*g*o*d*u,e}var yb=.13,ua=20,uu=32767,_b=1e4;function e0(i,e){let{cols:t,parts:n,list:s,shapes:r}=e,a={name:"",no:-1,hit:0,w:0,side:0,ahead:0,up:0,turn:Object.fromEntries(n.map(h=>[h,new ft])),board:{side:0,ahead:0,up:0,turn:new ft},shape:new Float32Array(r)},o=null;function l(h){let g=Math.abs(h.slip)>.3&&h.snow<.6,d=g?-h.fdir:h.fdir,u=(g?"H":"")+(d>0?"R":"L"),p=h.v+(Math.random()-.5)*3;return o=s[h.which]||s.filter(_=>_.kind===u).reduce((_,f)=>Math.abs(f.v-p)<Math.abs(_.v-p)?f:_),a.name=o.name,a.no=s.indexOf(o),a.hit=o.hit,c(0)}function c(h){let g=Ke(h*60,0,o.n-1.001),d=Math.floor(g),u=g-d,p=(o.row+d)*t,_=p+t,f=(b,M)=>(i[p+b]*(1-u)+i[_+b]*u)/M,m=(b,M)=>b.set(f(M,uu),f(M+1,uu),f(M+2,uu),f(M+3,uu)).normalize();a.w=it(0,yb,h),a.side=f(0,ua*100),a.up=f(1,ua),a.ahead=f(2,ua*100);let x=3;for(let b of n)m(a.turn[b],x),x+=4;a.board.side=f(x,ua*100),a.board.up=f(x+1,ua),a.board.ahead=f(x+2,ua*100),m(a.board.turn,x+3),x+=7;for(let b=0;b<r;b++)a.shape[b]=f(x+b,_b);return a}return{begin:l,read:c,now:a}}var Mb=[.0712,.0493,.0745,.0639,.0631,.0792,.077,.0835,.0739],bb=Uint8Array.from(atob("Md0ayf3vTVggL98eyffyTF0qLd4cx/ftSWIrKtcLwvjlQ2gnJs7zvvfjOW4nI8viv/ftK3MpIs/aw/X9HXUpIdPXxfUJDnYiH9fVxPcRAnccGdvYw/sV+3cVFOLdwwIY83cJE+zjwQkb53X1EvjlvQ8b13LeCA/ZtxIayWzL9jXHsBEcwmG95VjAqQchwjy43mfEpPgiyfO33lHNp+0Z2LW93Q3SteYO8JnE2sTV1OIADo7M3KXb9ODyJIjT5KHnCt7iLIbc76b2H9rXKYbl+r8GMNneFYPnAOcOPd75+oLhAQAKRecQ5YHVAQgKTe4d14HMARUWVPIszILD/yweW/I6w4W9/TgNXvNBvoi+ADLtXfU/vovEBxPjVvcxwpDPDNz7Svocy5vgDa8jPAEF1K3wCaQ8Mgr51bzzBrpGMRQKzLzgA9xNNBsnxLPK//BLNho7wqfB+PhAORZGxZ297gAsPxJKypq75AwUSBFLzpm73xX9UBBJ0pm+3Q70UAtF15vD4fMBRv8/253J59oROvI53J/N6tcXNus3257M6d0MMuk82p7H5OPzJ+xH2KK+4erjF/NO16m15PLhC/xL2q+z6vji/QY75Le67/jk4xAf9cPL8PXnyRkCBc3b7/Lpth7yC9Pg7fLrrB7sDN/h7fftqxvsDPjk7QLvrRjtDRTp7Q3xsw/uESjy7BbzuP/xGTj/6Rf1vvP2I0UP5xP3xfH5KE0b5w34zvT6J1Il6Qn50vj5JFYx7wr70fvxIlk99wr80PvmH1hC/QL91PrcG1NBAfT+3fjaFUw9A+b+6PrfEEc7Bd3/8APlDkQ7Btb/7xHlEEM8C9D/6h7cE0Q7FdD/6CLNFUQ4Itv/6CHAF0EyKfX/6hy7GDgpKRb+7Ba7GCwZKDH+8RDBFhsDJkH9+QTNFArtI0b7/fXcEv/dIEf6+uztEPvQHEr48e34Df7IFk726/D9CQLFCk306/L9AwjI/Ejx7fT7/RHQ80Du9fH7+hze7jjrBuP9+CLv7TDoGNAE+ib+7yfkG8UR/C0J8xzgFcMg/jYT9hHcFsQq/j0d9QrXH8Ms/0El8QjSIb8uAkQr6wjNFbouBkgx5AjIB7UuB0s23gfD/bErA0442ga++q0n/VE71wW5/qkm9FQ91QK1AqUm7FZA2fuwAqEk5FhC4fCs+58f21lC6+Oo8J0a0VhA8dml6ZoWx1g98tWi65UTwVg6+NOh8ZIQv1U4CNOl+pEJwE05H9S0BZL/xEI9MtTMC5PzyTc7Q9DjDJnk0DAuVs33BKrN4CkQaNMP+cm08iPsc+Eq8fyiAxvHeuhH7jmVEwulfd9g8WKMKPOQf8xw+HOGPtuHf7x48nmCSc6Ffrd73XyBSMqGd8J8xn6CPcuMZ9Z8uX+GLcuZTux8t36TG8CwO/p7unytDK3TLvp6wXjUC54JIvN3zHP2GZQ+GfJ2420RO41gDwN3CWQoXYl1/ix2O1c5aol86lByXkxKbI57311maEpSZZZy3GFPakhRWJ5m3F4xaD1HQqNZ21ggZSU/K6dO2FMdYws8Has+1EwVYPg9GLEp1D0EXOpAF7oY2R38UtlDF8YM4+gHNrdHFc0J7cMWDplIEc0L9ron+5ZEEMsP/7o1/qc8E9AQBrxAB8UzFtsLD8ZACdAtFeQBHecrCdEmEOX1KxATDN8fCODuNSYNC/YX/9juNycOBAMQ9dXwKRII/PsN6ePzDvX79OkR4f3z9OHh7tUb4BHw6dnD7MMg5xHr7N+6870V8v3f8/jHAMEH/ejQ/hvpD8n/BtnICzIQHtX5A9DEGTcXJuT389C5JzEAIvn74tapMybrGAsA1dmZOwndDwsC1eWRP+DPB/3+3QCdQsHB//T26RXIR6629fLr9yT7T5+t6vPmCDswV5Gm3vDmGVhbW4mkzeTpLWdwWYmkuNTrO2t5S5CmpMXmPGJ3Mpiml7fhMUhwE5+mk7LdGytk86iqkrvaBCRUz7i6lNbV9y1GrsndmfHO8S1Im9sPoP/P7xxfk/Y7pgLa7wxwkCdZqADy8A1zkFdrqv0J9RNvlGpxsPgW/xJcnHBzvPAdCw04pXByzOsiEAQLqnBw2esoEfrwrm9t3ekzEvDmsm1q3eE9E+nitGln2dVBEOXhtWFl1sxADOPjslZl1cg+BefvrEpn1sw+APQDqTVq2tY++goaqBdt2+A89RopqQJw1OU68Rotqv9yx+o16xAqqvxzuvYv3wYhqexysQUt1f8do85xrg0v0v0lmrRwsQox0gM4k6dwxAQ30hZRkaBv4wZBzi1kj5ps+hdOyD5sj5ZqADBXwUVvj5RlA0xctzJpkpReCGBerQZOmpRTEmlep+cDqpdIHWtYo+S41aM0ImpIofOWFMMUH2syov+INgTxDW4YpgSEPz/a9HH6rAaEQlrS4HPdtgaFRWTP1HTIwgaHRmfF03O3zACJQGmz3XKp0/aNMmWe93Ce3e6SIVmTGm6Z7OaYEkSRPWuW/uCjBjCQWGiVCduxAB2RZWKSD9zD+gqTaVOQGeDV8P2XaTGSKunn6e2gavWWPvX/9NGvaLmeVAAcD7XKZJuraAkxLarvXZK6cg47SLAJVo/HeA9DXr4QTY/PewxIac4SQ5DSfQdLbeYVOpLQfgFNcQgaOJfNfv1QdR8hQaDGffpSeiYqU6q9ffdQfSQ3Y7azfPRMfiFHbMeqe/NIfR5Rbt6id/RHfBpVavOdbvVGehRRYQOiXfZCcw5GURC4Qfg3ZQsyLhLuGfglVA0eBgYn9PIXQw4R9PA33OYTMgsN9+Aw09gWJAcRBN4e1socGwceCtcH3r0mGQouCMHx6rQyHQ46/ane+7A5IxU875rQDbE7KR4025TJHbc8LCYoyJDEKsBALy0fvo6/M8dHMTQVvIy6NspOMj0Kwou2NMlRM0QAy4q0LMhQMUD91oq1GslKLS0A6Iu7/co+KwUHApDJ3csoLdkOFZnZw8kOM78OIKTlssX2N7IFJrXupcHdO6z5Kdb6oMHDQaXwLP8CocauSJ7kNiIAqtCjTJnUTT32vtueTJrJZlfp3eGcSp/HdGne/eWbSKzNeXDWI+WdQsnYfHLRSeKjPPnhfnXLXduvOCbff3fHZtO7NULafnfFZcnEMFndfXfGW73MK2noe3fOR7bTJXDseXjbMrbaG3PheHjpJLzgDHXXdnjzGMXl+3bScHf8DNLq7XfQY3UIA93s5HXPVHMZ/Obq3nDNQHEq9/Pm3mPLHm419AXi4UrI92c49BPo5x7F3Vo2+xf27+3CzE43AhQC9s2/vkg6AxIE+7y7tEg8/BAA/7m4skg69Q/9A7+0tEI47wz8CMmwuDY25Qn+D9GtvS412wX+GNOpwzE42gD8Ic2myEE83vr4KcKjzlo/5vbwL7mg1GpB7PTlMLef3G0+8PLdLryk4mw69O7bKMXD3mg2+OvgIMoA0mYz/uvoGsUpwmcxBO/sFLs6s2otC/bvC7VGq2spEgDz/rJTqWslGgv68a9ermkjIRcE5qxjuGUiJCYO2rNfyGIgHjQS0sRY3GEcED8Q0N1O7l8T/kQH0PpF/FcF7Eb70BlDCiry2kLw0jRIF9vfyDzo1kRSHq7QujXj3ExaHp7Ery3d3kZgE5y9qybY2TdkAp65qiDVziZi8aC9rxrTwhxa4J7FtxTRvRhO0pfTwgvTvhFCyJDkzwTZxP80wI3x3gPly+Qot4377Qb11MsirJEC8gwH3b4hppYH7RAU7L8nrZ0D4g4aA8Mxu6b42QIgIsQ+zLrq1O4pPsFE2t7e098wUbU+5AXc2NoxXqg07x7g39otYKA0/B3q59wlWpxEDA72698bRZtYIPwB7OYSJJtjNPQM6/QG/qBkP/EY5gj54axfRu4i3hvs0sBRSuwq1S3dxtY4Te8v0EHNvvsfTv8u0lDCvCsSTxQp2Vi+vkoITiMj5F3Av1f4TSoi7GHBwVvnTDEs7GS8xV7ZSjs55mazzl/ORURD3Waq3WG/Q0FH12Sm7mWtRyZI1V2oAmmeTANK2FWuHWqZS/JJ4E64OmibQvRF60TFTmGlLQA/9zbUWFGzDQo5AybbWT3B7QYqDAnaWTTT3vgSGN7dWjPt3+r4J8TuWi4N5uTnMsYJXCQu6ujfNtYdYCFK5vPaOeojZyde3QDZOf4kbjFt2AbcNg4ocjtz3ATiMRgvbj5v5P/kKhw3ZUBl6v3mIhs9V0ZV7P/wFRZFRk1C7QH/BwtQOU838wENAP5aMkw7/QgU/fVhL0NJBh0b++9jKz1NDC8h9ehgGD8nDysm8OJZ+EfeDRIo8d1U4FCzAOsm+dtU21Oj9MkgA9xW5E6d7rwZC+ZT7ESZ7b4YD/pJ7j2Z9s8bDxI27DmaBeYcChsk6jObGPkbAQQa6CedKP8b+egX4w+fLvIf+OIX3+ygLuIk+vMX38iiKN0o/BkX4LWjIeIp+zQR3bOlGuYp8TD71rSmE+Mn5h3fza2nDdYl4wbNyKKoCMUk5/LCyZypAbol7OW6zZup9Lcr7du0z52p5b407tevzaKp3sY97terwqup19NG6tuosbqox/JP3+SopNartSdTyvCrnvu7q0xVt/i0nxb7p1lTsvvDpSVNpV9NufzWry5up2RBxP3ouzV4qWYwzv31x0N6sl8d2Pf8zU96zU4G5/P/xVZ1Ay7v9+8BuVhiOQ3hA+UEslEeV/DcEOIJrkjQZtfaHO0Rq0GsbcvWJAkcqDudc8bTLSEkqDCYeMbQNyclqSGWfMnLPh4iqwuWfs7DQBEVsPiXf9O8Pg7/uv+ef9q3OBfmyB+0fuG0LRfT30bied+zHPvQ+l0ScNe0BsrVGWQ7X86276bhOmVUTca53ZfuV2VTNbu81pj2aWdIHLHA1pz6b2tIDKrE15z+c29S/aPK15wFeG9Y6ZrQ3KkNe2dZ1pLZ5M4QfFRWy43l6AMKez9SyYrx5Sz+ejdN0or020PkdzVD5Y3wzFO8cTUwBJbou1yZbDgcJKLfrF+IazgQPq/WoGCDbi8LUMXPmV+BchELWfTJl16CdegLXjDEll2EdcsJX1O8lVeIc78KWmevlUyRbbgTTnKhljWiZqkcQXiYmRa+W5QcOHuUov3lSogVMHyVtOkSMYgIJHyn3dcyGo37GH3LE8hFBZTxDX36RLtW8pzw+HwmZq9m66MB1nhHdahz7KsguWxafad877Aypldif6t/77Mwm09of7F+6rMdl1Nofbh75LEImFJje7524LT9nUpaeMJx2b//pkBOdMdp0dYMtzdAatNfzPMb0SwyWulSygUm6hItSgFCygwu/egwQQ8xzAYwC8g2OBYa0fovE7o6LhsD2vgpFLw5JBP64QgjEcwyGwAC4SEeCuUnFesT3SwVAvMbD94a2iQJ+PASCtwN1xoE7eoMBt8B1BcP5+gHCegH1RQe6OkGEu4V3Aon7OMJHO8b5AIs79YLIvAa5wcv8s4NJfEW5RQw9dMOJfMW3h4v9uYNJPUW1Rwo9QQMIPwR0gwe9B8JGgYJ1Poa9SYFFQwE2+gf+Bj+Fg0H5tQh+AX5GQ4L9M4X8ff4HQsO/9UH5vP3IAUQB9/52vz0IvcQDt/tzgvuIuUKFdbcxR/qIdb5GsfIwjjqHc3lIba5x1HtEsbYK6evzmX2BcTNMp2k1HEE/cbCMJqa2XUY/My5K5qW6HMn+dOxMpmYA3As8NSsRZieHWwo59GqW5q2M2Uf5cmyZqTqSVkQ58LFXcI+XjwD6b7qRvl0bBQA674XKTN9b/AF7MUyEFt/b9gK7tU6+HJ/bcsI8OU25n5+bcYC9Oou3n97bsIBAeQl3Hl5bL4DE+Ec4Gx2Y7kEGekT6FpxV7YHEfwO70FmUr4KBg8P9StYVc8L/xsQ/SZHV+QC7iILBC47Uu7x1CYBBT02QuPkvyn0/0U3K9XntC7k9z8+EN/2tzTY8y9O9v4IwTjU7hxf6hwUzDXe5Apm5y4Y0i3v3Ptl5TUZ1SYC2u1Y5jUb2CMN3uEd9zIZ3SAP4NTOFzYU6BsN38SuLEMR9BQJ4LylMU4Q/RAG3cemNEgMBgcE1uisOzYFFvkAzxG3QhX4KOz8yi2/SebrMuH5yT/BTLrfNNf7yErFS6nSNM3+ykXQRLXMM8L8zzXtNdPRML334B0XEP/kKcf1+Qsw3yn+H9v+Ag42yD0PFu4L+SA1yjgOE/gP8ywq2w4EGQEV/SQZ4+P/HBwiEwYO2uUCEzotIeQN1AIB/k41HNIL2CH441U9CND/3yfvz1dE7d/q5iLqx1lJ3PrP6Rvpwl5J1xS86RTmvmVG1yC36xbgwmg91By36Brcz2YxyAaz2BrZ4WMiu/CuyhPX8WAVtOmsyQvT914Usuyu0QTR9lwbsO+x3fzV71kmruu15/Hf51QwreG46OTt5U00rNm84tj65UczqtG/1tL+50Mtqc7CytP960ElqtvFxtX/80EZrPfIyNIEAD8NsAvLy8oDCzoEtgrNy8f5DDT3w//PydDqAS3r2/jUyuTh9SXt9vrZz/nk7B37CAHS0wXw5hkEDQbK1Qn25B8BDf3F1Ajk5inxCum+0APV8jTe/NyzyvnaAz/U4tSqx+jmEk3Qxdekx9jtIVvPseSfys/sMWbQqP2dx8rmRGnRpBmeub7eWWjVoCyfqbbTaWbenDafo7XJcmTvmT2gobfAdmAJmUegm7O6eVgnnFKglKS2e0VKolqfkJexfCNmsF6fkZWwfPtyxV2elJ+we9543ladmbWveMh39FGcoc2rdLF0/1KbreCoa51rAlaawe6oW45bAFWb4vqvRIpE/0yfAAi9KIwwATCyDxbTBZUhA/nYHiXz46ISAMEEODkawbP1+KYbTko8pcPN8aIdWlBMmMuy66EbX0hTk8+n4ZodYjRXktmm2ZUiYx9Xlvin2JskXhBRoCGr3K4fVQNGsDOz5MkSSgE1xSW/7OkHPRIb4P/N7w4GLiX9/c3d7ykHICjwFrfw8TMBFBz2J7wA+yz+AA4KLMkHDRz74vUeJ9YBIAf7wccqGeDyK/EEraAtA+bfKOsRqJEm6O7OGvgdrJEc1frHBwYdvKUU0AzR+QIX1M0Q0h3i+NsO4vcL1iLu/rYF4hAH3R71Aa/93BsH5Bn2/7Ty3ScK5hf1+bnk5jAO5Bbx8rrY8DIT4Rju6bvM8i4Y4x/u4sS+6y8Z6ifw4de05zoQ8C304+mt7UUG6C705Pin/k0E1yzu5g+iElQGzSjl7S+gGlsE0CPZ9kOiFlz+2B3QAT+wDlP74x7SDi3NCD358CPcGxcEAhD0/yXuIgMp/OHnECX8JvAu+tbUIycBK9wr9uPJNCr6MM0k6/nIPi/uNcsZ3QvPQzfsN9AQ0Q/YSUL1NdcTywfkTE4L"),i=>i.charCodeAt(0)),bd=new Int8Array(bb.buffer),hu=bd.length/9;function t0(i,e){let t=(i*20%hu+hu)%hu,n=Math.floor(t),s=t-n,r=s*s*(3-2*s)*.5+s*.5;for(let a=0;a<9;a++)e[a]=(bd[n*9+a]*(1-r)+bd[(n+1)%hu*9+a]*r)*Mb[a];return e}var n0=yt+`
attribute float aLap; varying vec3 vW,vP,vN; varying float vLap;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main(){ vP=position; vN=normal; vLap=aLap;
#ifdef IZ
 vSv=aSv;
#endif
 vec3 p=warpP(position); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,i0=yt+wo+`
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
  // layered basalt: the old lava flows lie level, and their broken edges stand out of the snow as dark bands; below them scree and single crags
  float lay=P.y+(fbm(P.xz*.0011)-.5)*70., al=mix(P.x,P.z,smoothstep(.35,.65,hx)); vec4 b1=N2(vec2(al*.0016,lay*.0100)), b2=N2(vec2(al*.0061+.3,lay*.034)); float edge=b1.g*.50+b2.b*.34+N2(P.xz*.019).b*.16;
  float grit=(.77-r1.r)*.42+(.77-r2.r)*.40+(fine-.5)*.10;   // broken edges: snow lies on every ledge, so a band is never one plain patch
  float crag=smoothstep(.545,.600,edge+grit+vLap*.004)*smoothstep(.045,.13,slope+.04*(mid-.5)), stone=smoothstep(.555,.615,N2(P.xz*.0125).b*.50+N2(P.xz*.034+.4).b*.30+N2(P.xz*.09+.7).b*.20+grit*.5)*smoothstep(.025,.09,slope)*.9;
  bare=max(bare,max(crag,stone));
  float carve=N2(vec2(al*.0075,lay*.085)).b*.55+N2(vec2(al*.026,lay*.27+.2)).b*.45;   // drifts and hollows that follow the slope
  vec3 snow=domeLight(nn,.82+.18*r1.b)*(.94+.12*big)*mix(1.,max(.40+1.18*carve,.3),smoothstep(.008,.04,slope))*mix(vec3(.90,1.,1.115),vec3(.69,.83,1.00),smoothstep(.015,.09,slope)), rock=mix(vec3(.070,.077,.094),vec3(.115,.100,.084),smoothstep(.40,.8,big))*(.45+1.0*r2.r)*domeLight(n,.8);   // grey basalt, and the ochre of old lava and withered grass
  vec3 c=mix(snow,rock,bare*.92);
  float glint=pow(max(dot(reflect(-V,nn),uSun),0.),70.); c+=uSunC*gSun*glint*.16*(1.-bare);                   // snow glints towards the sun: a narrow path under it
  gl_FragColor=vec4(atmos(c,vW,real),1.); }
#else
void main(){ vec3 n=normalize(vN); vec3 P=vP; float real=length(P-vec3(0.)); float slope=1.-n.y;
  float big=fbm(P.xz*.0021), mid=fbm(P.xz*.0093+.2);
  float hx=abs(n.x)/(abs(n.x)+abs(n.z)+1e-3); vec2 a=vec2(P.z,-P.y*1.05), b=vec2(P.x,-P.y*1.05); 
  vec3 r1=mix(R(b/82.),R(a/82.+.37),smoothstep(.35,.65,hx)), r2=mix(R(b/31.+.2),R(a/31.),smoothstep(.35,.65,hx)); vec3 rt=R(P.xz/56.); { float top=smoothstep(.17,.05,slope); r1=mix(r1,R(P.xz/82.+.11),top); r2=mix(r2,R(P.xz/31.+.43),top); }   // gentle ground is seen from above: painted from the side, its texture would smear down the slope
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
    float e=(N2(P.xz*.0016+P.y*.003).r-.5)*.30; float w=smoothstep(.0,.20,uv.x+e*.6*step(uv.x,.5))*smoothstep(1.,.80,uv.x+e*.6*step(.5,uv.x))*yv*smoothstep(.0,.03,uv.y)*rg*smoothstep(.02,.11,dot(n,-normalize(q))); if(uv.x<=0.||uv.x>=1.||uv.y<=0.) w=0.;   // only on what faced the camera: on land seen edge-on the picture would smear
    c=mix(c,texture(uPhoto,clamp(uv,.002,.998)).rgb,w); }
  vec3 dir=normalize(vW-uCam); vec3 col=atmos(c,vW,real*.8);
  if(uAtm.w>0.){ float el=asin(dir.y); float hide=smoothstep(1500.,2700.,real)*smoothstep(.030,.075,el+(fbm(vec2(atan(dir.x,-dir.z)*2.,el*5.))-.5)*.04); col=mix(col,skyCol(dir),sat(hide)*uAtm.w); }
  gl_FragColor=vec4(OUT(col),1.); }
#endif
`,wd="precision highp isampler2DArray;"+yt+`
in float aMat; in vec4 aSI,aSW; uniform isampler2DArray tD,tF; uniform sampler2DArray tS; uniform sampler2D tB; uniform int uK[12]; uniform vec2 uWk[12]; uniform vec2 uFl; uniform int uNG,uFF; uniform float uDS; uniform vec4 uCa[12],uCb[12]; uniform float uRip;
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
 // the wind runs over the cloth in small waves: over sleeves, hem and hood of the jacket, over the trousers below the knee
 if(id<uNG&&uRip>0.){ float lo=vM<.5?max(smoothstep(28.,50.,abs(position.x)),smoothstep(116.,98.,position.y))*.9+.1:(vM<1.5?.75:smoothstep(66.,30.,position.y)); vec3 k1=vec3(.31,.52,-.24),k2=vec3(-.43,.38,.47); float p1=dot(position,k1)+uTime*47.,p2=dot(position,k2)+uTime*61.+sin(position.y*.21+uTime*9.)*1.3, A=uRip*lo; n=normalize(n); d+=n*(A*(.6*sin(p1)+.4*sin(p2))); vec3 gr=(k1*cos(p1)*.6+k2*cos(p2)*.4)*A; n-=(gr-n*dot(gr,n)); }
 P+=qr(q,d); n=qr(q,n);
 // tumbling, up and down change all the time: how open a point is comes with the shape and from where his limbs are now, what it sees there - sky, or the ground darkened by himself - follows from where it faces
 if(open>0.){ vec3 u=normalize(n),x=P*.01; float y=.5+.5*u.y;
  if(aMat<6.5) for(int i=0;i<11;i++){ vec3 a=uCa[i].xyz,b=uCb[i].xyz-a,e=a+b*clamp(dot(x-a,b)/dot(b,b),0.,1.)-x; float l=dot(e,e); open*=max(.02,1.-1.2*max(0.,dot(e,u))*inversesqrt(l)*min(1.,uCa[i].w*uCa[i].w/l)); }
  sg+=min(open*1.5,1.)*vec2(y,(1.-y)*mix(.22,1.,smoothstep(0.,70.,P.y))); }
 vSG=max(sg,0.); vN=mat3(modelMatrix)*n; vec4 w=modelMatrix*vec4(P,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,s0=yt+nu+`
in vec2 vUv; in vec3 vN,vW,vL; in vec2 vSG; flat in float vM; out vec4 oC;
uniform sampler2D aA,aN,bA,bN,uIrr,uGls; uniform vec3 uGc; uniform float uSnowy,uAir,uCaked; uniform vec4 uTint;
// vM, the material: 0 jacket, 1 hood, 2 trousers, 3 skin, 4 cap, 5 socks and gloves, 6 shoes, 7 deck, 8 trucks, 9 wheels
vec2 llUV(vec3 d) { return vec2(atan(d.x, -d.z) / (2. * PI) + .5, asin(clamp(d.y, -1., 1.)) / PI + .5); }
#ifdef LIT
uniform sampler2D tShadow; uniform mat4 uShM; uniform vec4 uSh;
// does the sun reach this point, or does he stand in his own light: the picture the sun has of him, read eight times round the point
float ownShadow(vec3 g) {
  vec3 p = (uShM * vec4(vW + g * .016, 1.)).xyz * .5 + .5; if (min(p.x, p.y) < .002 || max(p.x, p.y) > .998) return 1.;
  float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2832, s = 0.; mat2 m = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < 8; i++) { float r = sqrt((float(i) + .5) / 8.), t = float(i) * 2.39996; s += step(p.z - .0005, texture(tShadow, p.xy + m * vec2(cos(t), sin(t)) * (r * .011 / uSh.y)).r); }
  return s / 8.;
}
#endif
// sunlight mirrored by a rough surface (GGX), against sunlight on snow = 1
float glossy(vec3 n, vec3 V, vec3 L, float ro) {
  vec3 h = normalize(V + L); float a = ro * ro, nh = sat(dot(n, h)), nl = sat(dot(n, L)), nv = sat(dot(n, V)) + .02, k = a * .5, d = nh * nh * (a * a - 1.) + 1.;
  return (.04 + .96 * pow(1. - sat(dot(V, h)), 5.)) * a * a / (d * d) * nl / ((nl * (1. - k) + k) * (nv * (1. - k) + k) * 4.);
}
void main() {
  // where two blended poses make cloth layers cross, the inner side and the covered parts step back a little, so no holes show
  float zv = 1. / gl_FragCoord.w, push = vM < 2.5 ? (gl_FrontFacing ? 0. : .055) + (1. - smoothstep(.02, .20, vSG.x + vSG.y)) * .022 : 0.; gl_FragDepth = gl_FragCoord.z + .12 * (1. / zv - 1. / (zv + push));
  bool A = vM < 2.5; float bk = gl_FrontFacing ? 1. : -1.; vec3 ng = normalize(vN) * bk, n = ng, nm = A ? texture(aN, vUv).rgb : texture(bN, vUv).rgb, al = lin(A ? texture(aA, vUv).rgb : texture(bA, vUv).rgb); float ro = nm.b; if (vM > 6.5 && vM < 7.5) ro = mix(ro, 1., smoothstep(.4, .8, ng.y)); // the grip tape on the deck is matt
  // under the open sky the dark denim and the wool cap need a little more light to be seen at all; in the sun they stay dark
#ifdef LIT
  const float dark = .8;
#else
  const float dark = 1.;
#endif
  al *= vM < 1.5 ? vec3(1.0, .70, .70) : (vM < 2.5 ? vec3(1.32, 1.34, 1.38) * dark : (vM > 3.5 && vM < 4.5 ? vec3(1.35 * dark) : (vM > 5.5 && vM < 6.5 ? vec3(1.15) : vec3(1.)))); if (uTint.a > 0. && vM < 1.5) al = mix(al, uTint.rgb * al.r, uTint.a);
  vec2 m = (nm.rg * 2. - 1.) * (A ? 1.15 : 1.);
  { vec3 dp1 = dFdx(vW), dp2 = dFdy(vW); vec2 du1 = dFdx(vUv), du2 = dFdy(vUv); vec3 p2 = cross(dp2, n), p1 = cross(n, dp1), T = p2 * du1.x + p1 * du2.x, B = p2 * du1.y + p1 * du2.y; float iv = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20)); n = normalize(T * iv * m.x - B * iv * m.y + n * sqrt(max(.05, 1. - dot(m, m)))); }
  vec3 V = normalize(uCam - vW); if (dot(n, V) < .02) n = normalize(n + V * (.02 - dot(n, V)));
  // how much of the sky and of the ground this point sees: traced beforehand for the pose; the folds of the normal map share it out anew
  float S = vSG.x, G = vSG.y; { float t = S + G, k = vM > 5.5 ? 1.25 : pow(t, .55) * 1.02; S *= k; G *= k; if (vM > 5.5) { S = S * 1.2 + .04; G = G * 1.25 + .07; } if (vM > 8.5) G += .05; } if (bk < 0.) { bool leg = vM > 1.5 && vM < 2.5; S *= leg ? .45 : .30; G *= leg ? .80 : .45; }
  float occ = sat(1. - S - G), up = n.y - ng.y, s = S * max(0., 1. + up * 1.05), g = G * max(0., 1. - up * .95);
  // the sky is not the same all round: warm towards the low sun, blue behind. Its light by the way the cloth faces, against what falls on the open ground
  vec3 flat_ = max(texture(uIrr, vec2(.5, .97)).rgb, vec3(1e-4)), dir = texture(uIrr, llUV(n)).rgb / flat_; dir = mix(vec3(dot(dir, vec3(.3, .6, .1))), dir, .8);
  float rough = mix(.34, .85, ro); { vec3 u = dFdx(ng), v = dFdy(ng); rough = sqrt(sqrt(min(1., rough * rough * rough * rough + min(1.2 * (dot(u, u) + dot(v, v)), .30)))); } // where the surface turns within a single pixel the sun's mirror image spreads out: no glints one pixel wide
  vec3 r = reflect(-V, n), gr = uGc, sky, L, env = texture(uGls, llUV(normalize(vec3(r.x, max(r.y, .03), r.z)))).rgb;
#ifdef LIT
  sky = uSkyC * 1.3 * dir; float nl = max(dot(n, uSun), 0.), open = uSunK * ownShadow(ng) * smoothstep(-.06, .10, dot(ng, uSun)), rim = pow(1. - sat(dot(ng, V)), 3.) * sat(dot(-V, uSun));
  vec3 sun = uSunC * 1.18; L = sky * s + gr * g * .80 + sun * (nl * open + (vM < 1.5 ? .06 : vM > 3.5 && vM < 5.5 ? .10 : .02) * rim * uSunK * smoothstep(0., .3, S)); // the last: light that comes through the edge of the padded cloth
#else
  sky = lin(mix(uSkyLow, uSkyTop, .45)) * dir; float key = pow(sat(dot(n, normalize(uSun + vec3(-.55, -.15, .25))) * .66 + .34), 2.);
  L = sky * s * .92 + gr * g * .66 + lin(uLit) * key * .74 * smoothstep(.02, .50, S);
#endif
  vec3 bounce = mix(sky, gr, .5) * occ * .55, c = al * (L + bounce * (al * 1.6 + .05));
  // mirrored light: glossy shell fabric, wheels, trucks; soft fuzz on wool and denim
  float metal = vM > 7.5 && vM < 8.5 ? 1. : 0., nv = mix(sat(dot(ng, V)), sat(dot(n, V)), vM < 2.5 ? .35 : .6), rs = mix(.18, .75, ro); env = mix(gr * .62, env, smoothstep(-rs, rs, r.y + .05));
  float F = (.035 + .62 * pow(1. - nv, 5.) * (1. - ro * .85)) * (vM > 6.5 && vM < 7.5 ? 1. - .7 * smoothstep(.4, .8, ng.y) : 1.), so = sat((S + G) * 1.35 - .12); so *= so * (1. - .75 * smoothstep(.18, .55, length(m)));
  c += env * so * mix(vec3(F * (1.25 - ro * .75) * (vM < 1.5 ? 1.55 : 1.)), al * 1.35, metal); c *= 1. - metal * .45;
#ifdef LIT
  c += sun * open * min(glossy(n, V, uSun, rough), uAir > 0. ? 1. : 2.) * mix(vM < 1.5 ? 1.1 : vM > 6.5 && vM < 7.5 && ng.y > .6 ? .15 : .8, 1.6, metal);
#else
  c += lin(uLit) * so * pow(sat(dot(r, uSun)), mix(26., 3., ro)) * .35 * mix(vec3(F * (1.25 - ro * .75) * (vM < 1.5 ? 1.55 : 1.)), al * 1.35, metal);
#endif
  float fz = vM < 2.5 && vM > 1.5 ? .10 : (vM > 3.5 && vM < 5.5 ? .12 : .03); c += mix(gr, sky, .5) * (al * .6 + .02) * pow(1. - nv, 2.5) * fz * 4. * (S + G);
  // a few flakes that settled on hood, shoulders and cap
  float up2 = smoothstep(.70, .98, ng.y) * smoothstep(.34, .52, S); vec3 q = vL * .55; float f1 = N2(q.xz * .021 + q.y * .013).b, f2 = N2(q.xz * .36 + q.yx * .29).g, f3 = N2(q.zx * .93 + q.yz * .61).r;
  float sn = smoothstep(.60, .86, f1 * .34 + f2 * .36 + f3 * .36 + uSnowy * .08) * up2 * uSnowy * step(vM, 4.5) * step(.5, abs(vM - 3.));
  // after a fall the snow he rolled in sticks to him in patches, and the wind of the ride takes it off again
  if (uCaked > 0. && vM < 6.5) { float th = .74 - .19 * sqrt(uCaked), h = (N2(q.xy * .028).b + N2(q.zy * .031 + .4).b) * .23 + N2(vec2(q.x * .8 + q.y * .6, q.y * .8 - q.x * .6) * .075 + q.z * vec2(.053, .031)).b * .54 + (ng.y + .2) * .02;
    sn = max(sn, (smoothstep(th, th + .06, h) * 1.5 + smoothstep(th - .10, th + .05, h) * .35) * smoothstep(0., .08, uCaked) * (vM > 2.5 && vM < 3.5 ? .4 : 1.)); }
#ifdef LIT
  c = mix(c, .85 * (sky * S * 1.2 + gr * G + sun * nl * open), sn * .55);
#else
  c = mix(c, (sky * S * 1.2 + gr * G) * .80, sn * .55);
#endif
  vec4 low = before(vW); c = c * low.a + low.rgb; // the snow that streams past his feet
  if (uAir > 0.) c = FIN(c, vW, length(vW - uCam)); // anybody but the one the camera follows stands in the haze like the land around him
  oC = vec4(max(c, 0.), 1.);
}`,r0=yt+"uniform float uHalf; out vec2 vP; void main(){ vP=position.xz*uHalf; vec4 w=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }",a0=`precision highp float; precision highp sampler2DArray; in vec2 vP; out vec4 oC;
uniform sampler2DArray tG; uniform int uK[12], uFF; uniform vec2 uWk[12]; uniform vec4 uCa[12], uCb[12]; uniform float uHalf, uGR, uA;
float free(vec3 p) { float o = 1.; for (int i = 0; i < 12; i++) { vec3 a = uCa[i].xyz, b = uCb[i].xyz - a; float r = uCa[i].w, h = clamp(dot(p - a, b) / dot(b, b), 0., 1.); vec3 d = a + b * h - p; float l = length(d), k = clamp(1. - max(0., d.y) * r * r / (l * l * l), 0., 1.); o *= k * sqrt(k); } return o; }
// share of the sky a level plate hides from a point under it: one corner of the sum
float corner(vec2 q) { vec2 r = inversesqrt(1. + q * q); return (q.x * r.x * atan(q.y * r.x) + q.y * r.y * atan(q.x * r.y)) * .15915494; }
// close to the ground the stored shadow is too coarse: the deck as a plate, the four wheels as balls
float under(vec2 p) {
  vec3 a = uCa[11].xyz, b = uCb[11].xyz, m = (a + b) * .5; vec2 z = normalize(a.xz - b.xz), q = p - m.xz, l = vec2(dot(q, vec2(z.y, -z.x)), dot(q, z)); float h = max(m.y - .012, .02);
  vec2 u = (vec2(.112, .50) - l) / h, v = (vec2(-.112, -.50) - l) / h; float o = 1. - clamp(corner(u) - corner(vec2(v.x, u.y)) - corner(vec2(u.x, v.y)) + corner(v), 0., 1.);
  float up = smoothstep(.34, .16, m.y); for (int i = 0; i < 4; i++) { vec3 d = vec3((i & 1) == 0 ? .098 : -.098, .034, (i & 2) == 0 ? .37 : -.37) - vec3(l.x, 0., l.y); float r2 = .036 * .036 / dot(d, d); o *= 1. - up * min(.97, 1.15 * r2 * d.y / length(d)); }
  return o; }
void main() {
  float g = 0., f = 0.; vec2 u = vP / (2. * uGR) + .5; for (int i = 0; i < 12; i++) { if (uWk[i] == vec2(0.)) break; float w = (uWk[i].x + uWk[i].y) * .5; if (uK[i] < uFF) g += texture(tG, vec3(u, float(uK[i]))).r * w; else f += w; }
  if (f > 0.) g += f * free(vec3(vP.x, 0., vP.y)); g = clamp(min(g, under(vP) * mix(1., g, .35)), 0., 1.);
  float e = max(abs(vP.x), abs(vP.y)) / uHalf, a = (1. - pow(g, .85)) * smoothstep(1., .72, e) * uA; oC = vec4(vec3(.0001, .0002, .0003) * a, a); }`,Co=yt+"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Lo=yt+`varying vec3 vW; void main(){ float D=length(vW-uCam); float a=.45*exp(-D*uAtm.y*.09)*smoothstep(420.,120.,D); 
#ifdef LIT
#ifdef H3
 a*=.62*smoothstep(330.,60.,D);
#endif
 gl_FragColor=vec4(.10,.11,.13,min(1.,a*1.3));
#else
 gl_FragColor=vec4(OUT(vec3(.50,.56,.63)),a);
#endif
 }`,o0=yt+"varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uTime*5.+uv.x*9.)*.07*(1.-abs(uv.x*2.-1.)); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",l0=yt+`varying vec2 vUv; varying vec3 vW; uniform sampler2D uFl; void main(){ vec3 c=texture(uFl,vUv).rgb*(.86+.10*sin(uTime*5.+vUv.x*9.+.8)); 
#ifdef LIT
 gl_FragColor=vec4(atmos(lin(c)*(uSkyC*2.6+uSunC*uSunK*.30),vW,length(vW-uCam)),0.);   // the low sun shines through the cloth
#else
 gl_FragColor=vec4(OUT(atmos(c*mix(vec3(1.),uCloud*1.1,.4),vW,length(vW-uCam))),1.);
#endif
 }`;var Gi=(i=0,e=0,t=0)=>new X(i,e,t),Ei=Math.PI/180,du=12,Sb={int8:Int8Array,uint8:Uint8Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array};async function Eb(i){let e=new Uint8Array(await new Response(new Blob([await Vi("sk.gz")]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t={},n=0;for(let[s,[r,a]]of Object.entries(i)){let o=Sb[r],l=o.BYTES_PER_ELEMENT,c=a[0],h=a.slice(1).reduce((d,u)=>d*u,1),g=new o(c*h);for(let d=0;d<h;d++,n+=c*l){let u=n+c,p=u+c,_=p+c,f=0;if(l===1)for(let m=0,x=d;m<c;m++,x+=h)g[x]=f=f+e[n+m]|0;else if(l===2)for(let m=0,x=d;m<c;m++,x+=h)g[x]=f=f+(e[n+m]|e[u+m]<<8)|0;else for(let m=0,x=d;m<c;m++,x+=h)g[x]=f=f+(e[n+m]|e[u+m]<<8|e[p+m]<<16|e[_+m]<<24)|0}t[s]=g}return t}function Sd(i,e,{order:t,from:n}){let s=t.length;for(let r of t){let[a,o=a]=n[r];if(a!==void 0)for(let l=0;l<i.length;l+=s*e)for(let c=0;c<e;c++)i[l+r*e+c]+=i[l+a*e+c]+i[l+o*e+c]>>1}}function Tb(i,e){let t=new Float32Array(e*3);for(let n=0;n<e;n++){let s=i[n*2]/127,r=i[n*2+1]/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let l=(1-Math.abs(r))*(s>=0?1:-1),c=(1-Math.abs(s))*(r>=0?1:-1);s=l,r=c}let o=Math.hypot(s,r,a);t.set([s/o,r/o,a/o],n*3)}return t}function fu(i,e,t,n,s){let r=new sr(i,e,t,n);return Object.assign(r,{minFilter:wt,magFilter:wt,generateMipmaps:!1,unpackAlignment:1},s),r.needsUpdate=!0,r.onUpdate=()=>r.image.data=null,r}async function c0(i,e){let t=await hs("sk.json"),n=await Eb(t.parts),s=t.n,r=t.ng,a=t.keys.length,o=a-t.falls.shapes;Sd(n.d,3,t),Sd(n.dn,2,t),Sd(n.sg,2,t);let l=new St,c=(D,H,U,J)=>l.setAttribute(D,new At(H,U,J));c("position",Float32Array.from(n.pos,D=>D/150),3),c("normal",Tb(n.nor,s),3),c("uv",n.uv,2,!0),c("aMat",Float32Array.from(n.mat),1),c("aSI",Float32Array.from(n.si),4),c("aSW",n.sw,4,!0),l.setIndex(new At(n.idx,1));let h=1024,g=Math.ceil(r/h),d=Math.ceil(s/h),u=new Int16Array(h*g*a*4),p=new Uint8Array(h*d*a*2),_=new Int8Array(h*g*4*4);for(let D=0;D<a;D++){for(let H=0,U=D*h*g*4;H<r;H++,U+=4){let J=H*a+D;u[U]=n.d[J*3],u[U+1]=n.d[J*3+1],u[U+2]=n.d[J*3+2],u[U+3]=n.dn[J*2]*2+128|n.dn[J*2+1]*2+128<<8}for(let H=0,U=D*h*d*2;H<s;H++,U+=2){let J=H*a+D;p[U]=n.sg[J*2]*5.1,p[U+1]=n.sg[J*2+1]*5.1}}for(let D=0;D<4;D++)for(let H=0;H<r;H++)for(let U=0;U<3;U++)_[(D*h*g+H)*4+U]=n.fl[H*12+D*3+U];let f=fu(u,h,g,a,{format:fr,type:oo,internalFormat:"RGBA16I"}),m=fu(p,h,d,a,{format:qn,type:En}),x=fu(_,h,g,4,{format:fr,type:ao,internalFormat:"RGBA8I"}),b=fu(n.ga,t.gn,t.gn,o,{format:ci,type:En,minFilter:Ct,magFilter:Ct}),[M,T,S,v]=await Promise.all(["A_alb.jpg","A_nor.jpg","B_alb.jpg","B_nor.jpg"].map(D=>i(D))),y=D=>({value:D}),C=t.bones,w=y(o),P=[["Pelvis","Spine2",.17],["Spine2","Neck",.18],["Head","Head",.11],["L_UpperArm","L_Forearm",.075],["R_UpperArm","R_Forearm",.075],["L_Forearm","L_Hand",.065],["R_Forearm","R_Hand",.065],["L_Thigh","L_Calf",.1],["R_Thigh","R_Calf",.1],["L_Calf","L_Foot",.08],["R_Calf","R_Foot",.08]],R=fi.map(D=>t.keys.indexOf(D)),E=["tuck","tuckL","tuckR"].map(D=>fi.indexOf(D)),I=["ride","cross"].map(D=>fi.indexOf(D)),F=t.keys.flatMap((D,H)=>D.includes("+")?[[...D.split("+").map(U=>fi.indexOf(U)),H]]:[]);function k(D={}){let H=new Float32Array(C*4*4),U=new wn(H,C,4,Rn,on),J=y(new Int32Array(du)),q=y(new Float32Array(du*2)),Q=y(new Te),Z=y(1),Y=new ht({glslVersion:ui,vertexShader:wd,fragmentShader:s0,side:Jt,uniforms:{...e,tD:y(f),tS:y(m),tF:y(x),tB:y(U),uK:J,uWk:q,uFl:Q,uFF:w,uNG:y(r),uDS:y(t.ds),aA:y(M),aN:y(T),bA:y(S),bN:y(v),uGc:y(Gi(.3,.33,.38)),uSnowy:y(.5),uCaked:y(0),uTint:y(new Ze(...D.tint||[0,0,0,0])),uAir:y(D.away?1:0),uRip:y(0)}}),se=new ht({glslVersion:ui,vertexShader:wd,fragmentShader:"precision highp float; out vec4 oC; void main() { oC = vec4(1.); }",side:Jt,uniforms:Y.uniforms}),B=new gt(l,Y),j=new bn;B.frustumCulled=!1,B.matrixAutoUpdate=j.matrixAutoUpdate=!1,j.add(B);let ee=new gt(new os(2,2).rotateX(-Math.PI/2),new ht({glslVersion:ui,vertexShader:r0,fragmentShader:a0,uniforms:{...e,tG:y(b),uK:J,uWk:q,uA:Z},transparent:!0,depthWrite:!1,depthTest:!1,blending:ea,blendSrc:ta,blendDst:hr})),oe=y(Array.from({length:P.length+1},()=>new Ze)),ge=y(Array.from({length:P.length+1},()=>new Ze)),Me=y(t.gr/100);Object.assign(Y.uniforms,{uCa:oe,uCb:ge}),Object.assign(ee.material.uniforms,{uCa:oe,uCb:ge,uHalf:Me,uFF:w,uGR:y(t.gr/100)}),ee.matrixAutoUpdate=!1,ee.renderOrder=4.5,ee.frustumCulled=!1;let V=jm(t.names.map((Ce,O)=>({n:Ce,p:t.parent[O],w:[1,0,0,0,0,1,0,0,0,0,1,0,...t.rest[O],1]}))),he=e0(n.fm,t.falls),W=Object.fromEntries(t.falls.parts.map(Ce=>[Ce,new ft])),z=Gi(),K=new Float32Array(fi.length),te=[new Float32Array(fi.length),new Float32Array(fi.length)],ne=[new Float32Array(a),new Float32Array(a)],ve=!0,we=0,Re={hip:Gi(),P:new ft,C:new ft,H:new ft,hL:Gi(),hR:Gi(),deck:0},Xe=new hn(0,0,0,"YXZ"),Ve=new Ye,G=new Ye,Qe=new Ye,Ie=new Ye,at=new Ye,Ee=[new Ye,new Ye],pt=new ft,Fe=Gi(),$e=Gi(1,1,1),N=Gi(),A=[["Pelvis",.36],["Spine2",.38],["Head",.38],["L_Hand",.26],["R_Hand",.26],["L_Forearm",.2],["R_Forearm",.2],["L_Calf",.22],["R_Calf",.22],["L_Foot",.28],["R_Foot",.28]].map(([Ce,O])=>[V.id[Ce],O]),ie=Array.from({length:A.length+4},()=>new Ze),me=t.wheels.map(()=>Gi()),fe=new Array(9).fill(0),_e=(Ce,O,le,ye)=>Math.sin(Ce*O+ye)*.6+Math.sin(Ce*le+ye*1.7)*.4;function Le(Ce,O,le){let ye=O.elements;for(let be=0;be<3;be++)H.set([ye[be],ye[4+be],ye[8+be],ye[12+be]],(be*C+Ce)*4);H.set([le.x,le.y,le.z,le.w],(3*C+Ce)*4)}let de=12,pe=10;function Ne(Ce,O,le){let ye=Math.min(.05,Math.max(0,O.t-we)),be=ve||O.snap,Ae=O.t,Pe=O.m,tt=Math.min(1,O.speed/17),xe=O.fall,je=1-(xe?xe.w:0);we=O.t;for(let Be=0;Be<2;Be++){let ct=te[Be];if(Qm({...O,lean:Be?Pe.up:Pe.low,tuck:Pe.tuck,deep:Pe.deep,drift:Pe.drift,busy:Pe.busy},K),O.force){K.fill(0);for(let[Et,$n]of Object.entries(O.force))K[fi.indexOf(Et)]=$n}let Xt=0;for(let Et=0;Et<K.length;Et++)ct[Et]=be?K[Et]:ct[Et]+(K[Et]-ct[Et])*Math.min(1,ye*30),ct[Et]<.002&&(ct[Et]=0),Xt+=ct[Et];for(let Et=0;Et<ct.length;Et++)ct[Et]/=Xt}ve=!1;let Ge=O.vib*(Math.sin(Ae*58)*.22+Math.sin(Ae*31+1)*.3+Math.sin(Ae*11.3)*.5),ke=(Pe.up-Pe.low)*je,dt=Math.min(1,E.reduce((Be,ct)=>Be+te[1][ct],0)),en=I.reduce((Be,ct)=>Be+te[0][ct],0),Bn=it(9,29,O.speed)*(1-dt)*je,Pn=(.22+.6*Math.min(1,O.speed/14))*(1-.62*dt)*(1-.35*Math.min(1,Math.abs(Pe.low)))*(1-.8*(O.stand||0))*(1-.7*(O.push||0))*je,_n=t0(Ae+(D.beat||0),fe);Re.hip.set(_n[3]*Pn*.8,_n[4]*Pn*.8+(_e(Ae,1.35,2.9,2)*.5+Ge+Pe.rise)*je-6*Bn*en,_e(Ae,1.1,2.3,4)*1.2*tt+2*Bn),Re.P.setFromEuler(Xe.set((_e(Ae,1.5,3.3,1)-_n[2]*Pn*.3)*Ei,0,-_n[0]*Pn*.55*Ei)),Re.C.setFromEuler(Xe.set((_e(Ae,1.4,3.1,5)+Ge*.5-_n[2]*Pn*.6-8*Bn*en)*Ei,(_e(Ae,.9,2.1,1)*2.2-ke*16)*Ei,-(_n[0]+_n[1]*.6)*Pn*Ei)),Re.H.setFromEuler(Xe.set((_e(Ae,.8,1.9,2)*1.2-_n[2]*Pn*.15)*Ei,(_e(Ae,.5,1.3,8)*3-Pe.look*20)*Ei*je,-_n[0]*Pn*.25*Ei)),Re.deck=Pe.deck*de*je+_n[3]*Pn*.22;let zo=1-.8*dt,qs=Pe.arm*je;Re.hL.set(_n[5]*Pn*.85+qs,_n[6]*Pn*.85+Ge+Math.abs(qs)*.35,_e(Ae,1.3,3.8,3)*2.2).multiplyScalar(zo),Re.hR.set(_n[7]*Pn*.85+qs,_n[8]*Pn*.85+Ge+Math.abs(qs)*.35,_e(Ae,1.5,3.4,9)*2.2).multiplyScalar(zo);let Ma=je>0?V.solve(te[0],Re,te[1]):V.out;if(xe){if(z.set(0,xe.up,0),je>0){z.lerp(V.X[V.id.Pelvis],je);for(let Be in W)W[Be].copy(V.Q[V.id[Be]]).slerp(xe.turn[Be],xe.w)}V.play(z,je>0?W:xe.turn,.25)}for(let Be=0;Be<V.N;Be++)Ve.makeTranslation(-V.rest[Be].x,-V.rest[Be].y,-V.rest[Be].z),G.compose(V.X[Be],V.Q[Be],$e).multiply(Ve),Le(Be,G,V.Q[Be]);let Ri=at.copy(Ce).invert().multiply(le).multiply(Ve.makeRotationY(-Ma.by*je*Ei));Ve.makeTranslation(0,6.5,0).multiply(G.makeRotationZ(-(Ma.br*je+Re.deck)*Ei)).multiply(Qe.makeTranslation(0,-6.5,0)),Ie.multiplyMatrices(Ri,Ve),Ie.decompose(Fe,pt,N),Le(V.N,Ie,pt);for(let Be=0;Be<2;Be++){let ct=Be?37:-37;Ve.makeTranslation(0,0,ct).multiply(G.makeRotationY((Be?1:-1)*Re.deck*pe*Ei/de)).multiply(Qe.makeTranslation(0,0,-ct)),Ee[Be].multiplyMatrices(Ri,Ve),Ee[Be].decompose(Fe,pt,N),Le(V.N+5+Be,Ee[Be],pt)}t.wheels.forEach((Be,ct)=>{Ve.makeTranslation(Be[0],Be[1],Be[2]).multiply(G.makeRotationX(O.roll)).multiply(Qe.makeTranslation(-Be[0],-Be[1],-Be[2])),G.multiplyMatrices(Ee[Be[2]>0?1:0],Ve),G.decompose(Fe,pt,N),Le(V.N+1+ct,G,pt)}),U.needsUpdate=!0;for(let Be=0;Be<2;Be++){let ct=te[Be],Xt=ne[Be];Xt.fill(0);for(let Et=0;Et<ct.length;Et++)Xt[R[Et]]+=ct[Et];for(let[Et,$n,Zs]of F){let Rr=4*ct[Et]*ct[$n];Rr&&(Xt[Zs]+=Rr,Xt[R[Et]]-=Rr/2,Xt[R[$n]]-=Rr/2)}if(xe){for(let Et=0;Et<o;Et++)Xt[Et]*=je;xe.shape.forEach((Et,$n)=>Xt[o+$n]=Et*xe.w)}}let Xs=Be=>Math.abs(ne[0][Be])+Math.abs(ne[1][Be]),ba=Array.from(ne[0],(Be,ct)=>ct).filter(Be=>Xs(Be)>.006).sort((Be,ct)=>Xs(ct)-Xs(Be)).slice(0,du),Ho=[0,1].map(Be=>ba.reduce((ct,Xt)=>ct+ne[Be][Xt],0));for(let Be=0;Be<du;Be++){let ct=ba[Be];J.value[Be]=ct??0;for(let Xt=0;Xt<2;Xt++)q.value[Be*2+Xt]=ct===void 0?0:ne[Xt][ct]/Ho[Xt]}let Ys=(.1+.62*tt*tt)*je+(O.gust||0)*.3,wa=.45*_e(Ae,6.1,9.7,2);Q.value.set(Ys*(_e(Ae,23,37,0)*.6+wa),Ys*(_e(Ae,27,33,3)*.6-wa)),j.matrix.copy(Ce),j.matrixWorldNeedsUpdate=!0,A.forEach(([Be,ct],Xt)=>{Fe.copy(V.X[Be]).applyMatrix4(Ce),ie[Xt].set(Fe.x,Fe.y,Fe.z,ct)}),Me.value=xe?2.4:t.gr/100,Y.uniforms.uRip.value=(.05+.4*it(6,29,O.speed)+.14*(O.gust||0))*je,xe&&P.forEach(([Be,ct,Xt],Et)=>{let $n=V.X[V.id[Be]],Zs=V.X[V.id[ct]];oe.value[Et].set($n.x/100,$n.y/100,$n.z/100,Xt),ge.value[Et].set(Zs.x/100,Zs.y/100+.001,Zs.z/100,Xt)});for(let[Be,ct]of[[oe,44],[ge,-44]])Fe.set(0,10.8,ct).applyMatrix4(at).multiplyScalar(.01),Be.value[P.length].set(Fe.x,Fe.y,Fe.z,.1);Ve.copy(Ce).multiply(at),t.wheels.forEach((Be,ct)=>me[ct].set(Be[0],0,Be[2]).applyMatrix4(Ve));for(let Be=0;Be<4;Be++)Fe.set(Be&1?14:-14,8,Be&2?52:-52).applyMatrix4(Ve),ie[A.length+Be].set(Fe.x,Fe.y,Fe.z,.16)}return{group:j,mesh:B,shadow:ee,update:Ne,falls:he,parts:[{balls:ie.slice(0,A.length),from:0,count:t.ni},{balls:ie.slice(A.length),from:t.ni,count:t.nt*3-t.ni}],half:()=>Me.value,touching:()=>oe.value.slice(0,P.length).flatMap((Ce,O)=>[Ce,ge.value[O]].filter(le=>le.y-le.w<.09).map(le=>Gi(le.x*100,0,le.z*100).applyMatrix4(j.matrix))),wheels:me,depthMat:se,weights:()=>Object.fromEntries(fi.map((Ce,O)=>[Ce,+te[0][O].toFixed(2),+te[1][O].toFixed(2)]).filter(Ce=>Ce[1]||Ce[2]).map(Ce=>[Ce[0],[Ce[1],Ce[2]]])),meta:t,another:k,dark:Z}}return k()}var Ab=.61,Wi=()=>({x:0,v:0});function ps(i,e,t,n,s){return i.v+=((e-i.x)*t*t-2*n*t*i.v)*s,i.x+=i.v*s,i.x}function u0(){let i=Wi(),e=Wi(),t=Wi(),n=Wi(),s=Wi(),r=Wi(),a=Wi(),o=Wi(),l=Wi(),c=Wi(),h=[i,e,t,n,s,r,a,o,l,c],g=0,d=0,u=0,p={look:0,up:0,low:0,deck:0,rise:0,arm:0,tuck:0,deep:0,drift:0,busy:0};function _(f,m,x,b){if(!(b>0))return p;let M=f.fall>0,T=Ke((f.psi-g)/Math.max(b,1e-4)+x*f.v,-2,2);g=f.psi,d+=(Math.atan(f.v*T/9.81)/Ab-d)*Math.min(1,b*15),u=Math.abs(f.steer)>.7?u+b:0;let S=Math.max(1,Math.ceil(b*120)),v=b/S,y=Math.abs(f.slip),C=M?0:Ke(f.steer*.6*Ke(f.v/9,.2,1)+d*.58+Ke(f.slip*1.7,-.75,.75),-1.25,1.25)*(1-.6*f.brake),w=M?0:Math.max(it(.5,1,u)*it(9,13,f.v),it(.1,.26,y)*it(4,8,f.v))*(1-f.brake),P=M?0:it(.08,.26,y)*it(.3,.7,f.snow)*it(4,8,f.v)*(1-f.brake),R=Math.max(it(.45,.9,Math.abs(C)),w);for(let E=0;E<S;E++){let I=Math.abs(C)<Math.abs(t.x)&&C*t.x>=0?.74:1,F=t.v;ps(i,Ke(m*.75+C*.45,-1,1),15,1,v),ps(e,Ke(C+m*.1,-1.25,1.25),13.5*I,.82,v),ps(t,C,10.5*I,.8,v),ps(n,Ke(t.x*.6+d*.55,-1,1),15,.9,v),ps(s,5.5*Ke(Math.abs(t.v)/4.5,0,1)*(1-Math.min(1,Math.abs(t.x)))**2-4.5*Math.min(1,Math.abs(d)),13,.8,v),r.v+=(Ke((t.v-F)/v,-60,60)*-9-r.x*70-r.v*8)*v,r.x+=r.v*v,ps(a,R,R>a.x?9:3.6,1,v),ps(o,w,w>o.x?8:5,1,v),ps(l,P*Math.sign(f.slip||1),8,1,v);let k=it(.25,.7,Math.abs(t.x));ps(c,k,k>c.x?9:2.2,1,v)}return p.look=i.x,p.up=e.x,p.low=t.x,p.deck=Ke(n.x,-1.05,1.05)*(1-f.push),p.rise=s.x,p.arm=Ke(r.x,-16,16),p.tuck=f.tuck*(1-Ke(a.x,0,1)),p.deep=Ke(o.x,0,1),p.drift=Ke(l.x,-1,1),p.busy=Ke(c.x,0,1),p}return{m:p,step:_,reset(f){for(let m of h)m.x=m.v=0;g=f.psi,d=u=0}}}var h0=(i,e,t,n)=>i<e?e-n*(1-Math.exp((i-e)/n)):i>t?t+n*(1-Math.exp((t-i)/n)):i;function pu(){let i={back:4.9,d:.4,yaw:0,roll:0,fov:36,low:0,head:null,s:0,side:1,round:0,dist:4.75,la:30,near:0,still:1},e=u0(),t=new Ye,n=new Ye,s=new X,r=new X,a=new X,o=new X,l=new X(.01,.01,.01),c=new ft,h=new ft,g=new hn(0,0,0,"YXZ"),d={d:0,ahead:0,tilt:0,struck:!1,d0:0,s0:0,yaw:0,off:0},u={},p=null,_=null,f=null,m=!1;function x(y,C,w,P,R,E){return C.at(w,P,0,a),C.at(w+.5,P,0,r),y.setFromEuler(g.set(Math.asin(Ke(r.sub(a).normalize().y,-1,1)),-R,E))}function b(y){return!f||y.fall>0?!1:(f=null,d.ahead=d.tilt=0,i.back=4.85,i.d=y.d*.72+.06,i.yaw=i.roll=i.low=i.round=0,e.reset(y),m=!0,!0)}function M(y,C,w,P,R,E){let I=(ne,ve,we)=>ne+(ve-ne)*Math.min(1,P*we),F=!!f,k=F?d.d:C.d,D=C.s+(F?d.ahead*.92:0),H=C.mode==="end",U=it(5,29,C.v),[J,q,Q]=Se.cam,Z=w.kappa(C.s),Y=w.path(C.s).th+C.psi;(i.head===null||Math.abs(C.s-i.s)>25||m)&&(i.head=Y),i.s=C.s,C.mode!=="pause"&&(i.still=C.mode==="menu"||C.mode==="load"?1:C.mode==="count"?it(0,1,C.count/3.2):I(i.still,0,4));let se=i.still,B=(ne,ve)=>ne+(ve-ne)*se;i.head=I(i.head,Y,2.4);let j=Ke(Y-i.head,-J,J),ee=Ke(Math.max(C.brake,it(.12,.3,Math.abs(C.slip))*it(4,9,C.v))+(F?.75:0)+(H?.6:0),0,1);Math.abs(j)>.05&&(i.side=Math.sign(j)),i.round=I(i.round,ee*q*i.side*(1-se),1.9);let oe=Ke(j+i.round,-J,J)-C.psi,ge=B(4.45+.45*U*C.tuck-1.35*ee*(H?0:1)+(H?1.6:0),4.75);i.dist=I(i.dist,ge,H?1:1.9),i.back=i.dist*Math.cos(oe);let Me=D-i.back,[V,he]=_?_(Me):[-9,9];i.d=I(i.d,h0(k*B(.8,.72)+.06*se+i.dist*Math.sin(oe),V+.45,he-.45,.5),B(5,3.6)),i.yaw=I(i.yaw,C.psi*.55,3),i.roll=I(i.roll,-C.phi*.16*(F?.7:1)-e.m.low*.03-Ke(Z*C.v*C.v/9.81,-.7,.7)*.11-j*.1,3),i.fov=I(i.fov,B(Math.min(Q,40+20*U*(.55+.45*C.tuck)-6*ee),37),2),i.low=I(i.low,F?1:0,2.4),i.la=I(i.la,Ke(.9/Math.max(Math.abs(w.kappa(C.s+5)),Math.abs(Z),1e-4),8,30)*(1-.45*ee),2.5),i.near=I(i.near,B(.22+.3*ee,0),3),C.shake=Math.max(0,C.shake-P*.5);let W=C.t,z=.0015*(C.v/17)**1.5+C.shake*.035,K=7e-4*U*C.vib,te=E?.h??B(1.24-.2*U-.2*ee*(1-.5*i.low)-.3*i.low*(1-.45*U),1.56);if(w.at(Me,i.d,0,a),a.y=Math.max(a.y,w.at(Me,0,0,r).y)+te,y.position.copy(a),w.at(Me+i.la,i.d*.55+k*.2,0,r),r.y+=te-1.08*(i.la/30)**.5,r.sub(a).normalize(),w.at(D,k,0,o),o.y+=.95-.35*i.low,o.sub(a).normalize(),r.lerp(o,i.near).add(a),y.up.set(0,1,0),y.lookAt(r),y.rotateY(-i.yaw*.3+(Math.sin(W*7.3)+Math.sin(W*12.7+1))*z),y.rotateX((Math.sin(W*8.9+2)+Math.sin(W*15.1))*z+Math.sin(W*61)*Math.sin(W*7.7)*K-.04*i.low),y.rotateZ(i.roll),y.aspect=R,y.fov=E?.fov??(R<1.2?i.fov*1.25:i.fov),E?.free){let ne=E.free;w.at(C.s+(F?d.ahead:0),k,0,a),y.position.set(a.x+ne[0],a.y+ne[1],a.z+ne[2]),y.lookAt(a.x+ne[3],a.y+ne[4],a.z+ne[5]),ne[6]&&y.rotateZ(ne[6])}y.updateProjectionMatrix(),y.updateMatrixWorld(!0)}function T(y,C,w,P,R){e.step(y,w,C.kappa(y.s),P),y.fall>0&&p&&(f||(f=p.begin(y),Object.assign(d,{struck:!1,d0:y.d,s0:y.s,yaw:y.phi,off:Math.sin(y.psi)})),p.read(y.fall*Si));let E=f?f.w:0,[I,F]=f?_(y.s):[0,0],k=d.d0+d.off*(y.s-d.s0),D=U=>h0(U,Math.min(d.d0,I-.5),Math.max(d.d0,F+.5),.9);if(f){d.ahead=E*f.ahead,d.d=D(k+E*f.side);let U=y.s+d.ahead,[J,q]=[-.5,.5].map(Q=>C.at(U,d.d+Q,0,r).y);d.tilt+=(E*Math.atan(q-J)-d.tilt)*Math.min(1,P*9),C.at(U,d.d,0,s),x(c,C,U,d.d,C.path(U).th+d.yaw,d.tilt)}else C.at(y.s,y.d,0,s),x(c,C,y.s,y.d,C.path(y.s).th+y.phi,0);if(t.compose(s,c,l),n.copy(t),f){let U=f.board,J=y.s+U.ahead,q=D(k+U.side);x(h,C,J,q,C.path(J).th+d.yaw,0).multiply(U.turn),C.at(J,q,U.up/100,o).add(r.set(0,-.108,0).applyQuaternion(h)),C.at(y.s,k,0,a),n.compose(a.lerp(o,E),c.clone().slerp(h,E),l)}let H=m||R?.snap;return m=!1,Object.assign(u,{push:y.push,ph:y.ph,brake:y.brake,m:e.m,t:y.t,fall:f,vib:y.vib,roll:-y.roll,speed:y.v,stand:y.stand,gust:y.gust,snap:H,force:R?.force})}function S(y){return!f||d.struck||y.fall*Si<f.hit?!1:d.struck=!0}function v(y,C){a.copy(s).y+=.012,y.compose(a,c,r.set(C,1,C))}return{view:i,motion:e,root:t,board:n,at:s,body:d,camera:M,place:T,under:v,back:b,struck:S,get falling(){return f},use(y,C){p=y,_=C}}}var mu=.55,d0={near:.68,far:.92,shadow:.5,fade:[.45,2.1],least:0,back:[-.9,.5]},Rb={near:1,far:1,shadow:.9,fade:[.15,.85],least:.3,back:[-2.6,-1.4]};function f0(i,e){let t=i.another({away:!0}),n=pu(),s=new Un,r=t.mesh.material.uniforms,a={s:kn,d:mu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,snow:0,fall:0,which:-1,t:0,ph:.7,vib:0,roll:0,stand:1,gust:0},o={R:a,scene:s,who:t,shadow:t.shadow,balls:t.parts.flatMap(g=>g.balls),head:t.parts[0].balls[2],ahead:0,alpha:0,player:null,name:""},l=0,c=!0,h=d0;return n.use(t.falls,e.edges),s.add(t.group),t.shadow.visible=!1,o.be=(g,d="",u=Se.ghost,p=!1)=>{o.player=g,o.name=d,h=p?Rb:d0,r.uTint.value.set(...u),o.reset()},o.reset=()=>{a.fall=0,Object.assign(a,{s:kn,d:mu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,which:-1,ph:.7,stand:1}),n.back(a),n.motion.reset(a),l=0,c=!0},o.step=(g,d,u,p,_)=>{if(o.alpha=0,t.shadow.visible=!1,!o.player)return;let f=a.fall>0;o.player.read(g,a),f&&!(a.fall>0)&&(n.back(a),n.motion.reset(a),l=0,c=!0);let[m,x]=e.edges(a.s),b=a.s>u.s0+1&&a.s<u.s0+(u.n-3)*u.step,M=a.s-d.s,T=a.d-d.d;a.snow+=((a.d<m||a.d>x?1:e.snowAt(a.s,a.d))-a.snow)*Math.min(1,p*14),a.t=d.t+3.7,a.ph=a.push>.05?a.ph+p*1.28:.7,a.vib=Ke(a.v/18,0,1)*Ut(1,.35,a.snow),a.roll+=a.v*p/.037,a.gust=d.gust,a.stand+=((a.v<.5&&a.push<.2&&!(a.fall>0)?1:0)-a.stand)*Math.min(1,p*5);let S=Ut(h.least,1,it(...h.fade,Math.hypot(M*.7,T)))*it(...h.back,M),v=1-it(o.player.total+.4,o.player.total+1.8,g),y=1-it(.86,.99,a.fall);l+=((b?1:0)-l)*Math.min(1,p*4);let C=l*S*v*y*(1-it(210,260,M));o.ahead=M,!(!b||M<h.back[0])&&(t.update(n.root,n.place(a,u,a.steer,p,c?{snap:!0}:null),n.board),c=!1,n.under(t.shadow.matrix,t.half()),t.shadow.matrixWorldNeedsUpdate=!0,_(r,a,u),r.uSnowy.value=Se.snowy(a.s,it),o.alpha=C*Ut(h.near,h.far,it(12,60,M)),t.dark.value=C*h.shadow*(1-it(30,55,M)),t.shadow.visible=t.dark.value>.01)},o}var Mr=10,br=[["s",100],["d",100],["phi",250],["psi",250],["steer",50],["push",15],["tuck",15],["brake",15]],Kn=br.length,p0=1;function m0(){let i=[],e=[],t=null,n=0,s=r=>br.map(([a])=>r[a]);return{start(r){i.length=e.length=0,n=0,t=s(r),t.forEach((a,o)=>i.push(Math.round(a*br[o][1])))},note(r,a){let o=s(r);for(let l=i.length/Kn;l/Mr<=a;l++){let c=a>n?(l/Mr-n)/(a-n):1;o.forEach((h,g)=>i.push(Math.round(Ut(t[g],h,c)*br[g][1])))}t=o,n=a},fell(r,a){e.push([Math.max(0,r),a])},ride:r=>({t:r,rows:Int32Array.from(i),falls:e.map(a=>[...a])})}}async function g0(i,e){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new e("deflate"))).arrayBuffer())}async function gu({t:i,rows:e,falls:t}){let n=[p0],s=e.length/Kn,r=o=>{for(o=o<0?-2*o-1:2*o;o>127;o=Math.floor(o/128))n.push(o%128+128);n.push(o)};r(Math.round(i*1e3)),r(s),r(t.length);for(let[o,l]of t)r(Math.round(o*100)),r(l);for(let o=0;o<Kn;o++)for(let l=0,c=0;l<s;l++)r(e[l*Kn+o]-c),c=e[l*Kn+o];let a="";for(let o of await g0(Uint8Array.from(n),CompressionStream))a+=String.fromCharCode(o);return btoa(a).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}async function v0(i){try{let e=await g0(Uint8Array.from(atob(i.replaceAll("-","+").replaceAll("_","/")),l=>l.charCodeAt(0)),DecompressionStream),t=0,n=()=>{let l=0,c=1;for(;;){let h=e[t++];if(h===void 0)throw 0;if(l+=h%128*c,h<128)break;c*=128}return l%2?-(l+1)/2:l/2};if(e[t++]!==p0)return null;let s=n()/1e3,r=n(),a=Array.from({length:Math.min(99,n())},()=>[n()/100,n()]);if(!(r>10&&r<6100)||Math.abs(r/Mr-s)>.25)return null;let o=new Int32Array(r*Kn);for(let l=0;l<Kn;l++)for(let c=0,h=0;c<r;c++)o[c*Kn+l]=h+=n();for(let l=1;l<r;l++)if(o[l*Kn]<o[l*Kn-Kn])return null;return o[(r-1)*Kn]/br[0][1]>Zn-5?{t:s,rows:o,falls:a}:null}catch{return null}}function x0({t:i,rows:e,falls:t},n){let s=e.length/Kn,r=(a,o)=>e[Math.min(s-1,Math.max(0,a))*Kn+o]/br[o][1];return{total:i,read(a,o){let l=Math.max(0,a*Mr),c=Math.min(Math.floor(l),s-2),h=Math.min(l-c,1);br.forEach(([g],d)=>{let u=r(c,d),p=r(c+1,d);if(d>1)o[g]=Ut(u,p,h);else{let _=p-u,f=c>0?(p-r(c-1,d))/2:_,m=c+2<s?(r(c+2,d)-u)/2:_;o[g]=u+h*(f+h*(3*_-2*f-m+h*(f+m-2*_))),d||(o.v=Math.max(0,(f+h*(2*(3*_-2*f-m)+3*h*(f+m-2*_)))*Mr/Math.cos(o.psi||0)))}}),l>s-1&&(o.s+=o.v*(l-s+1)/Mr),o.slip=o.phi-o.psi,o.fall=0,o.which=-1;for(let[g,d]of t)a>g&&a<g+n&&(o.fall=(a-g)/n,o.which=d);return o},when(a){let o=0,l=s-1;if(a>=r(l,0))return i;for(;l-o>1;){let h=o+l>>1;r(h,0)<=a?o=h:l=h}let c=r(l,0)-r(o,0);return(o+(c>0?Math.min(1,Math.max(0,(a-r(o,0))/c)):0))/Mr}}}var vu={apiKey:"AIzaSyC51hZj2Tz34ta0u2X6G4ji5ea_694EFwY",authDomain:"bogaz-taksi-bda1d.firebaseapp.com",projectId:"bogaz-taksi-bda1d",appId:"1:875844678581:web:04a8db0c0e332f1c82dffc",databaseURL:"https://bogaz-taksi-bda1d-default-rtdb.europe-west1.firebasedatabase.app"},Po=new URLSearchParams(location.search).get("net")==="local",ha=`${fs}/${Se.id}`,Cb=9e3,y0=50,ri=Po||!!window.__N;async function wr(i,e="",t){if(Po)return Pb(i,e,t);let n=await fetch(`${vu.databaseURL}/ky/${i}.json${e}`,{signal:AbortSignal.timeout(Cb),cache:"no-store",...t});if(!n.ok)throw new Error("board "+n.status);return n.json()}var _0=null,Td=()=>_0??=import(new URL(window.__N,document.baseURI).href).catch(i=>{throw _0=null,i});async function Ed(){return Po?(xt.get("sahte.ben")||xt.set("sahte.ben","u"+Math.random().toString(36).slice(2,9)),{uid:xt.get("sahte.ben"),token:async()=>""}):(await Td()).signIn(vu)}var b0=([i,e])=>e&&typeof e.n=="string"&&e.t>0?[{id:i,n:e.n,t:+e.t,falls:+e.d||0,phone:e.c==="t",at:+e.z||0}]:[],Lb=i=>Object.entries(i||{}).flatMap(b0).sort((e,t)=>e.t-t.t||e.at-t.at),Sr=null,M0=0,dn={get id(){return xt.get("no")},async top(i=!1){return Sr&&!i&&Date.now()-M0<2e4||(Sr=Lb(await wr(ha+"/t",`?orderBy=${encodeURIComponent('"t"')}&limitToFirst=${y0}`)),M0=Date.now()),Sr},async place(i){let e=await dn.top();return e.length<y0||i<=e.at(-1).t?e.filter(t=>t.t<i).length+1:Object.keys(await wr(ha+"/t",`?orderBy=${encodeURIComponent('"t"')}&endAt=${i-1}&limitToFirst=3000`)||{}).length+1},async one(i){return b0([i,await wr(`${ha}/t/${encodeURIComponent(i)}`)])[0]||null},async ghost(i,e){let t=await wr(`${ha}/g/${encodeURIComponent(i)}`);return t&&t.t===e&&typeof t.k=="string"?t.k:null},async send({n:i,t:e,falls:t,k:n}){let s=await Ed();await wr(ha,"?auth="+await s.token(),{method:"PATCH",body:JSON.stringify({["t/"+s.uid]:{n:i,t:e,d:Math.min(99,t),c:xn?"t":"b",z:{".sv":"timestamp"}},["g/"+s.uid]:{t:e,k:n}})}),xt.set("no",s.uid),Sr=null},async rename(i,e){let t=await Ed(),n="?auth="+await t.token();for(let s of e)await wr(`${fs}/${s}/t/${t.uid}`,n,{method:"PATCH",body:JSON.stringify({n:i})});Sr=null},async erase(){let i=await Ed();await wr(ha,"?auth="+await i.token(),{method:"PATCH",body:JSON.stringify({["t/"+i.uid]:null,["g/"+i.uid]:null})}),Sr=null}};async function Pb(i,e,t){if(await new Promise(d=>setTimeout(d,120)),xt.get("sahte.kopuk")==="1")throw new Error("board offline");let n=JSON.parse(xt.get("sahte")||"{}"),s=d=>d.split("/").reduce((u,p)=>u?.[p],n);if(!t){let d=new URLSearchParams(e),u=s(i)??null;if(!d.has("orderBy")||!u)return u;let p=d.has("endAt")?+d.get("endAt"):1/0;return Object.fromEntries(Object.entries(u).filter(([,_])=>_.t<=p).sort((_,f)=>_[1].t-f[1].t).slice(0,+d.get("limitToFirst")))}let r=xt.get("sahte.ben"),a=JSON.parse(JSON.stringify(n));for(let[d,u]of Object.entries(JSON.parse(t.body))){let p=`${i}/${d}`.split("/"),_=p.pop(),f=p.reduce((m,x)=>m[x]??={},n);u===null?delete f[_]:f[_]=u?.z?{...u,z:Date.now()}:u}let[o,l]=i.split("/"),c=n[o]?.[l]?.t?.[r],h=n[o]?.[l]?.g?.[r],g=a[o]?.[l]?.t?.[r];if(c&&(c.t!==h?.t||c.t>(g?.t??6e5)||c.t<2e4||h.k.length>14e3||h.k.length<200))throw new Error("board 401");return xt.set("sahte",JSON.stringify(n)),{}}var w0=i=>i.replace(/[a-z]/g,e=>String.fromCharCode((e.charCodeAt(0)-97+13)%26+97)).split(" "),S0=i=>i.replace(/(.)\1+/gu,"$1"),Ib=w0("bebfch lneenx lnenx fvxgve fvxrlvz fvxvf fvxvx nzpvx nzvanx tning crmrirax xnucr voar fheghx tbgirera frersfvm trevmrxnyv xnygnx shpx avttre avttn snttbg ovgpu juber cravf intvan uvgyre encvfg cbea crqbsvy").map(S0),Db=w0("fvx nzx nzd nd bp cvp tbg qvpx pbpx nffubyr fuvg phag fyhg anmv"),Nb=i=>i.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu,"").replaceAll("\u0131","i").replace(/[013457]/g,e=>({0:"o",1:"i",3:"e",4:"a",5:"s",7:"t"})[e]),Ad=i=>[...String(i).normalize("NFC").replace(/[^\p{L}\p{M}\p{N} ._-]/gu,"").replace(/\s+/g," ").trim()].slice(0,16).join("").trim();function Io(i){let e=Ad(i),t=Nb(e);if([...e].length<2||!/[\p{L}\p{N}]/u.test(e))return"n_short";let n=S0(t.replace(/[^\p{L}]/gu,""));return Ib.some(s=>n.includes(s))||t.split(/[^\p{L}]+/u).some(s=>Db.includes(s))?"n_bad":""}var It=i=>document.getElementById(i),Do=["up","top","me","off"],xu=i=>Yn(i/1e3,2),Rd=new URLSearchParams(location.search).get("hayalet");function E0({ui:i,against:e,begin:t}){let n=ri?xt.get("rakip")||"up":"me",s=null,r=0,a=!1,o=null;Do.includes(n)||(n="up"),Rd&&ri&&(n="#"+Rd);let l=()=>{try{let E=JSON.parse(xt.get("kayit."+Se.id)||"null");return E&&E.v===fs&&E.t>0&&E.k?E:null}catch{return null}},c=E=>xt.set("kayit."+Se.id,JSON.stringify({v:fs,...E})),h=()=>xt.get("ad")||"",g=new Map;async function d(E){let I=E.id+E.t;if(!g.has(I)){let F=await v0(E.k||await dn.ghost(E.id,E.t)||"");g.set(I,F&&Math.abs(F.t*1e3-E.t)<2?F:null)}return g.get(I)}async function u(){let E=l(),I=E&&{id:"me",n:De("g_you"),t:E.t,k:E.k,me:!0};if(n==="off")return null;if(n==="me"||!ri)return I;try{if(n[0]==="#"){let D=n.slice(1);return D===dn.id?I:(await dn.top()).find(H=>H.id===D)||await dn.one(D)||I}let F=(await dn.top()).filter(D=>D.id!==dn.id),k=E?F.filter(D=>D.t<E.t):F;return(n==="top"?k[0]:k.at(-1))||I}catch{return I}}async function p(){let E=++r;_(!0);let I=await u(),F=null;try{F=I&&await d(I)}catch{}if(E!==r)return!1;if(I&&!F&&!I.me){let k=l();if(I=k&&{id:"me",n:De("g_you"),t:k.t,k:k.k,me:!0},F=I&&await d(I),E!==r)return!1}return s=F?I:null,e(F,s&&(s.me?De("g_you"):s.n)),_(),!!F}function _(E){let I=n[0]==="#"?"":De("g_"+n);It("riv").hidden=!ri&&!l(),It("riv").textContent=De("g_vs",E?De("g_wait"):s?s.me?`${De("g_me")} \xB7 ${De("sec",xu(s.t))}`:`${s.n} \xB7 ${De("sec",xu(s.t))}${I?` (${I})`:""}`:De("g_off"))}It("riv").addEventListener("click",async E=>{E.currentTarget.blur();let I=s?.id;for(let F=0;F<Do.length&&(n=Do[(Do.indexOf(n)+1)%Do.length],(await u())?.id===I);F++);xt.set("rakip",n),p()});let f=E=>It("erank").textContent=E;function m(){let E=l();It("esave").hidden=!ri||!E||!!E.s||!!h(),It("share").hidden=!ri||!E?.s}async function x(E){let I=l();if(!ri||!I||!h()||a)return;a=!0,E||f(De("r_send"));let F=h();try{await dn.send({n:F,t:I.t,falls:I.d,k:I.k}),c({...l(),s:F}),f(De("r_place",await dn.place(I.t)))}catch{f(E?"":De("r_fail"))}a=!1,m(),p()}async function b(E,I){f(""),m();let F=l();if(E.ok&&I){let k=Math.round(E.t*1e3);if(!F||k<F.t)return c(F={t:k,d:E.falls,k:await gu(I),s:""}),g.delete("me"+k),m(),h()?x():p()}if(!(!ri||!F)){if(!F.s)return x();dn.place(F.t).then(k=>f(De("r_place",k)),()=>{})}}let M="menu",T=(E,I,F)=>{let k=document.createElement(E);return I&&(k.className=I),F!==void 0&&(k.textContent=F),k},S=E=>E?new Date(E).toLocaleDateString(bo(),{day:"numeric",month:"short"}):"";function v(E,I){let F=E.id===dn.id,k=T("li",F?"me":""),D=T("button","quiet",De("b_race")),H=Io(E.n)==="n_bad";return k.append(T("b","",String(I)),T("span","nm",F?De("b_you",E.n):H?"\u2022\u2022\u2022":E.n),T("span","tm",xu(E.t)),T("span","x",E.falls?E.falls===1?De("b_fall1"):De("b_falls",E.falls):De("b_fall0")),T("span","x",S(E.at)),D),D.addEventListener("click",async()=>{D.textContent="\u2026",n=F?"me":"#"+E.id,await p()?t():(i.toast(De("g_gone")),D.textContent=De("b_race"))}),k}async function y(){let E=It("rows"),I=It("bnote"),F=l();It("bname").textContent=De(h()?"n_edit":"n_new"),It("bname").hidden=!h()&&!F,It("bdel").hidden=!F?.s,It("bdel").textContent=De("n_del"),E.children.length||(I.textContent=De("b_wait"));try{let k=await dn.top(!0),D=k.map((H,U)=>v(H,U+1));if(F?.s&&!k.some(H=>H.id===dn.id)){let H=await dn.one(dn.id);H&&D.push(v(H,await dn.place(H.t)))}I.textContent=k.length?"":De("b_none"),E.replaceChildren(...D),E.querySelector(".me")?.scrollIntoView({block:"center"})}catch{I.textContent=De("b_off"),E.replaceChildren()}}let C={open(){M=document.documentElement.dataset.scr,It("rows").replaceChildren(),i.show("board"),y()},close(){if(w())return R();i.show(M)},get busy(){return w()||document.documentElement.dataset.scr==="board"},done:b,pick:p,named:E=>h()?E():P(E),async start(){let E=l();E&&!E.s&&h()?await x(!0):await p()&&Rd&&s&&!s.me&&i.toast(De("g_call",s.n)),m()},paint(){_(),f("")}};It("tab1").hidden=It("tab2").hidden=!ri,It("tab1").addEventListener("click",C.open),It("tab2").addEventListener("click",C.open),It("bclose").addEventListener("click",C.close),It("bdel").addEventListener("click",async E=>{let I=E.currentTarget;if(I.textContent!==De("n_del2"))return I.textContent=De("n_del2");try{await dn.erase(),c({...l(),s:""}),xt.set("ad",""),i.toast(De("n_gone"))}catch{i.toast(De("b_off"))}m(),y(),p()});let w=()=>It("name").classList.contains("on");function P(E){o=E,It("nin").value=h(),It("nin").placeholder=_o()?De("n_title"):"",It("nerr").textContent="",It("name").classList.add("on"),It("nin").focus()}function R(){It("nin").blur(),It("name").classList.remove("on"),setTimeout(()=>scrollTo(0,0),80)}return It("name").addEventListener("submit",async E=>{E.preventDefault();let I=Ad(It("nin").value),F=Io(I);if(F)return It("nerr").textContent=De(F);let k=h();if(xt.set("ad",I),R(),k&&k!==I){let D=Object.keys(mr).filter(H=>{try{let U=JSON.parse(xt.get("kayit."+H)||"null");return U?.s&&U.v===fs}catch{return!1}});try{D.length&&await dn.rename(I,D)}catch{i.toast(De("b_off")),xt.set("ad",k)}}o?.()}),It("ncancel").addEventListener("click",R),It("esave").addEventListener("click",()=>P(()=>x())),It("bname").addEventListener("click",()=>P(async()=>{l()&&!l().s&&await x(),y()})),It("share").addEventListener("click",E=>{E.currentTarget.blur();let I=l(),F=`${location.origin}${location.pathname}?h=${Se.id}&hayalet=${dn.id}`;i.share(De("sharet",De(Se.id+"_name"),xu(I.t)),F)}),m(),C}var Fb="ky/oda";async function T0(){return Po?Ob():(await Td()).rooms(vu,Fb)}var Ub="s"+Math.random().toString(36).slice(2,9);async function Ob(){let i=new BroadcastChannel("karliyol.oda"),e=new Set,t={},n=[],s=!1,r=d=>d.split("/").filter(Boolean),a=d=>r(d).reduce((u,p)=>u?.[p],t)??null,o=d=>d==null?null:JSON.parse(JSON.stringify(d),(u,p)=>p?.[".sv"]?Date.now():p);function l(d,u){let p=r(d),_=p.pop(),f=t,m=[];for(let x of p)m.push([f,x]),f=f[x]??={};u===null?delete f[_]:f[_]=u;for(let[x,b]of m.reverse())Object.keys(x[b]).length||delete x[b]}function c(d,u=!0){u&&(d=Object.fromEntries(Object.entries(d).map(([_,f])=>[_,o(f)])));let p=Object.keys(d);for(let _ of p)l(_,o(d[_]));u&&i.postMessage({o:d});for(let _ of[...n])p.some(f=>`${f}/`.startsWith(`${_.p}/`)||`${_.p}/`.startsWith(`${f}/`))&&_.run()}i.onmessage=({data:d})=>{d.ask?i.postMessage({tree:t}):d.tree?(s||(t=d.tree),s=!0):c(d.o,!1)},i.postMessage({ask:1});for(let d=0;d<20&&!s;d++)await new Promise(u=>setTimeout(u,120));s=!0;let h=()=>{e.size&&c(Object.fromEntries([...e].map(d=>[d,null]))),e.clear()};addEventListener("pagehide",h);let g=(d,u)=>{let p={p:d,run:u};return n.push(p),()=>n=n.filter(_=>_!==p)};return{uid:Ub,now:()=>Date.now(),get:async d=>o(a(d)),set:async(d,u)=>c({[d]:u}),update:async(d,u)=>c(Object.fromEntries(Object.entries(u).map(([p,_])=>[`${d}/${p}`,_]))),remove:async d=>c({[d]:null}),on(d,u){return u(o(a(d))),g(d,()=>u(o(a(d))))},each(d,u){let p=new Map,_=()=>{for(let[f,m]of Object.entries(a(d)||{})){let x=JSON.stringify(m);p.get(f)!==x&&(p.set(f,x),u(f,o(m)))}};return _(),g(d,_)},connected(d){return d(!0),()=>{}},whenGone:async d=>e.add(d),stay:async d=>e.delete(d),stamp:{".sv":"timestamp"},close:h,open(){}}}var Cd=i=>Math.round(Ke(i,0,1)*15),A0=(i,e,t,n)=>[i*1e3,e.s*100,e.d*100,e.v*50,e.phi*250,e.psi*250,e.steer*50,Cd(e.push)+16*Cd(e.tuck)+256*Cd(e.brake),t,n*100].map(Math.round).join();function R0(i){let e=null,t=0,n=0,s=-1,r=[],a={phi:0,psi:0,steer:0,push:0,tuck:0,brake:0},o=(l,c)=>{let h=Ke(c-l.t,0,.9);return[l.s+l.v*Math.cos(l.psi)*h,l.d+l.v*Math.sin(l.psi)*Math.min(h,.4)]};return{get total(){return e?e.t+2.6:1e9},get heard(){return e?e.t:-1},gone:l=>!!e&&l-e.t>3&&e.s<Zn,push(l){let c=String(l).split(",").map(Number);if(c.length!==10||!c.every(Number.isFinite))return;let h={t:c[0]/1e3,s:Ke(c[1]/100,0,1e4),d:Ke(c[2]/100,-12,12),v:Ke(c[3]/50,0,40),phi:Ke(c[4]/250,-1.5,1.5),psi:Ke(c[5]/250,-1.5,1.5),steer:Ke(c[6]/50,-1,1),push:(c[7]&15)/15,tuck:(c[7]>>4&15)/15,brake:(c[7]>>8&15)/15,which:c[8],fell:c[9]/100};if(!(e&&h.t<=e.t)){if(e&&s>=0){let[g,d]=o(e,s),[u,p]=o(h,s);t+=g-u,n+=d-p,Math.hypot(t,n)>9&&(t=n=0)}e=h,r.push([h.t,h.s])}},read(l,c){let h=s<0?1:Ke(l-s,0,.25);if(s=l,!e)return Object.assign(c,{s:kn,d:i,v:0,phi:0,psi:0,slip:0,steer:0,push:0,tuck:0,brake:0,fall:0,which:-1});let g=Math.exp(-h/.16),d=1-Math.exp(-h*15),[u,p]=o(e,l);t*=g,n*=g,c.s=u+t,c.d=p+n,c.v=l-e.t>1?0:e.v;for(let f in a)c[f]=a[f]+=(e[f]-a[f])*d;c.slip=c.phi-c.psi;let _=e.which>=0?(l-e.fell)/Si:0;return c.fall=_>0&&_<1?_:0,c.which=e.which,c},when(l){if(!e)return 0;if(l>e.s)return e.t+(l-e.s)/Math.max(e.v,4);let c=r.length-1;for(;c>0&&r[c][1]>l;)c--;let[h,g]=r[c],[d,u]=r[c+1]||r[c];return u>g?h+(Ke((l-g)/(u-g),0,1)||0)*(d-h):h}}}var ln=i=>document.getElementById(i),C0="ABCDEFGHJKLMNPRSTUVYZ",kb=4600,Bb=.1,da=[[[0,0,0,0],"#e0404a"],[[.12,.42,1.9,1],"#5b8cff"],[[1.7,.85,.05,1],"#f5b02e"],[[.25,1.3,.35,1],"#3ecb74"]],yu=da.length;function L0({ui:i,askName:e,race:t,back:n}){let s=null,r="",a=null,o={},l=[],c=0,h=0,g=0,d=new Map,u=-1,p=[-1,0],_=0,f=0,m=0,x=new Map,b="",M=()=>Object.entries(o).map(([V,he])=>({id:V,...he,me:V===s?.uid})).sort((V,he)=>V.z-he.z||(V.id<he.id?-1:1)),T=()=>xt.get("ad")||"",S=V=>Math.min(yu-1,Math.max(0,V.r|0)),v=(V,he)=>{let[W,z,K]=String(V.b||"").split(":").map(Number);return W===he?{ms:z,falls:K}:null},y=V=>Io(V.n)==="n_bad"?"\u2022\u2022\u2022":V.n,C=()=>!!a&&a.s===s?.uid,w=()=>!!a?.y&&!!a.t&&s.now()<a.t+(So+6)*1e3&&M().some(V=>V.h===a.y&&!v(V,a.y)),P=()=>(s.now()-g)/1e3,R=V=>Promise.race([V,new Promise((he,W)=>setTimeout(()=>W(new Error("no answer")),12e3))]);async function E(V){if(f||r)return;let he=f=++m,W=()=>{if(he!==f)throw"gone"};b="",ge();let z="";try{s??=await R(T0()),W();let K=s.uid,te={n:T(),z:s.stamp};if(V){let ne=await R(s.get(V)),ve=Object.entries(ne?.k||{}).filter(([we])=>we!==K);if(W(),!ve.length||!ne.b)throw"l_none";if(ne.b.h!==Se.id){if(!mr[ne.b.h])throw"l_none";s.close(),location.search=`?h=${ne.b.h}&oda=${V}${/[?&]net=local\b/.test(location.search)?"&net=local":""}`;return}if(ve.length>=yu)throw"l_full";te.r=I(ve.map(([,we])=>we.r)),c=ne.b.y,z=V,await R(F(z)),await R(s.set(`${z}/k/${K}`,te))}else{for(let ne=0;ne<9&&!z;ne++){let ve=Array.from({length:4},()=>C0[Math.floor(Math.random()*C0.length)]).join("");await R(s.get(ve+"/k"))||(z=ve)}if(W(),!z)throw"l_off";c=0,await R(F(z)),await R(s.update(z,{b:{h:Se.id,s:K,y:0,t:0,z:s.stamp},["k/"+K]:{...te,r:0}}))}W(),r=z,x.clear(),H()}catch(K){if(he!==f)return f||r||k();b=typeof K=="string"?K:"l_off",typeof K!="string"&&console.warn(K),k()}f=0,ge()}let I=V=>[0,1,2,3].find(he=>!V.includes(he))??yu-1,F=V=>Promise.all([s.whenGone(`${V}/k/${s.uid}`),s.whenGone(`${V}/p/${s.uid}`)]);function k(){for(let V of l)V();l=[],s?.close(),s=null,a=null,o={},d.clear(),h=0}async function D(){let V=s,he=r,W=s?.uid,z=C()&&M().length<2;if(r="",f=0,V&&he)try{for(let K of l)K();l=[],await Promise.race([Promise.all([V.update(he,{["k/"+W]:null,["p/"+W]:null,...z&&{b:null}}),V.stay(`${he}/k/${W}`),V.stay(`${he}/p/${W}`)]),new Promise(K=>setTimeout(K,1500))])}catch{}s===V&&k(),ge()}function H(){let V=s.uid,he=()=>{b="l_off",r="",k(),ge()},W=!0;l=[s.on(`${r}/k`,z=>{for(let[ne,ve]of Object.entries(o))!z?.[ne]&&a?.y&&v(ve,a.y)&&x.set(ne,ve);o=z||{};let K=M();if(!o[V])return ge();let te=o[V];K.some(ne=>!ne.me&&ne.r===te.r&&(ne.z<te.z||ne.z===te.z&&ne.id<V))&&s.update(`${r}/k/${V}`,{r:I(K.filter(ne=>!ne.me).map(ne=>ne.r))}),a&&!o[a.s]&&K[0]?.me&&s.update(`${r}/b`,{s:V,z:s.stamp}),J(),ge()},he),s.on(`${r}/b`,z=>{a=z,J(),ge()},he),s.each(`${r}/p`,(z,K)=>z!==V&&d.get(z)?.push(K),he),s.connected(async z=>{if(z&&!W&&r){let K=o[V]||{n:T(),r:I(M().map(te=>te.r))};await F(r),await s.set(`${r}/k/${V}`,{...K,n:T(),z:s.stamp})}W=z})]}let U=V=>V.z<=a.z;function J(){let V=o[s?.uid];!a||!V||a.y<=c||(c=a.y,U(V)&&a.t>s.now()-So*1e3&&Q())}async function q(){!C()||w()||await s.update(`${r}/b`,{y:a.y+1,t:Math.round(s.now())+kb,z:s.stamp})}function Q(){let V=M().filter(U).sort((K,te)=>K.r-te.r);x.clear(),h=a.y,g=a.t,u=-1,_=0,p=[-1,0],d=new Map;let he=K=>mu+(K-(V.length-1)/2)*1.5,W=V.flatMap((K,te)=>{if(K.me)return[];let ne=R0(he(te));return d.set(K.id,ne),[{name:y(K),tint:da[S(K)][0],css:da[S(K)][1],player:ne}]}),z=Math.max(0,V.findIndex(K=>K.me));s.update(`${r}/k/${s.uid}`,{h,b:null}),t({d:he(z),tint:da[S(V[z]||{r:0})][0],css:da[S(V[z]||{r:0})][1],others:W.slice(0,yu-1)})}function Z(V,he){if(!h||!s)return;let W=P();he&&p[0]<0&&(p=[he.no,W-V.fall*Si]),he||(p=[-1,0]),!(W<u+Bb||_&&W>_+3)&&(u=W,s.set(`${r}/p/${s.uid}`,A0(W,V,...p)))}function Y(V){!h||!s||(_=P(),s.update(`${r}/k/${s.uid}`,{b:`${h}:${V.ok?Math.round(V.t*1e3):-1}:${Math.min(99,V.falls)}`}))}let se=(V,he,W)=>{let z=document.createElement(V);return he&&(z.className=he),W!==void 0&&(z.textContent=W),z},B=()=>[...x].filter(([V,he])=>!o[V]&&v(he,a?.y)).map(([V,he])=>({id:V,...he,left:!0}));function j(){let V=a?.y||0;return[...M(),...B()].map(he=>({...he,res:V?v(he,V):null,on:V>0&&he.h===V})).sort((he,W)=>ee(he)-ee(W)||he.z-W.z)}let ee=V=>V.res?V.res.ms>0?V.res.ms:2e9:V.on?1e9:3e9,oe="";function ge(){let V=!!r,he=V&&w(),W=V&&j().find(ve=>ve.me);if(ln("lout").hidden=V,ln("lin").hidden=!V,ln("lerr").textContent=f?De("b_wait"):b?De(b):"",ln("lmake").disabled=!!f,ln("lclose").textContent=De(V?"l_leave":"close"),ln("lback").hidden=!(V&&h&&!_&&he),!V)return;ln("lkod").textContent=r;let z=j().map((ve,we)=>{let Re=se("li",ve.me?"me":""),Xe=se("i");return Xe.style.background=da[S(ve)][1],Re.append(se("b","",ve.res?.ms>0?String(we+1):""),Xe,se("span","nm",ve.me?De("b_you",ve.n):y(ve)),se("span","x",ve.left?De("l_left"):ve.id===a?.s?De("l_host"):""),se("span","tm",ve.res?ve.res.ms>0?Yn(ve.res.ms/1e3,2):De("l_late"):ve.on?De("l_riding"):De("l_ready"))),Re}),K=z.map(ve=>ve.outerHTML).join("");K!==oe&&ln("lmen").replaceChildren(...z),oe=K;let te=M().length<2,ne=M().find(ve=>ve.id===a?.s);ln("lgo").hidden=!C()||he,ln("lgo").disabled=te,ln("lgo").textContent=De(a?.y?"l_again":"l_go"),ln("lnote").textContent=he?W?.on&&!W.res?"":De("l_wait"):te?De("l_alone"):C()?"":De("l_host2",ne?y(ne):"\u2026")}setInterval(()=>r&&document.documentElement.dataset.scr==="room"&&ge(),1e3);let Me={open(){b="",i.show("room"),ge()},async close(){(r||f)&&await D(),i.show("menu"),n()},get busy(){return document.documentElement.dataset.scr==="room"},get racing(){return h>0&&!!r},get inRoom(){return!!r},time:P,step:Z,finish:Y,paint:ge,rank(V){let he=[...M().filter(K=>K.h===h||K.me),...B()],W=P(),z=1;for(let K of he){if(K.me)continue;let te=v(K,h);(te?te.ms>0&&te.ms<W*1e3:(d.get(K.id)?.heard??-1)>=0&&d.get(K.id).when(V.s)<W)&&z++}return[z,he.length]},show(){i.show("room"),ge()},renamed(){r&&s.update(`${r}/k/${s.uid}`,{n:T()})},async start(){let V=new URLSearchParams(location.search).get("oda");!ri||!/^[A-Za-z]{4}$/.test(V||"")||(Me.open(),e(()=>E(V.toUpperCase())))}};return ln("live1").hidden=!ri,ln("live1").addEventListener("click",Me.open),ln("lclose").addEventListener("click",Me.close),ln("lback").addEventListener("click",()=>i.show("hud")),ln("lmake").addEventListener("click",()=>e(()=>E())),ln("lgo").addEventListener("click",V=>{V.currentTarget.blur(),q()}),ln("lform").addEventListener("submit",V=>{V.preventDefault();let he=ln("lcode").value.trim().toUpperCase();ln("lcode").blur(),/^[A-Z]{4}$/.test(he)?e(()=>E(he)):(b="l_bad",ge())}),ln("lshare").addEventListener("click",V=>{V.currentTarget.blur(),i.share(De("l_text",De(Se.id+"_name"),r),`${location.origin}${location.pathname}?h=${Se.id}&oda=${r}`)}),addEventListener("pagehide",()=>r&&s?.close()),addEventListener("pageshow",V=>V.persisted&&r&&s?.open()),Me}var P0=[.98,.69,.06,6],I0=[.9,.87,.79,6],Ld=[.62,.66,.68,0],Pd=[.45,.52,.55,0],D0=[.73,.71,.68,2],_u=[.42,.38,.35,2],Id=[.12,.3,.26,0],N0=[.5,.55,.57,1],zb=[.5,.53,.56,1],Dd=[.13,.17,.15,0],fa=[.9,.92,.93,0],Hb=[.86,.84,.77,5],Vb=[.5,.6,.7,0],F0=[.8,.84,.87,0],Gb=[.24,.3,.36,0],Nd=[.14,.19,.24,0],Wb=[.6,.56,.5,2];function U0({W:i,S:e,U:t,at:n,put:s,group:r,random:a,tools:{tube:o,box:l,merge:c,paint:h,roundStone:g}}){let d=i.extra,u=a(907),p=(B=0,j=0,ee=0)=>new X(B,j,ee),_=e.s0+(e.n-4)*e.step,f=(B,j,ee)=>h(new Cs(new as(B.map(([oe,ge])=>new Te(oe,ge))),{depth:j,bevelEnabled:!1}).translate(0,0,-j/2),ee),m=.052,x=(B,j,ee)=>{let oe=[f([[-m,-.35],[m,-.35],[m,.99],[-m,.93]],.022,B),f([[-m,.93],[m,.99],[m,1.12],[-m,1.05]],.024,j),f([[-m,1.05],[m,1.12],[m,1.135],[-m,1.065]],.026,B)];return ee&&oe.push(f([[-m-.001,.76],[m+.001,.79],[m+.001,.86],[-m-.001,.83]],.026,Pd)),c(oe)},b=(B,j,ee)=>B.filter(([oe,,ge])=>!!ge===j&&oe>e.s0+6&&oe<_).map(([oe,ge])=>n(oe,ge,-.02,ee+(u()-.5)*.22,(u()-.5)*.09));s(x(P0,Ld,!1),b(d.right,!1,0)),s(x(I0,Ld,!1),b(d.right,!0,0)),s(x(P0,Pd,!0),b(d.left,!1,Math.PI)),s(x(I0,Pd,!0),b(d.left,!0,Math.PI));let M=[],T=(B,j,ee,oe=14)=>{for(let ge=0;ge<oe;ge++)for(let Me of[ge,ge+1]){let V=Me/oe;M.push(B.x+(j.x-B.x)*V,B.y+(j.y-B.y)*V-4*V*(1-V)*ee,B.z+(j.z-B.z)*V)}},S=c([o(.15,.105,10.1,-.5,D0,10),l(2.1,.11,.1,0,9.05,.12,_u),...[-.95,.95].map(B=>o(.045,.05,.2,9.1,Id,7).translate(B,0,.12)),o(.045,.05,.2,9.6,Id,7)]),v=d.line.map(([B,j])=>e.at(B,j,0,p())),y=v.map((B,j)=>{let ee=v[Math.max(0,j-1)],oe=v[Math.min(v.length-1,j+1)];return Math.atan2(oe.x-ee.x,oe.z-ee.z)}),C=(B,j)=>(j?p(j*.95*Math.cos(y[B]),9.3,-j*.95*Math.sin(y[B])):p(0,9.8,0)).add(v[B]),w=new ft;s(S,v.map((B,j)=>new Ye().compose(B,w.setFromEuler(new hn(0,y[j],0)).clone(),p(1,1,1))));for(let B=0;B<v.length-1;B++)for(let j of[-1,0,1])T(C(B,j),C(B+1,j),C(B,j).distanceTo(C(B+1,j))*.013);let[P,R]=d.trafo,E=d.line.reduce((B,j,ee)=>Math.abs(j[0]-P)<Math.abs(d.line[B][0]-P)?ee:B,0),I=(B,j)=>o(.14,.11,9.2,-.5,D0,10).applyMatrix4(new Ye().makeRotationZ(j)).translate(B,0,0);s(c([I(-.95,-.02),I(.95,.02),l(2.5,.2,.2,0,8.6,0,_u),l(.62,.95,.5,.28,5.95,0,N0),l(1.9,.09,.09,0,5.45,.18,_u),l(1.9,.09,.09,0,6.05,.18,_u),...[.1,.28,.46].map(B=>o(.035,.05,.32,6.42,Ld,7).translate(B,0,0)),...[-.9,0,.9].map(B=>o(.05,.06,.2,8.7,Id,7).translate(B,0,0))]),[n(P,R,0,.35,0)]);let F=e.at(P,R,8.85,p());T(C(E,1),F,.5);let k=[],D=p();for(let B=196;B<436;B+=1.7){e.at(B-80,0,1.6,D);let j=-20,ee=-9;for(let oe=-14;oe>-150;oe-=2){let ge=e.at(B,oe,0,p()),Me=(ge.y-D.y)/Math.hypot(ge.x-D.x,ge.z-D.z);Me>ee&&(ee=Me,j=oe)}for(let oe=0;oe<2;oe++){if(u()<.38)continue;let ge=.22+u()**2.2*.85,Me=e.at(B+u()*1.7,j+(u()-.6)*5,ge*.18,p());k.push(new Ye().compose(Me,w.setFromEuler(new hn((u()-.5)*.6,u()*6.3,(u()-.5)*.6)).clone(),p(ge*(.9+u()*.8),ge*(.45+u()*.45),ge*(.8+u()*.6))))}}s(h(g(1),[.33,.31,.3,7]),k);let H=[];for(let[B,j]of d.fence){let ee=Math.hypot(j[0]-B[0],j[1]-B[1]),oe=Math.atan2(j[0]-B[0],j[1]-B[1]);for(let ge=0;ge<ee;ge+=.185)H.push(n(B[0]+(j[0]-B[0])*ge/ee,B[1]+(j[1]-B[1])*ge/ee,-.03+(u()-.5)*.05,oe,(u()-.5)*.05))}s(c([l(.095,1.5,.02,0,.75,0,Dd),l(.19,.08,.04,0,.42,-.03,Dd),l(.19,.08,.04,0,1.12,-.03,Dd)]),H);let U=({w:B,d:j,h:ee,rise:oe,wall:ge,roof:Me,over:V=.3,wins:he=[],ends:W=[],door:z})=>{let K=[l(B,ee+1.2,j,0,(ee-1.2)/2,0,ge)],te=-V*(oe/(j/2)),ne=(we,Re,Xe,Ve=0)=>{let G=new as(we.map(([Qe,Ie])=>new Te(Qe,Ie)));K.push(h(new Cs(G,{depth:Re,bevelEnabled:!1}).translate(0,ee,-Re/2).rotateY(Math.PI/2).translate(Ve,0,0),Xe))};ne([[-j/2,0],[0,oe],[j/2,0]],B,ge);let ve=j/2+V;ne([[-ve,te],[0,oe],[ve,te],[ve,te+.09],[0,oe+.1],[-ve,te+.09]],B+V*2,Me);for(let we of[-1,1])ne([[-ve,te-.1],[0,oe-.08],[ve,te-.1],[ve,te+.1],[0,oe+.11],[-ve,te+.1]],.06,Gb,we*(B/2+V));for(let[we,Re,Xe,Ve,G]of he)K.push(l(Xe+.18,Ve+.18,.14,we,G,Re*(j/2),fa),l(Xe,Ve,.26,we,G,Re*(j/2),Nd),l(.07,Ve,.38,we+Xe*.12,G,Re*(j/2),fa));for(let[we,Re,Xe,Ve,G]of W)K.push(l(.2,Ve,Xe,Re*(B/2),G,we,Nd),l(.32,Ve,.07,Re*(B/2),G,we,fa));return z&&K.push(l(.12,1.85,1.1,z*(B/2),.95,0,fa),l(.24,.95,.72,z*(B/2),1.25,0,Nd)),c(K)},J=Math.PI/2;s(U({w:3.4,d:2.7,h:1.95,rise:.62,wall:Hb,roof:Vb,over:.28,door:1}),[n(d.hut[0],d.hut[1],.05,J-.12,0)]);let[q,Q,Z]=d.house;s(U({w:15.5,d:8.4,h:2.65,rise:1.35,wall:fa,roof:F0,over:.45,wins:[[-4.6,1,1.5,1.15,1.6],[-.4,1,1.5,1.15,1.6],[4.2,1,.9,.8,1.7],[-4,-1,1.5,1.1,1.6],[3,-1,1.5,1.1,1.6]],ends:[[-1.7,1,1.5,1.15,1.6],[1.9,1,1.5,1.15,1.6],[0,-1,1.4,1.1,1.6]]}),[n(q,Q,.1,Z,0)]),s(U({w:9,d:5.6,h:2.5,rise:.8,wall:fa,roof:F0,over:.35,wins:[[-2.4,1,.8,.7,1.7],[1.6,1,.8,.7,1.7]]}),[n(q+4.8,Q-10.5,.1,Z,0)]);for(let[B,j,ee,oe,ge,Me]of d.barn)s(U({w:ee,d:oe,h:ge,rise:oe*.16,wall:[.72,.75,.76,0],roof:[.56,.58,.58,0],over:.4,ends:[[0,1,2.6,2.4,1.3]]}),[n(B,j,0,J+Me,0)]);s(o(.045,.04,1.35,-.3,Wb,7),d.stakes.map(([B,j])=>n(B,j,0,0,(u()-.5)*.12))),s(c([o(.034,.034,2.9,-.4,zb,9),l(.02,.42,.62,.05,2.2,0,N0)]),d.sign.map(([B,j],ee)=>n(B,j,0,.12-ee*.3,.015)));let Y=new St;Y.setAttribute("position",new mt(M,3));let se=new Rs(Y,new ht({vertexShader:Co,fragmentShader:Lo,uniforms:{...t},transparent:!0,depthWrite:!1}));return se.frustumCulled=!1,r.add(se),r}var pa=[.66,.69,.72,1],ms=[.6,.635,.665,1],O0=[.4,.43,.46,1],No=[.93,.17,.15,0],qi=[.98,.98,.98,0],Fd=[.43,.39,.37,2],qb=[.4,.4,.41,5],Ud=[.29,.32,.35,0],Mu=[.09,.1,.12,0],k0=[.2,.185,.17,7],Xb=yt+`
attribute vec4 color; varying vec4 vC; varying vec3 vW, vN, vO;
void main() {
  vC = color; vO = position; vec4 w = vec4(position, 1.); mat3 m = mat3(modelMatrix);
  vec3 n = normal;
  #ifdef USE_INSTANCING
    mat3 im = mat3(instanceMatrix); w = instanceMatrix * w; n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));   // right for stretched things too
  #endif
  vN = m * n; w = modelMatrix * w; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Yb=yt+`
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
  gl_FragColor = vec4(FIN(c, vW, D), 0.); }`,Jn=(i=0,e=0,t=0)=>new X(i,e,t),Od=i=>()=>(i=i*16807%2147483647)/2147483647,Er=(i,e)=>{let t=i.attributes.position.count,n=new Float32Array(t*4);for(let s=0;s<t;s++)n.set(e,s*4);return i.setAttribute("color",new At(n,4)),i},Gt=(i,e,t,n,s,r=10)=>{let a=new Yr(e,i,t,r,1);return a.translate(0,n+t/2,0),Er(a,s)},Ot=(i,e,t,n,s,r,a)=>{let o=new rs(i,e,t);return o.translate(n,s,r),Er(o,a)},bu=(i,e,t,n)=>{let s=new Yr(i,i,.012,18);return s.rotateX(Math.PI/2),s.translate(0,e,t),Er(s,n)};function Xi(i){let e=0,t=0;for(let l of i)e+=l.attributes.position.count,t+=l.index?l.index.count:l.attributes.position.count;let n={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*4)},s=new Uint32Array(t),r=0,a=0;for(let l of i){let c=l.attributes.position.count;for(let h in n)n[h].set(l.attributes[h].array,r*(h==="color"?4:3));if(l.index)for(let h of l.index.array)s[a++]=h+r;else for(let h=0;h<c;h++)s[a++]=h+r;r+=c}let o=new St;for(let l in n)o.setAttribute(l,new At(n[l],l==="color"?4:3));return o.setIndex(new At(s,1)),o}var V0=i=>new ht({vertexShader:Xb,fragmentShader:Yb,uniforms:{...i}}),Zb=i=>Xi([Gt(.112,.105,.06,-.02,ms,16),Gt(.092,.082,4.62,-.4,pa,16),Gt(.082,.064,.1,4.22,ms,16),Gt(.064,.048,3.9,4.3,ms,14),Ot(.1,.36,.05,i*.02,.98,.075,ms),Ot(.62,.045,.05,i*.3,8.15,0,ms),Ot(.5,.055,.21,i*.66,8.145,0,O0),Ot(.34,.05,.15,i*.6,8.19,0,O0),Ot(.4,.012,.16,i*.68,8.112,0,[.8,.82,.8,0]),Gt(.095,.095,.1,.55,qi,16)]),Kb=()=>Xi([Gt(.021,.021,.78,-.1,No,8),Gt(.0225,.0225,.07,.68,qi,8),Gt(.02,.02,.62,.75,No,8),Gt(.0215,.0215,.07,1.37,qi,8),Gt(.018,.016,.36,1.44,No,8)]),B0=i=>Xi([Gt(.032,.03,2.75,-.3,Ud),Gt(.036,.036,.1,.46,qi),...i?[Ot(.17,.46,.03,0,2.6,.045,Mu),bu(.052,2.71,.064,qi),bu(.052,2.49,.064,qi)]:[Ot(.17,.5,.03,0,2.62,.045,Mu),Ot(.082,.36,.012,0,2.62,.064,qi)]]);function Jb(i,e,t,n){let s=[.23,.195,.19,5],r=[.78,.78,.76,0],a=[.4,.46,.53,0],o=[1.02,.76,.44,4],l=e*.24,c=[Ot(i,t+.15,e,0,t/2-.075,0,s),Ot(i-.3,6,e-.3,0,-3.1,0,qb),Ot(.5,1.2,.5,i*.2,t+l+.1,0,[.3,.28,.29,0])],h=(p,_,f)=>{let m=new as(p.map(([x,b])=>new Te(x,b)));c.push(Er(new Cs(m,{depth:_,bevelEnabled:!1}).translate(0,t,-_/2).rotateY(Math.PI/2),f))},g=e/2+.45,d=-.45*(l/(e/2));h([[-e/2,0],[0,l],[e/2,0]],i,s),h([[-g,d],[0,l],[g,d],[g,d+.12],[0,l+.12],[-g,d+.12]],i+.9,s),h([[-g-.06,d+.1],[0,l+.1],[g+.06,d+.1],[g,d+.4],[0,l+.46],[-g,d+.4]],i+1,[.85,.9,.95,3]);let u=(p,_,f,m)=>{for(let x of[Ot(1.16,1.12,.05,0,0,0,r),Ot(.96,.92,.07,0,0,0,m?o:a),Ot(.06,.92,.09,0,0,0,r)])c.push(x.rotateY(f).translate(p,t*.55,_))};for(let p=-i/2+1.4;p<i/2-1;p+=2.6)for(let _ of[-e/2,e/2])u(p,_,0,n&&p<-i/2+3);return u(-i/2,0,Math.PI/2,n),Xi(c)}var $b=[.93,.74,.12,0],z0=[.3,.26,.24,2],jb=()=>{let i=(e,t,n,s,r,a)=>{let o=new rs(e,1,t,1,6,1),l=o.attributes.position,c=new Float32Array(l.count*4);for(let h=0;h<l.count;h++){let g=l.getY(h)+.5,d=Math.min(.999,g)*(a.length-1),u=Math.floor(d);l.setY(h,n+(s-n)*g+l.getX(h)/e*.055*(r+(1-r)*g));for(let p=0;p<3;p++)c[h*4+p]=a[u][p]+(a[u+1][p]-a[u][p])*(d-u);c[h*4+3]=6}return o.setAttribute("color",new At(c,4)),o};return Xi([i(.118,.022,-.12,.8,0,[[.56,.4,.29],[.54,.4,.29],[.49,.41,.32],[.52,.47,.39]]),i(.121,.026,.655,.803,1,[[.49,.52,.56],[.52,.55,.59]])])},Qb=()=>{let i=[Ot(4.6,.16,.16,0,8.3,0,z0)];for(let e of[-1.75,1.75])i.push(Gt(.15,.11,9.6,-.6,z0,9).translate(e,0,0));for(let e of[-2.15,0,2.15])i.push(Gt(.05,.06,.5,7.72,[.42,.33,.3,0],8).translate(e,0,0));return Xi(i)},H0=i=>{let e=[Gt(.03,.03,2.85,-.4,pa,10)];if(i==="limit")e.push(bu(.36,2.05,.04,No),bu(.275,2.05,.052,qi),Ot(.22,.045,.012,0,2.05,.058,Mu)),e.push(Ot(.4,.4,.02,0,0,0,qi).rotateZ(Math.PI/4).translate(0,1.32,.04),Ot(.3,.3,.02,0,0,0,$b).rotateZ(Math.PI/4).translate(0,1.32,.052));else{let t=[.2,.21,.23,0],n=[.05,.055,.06,0],s=[.42,.43,.4,0];e.length=0;for(let r of[-.85,.85])e.push(Gt(.06,.06,2.2,-.4,pa,10).translate(r,0,0));e.push(Ot(3,1.25,.14,0,2.38,0,t),Ot(2.76,.2,.02,0,2.82,.075,s),Ot(1.98,.46,.02,-.38,2.38,.075,n),Ot(.56,.46,.02,1.02,2.38,.075,n),Ot(2.76,.22,.02,0,1.94,.075,[.24,.25,.27,0])),e.push(Ot(.34,.46,.26,.85,.42,.02,ms),Gt(.012,.012,.28,3,pa,6).translate(-.82,0,0),Gt(.016,.016,.16,3,pa,6).translate(.72,0,0),Ot(.09,.09,.09,.72,3.2,0,ms))}return Xi(e)},kd=i=>{let e=new to(1,i),t=e.attributes.position,n=Jn();for(let r=0;r<t.count;r++){n.fromBufferAttribute(t,r);let a=1+.16*Math.sin(n.x*3.1+1.3)*Math.sin(n.y*2.3+.4)+.12*Math.sin(n.z*4.3+n.x*1.7);t.setXYZ(r,n.x*a,n.y*a,n.z*a)}let s=e.attributes.normal;for(let r=0;r<t.count;r++)n.fromBufferAttribute(t,r).normalize(),s.setXYZ(r,n.x,n.y,n.z);return e},ew=()=>Xi([Gt(.055,.04,10.2,-.3,pa,8),Ot(1.2,.04,.04,0,9.4,0,ms),Gt(.06,.06,.16,9.42,Mu,8).translate(-.58,0,0),Ot(.05,.26,.3,.58,9.55,0,qi),Ot(.62,.5,.05,0,2.5,.12,[.1,.12,.2,0]),Ot(.4,.5,.24,0,1.6,.14,ms)]);function tw(i,e,t,n,s,r){let a=Od(4711),o=[],l=e.s0+(e.n-4)*e.step;for(let R of(i.extra||{}).posts||[])if(R>e.s0+6&&R<l)for(let E of[-1,1])o.push(n(R,E*3.41,-.02,E>0?0:Math.PI,(a()-.5)*.07));s(jb(),o),s(H0("limit"),[n(372,5.4,0,0,.02)]),s(H0("board"),[n(228,9.5,0,0,0)]);let c=[Er(kd(0),k0),Er(kd(1),k0)],h=new ft,g=Jn(0,1,0),d=new Map,u=r.children.length;for(let[R,E,I,F,k,D,H,U,J]of zm(i,e,Se.PAL[0].sun.clone().normalize())){let q=Math.floor(J/80)*2+(F>.085?1:0);d.has(q)||d.set(q,[]),d.get(q).push(new Ye().compose(Jn(R,E+F*(.86-H),I),h.setFromAxisAngle(g,k),Jn(F*D,F*H,F*U)))}for(let[R,E]of d)s(c[R&1],E),r.children[r.children.length-1].userData.from=Math.floor(R/2)*80;let p=r.children.slice(u);r.userData.tick=R=>{for(let E of p)E.visible=E.userData.from>R-110&&E.userData.from<R+300};let _=i.extra||{};for(let R of _.mast||[])s(ew(),[n(R.s,R.d,0,.6,0)]);let f=[],m=[],x=R=>15+2.5*Math.sin(R*.011),b=[];for(let R=938;R<1570;R+=4)f.push(n(R,x(R),0,0,(a()-.5)*.08)),b.push([R,x(R)]);s(Gt(.045,.04,1.35,-.3,Fd,7),f);for(let R=0;R<b.length-1;R++)for(let E of[.34,.66,.98]){let I=e.at(b[R][0],b[R][1],E,Jn()),F=e.at(b[R+1][0],b[R+1][1],E,Jn());m.push(I.x,I.y,I.z,F.x,F.y,F.z)}let M=(_.towers||[]).map(R=>{let E=Math.abs(R.d)<11?R.d<0?-11.5:11.5:R.d;return Math.abs(E)<168&&R.s>e.s0+6&&R.s<l?e.at(R.s,E,0,Jn()):Jn(R.x,R.y+e.m*R.z+e.lift(R.x,R.y,R.z),R.z)}),T=[],S=new ft,v=1.17,y=1.6,C=Jn(v,y,v);M.forEach((R,E)=>{let I=M[Math.max(0,E-1)],F=M[Math.min(M.length-1,E+1)];R.yaw=Math.atan2(F.x-I.x,F.z-I.z),T.push(new Ye().compose(R,S.setFromEuler(new hn(0,R.yaw,0)),C))}),s(Qb(),T);for(let R=0;R<M.length-1;R++)for(let E of[-2.15,0,2.15]){let I=H=>Jn(H.x+E*v*Math.cos(H.yaw),H.y+7.72*y,H.z-E*v*Math.sin(H.yaw)),F=I(M[R]),k=I(M[R+1]),D=F.distanceTo(k)*.022;for(let H=0;H<12;H++)for(let U of[H,H+1]){let J=U/12,q=F.clone().lerp(k,J);m.push(q.x,q.y-4*J*(1-J)*D,q.z)}}let w=new St;w.setAttribute("position",new mt(m,3));let P=new Rs(w,new ht({vertexShader:Co,fragmentShader:Lo,uniforms:{...t},transparent:!0,depthWrite:!1}));return P.frustumCulled=!1,r.add(P),r}function G0(i,e,t){let n=new bn,s=Od(77+e.k*991),r=V0(t),a=Jn(),o=e.s0+4,l=e.s0+(e.n-4)*e.step,c=(f,m,x=0,b=0,M=0)=>(e.at(f,m,x,a),new Ye().compose(a,new ft().setFromEuler(new hn(0,b-e.path(f).th,0)).multiply(new ft().setFromAxisAngle(Jn(0,0,1),M)),Jn(1,1,1))),h=(f,m)=>{if(!m.length)return;let x=new Ga(f,r,m.length);m.forEach((b,M)=>x.setMatrixAt(M,b)),x.frustumCulled=!1,n.add(x)},g=(f,m,x)=>{for(let b=Math.ceil(o/f)*f+m;b<l;b+=f)x(b,i.edges(b))};if(gr)return tw(i,e,t,c,h,n);if(nn)return U0({W:i,S:e,U:t,at:c,put:h,group:n,random:Od,tools:{tube:Gt,box:Ot,merge:Xi,paint:Er,roundStone:kd}});let d=[],u=[],p=[],_=[];if(e.k<2?(g(43,12,(f,m)=>d.push(c(f,e.k===0?Math.max(m[1],2.6)+2.15:Math.min(m[0],-2.9)-1.7))),g(20.5,0,(f,m)=>{let x=(s()-.5)*2;u.push(c(f+x,Math.max(m[1],2.5)+.85+s()*.25,0,0,-.1-s()*.1),c(f+6+x,Math.min(m[0],-2.6)-.95-s()*.3,0,0,.13+s()*.13))})):(g(25,0,(f,m)=>{s()>.55&&u.push(c(f+s()*6,Math.min(i.edges(f)[0],-2.6)-1.5,0,0,.05+s()*.16))}),g(12.5,0,(f,m)=>{p.push(c(f,Math.max(m[1],2.8)+.95,0,0,(s()-.5)*.02)),_.push(c(f+4,Math.min(m[0],-2.8)-1.05,0,0,(s()-.5)*.03))})),h(Zb(e.k===0?-1:1),d),h(Kb(),u),h(B0(!1),p),h(B0(!0),_),e.k===0){let f=[],m=[],x=[];for(let M=-40;M<l;M+=46){let T=33+3*Math.sin(M*.02);f.push(c(M,T)),m.push(e.at(M,T,6.75,Jn()))}h(Xi([Gt(.11,.08,7.4,-.4,Fd,9),Ot(1.5,.1,.1,0,6.7,0,Fd),Gt(.03,.03,.16,6.75,Ud,6).translate(-.65,0,0),Gt(.03,.03,.16,6.75,Ud,6).translate(.65,0,0)]),f);for(let M=0;M<m.length-1;M++)for(let T of[-.65,.65])for(let S=0;S<8;S++)for(let v of[S,S+1]){let y=v/8,C=m[M].clone().lerp(m[M+1],y);x.push(C.x+T,C.y+.12-4*y*(1-y)*.9,C.z)}let b=new St;b.setAttribute("position",new mt(x,3)),n.add(new Rs(b,new ht({vertexShader:Co,fragmentShader:Lo,uniforms:{...t},transparent:!0,depthWrite:!1})))}for(let[f,m,x,b,M,T,S,v]of od[e.k])h(Jb(M,T,S,v),[c(f,m,-.12,b)]);return n}function W0(i,e,t,n,s){let r=new bn,a=i.edges(n),o=a[0]-1.3,l=a[1]+1.3,c=l-o,h=V0(t),g=Gt(.06,.06,4.6,-.3,No,12);for(let m of[o,l]){let x=new gt(g,h);e.at(n,m,0,x.position),r.add(x)}let d=document.createElement("canvas");d.width=1024,d.height=160;let u=d.getContext("2d"),p=new qa(d);p.anisotropy=8;let _=()=>{u.fillStyle="#b3202a",u.fillRect(0,0,1024,160),u.fillStyle="#f3f6fa",u.font='700 118px "Barlow Condensed","Arial Narrow",Arial,sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(De(s),512,86);for(let m=0;m<6;m++)for(let x=0;x<4;x++)(m+x)%2&&(u.fillRect(m*27,x*40,27,40),u.fillRect(1024-(m+1)*27,x*40,27,40));p.needsUpdate=!0};_();let f=new gt(new os(c,c*.155,40,1),new ht({vertexShader:o0,fragmentShader:l0,uniforms:{...t,uFl:{value:p}},side:Jt}));return e.at(n,(o+l)/2,3.85,f.position),f.rotation.y=-e.path(n).th,r.add(f),r.userData.relabel=_,r}var nw=yt+`
attribute vec4 aI, aJ, aK; // foot + size | picture (x, y, w, h) | ground slope x, z, phase, width
varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.1 + aK.z * 40.) * .6 + sin(uTime * 5.3 + aK.z * 90.) * .4; q.x += sway * (.006 + .010 * uAtm.z) * q.y * q.y;
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .12; // a little towards the viewer, so snow bumps do not cut it
  vW = w; float u = fract(aK.z * 7.3) < .5 ? position.x + .5 : .5 - position.x; vUv = aJ.xy + vec2(u, position.y) * aJ.zw; vFade = smoothstep(260., 170., D) * smoothstep(1.2, 2.6, D); vTone = .84 + .32 * fract(aK.z * 13.1);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,iw=yt+oa+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard;
  vec3 raw = lin(t.rgb); float straw = smoothstep(.10, .30, t.g - t.b); // dry grass: under this grey sky the film shows it pale, dusted with frost, never yellow
  raw = mix(raw, mix(vec3(dot(raw, vec3(.3, .6, .1))), raw, .42) * 1.12 + .035, straw);
  vec3 c = raw * lin(uNearSnow) * 1.12 * vTone; gl_FragColor = vec4(FIN(c, vW, length(vW - uCam)), 1.); }`,sw=yt+rd+`
attribute vec4 aI, aJ, aK, aL; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.3 + aK.z * 40. + aI.x * .35) * .6 + sin(uTime * 5.9 + aK.z * 90.) * .4; q.x += (sway * (.010 + .025 * uAtm.z)) * q.y * (aL.w > .5 ? 1. : q.y * .06);
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .10;
  vW = w; vUv = aJ.xy + vec2(position.x + .5, position.y) * aJ.zw; vFade = smoothstep(aL.z, aL.z * .72, D) * smoothstep(1., 2.2, D);
  vec3 F = sideAt(aL.x, aL.y); vC = (aL.w < 0. ? vec3(.92, 1., 1.06) * -aL.w : mix(vec3(1.), clamp(F / vec3(.57, .35, .155), .25, 1.7), aL.w)) * (.86 + .28 * fract(aK.z * 13.1)) * 1.4;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,rw=yt+oa+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard; gl_FragColor = vec4(lin(t.rgb) * vC, 0.); }`,aw=i=>()=>(i=i*16807%2147483647)/2147483647,Bd=(i,e)=>[i*512,e*256,512,256],ow={scrub:[[0,0],[1,0],[2,0],[3,0]].map(i=>[...Bd(...i),1.7,.85]),heather:[[0,1],[1,1],[2,1],[3,1]].map(i=>[...Bd(...i),1.4,.7]),straw:[[0,2],[1,2],[2,2],[3,2]].map(i=>[...Bd(...i),1.2,.6]),belt:[[0,768,1024,256,3.4,.85],[1024,768,1024,256,3.4,.85]],birch:[0,1,2,3].map(i=>[i*512,1024,512,512,2.4,2.4])},lw={tuft:[0,1,2,3].map(i=>[i*512,0,512,256,1.3,.65]),sward:[0,1].map(i=>[i*1024,256,1024,256,3.4,.85]),poplar:[0,1,2,3].map(i=>[i*512,512,512,512,9,9]),bush:[0,1,2].map(i=>[i*512,1024,512,512,2.4,2.4]),scrub:[0,1].map(i=>[1536,1024+i*256,512,256,1.7,.85])},cw={tuft:110,sward:230,scrub:700,bush:700,poplar:1200},uw={scrub:.62,bush:.6,poplar:.5},hw=({ot:i,otData:e})=>(t,n)=>{let s=Math.min(Math.max(Math.round((t-i.t0)/i.dt),0),i.n-1),r=Math.round((n-i.d0)/i.dd);return r<0||r>=i.m?0:e[s*i.m+r]/255};function q0(i,e,t,n,s){let r=aw(131+e.k*77),a=[],o=new X,l=new X,c=new X,h=2048,g=1536,d=e.s0+2,u=e.s0+(e.n-4)*e.step,p=(T,S,v,y,C=.02)=>{let w=(nn?lw:ow)[T],P=w[r()*w.length|0];e.at(S,v,-C*y,o),e.at(S,v-.6,0,l),e.at(S,v+.6,0,c);let R=e.path(S).th,E=(c.y-l.y)/1.2;e.at(S-.6,v,0,l),e.at(S+.6,v,0,c);let I=(c.y-l.y)/1.2,F=Math.cos(R),k=Math.sin(R);a.push([S,o.x,o.y,o.z,P[5]*y,P[0]/h,(P[1]+P[3])/g,P[2]/h,-P[3]/g,E*F+I*k,E*k-I*F,r(),P[4]*y,S,v,cw[T],T==="tuft"||T==="sward"?.8:-uw[T]])},_=(T,S,v,y)=>{for(let C=d;C<u;C+=T)for(let w=S;w<v;w+=T){let P=C+r()*T,R=w+r()*T;y(P,R,km(e.k,P,R),r())}};if(nn){let T=hw(i.meta.grass),S=xn?.6:1,v=(y,C,w,P)=>{for(let R of[-1,1])for(let E=d;E<u;E+=y)for(let I=C;I<w;I+=y){let F=E+r()*y,k=R*(I+r()*y);P(F,k,T(F,k)*S,r())}};v(.8,4.75,9,(y,C,w,P)=>P<w*.62&&p("tuft",y,C,.42+r()*.45,.05)),v(1.2,9,22,(y,C,w,P)=>P<w*.55&&p(r()<.45?"sward":"tuft",y,C,.5+r()*.45,.06)),v(2.3,22,58,(y,C,w,P)=>P<w*.5&&p("sward",y,C,.75+r()*.5,.07));for(let[y,C,w,P]of(i.extra||{}).plants||[])p(y,C,w,P,.03)}else if(e.k===0){_(1.25,8,52,(T,S,[v,y],C)=>{C<v*.78?p(r()<.8?"straw":"heather",T,S,.62+r()*.75):C<y*.16&&p("heather",T,S,.6+r()*.5,.06)}),_(1.5,-84,-11,(T,S,[v,y],C)=>{C<v*.8?p(r()<.3?"scrub":"heather",T,S,.7+r()*.6):C<y*.14&&p("heather",T,S,.55+r()*.5,.06)});for(let T=d;T<u;T+=9)r()<.16&&p("birch",T,-(9+r()*34),.55+r()*.45),r()<.1&&p("birch",T,14+r()*30,.5+r()*.4)}else if(e.k===1){_(1.55,8,50,(T,S,[v,y],C)=>{C<v*.95?p(r()<.55?"belt":"scrub",T,S,.72+r()*.5):C<y*.3&&p(r()<.4?"scrub":"heather",T,S,.5+r()*.5,.07)}),_(1.7,-72,-8.5,(T,S,[,v],y)=>{y<v*.26&&p(r()<.25?"scrub":"heather",T,S,.55+r()*.6,.07)});for(let T=d;T<u;T+=8)r()<.34&&p("birch",T,15+r()*46,.6+r()*.6),r()<.12&&p("birch",T,-(12+r()*40),.5+r()*.4)}else{_(1.7,-70,70,(T,S,[,v],y)=>{Math.abs(S)>8&&y<v*.24&&p(r()<.4?"scrub":"heather",T,S,.55+r()*.65,.05)});for(let T=d;T<u;T+=8)r()<.24&&p("birch",T,(r()<.55?1:-1)*(8+r()*34),.5+r()*.5)}let f=40,m=[],x=new bn,b={value:0},M=new ht({vertexShader:nn?sw:nw,fragmentShader:nn?rw:iw,uniforms:{...t,uPl:{value:n},uFrame:b,...nn?iu(i.meta,s):null},side:Jt});for(let T of a)(m[Math.floor((T[0]-e.s0)/f)]??=[]).push(T);return m.forEach((T,S)=>{T.sort((w,P)=>w[0]-P[0]);let v=T.length,y=new lr;y.setAttribute("position",new mt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),y.setIndex([0,1,2,0,2,3]),y.instanceCount=v,[["aI",1],["aJ",5],["aK",9],...nn?[["aL",13]]:[]].forEach(([w,P])=>y.setAttribute(w,new Oi(Float32Array.from({length:v*4},(R,E)=>T[E>>2][P+(E&3)]),4)));let C=new gt(y,M);C.frustumCulled=!1,C.renderOrder=1+S*.01,C.userData.s=e.s0+S*f,x.add(C)}),{group:x,count:a.length,update(T){b.value=(b.value+1)%1024;for(let S of x.children)S.visible=S.userData.s+f>T+1&&S.userData.s<T+(nn?900:262)}}}var Xd=["ruzgar","hava","asfalt","kar","kayma","savrulma","mont"].map(i=>["ses/"+i,i]);Se.id==="h3"&&Xd.push(["h3/deniz","deniz"]);var wu=24e3,Yd={on:.5,low:.17,off:0},dw={on:"low",low:"off",off:"on"},vs=Yd[xt.get("ses")]===void 0?"on":xt.get("ses"),Kt=null,ma,Eu=null,zs=null,J0,Zd,$0=0,zd=!1,Bs=0,Hd=0,Vd=!1,X0=0,Y0=0,Gd=0,Z0=-1,Su=1,Wd=0;function j0(){let i=window.OfflineAudioContext||window.webkitOfflineAudioContext,e=async t=>new i(2,1,wu).decodeAudioData(await Vi(t+".mp3"));Eu=(async()=>{let t=await hs("ses/liste.json"),[n,...s]=await Promise.all([e("ses/tek"),...Xd.map(([o])=>e(o))]);J0=n,Zd=t.ones;let r=n.getChannelData(0),a=0;for(;a<wu&&Math.abs(r[a])<.35;)a++;return $0=a<wu?a/wu:0,Xd.map(([,o],l)=>[o,s[l],t.loops[o].P])})(),Eu.catch(()=>{})}var ga=(i,e)=>(i.connect(e),i);function fw(i,e,t,n,s=0){let r=ga(Kt.createBiquadFilter(),n);return r.type=i,r.frequency.value=e,r.Q.value=t,r.gain.value=s,r}function Q0(i,e){if(!i||!Kt.createStereoPanner)return e;let t=ga(Kt.createStereoPanner(),e);return t.pan.value=i,t}function pw(i){zs={};for(let[e,t,n]of i){let s=ga(Kt.createGain(),e==="deniz"?Q0(.45,ma):ma),r=Kt.createBufferSource(),a=s,o=null;(e==="ruzgar"||e==="hava"||e==="deniz")&&(a=o=fw("lowpass",800,.4,s)),s.gain.value=0,r.buffer=t,r.loop=!0,r.loopStart=.12,r.loopEnd=.12+n,r.connect(a),r.start(0,.12+Math.random()*n),zs[e]={gain:s.gain,rate:r.playbackRate,cut:o?.frequency}}}function gs(i,e,t=1,n=0,s=0){if(!Kt||!Zd||vs==="off")return;let[r,a]=Zd[i],o=Kt.createBufferSource(),l=ga(Kt.createGain(),Q0(s,ma));o.buffer=J0,o.playbackRate.value=t,l.gain.value=e,o.connect(l),o.start(Kt.currentTime+n,$0+r,a+.02)}var Tr=i=>Math.floor(Math.random()*i),Yi=(i,e)=>i*(1+(Math.random()*2-1)*e),Tn=(i,e,t)=>i&&i.setTargetAtTime(e,Kt.currentTime,t),qd=i=>Math.sin(i*127.1+311.7)*43758.5453%1,K0=i=>{let e=Math.floor(i),t=i-e;return Math.abs(qd(e))+(Math.abs(qd(e+1))-Math.abs(qd(e)))*t*t*(3-2*t)},mw=i=>.6*K0(i/62)+.4*K0(i/15+40),fn={get level(){return vs},start(){if(Kt){Kt.resume();return}try{Kt=new(window.AudioContext||window.webkitAudioContext);let i=ga(Kt.createDynamicsCompressor(),Kt.destination);i.threshold.value=-10,i.knee.value=10,i.ratio.value=10,i.attack.value=.004,i.release.value=.22,ma=ga(Kt.createGain(),i),ma.gain.value=Yd[vs],Eu?.then(pw).catch(()=>{})}catch{Kt=null}},ready:()=>Eu?.then(()=>new Promise(i=>setTimeout(i))),get state(){return{ctx:Kt?.state,level:vs,lanes:zs&&Object.fromEntries(Object.entries(zs).map(([i,e])=>[i,+e.gain.value.toFixed(3)]))}},wake(){Kt?.state==="suspended"&&!document.hidden&&Kt.resume()},toggle(){return vs=dw[vs],xt.set("ses",vs),Kt&&Tn(ma.gain,Yd[vs],.05),vs},quiet(){if(zd=!1,zs)for(let i of Object.values(zs))Tn(i.gain,0,.12)},sleep(i){Kt&&(i?(fn.quiet(),setTimeout(()=>document.hidden&&Kt.suspend(),250)):Kt.resume())},update({on:i,over:e,v:t,snow:n,deep:s,wind:r,gust:a,brake:o,fall:l,push:c,ph:h,tuck:g,steer:d,slip:u,s:p}){if(!zs)return;if(!i){zd&&fn.quiet();return}zd=!0;let _=Kt.currentTime,f=l>0,m=Ke(Math.max(n,s),0,1),x=Ke(t/22,0,1.35),b=e&&t<1?.45:1,M=Ke(.3*r+.7*a,0,1),T=Ke(t/26,0,1.15)**2,S=it(.8,12,t),v=Math.min(1,Math.abs(Bs)),y=zs,C=t*.12+m*1.2+Bs*.7;if(Su+=(Ke(Math.abs(C-Wd)*30,0,1)-Su)*(Math.abs(C-Wd)*30>Su?.12:.0035),Wd=C,Tn(y.ruzgar.gain,(.2+.95*M)*b,.35),Tn(y.ruzgar.cut,600+2600*M,.35),Tn(y.hava.gain,T*(1-.4*g),.18),Tn(y.hava.cut,380+2e3*T*(1-.45*g),.18),Tn(y.mont.gain,it(7,26,t)*.5*(1-.6*g)+(t>.5?.2:.08)*a,.25),Tn(y.mont.rate,.75+.3*x,.3),Tn(y.asfalt.gain,f?0:(1-m)**1.2*x**1.1*(.5+.75*mw(p))*(.72+.28*Su)*(1-.6*o)*(1+.1*g+.2*v),.06),Tn(y.asfalt.rate,.4+.6*x,.08),Tn(y.kar.gain,f?0:m*x**.9*.8*(1-.4*o),.07),Tn(y.kar.rate,.6+.5*x,.1),Tn(y.kayma.gain,f?0:(o*it(1.5,10,t)*.75+.16*v**2*it(11,24,t))*(1-m),.05),Tn(y.kayma.rate,.78+.25*x,.1),Tn(y.savrulma.gain,S*(f?.3+.45*m:m*Math.max(o*.8,it(.06,.24,Math.abs(u))*.75,s*.6)),.06),Tn(y.savrulma.rate,.85+.2*x,.1),y.deniz){let R=it(200,1500,p);Tn(y.deniz.gain,(.5+.5*R)*(1-.35*Ke(x,0,1))*b,.5),Tn(y.deniz.cut,900+2600*R,.5)}let w=h%1;c>.3&&!f&&Y0<.06&&w>=.06&&w<.5&&gs((m>.45?"kadim":"adim")+Tr(3),Yi(.55,.25),Yi(1,.1),0,.12),Y0=w,Bs+=(d-Bs)*.12;let P=Vd?g>.35:g>.65;if(!f&&t>4&&_>X0&&(Math.abs(Bs-Hd)>.75||P!==Vd)?(gs("hisirti"+Tr(3),Yi(.35+.45*x,.2),Yi(1,.1),0,Ke(Bs,-1,1)*.3),X0=_+.5,Hd=Bs,Vd=P):Math.abs(Bs)<.15&&(Hd*=.95),Math.abs(p-Z0)>30&&(Gd=p+8),Z0=p,p>Gd&&(Gd=p+18+60*Math.random()**1.6,m<.5&&!f&&t>2.5)){let R=Yi(.45,.35)*Ke(t/16,.3,1.1),E=Yi(1,.08),I=(Math.random()-.5)*.4;gs("ek"+Tr(3),R,E,0,I),gs("ek"+Tr(3),R*.8,E*.97,.62/t,I)}},beep(i){gs(i?"basla":"say",1)},knock(){let i=.02,e=.9;for(let t=0,n=Tr(3);t<5;t++)gs("tahta"+(n+t)%3,e,Yi(1,.09),i,(Math.random()-.5)*.7),i+=Yi(.1+.05*t,.3),e*=Yi(.55,.15)},thud(){gs("govde"+Tr(2),.8,Yi(1,.07)),gs("hisirti"+Tr(3),1.1,.85,.09)},finish(i){gs(i?"bitis":"sure",1,1,.12)}};var lt=i=>document.getElementById(i),gw=["load","menu","pause","end","maps","board","room"],eg=i=>_o()||lt(i).focus({preventScroll:!0});function tg(){let i={},e=[0,0,0],t="",n=!1,s=null,r="on",a=null,o=0,l=0,c=0;for(let[u,p]of[["go","start"],["resume","resume"],["again","again"],["snd","mute"],["maps1","maps"],["maps2","maps"],["bp","pause"],["again2","again"],["maps3","maps"]])lt(u).addEventListener("click",_=>{i[p]?.(),_.currentTarget.blur()});lt("retry").addEventListener("click",()=>location.reload());let h={on(u,p){i[u]=p},progress(u){u=Math.min(1,u),lt("bar").style.width=Math.round(u*100)+"%",lt("pct").textContent=De("load",Math.round(u*100))},fail(u=""){lt("pct").textContent=De(u?"fail_"+u:"fail"),lt("retry").hidden=!u},show(u){clearTimeout(o),clearTimeout(l);let p=lt("load"),_=u==="menu"&&!p.hidden;for(let f of gw)lt(f).hidden=f!==u;document.documentElement.dataset.scr=u,p.classList.toggle("out",_),_&&(p.hidden=!1,l=setTimeout(()=>p.hidden=!0,700)),lt("hud").hidden=["load","menu","maps","board","room"].includes(u),lt("bl").hidden=u==="end"||u==="pause",u==="menu"&&eg("go")},choose(){for(let u of Object.keys(mr)){let p=parseFloat(xt.get(Eo(u)))||u==="no"&&parseFloat(xt.get("best"))||null;lt("b-"+u).dataset.best=p?Yn(p):""}g(),h.show("maps")},best(u){a=u,lt("best").textContent=u?De("best",Yn(u)):""},sound(u){r=u,lt("snd").textContent=De("s_"+u)},toast(u){let p=lt("toast");p.textContent=u,p.classList.add("on"),clearTimeout(c),c=setTimeout(()=>p.classList.remove("on"),1300)},count(u){if(u===t)return;t=u;let p=lt("count");p.textContent=u,p.classList.remove("pop"),p.offsetWidth,u&&p.classList.add("pop")},hud(u){let p=Math.max(0,u.time),_=u.deep>.1?"deep":u.snow>.5?"ice":"grip",f=(b,M)=>{let T=lt(b);T.textContent!==M&&(T.textContent=M)};f("time",Yn(p)),f("spd",String(Math.round(u.v))),f("grip",De(_==="deep"&&nn?"h3deep":_)),f("bu",De(u.push?"b_push":"b_tuck")),lt("grip").className=_,f("where",De(u.scene));let m=Math.max(u.gust,u.gustSoon),x=lt("wind");if(n=n?m>.3:m>.5,x.hidden===n&&(x.hidden=!n),n){let b=u.gust>.42?"now":"soon";x.className!==b&&(x.className=b),f("windt",De(m>.8?"gust2":"gust")),s!==u.windAng&&x.style.setProperty("--wa",(s=u.windAng)+"deg")}lt("fill").style.width=Math.min(100,Math.max(0,u.s*100)).toFixed(1)+"%";for(let b=0;b<3;b++){let M=lt("gm"+b),T=u.others[b];M.hidden=!T,T&&(M.style.left=Math.min(100,Math.max(0,T.s*100)).toFixed(1)+"%")}if(lt("gap").hidden=!u.gap,u.gap){let b=Math.round(u.gap.by*10)/10;f("gap",`${u.gap.rank?u.gap.rank.join("/")+"  ":""}${u.gap.name} ${b>0?"+":b<0?"\u2212":""}${Yn(Math.abs(b))}`),lt("gap").className=b>0?"late":""}["j1","j2"].forEach((b,M)=>{lt(b).hidden=u.joins[M]===void 0,u.joins[M]!==void 0&&(lt(b).style.left=u.joins[M]*100+"%")})},tags(u){let p=[];for(let _ of u){let f=lt("tag"+_.i);if(f.style.opacity=_.on.toFixed(2),!(_.on>0))continue;let m=_.x*innerWidth,x=(e[_.i]||=f.firstChild.offsetWidth)/2+3,b=_.y*innerHeight;for(let M of p)Math.abs(M.x-m)<M.w+x&&Math.abs(M.y-b)<19&&(b=M.y-19);p.push({x:m,y:b,w:x}),f.style.transform=`translate(${m.toFixed(1)}px,${b.toFixed(1)}px)`}},along(u){for(let p=0;p<3;p++){let _=lt("tag"+p);_.firstChild.textContent=u[p]?.name||"",e[p]=0,_.style.opacity=0;for(let f of[_,lt("gm"+p)])f.style.setProperty("--c",u[p]?.css||"#8fcaff")}},async share(u,p){try{navigator.share&&matchMedia("(pointer:coarse)").matches?await navigator.share({title:De("title"),text:u,url:p}):(await navigator.clipboard.writeText(`${u} ${p}`),h.toast(De("shared")))}catch{}},meter(u){lt("olc").textContent=u},end(u,p){lt("etitle").textContent=De(u.ok?u.rec?"rec":"done":"late"),lt("ebig").textContent=u.ok?De("sec",Yn(u.t,2)):De("left",Math.round(u.left)),lt("e1").textContent=Math.round(u.avg)+" "+De("kmh"),lt("e2").textContent=String(u.falls),lt("e3").textContent=Math.round(u.top)+" "+De("kmh"),lt("e4").textContent=u.best?De("sec",Yn(u.best,2)):"\u2013",o=setTimeout(()=>{if(p)return p();h.show("end"),eg("again")},u.ok?1100:300)}},g=()=>{document.documentElement.lang=bo(),document.title=De("title")+(yo?" \xB7 "+De(Se.id+"_name"):"");for(let u of document.querySelectorAll("[data-t]"))u.textContent=De(u.dataset.t.replace("@",Se.id+"_"));for(let u of document.querySelectorAll("[data-best]"))u.textContent=u.dataset.best?De("bestm",u.dataset.best):De("nobest");lt("bp").ariaLabel=De("pause"),lt("bu").textContent=De("b_push"),lt("how1").textContent=De(Qc()?"how1r":"how1");for(let u of["side","side2"])lt(u).textContent=De("side"+ +Qc());for(let u of["full","full2"])lt(u).textContent=De(us.on?"full1":"full"),lt(u).hidden=ym;h.sound(r),h.best(a)};g();for(let u of["side","side2"])lt(u).addEventListener("click",()=>{vm(),g()});let d=u=>lt("inst").classList.toggle("on",u);for(let u of["full","full2"])lt(u).addEventListener("click",()=>{if(!us.can)return d(!0);xt.set("tam",us.on?0:1),us.set(!us.on)});lt("instok").addEventListener("click",()=>d(!1));for(let u of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(u,g);for(let u of["lang","lang2"])lt(u).addEventListener("click",p=>{Sm(bo()==="tr"?"en":"tr"),g(),i.lang?.(),p.currentTarget.blur()});return lt("time").textContent=Yn(0),h}var Fo=i=>document.getElementById(i);function ng(i){let e=Fo("pad"),t=Fo("knob"),n=Fo("hold"),s=Fo("bu"),r=Fo("bd"),a=null,o=0,l=0,c=null,h=()=>Ke(innerWidth*.075,46,74);function g(m){let x=h(),b=m-o;Math.abs(b)>x*1.35&&(o=m-Math.sign(b)*x*1.35,b=m-o);let M=Ke(b/x,-1,1),T=Math.max(0,Math.abs(M)-.06)/.94,S=T**1.25;i.r=M>0?S:0,i.l=M<0?S:0,t.style.setProperty("--x",(M*x*.8).toFixed(1)+"px")}function d(){a=null,i.l=i.r=0,t.classList.remove("on")}e.addEventListener("pointerdown",m=>{m.preventDefault(),a=m.pointerId,o=m.clientX;let x=e.getBoundingClientRect();t.style.left=m.clientX-x.left+"px",t.style.top=m.clientY-x.top+"px",t.classList.add("on"),f(e,m),g(m.clientX),++l>6&&e.classList.add("known")}),e.addEventListener("pointermove",m=>m.pointerId===a&&g(m.clientX));let u=(m,x)=>{let b=m.getBoundingClientRect();return Math.hypot(x.clientX-b.left-b.width/2,x.clientY-b.top-b.height/2)/(b.width/2)};function p(m){i.u=m===s?1:0,i.d=m===r?1:0,s.classList.toggle("on",m===s),r.classList.toggle("on",m===r)}let _=m=>p(u(r,m)<1.9&&u(r,m)<u(s,m)?r:s);n.addEventListener("pointerdown",m=>{m.preventDefault(),c=m.pointerId,f(n,m),_(m)}),n.addEventListener("pointermove",m=>m.pointerId===c&&_(m));function f(m,x){try{m.setPointerCapture(x.pointerId)}catch{}}for(let[m,x,b]of[[e,()=>a,d],[n,()=>c,()=>{c=null,p(null)}]]){for(let M of["pointerup","pointercancel","lostpointercapture"])m.addEventListener(M,T=>T.pointerId===x()&&b());m.addEventListener("touchstart",M=>M.cancelable&&M.preventDefault(),{passive:!1}),m.addEventListener("contextmenu",M=>M.preventDefault())}return{release(){d(),c=null,p(null)}}}var sn=X,tf=window.__dbgMode|0,vw=1/180,Au=Se.PAL,fg=document.getElementById("c"),Nt=tg(),Ti=new Hn(36,1,.12,Se.far||9e3),Ru=new Un,af=new Un,cn,rt,Qt,ys,ue,Ar,rn,Ji,nf,_a,Ln,An,Lu=[],pg=[],Wn=null,Ai,Ws,qt;async function xw(){let i=await wm(x=>Nt.progress(x*.9))?.9:0,e=0,t=25,n=0,s=()=>Nt.progress(n=Math.max(n,i+(1-i)*++e/Math.max(t,e)));cn=new Kc({canvas:fg,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1});{let x=cn.getContext();if(!x.getExtension("EXT_color_buffer_float")&&!x.getExtension("EXT_color_buffer_half_float"))throw new Error("no float render targets")}cn.autoClear=!1,cn.toneMapping=li,bt.enabled=!1,cn.outputColorSpace=ir;let r=Math.min(yn.aniso,cn.capabilities.getMaxAnisotropy()),a=x=>({value:x});rt={uCam:a(new sn),uTime:a(0),uNoise:a(Fm()),uPano:a(null),uSkyTop:a(new sn),uSkyMid:a(new sn),uSkyLow:a(new sn),uCloud:a(new sn),uLit:a(new sn),uShade:a(new sn),uNearSnow:a(new sn),uSun:a(new sn(0,1,0)),uAtm:a(new Ze),uCl:a(new Ze),uShear:a(0),uLift:a(new Ze),uLiftZ:a(new Te(0,1)),uLiftA:a(new Ze),uLiftB:a(new Ze),uLiftX:a(new Ze),uLiftW:a(new Ze(0,1,0,0)),uLiftH:a(0),uWarp:a(new sn),uBias:a(-.5),uIrr:a(null),uGls:a(null),uPlane:a(new Ze(0,1,0,0)),uFog:a(new Ze(0,.12,.03,10)),uWind:a(new Te(1,0)),uPix:a(.001)},Cn&&(Wn={rt:new Bt(yn.shadow,yn.shadow,{minFilter:wt,magFilter:wt}),cam:new Jr(-1.75,1.75,1.75,-1.75,.2,26)},Wn.rt.depthTexture=new ti(yn.shadow,yn.shadow),Wn.rt.depthTexture.minFilter=Wn.rt.depthTexture.magFilter=wt,Object.assign(rt,{uSunC:a(new sn(...Se.sunC)),uSkyC:a(new sn(...Se.skyC)),uSunK:a(1),tShadow:a(Wn.rt.depthTexture),uShM:a(new Ye),uSh:a(new Ze(25.8,3.5,.8,0))}));let o=async(x,b)=>{let M=new mn(await Mo(x));return M.flipY=!1,M.generateMipmaps=!0,M.minFilter=Sn,M.anisotropy=r,b&&(M.wrapS=M.wrapT=Vn),M.needsUpdate=!0,s(),M};Qt=await Dm(),nn&&(t=16+["yol","yrn","yan","rnk"].reduce((x,b)=>x+Qt.meta[b].n,4)),ys=Pm(Qt,{spray:(x,b)=>Wt.falling||Ji.emit(b?x*Ut(.25,.8,Math.max(ue.snow,ue.deep)):x,b,ue,Qt.scenes[ks(ue.s-_s.back)]),thud:()=>fn.knock(),end:Aw}),{G:ue,K:Ar}=ys,s(),nf=await Vm(rt,r),Ru.add(nf.mesh),Ji=Jm(Qt,rt),Ln=Wm(cn,rt),An=Zm(cn,Pu,()=>{try{let x=JSON.parse(xt.get("kalite."+Se.id)||"null");x&&Math.abs(x.px/yg()-1)<.12&&An.restore(x)}catch{}});let l=async(x,b)=>ig(x,b.n,s,r),{meta:c}=Qt,h=null;if(nn){let[x,b,M,T,S]=[await l("yol",c.yol),await l("yrn",c.yrn),await l("ince",{n:4}),await l("yan",c.yan),await l("rnk",c.rnk)];h={light:T,colour:S},_a=gd(Qt,rt,cd(cn),{light:x,colour:b,fine:M},h)}else _a=gd(Qt,rt,cd(cn),await ig("yol",c.tiles,s,r));s();let g=await o("rock.jpg",!0),d=await Promise.all(Se.photos.map(x=>o(Se.dir+x))),u=Se.photoLimit,p=nn?await o(Se.dir+"uzak.webp"):null,_=nn?await o(Se.dir+"ucurum.webp"):null,f=Cn&&!nn?null:await o(Se.dir+"bitki.webp"),m=Qt.scenes.length-1;Qt.scenes.forEach((x,b)=>{let M=_a.scenes[b].group,T=x.cam||{x:0,y:0,z:0,yaw:0,hy:0,f:1,roll:0},S=p?Am(rt,ld(x),p,_,Qt.meta.uzak,Qt.meta.ucurum):new gt(ld(x),new ht({vertexShader:n0,fragmentShader:i0,side:Jt,uniforms:{...rt,uRock:a(g),uPhoto:a(d[b]||null),uPC:a(new Ze(T.x,T.y,T.z,T.yaw)),uPQ:a(new Ze(T.hy,T.f,T.roll,(u?.[b]||0)/2048)),uScene:a(b)}}));if(S.frustumCulled=!1,S.renderOrder=3,Lu[b]=f?q0(Qt,x,rt,f,h):{group:new bn,update(){}},x.props=G0(Qt,x,rt),M.add(S,x.props,Lu[b].group),p){let v=x.path((kn+Zn)/2),[y,C]=Se.windDir;M.add(Rm(rt,p,Qt.meta.uzak,Qt.meta.sea,x.meta.far.slice(3),Tm(x,Qt.meta),new Te(Math.cos(v.th)*y+Math.sin(v.th)*C,Math.sin(v.th)*y-Math.cos(v.th)*C).normalize()))}for(let[v,y,C]of[[kn+9,"start",b===0],[Zn,"finish",b===m]])if(C){let w=W0(Qt,x,rt,v,y);pg.push(w),M.add(w)}M.visible=!1,Ru.add(M)}),rn=await c0(x=>o(x),rt),Wt.use(rn.falls,Qt.edges),af.add(rn.group),Ai=[0,1,2].map(()=>f0(rn,Qt)),Ru.add(rn.shadow,...Ai.map(x=>x.shadow),Ji.tracks),j0();for(let x of[...d,g])cn.initTexture(x)}var yw=new Set(["yrn","rnk"]);async function ig(i,e,t,n){let s=Se.roadFile||"jpg",r=cn.getContext(),a=r.TEXTURE_2D_ARRAY,[o,l]=s==="webp"&&!yw.has(i)?[r.R8,r.RED]:[r.RGBA8,r.RGBA],c=r.createTexture(),h=()=>cn.state.bindTexture(a,c);for(let d=0;d<e;d++){let u=await Mo(`${Se.dir}${i}${String(d).padStart(2,"0")}.${s}`);h(),d||r.texStorage3D(a,Math.floor(Math.log2(Math.max(u.width,u.height)))+1,o,u.width,u.height,e),r.texSubImage3D(a,0,0,0,d,u.width,u.height,1,l,r.UNSIGNED_BYTE,u),u.close(),t()}r.generateMipmap(a);for(let[d,u]of[[r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR],[r.TEXTURE_MAG_FILTER,r.LINEAR],[r.TEXTURE_WRAP_S,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE],[r.TEXTURE_WRAP_T,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE]])r.texParameteri(a,d,u);let g=r.getExtension("EXT_texture_filter_anisotropic");return g&&r.texParameterf(a,g.TEXTURE_MAX_ANISOTROPY_EXT,n),new ar(c)}function _w(i){let e=ds.map(c=>it(c-45,c+45,i)),t=ds.length>1&&e[1]>0?1:0,n=ds.length?e[t]:0,s=Au[t],r=Au[Math.min(t+1,Au.length-1)],a=c=>Ut(s[c],r[c],n);for(let[c,h]of[["uSkyTop","top"],["uSkyMid","mid"],["uSkyLow","low"],["uCloud","cloud"],["uLit","lit"],["uShade","shade"],["uNearSnow","near"],["uSun","sun"]])rt[c].value.copy(s[h]).lerp(r[h],n);rt.uSun.value.normalize();let o=Math.max(0,...ds.map(c=>Math.exp(-(((i-c+2)/34)**4)))),l=Math.max(0,...ds.map(c=>Math.exp(-(((i-c)/80)**2))));return rt.uAtm.value.set(a("fog"),o*1.45+l*.022,Math.min(1.15,(a("drift")+l*.6)*(Cn?.42+.8*ue.gust:1)),a("hide")),rt.uCl.value.set(...s.cl.map((c,h)=>Ut(c,r.cl[h],n))),{flakes:a("flakes")+l*1300,wind:a("wind")+l*7}}function Mw(i,e){let t=i.path(e),n=Math.cos(t.th),s=Math.sin(t.th),[r,a,o,l]=Se.snow;i.at(e,_s.d,0,Jd),i.at(e+8,_s.d,0,$d),$d.sub(Jd).normalize(),Hs.set(n,0,s).cross($d).normalize(),Hs.y<0&&Hs.negate(),rt.uPlane.value.set(Hs.x,Hs.y,Hs.z,-Hs.dot(Jd)),rt.uWind.value.set(n*Se.windDir[0]+s*Se.windDir[1],s*Se.windDir[0]-n*Se.windDir[1]),rt.uFog.value.set(r*rt.uAtm.value.z*(.4+.75*ue.gust),a*(.85+.5*ue.gust),o,l)}var sg=new sn,Zi=new sn;function bw(i,e,t){let n=e.sunAt(ue.s);rt.uSunK.value+=(n-rt.uSunK.value)*Math.min(1,i>0?i*2:1);let s=rt.uSunK.value;rt.uNearSnow.value.set(Ut(.5,.8,s),Ut(.6,.79,s),Ut(.74,.76,s));let r=Wt.falling?Wt.falling.w:0,a=1.75+.85*r;Kd.copy(Wt.at).y+=.9-.4*r,Wn.cam.right!==a&&(Object.assign(Wn.cam,{left:-a,right:a,top:a,bottom:-a}).updateProjectionMatrix(),rt.uSh.value.y=2*a),Wn.cam.position.copy(Kd).addScaledVector(rt.uSun.value,12),Wn.cam.up.set(0,1,0),Wn.cam.lookAt(Kd),Wn.cam.updateMatrixWorld(!0),rt.uShM.value.multiplyMatrices(Wn.cam.projectionMatrix,Wn.cam.matrixWorldInverse),rt.uSh.value.z=.55+.3*s;let o=rn.mesh.material;rn.mesh.material=rn.depthMat,cn.setRenderTarget(Wn.rt),cn.clear(),cn.render(af,Wn.cam),rn.mesh.material=o,sg.copy(Ti.position).addScaledVector(rt.uSun.value,1e3),Zi.copy(sg).project(Ti);let l=Zi.z<1&&Math.abs(Zi.x)<1.15&&Math.abs(Zi.y)<1.15,c=Math.hypot(Zi.x,Zi.y*.6);Zi.set(Zi.x*.5+.5,Zi.y*.5+.5,l?.55*s*it(.16,.34,c):0)}var Wt=pu(),{view:_s}=Wt,Kd=new sn,Jd=new sn,$d=new sn,Hs=new sn,jd=new sn,Uo=new sn,Qd=new sn,rg=new sn,va=new sn,Bo=m0(),ag=!1,xs=0,Iu=0,pi=null,xa=null;function og(i,e){xa={ride:i,name:e},!qt?.racing&&(ue.mode==="menu"||ue.mode==="count")&&of()}function of(){xa&&(pi=xa.ride&&{name:xa.name,player:x0(xa.ride,Si)}),xa=null,Ai.forEach((i,e)=>i.be(!e&&pi?.player||null,pi?.name)),mg(pi?[pi]:[],[0,0,0,0])}function mg(i,e){Ln.riders(i.length),Nt.along(i),rn.mesh.material.uniforms.uTint.value.set(...e)}var ww=0,Vs=0,ya=0,lg=-1,lf=null;function Sw(i){let e=Wt.falling;if(e&&i>0){va.copy(Wt.at).sub(rg).divideScalar(i),va.length()>40&&va.set(0,0,0);let t=Math.hypot(va.x,va.z),n=Math.max(ue.snow,ue.deep,.12),s=Wt.struck(ue),r=t*i*(2+13*n)+(s?10+44*n:0),a=rn.touching();Ji.scrape(Math.floor(r)+(Math.random()<r%1?1:0),a,va,s?1.1:0,n),a.length&&(ya=Math.min(1,ya+i*2.4*n*Math.min(1,.3+t/4)+(s?.22*n:0))),s&&(fn.thud(),ue.shake=Math.max(ue.shake,.3))}e||(ya=Math.max(0,ya-i*(.03+.0026*ue.v))),rn.mesh.material.uniforms.uCaked.value=ya,rg.copy(Wt.at),Vs=e?it(.85,.995,ue.fall):Math.max(0,Vs-i/.8),Ji.veil(e?Vs:Vs*Vs,!!e)}function gg(i,e){if(Cn){let t=rt.uSkyC.value,n=rt.uSunC.value,s=rt.uSun.value.y*rt.uSunK.value,r=Ut(.42,1,e.snow);i.uGc.value.set((t.x+n.x*s)*r,(t.y+n.y*s)*r,(t.z+n.z*s)*r)}else{let t=rt.uNearSnow.value,n=Ut(.8,.98,e.snow);i.uGc.value.set((t.x*n)**2.2,(t.y*n)**2.2,(t.z*n)**2.2)}}function Ew(i,e){rn.update(Wt.root,Wt.place(ue,i,ue.mode==="run"?Ar.r-Ar.l:0,e,lf),Wt.board);let t=!!Wt.falling;t&&!ag&&Bo.fell(ue.runT-ue.fall*Si,Wt.falling.no),ag=t,gg(rn.mesh.material.uniforms,ue);{let n=i.path(ue.s).th,s=Math.sin(n),r=Math.cos(n),[a,o]=Qt.edges(ue.s);Ji.roll(rn.wheels,rn.wheels.map(l=>{let c=l.x-Wt.at.x,h=l.z-Wt.at.z,g=ue.s+s*c-r*h,d=ue.d+r*c+s*h;return t||ue.mode==="menu"?0:d<a||d>o?1:Qt.snowAt(g,d)}))}rn.mesh.material.uniforms.uSnowy.value=Se.snowy(ue.s,it),Wt.under(rn.shadow.matrix,rn.half()),rn.shadow.matrixWorldNeedsUpdate=!0,Sw(e)}function ko(i,e=!1){let t=Wt.back(ue),n=ue.s-_s.back,s=ks(n),r=Qt.scenes[s],a=_w(n);_a.scenes.forEach((o,l)=>{o.group.visible=l===s}),_a.scenes[s].update(n,Se.view[s]),Lu[s].update(n),r.props.userData.tick?.(ue.s),rt.uShear.value=r.m,rt.uLift.value.set(r.liftU.on,r.liftU.zf,1/r.liftU.sc,0),rt.uLiftZ.value.fromArray(r.liftU.zr),rt.uLiftA.value.fromArray(r.liftU.a),rt.uLiftB.value.fromArray(r.liftU.b),rt.uLiftX.value.fromArray(r.liftU.x),rt.uLiftW.value.fromArray(r.liftU.w),rt.uLiftH.value=r.liftU.h,r.warp?rt.uWarp.value.set(r.warp.u0,r.warp.c,r.warp.w):rt.uWarp.value.set(0,0,1),ys.setBack(_s.back),Wt.camera(Ti,ue,r,i,Ln.width/Ln.height,lf),Ew(r,i);for(let o of Ai)o.step(xs,ue,r,i,gg);if(Nt.tags(Ai.map((o,l)=>{let c=o.player&&o.alpha>.05?it(6,13,o.ahead)*Math.min(1,o.alpha*1.6):0,h=Hs.set(o.head.x,o.head.y+.42,o.head.z).project(Ti);return{i:l,on:c,x:h.x*.5+.5,y:.5-h.y*.5,far:o.ahead}}).sort((o,l)=>o.far-l.far)),rt.uCam.value.copy(Ti.position),rt.uTime.value=ue.t,rt.uBias.value=Math.log2(Ln.scale)-.35,(s!==lg||t)&&(Ln.cut(),jd.copy(Ti.position),lg=s),Cn){let o=r.path(n).th,l=a.wind*(.8+.6*ue.gust),[c,h]=Se.windDir;Qd.set(l*(Math.cos(o)*c+Math.sin(o)*h),-.25,l*(Math.sin(o)*c-Math.cos(o)*h))}else Qd.set(a.wind*(.8+.5*ue.gust),-.9,1.2);i>0?Uo.copy(Ti.position).sub(jd).divideScalar(i):Uo.set(0,0,0),Uo.length()>40&&Uo.set(0,0,0),jd.copy(Ti.position),Ji.update(i,Ti,Uo,Qd,a.flakes),(!Cn||ww++<3)&&nf.update(cn),Cn&&bw(i,r,n),Mw(r,n),Ln.render({cam:Ti,dt:i,shutter:vw,worldScene:Ru,skater:{scene:af,mesh:rn.mesh,parts:rn.parts,loose:!!Wt.falling},others:Ai.filter(o=>o.player),overlay:Ji.overlay,sunAt:Cn?Zi:null,rehearse:e})}function Pu(i=An.now[0],e=An.now[1]){let t=Math.min(yn.dpr,devicePixelRatio||1),n=Math.max(320,innerWidth)*t,s=Math.max(240,innerHeight)*t,r=i*Math.min(1,Math.sqrt(yn.px/(n*s)),cn.capabilities.maxTextureSize/Math.max(n,s));n=Math.round(n*r),s=Math.round(s*r),n!==Ln.width||s!==Ln.height?(cn.setPixelRatio(1),cn.setSize(n,s,!1),Ln.resize(n,s,e),An.pause()):e!==Ln.scale&&Ln.setScale(e)}var cg=0;function sf(){Pu();let i=()=>ue.mode==="pause"&&!eu();i()&&(ko(0),clearTimeout(cg),cg=setTimeout(()=>{for(let e=0;e<12&&i();e++)ko(0)},150))}var cf=null,vg=0,Oo=null;function Gs(i){!i&&qt.inRoom||(fn.start(),us.can&&xt.get("tam")==="1"&&us.set(!0),clearTimeout(vg),ys.restart(),Wt.back(ue),Wt.motion.reset(ue),i?(ue.d=i.d,Ai.forEach((e,t)=>e.be(i.others[t]?.player||null,i.others[t]?.name,i.others[t]?.tint,!0)),mg(i.others,i.tint)):of(),xs=Iu=0,Bo.start(ue),Object.assign(Ki,{n:0,ms:0,slow:0,worst:0}),Ji.clear(),Vs=ya=0,_s.d=.4,cf=null,Nt.show("hud"),Ln.cut(),An.measure(9))}function Tu(){if(!(ue.mode!=="run"&&ue.mode!=="count")){if(qt.racing)return Oo.release(),qt.show();cf=ue.mode,ue.mode="pause",Oo.release(),Nt.show("pause"),fn.quiet()}}function Tw(){Nt.sound(fn.toggle()),Nt.toast(De("s_"+fn.level))}function ef(){ue.mode==="pause"&&(fn.start(),ue.mode=cf,An.pause(),An.measure(9),Nt.show("hud"))}var xg=()=>parseFloat(xt.get(Eo(Se.id)))||Se.id==="no"&&parseFloat(xt.get("best"))||null,yg=()=>Math.round(innerWidth*innerHeight*(devicePixelRatio||1)**2);function Aw(i){xt.set("kalite."+Se.id,JSON.stringify({...An.state,px:yg()}));let e=xg(),t=i.ok&&(!e||i.t<e);t&&xt.set(Eo(Se.id),i.t),fn.finish(i.ok),xm&&Nt.meter(Rw()),Nt.end({...i,rec:t,best:t?i.t:e},qt.racing&&qt.show),qt.racing?qt.finish(i):pi&&(Iu=(i.ok?i.t:ue.runT)-(i.ok?pi.player.total:pi.player.when(ue.s))),Ws.done(i,i.ok&&Dw?Bo.ride(i.t):null)}var Ki={n:0,ms:0,slow:0,worst:0};function Rw(){let i=An.info,e=1e3/i.refresh;return`${De("fps",Yn(1e3*Ki.n/Math.max(1,Ki.ms)))} \xB7 >34 ms: ${Ki.slow} \xB7 max ${Math.round(Ki.worst)} ms \xB7 ${Ln.width}\xD7${Ln.height} (${i.level}${i.half?"\xBD":""}) \xB7 ${[30,60,90,120].find(t=>Math.abs(t-e)<t*.12)||Math.round(e)} Hz`}var Cw=Math.round(Math.atan2(...Se.windDir??[.98723,.15932])*180/Math.PI),ug=()=>location.assign(location.pathname),hg={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d"};function Lw(){Oo=ng(Ar),addEventListener("pointerdown",e=>e.pointerType==="touch"&&jc(!0),!0),id.addEventListener("change",()=>eu()?qt.racing?Oo.release():Tu():sf());for(let e of["pointerup","touchend","keydown"])addEventListener(e,fn.wake,!0);addEventListener("keydown",e=>{if(Ws.busy){e.code==="Escape"&&Ws.close();return}if(qt.busy){e.code==="Escape"&&!qt.inRoom?qt.close():(e.code==="Escape"||e.code==="KeyP")&&qt.racing&&(ue.mode==="run"||ue.mode==="count")&&Nt.show("hud");return}if(e.metaKey||e.ctrlKey||e.altKey||ue.mode==="load")return;let t=hg[e.code],n=e.code==="Enter"||e.code==="Space";if(!(n&&e.target.closest?.("a, button"))){if(t){Ar[t]=1,jc(!1),e.preventDefault(),ue.mode==="menu"&&t==="u"&&!e.repeat&&Gs();return}e.repeat||(n?(e.preventDefault(),ue.mode==="menu"||ue.mode==="end"?Gs():ue.mode==="pause"&&ef()):e.code==="KeyR"?Gs():e.code==="KeyM"?Tw():e.code==="Escape"&&(ue.mode==="end"||ue.mode==="menu")?ug():(e.code==="Escape"||e.code==="KeyP")&&(ue.mode==="pause"?ef():Tu()))}}),addEventListener("keyup",e=>{let t=hg[e.code];t&&(Ar[t]=0)});let i=()=>{ys.release(),qt.racing?Oo.release():tf!==1&&Tu()};addEventListener("blur",i),document.addEventListener("visibilitychange",()=>{document.hidden&&i(),fn.sleep(document.hidden)}),Nt.on("lang",()=>{pg.forEach(e=>e.userData.relabel()),Ws.paint(),qt.paint()}),Nt.on("maps",ug),Nt.on("start",()=>Gs()),Nt.on("again",()=>Gs()),Nt.on("resume",ef),Nt.on("pause",Tu),Nt.sound(fn.level),Nt.on("mute",()=>Nt.sound(fn.toggle())),addEventListener("resize",sf),fg.addEventListener("webglcontextlost",e=>{e.preventDefault(),ue.mode="load",ys.release(),fn.sleep(!0),Nt.show("load"),Nt.fail("lost")})}function Pw(){if(!qt.racing)return pi&&{name:pi.name,by:Iu};let i=Ai.filter(e=>e.player&&!e.player.gone(xs)).map(e=>({name:e.name,by:xs-e.player.when(ue.s)})).sort((e,t)=>Math.abs(e.by)-Math.abs(t.by))[0];return i&&ue.mode==="run"?{...i,rank:qt.rank(ue)}:null}function Iw(){Object.assign(ue,{mode:"menu",count:0,s:Se.menu[0],d:Se.menu[1],v:0,fall:0,psi:0,phi:0,slip:0,tuck:0,push:0,brake:0,steer:0,stand:1}),Wt.back(ue),Wt.motion.reset(ue),Object.assign(_s,{back:4.75,d:ue.d*.72+.06,yaw:0,roll:0,low:0,fov:37}),of(),xs=0,fn.quiet(),Ln.cut()}var _g=location.hash==="#demo",Dw=!_g||/[?&]net=local\b/.test(location.search),rf=()=>`${screen.width},${screen.height},${screen.availLeft},${screen.availTop},${devicePixelRatio}`,Cu=0,dg=rf();function Mg(i){requestAnimationFrame(Mg);let e=i-Cu;if(rf()!==dg&&(dg=rf(),sf(),An.measure(9)),ue.mode==="pause"||ue.mode==="load"||eu()||An.measuring(e)){Cu=i;return}if(An.update(e,ue.mode!=="run"),An.skip())return;ue.mode==="run"&&e<1e3&&(Ki.n++,Ki.ms+=e,e>34.5&&Ki.slow++,Ki.worst=Math.max(Ki.worst,e)),Cu=i;let t=Ke(e/1e3,.001,.05);if(ue.mode==="count"){let n=Math.ceil(ue.count);ue.count=qt.racing?-qt.time():ue.count-t;let s=Math.ceil(ue.count);s!==n&&(s<=0&&(ue.mode="run"),fn.beep(s<=0)),Nt.count(ue.mode==="run"?De("go"):s>3&&qt.racing?De("l_set"):String(Ke(s,1,3))),ue.mode==="run"&&(vg=setTimeout(()=>Nt.count(""),700)),ue.t+=t}else ue.mode==="menu"&&(ue.t+=t,ue.s=Se.menu[0],ue.d=Se.menu[1],ue.v=0);if(ue.stand+=((ue.v<.5&&ue.push<.2&&!(ue.fall>0)?1:0)-ue.stand)*Math.min(1,t*5),_g&&ue.mode==="run"&&ys.demo(),ue.mode==="run"||ue.mode==="end"){let n=Math.ceil(t*90-1e-6);for(let s=0;s<n;s++)ys.step(t/n),ue.mode==="run"&&Bo.note(ue,ue.runT);if(xs+=t,qt.racing){xs=qt.time();let s=xs-ue.runT;ue.mode==="run"&&s>.12&&(ue.runT+=s,ue.time-=s),qt.step(ue,Wt.falling)}else pi&&ue.mode==="run"&&(Iu=ue.runT-pi.player.when(ue.s))}An.begin(),ko(t),An.end(),ue.mode!=="menu"&&Nt.hud({time:ue.runT,v:ue.v*3.6,s:(ue.s-kn)/(Zn-kn),joins:ds.map(n=>(n-kn)/(Zn-kn)),push:ue.v<ad,snow:ue.snow,deep:ue.deep,gust:ue.mode==="run"&&Se.gustHud(ue.s)?ue.gust:0,gustSoon:ue.mode==="run"&&Se.gustHud(ue.s+ue.v*1.6)?ue.gustSoon:0,windAng:Cw,scene:Se.id+ks(ue.s),others:Ai.filter(n=>n.player).map(n=>({s:(n.R.s-kn)/(Zn-kn)})),gap:Pw()}),fn.update({on:ue.mode==="run"||ue.mode==="count"||ue.mode==="end",over:ue.mode==="end",v:ue.v,snow:ue.snow,deep:ue.deep,wind:Au[ks(ue.s)].wind/12,gust:ue.gust,brake:ue.brake,fall:ue.fall,push:ue.push,ph:ue.ph,tuck:ue.tuck,steer:ue.steer,slip:ue.slip,s:ue.s})}(async()=>{if(!yo)return Nt.choose();let i=!1;try{await xw(),Pu(),ue.mode="menu",ue.s=Se.menu[0],ue.d=Se.menu[1],Object.assign(_s,{back:4.75,d:ue.d*.72+.06,fov:37});for(let e=0;e<12;e++)ue.t+=1/60,e<3&&(Vs=.5),e===3&&(Vs=0),ko(1/60,e<3);Nt.best(xg()),Ws=E0({ui:Nt,against:og,begin:Gs}),qt=L0({ui:Nt,askName:Ws.named,race:Gs,back:Iw}),Lw(),Nt.show("menu"),Ws.start(),qt.start(),i=!0}catch(e){console.error(e),Nt.fail(/^\S+ \d{3}$|fetch|network|load failed/i.test(String(e?.message))?"net":"")}i&&(tf&&(window.__g={G:ue,K:Ar,W:Qt,M:Se,sceneAt:ks,U:rt,view:_s,plants:Lu,frame:ko,game:ys,begin:Gs,resize:Pu,ui:Nt,pipe:Ln,quality:An,cam:Ti,gl:cn,SK:rn,Sound:fn,get ghost(){return Ai[0]},crew:Ai,board:Ws,live:qt,against:og,pack:gu,foeAt:e=>{xs=e},notes:Bo,fx:Ji,ground:_a,set:e=>{lf=e},sceneIdx:ks},window.__ready=!0),tf!==1&&(An.measure(26),requestAnimationFrame(e=>{Cu=e,Mg(e)})))})();})();
