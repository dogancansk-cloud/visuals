(()=>{var $f=0,Mh=1,Qf=2;var lo=1,jf=2,ta=3,Os=0,Xn=1,jt=2,dr=0,na=1,bh=2,wh=3,Sh=4,ia=5;var fr=100,ep=101,tp=102,np=103,ip=104,sp=200,sa=201,rp=202,ap=203,Eh=204,pr=205,op=206,lp=207,cp=208,up=209,hp=210,dp=211,fp=212,pp=213,mp=214,Sl=0,El=1,Tl=2,Cs=3,Al=4,Rl=5,Cl=6,Ll=7,Th=0,gp=1,vp=2,di=0,Ah=1,Rh=2,Ch=3,Lh=4,Ph=5,Ih=6,Dh=7;var Nh=300,us=301,ks=302,co=303,uo=304,qn=1e3,Fi=1001,Pl=1002,St=1003,uc=1004;var Fh=1005;var Lt=1006,xp=1007;var En=1008;var Tn=1009,ho=1010,fo=1011,ra=1012,hc=1013,Ai=1014,cn=1015,en=1016,dc=1017,fc=1018,mr=1020,Uh=35902,Oh=35899,kh=1021,Bh=1022,Ln=1023,Oi=1026,Hi=1027,fi=1028,pc=1029,Zn=1030,mc=1031;var gr=1033,po=33776,mo=33777,go=33778,vo=33779,gc=35840,vc=35841,xc=35842,yc=35843,_c=36196,Mc=37492,bc=37496,wc=37488,Sc=37489,xo=37490,Ec=37491,Tc=37808,Ac=37809,Rc=37810,Cc=37811,Lc=37812,Pc=37813,Ic=37814,Dc=37815,Nc=37816,Fc=37817,Uc=37818,Oc=37819,kc=37820,Bc=37821,zc=36492,Hc=36494,Vc=36495,Gc=36283,Wc=36284,yo=36285,qc=36286;var Ba=2300,Il=2301,bl=2302,hh=2303,dh=2400,fh=2401,ph=2402;var yp=3200;var zh=0,_p=1,hs="",ni="srgb",ar="srgb-linear",za="linear",Bt="srgb";var wl=7680;var Mp=519,bp=512,wp=513,Sp=514,Hh=515,Ep=516,Tp=517,Vh=518,Gh=519,Ap=35044,_o=35048;var pi="300 es",hi=2e3,Ha=2001;function Rg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Cg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cg.Float16Array=Float16Array);function Lg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rp(){let i=Va("canvas");return i.style.display="block",i}var mf={},Yr=null;function Wh(...i){let e="THREE."+i.shift();Yr?Yr("log",e,...i):console.log(e,...i)}function Cp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=Cp(i);let e="THREE."+i.shift();if(Yr)Yr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=Cp(i);let e="THREE."+i.shift();if(Yr)Yr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ui(...i){let e=i.join(" ");e in mf||(mf[e]=!0,rt(...i))}function Lp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pp={[Sl]:Sl,[Tl]:Cl,[Al]:Al,[Cs]:Rl,[El]:El,[Cl]:Tl,[Ll]:Ll,[Rl]:Cs},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ku=Math.PI/180,Dl=180/Math.PI;function aa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Pg(i,e){return(i%e+e)%e}function Bu(i,e,t){return(1-t)*i+t*e}function Xc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ig(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Dg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],g=n[s+3],d=r[a+0],u=r[a+1],p=r[a+2],_=r[a+3];if(g!==_||l!==d||c!==u||h!==p){let f=l*d+c*u+h*p+g*_;f<0&&(d=-d,u=-u,p=-p,_=-_,f=-f);let m=1-o;if(f<.9995){let x=Math.acos(f),b=Math.sin(x);m=Math.sin(m*x)/b,o=Math.sin(o*x)/b,l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,g=g*m+_*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,g=g*m+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=x,c*=x,h*=x,g*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],g=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return e[t]=o*p+h*g+l*u-c*d,e[t+1]=l*p+h*d+c*g-o*u,e[t+2]=c*p+h*u+o*d-l*g,e[t+3]=h*p-o*g-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),g=o(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*g+c*u*p,this._y=c*u*g-d*h*p,this._z=c*h*p+d*u*g,this._w=c*h*g-d*u*p;break;case"YXZ":this._x=d*h*g+c*u*p,this._y=c*u*g-d*h*p,this._z=c*h*p-d*u*g,this._w=c*h*g+d*u*p;break;case"ZXY":this._x=d*h*g-c*u*p,this._y=c*u*g+d*h*p,this._z=c*h*p+d*u*g,this._w=c*h*g-d*u*p;break;case"ZYX":this._x=d*h*g-c*u*p,this._y=c*u*g+d*h*p,this._z=c*h*p-d*u*g,this._w=c*h*g+d*u*p;break;case"YZX":this._x=d*h*g+c*u*p,this._y=c*u*g+d*h*p,this._z=c*h*p-d*u*g,this._w=c*h*g-d*u*p;break;case"XZY":this._x=d*h*g-c*u*p,this._y=c*u*g-d*h*p,this._z=c*h*p+d*u*g,this._w=c*h*g+d*u*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],g=t[10],d=n+o+g;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>g){let u=2*Math.sqrt(1+n-o-g);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>g){let u=2*Math.sqrt(1+o-n-g);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+g-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+l*c+a*g-o*h,this.y=n+l*h+o*c-r*g,this.z=s+l*g+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zu.copy(this).projectOnVector(e),this.sub(zu)}reflect(e){return this.sub(zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zu=new X,gf=new ft,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],d=n[2],u=n[5],p=n[8],_=s[0],f=s[3],m=s[6],x=s[1],b=s[4],M=s[7],T=s[2],S=s[5],v=s[8];return r[0]=a*_+o*x+l*T,r[3]=a*f+o*b+l*S,r[6]=a*m+o*M+l*v,r[1]=c*_+h*x+g*T,r[4]=c*f+h*b+g*S,r[7]=c*m+h*M+g*v,r[2]=d*_+u*x+p*T,r[5]=d*f+u*b+p*S,r[8]=d*m+u*M+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=h*a-o*c,d=o*l-h*r,u=c*r-a*l,p=t*g+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=g*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hu.makeScale(e,t)),this}rotate(e){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hu.makeRotation(-e)),this}translate(e,t){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hu=new ut,vf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ng(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Bt&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:e,whitePoint:n,transfer:za,toXYZ:vf,fromXYZ:xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:vf,fromXYZ:xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),i}var wt=Ng();function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ir,Nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ir===void 0&&(Ir=Va("canvas")),Ir.width=e.width,Ir.height=e.height;let s=Ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Va("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=rs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(rs(t[n]/255)*255):t[n]=rs(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fg=0,Zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vu(s[a].image)):r.push(Vu(s[a]))}else r=Vu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var Ug=0,Gu=new X,vn=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=Lt,a=En,o=Ln,l=Tn,c=i.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=aa(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Nh;vn.DEFAULT_ANISOTROPY=1;var et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],g=l[8],d=l[1],u=l[5],p=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(g-_)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(g+_)<.1&&Math.abs(p+f)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(u+1)/2,T=(m+1)/2,S=(h+d)/4,v=(g+_)/4,y=(p+f)/4;return b>M&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((f-p)*(f-p)+(g-_)*(g-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-p)/x,this.y=(g-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends Fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ul=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,g,d,u,p,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,g,d,u,p,_,f)}set(e,t,n,s,r,a,o,l,c,h,g,d,u,p,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=g,m[14]=d,m[3]=u,m[7]=p,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),a=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*g,p=o*h,_=o*g;t[0]=l*h,t[4]=-l*g,t[8]=c,t[1]=u+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*g,p=c*h,_=c*g;t[0]=d+_*o,t[4]=p*o-u,t[8]=a*c,t[1]=a*g,t[5]=a*h,t[9]=-o,t[2]=u*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*g,p=c*h,_=c*g;t[0]=d-_*o,t[4]=-a*g,t[8]=p+u*o,t[1]=u+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*g,p=o*h,_=o*g;t[0]=l*h,t[4]=p*c-u,t[8]=d*c+_,t[1]=l*g,t[5]=_*c+d,t[9]=u*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*g,t[8]=p*g+u,t[1]=g,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*g+p,t[10]=d-_*g}else if(e.order==="XZY"){let d=a*l,u=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-g,t[8]=c*h,t[1]=d*g+_,t[5]=a*h,t[9]=u*g-p,t[2]=p*g-u,t[6]=o*h,t[10]=_*g+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Og,e,kg)}lookAt(e,t,n){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Es.crossVectors(n,ei),Es.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Es.crossVectors(n,ei)),Es.normalize(),Xo.crossVectors(ei,Es),s[0]=Es.x,s[4]=Xo.x,s[8]=ei.x,s[1]=Es.y,s[5]=Xo.y,s[9]=ei.y,s[2]=Es.z,s[6]=Xo.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],d=n[9],u=n[13],p=n[2],_=n[6],f=n[10],m=n[14],x=n[3],b=n[7],M=n[11],T=n[15],S=s[0],v=s[4],y=s[8],C=s[12],w=s[1],P=s[5],R=s[9],E=s[13],I=s[2],F=s[6],H=s[10],O=s[14],z=s[3],N=s[7],K=s[11],D=s[15];return r[0]=a*S+o*w+l*I+c*z,r[4]=a*v+o*P+l*F+c*N,r[8]=a*y+o*R+l*H+c*K,r[12]=a*C+o*E+l*O+c*D,r[1]=h*S+g*w+d*I+u*z,r[5]=h*v+g*P+d*F+u*N,r[9]=h*y+g*R+d*H+u*K,r[13]=h*C+g*E+d*O+u*D,r[2]=p*S+_*w+f*I+m*z,r[6]=p*v+_*P+f*F+m*N,r[10]=p*y+_*R+f*H+m*K,r[14]=p*C+_*E+f*O+m*D,r[3]=x*S+b*w+M*I+T*z,r[7]=x*v+b*P+M*F+T*N,r[11]=x*y+b*R+M*H+T*K,r[15]=x*C+b*E+M*O+T*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],g=e[6],d=e[10],u=e[14],p=e[3],_=e[7],f=e[11],m=e[15],x=l*u-c*d,b=o*u-c*g,M=o*d-l*g,T=a*u-c*h,S=a*d-l*h,v=a*g-o*h;return t*(_*x-f*b+m*M)-n*(p*x-f*T+m*S)+s*(p*b-_*T+m*v)-r*(p*M-_*S+f*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=e[9],d=e[10],u=e[11],p=e[12],_=e[13],f=e[14],m=e[15],x=t*o-n*a,b=t*l-s*a,M=t*c-r*a,T=n*l-s*o,S=n*c-r*o,v=s*c-r*l,y=h*_-g*p,C=h*f-d*p,w=h*m-u*p,P=g*f-d*_,R=g*m-u*_,E=d*m-u*f,I=x*E-b*R+M*P+T*w-S*C+v*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return e[0]=(o*E-l*R+c*P)*F,e[1]=(s*R-n*E-r*P)*F,e[2]=(_*v-f*S+m*T)*F,e[3]=(d*S-g*v-u*T)*F,e[4]=(l*w-a*E-c*C)*F,e[5]=(t*E-s*w+r*C)*F,e[6]=(f*M-p*v-m*b)*F,e[7]=(h*v-d*M+u*b)*F,e[8]=(a*R-o*w+c*y)*F,e[9]=(n*w-t*R-r*y)*F,e[10]=(p*S-_*M+m*x)*F,e[11]=(g*M-h*S-u*x)*F,e[12]=(o*C-a*P-l*y)*F,e[13]=(t*P-n*C+s*y)*F,e[14]=(_*b-p*T-f*x)*F,e[15]=(h*T-g*b+d*x)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,g=o+o,d=r*c,u=r*h,p=r*g,_=a*h,f=a*g,m=o*g,x=l*c,b=l*h,M=l*g,T=n.x,S=n.y,v=n.z;return s[0]=(1-(_+m))*T,s[1]=(u+M)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(u-M)*S,s[5]=(1-(d+m))*S,s[6]=(f+x)*S,s[7]=0,s[8]=(p+b)*v,s[9]=(f-x)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_i.copy(this);let c=1/a,h=1/o,g=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=g,_i.elements[9]*=g,_i.elements[10]*=g,t.setFromRotationMatrix(_i),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(t-e),g=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===hi)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ha)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=g,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(t-e),g=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===hi)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ha)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=g,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Dr=new X,_i=new je,Og=new X(0,0,0),kg=new X(1,1,1),Es=new X,Xo=new X,ei=new X,yf=new je,_f=new ft,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],g=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-g,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _f.setFromEuler(this),this.setFromQuaternion(_f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bg=0,Mf=new X,Nr=new ft,ji=new je,Yo=new X,Ca=new X,zg=new X,Hg=new ft,bf=new X(1,0,0),wf=new X(0,1,0),Sf=new X(0,0,1),Ef={type:"added"},Vg={type:"removed"},Fr={type:"childadded",child:null},Wu={type:"childremoved",child:null},qu=!0,Xu=!0,Ei=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new fn,n=new ft,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new ut}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=qu,this.matrixWorldAutoUpdate=Xu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Sf,e)}translateOnAxis(e,t){return Mf.copy(e).applyQuaternion(this.quaternion),this.position.add(Mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yo.copy(e):Yo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Ca,Yo,this.up):ji.lookAt(Yo,Ca,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(ji),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ef),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vg),Wu.child=e,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ef),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,Hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),g=a(e.shapes),d=a(e.skeletons),u=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xu=e}};Ei.DEFAULT_UP=new X(0,1,0);var wn=class extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gg={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],d=h.position.distanceTo(g.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},er={h:0,s:0,l:0};function Yu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=Pg(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Yu(a,r,e+1/3),this.g=Yu(a,r,e),this.b=Yu(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=ni){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){let n=Ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return wt.workingToColorSpace(On.copy(this),e),Math.round(_t(On.r*255,0,255))*65536+Math.round(_t(On.g*255,0,255))*256+Math.round(_t(On.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(On.copy(this),t);let n=On.r,s=On.g,r=On.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=ni){wt.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,s=On.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(er),Mi.s===0&&(Mi.h=er.h),er.s===0&&(er.h=Mi.h);let n=Bu(Mi.h,er.h,t),s=Bu(Mi.s,er.s,t),r=Bu(Mi.l,er.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Pt;Pt.NAMES=Ip;var kn=class extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new X,es=new X,Zu=new X,ts=new X,Ur=new X,Or=new X,Tf=new X,Ku=new X,Ju=new X,$u=new X,Qu=new et,ju=new et,eh=new et,Wa=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bi.subVectors(s,t),es.subVectors(n,t),Zu.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(es),l=bi.dot(Zu),c=es.dot(es),h=es.dot(Zu),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let d=1/g,u=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Qu.setScalar(0),ju.setScalar(0),eh.setScalar(0),Qu.fromBufferAttribute(e,t),ju.fromBufferAttribute(e,n),eh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Qu,r.x),a.addScaledVector(ju,r.y),a.addScaledVector(eh,r.z),a}static isFrontFacing(e,t,n,s){return bi.subVectors(n,t),es.subVectors(e,t),bi.cross(es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),bi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ur.subVectors(s,n),Or.subVectors(r,n),Ku.subVectors(e,n);let l=Ur.dot(Ku),c=Or.dot(Ku);if(l<=0&&c<=0)return t.copy(n);Ju.subVectors(e,s);let h=Ur.dot(Ju),g=Or.dot(Ju);if(h>=0&&g<=h)return t.copy(s);let d=l*g-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ur,a);$u.subVectors(e,r);let u=Ur.dot($u),p=Or.dot($u);if(p>=0&&u<=p)return t.copy(r);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Or,o);let f=h*p-u*g;if(f<=0&&g-h>=0&&u-p>=0)return Tf.subVectors(r,s),o=(g-h)/(g-h+(u-p)),t.copy(s).addScaledVector(Tf,o);let m=1/(f+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(Ur,a).addScaledVector(Or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(La),Ko.subVectors(this.max,La),kr.subVectors(e.a,La),Br.subVectors(e.b,La),zr.subVectors(e.c,La),!th(Wg,kr,Br,zr,Ko)))return!1;Ts.subVectors(Br,kr),As.subVectors(zr,Br),tr.subVectors(kr,zr);let t=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-tr.z,tr.y,Ts.z,0,-Ts.x,As.z,0,-As.x,tr.z,0,-tr.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-tr.y,tr.x,0];return th(t,kr,Br,zr,Ko)?(Jo.crossVectors(Ts,As),t=[Jo.x,Jo.y,Jo.z],th(t,kr,Br,zr,Ko)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new X,new X,new X,new X,new X,new X,new X,new X],wi=new X,Zo=new Bi,kr=new X,Br=new X,zr=new X,Ts=new X,As=new X,tr=new X,La=new X,Ko=new X,Jo=new X,nr=new X,Wg=[1,0,0,0,1,0,0,0,1];function th(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){nr.fromArray(i,r);let o=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=e.dot(nr),c=t.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var dn=new X,$o=new Le,qg=0,At=class extends ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ap,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?qh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ig(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dg(e,this.array)}};var qa=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xa=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xg=new Bi,Pa=new X,nh=new X,as=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(nh)),this.expandByPoint(Pa.copy(e.center).sub(nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yg=0,ui=new je,ih=new Ei,Hr=new X,ti=new Bi,Ia=new Bi,Di=new X,Qo=new X,jo=new X,Et=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rg(e)?Xa:qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return ih.lookAt(e),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(Qo.addVectors(this.boundingBox.min,ti.min),jo.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Qo),this.boundingBox.expandByPoint(jo)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(Qo.addVectors(ti.min,Ia.min),jo.addVectors(ti.max,Ia.max),ti.expandByPoint(Qo),ti.expandByPoint(jo)):(ti.expandByPoint(Ia.min),ti.expandByPoint(Ia.max))}ti.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Di.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Di));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Di.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(e,c),Di.add(Hr)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new X,l[C]=new X;let h=new X,g=new X,d=new X,u=new Le,p=new Le,_=new Le,f=new X,m=new X;function x(C,w,P){c[C]=c[w]=c[P]=1,h.fromBufferAttribute(n,C),g.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),u.fromBufferAttribute(r,C),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,P),g.sub(h),d.sub(h),p.sub(u),_.sub(u);let R=1/(p.x*_.y-_.x*p.y);isFinite(R)&&(f.copy(g).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(g,-_.x).multiplyScalar(R),o[C].add(f),o[w].add(f),o[P].add(f),l[C].add(m),l[w].add(m),l[P].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,w=b.length;C<w;++C){let P=b[C],R=P.start,E=P.count;for(let I=R,F=Math.min(e.count,R+E);I<F;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new X,T=new X,S=new X,v=new X;function y(C){S.fromBufferAttribute(s,C),v.copy(S);let w=o[C];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,w);let R=T.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,w=n.count;C<w;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,g=new X;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Di.fromBufferAttribute(e,t),Di.normalize(),e.setXYZ(t,Di.x,Di.y,Di.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,g=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[u++]}return new At(d,h,g)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,g=c.length;h<g;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,d=c.length;g<d;g++){let u=c[g];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],g=r[c];for(let d=0,u=g.length;d<u;d++)h.push(g[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new X,Zg=new X,Kg=new ut,Si=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sh.subVectors(n,t).cross(Zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kg.getNormalMatrix(e),s=this.coplanarPoint(sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jg=0,Ls=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=aa(),this.name="",this.type="Material",this.blending=na,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=pr,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wl,this.stencilZFail=wl,this.stencilZPass=wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var is=new X,rh=new X,el=new X,tl=new X,Ya=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rh.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),tl.copy(this.origin).sub(rh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(el),o=tl.dot(this.direction),l=-tl.dot(el),c=tl.lengthSq(),h=Math.abs(1-a*a),g,d,u,p;if(h>0)if(g=a*l-o,d=a*o-l,p=r*h,g>=0)if(d>=-p)if(d<=p){let _=1/h;g*=_,d*=_,u=g*(g+a*d+2*o)+d*(a*g+d+2*l)+c}else d=r,g=Math.max(0,-(a*d+o)),u=-g*g+d*(d+2*l)+c;else d=-r,g=Math.max(0,-(a*d+o)),u=-g*g+d*(d+2*l)+c;else d<=-p?(g=Math.max(0,-(-a*r+o)),d=g>0?-r:Math.min(Math.max(-r,-l),r),u=-g*g+d*(d+2*l)+c):d<=p?(g=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(g=Math.max(0,-(a*r+o)),d=g>0?r:Math.min(Math.max(-r,-l),r),u=-g*g+d*(d+2*l)+c);else d=a>0?-r:r,g=Math.max(0,-(a*d+o)),u=-g*g+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(rh).addScaledVector(el,d),u}intersectSphere(e,t){if(e.radius<0)return null;is.subVectors(e.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-d.z)*g,l=(e.max.z-d.z)*g):(o=(e.max.z-d.z)*g,l=(e.min.z-d.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=e.x-a.x,d=e.y-a.y,u=e.z-a.z,p=t.x-a.x,_=t.y-a.y,f=t.z-a.z,m=n.x-a.x,x=n.y-a.y,b=n.z-a.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(h),v,y,C,w,P,R,E,I,F,H,O,z;if(M>=T&&M>=S?(C=l,R=g,F=p,z=m,l>=0?(v=c,y=h,w=d,P=u,E=_,I=f,H=x,O=b):(v=h,y=c,w=u,P=d,E=f,I=_,H=b,O=x)):T>=S?(C=c,R=d,F=_,z=x,c>=0?(v=h,y=l,w=u,P=g,E=f,I=p,H=b,O=m):(v=l,y=h,w=g,P=u,E=p,I=f,H=m,O=b)):(C=h,R=u,F=f,z=b,h>=0?(v=l,y=c,w=g,P=d,E=p,I=_,H=m,O=x):(v=c,y=l,w=d,P=g,E=_,I=p,H=x,O=m)),C===0)return null;let N=v/C,K=y/C,D=1/C,j=w-N*R,Y=P-K*R,W=E-N*F,re=I-K*F,k=H-N*z,Q=O-K*z,te=k*re-Q*W,ce=j*Q-Y*k,ye=W*Y-re*j;if(s){if(te<0||ce<0||ye<0)return null}else if((te<0||ce<0||ye<0)&&(te>0||ce>0||ye>0))return null;let fe=te+ce+ye;if(fe===0)return null;let Z=D*(te*R+ce*F+ye*z);return(fe>0?Z<0:Z>0)?null:this.at(Z/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ol=class extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Af=new je,ir=new Ya,nl=new as,Rf=new X,il=new X,sl=new X,rl=new X,Cf=new X,Lf=new X,Pf=new X,al=new Le,ol=new Le,ll=new Le,ah=new et,cl=new et,If=new X,ul=new X,gt=class extends Ei{constructor(e=new Et,t=new Ol){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){cl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let g=l[c];g!==0&&(ah.fromBufferAttribute(a[c],t),o?cl.addScaledVector(ah,g):cl.addScaledVector(ah.sub(n),g))}n.add(cl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(nl.containsPoint(ir.origin)===!1&&(ir.intersectSphere(nl,Rf)===null||ir.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Af.copy(r).invert(),ir.copy(e.ray).applyMatrix4(Af),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let f=d[p],m=a[f.materialIndex],x=Math.max(f.start,u.start),b=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let M=x,T=b;M<T;M+=3){let S=o.getX(M),v=o.getX(M+1),y=o.getX(M+2);s=hl(this,m,e,n,c,h,g,S,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let f=p,m=_;f<m;f+=3){let x=o.getX(f),b=o.getX(f+1),M=o.getX(f+2);s=hl(this,a,e,n,c,h,g,x,b,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let f=d[p],m=a[f.materialIndex],x=Math.max(f.start,u.start),b=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let M=x,T=b;M<T;M+=3){let S=M,v=M+1,y=M+2;s=hl(this,m,e,n,c,h,g,S,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let f=p,m=_;f<m;f+=3){let x=f,b=f+1,M=f+2;s=hl(this,a,e,n,c,h,g,x,b,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function $g(i,e,t,n,s,r,a,o){let l;if(e.side===Xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Os,o),l===null)return null;ul.copy(o),ul.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ul);return c<t.near||c>t.far?null:{distance:c,point:ul.clone(),object:i}}function hl(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,il),i.getVertexAttribute("position",l,sl),i.getVertexAttribute("position",c,rl);let h=$g(i,e,t,n,il,sl,rl,If);if(h){let g=new X;Wa.getBarycoord(If,il,sl,rl,g),s&&(i.getVertexAttribute("uv",o,al),i.getVertexAttribute("uv",l,ol),i.getVertexAttribute("uv",c,ll),h.uv=new Le().addScaledVector(al,g.x).addScaledVector(ol,g.y).addScaledVector(ll,g.z)),r&&(i.getVertexAttribute("uv1",o,al),i.getVertexAttribute("uv1",l,ol),i.getVertexAttribute("uv1",c,ll),h.uv1=new Le().addScaledVector(al,g.x).addScaledVector(ol,g.y).addScaledVector(ll,g.z)),a&&(i.getVertexAttribute("normal",o,Cf),i.getVertexAttribute("normal",l,Lf),i.getVertexAttribute("normal",c,Pf),h.normal=new X().addScaledVector(Cf,g.x).addScaledVector(Lf,g.y).addScaledVector(Pf,g.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new X,materialIndex:0};Wa.getNormal(il,sl,rl,d.normal),h.face=d,h.barycoord=g}return h}var Sn=class extends vn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=St,h=St,g,d){super(null,a,o,l,c,h,s,r,g,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new je,Df=new je,dl=[],Nf=new Bi,Qg=new je,Da=new gt,Na=new as,Za=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Nf.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(Nf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Na.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),e.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),Df.multiplyMatrices(n,Vr),Da.matrixWorld=Df,Da.raycast(e,dl);for(let a=0,o=dl.length;a<o;a++){let l=dl[a];l.instanceId=r,l.object=this,t.push(l)}dl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sn(new Float32Array(s*this.count),s,this.count,fi,cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sr=new as,jg=new Le(.5,.5),fl=new X,lr=class{constructor(e=new Si,t=new Si,n=new Si,s=new Si,r=new Si,a=new Si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],g=r[5],d=r[6],u=r[7],p=r[8],_=r[9],f=r[10],m=r[11],x=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,m-p,T-x).normalize(),s[1].setComponents(c+a,u+h,m+p,T+x).normalize(),s[2].setComponents(c+o,u+g,m+_,T+b).normalize(),s[3].setComponents(c-o,u-g,m-_,T-b).normalize(),n)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,u-d,m-f,T-M).normalize();else if(s[4].setComponents(c-l,u-d,m-f,T-M).normalize(),t===hi)s[5].setComponents(c+l,u+d,m+f,T+M).normalize();else if(t===Ha)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=jg.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fl.x=s.normal.x>0?e.max.x:e.min.x,fl.y=s.normal.y>0?e.max.y:e.min.y,fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ff=new je,kl=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ff.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new lr),n[s].setFromProjectionMatrix(Ff,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new lr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Bl=class extends Ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},zl=new X,Hl=new X,Uf=new je,Fa=new Ya,pl=new as,oh=new X,Of=new X,Vl=class extends Ei{constructor(e=new Et,t=new Bl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)zl.fromBufferAttribute(t,s-1),Hl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=zl.distanceTo(Hl);e.setAttribute("lineDistance",new mt(n,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,e.ray.intersectsSphere(pl)===!1)return;Uf.copy(s).invert(),Fa.copy(e.ray).applyMatrix4(Uf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=u,f=p-1;_<f;_+=c){let m=h.getX(_),x=h.getX(_+1),b=ml(this,e,Fa,l,m,x,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(p-1),f=h.getX(u),m=ml(this,e,Fa,l,_,f,p-1);m&&t.push(m)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=u,f=p-1;_<f;_+=c){let m=ml(this,e,Fa,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=ml(this,e,Fa,l,p-1,u,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ml(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(zl.fromBufferAttribute(o,s),Hl.fromBufferAttribute(o,r),t.distanceSqToSegment(zl,Hl,oh,Of)>n)return;oh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oh);if(!(c<e.near||c>e.far))return{distance:c,point:Of.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var kf=new X,Bf=new X,Ps=class extends Vl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kf.fromBufferAttribute(t,s),Bf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kf.distanceTo(Bf);e.setAttribute("lineDistance",new mt(n,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ka=class extends vn{constructor(e=[],t=us,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ja=class extends vn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends vn{constructor(e,t,n=Ai,s,r,a,o=St,l=St,c,h=Oi,g=1){if(h!==Oi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:g};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$a=class extends ii{constructor(e,t=Ai,n=us,s,r,a=St,o=St,l,c=Oi){let h={width:e,height:e,depth:1},g=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cr=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},os=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],g=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(g,2));function p(_,f,m,x,b,M,T,S,v,y,C){let w=M/v,P=T/y,R=M/2,E=T/2,I=S/2,F=v+1,H=y+1,O=0,z=0,N=new X;for(let K=0;K<H;K++){let D=K*P-E;for(let j=0;j<F;j++){let Y=j*w-R;N[_]=Y*x,N[f]=D*b,N[m]=I,c.push(N.x,N.y,N.z),N[_]=0,N[f]=0,N[m]=S>0?1:-1,h.push(N.x,N.y,N.z),g.push(j/v),g.push(1-K/y),O+=1}}for(let K=0;K<y;K++)for(let D=0;D<v;D++){let j=d+D+F*K,Y=d+D+F*(K+1),W=d+(D+1)+F*(K+1),re=d+(D+1)+F*K;l.push(j,Y,re),l.push(Y,W,re),z+=6}o.addGroup(u,z,C),u+=z,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Jr=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],g=[],d=[],u=[],p=0,_=[],f=n/2,m=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(u,2));function x(){let M=new X,T=new X,S=0,v=(t-e)/n;for(let y=0;y<=r;y++){let C=[],w=y/r,P=w*(t-e)+e;for(let R=0;R<=s;R++){let E=R/s,I=E*l+o,F=Math.sin(I),H=Math.cos(I);T.x=P*F,T.y=-w*n+f,T.z=P*H,g.push(T.x,T.y,T.z),M.set(F,v,H).normalize(),d.push(M.x,M.y,M.z),u.push(E,1-w),C.push(p++)}_.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let w=_[C][y],P=_[C+1][y],R=_[C+1][y+1],E=_[C][y+1];(e>0||C!==0)&&(h.push(w,P,E),S+=3),(t>0||C!==r-1)&&(h.push(P,R,E),S+=3)}c.addGroup(m,S,0),m+=S}function b(M){let T=p,S=new Le,v=new X,y=0,C=M===!0?e:t,w=M===!0?1:-1;for(let R=1;R<=s;R++)g.push(0,f*w,0),d.push(0,w,0),u.push(.5,.5),p++;let P=p;for(let R=0;R<=s;R++){let I=R/s*l+o,F=Math.cos(I),H=Math.sin(I);v.x=C*H,v.y=f*w,v.z=C*F,g.push(v.x,v.y,v.z),d.push(0,w,0),S.x=F*.5+.5,S.y=H*.5*w+.5,u.push(S.x,S.y),p++}for(let R=0;R<s;R++){let E=T+R,I=P+R;M===!0?h.push(I,I+1,E):h.push(I+1,I,E),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gl=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let b=new X,M=new X,T=new X;for(let S=0;S<t.length;S+=3)u(t[S+0],b),u(t[S+1],M),u(t[S+2],T),l(b,M,T,x)}function l(x,b,M,T){let S=T+1,v=[];for(let y=0;y<=S;y++){v[y]=[];let C=x.clone().lerp(M,y/S),w=b.clone().lerp(M,y/S),P=S-y;for(let R=0;R<=P;R++)R===0&&y===S?v[y][R]=C:v[y][R]=C.clone().lerp(w,R/P)}for(let y=0;y<S;y++)for(let C=0;C<2*(S-y)-1;C++){let w=Math.floor(C/2);C%2===0?(d(v[y][w+1]),d(v[y+1][w]),d(v[y][w])):(d(v[y][w+1]),d(v[y+1][w+1]),d(v[y+1][w]))}}function c(x){let b=new X;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let x=new X;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let M=f(x)/2/Math.PI+.5,T=m(x)/Math.PI+.5;a.push(M,1-T)}p(),g()}function g(){for(let x=0;x<a.length;x+=6){let b=a[x+0],M=a[x+2],T=a[x+4],S=Math.max(b,M,T),v=Math.min(b,M,T);S>.9&&v<.1&&(b<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,b){let M=x*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){let x=new X,b=new X,M=new X,T=new X,S=new Le,v=new Le,y=new Le;for(let C=0,w=0;C<r.length;C+=9,w+=6){x.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),S.set(a[w+0],a[w+1]),v.set(a[w+2],a[w+3]),y.set(a[w+4],a[w+5]),T.copy(x).add(b).add(M).divideScalar(3);let P=f(T);_(S,w+0,x,P),_(v,w+2,b,P),_(y,w+4,M,P)}}function _(x,b,M,T){T<0&&x.x===1&&(a[b]=x.x-1),M.x===0&&M.z===0&&(a[b]=T/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Le:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,s=[],r=[],a=[],o=new X,l=new je;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),g=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_t(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(_t(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends si{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),g=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*g+this.aX,c=d*g+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wl=class extends $r{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,g){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+g)+(l-o)/g;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var zf=new X,Hf=new X,lh=new Xh,ch=new Xh,uh=new Xh,ql=class extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Hf.subVectors(s[0],s[1]).add(s[0]),c=Hf);let g=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(zf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(g),u),_=Math.pow(g.distanceToSquared(d),u),f=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),f<1e-4&&(f=_),lh.initNonuniformCatmullRom(c.x,g.x,d.x,h.x,p,_,f),ch.initNonuniformCatmullRom(c.y,g.y,d.y,h.y,p,_,f),uh.initNonuniformCatmullRom(c.z,g.z,d.z,h.z,p,_,f)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,g.x,d.x,h.x,this.tension),ch.initCatmullRom(c.y,g.y,d.y,h.y,this.tension),uh.initCatmullRom(c.z,g.z,d.z,h.z,this.tension));return n.set(lh.calc(l),ch.calc(l),uh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Vf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ev(i,e){let t=1-i;return t*t*e}function tv(i,e){return 2*(1-i)*i*e}function nv(i,e){return i*i*e}function Oa(i,e,t,n){return ev(i,e)+tv(i,t)+nv(i,n)}function iv(i,e){let t=1-i;return t*t*t*e}function sv(i,e){let t=1-i;return 3*t*t*i*e}function rv(i,e){return 3*(1-i)*i*i*e}function av(i,e){return i*i*i*e}function ka(i,e,t,n,s){return iv(i,e)+sv(i,t)+rv(i,n)+av(i,s)}var Qa=class extends si{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,s.x,r.x,a.x,o.x),ka(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xl=class extends si{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,s.x,r.x,a.x,o.x),ka(e,s.y,r.y,a.y,o.y),ka(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends si{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends si{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends si{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Oa(e,s.x,r.x,a.x),Oa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends si{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Oa(e,s.x,r.x,a.x),Oa(e,s.y,r.y,a.y),Oa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(Vf(o,l.x,c.x,h.x,g.x),Vf(o,l.y,c.y,h.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},mh=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:ql,CubicBezierCurve:Qa,CubicBezierCurve3:Xl,EllipseCurve:$r,LineCurve:ja,LineCurve3:Yl,QuadraticBezierCurve:eo,QuadraticBezierCurve3:Zl,SplineCurve:to}),Kl=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new mh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},no=class extends Kl{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ja(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new eo(this.currentPoint.clone(),new Le(e,t),new Le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Qa(this.currentPoint.clone(),new Le(e,t),new Le(n,s),new Le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new to(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new $r(e,t,n,s,r,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ls=class extends no{constructor(e){super(e),this.uuid=aa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new no().fromJSON(s))}return this}};function ov(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Dp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=dv(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,g=l;for(let d=t;d<s;d+=t){let u=i[d],p=i[d+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>g&&(g=p)}c=Math.max(h-o,g-l),c=c!==0?32767/c:0}return io(r,a,t,o,l,c,0),a}function Dp(i,e,t,n,s){let r;if(s===wv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Gf(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Gf(a/n|0,i[a],i[a+1],r);return r&&Qr(r,r.next)&&(ro(r),r=r.next),r}function ur(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Qr(t,t.next)||sn(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function io(i,e,t,n,s,r,a){if(!i)return;!a&&r&&vv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?cv(i,n,s,r):lv(i)){e.push(l.i,i.i,c.i),ro(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=uv(ur(i),e),io(i,e,t,n,s,r,2)):a===2&&hv(i,e,t,n,s,r):io(ur(i),e,t,n,s,r,1);break}}}function lv(i){let e=i.prev,t=i,n=i.next;if(sn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),g=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=g&&p.y<=u&&Ua(s,o,r,l,a,c,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,g=r.y,d=a.y,u=Math.min(o,l,c),p=Math.min(h,g,d),_=Math.max(o,l,c),f=Math.max(h,g,d),m=gh(u,p,e,t,n),x=gh(_,f,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=x;){if(b.x>=u&&b.x<=_&&b.y>=p&&b.y<=f&&b!==s&&b!==a&&Ua(o,h,l,g,c,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=u&&M.x<=_&&M.y>=p&&M.y<=f&&M!==s&&M!==a&&Ua(o,h,l,g,c,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=u&&b.x<=_&&b.y>=p&&b.y<=f&&b!==s&&b!==a&&Ua(o,h,l,g,c,d,b.x,b.y)&&sn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=u&&M.x<=_&&M.y>=p&&M.y<=f&&M!==s&&M!==a&&Ua(o,h,l,g,c,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function uv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Qr(n,s)&&Fp(n,t,t.next,s)&&so(n,s)&&so(s,n)&&(e.push(n.i,t.i,s.i),ro(t),ro(t.next),t=i=s),t=t.next}while(t!==i);return ur(t)}function hv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_v(a,o)){let l=Up(a,o);a=ur(a,a.next),l=ur(l,l.next),io(a,e,t,n,s,r,0),io(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function dv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Dp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yv(c))}s.sort(fv);for(let r=0;r<s.length;r++)t=pv(s[r],t);return t}function fv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function pv(i,e){let t=mv(i,e);if(!t)return e;let n=Up(t,i);return ur(n,n.next),ur(t,t.next)}function mv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Qr(i,t))return t;do{if(Qr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let g=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,a=t.x<t.next.x?t:t.next,g===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Np(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let g=Math.abs(s-t.y)/(n-t.x);so(t,i)&&(g<h||g===h&&(t.x>a.x||t.x===a.x&&gv(a,t)))&&(a=t,h=g)}t=t.next}while(t!==o);return a}function gv(i,e){return sn(i.prev,i,e.prev)<0&&sn(e.next,i,i.next)<0}function vv(i,e,t,n){let s=i;do s.z===0&&(s.z=gh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xv(s)}function xv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function gh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Np(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ua(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Np(i,e,t,n,s,r,a,o)}function _v(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Mv(i,e)&&(so(i,e)&&so(e,i)&&bv(i,e)&&(sn(i.prev,i,e.prev)||sn(i,e.prev,e))||Qr(i,e)&&sn(i.prev,i,i.next)>0&&sn(e.prev,e,e.next)>0)}function sn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Qr(i,e){return i.x===e.x&&i.y===e.y}function Fp(i,e,t,n){let s=vl(sn(i,e,t)),r=vl(sn(i,e,n)),a=vl(sn(t,n,i)),o=vl(sn(t,n,e));return!!(s!==r&&a!==o||s===0&&gl(i,t,e)||r===0&&gl(i,n,e)||a===0&&gl(t,i,n)||o===0&&gl(t,e,n))}function gl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vl(i){return i>0?1:i<0?-1:0}function Mv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function so(i,e){return sn(i.prev,i,i.next)<0?sn(i,e,i.next)>=0&&sn(i,i.prev,e)>=0:sn(i,e,i.prev)<0||sn(i,i.next,e)<0}function bv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Up(i,e){let t=vh(i.i,i.x,i.y),n=vh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gf(i,e,t,n){let s=vh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xh=class{static triangulate(e,t,n=2){return ov(e,t,n)}},rr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Wf(e),qf(n,e);let a=e.length;t.forEach(Wf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,qf(n,t[l]);let o=xh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function qf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Is=class i extends Et{constructor(e=new ls([new Le(.5,.5),new Le(-.5,.5),new Le(-.5,-.5),new Le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Sv,b,M=!1,T,S,v,y;if(m){b=m.getSpacedPoints(h),M=!0,d=!1;let q=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,q),S=new X,v=new X,y=new X}d||(f=0,u=0,p=0,_=0);let C=o.extractPoints(c),w=C.shape,P=C.holes;!rr.isClockWise(w)&&(w=w.reverse());for(let q=0,V=P.length;q<V;q++){let J=P[q];rr.isClockWise(J)&&(P[q]=J.reverse())}function E(q){let J=10000000000000001e-36,ee=q[0];for(let ne=1;ne<=q.length;ne++){let xe=ne%q.length,we=q[xe],Ce=we.x-ee.x,ke=we.y-ee.y,Ye=Ce*Ce+ke*ke,G=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ee.x),Math.abs(ee.y)),Qe=J*G*G;if(Ye<=Qe){q.splice(xe,1),ne--;continue}ee=we}}E(w),P.forEach(E);let I=P.length,F=w;for(let q=0;q<I;q++){let V=P[q];w=w.concat(V)}function H(q,V,J){return V||at("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(V,J)}let O=w.length;function z(q,V,J){let ee,ne,xe,we=q.x-V.x,Ce=q.y-V.y,ke=J.x-q.x,Ye=J.y-q.y,G=we*we+Ce*Ce,Qe=we*Ye-Ce*ke;if(Math.abs(Qe)>Number.EPSILON){let Se=Math.sqrt(G),nt=Math.sqrt(ke*ke+Ye*Ye),Ee=V.x-Ce/Se,pt=V.y+we/Se,Ve=J.x-Ye/nt,Ge=J.y+ke/nt,U=((Ve-Ee)*Ye-(Ge-pt)*ke)/(we*Ye-Ce*ke);ee=Ee+we*U-q.x,ne=pt+Ce*U-q.y;let A=ee*ee+ne*ne;if(A<=2)return new Le(ee,ne);xe=Math.sqrt(A/2)}else{let Se=!1;we>Number.EPSILON?ke>Number.EPSILON&&(Se=!0):we<-Number.EPSILON?ke<-Number.EPSILON&&(Se=!0):Math.sign(Ce)===Math.sign(Ye)&&(Se=!0),Se?(ee=-Ce,ne=we,xe=Math.sqrt(G)):(ee=we,ne=Ce,xe=Math.sqrt(G/2))}return new Le(ee/xe,ne/xe)}let N=[];for(let q=0,V=F.length,J=V-1,ee=q+1;q<V;q++,J++,ee++)J===V&&(J=0),ee===V&&(ee=0),N[q]=z(F[q],F[J],F[ee]);let K=[],D,j=N.concat();for(let q=0,V=I;q<V;q++){let J=P[q];D=[];for(let ee=0,ne=J.length,xe=ne-1,we=ee+1;ee<ne;ee++,xe++,we++)xe===ne&&(xe=0),we===ne&&(we=0),D[ee]=z(J[ee],J[xe],J[we]);K.push(D),j=j.concat(D)}let Y;if(f===0)Y=rr.triangulateShape(F,P);else{let q=[],V=[];for(let J=0;J<f;J++){let ee=J/f,ne=u*Math.cos(ee*Math.PI/2),xe=p*Math.sin(ee*Math.PI/2)+_;for(let we=0,Ce=F.length;we<Ce;we++){let ke=H(F[we],N[we],xe);ce(ke.x,ke.y,-ne),ee===0&&q.push(ke)}for(let we=0,Ce=I;we<Ce;we++){let ke=P[we];D=K[we];let Ye=[];for(let G=0,Qe=ke.length;G<Qe;G++){let Se=H(ke[G],D[G],xe);ce(Se.x,Se.y,-ne),ee===0&&Ye.push(Se)}ee===0&&V.push(Ye)}}Y=rr.triangulateShape(q,V)}let W=Y.length,re=p+_;for(let q=0;q<O;q++){let V=d?H(w[q],j[q],re):w[q];M?(v.copy(T.normals[0]).multiplyScalar(V.x),S.copy(T.binormals[0]).multiplyScalar(V.y),y.copy(b[0]).add(v).add(S),ce(y.x,y.y,y.z)):ce(V.x,V.y,0)}for(let q=1;q<=h;q++)for(let V=0;V<O;V++){let J=d?H(w[V],j[V],re):w[V];M?(v.copy(T.normals[q]).multiplyScalar(J.x),S.copy(T.binormals[q]).multiplyScalar(J.y),y.copy(b[q]).add(v).add(S),ce(y.x,y.y,y.z)):ce(J.x,J.y,g/h*q)}for(let q=f-1;q>=0;q--){let V=q/f,J=u*Math.cos(V*Math.PI/2),ee=p*Math.sin(V*Math.PI/2)+_;for(let ne=0,xe=F.length;ne<xe;ne++){let we=H(F[ne],N[ne],ee);ce(we.x,we.y,g+J)}for(let ne=0,xe=P.length;ne<xe;ne++){let we=P[ne];D=K[ne];for(let Ce=0,ke=we.length;Ce<ke;Ce++){let Ye=H(we[Ce],D[Ce],ee);M?ce(Ye.x,Ye.y+b[h-1].y,b[h-1].x+J):ce(Ye.x,Ye.y,g+J)}}}k(),Q();function k(){let q=s.length/3;if(d){let V=0,J=O*V;for(let ee=0;ee<W;ee++){let ne=Y[ee];ye(ne[2]+J,ne[1]+J,ne[0]+J)}V=h+f*2,J=O*V;for(let ee=0;ee<W;ee++){let ne=Y[ee];ye(ne[0]+J,ne[1]+J,ne[2]+J)}}else{for(let V=0;V<W;V++){let J=Y[V];ye(J[2],J[1],J[0])}for(let V=0;V<W;V++){let J=Y[V];ye(J[0]+O*h,J[1]+O*h,J[2]+O*h)}}n.addGroup(q,s.length/3-q,0)}function Q(){let q=s.length/3,V=0;te(F,V),V+=F.length;for(let J=0,ee=P.length;J<ee;J++){let ne=P[J];te(ne,V),V+=ne.length}n.addGroup(q,s.length/3-q,1)}function te(q,V){let J=q.length;for(;--J>=0;){let ee=J,ne=J-1;ne<0&&(ne=q.length-1);for(let xe=0,we=h+f*2;xe<we;xe++){let Ce=O*xe,ke=O*(xe+1),Ye=V+ee+Ce,G=V+ne+Ce,Qe=V+ne+ke,Se=V+ee+ke;fe(Ye,G,Qe,Se)}}}function ce(q,V,J){l.push(q),l.push(V),l.push(J)}function ye(q,V,J){Z(q),Z(V),Z(J);let ee=s.length/3,ne=x.generateTopUV(n,s,ee-3,ee-2,ee-1);ae(ne[0]),ae(ne[1]),ae(ne[2])}function fe(q,V,J,ee){Z(q),Z(V),Z(ee),Z(V),Z(J),Z(ee);let ne=s.length/3,xe=x.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);ae(xe[0]),ae(xe[1]),ae(xe[3]),ae(xe[1]),ae(xe[2]),ae(xe[3])}function Z(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function ae(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ev(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new mh[s.type]().fromJSON(s)),new i(n,e.options)}},Sv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Le(r,a),new Le(o,l),new Le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],g=e[n*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],_=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Le(a,1-l),new Le(c,1-g),new Le(d,1-p),new Le(_,1-m)]:[new Le(o,1-l),new Le(h,1-g),new Le(u,1-p),new Le(f,1-m)]}};function Ev(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ao=class i extends Gl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var cs=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,g=e/o,d=t/l,u=[],p=[],_=[],f=[];for(let m=0;m<h;m++){let x=m*d-a;for(let b=0;b<c;b++){let M=b*g-r;p.push(M,-x,0),_.push(0,0,1),f.push(b/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let b=x+c*m,M=x+c*(m+1),T=x+1+c*(m+1),S=x+1+c*m;u.push(b,M,S),u.push(M,T,S)}this.setIndex(u),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function vr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Xf(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Xf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=vr(i[t]);for(let s in n)e[s]=n[s]}return e}function Xf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Op={clone:vr,merge:Bn},Av=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Av,this.fragmentShader=Rv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=Tv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Jl=class extends ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $l=class extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ql=class extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jl=class extends Ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=e,o=2*t-n;break;case ph:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:a=e,l=2*n-t;break;case ph:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(s-t),_=p*p,f=_*p,m=-d*f+2*d*_-d*p,x=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-u)*f+(1.5+u)*_+.5*p,M=u*f-u*_;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+x*a[c+T]+b*a[l+T]+M*a[g+T];return r}},ec=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),g=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*g+a[l+d]*h;return r}},tc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nc=class extends Ds{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let p=(n-t)/(s-t),_=1-p;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*p;return r}let d=o*2,u=e-1;for(let p=0;p!==o;++p){let _=a[c+p],f=a[l+p],m=u*d+p*2,x=g[m],b=g[m+1],M=e*d+p*2,T=h[M],S=h[M+1],v=Lv(n,t,x,T,s);r[p]=kp(v,_,b,S,f)}return r}};function kp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Lv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=kp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Cv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ri=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gr(t,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gr(e.times,Array),values:Gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xl(e.settings)&&(n.settings={inTangents:Gr(e.settings.inTangents,Array),outTangents:Gr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ba:t=this.InterpolantFactoryMethodDiscrete;break;case Il:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth;break;case hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return Il;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xl(this.settings)&&(Yf(this.settings.inTangents,e),Yf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xl(this.settings)&&(Zf(this.settings.inTangents,e),Zf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){at("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Lg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*n,d=g-n,u=g+n;for(let p=0;p!==n;++p){let _=t[g+p];if(_!==t[d+p]||_!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[g+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Il;var Ns=class extends ri{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ba;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};ic.prototype.ValueTypeName="color";var sc=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};sc.prototype.ValueTypeName="number";var rc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ft.slerpFlat(r,0,a,c-o,a,c,l);return r}},oo=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends ri{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Ba;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}};ac.prototype.ValueTypeName="vector";var oc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,d=c.length;g<d;g+=2){let u=c[g],p=c[g+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bp=new oc,lc=class{constructor(e){this.manager=e!==void 0?e:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var yl=new X,_l=new ft,Ni=new X,Ti=class extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yl,_l,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,_l,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yl,_l,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,_l,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new X,Kf=new Le,Jf=new Le,Wn=class extends Ti{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ku*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dl*2*Math.atan(Math.tan(ku*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,Jf),t.subVectors(Jf,Kf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ku*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var jr=class extends Ti{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var hr=class extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wr=-90,qr=1,ea=class extends Ei{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(Wr,qr,e,t);s.layers=this.layers,this.add(s);let r=new Wn(Wr,qr,e,t);r.layers=this.layers,this.add(r);let a=new Wn(Wr,qr,e,t);a.layers=this.layers,this.add(a);let o=new Wn(Wr,qr,e,t);o.layers=this.layers,this.add(o);let l=new Wn(Wr,qr,e,t);l.layers=this.layers,this.add(l);let c=new Wn(Wr,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,g=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(g,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cc=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Zh="\\[\\]\\.:\\/",Pv=new RegExp("["+Zh+"]","g"),Kh="[^"+Zh+"]",Iv="[^"+Zh.replace("\\.","")+"]",Dv=/((?:WC+[\/:])*)/.source.replace("WC",Kh),Nv=/(WCOD+)?/.source.replace("WCOD",Iv),Fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),Uv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),Ov=new RegExp("^"+Dv+Nv+Fv+Uv+"$"),kv=["material","materials","bones","map"],Ml=["__proto__","constructor","prototype"],yh=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pv,"")}static parseTrackName(e){let t=Ov.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ml.includes(n)||Ml.includes(t.objectIndex)||Ml.includes(s)||Ml.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=yh;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zw=new Float32Array(1);var _h=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ss=Bv();function Bv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function zv(i){Math.abs(i)>65504&&rt("DataUtils.toHalfFloat(): Value out of range."),i=_t(i,-65504,65504),ss.floatView[0]=i;let e=ss.uint32View[0],t=e>>23&511;return ss.baseTable[t]+((e&8388607)>>ss.shiftTable[t])}function Hv(i){let e=i>>10;return ss.uint32View[0]=ss.mantissaTable[ss.offsetTable[e]+(i&1023)]+ss.exponentTable[e],ss.floatView[0]}var Us=class{static toHalfFloat(e){return zv(e)}static fromHalfFloat(e){return Hv(e)}};function Jh(i,e,t,n){let s=Vv(n);switch(t){case kh:return i*e;case fi:return i*e/s.components*s.byteLength;case pc:return i*e/s.components*s.byteLength;case Zn:return i*e*2/s.components*s.byteLength;case mc:return i*e*2/s.components*s.byteLength;case Bh:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case gr:return i*e*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:case yc:return Math.max(i,16)*Math.max(e,8)/4;case gc:case xc:return Math.max(i,8)*Math.max(e,8)/2;case _c:case Mc:case wc:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bc:case xo:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zc:case Hc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gc:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yo:case qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vv(i){switch(i){case Tn:case ho:return{byteLength:1,components:1};case ra:case fo:case en:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case Ai:case hc:case cn:return{byteLength:4,components:1};case Uh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function om(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wv(i){let e=new WeakMap;function t(l,c){let h=l.array,g=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,g),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let g=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,g);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let _=d[u],f=d[p];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++u,d[u]=f)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){let f=d[p];i.bufferSubData(h,f.start*g.BYTES_PER_ELEMENT,g,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xv=`#ifdef USE_ALPHAHASH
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
#endif`,Yv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$v=`#ifdef USE_AOMAP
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
#endif`,Qv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jv=`#ifdef USE_BATCHING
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
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sx=`#ifdef USE_IRIDESCENCE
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
#endif`,rx=`#ifdef USE_BUMPMAP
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,px=`#define PI 3.141592653589793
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
} // validated`,mx=`vec3 transformedNormal = objectNormal;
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
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_x="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Px=`#ifdef USE_GRADIENTMAP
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
}`,Ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ux=`#ifdef USE_ANISOTROPY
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
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hx=`PhysicalMaterial material;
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
#endif`,Vx=`uniform sampler2D dfgLUT;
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
}`,Gx=`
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
#endif`,Wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e1=`#if defined( USE_POINTS_UV )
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
#endif`,t1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s1=`#if defined( USE_MORPHCOLORS )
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
#endif`,r1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,o1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f1=`#ifdef USE_NORMALMAP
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
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C1=`float getShadowMask() {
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
}`,L1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P1=`#ifdef USE_SKINNING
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
#endif`,I1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k1=`#ifdef USE_TRANSMISSION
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
#endif`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform float backgroundBlurriness;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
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
}`,$1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,j1=`#define DISTANCE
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`uniform float scale;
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,ry=`uniform vec3 diffuse;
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
}`,ay=`#define LAMBERT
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
}`,oy=`#define LAMBERT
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
}`,ly=`#define MATCAP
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
}`,cy=`#define MATCAP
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
}`,uy=`#define NORMAL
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
}`,hy=`#define NORMAL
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
}`,dy=`#define PHONG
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
}`,fy=`#define PHONG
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
}`,py=`#define STANDARD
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
}`,my=`#define STANDARD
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
}`,gy=`#define TOON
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
}`,vy=`#define TOON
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
}`,xy=`uniform float size;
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
}`,yy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,My=`uniform vec3 color;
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
}`,by=`uniform float rotation;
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
}`,wy=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:qv,alphahash_pars_fragment:Xv,alphamap_fragment:Yv,alphamap_pars_fragment:Zv,alphatest_fragment:Kv,alphatest_pars_fragment:Jv,aomap_fragment:$v,aomap_pars_fragment:Qv,batching_pars_vertex:jv,batching_vertex:ex,begin_vertex:tx,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:sx,bumpmap_pars_fragment:rx,clipping_planes_fragment:ax,clipping_planes_pars_fragment:ox,clipping_planes_pars_vertex:lx,clipping_planes_vertex:cx,color_fragment:ux,color_pars_fragment:hx,color_pars_vertex:dx,color_vertex:fx,common:px,defaultnormal_vertex:mx,displacementmap_pars_vertex:gx,displacementmap_vertex:vx,emissivemap_fragment:xx,emissivemap_pars_fragment:yx,colorspace_fragment:_x,colorspace_pars_fragment:Mx,envmap_fragment:bx,envmap_common_pars_fragment:wx,envmap_pars_fragment:Sx,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:Ux,envmap_vertex:Tx,fog_vertex:Ax,fog_pars_vertex:Rx,fog_fragment:Cx,fog_pars_fragment:Lx,gradientmap_pars_fragment:Px,lightmap_pars_fragment:Ix,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Nx,lights_pars_begin:Fx,lights_toon_fragment:Ox,lights_toon_pars_fragment:kx,lights_phong_fragment:Bx,lights_phong_pars_fragment:zx,lights_physical_fragment:Hx,lights_physical_pars_fragment:Vx,lights_fragment_begin:Gx,lights_fragment_maps:Wx,lights_fragment_end:qx,lightprobes_pars_fragment:Xx,logdepthbuf_fragment:Yx,logdepthbuf_pars_fragment:Zx,logdepthbuf_pars_vertex:Kx,logdepthbuf_vertex:Jx,map_fragment:$x,map_pars_fragment:Qx,map_particle_fragment:jx,map_particle_pars_fragment:e1,metalnessmap_fragment:t1,metalnessmap_pars_fragment:n1,morphinstance_vertex:i1,morphcolor_vertex:s1,morphnormal_vertex:r1,morphtarget_pars_vertex:a1,morphtarget_vertex:o1,normal_fragment_begin:l1,normal_fragment_maps:c1,normal_pars_fragment:u1,normal_pars_vertex:h1,normal_vertex:d1,normalmap_pars_fragment:f1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:v1,opaque_fragment:x1,packing:y1,premultiplied_alpha_fragment:_1,project_vertex:M1,dithering_fragment:b1,dithering_pars_fragment:w1,roughnessmap_fragment:S1,roughnessmap_pars_fragment:E1,shadowmap_pars_fragment:T1,shadowmap_pars_vertex:A1,shadowmap_vertex:R1,shadowmask_pars_fragment:C1,skinbase_vertex:L1,skinning_pars_vertex:P1,skinning_vertex:I1,skinnormal_vertex:D1,specularmap_fragment:N1,specularmap_pars_fragment:F1,tonemapping_fragment:U1,tonemapping_pars_fragment:O1,transmission_fragment:k1,transmission_pars_fragment:B1,uv_pars_fragment:z1,uv_pars_vertex:H1,uv_vertex:V1,worldpos_vertex:G1,background_vert:W1,background_frag:q1,backgroundCube_vert:X1,backgroundCube_frag:Y1,cube_vert:Z1,cube_frag:K1,depth_vert:J1,depth_frag:$1,distance_vert:Q1,distance_frag:j1,equirect_vert:ey,equirect_frag:ty,linedashed_vert:ny,linedashed_frag:iy,meshbasic_vert:sy,meshbasic_frag:ry,meshlambert_vert:ay,meshlambert_frag:oy,meshmatcap_vert:ly,meshmatcap_frag:cy,meshnormal_vert:uy,meshnormal_frag:hy,meshphong_vert:dy,meshphong_frag:fy,meshphysical_vert:py,meshphysical_frag:my,meshtoon_vert:gy,meshtoon_frag:vy,points_vert:xy,points_frag:yy,shadow_vert:_y,shadow_frag:My,sprite_vert:by,sprite_frag:wy},wo=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ka(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:dr});r.uniforms.tEquirect.value=t;let a=new gt(s,r),o=t.minFilter;return t.minFilter===En&&(t.minFilter=Lt),new ea(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Kc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ea(1,10,null),this._boxMesh=new gt(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===us||e.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jc(i,e,t){return new wo(i,{minFilter:En,generateMipmaps:e,type:en,colorSpace:ar,depthBuffer:t})}function la(i,e,t){return new ht({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Xn,blending:dr,depthTest:!1,depthWrite:!1})}function zp(i){return la(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hp(i){return la(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sy=256,Vp=256,Ey=512,jh=class{constructor(e){this._cubeMapGenerator=new Kc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xc(6/r),16),Sy),o=Math.min(2*a,Vp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jc(a,!1,!1),n.texture.minFilter=Lt);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ty());let d=this._blurMaterial.uniforms;return d.envMap.value=g.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(g.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===us||e.mapping===ks?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xc(s),Vp),Ey);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ty(){return la("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Gi={basic:{uniforms:Bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Bn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Bn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Pt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Bn([We.points,We.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Bn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Bn([We.common,We.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Bn([We.sprite,We.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Bn([We.common,We.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Bn([We.lights,We.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Gi.physical={uniforms:Bn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Yc={r:0,b:0,g:0},Ay=new je,lm=new ut;lm.set(-1,0,0,0,1,0,0,0,1);function Ry(i,e,t,n,s,r){let a=new Pt(0),o=s===!0?0:1,l,c,h=null,g=0,d=null,u=new WeakMap,p=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=S.mapping;(v===us||v===ks||v===co||v===uo)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(T):S=e.get(S)}return S}function f(T){let S=T.background,v=u.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(T,v));let y=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==y){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new jh(i)),v.renderTarget=p.fromTexture(S,y,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function m(T){let S=!1,v=_(T);v===null?b(a,o):v&&v.isColor&&(b(v,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,S){let v=_(S);v&&v.isCubeTexture?(c===void 0&&(c=new gt(new os(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:vr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lm),c.material.toneMapped=wt.getTransfer(v.colorSpace)!==Bt,(h!==v||g!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,g=v.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new gt(new cs(2,2),new ht({name:"BackgroundMaterial",uniforms:vr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=wt.getTransfer(v.colorSpace)!==Bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||g!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,g=v.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,S){T.getRGB(Yc,Yh(i)),t.buffers.color.setClear(Yc.r,Yc.g,Yc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:m,addToRenderList:x,dispose:M}}function Cy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,R,E,I,F){let H=!1,O=g(P,I,E,R);r!==O&&(r=O,c(r.object)),H=u(P,I,E,F),H&&p(P,I,E,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(P,R,E,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function g(P,R,E,I){let F=I.wireframe===!0,H=n[R.id];H===void 0&&(H={},n[R.id]=H);let O=P.isInstancedMesh===!0?P.id:0,z=H[O];z===void 0&&(z={},H[O]=z);let N=z[E.id];N===void 0&&(N={},z[E.id]=N);let K=N[F];return K===void 0&&(K=d(l()),N[F]=K),K}function d(P){let R=[],E=[],I=[];for(let F=0;F<t;F++)R[F]=0,E[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:E,attributeDivisors:I,object:P,attributes:{},index:null}}function u(P,R,E,I){let F=r.attributes,H=R.attributes,O=0,z=E.getAttributes();for(let N in z)if(z[N].location>=0){let D=F[N],j=H[N];if(j===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),D===void 0||D.attribute!==j||j&&D.data!==j.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function p(P,R,E,I){let F={},H=R.attributes,O=0,z=E.getAttributes();for(let N in z)if(z[N].location>=0){let D=H[N];D===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(D=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(D=P.instanceColor));let j={};j.attribute=D,D&&D.data&&(j.data=D.data),F[N]=j,O++}r.attributes=F,r.attributesNum=O,r.index=I}function _(){let P=r.newAttributes;for(let R=0,E=P.length;R<E;R++)P[R]=0}function f(P){m(P,0)}function m(P,R){let E=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;E[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),F[P]!==R&&(i.vertexAttribDivisor(P,R),F[P]=R)}function x(){let P=r.newAttributes,R=r.enabledAttributes;for(let E=0,I=R.length;E<I;E++)R[E]!==P[E]&&(i.disableVertexAttribArray(E),R[E]=0)}function b(P,R,E,I,F,H,O){O===!0?i.vertexAttribIPointer(P,R,E,F,H):i.vertexAttribPointer(P,R,E,I,F,H)}function M(P,R,E,I){_();let F=I.attributes,H=E.getAttributes(),O=R.defaultAttributeValues;for(let z in H){let N=H[z];if(N.location>=0){let K=F[z];if(K===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let D=K.normalized,j=K.itemSize,Y=e.get(K);if(Y===void 0)continue;let W=Y.buffer,re=Y.type,k=Y.bytesPerElement,Q=re===i.INT||re===i.UNSIGNED_INT||K.gpuType===hc;if(K.isInterleavedBufferAttribute){let te=K.data,ce=te.isInterleavedBuffer===!0?te.stride:te.itemSize,ye=K.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let fe=0;fe<N.locationSize;fe++)m(N.location+fe,te.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let fe=0;fe<N.locationSize;fe++)f(N.location+fe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let fe=0;fe<N.locationSize;fe++)b(N.location+fe,j/N.locationSize,re,D,ce*k,(ye+j/N.locationSize*fe)*k,Q)}else{if(K.isInstancedBufferAttribute){for(let te=0;te<N.locationSize;te++)m(N.location+te,K.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let te=0;te<N.locationSize;te++)f(N.location+te);i.bindBuffer(i.ARRAY_BUFFER,W);for(let te=0;te<N.locationSize;te++)b(N.location+te,j/N.locationSize,re,D,j*k,j/N.locationSize*te*k,Q)}}else if(O!==void 0){let D=O[z];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(N.location,D);break;case 3:i.vertexAttrib3fv(N.location,D);break;case 4:i.vertexAttrib4fv(N.location,D);break;default:i.vertexAttrib1fv(N.location,D)}}}}x()}function T(){C();for(let P in n){let R=n[P];for(let E in R){let I=R[E];for(let F in I){let H=I[F];for(let O in H)h(H[O].object),delete H[O];delete I[F]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let R=n[P.id];for(let E in R){let I=R[E];for(let F in I){let H=I[F];for(let O in H)h(H[O].object),delete H[O];delete I[F]}}delete n[P.id]}function v(P){for(let R in n){let E=n[R];for(let I in E){let F=E[I];if(F[P.id]===void 0)continue;let H=F[P.id];for(let O in H)h(H[O].object),delete H[O];delete F[P.id]}}}function y(P){for(let R in n){let E=n[R],I=P.isInstancedMesh===!0?P.id:0,F=E[I];if(F!==void 0){for(let H in F){let O=F[H];for(let z in O)h(O[z].object),delete O[z];delete F[H]}delete E[I],Object.keys(E).length===0&&delete n[R]}}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:f,disableUnusedAttributes:x}}function Ly(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Py(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ln&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let y=v===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Tn&&v!==cn&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:S}}function Iy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Si,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,d){let u=g.length!==0||d||n!==0||s;return s=d,n=g.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,d){t=h(g,d,0)},this.setState=function(g,d,u){let p=g.clippingPlanes,_=g.clipIntersection,f=g.clipShadows,m=i.get(g);if(!s||p===null||p.length===0||r&&!f)r?h(null):c();else{let x=r?0:n,b=x*4,M=m.clippingState||null;l.value=M,M=h(p,d,b,u);for(let T=0;T!==b;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(g,d,u,p){let _=g!==null?g.length:0,f=null;if(_!==0){if(f=l.value,p!==!0||f===null){let m=u+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let b=0,M=u;b!==_;++b,M+=4)a.copy(g[b]).applyMatrix4(x,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var Gp=256,Dy=3,Ny=20,cm=256,um=16,Fy=3,Uy=new X,Oy=new Pt,$c=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Uy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Oy));let f=new ea(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=g,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gp,Xc(e))}_fromTexture(e,t){e.mapping===us||e.mapping===ks?this._setSize(e.image.length===0?Gp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jc(e,!1,!1),n=Math.log2(e)-Dy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ky(),this._integrationMaterial=By());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/um);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Fy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ky(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cm}u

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
	`)}function By(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:um}},`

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
	`)}function zy(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ny}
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
	`)}function Hy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===co||u===uo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new wo(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===co||u===uo,_=u===us||u===ks;if(p||_){let f=t.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new $c(i)),f=p?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let x=d.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new $c(i)),f=p?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,u){return u===co?d.mapping=us:u===uo&&(d.mapping=ks),d}function l(d){let u=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Vy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ui("WebGLRenderer: "+n+" extension not supported."),s}}}function Gy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let f in _)e.update(_[f],i.ARRAY_BUFFER)}function g(p){let _=p.index,f=p.attributes.position,m=0;if(f===void 0)return;let x=_!==null?_.count:f.count-1,b=f.count>=65535?Xa:qa,M=new b(Math.ceil(x/3)*6,1),T=M.array;if(_!==null){let v=_.array;m=_.version;for(let y=0,C=0;y<x;y+=3){let w=v[y+0],P=v[y+1],R=v[y+2];T[C++]=w,T[C++]=P,T[C++]=P,T[C++]=R,T[C++]=R,T[C++]=w}}else{m=f.version;for(let v=0,y=0;v<x;v+=3){let C=v+0,w=v+1,P=v+2;T[y++]=C,T[y++]=w,T[y++]=w,T[y++]=P,T[y++]=P,T[y++]=C}}M.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function d(p){let _=r.get(p);if(_){let f=p.index;f!==null&&_.version<f.version&&g(p)}else g(p);return r.get(p)}function u(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function Wy(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,d){i.drawElements(n,d,r,g*a),t.update(d,n,1)}function c(g,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,g*a,u),t.update(d,n,u))}function h(g,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,g,0,u);let _=0;for(let f=0;f<u;f++)_+=d[f];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xy(i,e,t){let n=new WeakMap,s=new et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==g){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*T*4*g),v=new or(S,M,T,g);v.type=cn,v.needsUpdate=!0;let y=b*4;for(let w=0;w<g;w++){let P=f[w],R=m[w],E=x[w],I=M*T*4*w;for(let F=0;F<P.count;F++){let H=F*y;u===!0&&(s.fromBufferAttribute(P,F),S[I+H+0]=s.x,S[I+H+1]=s.y,S[I+H+2]=s.z,S[I+H+3]=0),p===!0&&(s.fromBufferAttribute(R,F),S[I+H+4]=s.x,S[I+H+5]=s.y,S[I+H+6]=s.z,S[I+H+7]=0),_===!0&&(s.fromBufferAttribute(E,F),S[I+H+8]=s.x,S[I+H+9]=s.y,S[I+H+10]=s.z,S[I+H+11]=E.itemSize===4?s.w:1)}}d={count:g,texture:v,size:new Le(M,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Yy(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,g=c.geometry,d=e.get(c,g);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Zy={[Ah]:"LINEAR_TONE_MAPPING",[Rh]:"REINHARD_TONE_MAPPING",[Ch]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[Dh]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function Ky(i,e,t,n,s,r){let a=new zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Et;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let g=new Jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new gt(h,g),u=new jr(-1,1,1,-1,0,1),p=null,_=null,f=!1,m,x=null,b=[],M=!1,T=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let y=0;y<b.length;y++){let C=b[y];C.setSize&&C.setSize(S,v)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;let v=a.width,y=a.height;b.length>0&&o===null&&(o=new zt(v,y,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new zt(v,y,{type:en,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(w=>w.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ii(v,y),r===!0&&(c.format=Hi,c.type=mr)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let w=0;w<b.length;w++){let P=b[w];P.setSize&&P.setSize(v,y),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,v){if(f||S.toneMapping===di&&b.length===0)return!1;if(x=v,v!==null){let y=v.width,C=v.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=di,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,f=!0;let v=performance.now(),y=(v-T)/1e3;T=v;let C=a,w=o;for(let P=0;P<b.length;P++){let R=b[P];R.enabled!==!1&&(R.render(S,w,C,y),R.needsSwap!==!1&&(C=w,w=w===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,g.defines={},wt.getTransfer(p)===Bt&&(g.defines.SRGB_TRANSFER="");let P=Zy[_];P&&(g.defines[P]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(x),S.render(d,u),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),g.dispose()}}var hm=new vn,dm=new ii(1,1),fm=new $a(1),pm=new or,mm=new Ul,gm=new Ka,Wp=[],qp=[],Xp=new Float32Array(16),Yp=new Float32Array(9),Zp=new Float32Array(4);function ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wp[s];if(r===void 0&&(r=new Float32Array(s),Wp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jc(i,e){let t=qp[e];t===void 0&&(t=new Int32Array(e),qp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),yn(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),yn(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),yn(t,e)}}function e_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;Zp.set(n),i.uniformMatrix2fv(this.addr,!1,Zp),yn(t,n)}}function t_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;Yp.set(n),i.uniformMatrix3fv(this.addr,!1,Yp),yn(t,n)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,n))return;Xp.set(n),i.uniformMatrix4fv(this.addr,!1,Xp),yn(t,n)}}function i_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function s_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),yn(t,e)}}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),yn(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),yn(t,e)}}function o_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),yn(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),yn(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),yn(t,e)}}function eu(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function h_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=eu(dm):r=hm,t.setTexture2D(e||r,s)}function d_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mm,s)}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=eu(fm):r=gm,t.setTextureCube(e||r,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pm,s)}function m_(i){switch(i){case 5126:return Jy;case 35664:return $y;case 35665:return Qy;case 35666:return jy;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(i,e){i.uniform1fv(this.addr,e)}function v_(i,e){let t=ca(e,this.size,2);i.uniform2fv(this.addr,t)}function x_(i,e){let t=ca(e,this.size,3);i.uniform3fv(this.addr,t)}function y_(i,e){let t=ca(e,this.size,4);i.uniform4fv(this.addr,t)}function __(i,e){let t=ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M_(i,e){let t=ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function b_(i,e){let t=ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w_(i,e){i.uniform1iv(this.addr,e)}function S_(i,e){i.uniform2iv(this.addr,e)}function E_(i,e){i.uniform3iv(this.addr,e)}function T_(i,e){i.uniform4iv(this.addr,e)}function A_(i,e){i.uniform1uiv(this.addr,e)}function R_(i,e){i.uniform2uiv(this.addr,e)}function C_(i,e){i.uniform3uiv(this.addr,e)}function L_(i,e){i.uniform4uiv(this.addr,e)}function P_(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=eu(dm):a=hm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function I_(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mm,r[a])}function D_(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=eu(fm):a=gm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function N_(i,e,t){let n=this.cache,s=e.length,r=jc(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pm,r[a])}function F_(i){switch(i){case 5126:return g_;case 35664:return v_;case 35665:return x_;case 35666:return y_;case 35674:return __;case 35675:return M_;case 35676:return b_;case 5124:case 35670:return w_;case 35667:case 35671:return S_;case 35668:case 35672:return E_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}var ed=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m_(t.type)}},td=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}},nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},$h=/(\w+)(\])?(\[|\.)?/g;function Kp(i,e){i.seq.push(e),i.map[e.id]=e}function U_(i,e,t){let n=i.name,s=n.length;for($h.lastIndex=0;;){let r=$h.exec(n),a=$h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kp(t,c===void 0?new ed(o,i,e):new td(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new nd(o),Kp(t,g)),t=g}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);U_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Jp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var O_=37297,k_=0;function B_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $p=new ut;function z_(i){wt._getMatrix($p,wt.workingColorSpace,i);let e=`mat3( ${$p.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case za:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+B_(i.getShaderSource(e),o)}else return r}function H_(i,e){let t=z_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V_={[Ah]:"Linear",[Rh]:"Reinhard",[Ch]:"Cineon",[Lh]:"ACESFilmic",[Ih]:"AgX",[Dh]:"Neutral",[Ph]:"Custom"};function G_(i,e){let t=V_[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new X;function W_(){wt.getLuminanceCoefficients(Zc);let i=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function X_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function bo(i){return i!==""}function jp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function em(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(i){return i.replace(Z_,K_)}function K_(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return id(t)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tm(i){return i.replace(J_,$_)}function $_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Q_={[lo]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function j_(i){return Q_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eM={[ks]:"ENVMAP_MODE_REFRACTION"};function tM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":eM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nM={[Th]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[vp]:"ENVMAP_BLENDING_ADD"};function iM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nM[i.combine]||"ENVMAP_BLENDING_NONE"}function sM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=j_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tM(t),g=iM(t),d=q_(t),u=X_(r),p=s.createProgram(),_,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(bo).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(bo).join(`
`),f.length>0&&(f+=`
`)):(_=[nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),f=[nm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?vt.tonemapping_pars_fragment:"",t.toneMapping!==di?G_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,H_("linearToOutputTexel",t.outputColorSpace),W_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bo).join(`
`)),a=id(a),a=jp(a,t),a=em(a,t),o=id(o),o=jp(o,t),o=em(o,t),a=tm(a),o=tm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===pi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=m+_+a,b=m+f+o,M=Jp(s,s.VERTEX_SHADER,x),T=Jp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,M),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(M)||"",E=s.getShaderInfoLog(T)||"",I=P.trim(),F=R.trim(),H=E.trim(),O=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let N=Qp(s,M,"vertex"),K=Qp(s,T,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+N+`
`+K)}else I!==""?rt("WebGLProgram: Program Info Log:",I):(F===""||H==="")&&(z=!1);z&&(w.diagnostics={runnable:O,programLog:I,vertexShader:{log:F,prefix:_},fragmentShader:{log:H,prefix:f}})}s.deleteShader(M),s.deleteShader(T),v=new oa(s,p),y=Y_(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,O_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var rM=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rd(e),t.set(e,n)),n}},rd=class{constructor(e){this.id=rM++,this.code=e,this.usedTimes=0}};function aM(i){return i===Zn||i===xo||i===yo}function oM(i,e,t,n,s,r){let a=new Ga,o=new sd,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,C,w,P,R){let E=w.fog,I=P.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||F,H),z=d[v.type],N=n.precision;v.precision!==null&&(N=n.getMaxPrecision(v.precision),N!==v.precision&&rt("WebGLProgram.getParameters:",v.precision,"not supported, using",N,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,D=K!==void 0?K.length:0,j=0;I.morphAttributes.position!==void 0&&(j=1),I.morphAttributes.normal!==void 0&&(j=2),I.morphAttributes.color!==void 0&&(j=3);let Y,W,re,k;if(z){let Oe=Gi[z];Y=Oe.vertexShader,W=Oe.fragmentShader}else{Y=v.vertexShader,W=v.fragmentShader;let Oe=o.getVertexShaderStage(v),Ze=o.getFragmentShaderStage(v);o.update(v,Oe,Ze),re=Oe.id,k=Ze.id}let Q=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),ce=P.isInstancedMesh===!0,ye=P.isBatchedMesh===!0,fe=!!v.map,Z=!!v.matcap,ae=!!O,q=ae&&O.isPMREMTexture===!0,V=!!v.aoMap,J=!!v.lightMap,ee=!!v.bumpMap&&v.wireframe===!1,ne=!!v.normalMap,xe=!!v.displacementMap,we=!!v.emissiveMap,Ce=!!v.metalnessMap,ke=!!v.roughnessMap,Ye=v.anisotropy>0,G=v.clearcoat>0,Qe=v.diffuseRoughness>0,Se=v.dispersion>0,nt=v.retroreflectivity>0,Ee=v.iridescence>0,pt=v.sheen>0,Ve=v.transmission>0,Ge=Ye&&!!v.anisotropyMap,U=G&&!!v.clearcoatMap,A=G&&!!v.clearcoatNormalMap,ie=G&&!!v.clearcoatRoughnessMap,pe=Qe&&!!v.diffuseRoughnessMap,ge=Ee&&!!v.iridescenceMap,Te=Ee&&!!v.iridescenceThicknessMap,Ae=pt&&!!v.sheenColorMap,me=pt&&!!v.sheenRoughnessMap,ve=!!v.specularMap,Ne=!!v.specularColorMap,Xe=!!v.specularIntensityMap,B=Ve&&!!v.transmissionMap,se=Ve&&!!v.thicknessMap,de=!!v.gradientMap,be=!!v.alphaMap,Pe=v.alphaTest>0,Me=!!v.alphaHash,De=!!v.extensions,_e=di;v.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(_e=i.toneMapping);let it=q?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ie={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:Y,fragmentShader:W,defines:v.defines,customVertexShaderID:re,customFragmentShaderID:k,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:N,batching:ye,batchingColor:ye&&P._colorsTexture!==null,instancing:ce,instancingColor:ce&&P.instanceColor!==null,instancingMorph:ce&&P.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:fe,matcap:Z,envMap:ae,envMapMode:ae&&O.mapping,envMapPMREM:q,envMapMaxLod:q?it.length-1:null,envMapSize:q?it[0].width:null,aoMap:V,lightMap:J,bumpMap:ee,normalMap:ne,displacementMap:xe,emissiveMap:we,normalMapObjectSpace:ne&&v.normalMapType===_p,normalMapTangentSpace:ne&&v.normalMapType===zh,packedNormalMap:ne&&v.normalMapType===zh&&aM(v.normalMap.format),metalnessMap:Ce,roughnessMap:ke,anisotropy:Ye,anisotropyMap:Ge,clearcoat:G,clearcoatMap:U,clearcoatNormalMap:A,clearcoatRoughnessMap:ie,diffuseRoughness:Qe,diffuseRoughnessMap:pe,dispersion:Se,retroreflection:nt,iridescence:Ee,iridescenceMap:ge,iridescenceThicknessMap:Te,sheen:pt,sheenColorMap:Ae,sheenRoughnessMap:me,specularMap:ve,specularColorMap:Ne,specularIntensityMap:Xe,transmission:Ve,transmissionMap:B,thicknessMap:se,gradientMap:de,opaque:v.transparent===!1&&v.blending===na&&v.alphaToCoverage===!1,alphaMap:be,alphaTest:Pe,alphaHash:Me,combine:v.combine,mapUv:fe&&u(v.map.channel),aoMapUv:V&&u(v.aoMap.channel),lightMapUv:J&&u(v.lightMap.channel),bumpMapUv:ee&&u(v.bumpMap.channel),normalMapUv:ne&&u(v.normalMap.channel),displacementMapUv:xe&&u(v.displacementMap.channel),emissiveMapUv:we&&u(v.emissiveMap.channel),metalnessMapUv:Ce&&u(v.metalnessMap.channel),roughnessMapUv:ke&&u(v.roughnessMap.channel),anisotropyMapUv:Ge&&u(v.anisotropyMap.channel),clearcoatMapUv:U&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:me&&u(v.sheenRoughnessMap.channel),specularMapUv:ve&&u(v.specularMap.channel),specularColorMapUv:Ne&&u(v.specularColorMap.channel),specularIntensityMapUv:Xe&&u(v.specularIntensityMap.channel),transmissionMapUv:B&&u(v.transmissionMap.channel),thicknessMapUv:se&&u(v.thicknessMap.channel),alphaMapUv:be&&u(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ne||Ye),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(fe||be),fog:!!E,useFog:v.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&ne===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:te,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:j,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:fe&&v.map.isVideoTexture===!0&&wt.getTransfer(v.map.colorSpace)===Bt,decodeVideoTextureEmissive:we&&v.emissiveMap.isVideoTexture===!0&&wt.getTransfer(v.emissiveMap.colorSpace)===Bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===jt,flipSided:v.side===Xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:De&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&v.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function _(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)y.push(C),y.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(f(y,v),m(y,v)),y.push(v.customProgramCacheKey),y.join()}function f(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let y=d[v.type],C;if(y){let w=Gi[y];C=Op.clone(w.uniforms)}else C=v.uniforms;return C}function b(v,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new sM(i,y,v,s),c.push(C),h.set(y,C)),C}function M(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function lM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function im(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,p,_,f,m){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},i[e]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=p,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=f,x.group=m),e++,x}function l(d,u,p,_,f,m,x){x.reversedDepth===!0&&(f=-f);let b=o(d,u,p,_,f,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(d,u,p,_,f,m){let x=o(d,u,p,_,f,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,u){t.length>1&&t.sort(d||cM),n.length>1&&n.sort(u||im),s.length>1&&s.sort(u||im)}function g(){for(let d=e,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function uM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sm,i.set(n,[a])):s>=r.length?(a=new sm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function hM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Pt};break;case"SpotLight":t={position:new X,direction:new X,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":t={color:new Pt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function dM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fM=0;function pM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mM(i){let e=new hM,t=dM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new je,a=new je;function o(c){let h=0,g=0,d=0,u=0,p=0,_=0,f=0,m=0,x=0,b=0,M=0,T=0,S=0,v=0,y=0,C=0;c.sort(pM);for(let P=0,R=c.length;P<R;P++){let E=c[P],I=E.color,F=E.intensity,H=E.distance,O=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Zn?O=E.shadow.map.texture:O=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=I.r*F,g+=I.g*F,d+=I.b*F;else if(E.isSunLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let N=E.shadow,K=t.get(E);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=O;let D=N.getViewportCount();for(let j=0;j<D;j++)n.sunShadowMatrix[_+j]=N.getMatrix(j),n.sunShadowCascade[_+j]=N._cascadeData[j];_+=D,p++}n.sun[u]=z,u++}else if(E.isDirectionalLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let N=E.shadow,K=t.get(E);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize=N.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=E.shadow.matrix,T++}n.directional[f]=z,f++}else if(E.isSpotLight){let z=e.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(I).multiplyScalar(F),z.distance=H,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[x]=z;let N=E.shadow;if(E.map&&(n.spotLightMap[y]=E.map,y++,N.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[x]=N.matrix,E.castShadow){let K=t.get(E);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize=N.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=O,v++}x++}else if(E.isRectAreaLight){let z=e.get(E);z.color.copy(I).multiplyScalar(F),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[b]=z,b++}else if(E.isPointLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let N=E.shadow,K=t.get(E);K.shadowIntensity=N.intensity,K.shadowBias=N.bias,K.shadowNormalBias=N.normalBias,K.shadowRadius=N.radius,K.shadowMapSize=N.mapSize,K.shadowCameraNear=N.camera.near,K.shadowCameraFar=N.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=E.shadow.matrix,S++}n.point[m]=z,m++}else if(E.isHemisphereLight){let z=e.get(E);z.skyColor.copy(E.color).multiplyScalar(F),z.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[M]=z,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=d;let w=n.hash;(w.sunLength!==u||w.directionalLength!==f||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==T||w.numPointShadows!==S||w.numSpotShadows!==v||w.numSpotMaps!==y)&&(n.sun.length=u,n.directional.length=f,n.spot.length=x,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,w.sunLength=u,w.directionalLength=f,w.pointLength=m,w.spotLength=x,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=T,w.numPointShadows=S,w.numSpotShadows=v,w.numSpotMaps=y,n.version=fM++)}function l(c,h){let g=0,d=0,u=0,p=0,_=0,f=0,m=h.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let M=c[x];if(M.isSunLight){let T=n.sun[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function rm(i){let e=new mM(i),t=[],n=[],s=[];function r(g){h.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function l(){e.setup(t),s.sort((g,d)=>g.priority-d.priority||g.id-d.id)}function c(g){e.setupView(t,g)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rm(i),e.set(s,[o])):r>=a.length?(o=new rm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var vM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xM=`uniform sampler2D shadow_pass;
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
}`,yM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],_M=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],am=new je,Mo=new X,Qh=new X;function MM(i,e,t){let n=new lr,s=new Le,r=new Le,a=new et,o=new $l,l=new Ql,c={},h=t.maxTextureSize,g={[Os]:Xn,[Xn]:Os,[jt]:jt},d=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:vM,fragmentShader:xM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Et;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new gt(p,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lo;let m=this.type;this.render=function(S,v,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===jf&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lo);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(dr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let E=m!==this.type;E&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=S.length;I<F;I++){let H=S[I],O=H.shadow;if(O===void 0){rt("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let z=O.getFrameExtents();s.multiply(z),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,O.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=N,O.map===null||E===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ta){if(H.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new zt(s.x,s.y,{format:Zn,type:en,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new ii(s.x,s.y,cn),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=Oi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=St,O.map.depthTexture.magFilter=St}else H.isPointLight?(O.map=new wo(s.x),O.map.depthTexture=new $a(s.x,Ai)):(O.map=new zt(s.x,s.y),O.map.depthTexture=new ii(s.x,s.y,Ai)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=Oi,this.type===lo?(O.map.depthTexture.compareFunction=N?Vh:Hh,O.map.depthTexture.minFilter=Lt,O.map.depthTexture.magFilter=Lt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=St,O.map.depthTexture.magFilter=St);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let K=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,y);let D=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let j=0;j<K;j++){let Y=O.getCamera(j);if(H.isPointLight){let W=O.camera,re=O.matrix,k=H.distance||W.far;k!==W.far&&(W.far=k,W.updateProjectionMatrix()),Mo.setFromMatrixPosition(H.matrixWorld),W.position.copy(Mo),Qh.copy(W.position),Qh.add(yM[j]),W.up.copy(_M[j]),W.lookAt(Qh),W.updateMatrixWorld(),re.makeTranslation(-Mo.x,-Mo.y,-Mo.z),am.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),O._frustum.setFromProjectionMatrix(am,W.coordinateSystem,W.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,j),i.clear();else{j===0&&(i.setRenderTarget(O.map),i.clear());let W=O.getViewport(j);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),R.viewport(a)}n=O.getFrustum(j),M(v,y,Y,H,D,this.type)}O.isPointLightShadow!==!0&&this.type===ta&&x(O,y),O.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(C,w,P)};function x(S,v){let y=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null?S.mapPass=new zt(s.x,s.y,{format:Zn,type:en}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,y,d,_,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,y,u,_,null)}function b(S,v,y,C){let w=null,P=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)w=P;else if(w=y.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=w.uuid,E=v.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let F=I[E];F===void 0&&(F=w.clone(),I[E]=F,v.addEventListener("dispose",T)),w=F}if(w.visible=v.visible,w.wireframe=v.wireframe,C===ta?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:g[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=y}return w}function M(S,v,y,C,w,P){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===ta)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let I=e.update(S),F=S.material;if(Array.isArray(F)){let H=I.groups;for(let O=0,z=H.length;O<z;O++){let N=H[O],K=F[N.materialIndex];if(K&&K.visible){let D=b(S,K,C,P);S.onBeforeShadow(i,S,v,y,I,D,N),i.renderBufferDirect(y,null,I,D,S,N),S.onAfterShadow(i,S,v,y,I,D,N)}}}else if(F.visible){let H=b(S,F,C,P);S.onBeforeShadow(i,S,v,y,I,H,null),i.renderBufferDirect(y,null,I,H,S,null),S.onAfterShadow(i,S,v,y,I,H,null)}}let E=S.children;for(let I=0,F=E.length;I<F;I++)M(E[I],v,y,C,w,P)}function T(S){S.target.removeEventListener("dispose",T);for(let y in c){let C=c[y],w=S.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function bM(i,e){function t(){let B=!1,se=new et,de=null,be=new et(0,0,0,0);return{setMask:function(Pe){de!==Pe&&!B&&(i.colorMask(Pe,Pe,Pe,Pe),de=Pe)},setLocked:function(Pe){B=Pe},setClear:function(Pe,Me,De,_e,it){it===!0&&(Pe*=_e,Me*=_e,De*=_e),se.set(Pe,Me,De,_e),be.equals(se)===!1&&(i.clearColor(Pe,Me,De,_e),be.copy(se))},reset:function(){B=!1,de=null,be.set(-1,0,0,0)}}}function n(){let B=!1,se=!1,de=null,be=null,Pe=null;return{setReversed:function(Me){if(se!==Me){let De=e.get("EXT_clip_control");Me?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),se=Me;let _e=Pe;Pe=null,this.setClear(_e)}},getReversed:function(){return se},setTest:function(Me){Me?te(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(Me){de!==Me&&!B&&(i.depthMask(Me),de=Me)},setFunc:function(Me){if(se&&(Me=Pp[Me]),be!==Me){switch(Me){case Sl:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Me}},setLocked:function(Me){B=Me},setClear:function(Me){Pe!==Me&&(Pe=Me,se&&(Me=1-Me),i.clearDepth(Me))},reset:function(){B=!1,de=null,be=null,Pe=null,se=!1}}}function s(){let B=!1,se=null,de=null,be=null,Pe=null,Me=null,De=null,_e=null,it=null;return{setTest:function(Ie){B||(Ie?te(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Ie){se!==Ie&&!B&&(i.stencilMask(Ie),se=Ie)},setFunc:function(Ie,Oe,Ze){(de!==Ie||be!==Oe||Pe!==Ze)&&(i.stencilFunc(Ie,Oe,Ze),de=Ie,be=Oe,Pe=Ze)},setOp:function(Ie,Oe,Ze){(Me!==Ie||De!==Oe||_e!==Ze)&&(i.stencilOp(Ie,Oe,Ze),Me=Ie,De=Oe,_e=Ze)},setLocked:function(Ie){B=Ie},setClear:function(Ie){it!==Ie&&(i.clearStencil(Ie),it=Ie)},reset:function(){B=!1,se=null,de=null,be=null,Pe=null,Me=null,De=null,_e=null,it=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},g={},d={},u=new WeakMap,p=[],_=null,f=!1,m=null,x=null,b=null,M=null,T=null,S=null,v=null,y=new Pt(0,0,0),C=0,w=!1,P=null,R=null,E=null,I=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=z>=2);let K=null,D={},j=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),W=new et().fromArray(j),re=new et().fromArray(Y);function k(B,se,de,be){let Pe=new Uint8Array(4),Me=i.createTexture();i.bindTexture(B,Me),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<de;De++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(se+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Me}let Q={};Q[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(Cs),ne(!1),xe(Mh),te(i.CULL_FACE),J(dr);function te(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function ce(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function ye(B,se){return B===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===se&&d[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),d[i.DRAW_FRAMEBUFFER]=se,d[i.READ_FRAMEBUFFER]=se,!0):d[B]===se?!1:(i.bindFramebuffer(B,se),d[B]=se,!0)}function fe(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),d[B]||null}function Z(B,se){let de=p,be=!1;if(B){de=u.get(se),de===void 0&&(de=[],u.set(se,de));let Pe=B.textures;if(de.length!==Pe.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,De=Pe.length;Me<De;Me++)de[Me]=i.COLOR_ATTACHMENT0+Me;de.length=Pe.length,be=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,be=!0);be&&i.drawBuffers(de)}function ae(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let q={[fr]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[tp]:i.FUNC_REVERSE_SUBTRACT};q[np]=i.MIN,q[ip]=i.MAX;let V={[sp]:i.ZERO,[sa]:i.ONE,[rp]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[cp]:i.DST_COLOR,[op]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[pr]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[lp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[fp]:i.ONE_MINUS_CONSTANT_COLOR,[pp]:i.CONSTANT_ALPHA,[mp]:i.ONE_MINUS_CONSTANT_ALPHA};function J(B,se,de,be,Pe,Me,De,_e,it,Ie){if(B===dr){f===!0&&(ce(i.BLEND),f=!1);return}if(f===!1&&(te(i.BLEND),f=!0),B!==ia){if(B!==m||Ie!==w){if((x!==fr||T!==fr)&&(i.blendEquation(i.FUNC_ADD),x=fr,T=fr),Ie)switch(B){case na:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bh:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",B);break}else switch(B){case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",B);break}b=null,M=null,S=null,v=null,y.set(0,0,0),C=0,m=B,w=Ie}return}Pe=Pe||se,Me=Me||de,De=De||be,(se!==x||Pe!==T)&&(i.blendEquationSeparate(q[se],q[Pe]),x=se,T=Pe),(de!==b||be!==M||Me!==S||De!==v)&&(i.blendFuncSeparate(V[de],V[be],V[Me],V[De]),b=de,M=be,S=Me,v=De),(_e.equals(y)===!1||it!==C)&&(i.blendColor(_e.r,_e.g,_e.b,it),y.copy(_e),C=it),m=B,w=!1}function ee(B,se){B.side===jt?ce(i.CULL_FACE):te(i.CULL_FACE);let de=B.side===Xn;se&&(de=!de),ne(de),B.blending===na&&B.transparent===!1?J(dr):J(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let be=B.stencilWrite;o.setTest(be),be&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ce(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(B){P!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),P=B)}function xe(B){B!==$f?(te(i.CULL_FACE),B!==R&&(B===Mh?i.cullFace(i.BACK):B===Qf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),R=B}function we(B){B!==E&&(O&&i.lineWidth(B),E=B)}function Ce(B,se,de){B?(te(i.POLYGON_OFFSET_FILL),(I!==se||F!==de)&&(I=se,F=de,a.getReversed()&&(se=-se,de=-de),i.polygonOffset(se,de))):ce(i.POLYGON_OFFSET_FILL)}function ke(B){B?te(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Ye(B){B===void 0&&(B=i.TEXTURE0+H-1),K!==B&&(i.activeTexture(B),K=B)}function G(B,se,de){de===void 0&&(K===null?de=i.TEXTURE0+H-1:de=K);let be=D[de];be===void 0&&(be={type:void 0,texture:void 0},D[de]=be),(be.type!==B||be.texture!==se)&&(K!==de&&(i.activeTexture(de),K=de),i.bindTexture(B,se||Q[B]),be.type=B,be.texture=se)}function Qe(){let B=D[K];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Se(){try{i.compressedTexImage2D(...arguments)}catch(B){at("WebGLState:",B)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(B){at("WebGLState:",B)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(B){at("WebGLState:",B)}}function pt(){try{i.texSubImage3D(...arguments)}catch(B){at("WebGLState:",B)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(B){at("WebGLState:",B)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(B){at("WebGLState:",B)}}function U(){try{i.texStorage2D(...arguments)}catch(B){at("WebGLState:",B)}}function A(){try{i.texStorage3D(...arguments)}catch(B){at("WebGLState:",B)}}function ie(){try{i.texImage2D(...arguments)}catch(B){at("WebGLState:",B)}}function pe(){try{i.texImage3D(...arguments)}catch(B){at("WebGLState:",B)}}function ge(B){return g[B]!==void 0?g[B]:i.getParameter(B)}function Te(B,se){g[B]!==se&&(i.pixelStorei(B,se),g[B]=se)}function Ae(B){W.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),W.copy(B))}function me(B){re.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),re.copy(B))}function ve(B,se){let de=c.get(se);de===void 0&&(de=new WeakMap,c.set(se,de));let be=de.get(B);be===void 0&&(be=i.getUniformBlockIndex(se,B.name),i.uniformBlockBinding(se,be,be),de.set(B,be))}function Ne(B,se,de){let Pe=c.get(se).get(B);l[Pe]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,de),l[Pe]=de)}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},K=null,D={},d={},l={},u=new WeakMap,p=[],_=null,f=!1,m=null,x=null,b=null,M=null,T=null,S=null,v=null,y=new Pt(0,0,0),C=0,w=!1,P=null,R=null,E=null,I=null,F=null,W.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:ce,bindFramebuffer:ye,getBoundFramebuffer:fe,drawBuffers:Z,useProgram:ae,setBlending:J,setMaterial:ee,setFlipSided:ne,setCullFace:xe,setLineWidth:we,setPolygonOffset:Ce,setScissorTest:ke,activeTexture:Ye,bindTexture:G,unbindTexture:Qe,compressedTexImage2D:Se,compressedTexImage3D:nt,texImage2D:ie,texImage3D:pe,pixelStorei:Te,getParameter:ge,updateUBOMapping:ve,uniformBlockBinding:Ne,texStorage2D:U,texStorage3D:A,texSubImage2D:Ee,texSubImage3D:pt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Ge,scissor:Ae,viewport:me,reset:Xe}}function wM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,g=new Set,d,u=new WeakMap,p=new Set,_=new FinalizationRegistry(U=>p.delete(U)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,A){return f?new OffscreenCanvas(U,A):Va("canvas")}function x(U,A,ie){let pe=1,ge=Ge(U);if((ge.width>ie||ge.height>ie)&&(pe=ie/Math.max(ge.width,ge.height)),pe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Te=Math.floor(pe*ge.width),Ae=Math.floor(pe*ge.height);d===void 0&&(d=m(Te,Ae));let me=A?m(Te,Ae):d;return me.width=Te,me.height=Ae,me.getContext("2d").drawImage(U,0,0,Te,Ae),rt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Te+"x"+Ae+")."),me}else return"data"in U&&rt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function b(U){return U.type===cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function M(U){i.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(U,A,ie,pe,ge,Te=!1){if(U!==null){if(i[U]!==void 0)return i[U];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ae;pe&&(Ae=e.get("EXT_texture_norm16"),Ae||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=A;if(A===i.RED&&(ie===i.FLOAT&&(me=i.R32F),ie===i.HALF_FLOAT&&(me=i.R16F),ie===i.UNSIGNED_BYTE&&(me=i.R8),ie===i.UNSIGNED_SHORT&&Ae&&(me=Ae.R16_EXT),ie===i.SHORT&&Ae&&(me=Ae.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(me=i.R8UI),ie===i.UNSIGNED_SHORT&&(me=i.R16UI),ie===i.UNSIGNED_INT&&(me=i.R32UI),ie===i.BYTE&&(me=i.R8I),ie===i.SHORT&&(me=i.R16I),ie===i.INT&&(me=i.R32I)),A===i.RG&&(ie===i.FLOAT&&(me=i.RG32F),ie===i.HALF_FLOAT&&(me=i.RG16F),ie===i.UNSIGNED_BYTE&&(me=i.RG8),ie===i.UNSIGNED_SHORT&&Ae&&(me=Ae.RG16_EXT),ie===i.SHORT&&Ae&&(me=Ae.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(me=i.RG8UI),ie===i.UNSIGNED_SHORT&&(me=i.RG16UI),ie===i.UNSIGNED_INT&&(me=i.RG32UI),ie===i.BYTE&&(me=i.RG8I),ie===i.SHORT&&(me=i.RG16I),ie===i.INT&&(me=i.RG32I)),A===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(me=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(me=i.RGB16UI),ie===i.UNSIGNED_INT&&(me=i.RGB32UI),ie===i.BYTE&&(me=i.RGB8I),ie===i.SHORT&&(me=i.RGB16I),ie===i.INT&&(me=i.RGB32I)),A===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),ie===i.UNSIGNED_INT&&(me=i.RGBA32UI),ie===i.BYTE&&(me=i.RGBA8I),ie===i.SHORT&&(me=i.RGBA16I),ie===i.INT&&(me=i.RGBA32I)),A===i.RGB&&(ie===i.UNSIGNED_SHORT&&Ae&&(me=Ae.RGB16_EXT),ie===i.SHORT&&Ae&&(me=Ae.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),A===i.RGBA){let ve=Te?za:wt.getTransfer(ge);ie===i.FLOAT&&(me=i.RGBA32F),ie===i.HALF_FLOAT&&(me=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(me=ve===Bt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&Ae&&(me=Ae.RGBA16_EXT),ie===i.SHORT&&Ae&&(me=Ae.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function v(U,A){let ie;return U?A===null||A===Ai||A===mr?ie=i.DEPTH24_STENCIL8:A===cn?ie=i.DEPTH32F_STENCIL8:A===ra&&(ie=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ai||A===mr?ie=i.DEPTH_COMPONENT24:A===cn?ie=i.DEPTH_COMPONENT32F:A===ra&&(ie=i.DEPTH_COMPONENT16),ie}function y(U,A){return b(U)===!0||U.isFramebufferTexture&&U.minFilter!==St&&U.minFilter!==Lt?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function C(U){let A=new WeakRef(U);n.get(U).__ref=A,p.add(A),_.register(U,A,A)}function w(U){let A=n.get(U).__ref;A!==void 0&&(p.delete(A),_.unregister(A))}function P(U){E(U.target)}function R(U){I(U.target)}function E(U){U.removeEventListener("dispose",P),w(U),H(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&g.delete(U)}function I(U){U.removeEventListener("dispose",R),w(U),z(U)}function F(){for(let U of p){let A=U.deref();A!==void 0&&(A.isRenderTarget===!0?I(A):E(A))}p.clear(),g.clear()}function H(U){let A=n.get(U);if(A.__webglInit===void 0)return;let ie=U.source,pe=u.get(ie);if(pe){let ge=pe[A.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&O(U),Object.keys(pe).length===0&&u.delete(ie)}n.remove(U)}function O(U){let A=n.get(U);i.deleteTexture(A.__webglTexture);let ie=U.source,pe=u.get(ie);delete pe[A.__cacheKey],a.memory.textures--}function z(U){let A=n.get(U);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ie=U.depthTexture;if(ie&&ie.renderTarget===U&&E(ie),U.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(A.__webglFramebuffer[ge]))for(let Te=0;Te<A.__webglFramebuffer[ge].length;Te++)i.deleteFramebuffer(A.__webglFramebuffer[ge][Te]);else i.deleteFramebuffer(A.__webglFramebuffer[ge]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ge])}else{if(Array.isArray(A.__webglFramebuffer))for(let ge=0;ge<A.__webglFramebuffer.length;ge++)i.deleteFramebuffer(A.__webglFramebuffer[ge]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ge=0;ge<A.__webglColorRenderbuffer.length;ge++)A.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ge]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pe=U.textures;for(let ge=0,Te=pe.length;ge<Te;ge++){let Ae=n.get(pe[ge]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(pe[ge])}n.remove(U)}let N=0;function K(){N=0}function D(){return N}function j(U){N=U}function Y(){let U=N;return U>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,U}function W(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.mipmapsAutoUpdate),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function re(U,A){let ie=n.get(U);if(U.isVideoTexture&&pt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ie.__version!==U.version){let pe=U.image;if(pe===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(ie,U,A);return}}else U.isExternalTexture&&(ie.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+A)}function k(U,A){let ie=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ie.__version!==U.version){J(ie,U,A);return}else U.isExternalTexture&&(ie.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+A)}function Q(U,A){let ie=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ie.__version!==U.version){J(ie,U,A);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+A)}function te(U,A){let ie=n.get(U);if(U.version>0&&ie.__version!==U.version){ee(ie,U,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+A)}let ce={[qn]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Pl]:i.MIRRORED_REPEAT},ye={[St]:i.NEAREST,[uc]:i.NEAREST_MIPMAP_NEAREST,[Fh]:i.NEAREST_MIPMAP_LINEAR,[Lt]:i.LINEAR,[xp]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},fe={[bp]:i.NEVER,[Gh]:i.ALWAYS,[wp]:i.LESS,[Hh]:i.LEQUAL,[Sp]:i.EQUAL,[Vh]:i.GEQUAL,[Ep]:i.GREATER,[Tp]:i.NOTEQUAL};function Z(U,A){let ie=A.magFilter,pe=A.minFilter;if(A.type===cn&&A.format!==Oi&&A.format!==Hi&&e.has("OES_texture_float_linear")===!1&&((ie!==St||pe!==St&&pe!==uc)&&Ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=St,pe=pe!==St&&pe!==Lt&&A.mipmaps.length>0?uc:St),i.texParameteri(U,i.TEXTURE_WRAP_S,ce[A.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ce[A.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ce[A.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ye[ie]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ye[pe]),A.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,fe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===St||A.minFilter!==Fh&&A.minFilter!==En||A.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ae(U,A){let ie=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",P),C(A));let pe=A.source,ge=u.get(pe);ge===void 0&&(ge={},u.set(pe,ge));let Te=W(A);if(Te!==U.__cacheKey){ge[Te]===void 0&&(ge[Te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),ge[Te].usedTimes++;let Ae=ge[U.__cacheKey];Ae!==void 0&&(ge[U.__cacheKey].usedTimes--,Ae.usedTimes===0&&O(A)),U.__cacheKey=Te,U.__webglTexture=ge[Te].texture}return ie}function q(U,A,ie){return Math.floor(Math.floor(U/ie)/A)}function V(U,A,ie,pe){let Te=U.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ie,pe,A.data);else{Te.sort((Xe,B)=>Xe.start-B.start);let Ae=0;for(let Xe=1;Xe<Te.length;Xe++){let B=Te[Ae],se=Te[Xe],de=B.start+B.count,be=q(se.start,A.width,4),Pe=q(B.start,A.width,4);se.start<=de+1&&be===Pe&&q(se.start+se.count-1,A.width,4)===be?B.count=Math.max(B.count,se.start+se.count-B.start):(++Ae,Te[Ae]=se)}Te.length=Ae+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),ve=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Xe=0,B=Te.length;Xe<B;Xe++){let se=Te[Xe],de=Math.floor(se.start/4),be=Math.ceil(se.count/4),Pe=de%A.width,Me=Math.floor(de/A.width),De=be,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,Pe,Me,De,_e,ie,pe,A.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function J(U,A,ie){let pe=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pe=i.TEXTURE_3D);let ge=ae(U,A),Te=A.source;t.bindTexture(pe,U.__webglTexture,i.TEXTURE0+ie);let Ae=n.get(Te);if(Te.version!==Ae.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let _e=wt.getPrimaries(wt.workingColorSpace),it=A.colorSpace===hs?null:wt.getPrimaries(A.colorSpace),Ie=A.colorSpace===hs||_e===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ve=x(A.image,!1,s.maxTextureSize);ve=Ve(A,ve);let Ne=r.convert(A.format,A.colorSpace),Xe=r.convert(A.type),B=S(A.internalFormat,Ne,Xe,A.normalized,A.colorSpace,A.isVideoTexture);Z(pe,A);let se,de=A.mipmaps,be=A.isVideoTexture!==!0,Pe=Ae.__version===void 0||ge===!0,Me=Te.dataReady,De=y(A,ve);if(A.isDepthTexture)B=v(A.format===Hi,A.type),Pe&&(be?t.texStorage2D(i.TEXTURE_2D,1,B,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,B,ve.width,ve.height,0,Ne,Xe,null));else if(A.isDataTexture)if(de.length>0){be&&Pe&&t.texStorage2D(i.TEXTURE_2D,De,B,de[0].width,de[0].height);for(let _e=0,it=de.length;_e<it;_e++)se=de[_e],be?Me&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,se.width,se.height,Ne,Xe,se.data):t.texImage2D(i.TEXTURE_2D,_e,B,se.width,se.height,0,Ne,Xe,se.data);A.generateMipmaps=!1}else be?(Pe&&t.texStorage2D(i.TEXTURE_2D,De,B,ve.width,ve.height),Me&&V(A,ve,Ne,Xe)):t.texImage2D(i.TEXTURE_2D,0,B,ve.width,ve.height,0,Ne,Xe,ve.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){be&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,B,de[0].width,de[0].height,ve.depth);for(let _e=0,it=de.length;_e<it;_e++)if(se=de[_e],A.format!==Ln)if(Ne!==null)if(be){if(Me)if(A.layerUpdates.size>0){let Ie=Jh(se.width,se.height,A.format,A.type);for(let Oe of A.layerUpdates){let Ze=se.data.subarray(Oe*Ie/se.data.BYTES_PER_ELEMENT,(Oe+1)*Ie/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Oe,se.width,se.height,1,Ne,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,se.width,se.height,ve.depth,Ne,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,B,se.width,se.height,ve.depth,0,se.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,se.width,se.height,ve.depth,Ne,Xe,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,B,se.width,se.height,ve.depth,0,Ne,Xe,se.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{be&&Pe&&t.texStorage2D(i.TEXTURE_2D,De,B,de[0].width,de[0].height);for(let _e=0,it=de.length;_e<it;_e++)se=de[_e],A.format!==Ln?Ne!==null?be?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,se.width,se.height,Ne,se.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,B,se.width,se.height,0,se.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Me&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,se.width,se.height,Ne,Xe,se.data):t.texImage2D(i.TEXTURE_2D,_e,B,se.width,se.height,0,Ne,Xe,se.data)}else if(A.isDataArrayTexture)if(be){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,B,ve.width,ve.height,ve.depth),Me)if(A.layerUpdates.size>0){let _e=Jh(ve.width,ve.height,A.format,A.type);for(let it of A.layerUpdates){let Ie=ve.data.subarray(it*_e/ve.data.BYTES_PER_ELEMENT,(it+1)*_e/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ve.width,ve.height,1,Ne,Xe,Ie)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ne,Xe,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,ve.width,ve.height,ve.depth,0,Ne,Xe,ve.data);else if(A.isData3DTexture)be?(Pe&&t.texStorage3D(i.TEXTURE_3D,De,B,ve.width,ve.height,ve.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ne,Xe,ve.data)):t.texImage3D(i.TEXTURE_3D,0,B,ve.width,ve.height,ve.depth,0,Ne,Xe,ve.data);else if(A.isFramebufferTexture){if(Pe)if(be)t.texStorage2D(i.TEXTURE_2D,De,B,ve.width,ve.height);else{let _e=ve.width,it=ve.height;for(let Ie=0;Ie<De;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,B,_e,it,0,Ne,Xe,null),_e>>=1,it>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),ve.hasAttribute("drawable")||ve.setAttribute("drawable",""),ve.parentNode!==_e){_e.appendChild(ve),g.add(A),_e.onpaint=Ze=>{let Ct=Ze.changedElements;for(let Dn of g)Ct.includes(Dn.image)&&(Dn.needsUpdate=!0)},_e.requestPaint();return}let it;try{it=_e.getElementImageDefaultSize(ve)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;_e.requestPaint();return}let Ie=Math.ceil(it.width),Oe=Math.ceil(it.height);if(Ie===0||Oe===0)return;(Pe||U.__width!==Ie||U.__height!==Oe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ie,Oe,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Ie,U.__height=Oe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ve,{width:Ie,height:Oe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(be&&Pe){let _e=Ge(de[0]);t.texStorage2D(i.TEXTURE_2D,De,B,_e.width,_e.height)}for(let _e=0,it=de.length;_e<it;_e++)se=de[_e],be?Me&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ne,Xe,se):t.texImage2D(i.TEXTURE_2D,_e,B,Ne,Xe,se);A.generateMipmaps=!1}else if(be){if(Pe){let _e=Ge(ve);t.texStorage2D(i.TEXTURE_2D,De,B,_e.width,_e.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Xe,ve)}else t.texImage2D(i.TEXTURE_2D,0,B,Ne,Xe,ve);b(A)&&A.mipmapsAutoUpdate===!0&&M(pe),Ae.__version=Te.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function ee(U,A,ie){if(A.image.length!==6)return;let pe=ae(U,A),ge=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+ie);let Te=n.get(ge);if(ge.version!==Te.__version||pe===!0){t.activeTexture(i.TEXTURE0+ie);let Ae=wt.getPrimaries(wt.workingColorSpace),me=A.colorSpace===hs?null:wt.getPrimaries(A.colorSpace),ve=A.colorSpace===hs||Ae===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Ne=A.isCompressedTexture||A.image[0].isCompressedTexture,Xe=A.image[0]&&A.image[0].isDataTexture,B=[];for(let Oe=0;Oe<6;Oe++)!Ne&&!Xe?B[Oe]=x(A.image[Oe],!0,s.maxCubemapSize):B[Oe]=Xe?A.image[Oe].image:A.image[Oe],B[Oe]=Ve(A,B[Oe]);let se=B[0],de=r.convert(A.format,A.colorSpace),be=r.convert(A.type),Pe=S(A.internalFormat,de,be,A.normalized,A.colorSpace),Me=A.isVideoTexture!==!0,De=Te.__version===void 0||pe===!0,_e=ge.dataReady,it=y(A,se);Z(i.TEXTURE_CUBE_MAP,A);let Ie;if(A.isDepthTexture){if(Pe=v(A.format===Hi,A.type),De)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,se.width,se.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Pe,se.width,se.height,0,de,be,null)}else if(Ne){Me&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Pe,se.width,se.height);for(let Oe=0;Oe<6;Oe++){Ie=B[Oe].mipmaps;for(let Ze=0;Ze<Ie.length;Ze++){let Ct=Ie[Ze];A.format!==Ln?de!==null?Me?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ze,0,0,Ct.width,Ct.height,de,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ze,Pe,Ct.width,Ct.height,0,Ct.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ze,0,0,Ct.width,Ct.height,de,be,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ze,Pe,Ct.width,Ct.height,0,de,be,Ct.data)}}}else{if(Ie=A.mipmaps,Me&&De){Ie.length>0&&it++;let Oe=Ge(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Pe,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(Xe){Me?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,B[Oe].width,B[Oe].height,de,be,B[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Pe,B[Oe].width,B[Oe].height,0,de,be,B[Oe].data);for(let Ze=0;Ze<Ie.length;Ze++){let Dn=Ie[Ze].image[Oe].image;Me?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ze+1,0,0,Dn.width,Dn.height,de,be,Dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ze+1,Pe,Dn.width,Dn.height,0,de,be,Dn.data)}}else{Me?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,de,be,B[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Pe,de,be,B[Oe]);for(let Ze=0;Ze<Ie.length;Ze++){let Ct=Ie[Ze];Me?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ze+1,0,0,de,be,Ct.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ze+1,Pe,de,be,Ct.image[Oe])}}}b(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Te.__version=ge.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function ne(U,A,ie,pe,ge,Te){let Ae=r.convert(ie.format,ie.colorSpace),me=r.convert(ie.type),ve=S(ie.internalFormat,Ae,me,ie.normalized,ie.colorSpace),Ne=n.get(A),Xe=n.get(ie);if(Xe.__renderTarget=A,!Ne.__hasExternalTextures){let B=Math.max(1,A.width>>Te),se=Math.max(1,A.height>>Te);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Te,ve,B,se,A.depth,0,Ae,me,null):t.texImage2D(ge,Te,ve,B,se,0,Ae,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Ee(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ge,Xe.__webglTexture,0,nt(A)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ge,Xe.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(U,A,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,U),A.depthBuffer){let pe=A.depthTexture,ge=pe&&pe.isDepthTexture?pe.type:null,Te=v(A.stencilBuffer,ge),Ae=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(A),Te,A.width,A.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(A),Te,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,U)}else{let pe=A.textures;for(let ge=0;ge<pe.length;ge++){let Te=pe[ge],Ae=r.convert(Te.format,Te.colorSpace),me=r.convert(Te.type),ve=S(Te.internalFormat,Ae,me,Te.normalized,Te.colorSpace);Ee(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(A),ve,A.width,A.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(A),ve,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ve,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(U,A,ie){let pe=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(A.depthTexture);ge.__renderTarget=A;let Te=pe?A.depthTexture.image[0]:A.depthTexture.image;(!ge.__webglTexture||Te.width!==A.width||Te.height!==A.height)&&(Te.width=A.width,Te.height=A.height,A.depthTexture.needsUpdate=!0),pe?te(A.depthTexture,0):re(A.depthTexture,0);let Ae=ge.__webglTexture,me=nt(A),ve=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,Ne=A.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Oi)Ee(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ve,Ae,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ve,Ae,0);else if(A.depthTexture.format===Hi)Ee(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ve,Ae,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ve,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(U){let A=n.get(U),ie=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let pe=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pe){let ge=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pe.removeEventListener("dispose",ge)};pe.addEventListener("dispose",ge),A.__depthDisposeCallback=ge}A.__boundDepthTexture=pe}if(U.depthTexture&&!A.__autoAllocateDepthBuffer)if(ie)for(let pe=0;pe<6;pe++)we(A.__webglFramebuffer[pe],U,pe);else U.texture.mipmaps.length>0?we(A.__webglFramebuffer[0],U,0):we(A.__webglFramebuffer,U,0);else if(ie){A.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[pe]),A.__webglDepthbuffer[pe]===void 0)A.__webglDepthbuffer[pe]=i.createRenderbuffer(),xe(A.__webglDepthbuffer[pe],U,!1);else{let ge=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=A.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Te)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),xe(A.__webglDepthbuffer,U,!1);else{let ge=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(U,A,ie){let pe=n.get(U);A!==void 0&&ne(pe.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&Ce(U)}function Ye(U){let A=U.texture,ie=n.get(U),pe=n.get(A);U.addEventListener("dispose",R),C(U);let ge=U.textures,Te=U.isWebGLCubeRenderTarget===!0,Ae=ge.length>1;if(Ae||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=A.version,a.memory.textures++),Te){ie.__webglFramebuffer=[];for(let me=0;me<6;me++)if(A.mipmaps.length>0){ie.__webglFramebuffer[me]=[];for(let ve=0;ve<A.mipmaps.length;ve++)ie.__webglFramebuffer[me][ve]=i.createFramebuffer()}else ie.__webglFramebuffer[me]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ie.__webglFramebuffer=[];for(let me=0;me<A.mipmaps.length;me++)ie.__webglFramebuffer[me]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let me=0,ve=ge.length;me<ve;me++){let Ne=n.get(ge[me]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&Ee(U)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let me=0;me<ge.length;me++){let ve=ge[me];ie.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[me]);let Ne=r.convert(ve.format,ve.colorSpace),Xe=r.convert(ve.type),B=S(ve.internalFormat,Ne,Xe,ve.normalized,ve.colorSpace,U.isXRRenderTarget===!0),se=nt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,B,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ie.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(ie.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Z(i.TEXTURE_CUBE_MAP,A);for(let me=0;me<6;me++)if(A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)ne(ie.__webglFramebuffer[me][ve],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ve);else ne(ie.__webglFramebuffer[me],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);b(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let me=0,ve=ge.length;me<ve;me++){let Ne=ge[me],Xe=n.get(Ne),B=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(B=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,Xe.__webglTexture),Z(B,Ne),ne(ie.__webglFramebuffer,U,Ne,i.COLOR_ATTACHMENT0+me,B,0),b(Ne)&&M(B)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(me=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,pe.__webglTexture),Z(me,A),A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)ne(ie.__webglFramebuffer[ve],U,A,i.COLOR_ATTACHMENT0,me,ve);else ne(ie.__webglFramebuffer,U,A,i.COLOR_ATTACHMENT0,me,0);b(A)?M(me):A.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Ce(U)}function G(U){let A=U.textures;for(let ie=0,pe=A.length;ie<pe;ie++){let ge=A[ie];if(b(ge)&&ge.mipmapsAutoUpdate===!0){let Te=T(U),Ae=n.get(ge).__webglTexture;t.bindTexture(Te,Ae),M(Te),t.unbindTexture()}}}let Qe=[];function Se(U){if(U.samples>0){if(Ee(U)===!1){let A=U.textures,ie=U.width,pe=U.height,ge=i.COLOR_BUFFER_BIT,Te=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(U),me=A.length>1;if(me)for(let Ne=0;Ne<A.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ne=0;Ne<A.length;Ne++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ne]);let Xe=n.get(A[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,ie,pe,0,0,ie,pe,ge,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+Ne),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Qe.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ne=0;Ne<A.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ne]);let Xe=n.get(A[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let A=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function nt(U){return Math.min(s.maxSamples,U.samples)}function Ee(U){let A=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pt(U){let A=a.render.frame;h.get(U)!==A&&(h.set(U,A),U.update())}function Ve(U,A){let ie=U.colorSpace,pe=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ie!==ar&&ie!==hs&&(wt.getTransfer(ie)===Bt?(pe!==Ln||ge!==Tn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",ie)),A}function Ge(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=K,this.getTextureUnits=D,this.setTextureUnits=j,this.setTexture2D=re,this.setTexture2DArray=k,this.setTexture3D=Q,this.setTextureCube=te,this.rebindTextures=ke,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Ee,this.dispose=F}function SM(i,e){function t(n,s=hs){let r,a=wt.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ho)return i.BYTE;if(n===fo)return i.SHORT;if(n===ra)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===en)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===Ln)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===fi)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===Zn)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gr)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===vo)if(a===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===vc||n===xc||n===yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===Mc||n===bc||n===wc||n===Sc||n===xo||n===Ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===Mc)return a===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wc)return r.COMPRESSED_R11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc||n===Lc||n===Pc||n===Ic||n===Dc||n===Nc||n===Fc||n===Uc||n===Oc||n===kc||n===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===Hc||n===Vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return a===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===Wc||n===yo||n===qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var EM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TM=`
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

}`,ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ht({vertexShader:EM,fragmentShader:TM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},od=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,d=null,u=null,p=null,_=typeof XRWebGLBinding<"u",f=new ad,m={},x=t.getContextAttributes(),b=null,M=null,T=[],S=[],v=new Le,y=null,C=null,w=new Wn;w.viewport=new et;let P=new Wn;P.viewport=new et;let R=[w,P],E=new cc,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let re=T[W];return re===void 0&&(re=new Kr,T[W]=re),re.getTargetRaySpace()},this.getControllerGrip=function(W){let re=T[W];return re===void 0&&(re=new Kr,T[W]=re),re.getGripSpace()},this.getHand=function(W){let re=T[W];return re===void 0&&(re=new Kr,T[W]=re),re.getHandSpace()};function H(W){let re=S.indexOf(W.inputSource);if(re===-1)return;let k=T[re];k!==void 0&&(k.update(W.inputSource,W.frame,c||a),k.dispatchEvent({type:W.type,data:W.inputSource}))}function O(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let W=0;W<T.length;W++){let re=S[W];re!==null&&(S[W]=null,T[W].disconnect(re))}I=null,F=null,f.reset();for(let W in m)delete m[W];if(e.setRenderTarget(b),u=null,d=null,g=null,s=null,M=null,Y.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,Q=null,te=null;x.depth&&(te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=x.stencil?Hi:Oi,Q=x.stencil?mr:Ai);let ce={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};g=this.getBinding(),d=g.createProjectionLayer(ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new zt(d.textureWidth,d.textureHeight,{format:Ln,type:Tn,depthTexture:new ii(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let k={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new zt(u.framebufferWidth,u.framebufferHeight,{format:Ln,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function z(W){for(let re=0;re<W.removed.length;re++){let k=W.removed[re],Q=S.indexOf(k);Q>=0&&(S[Q]=null,T[Q].disconnect(k))}for(let re=0;re<W.added.length;re++){let k=W.added[re],Q=S.indexOf(k);if(Q===-1){for(let ce=0;ce<T.length;ce++)if(ce>=S.length){S.push(k),Q=ce;break}else if(S[ce]===null){S[ce]=k,Q=ce;break}if(Q===-1)break}let te=T[Q];te&&te.connect(k)}}function N(W,re){re===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(re.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let re=W.near,k=W.far;f.texture!==null&&(f.depthNear>0&&(re=f.depthNear),f.depthFar>0&&(k=f.depthFar)),E.near=P.near=w.near=re,E.far=P.far=w.far=k,(I!==E.near||F!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,F=E.far),E.layers.mask=W.layers.mask|6,w.layers.mask=E.layers.mask&-5,P.layers.mask=E.layers.mask&-3;let Q=W.parent,te=E.cameras;N(E,Q);for(let ce=0;ce<te.length;ce++)N(te[ce],Q);E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),K(W,E,Q)};function K(W,re,k){k===null?W.matrix.copy(re.matrixWorld):(W.matrix.copy(k.matrixWorld),W.matrix.invert(),W.matrix.multiply(re.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(re.projectionMatrix),W.projectionMatrixInverse.copy(re.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Dl*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(E)},this.getCameraTexture=function(W){return m[W]};let D=null;function j(W,re){if(h=re.getViewerPose(c||a),p=re,h!==null){let k=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let Q=!1;k.length!==E.cameras.length&&(E.cameras.length=0,Q=!0);for(let fe=0;fe<k.length;fe++){let Z=k[fe],ae=null;if(u!==null)ae=u.getViewport(Z);else{let V=g.getViewSubImage(d,Z);ae=V.viewport,fe===0&&(e.setRenderTargetTextures(M,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(M))}let q=R[fe];q===void 0&&(q=new Wn,q.layers.enable(fe),q.viewport=new et,R[fe]=q),q.matrix.fromArray(Z.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Z.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(ae.x,ae.y,ae.width,ae.height),fe===0&&(E.matrix.copy(q.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Q===!0&&E.cameras.push(q)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=n.getBinding();let fe=g.getDepthInformation(k[0]);fe&&fe.isValid&&fe.texture&&f.init(fe,s.renderState)}if(te&&te.includes("camera-access")&&_){e.state.unbindTexture(),g=n.getBinding();for(let fe=0;fe<k.length;fe++){let Z=k[fe].camera;if(Z){let ae=m[Z];ae||(ae=new cr,m[Z]=ae);let q=g.getCameraImage(Z);ae.sourceTexture=q}}}}for(let k=0;k<T.length;k++){let Q=S[k],te=T[k];Q!==null&&te!==void 0&&te.update(Q,re,c||a)}D&&D(W,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}let Y=new om;Y.setAnimationLoop(j),this.setAnimationLoop=function(W){D=W},this.dispose=function(){}}},AM=new je,vm=new ut;vm.set(-1,0,0,0,1,0,0,0,1);function RM(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Yh(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,x,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),g(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&u(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),p(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,x,b):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Xn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Xn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let x=e.get(m),b=x.envMap,M=x.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(AM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(vm),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,x,b){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=b*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function g(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function u(f,m,x){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let x=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function CM(i,e,t,n){let s={},r={};function a(x,b){let M=b.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,b){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",f));let T=b.program;n.updateUBOMapping(x,T);let S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let b=i.createBuffer(),M=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],M=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,v=M.length;S<v;S++){let y=M[S];if(Array.isArray(y))for(let C=0,w=y.length;C<w;C++)h(y[C],S,C,T);else h(y,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,M,T){if(d(x,b,M,T)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let y=0;for(let C=0;C<v.length;C++){let w=v[C],P=_(w,!0);g(w,x.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else g(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function g(x,b,M){typeof x=="number"||typeof x=="boolean"?b[M]=x:x.isMatrix3?(b[M]=x.elements[0],b[M+1]=x.elements[1],b[M+2]=x.elements[2],b[M+3]=0,b[M+4]=x.elements[3],b[M+5]=x.elements[4],b[M+6]=x.elements[5],b[M+7]=0,b[M+8]=x.elements[6],b[M+9]=x.elements[7],b[M+10]=x.elements[8],b[M+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-M),M):x.toArray(b,M)}function d(x,b,M,T){let S=x.value,v=b+"_"+M;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let y=T[v],C=!1;for(let w=0;w<S.length;w++)u(S[w],y,w)===!0&&(C=!0);return C}return u(S,T,v)}function u(x,b,M){if(b[M]===void 0)return typeof x=="number"||typeof x=="boolean"?b[M]=x:ArrayBuffer.isView(x)?b[M]=x.slice():b[M]=x.clone(),!0;{let T=b[M];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return b[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let b=x.uniforms,M=0,T=16;for(let v=0,y=b.length;v<y;v++){let C=Array.isArray(b[v])?b[v]:[b[v]];for(let w=0,P=C.length;w<P;w++){let R=C[w],E=Array.isArray(R.value)?R.value:[R.value],I=Array.isArray(b[v])||Array.isArray(R.value),F=M;for(let O=0,z=E.length;O<z;O++){let N=E[O],K=_(N,I),D=M%T,j=D%K.boundary,Y=D+j;M+=j,Y!==0&&T-Y<K.storage&&(M+=T-Y),O===0&&(F=M),M+=K.storage}let H=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new H((M-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let S=M%T;return S>0&&(M+=T-S),x.__size=M,x.__cache={},this}function _(x,b){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(x){let b=x.target;b.removeEventListener("dispose",f),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var LM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function PM(){return Vi===null&&(Vi=new Sn(LM,16,16,Zn,en),Vi.name="DFG_LUT",Vi.minFilter=Lt,Vi.magFilter=Lt,Vi.wrapS=Fi,Vi.wrapT=Fi,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Qc=class{constructor(e={}){let{canvas:t=Rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Tn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=u,f=new Set([gr,mc,pc]),m=new Set([Tn,Ai,ra,mr,dc,fc]),x=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,v=[],y=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,R=null,E=null,I=null,F=null;this._outputColorSpace=ni;let H=0,O=0,z=null,N=-1,K=null,D=new et,j=new et,Y=null,W=new Pt(0),re=0,k=t.width,Q=t.height,te=1,ce=null,ye=null,fe=new et(0,0,k,Q),Z=new et(0,0,k,Q),ae=!1,q=new lr,V=new kl,J=!1,ee=!1,ne=new je,xe=new X,we=new et,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ye(){return z===null?te:1}let G=n;function Qe(L,$){return t.getContext(L,$)}let Se,nt,Ee,pt,Ve,Ge,U,A,ie,pe,ge,Te,Ae,me,ve,Ne,Xe,B,se,de,be,Pe,Me;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),G===null){let $="webgl2";if(G=Qe($,L),G===null)throw Qe($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(L){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),at("WebGLRenderer: "+L.message),L}function De(){Se=new Vy(G),Se.init(),be=new SM(G,Se),nt=new Py(G,Se,e,be),Ee=new bM(G,Se),nt.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),E=G.createFramebuffer(),I=G.createFramebuffer(),F=G.createFramebuffer(),pt=new qy(G),Ve=new lM,Ge=new wM(G,Se,Ee,Ve,nt,be,pt),U=new Hy(w),A=new Wv(G),Pe=new Cy(G,A),ie=new Gy(G,A,pt,Pe),pe=new Yy(G,ie,A,Pe,pt),B=new Xy(G,nt,Ge),ve=new Iy(Ve),ge=new oM(w,U,Se,nt,Pe,ve),Te=new RM(w,Ve),Ae=new uM,me=new gM(Se),Xe=new Ry(w,U,Ee,pe,p,l),Ne=new MM(w,pe,nt),Me=new CM(G,pt,nt,Ee),se=new Ly(G,Se,pt),de=new Wy(G,Se,pt),pt.programs=ge.programs,w.capabilities=nt,w.extensions=Se,w.properties=Ve,w.renderLists=Ae,w.shadowMap=Ne,w.state=Ee,w.info=pt}_!==Tn&&(C=new Ky(_,t.width,t.height,o,s,r));let _e=new od(w,G);this.xr=_e,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let L=Se.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Se.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(L){L===void 0||L===te||(te=L,this.setSize(k,Q,!1))},this.getSize=function(L){return L.set(k,Q)},this.setSize=function(L,$,ue=!0){if(_e.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}k=L,Q=$,t.width=Math.floor(L*te),t.height=Math.floor($*te),ue===!0&&(t.style.width=L+"px",t.style.height=$+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,L,$)},this.getDrawingBufferSize=function(L){return L.set(k*te,Q*te).floor()},this.setDrawingBufferSize=function(L,$,ue){k=L,Q=$,te=ue,t.width=Math.floor(L*ue),t.height=Math.floor($*ue),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,L,$)},this.setEffects=function(L){if(_===Tn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let $=0;$<L.length;$++)if(L[$].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(D)},this.getViewport=function(L){return L.copy(fe)},this.setViewport=function(L,$,ue,oe){L.isVector4?fe.set(L.x,L.y,L.z,L.w):fe.set(L,$,ue,oe),Ee.viewport(D.copy(fe).multiplyScalar(Ye()).round())},this.getScissor=function(L){return L.copy(Z)},this.setScissor=function(L,$,ue,oe){L.isVector4?Z.set(L.x,L.y,L.z,L.w):Z.set(L,$,ue,oe),Ee.scissor(j.copy(Z).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(L){Ee.setScissorTest(ae=L)},this.setOpaqueSort=function(L){ce=L},this.setTransparentSort=function(L){ye=L},this.getClearColor=function(L){return L.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(L=!0,$=!0,ue=!0){let oe=0;if(L){let le=!1;if(z!==null){let ze=z.texture.format;le=f.has(ze)}if(le){let ze=z.texture.type,Ke=m.has(ze),He=Xe.getClearColor(),qe=Xe.getClearAlpha(),st=He.r,lt=He.g,Tt=He.b;Ke?(x[0]=st,x[1]=lt,x[2]=Tt,x[3]=qe,G.clearBufferuiv(G.COLOR,0,x)):(b[0]=st,b[1]=lt,b[2]=Tt,b[3]=qe,G.clearBufferiv(G.COLOR,0,b))}else oe|=G.COLOR_BUFFER_BIT}$&&(oe|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(oe|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&G.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),C!==null&&C.dispose(),Xe.dispose(),Ae.dispose(),me.dispose(),Ge.dispose(),Ve.dispose(),U.dispose(),pe.dispose(),ie.dispose(),Pe.dispose(),Me.dispose(),ge.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Cn),_e.removeEventListener("sessionend",Js),Pi.stop()};function it(L){L.preventDefault(),Wh("WebGLRenderer: Context Lost."),P=!0}function Ie(){Wh("WebGLRenderer: Context Restored."),P=!1;let L=pt.autoReset,$=Ne.enabled,ue=Ne.autoUpdate,oe=Ne.needsUpdate,le=Ne.type;De(),pt.autoReset=L,Ne.enabled=$,Ne.autoUpdate=ue,Ne.needsUpdate=oe,Ne.type=le}function Oe(L){at("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Ze(L){let $=L.target;$.removeEventListener("dispose",Ze),Ct($)}function Ct(L){Dn(L),Ve.remove(L)}function Dn(L){let $=Ve.get(L).programs;$!==void 0&&($.forEach(function(ue){ge.releaseProgram(ue)}),(L.isShaderMaterial||L.isNodeMaterial)&&ge.releaseShaderCache(L))}this.renderBufferDirect=function(L,$,ue,oe,le,ze){$===null&&($=Ce);let Ke=le.isMesh&&le.matrixWorld.determinantAffine()<0,He=Be(L,$,ue,oe,le);Ee.setMaterial(oe,Ke);let qe=ue.index,st=1;if(oe.wireframe===!0){if(qe=ie.getWireframeAttribute(ue),qe===void 0)return;st=2}let lt=ue.drawRange,Tt=ue.attributes.position,tt=lt.start*st,bt=(lt.start+lt.count)*st;ze!==null&&(tt=Math.max(tt,ze.start*st),bt=Math.min(bt,(ze.start+ze.count)*st)),qe!==null?(tt=Math.max(tt,0),bt=Math.min(bt,qe.count)):Tt!=null&&(tt=Math.max(tt,0),bt=Math.min(bt,Tt.count));let ln=bt-tt;if(ln<0||ln===1/0)return;Pe.setup(le,oe,He,ue,qe);let qt,Wt=se;if(qe!==null&&(qt=A.get(qe),Wt=de,Wt.setIndex(qt)),le.isMesh)oe.wireframe===!0?(Ee.setLineWidth(oe.wireframeLinewidth*Ye()),Wt.setMode(G.LINES)):Wt.setMode(G.TRIANGLES);else if(le.isLine){let Nn=oe.linewidth;Nn===void 0&&(Nn=1),Ee.setLineWidth(Nn*Ye()),le.isLineSegments?Wt.setMode(G.LINES):le.isLineLoop?Wt.setMode(G.LINE_LOOP):Wt.setMode(G.LINE_STRIP)}else le.isPoints?Wt.setMode(G.POINTS):le.isSprite&&Wt.setMode(G.TRIANGLES);if(le.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Wt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Nn=le._multiDrawStarts,Je=le._multiDrawCounts,Gn=le._multiDrawCount,Ut=qe?A.get(qe).bytesPerElement:1,Qs=Ve.get(oe).currentProgram.getUniforms();for(let Fn=0;Fn<Gn;Fn++)Qs.setValue(G,"_gl_DrawID",Fn),Wt.render(Nn[Fn]/Ut,Je[Fn])}else if(le.isInstancedMesh)Wt.renderInstances(tt,ln,le.count);else if(ue.isInstancedBufferGeometry){let Nn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Je=Math.min(ue.instanceCount,Nn);Wt.renderInstances(tt,ln,Je)}else Wt.render(tt,ln)};function bs(L,$,ue,oe){R!==null&&L.isNodeMaterial&&R.setObject(oe,L),J===!0&&ve.setState(L,ue,!1),L.transparent===!0&&L.side===jt&&L.forceSinglePass===!1?(L.side=Xn,L.needsUpdate=!0,ws(L,$,oe),L.side=Os,L.needsUpdate=!0,ws(L,$,oe),L.side=jt):ws(L,$,oe)}this.compile=function(L,$,ue=null){ue===null&&(ue=L),R!==null&&R.renderStart(L,$,ue),S=me.get(ue),S.init($),y.push(S),ue.traverseVisible(function(le){le.isLight&&le.layers.test($.layers)&&(S.pushLight(le),le.castShadow&&S.pushShadow(le))}),L!==ue&&L.traverseVisible(function(le){le.isLight&&le.layers.test($.layers)&&(S.pushLight(le),le.castShadow&&S.pushShadow(le))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),ee=this.localClippingEnabled,J=ve.init(this.clippingPlanes,ee),J===!0&&ve.setGlobalState(this.clippingPlanes,$),R!==null&&Ne.render(S.state.shadowsArray,ue,$);let oe=new Set;return L.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let ze=le.material;if(ze)if(Array.isArray(ze))for(let Ke=0;Ke<ze.length;Ke++){let He=ze[Ke];bs(He,ue,$,le),oe.add(He)}else bs(ze,ue,$,le),oe.add(ze)}),S=y.pop(),R!==null&&R.renderEnd(),oe},this.compileAsync=function(L,$,ue=null){let oe=this.compile(L,$,ue);return new Promise(le=>{function ze(){if(oe.forEach(function(Ke){let qe=Ve.get(Ke).currentProgram;(qe===void 0||qe.isReady())&&oe.delete(Ke)}),oe.size===0){le(L);return}setTimeout(ze,10)}Se.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Cr=null;function Vn(L){Cr&&Cr(L)}function Cn(){Pi.stop()}function Js(){Pi.start()}let Pi=new om;Pi.setAnimationLoop(Vn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(L){Cr=L,_e.setAnimationLoop(L),L===null?Pi.stop():Pi.start()},_e.addEventListener("sessionstart",Cn),_e.addEventListener("sessionend",Js),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(L,$);let ue=_e.enabled===!0&&_e.isPresenting===!0,oe=C!==null&&(z===null||ue)&&C.begin(w,z);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera($),$=_e.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,$,z),S=me.get(L,y.length),S.init($),S.state.textureUnits=Ge.getTextureUnits(),y.push(S),ne.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?V.setFromArrayCamera($):q.setFromProjectionMatrix(ne,hi,$.reversedDepth),ee=this.localClippingEnabled,J=ve.init(this.clippingPlanes,ee),T=Ae.get(L,v.length),T.init(),v.push(T),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Ke=w.xr.getDepthSensingMesh();Ke!==null&&Lr(Ke,$,-1/0,w.sortObjects)}Lr(L,$,0,w.sortObjects),T.finish(),R!==null&&R.updateLights(S.state.lightsArray),w.sortObjects===!0&&T.sort(ce,ye),ke=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,ke&&Xe.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),J===!0&&ve.beginShadows();let le=S.state.shadowsArray;if(Ne.render(le,L,$),J===!0&&ve.endShadows(),(oe&&C.hasRenderPass())===!1){let Ke=T.opaque,He=T.transmissive;if(S.setupLights(),$.isArrayCamera){let qe=$.cameras;if(He.length>0)for(let st=0,lt=qe.length;st<lt;st++){let Tt=qe[st];Ea(Ke,He,L,Tt)}ke&&Xe.render(L);for(let st=0,lt=qe.length;st<lt;st++){let Tt=qe[st];Sa(T,L,Tt,Tt.viewport)}}else He.length>0&&Ea(Ke,He,L,$),ke&&Xe.render(L),Sa(T,L,$)}z!==null&&O===0&&(Ge.updateMultisampleRenderTarget(z),Ge.updateRenderTargetMipmap(z)),oe&&C.end(w),L.isScene===!0&&L.onAfterRender(w,L,$),Pe.resetDefaultState(),N=-1,K=null,y.pop(),y.length>0?(S=y[y.length-1],Ge.setTextureUnits(S.state.textureUnits),J===!0&&ve.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,R!==null&&R.renderEnd()};function Lr(L,$,ue,oe){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)ue=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let Ke=$.isArrayCamera?V:q;if(!L.frustumCulled||L.intersectsFrustum(Ke)){oe&&we.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ne);let He=pe.update(L),qe=L.material;qe.visible&&T.push(L,He,qe,ue,we.z,null,$)}}else if(L.isMesh||L.isLine||L.isPoints){let Ke=$.isArrayCamera?V:q;if(!L.frustumCulled||L.intersectsFrustum(Ke)){let He=pe.update(L),qe=L.material;if(oe&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),we.copy(L.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),we.copy(He.boundingSphere.center)),we.applyMatrix4(L.matrixWorld).applyMatrix4(ne)),Array.isArray(qe)){let st=He.groups;for(let lt=0,Tt=st.length;lt<Tt;lt++){let tt=st[lt],bt=qe[tt.materialIndex];bt&&bt.visible&&T.push(L,He,bt,ue,we.z,tt,$)}}else qe.visible&&T.push(L,He,qe,ue,we.z,null,$)}}}let ze=L.children;for(let Ke=0,He=ze.length;Ke<He;Ke++)Lr(ze[Ke],$,ue,oe)}function Sa(L,$,ue,oe){let{opaque:le,transmissive:ze,transparent:Ke}=L;S.setupLightsView(ue),J===!0&&ve.setGlobalState(w.clippingPlanes,ue),oe&&Ee.viewport(D.copy(oe)),le.length>0&&$s(le,$,ue),ze.length>0&&$s(ze,$,ue),Ke.length>0&&$s(Ke,$,ue),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Ea(L,$,ue,oe){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[oe.id]===void 0){let tt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[oe.id]=new zt(1,1,{generateMipmaps:!0,type:tt?en:Tn,minFilter:En,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let ze=S.state.transmissionRenderTarget[oe.id],Ke=oe.viewport||D;ze.setSize(Ke.z*w.transmissionResolutionScale,Ke.w*w.transmissionResolutionScale);let He=w.getRenderTarget(),qe=w.getActiveCubeFace(),st=w.getActiveMipmapLevel();w.setRenderTarget(ze),w.getClearColor(W),re=w.getClearAlpha(),re<1&&w.setClearColor(16777215,.5),w.clear(),ke&&Xe.render(ue);let lt=w.toneMapping;w.toneMapping=di;let Tt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),S.setupLightsView(oe),J===!0&&ve.setGlobalState(w.clippingPlanes,oe),$s(L,ue,oe),Ge.updateMultisampleRenderTarget(ze),Ge.updateRenderTargetMipmap(ze),Se.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let bt=0,ln=$.length;bt<ln;bt++){let qt=$[bt],{object:Wt,geometry:Nn,material:Je,group:Gn}=qt;if(Je.side===jt&&Wt.layers.test(oe.layers)){let Ut=Je.side;Je.side=Xn,Je.needsUpdate=!0,Ta(Wt,ue,oe,Nn,Je,Gn),Je.side=Ut,Je.needsUpdate=!0,tt=!0}}tt===!0&&(Ge.updateMultisampleRenderTarget(ze),Ge.updateRenderTargetMipmap(ze))}w.setRenderTarget(He,qe,st),w.setClearColor(W,re),Tt!==void 0&&(oe.viewport=Tt),w.toneMapping=lt}function $s(L,$,ue){let oe=$.isScene===!0?$.overrideMaterial:null;for(let le=0,ze=L.length;le<ze;le++){let Ke=L[le],{object:He,geometry:qe,group:st}=Ke,lt=Ke.material;lt.allowOverride===!0&&oe!==null&&(lt=oe),He.layers.test(ue.layers)&&Ta(He,$,ue,qe,lt,st)}}function Ta(L,$,ue,oe,le,ze){R!==null&&le.isNodeMaterial&&R.setObject(L,le),L.onBeforeRender(w,$,ue,oe,le,ze),L.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),le.onBeforeRender(w,$,ue,oe,L,ze),le.transparent===!0&&le.side===jt&&le.forceSinglePass===!1?(le.side=Xn,le.needsUpdate=!0,w.renderBufferDirect(ue,$,oe,le,L,ze),le.side=Os,le.needsUpdate=!0,w.renderBufferDirect(ue,$,oe,le,L,ze),le.side=jt):w.renderBufferDirect(ue,$,oe,le,L,ze),L.onAfterRender(w,$,ue,oe,le,ze)}function Pr(L){let $=0;for(let ue of L)ue.texture!==null&&$++;return $}function ws(L,$,ue){$.isScene!==!0&&($=Ce);let oe=Ve.get(L),le=S.state.lights,ze=S.state.shadowsArray,Ke=le.state.version,He=ge.getParameters(L,le.state,ze,$,ue,S.state.lightProbeGridArray),qe=ge.getProgramCacheKey(He),st=oe.programs;oe.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?$.environment:null,oe.fog=$.fog;let lt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;oe.envMap=U.get(L.envMap||oe.environment,lt),oe.envMapRotation=oe.environment!==null&&L.envMap===null?$.environmentRotation:L.envMapRotation,st===void 0&&(L.addEventListener("dispose",Ze),st=new Map,oe.programs=st,oe.programVariants=new Map);let Tt=st.get(qe);if(Tt!==void 0){if(oe.currentProgram===Tt&&oe.lightsStateVersion===Ke)return Ra(L,He),Tt}else He.uniforms=ge.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,ue,He),L.onBeforeCompile(He,w),Tt=ge.acquireProgram(He,qe),st.set(qe,Tt),oe.uniforms=He.uniforms;let tt=oe.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(tt.clippingPlanes=ve.uniform),Ra(L,He),oe.needsLights=Gt(L),oe.lightsStateVersion=Ke,oe.needsLights&&(tt.ambientLightColor.value=le.state.ambient,tt.sunLights.value=le.state.sun,tt.sunLightShadows.value=le.state.sunShadow,tt.directionalLights.value=le.state.directional,tt.directionalLightShadows.value=le.state.directionalShadow,tt.spotLights.value=le.state.spot,tt.spotLightShadows.value=le.state.spotShadow,tt.rectAreaLights.value=le.state.rectArea,tt.ltc_1.value=le.state.rectAreaLTC1,tt.ltc_2.value=le.state.rectAreaLTC2,tt.pointLights.value=le.state.point,tt.pointLightShadows.value=le.state.pointShadow,tt.hemisphereLights.value=le.state.hemi,tt.sunShadowMatrix.value=le.state.sunShadowMatrix,tt.sunShadowCascade.value=le.state.sunShadowCascade,tt.directionalShadowMatrix.value=le.state.directionalShadowMatrix,tt.spotLightMatrix.value=le.state.spotLightMatrix,tt.spotLightMap.value=le.state.spotLightMap,tt.pointShadowMatrix.value=le.state.pointShadowMatrix),oe.numLightProbeGrids=Pr(S.state.lightProbeGridArray),oe.currentProgram=Tt,oe.uniformsList=null,Tt}function Ou(L,$,ue,oe,le){let ze=Ve.get(L),Ke=ze.currentProgram.id+","+oe+","+le,He=ze.programVariants.get(Ke);return He===void 0?(He=ws(L,$,ue),ze.programVariants.set(Ke,He)):(ze.currentProgram=He,ze.uniformsList=null,ze.outputColorSpace=oe,ze.toneMapping=le),He}function Aa(L){if(L.uniformsList===null){let $=L.currentProgram.getUniforms();L.uniformsList=oa.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function Ra(L,$){let ue=Ve.get(L);ue.outputColorSpace=$.outputColorSpace,ue.batching=$.batching,ue.batchingColor=$.batchingColor,ue.instancing=$.instancing,ue.instancingColor=$.instancingColor,ue.instancingMorph=$.instancingMorph,ue.skinning=$.skinning,ue.morphTargets=$.morphTargets,ue.morphNormals=$.morphNormals,ue.morphColors=$.morphColors,ue.morphTargetsCount=$.morphTargetsCount,ue.numClippingPlanes=$.numClippingPlanes,ue.numIntersection=$.numClipIntersection,ue.vertexAlphas=$.vertexAlphas,ue.vertexTangents=$.vertexTangents,ue.toneMapping=$.toneMapping}function Be(L,$,ue,oe,le){$.isScene!==!0&&($=Ce),Ge.resetTextureUnits();let ze=$.fog,Ke=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?$.environment:null,He=z===null?w.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:wt.workingColorSpace,qe=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,st=U.get(oe.envMap||Ke,qe),lt=oe.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Tt=!!ue.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),tt=!!ue.morphAttributes.position,bt=!!ue.morphAttributes.normal,ln=!!ue.morphAttributes.color,qt=di;oe.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(qt=w.toneMapping);let Wt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Nn=Wt!==void 0?Wt.length:0,Je=Ve.get(oe),Gn=S.state.lights;if(J===!0&&(ee===!0||L!==K)){let Jt=L===K&&oe.id===N;ve.setState(oe,L,Jt)}let Ut=!1,Qs=!1;oe.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Gn.state.version||le.isBatchedMesh&&Je.batching===!1||!le.isBatchedMesh&&Je.batching===!0||le.isBatchedMesh&&Je.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Je.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Je.instancing===!1||!le.isInstancedMesh&&Je.instancing===!0||le.isSkinnedMesh&&Je.skinning===!1||!le.isSkinnedMesh&&Je.skinning===!0||le.isInstancedMesh&&Je.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Je.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Je.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Je.instancingMorph===!1&&le.morphTexture!==null||Je.envMap!==st||oe.fog===!0&&Je.fog!==ze||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ve.numPlanes||Je.numIntersection!==ve.numIntersection)||Je.vertexAlphas!==lt||Je.vertexTangents!==Tt||Je.morphTargets!==tt||Je.morphNormals!==bt||Je.morphColors!==ln||Je.morphTargetsCount!==Nn||Je.numLightProbeGrids!==Pr(S.state.lightProbeGridArray)?Ut=!0:(Je.outputColorSpace!==He||Je.toneMapping!==qt)&&(Qs=!0):(Ut=!0,Je.__version=oe.version);let Fn=Je.currentProgram;(Ut===!0||Qs===!0)&&(Fn=Qs===!0?Ou(oe,$,le,He,qt):ws(oe,$,le),R&&oe.isNodeMaterial&&R.onUpdateProgram(oe,Fn,Je));let qo=!1,Ss=!1,js=!1,Nt=Fn.getUniforms(),bn=Je.uniforms;if(Ee.useProgram(Fn.program)&&(qo=!0,Ss=!0,js=!0),oe.id!==N&&(N=oe.id,Ss=!0),qo||K!==L){Ee.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Nt.setValue(G,"projectionMatrix",L.projectionMatrix),Nt.setValue(G,"viewMatrix",L.matrixWorldInverse);let gn=Nt.map.cameraPosition;gn!==void 0&&gn.setValue(G,xe.setFromMatrixPosition(L.matrixWorld)),nt.logarithmicDepthBuffer&&Nt.setValue(G,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Nt.setValue(G,"isOrthographic",L.isOrthographicCamera===!0),K!==L&&(K=L,Ss=!0,js=!0)}if(Je.needsLights&&(Gn.state.sunShadowMap.length>0&&Nt.setValue(G,"sunShadowMap",Gn.state.sunShadowMap,Ge),Gn.state.directionalShadowMap.length>0&&Nt.setValue(G,"directionalShadowMap",Gn.state.directionalShadowMap,Ge),Gn.state.spotShadowMap.length>0&&Nt.setValue(G,"spotShadowMap",Gn.state.spotShadowMap,Ge),Gn.state.pointShadowMap.length>0&&Nt.setValue(G,"pointShadowMap",Gn.state.pointShadowMap,Ge)),le.isSkinnedMesh){Nt.setOptional(G,le,"bindMatrix"),Nt.setOptional(G,le,"bindMatrixInverse");let Jt=le.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Nt.setValue(G,"boneTexture",Jt.boneTexture,Ge))}le.isBatchedMesh&&(Nt.setOptional(G,le,"batchingTexture"),Nt.setValue(G,"batchingTexture",le._matricesTexture,Ge),Nt.setOptional(G,le,"batchingIdTexture"),Nt.setValue(G,"batchingIdTexture",le._indirectTexture,Ge),Nt.setOptional(G,le,"batchingColorTexture"),le._colorsTexture!==null&&Nt.setValue(G,"batchingColorTexture",le._colorsTexture,Ge));let yi=ue.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&B.update(le,ue,Fn),(Ss||Je.receiveShadow!==le.receiveShadow)&&(Je.receiveShadow=le.receiveShadow,Nt.setValue(G,"receiveShadow",le.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&$.environment!==null&&(bn.envMapIntensity.value=$.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=PM()),Ss){if(Nt.setValue(G,"toneMappingExposure",w.toneMappingExposure),Je.needsLights&&dt(bn,js),ze&&oe.fog===!0&&Te.refreshFogUniforms(bn,ze),Te.refreshMaterialUniforms(bn,oe,te,Q,S.state.transmissionRenderTarget[L.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Jt=M,gn=0;for(let Ii of S.state.lightProbeGridArray)Ii.texture!==null&&(Jt.textures[gn]=Ii.texture,Jt.min[gn]=Ii.boundingBox.min,Jt.max[gn]=Ii.boundingBox.max,Jt.resolution[gn]=Ii.resolution,Jt.intensity[gn]=Ii.intensity,gn++);for(let Ii in Jt)Jt[Ii].length=gn;bn.probesSH.value=Jt.textures,bn.probesMin.value=Jt.min,bn.probesMax.value=Jt.max,bn.probesResolution.value=Jt.resolution,bn.probesIntensity.value=Jt.intensity}oa.upload(G,Aa(Je),bn,Ge)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(oa.upload(G,Aa(Je),bn,Ge),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Nt.setValue(G,"center",le.center),Nt.setValue(G,"modelViewMatrix",le.modelViewMatrix),Nt.setValue(G,"normalMatrix",le.normalMatrix),Nt.setValue(G,"modelMatrix",le.matrixWorld),oe.uniformsGroups!==void 0){let Jt=oe.uniformsGroups;for(let gn=0,Ii=Jt.length;gn<Ii;gn++){let pf=Jt[gn];Me.update(pf,Fn),Me.bind(pf,Fn)}}return Fn}function dt(L,$){L.ambientLightColor.needsUpdate=$,L.sunLights.needsUpdate=$,L.sunLightShadows.needsUpdate=$,L.directionalLights.needsUpdate=$,L.directionalLightShadows.needsUpdate=$,L.pointLights.needsUpdate=$,L.pointLightShadows.needsUpdate=$,L.spotLights.needsUpdate=$,L.spotLightShadows.needsUpdate=$,L.rectAreaLights.needsUpdate=$,L.hemisphereLights.needsUpdate=$}function Gt(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(L,$,ue){let oe=Ve.get(L);oe.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Ve.get(L.texture).__webglTexture=$,Ve.get(L.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ue,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,$){let ue=Ve.get(L);ue.__webglFramebuffer=$,ue.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(L,$=0,ue=0){z=L,H=$,O=ue;let oe=null,le=!1,ze=!1;if(L){let He=Ve.get(L);if(He.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(G.FRAMEBUFFER,He.__webglFramebuffer),D.copy(L.viewport),j.copy(L.scissor),Y=L.scissorTest,Ee.viewport(D),Ee.scissor(j),Ee.setScissorTest(Y),N=-1;return}else if(He.__webglFramebuffer===void 0)Ge.setupRenderTarget(L);else if(He.__hasExternalTextures)Ge.rebindTextures(L,Ve.get(L.texture).__webglTexture,Ve.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let lt=L.depthTexture;if(He.__boundDepthTexture!==lt){if(lt!==null&&Ve.has(lt)&&(L.width!==lt.image.width||L.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(L)}}let qe=L.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ze=!0);let st=Ve.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(st[$])?oe=st[$][ue]:oe=st[$],le=!0):L.samples>0&&Ge.useMultisampledRTT(L)===!1?oe=Ve.get(L).__webglMultisampledFramebuffer:Array.isArray(st)?oe=st[ue]:oe=st,D.copy(L.viewport),j.copy(L.scissor),Y=L.scissorTest}else D.copy(fe).multiplyScalar(te).round(),j.copy(Z).multiplyScalar(te).round(),Y=ae;if(ue!==0&&(oe=E),Ee.bindFramebuffer(G.FRAMEBUFFER,oe)&&Ee.drawBuffers(L,oe),Ee.viewport(D),Ee.scissor(j),Ee.setScissorTest(Y),le){let He=Ve.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+$,He.__webglTexture,ue)}else if(ze){let He=$;for(let qe=0;qe<L.textures.length;qe++){let st=Ve.get(L.textures[qe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+qe,st.__webglTexture,ue,He)}}else if(L!==null&&ue!==0){let He=Ve.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,He.__webglTexture,ue)}N=-1};function Mt(L){let $=Ve.get(L);return($.__readFormat!==L.format||$.__readType!==L.type)&&($.__readFormat=L.format,$.__readType=L.type,$.__formatReadable=nt.textureFormatReadable(L.format),$.__typeReadable=nt.textureTypeReadable(L.type)),$}this.readRenderTargetPixels=function(L,$,ue,oe,le,ze,Ke,He=0){if(!(L&&L.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ke!==void 0&&(qe=qe[Ke]),Array.isArray(qe)&&(qe=qe[0]),qe){let st=Ee.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,qe);try{let lt=L.textures[He],Tt=lt.format,tt=lt.type;L.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+He);let bt=Mt(lt);if(bt.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=L.width-oe&&ue>=0&&ue<=L.height-le&&G.readPixels($,ue,oe,le,be.convert(Tt),be.convert(tt),ze)}finally{Ee.bindFramebuffer(G.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(L,$,ue,oe,le,ze,Ke,He=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ke!==void 0&&(qe=qe[Ke]),Array.isArray(qe)&&(qe=qe[0]),qe)if($>=0&&$<=L.width-oe&&ue>=0&&ue<=L.height-le){let st=Ee.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,qe);let lt=L.textures[He],Tt=lt.format,tt=lt.type;L.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+He);let bt=Mt(lt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ln),G.bufferData(G.PIXEL_PACK_BUFFER,ze.byteLength,G.STREAM_READ),G.readPixels($,ue,oe,le,be.convert(Tt),be.convert(tt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(G.READ_FRAMEBUFFER,st);let qt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Lp(G,qt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ln),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ze),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ln),G.deleteSync(qt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,$=null,ue=0){let oe=Math.pow(2,-ue),le=Math.floor(L.image.width*oe),ze=Math.floor(L.image.height*oe),Ke=$!==null?$.x:0,He=$!==null?$.y:0;Ge.setTexture2D(L,0),Ee.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,ue,0,0,Ke,He,le,ze),Ee.unbindTexture()},this.copyTextureToTexture=function(L,$,ue=null,oe=null,le=0,ze=0){let Ke,He,qe,st,lt,Tt,tt,bt,ln,qt=L.isCompressedTexture?L.mipmaps[ze]:L.image;if(ue!==null)Ke=ue.max.x-ue.min.x,He=ue.max.y-ue.min.y,qe=ue.isBox3?ue.max.z-ue.min.z:1,st=ue.min.x,lt=ue.min.y,Tt=ue.isBox3?ue.min.z:0;else{let Nt=Math.pow(2,-le);Ke=Math.floor(L.width*Nt),He=Math.floor(L.height*Nt),L.isDataArrayTexture?qe=qt.depth:L.isData3DTexture?qe=Math.floor(qt.depth*Nt):qe=1,st=0,lt=0,Tt=0}oe!==null?(tt=oe.x,bt=oe.y,ln=oe.z):(tt=0,bt=0,ln=0);let Wt=be.convert($.format),Nn=be.convert($.type),Je;$.isData3DTexture?(Ge.setTexture3D($,0),Je=G.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Ge.setTexture2DArray($,0),Je=G.TEXTURE_2D_ARRAY):(Ge.setTexture2D($,0),Je=G.TEXTURE_2D),Ee.activeTexture(G.TEXTURE0),Ee.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),Ee.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Ee.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);let Gn=Ee.getParameter(G.UNPACK_ROW_LENGTH),Ut=Ee.getParameter(G.UNPACK_IMAGE_HEIGHT),Qs=Ee.getParameter(G.UNPACK_SKIP_PIXELS),Fn=Ee.getParameter(G.UNPACK_SKIP_ROWS),qo=Ee.getParameter(G.UNPACK_SKIP_IMAGES);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,qt.width),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,qt.height),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,st),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,lt),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,Tt);let Ss=L.isDataArrayTexture||L.isData3DTexture,js=$.isDataArrayTexture||$.isData3DTexture;if(L.isDepthTexture){let Nt=Ve.get(L),bn=Ve.get($),yi=Ve.get(Nt.__renderTarget),Jt=Ve.get(bn.__renderTarget);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,yi.__webglFramebuffer),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let gn=0;gn<qe;gn++)Ss&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ve.get(L).__webglTexture,le,Tt+gn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ve.get($).__webglTexture,ze,ln+gn)),G.blitFramebuffer(st,lt,st+Ke,lt+He,tt,bt,tt+Ke,bt+He,G.DEPTH_BUFFER_BIT,G.NEAREST);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(le!==0||L.isRenderTargetTexture||Ve.has(L)){let Nt=Ve.get(L),bn=Ve.get($);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,I),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,F);for(let yi=0;yi<qe;yi++)Ss?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Nt.__webglTexture,le,Tt+yi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Nt.__webglTexture,le),js?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bn.__webglTexture,ze,ln+yi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bn.__webglTexture,ze),le!==0?G.blitFramebuffer(st,lt,st+Ke,lt+He,tt,bt,tt+Ke,bt+He,G.COLOR_BUFFER_BIT,G.NEAREST):js?G.copyTexSubImage3D(Je,ze,tt,bt,ln+yi,st,lt,Ke,He):G.copyTexSubImage2D(Je,ze,tt,bt,st,lt,Ke,He);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else js?L.isDataTexture||L.isData3DTexture?G.texSubImage3D(Je,ze,tt,bt,ln,Ke,He,qe,Wt,Nn,qt.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(Je,ze,tt,bt,ln,qt.width,qt.height,qe,Wt,qt.data):G.texSubImage3D(Je,ze,tt,bt,ln,Ke,He,qe,Wt,Nn,qt):L.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ze,tt,bt,Ke,He,Wt,Nn,qt.data):L.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ze,tt,bt,qt.width,qt.height,Wt,qt.data):G.texSubImage2D(G.TEXTURE_2D,ze,tt,bt,Ke,He,Wt,Nn,qt);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,Gn),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ut),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,Qs),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,Fn),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,qo),ze===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&G.generateMipmap(Je),Ee.unbindTexture()},this.initRenderTarget=function(L){Ve.get(L).__webglFramebuffer===void 0&&Ge.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ge.setTextureCube(L,0):L.isData3DTexture?Ge.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ge.setTexture2DArray(L,0):Ge.setTexture2D(L,0),Ee.unbindTexture()},this.resetState=function(){H=0,O=0,z=null,Ee.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Rt=(i,e,t)=>new X(i/255,e/255,t/255),ym={id:"no",dir:"no/",LIMIT:150,START:14,FINISH:1056,JOINS:[466.6,846.3],menu:[118,.9],view:[1100,1100,1e3],exposure:1,bloom:.035,knee:.86,grade:[1.07,.16,.2],PAL:[{top:Rt(150,189,228),mid:Rt(141,181,220),low:Rt(182,204,228),cloud:Rt(184,206,230),lit:Rt(214,226,240),shade:Rt(172,191,214),near:Rt(168,191,219),sun:new X(.45,.72,.28),cl:[.165,.035,.05,170],fog:1/11e3,drift:.16,hide:1,flakes:160,wind:3},{top:Rt(163,185,214),mid:Rt(172,193,220),low:Rt(182,201,225),cloud:Rt(178,198,224),lit:Rt(217,230,244),shade:Rt(168,187,213),near:Rt(160,181,208),sun:new X(-.25,.8,.3),cl:[.9,.3,.15,150],fog:1/13e3,drift:.42,hide:0,flakes:420,wind:6},{top:Rt(127,153,178),mid:Rt(130,157,182),low:Rt(134,161,186),cloud:Rt(130,157,182),lit:Rt(168,190,211),shade:Rt(144,169,194),near:Rt(138,164,190),sun:new X(-.15,.85,.35),cl:[.9,.3,.05,190],fog:1/11e3,drift:1,hide:0,flakes:1500,wind:12}],ASP:[[.315,.372,.437],[.33,.388,.452],[.325,.4,.462]],photos:["photo_1680_500.jpg","photo_1685_1180.jpg","photo_1692_250.jpg"],photoLimit:[1851,1330,1538],HOUSES:[[[190,52,-.5,.5,11,6,2.7,1],[206,60,-.5,.5,7,5,2.4,0],[430,-50,1.1,-.2,14,5,2.3,0],[560,-26,0,.15,11,6,2.6,1],[585,-36,0,.1,8,5,2.4,0],[640,24,0,-.2,10,6,2.6,0]],[[720,-120,0,.4,9,6,2.5,0]],[]],tongues:[[150,9,1,1.9],[214,10,-1,2.3],[286,9,1,2.2],[352,11,-1,2.7],[418,10,1,2.4],[520,12,-1,3],[572,11,1,2.6],[628,12,-1,2.6],[684,12,1,3],[738,11,-1,3.1],[790,12,1,2.8],[874,12,-1,3.3],[909,11,1,2.7],[944,12,-1,2.9],[978,11,1,3.2],[1010,11,-1,3],[1038,9,1,2.4],[1085,12,-1,2.6]],WARP:[null,null,{u0:260,c:2.9,w:45}],LIFT:[{net:.066,from:14,to:466.6,r0:200,r1:1700},{net:.076,from:466.6,to:846.3,r0:200,r1:1700},{net:.07,from:846.3,to:1056,r0:200,r1:1700}],wind:(i,e)=>{let t=e(800,880,i);return t+e(480,540,i)*(1-t)*.32},windPush:[.35,1.9],windDir:[.987,.159],snow:[.5,.11,.03,9],gustHud:i=>i>800,snowy:(i,e)=>.35+.6*e(500,1e3,i),ghost:[.12,.42,1.9,1],cam:[.17,.13,55]},IM={id:"iz",lit:!0,dir:"iz/",LIMIT:240,START:14,FINISH:1886,JOINS:[],menu:[64,.9],roadFile:"webp",view:[1700],exposure:.576,bloom:.05,knee:.9,grade:[1,0,.07],ootf:-.143,PAL:[{top:Rt(96,142,196),mid:Rt(150,178,206),low:Rt(214,208,190),cloud:Rt(205,200,186),lit:Rt(226,220,204),shade:Rt(120,150,190),near:Rt(188,196,206),sun:new X(.159,.082,-.984),cl:[.2,.05,.05,170],fog:1/28e4,drift:1,hide:0,flakes:260,wind:11}],ASP:[[.36,.37,.39]],sunC:[4.5,3.75,1.9],skyC:[.109,.2235,.362],photos:[],HOUSES:[[]],tongues:[],WARP:[null],LIFT:[{net:[[14,.068],[520,.06],[950,.082],[1400,.07],[1886,.084]],r0:240,r1:2600}],wind:(i,e)=>.55+.25*e(250,420,i)-.3*e(1180,1300,i)+.5*e(1480,1640,i),windPush:[.5,2.1],windDir:[.375,.927],snow:[.62,.13,.012,10],gustHud:()=>!0,snowy:()=>.25,ghost:[.12,.42,1.9,1],cam:[.45,.36,60]},DM={id:"h3",lit:!0,dir:"h3/",LIMIT:240,START:14,FINISH:1824,JOINS:[],menu:[1330,.9],roadFile:"webp",view:[1e3],far:24e3,exposure:.576,bloom:.03,knee:.9,grade:[1,0,.07],ootf:-.143,PAL:[{top:Rt(120,160,205),mid:Rt(160,182,206),low:Rt(178,194,208),cloud:Rt(200,206,212),lit:Rt(236,236,226),shade:Rt(140,160,185),near:Rt(208,212,212),sun:new X(.94,.215,.266),cl:[.2,.05,.05,170],fog:1/6e4,drift:.3,hide:0,flakes:40,wind:5}],ASP:[[.36,.37,.39]],sunC:[3,2.9,2.05],skyC:[.36,.42,.42],photos:[],HOUSES:[[]],tongues:[[120,10,1,3.3],[196,11,-1,3.2],[262,10,1,3.6],[345,12,-1,3.6],[398,10,1,3.2],[470,12,1,3.9],[540,11,-1,3.7],[596,10,1,3.4],[668,13,-1,4.2],[742,11,1,3.8],[800,11,-1,3.5],[866,12,1,4.1],[938,12,-1,4],[1e3,10,1,3.5],[1066,12,-1,4.1],[1130,11,1,3.9],[1205,12,-1,4.2],[1262,10,1,3.7],[1338,12,-1,4],[1404,11,1,4],[1476,12,1,3.7],[1540,12,-1,4.2],[1612,11,1,4],[1680,12,-1,4],[1746,11,1,3.9],[1786,9,-1,3.2]],WARP:[null],LIFT:[{net:[[14,.072],[600,.062],[1150,.082],[1824,.07]],r0:330,r1:2400,sea:[2.5,15]}],wind:(i,e)=>.12+.3*e(420,620,i)-.15*e(1250,1500,i),windPush:[.3,1.3],windDir:[.45,.893],snow:[.5,.08,.01,7],gustHud:()=>!1,snowy:()=>.06,ghost:[.12,.42,1.9,1],cam:[.45,.36,60]},Bs={no:ym,iz:IM,h3:DM},xm=new URLSearchParams(location.search).get("h"),So=Object.hasOwn(Bs,xm??"")?xm:null,Re=Bs[So]||ym,Pn=!!Re.lit,xr=Re.id==="iz",rn=Re.id==="h3";var Fe=(i,e,t)=>Math.min(Math.max(i,e),t),Ot=(i,e,t)=>i+(e-i)*t,$e=(i,e,t)=>(t=Fe((t-i)/(e-i),0,1),t*t*(3-2*t));var xt={get(i){try{return localStorage.getItem("karliyol."+i)}catch{return null}},set(i,e){try{localStorage.setItem("karliyol."+i,String(e))}catch{}}};var _m=new URLSearchParams(location.search).get("tel"),Wi=document.documentElement,_n=_m?_m==="1":matchMedia("(hover:none) and (pointer:coarse)").matches,Mn=_n?{dpr:2.2,px:24e5,aniso:4,fog:5,grid:1.6,shadow:512,stone:1024,crust:2048}:{dpr:99,px:3840*2400,aniso:16,fog:12,grid:1,shadow:1024,stone:2048,crust:2048},tu=i=>Wi.classList.toggle("touch",i),Eo=()=>Wi.classList.contains("touch");tu(_n);_n&&document.querySelector("meta[name=theme-color]")?.setAttribute("content","#16222e");var nu=()=>Wi.classList.contains("flip");function Mm(i=!nu()){Wi.classList.toggle("flip",i),xt.set("ters",i?1:0)}Wi.classList.toggle("flip",xt.get("ters")==="1");var ld=matchMedia("(orientation:portrait)"),iu=()=>ld.matches&&Eo(),bm=(()=>{try{return new URLSearchParams(location.search).has("olc")&&sessionStorage.setItem("karliyol.olc","1"),sessionStorage.getItem("karliyol.olc")==="1"}catch{return!1}})(),wm=matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches||navigator.standalone===!0,ds={can:!!(Wi.requestFullscreen||Wi.webkitRequestFullscreen),get on(){return!!(document.fullscreenElement||document.webkitFullscreenElement)},async set(i){try{i&&!this.on?(await(Wi.requestFullscreen?Wi.requestFullscreen({navigationUI:"hide"}):Wi.webkitRequestFullscreen()),await screen.orientation?.lock?.("landscape")):!i&&this.on&&await(document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen())}catch{}}};var NM=/^(sk\.json|sk\.gz|A_(alb|nor)\.jpg|(no|h3)\/bitki\.webp|h3\/(yol|yan|rnk)\d\d\.webp)$/,Em=i=>_n&&NM.test(i),FM=i=>Em(i)?"tel/"+i:i,Sm=()=>window.__A,su=new Map;function UM(i){let e=i.startsWith("tel/"),t=e?i.slice(4):i;return t.includes("/")&&!t.startsWith("ses/")&&!t.startsWith(Re.dir)||e!==Em(t)}var OM=i=>({jpg:"image/jpeg",webp:"image/webp"})[i.split(".").pop()]||"application/octet-stream";function kM(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n}async function Tm(i,e){let t=window.__F?.[i],n=await fetch("assets/"+(t?`${t.file}?v=${t.v}`:i));if(!n.ok)throw new Error(i+" "+n.status);if(!e||!n.body)return n.arrayBuffer();let s=n.body.getReader(),r=[],a=0;for(;;){let{done:c,value:h}=await s.read();if(c)break;r.push(h),a+=h.length,e(h.length)}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o.buffer}async function Am(i){let e=window.__F;if(!e)return;let t=Object.keys(e).filter(o=>!UM(o)),n=t.reduce((o,l)=>o+e[l].size,0),s=0,r=t.sort((o,l)=>e[l].size-e[o].size),a=async()=>{for(let o;o=r.shift();)for(let l=0;;l++){let c=0;try{su.set(o,await Tm(o,h=>{c+=h,s+=h,i(Math.min(1,s/n))}));break}catch(h){if(s-=c,l>1)throw h;await new Promise(g=>setTimeout(g,800*(l+1)))}}};return await Promise.all([1,2,3,4,5,6].map(a)),!0}async function qi(i){if(Sm())return kM(Sm()[i]).buffer;let e=FM(i);if(su.has(e)){let t=su.get(e);return su.delete(e),t}return Tm(e)}async function fs(i){return JSON.parse(new TextDecoder().decode(await qi(i)))}async function To(i){let e=new Blob([await qi(i)],{type:OM(i)});return createImageBitmap(e,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})}var BM={load:["Yol haz\u0131rlan\u0131yor\u2026 %{}","Getting the road ready\u2026 {}%"],fail:["Oyun a\xE7\u0131lamad\u0131. Bu sayfay\u0131 g\xFCncel Chrome, Edge ya da Safari ile a\xE7.","The game could not open. Try a current Chrome, Edge or Safari."],fail_net:["Oyunun dosyalar\u0131 indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.","The game\u2019s files could not be downloaded. Check your connection and reload the page."],fail_lost:["Ekran kart\u0131 g\xF6r\xFCnt\xFCy\xFC b\u0131rakt\u0131. S\xFCrmeye devam etmek i\xE7in sayfay\u0131 yenile.","The graphics card dropped the picture. Reload the page to ride on."],reload:["Sayfay\u0131 yenile","Reload the page"],back:["\u2190 Projeler","\u2190 Projects"],title:["Karl\u0131 Yol 2","Snow Road 2"],pick:["Haritan\u0131 se\xE7","Choose your map"],maps:["Harita se\xE7","Choose map"],bestm:["En iyi s\xFCren {} sn","Your best {} s"],nobest:["Hen\xFCz s\xFCre yok","No time yet"],no_name:["Norve\xE7 \xB7 Hemsedal","Norway \xB7 Hemsedal"],no_info:["Rv52 \xB7 1,0 km \xB7 kapal\u0131 hava, sonunda tipi","Rv52 \xB7 1.0 km \xB7 overcast, a blizzard at the end"],iz_name:["\u0130zlanda \xB7 Vatnalei\xF0","Iceland \xB7 Vatnalei\xF0"],iz_info:["56 numaral\u0131 yol \xB7 1,9 km \xB7 al\xE7ak g\xFCne\u015F, yerden esen kar","Road 56 \xB7 1.9 km \xB7 low sun, drifting snow"],h3_name:["\u0130zlanda \xB7 Bat\u0131 Fiyortlar\u0131","Iceland \xB7 Westfjords"],h3_info:["60 numaral\u0131 yol \xB7 1,8 km \xB7 alt\u0131n otlar, deniz k\u0131y\u0131s\u0131","Road 60 \xB7 1.8 km \xB7 golden grass beside the sea"],no_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Gri asfalt tutar ve h\u0131zland\u0131r\u0131r, beyaz kar kayd\u0131r\u0131r.","Reach the finish as fast as you can. Grey asphalt grips and is fast, white snow slides."],iz_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Islak asfalt tutar, kar kayd\u0131r\u0131r; soldan esen r\xFCzg\xE2r seni sa\u011Fa iter.","Reach the finish as fast as you can. Wet asphalt grips, snow slides; the wind from the left pushes you to the right."],h3_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Kuru asfalt tutar, beyaz \u015Feritler ve yolun kenar\u0131 kayd\u0131r\u0131r, otlar tekerle\u011Fi yakalar.","Reach the finish as fast as you can. Dry asphalt grips, white streaks and the road\u2019s edge slide, grass catches the wheels."],play:["Ba\u015Fla","Start"],lang:["English","T\xFCrk\xE7e"],turn:["Telefonu yan \xE7evir","Turn your phone sideways"],turn2:["D\xF6nm\xFCyorsa telefonun y\xF6n kilidini kapat.","If nothing happens, switch off the phone\u2019s orientation lock."],drag:["kayd\u0131r","slide"],b_push:["\u0130T","PUSH"],b_tuck:["\xC7\xD6MEL","TUCK"],b_brake:["FREN","BRAKE"],how1:["Sol ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Left thumb: slide to steer"],how1r:["Sa\u011F ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Right thumb: slide to steer"],how2:["B\xFCy\xFCk d\xFC\u011Fme: yava\u015Fken it, h\u0131zlan\u0131nca \xE7\xF6mel","Large button: push when slow, tuck when fast"],how3:["K\xFC\xE7\xFCk d\xFC\u011Fme: fren","Small button: brake"],side0:["Y\xF6n: solda","Steering: left"],side1:["Y\xF6n: sa\u011Fda","Steering: right"],full:["Tam ekran","Full screen"],full1:["Tam ekrandan \xE7\u0131k","Leave full screen"],inst0:["iPhone\u2019da taray\u0131c\u0131, sitelere tam ekran izni vermiyor. Oyunu ana ekrana eklersen adres \xE7ubu\u011Fu olmadan a\xE7\u0131l\u0131r:","On an iPhone the browser does not let a page fill the screen. Added to the home screen, the game opens without the address bar:"],inst1:["Safari\u2019de sa\u011F \xFCstteki Payla\u015F d\xFC\u011Fmesine dokun (kare ve yukar\u0131 ok).","In Safari tap Share at the top right (a square with an arrow up)."],inst2:["\u201CAna Ekrana Ekle\u201Dyi se\xE7.","Choose \u201CAdd to Home Screen\u201D."],inst3:["Ana ekrandaki Karl\u0131 Yol 2 simgesinden a\xE7.","Open it from the Snow Road 2 icon on your home screen."],ok:["Tamam","OK"],restart:["Ba\u015Ftan","Restart"],k1:["Y\xF6n ver","Steer"],k2:["Yava\u015Fken it, h\u0131zl\u0131yken \xE7\xF6mel","Push when slow, tuck when fast"],k3:["Kayarak fren","Slide to brake"],k4:["Ba\u015Ftan, duraklat, ses","Restart, pause, sound"],no_credit:["Yol, da\u011Flar ve renkler Rv52 Hemsedal videolar\u0131ndan. Arazi: Kartverket (CC BY 4.0). Yol \xE7izgisi: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, mountains and colours come from videos of Rv52, Hemsedal. Terrain: Kartverket (CC BY 4.0). Road line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],iz_credit:["Yol, g\xF6ky\xFCz\xFC ve \u0131\u015F\u0131k Sn\xE6fellsnes\u2019teki 56 numaral\u0131 yolun videosundan. Arazi: ArcticDEM (Polar Geospatial Center), Mapzen arazi karolar\u0131. Yol ve elektrik hatt\u0131: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, sky and light come from a video of road 56 on Sn\xE6fellsnes. Terrain: ArcticDEM (Polar Geospatial Center), Mapzen terrain tiles. Road and power line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],h3_credit:["Yol, yama\xE7, deniz ve g\xF6ky\xFCz\xFC, 60 numaral\u0131 yolda Foss\xE1 \xE7iftli\u011Finin \xF6n\xFCnden ge\xE7en bir videodan. Arazi: ArcticDEM (Polar Geospatial Center). Yol ve binalar: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, hillside, sea and sky come from a video driving past the farm Foss\xE1 on road 60. Terrain: ArcticDEM (Polar Geospatial Center). Road and buildings: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],lic:["Lisanslar","Licences"],tleft:["saniye","seconds"],kmh:["km/sa","km/h"],no0:["A\xE7\u0131k vadi","Open valley"],no1:["Plato","Plateau"],no2:["Tipi","Blizzard"],iz0:["Vatnalei\xF0","Vatnalei\xF0"],h30:["Foss\xE1 k\u0131y\u0131s\u0131","The Foss\xE1 shore"],gust:["Yan r\xFCzg\xE2r","Crosswind"],gust2:["Sert yan r\xFCzg\xE2r","Strong crosswind"],grip:["Asfalt tutuyor","Asphalt grips"],ice:["Kar kayd\u0131r\u0131yor","Snow slides"],deep:["Derin kar","Deep snow"],h3deep:["Yoldan \xE7\u0131kt\u0131n","Off the road"],go:["BA\u015ELA","GO"],start:["BA\u015ELANGI\xC7","START"],finish:["B\u0130T\u0130\u015E","FINISH"],paused:["Duraklat\u0131ld\u0131","Paused"],pause:["Duraklat","Pause"],resume:["Devam et","Resume"],s_on:["Ses a\xE7\u0131k","Sound on"],s_low:["Ses az","Sound low"],s_off:["Ses kapal\u0131","Sound off"],rec:["Yeni en iyi s\xFCre","New best time"],done:["Biti\u015Fe ula\u015Ft\u0131n","You reached the finish"],late:["S\xFCre doldu","Time is up"],sec:["{} sn","{} s"],left:["{} m kald\u0131","{} m to go"],pc:["%{}","{}%"],fps:["{} kare/sn","{} fps"],best:["En iyi s\xFCren {} sn","Your best {} s"],e1:["Ortalama h\u0131z","Average speed"],e2:["D\xFC\u015F\xFC\u015F","Falls"],e3:["En y\xFCksek h\u0131z","Top speed"],e4:["En iyi s\xFCre","Best time"],again:["Tekrar s\xFCr","Ride again"],ekeys:["Enter: tekrar s\xFCr \xB7 Esc: harita se\xE7","Enter: ride again \xB7 Esc: choose map"],board:["S\xFCre tablosu","Leaderboard"],b_wait:["Y\xFCkleniyor\u2026","Loading\u2026"],b_none:["Hen\xFCz kimse yok. \u0130lk s\xFCreyi sen yaz.","Nobody here yet. Set the first time."],b_off:["Tabloya ula\u015F\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","The leaderboard can\u2019t be reached. Check your connection."],b_falls:["{} d\xFC\u015F\xFC\u015F","{} falls"],b_fall1:["1 d\xFC\u015F\xFC\u015F","1 fall"],b_fall0:["d\xFC\u015Fmeden","no falls"],b_phone:["telefon","phone"],b_you:["{} (sen)","{} (you)"],b_race:["Yar\u0131\u015F","Race"],close:["Kapat","Close"],r_send:["Tabloya yaz\u0131l\u0131yor\u2026","Sending to the leaderboard\u2026"],r_place:["Tabloda {}. s\u0131radas\u0131n","You are number {} on the board"],r_fail:["Tabloya yaz\u0131lamad\u0131. Ba\u011Flant\u0131 gelince yeniden denenecek.","Could not reach the board. It will be sent when you are back online."],r_name:["S\xFCreni tabloya yaz","Put your time on the board"],share:["Arkada\u015F\u0131na g\xF6nder","Challenge a friend"],shared:["Ba\u011Flant\u0131 kopyaland\u0131","Link copied"],sharet:["Karl\u0131 Yol 2, {}: {} sn. Hayaletimi ge\xE7ebilir misin?","Snow Road 2, {}: {} s. Can you beat my ghost?"],n_title:["Tabloda g\xF6r\xFCnecek ad\u0131n","Your name on the board"],n_note:["Ad\u0131n\u0131, s\xFCreni ve s\xFCr\xFC\u015F\xFCn\xFC herkes g\xF6r\xFCr. Ger\xE7ek ad\u0131n\u0131 yazman gerekmez.","Everyone can see your name, your time and your ride. It need not be your real name."],n_short:["En az 2 harf yaz.","Use at least 2 letters."],n_bad:["Bu ad olmaz. Ba\u015Fka bir ad yaz.","This name won\u2019t do. Choose another one."],n_edit:["Ad\u0131n\u0131 de\u011Fi\u015Ftir","Change your name"],n_new:["Ad\u0131n\u0131 yaz","Enter your name"],n_del:["Kayd\u0131m\u0131 sil","Delete my record"],n_del2:["Silinsin mi? Bir daha dokun","Delete it? Tap again"],n_gone:["Kayd\u0131n silindi","Your record is deleted"],save:["Kaydet","Save"],cancel:["Vazge\xE7","Cancel"],g_vs:["Rakip: {}","Opponent: {}"],g_up:["bir \xFCst s\u0131radaki","next one up"],g_top:["birinci","first place"],g_me:["kendi en iyin","your own best"],g_off:["yok","none"],g_wait:["aran\u0131yor\u2026","looking\u2026"],g_you:["En iyi s\xFCren","Your best"],g_call:["{} seni yar\u0131\u015Fa \xE7a\u011F\u0131rd\u0131","{} challenges you"],live:["Canl\u0131 yar\u0131\u015F","Live race"],l_lead:["En \xE7ok d\xF6rt ki\u015Fi, herkes kendi cihaz\u0131nda, ayn\u0131 anda ba\u015Flar. Oda kur, kodu arkada\u015F\u0131na g\xF6nder.","Up to four riders, each on their own device, all starting together. Open a room and send the code to a friend."],l_make:["Oda kur","Open a room"],l_or:["ya da kodla kat\u0131l:","or join with a code:"],l_join:["Kat\u0131l","Join"],l_code:["Oda kodu","Room code"],l_go:["Yar\u0131\u015F\u0131 ba\u015Flat","Start the race"],l_again:["Yeni yar\u0131\u015F","New race"],l_back:["Yar\u0131\u015Fa d\xF6n","Back to the race"],l_leave:["Odadan \xE7\u0131k","Leave the room"],l_host:["oday\u0131 kuran","host"],l_ready:["haz\u0131r","ready"],l_riding:["yar\u0131\u015F\u0131yor","riding"],l_late:["bitiremedi","not finished"],l_left:["ayr\u0131ld\u0131","has left"],l_alone:["En az bir arkada\u015F\u0131n kat\u0131l\u0131nca ba\u015Flatabilirsin.","You can start as soon as a friend has joined."],l_host2:["{} ba\u015Flat\u0131nca yar\u0131\u015F ba\u015Flar.","The race starts when {} starts it."],l_wait:["Yar\u0131\u015F s\xFCr\xFCyor.","The race is on."],l_set:["HAZIR OL","GET READY"],l_none:["B\xF6yle bir oda yok. Kodu kontrol et.","There is no such room. Check the code."],l_full:["Oda dolu: en \xE7ok d\xF6rt ki\u015Fi.","The room is full: four riders at most."],l_bad:["Kod d\xF6rt harf olmal\u0131.","The code has four letters."],l_off:["Odaya ba\u011Flan\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","Could not connect to the room. Check your connection."],l_text:["Karl\u0131 Yol 2\u2019de yar\u0131\u015Fal\u0131m: {}. Oda kodu: {}","Race me in Snow Road 2: {}. Room code: {}"],g_gone:["Bu s\xFCr\xFC\u015F art\u0131k yok","This ride no longer exists"]},zs=new URLSearchParams(location.search).get("lang");try{zs||=localStorage.getItem("karliyol.dil")}catch{}zs!=="tr"&&zs!=="en"&&(zs=(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en");var Ao=()=>zs,Ue=(i,...e)=>e.reduce((t,n)=>t.replace("{}",()=>n),(BM[i]||[i,i])[zs==="tr"?0:1]),Jn=(i,e=1)=>{let t=i.toFixed(e);return zs==="tr"?t.replace(".",","):t};function Rm(i){zs=i;try{localStorage.setItem("karliyol.dil",i)}catch{}}var yt=`
`+(Pn?`#define LIT 1
`:"")+(xr?`#define IZ 1
`:"")+(rn?`#define H3 1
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
`,Ro=Pn?`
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
`,ru=`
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
`,ua=`
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`,cd=`
vec3 enc(vec3 c) { c = max(c, 0.); return pow(c / (1. + max(c.r, max(c.g, c.b)) * .25), vec3(1. / 2.2)); }
vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
`;var ud=`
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
`,au=(i,e)=>{let t=s=>({value:new et(...s)}),n=i.yan;return{tSide:{value:e.light},tSideC:{value:e.colour},uSG:t(n.g),uSCG:t(i.rnk.g),uSide:t([n.left,n.w,n.d0,0]),uSideR:{value:new Le(n.dl,n.dr)},uLast:t([i.yol.n-1,i.yrn.n-1,n.n-1,i.rnk.n-1])}},Cm=(i,e,t)=>i+e+ud+`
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
}`,zM=yt+`uniform vec3 uEye; uniform vec4 uWin; varying vec2 vF; varying vec3 vW, vN, vO; void main() { vO = position; vec3 v = position - uEye; float az = degrees(atan(v.x, -v.z)), el = degrees(atan(v.y, length(v.xz)));
  vF = vec2((az - uWin.x) / (uWin.y - uWin.x), (uWin.w - el) / (uWin.w - uWin.z)); vW = warpP(position); vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,HM=yt+`uniform sampler2D tFar, tCliff; uniform vec4 uCl0[3]; varying vec2 vF; varying vec3 vW, vN, vO;
void main() {
  vec3 R = texture(tFar, clamp(vF, vec2(.001, .004), vec2(.999, .996))).rgb, c = R * R * 1.7; float o = max(max(-vF.x, vF.x - 1.) * 30., 0.);
  if (o > 0.) { // land the strip does not hold: dark rock in layers, snow on its ledges, grass lower down
    vec3 n = normalize(vN); float g = fbm(vO.xz * .004), r = fbm(vO.xz * .031), e = N2(vec2(vO.y * .021, g * .6)).g, k = .55 + 1.1 * max(dot(n, uSun), 0.);
    vec3 l = mix(vec3(.13, .115, .10) * (.5 + e), vec3(.80, .84, .82), smoothstep(.45, .68, e * .55 + r * .35 + n.y * .18)); l = mix(vec3(.52, .37, .17) * (.7 + .6 * r), l, smoothstep(60., 130., vO.y + (g - .5) * 90.)); c = mix(c, l * k, min(o, 1.)); }
  // the cliffs above the road's end: a frame of the film, thrown back from where it was taken
  vec4 w = vec4(vO, 1.); vec3 q = vec3(dot(uCl0[0], w), dot(uCl0[1], w), dot(uCl0[2], w));
  if (q.z > 250.) { vec2 u = q.xy / q.z; float f = smoothstep(-.02, .03, u.x) * smoothstep(1., .90, u.x) * smoothstep(-.03, .01, u.y) * smoothstep(1., .93, u.y); if (f > 0.) { vec3 K = texture(tCliff, clamp(u, vec2(.002), vec2(.998))).rgb; c = mix(c, K * K * 1.7, f); } }
  gl_FragColor = vec4(c, 1.); }`,VM=yt+`uniform sampler2D tFar, tShore; uniform vec4 uWin, uShoreBox; uniform vec2 uWindW; varying vec3 vW;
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
  c = mix(c, film * (1. + dot(sl, vec2(1.)) * 1.6), smoothstep(-2.6, -.7, el)); gl_FragColor = vec4(c, 1.); }`,Hs=160;function Lm(i,e){let t=e.cols,n=t.length,s=[];for(let f=0;f<i.n;f+=2){let m=i.s0+f*i.step,x=i.path(m);for(let b=1;b<n;b++){if(t[b]<12)continue;let M=i.yr[f]+i.rel[f*n+b-1]-e.sea-.25,T=i.yr[f]+i.rel[f*n+b]-e.sea-.25;if(T<0){let S=M>0?t[b-1]+(t[b]-t[b-1])*M/(M-T):t[b];s.push(x.x+S*Math.cos(x.th),x.z+S*Math.sin(x.th));break}}}if(s.length<4)return{tex:new Sn(new Uint16Array([Us.toHalfFloat(Hs)]),1,1,fi,en),box:new et(0,0,0,0)};let r=1e9,a=-1e9,o=1e9,l=-1e9;for(let f=0;f<s.length;f+=2)r=Math.min(r,s[f]),a=Math.max(a,s[f]),o=Math.min(o,s[f+1]),l=Math.max(l,s[f+1]);r-=Hs+12,o-=Hs+12;let c=3,h=Math.ceil((a+Hs+12-r)/c),g=Math.ceil((l+Hs+12-o)/c),d=new Float32Array(h*g).fill(Hs*Hs),u=Math.ceil(Hs/c);for(let f=0;f+3<s.length;f+=2){let m=s[f],x=s[f+1],b=s[f+2]-m,M=s[f+3]-x,T=b*b+M*M;if(T>3600)continue;let S=Math.round((m+b/2-r)/c),v=Math.round((x+M/2-o)/c);for(let y=Math.max(v-u,0);y<=Math.min(v+u,g-1);y++)for(let C=Math.max(S-u,0);C<=Math.min(S+u,h-1);C++){let w=r+(C+.5)*c-m,P=o+(y+.5)*c-x,R=Math.min(Math.max((w*b+P*M)/(T||1),0),1),E=w-b*R,I=P-M*R,F=E*E+I*I;F<d[y*h+C]&&(d[y*h+C]=F)}}let p=new Uint16Array(h*g);for(let f=0;f<p.length;f++)p[f]=Us.toHalfFloat(Math.sqrt(d[f]));let _=new Sn(p,h,g,fi,en);return _.minFilter=_.magFilter=Lt,_.needsUpdate=!0,{tex:_,box:new et(r,o,1/(h*c),1/(g*c))}}function Pm(i,e,t,n,s,r){return new gt(e,new ht({vertexShader:zM,fragmentShader:HM,side:jt,uniforms:{...i,tFar:{value:t},tCliff:{value:n},uCl0:{value:[0,4,8].map(o=>new et(...r.slice(o,o+4)))},uEye:{value:new X(...s.eye)},uWin:{value:new et(...s.win)}}}))}function Im(i,e,t,n,[s,r],a,o){let l=[],h=[],g=[];for(let u=40;u<23e3;u*=1.12)l.push(u);l.forEach(u=>{for(let p=0;p<=180;p++){let _=p/180*Math.PI*2;h.push(s+u*Math.sin(_),n-u*u/2/74e5,r-u*Math.cos(_))}});for(let u=0;u<l.length-1;u++)for(let p=0;p<180;p++){let _=u*181+p,f=_+180+1;g.push(_,_+1,f,_+1,f+1,f)}let d=new Et;return d.setAttribute("position",new mt(h,3)),d.setIndex(g),new gt(d,new ht({vertexShader:yt+"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:VM,side:jt,uniforms:{...i,tFar:{value:e},uWin:{value:new et(...t.win)},tShore:{value:a.tex},uShoreBox:{value:a.box},uWindW:{value:o}}}))}var{LIMIT:Co,START:zn,FINISH:$n,JOINS:ps}=Re,ms=3,Ri=1.75,hd=9.5,Nm=.075,ou=1.6,Lo=i=>"best."+(ms>2?ms+".":"")+i,Vs=i=>{let e=0;for(;e<ps.length&&i>=ps[e];)e++;return e},Dm={s:zn,d:.55,v:0,psi:0,phi:0,steer:0,time:Co,tuck:0,push:0,ph:0,brake:0,fall:0,slip:0,vib:0,inv:0,falls:0,snow:0,wasSnow:0,deep:0,gust:0,gustSoon:0,grade:Nm,windV:0,wob:0,shake:0,snowT:0,runT:0,vmax:0};function Fm(i,e){let t={...Dm,mode:"load",t:0,roll:0,fdir:1,stand:1,count:0},n={l:0,r:0,u:0,d:0},s=4.9;function r(u){t.inv>0||t.fall>0||(t.fall=1e-4,t.fdir=u||1,t.falls++,t.shake=.35,e.thud(),e.spray(46,2.6))}function a(u,p,_){if(t.fall+=u/Ri,t.v=Math.max(0,t.v-8.5*u),t.s+=t.v*u,t.d=Ot(t.d,Fe(t.d,p+.5,_-.5),Math.min(1,u*2.2)),t.phi*=1-u*3,t.psi*=1-u*3,Math.random()<t.v*u*5&&e.spray(2,1.2),t.fall<1)return;t.fall=0,t.inv=1.4,t.v=3.2,t.psi=t.phi=t.slip=0;let f=0,m=9;for(let x=p+.5;x<_-.4;x+=.15){let b=i.snowAt(t.s+3,x)+i.snowAt(t.s+8,x)+Math.abs(x-t.d)*.25;b<m&&(m=b,f=x)}t.d=Ot(t.d,f,.8)}let o=(u,p)=>Fe(Re.wind(p,$e),0,1.2)*$e(.25,.85,.5+.5*Math.sin(u*.95+1.2)*Math.sin(u*.37+.4));function l(u){let p=i.scenes[Vs(t.s-s)],_=t.mode==="run";t.t+=u,_&&(t.time-=u,t.runT+=u),t.inv>0&&(t.inv-=u);let[f,m]=i.edges(t.s),x=Math.max(f-t.d,t.d-m),b=t.deep=Fe((x-.12)/.75,0,1);t.snow+=((x>0?1:i.snowAt(t.s,t.d))-t.snow)*Math.min(1,u*14);let M=t.snow;if(t.fall>0){a(u,f,m),_&&c();return}let T=_?n.r-n.l:0;t.steer+=Fe(T-t.steer,-u*5.5,u*5.5);let S=_&&n.u,v=_&&n.d,y=S&&!v&&t.v<hd;t.brake+=((v&&t.v>.4?1:0)-t.brake)*Math.min(1,u*7),t.push+=((y?1:0)-t.push)*Math.min(1,u*6),t.tuck+=((S&&!y&&!v?1:0)-t.tuck)*Math.min(1,u*4.5),t.push>.05?t.ph+=u*1.28:t.ph=.7;let C=Ot(.42,.185,Fe(t.v/14,0,1))*Math.min(1,19/Math.max(t.v,1))**.7*Ot(1,2.1,M)*(1-.25*t.tuck),w=t.wob>0?Math.sin(t.t*38)*.05*t.wob:0;t.wob=Math.max(0,t.wob-u*1.4),t.phi+=(t.steer*C+w-t.phi)*Math.min(1,u*Ot(5.2,3,M)),t.psi+=(t.phi-t.psi)*Math.min(1,u*Ot(7.5,1.05,M)*(.35+.65*Math.min(1,9/Math.max(3,t.v)))),t.psi-=p.kappa(t.s)*t.v*u*Ot(.12,.85,M);let P=t.slip;t.slip=t.phi-t.psi,Math.abs(P)>.2&&M<.35&&t.wasSnow>.6&&t.v>9&&(t.wob=Math.min(1.4,Math.abs(P)*4),t.shake=Math.max(t.shake,.12),t.v*=.95,Math.abs(P)>.37&&r(Math.sign(P))),t.wasSnow=Ot(t.wasSnow,M,Math.min(1,u*6)),t.gust=o(t.t,t.s),t.gustSoon=Math.max(o(t.t+ou/2,t.s+t.v*ou/2),o(t.t+ou,t.s+t.v*ou)),t.windV+=((_?t.gust*Ot(Re.windPush[0],Re.windPush[1],M)*$e(.4,3.5,t.v):0)-t.windV)*Math.min(1,u*3),t.grade+=(p.fall(t.s)-t.grade)*Math.min(1,u*2.5);let R=Math.sqrt(Fe((t.grade-.012)/(Nm-.012),.12,1.25)),E=(Ot(21.5,13,M)+Ot(7.5,3,M)*t.tuck)*R*(1-.7*b),I=(E-t.v)*(t.v<E?.075+.05*t.tuck:.42);if(_||(I=t.mode==="end"?-t.v*.55:0),t.push>.3){let F=t.ph%1;F>.06&&F<.56&&(I+=Ot(5.6,3,M)*t.push)}if(I-=t.brake*Ot(6.8,3,M)*(t.v>.2?1:0)+b*(2.5*$e(.3,2.5,t.v)+t.v*.75),t.v=Math.max(0,t.v+I*u),_&&t.v<.6&&!S&&!v&&(t.v+=.5*u),t.s+=t.v*Math.cos(t.psi)*u,t.d+=(t.v*Math.sin(t.psi)+t.windV)*u,t.roll+=t.v*u/.037,t.vib=Fe(t.v/18,0,1)*Ot(1,.35,M),_&&t.v>t.vmax&&(t.vmax=t.v),b>.62&&t.v>6.5&&r(Math.sign(t.d)),x>1.05&&(t.d+=(t.d>0?-1:1)*(x-1.05),t.psi*=.6,t.v>4&&(t.v*=1-u*3)),_&&(M>.5&&(t.snowT+=u),c()),M>.45&&t.v>4||b>.1||t.brake>.5&&t.v>2){let F=t.v*u*(M*3.2+b*8+t.brake*3+Math.abs(t.slip)*14);e.spray(Math.floor(F)+(Math.random()<F%1?1:0),0)}}function c(){t.s>=$n?h(!0):t.time<=0&&h(!1)}function h(u){t.mode="end";let p=u?(t.s-$n)/Math.max(1,t.v*Math.cos(t.psi)):0,_=Math.min(Co,t.runT-p);e.end({ok:u,t:_,falls:t.falls,snow:t.runT?t.snowT/t.runT:0,avg:(Math.min(t.s,$n)-zn)/Math.max(1,_)*3.6,top:t.vmax*3.6,left:Math.max(0,$n-t.s)})}let g={aim:.4,next:0};function d(){if(n.u=1,t.t>g.next){g.next=t.t+.25;let[p,_]=i.edges(t.s+t.v*.8),f=1e9;for(let m=p+.35;m<_-.35;m+=.12){let x=Math.abs(m-t.d)*.35+Math.max(0,.7-(m-p))*2+Math.max(0,.7-(_-m))*2;for(let b of[.35,.7,1.1,1.6])x+=i.snowAt(t.s+t.v*b,m);x<f&&(f=x,g.aim=m)}}let u=g.aim-t.d-Math.sin(t.psi)*t.v*.4;n.r=u>.1?1:0,n.l=u<-.1?1:0}return{G:t,K:n,step:l,demo:d,restart(){Object.assign(t,Dm,{count:3.2,mode:"count"}),g.next=0},release(){n.l=n.r=n.u=n.d=0},setBack(u){s=u}}}var dd=Re.HOUSES,GM=new X,WM=new X;function Um(i,e,t,n=1){let s=Array.from({length:t},()=>new Float64Array(t+1));i.forEach((r,a)=>{let o=r/n,l=[1];for(let c=1;c<t;c++)l.push(l[c-1]*o);for(let c=0;c<t;c++){for(let h=0;h<t;h++)s[c][h]+=l[c]*l[h];s[c][t]+=l[c]*e[a]}});for(let r=0;r<t;r++){let a=r;for(let o=r+1;o<t;o++)Math.abs(s[o][r])>Math.abs(s[a][r])&&(a=o);[s[r],s[a]]=[s[a],s[r]];for(let o=0;o<t;o++)if(o!==r&&s[r][r]){let l=s[o][r]/s[r][r];for(let c=r;c<=t;c++)s[o][c]-=l*s[r][c]}}return s.map((r,a)=>(r[a]?r[t]/r[a]:0)/n**a)}async function Om(){let i=await fs(Re.dir+"world.json"),e=await qi(Re.dir+"world.bin"),t=([w,P])=>new Float32Array(e,w,P),n=([w,P])=>new Int16Array(e,w,P),s=([w,P])=>new Int8Array(e,w,P),r=t(i.edge),a=new Uint8Array(e,i.snowData[0],i.snowData[1]),o=i.L,l=w=>(w=Math.abs(w),w>o&&(w=2*o-w),Math.min(Math.max(w,0),o-.3)),c=(w,P)=>{let R=Math.min(Math.max(Math.floor(P),0),w.length-2),E=Math.min(Math.max(P-R,0),1);return w[R]+(w[R+1]-w[R])*E},h=w=>{let P=l(w)/i.edgeStep,R=Math.min(Math.floor(P),r.length/2-2),E=P-R;return[r[R*2]*(1-E)+r[R*2+2]*E,r[R*2+1]*(1-E)+r[R*2+3]*E]},[g,d,u]=i.snow,p=(w,P)=>{let R=Math.min(Math.max(l(w)/u,0),d-1.01),E=Math.min(Math.max((P/i.half*.5+.5)*g-.5,0),g-1.01),I=R|0,F=E|0,H=E-F,O=R-I,z=(N,K)=>a[N*g+K];return((z(I,F)*(1-H)+z(I,F+1)*H)*(1-O)+(z(I+1,F)*(1-H)+z(I+1,F+1)*H)*O)/255},_=Re.tongues,f=(w,P)=>{let R=-1,E=0;for(let[I,F,H,O]of _){let z=(w-I)/(F*1.3);if(Math.abs(z)>=1)continue;let N=h(w)[H<0?0:1],K=O*(1-z*z)**1.7*(1-.35*z),D=K-(P-N)*-H;D>R&&(R=D,E=K)}return[Math.min(R,3),E]},m=(w,P)=>Math.min(1,Math.max(0,f(w,P)[0]/.45)),[x,b]=i.grip||[.14,.42],M=(w,P)=>{let R=(p(w,P)-x)/b;return R=Math.min(Math.max(R,0),1),Math.max(R*R*(3-2*R),m(w,P))},T=Re.WARP,S=new URLSearchParams(location.search).get("egim"),v=i.scenes.map((w,P)=>{let R={k:P,meta:w,m:w.m,s0:w.s0,step:w.step,n:w.n,px:t(w.px),pz:t(w.pz),th:t(w.th),yr:t(w.yr),rel:w.rel16?Float32Array.from(n(w.rel16),O=>O/50):t(w.rel),hf:n(w.hf),nxf:s(w.nxf),nzf:s(w.nzf),lap:s(w.lap),sv:w.sv?new Uint8Array(e,w.sv[0],w.sv[1]):null,svf:w.svf?new Uint8Array(e,w.svf[0],w.svf[1]):null,cam:w.cam,warp:T[P]},E=Re.LIFT?.[P],I=O=>Math.min(Math.max(Math.round((O-w.s0)/w.step),0),w.n-1);if(R.liftU={on:0,zf:0,sc:1,zr:[0,1],a:[0,0,0,0],b:[0,0,0,0],x:[0,0,0,0],w:[0,1,0,0],h:0},E&&S!=="0"){let O=I(E.from??Re.START),z=I(E.to??Re.FINISH),N=Math.max(O-Math.round((E.back??200)/w.step),0),K=Math.min(z+Math.round((E.on??160)/w.step),w.n-1),D=Z=>{if(S!==null)return+S;let ae=E.net;if(!Array.isArray(ae))return ae;let q=0;for(;q<ae.length-2&&Z>ae[q+1][0];)q++;let V=Math.min(Math.max((Z-ae[q][0])/(ae[q+1][0]-ae[q][0]),0),1);return ae[q][1]+(ae[q+1][1]-ae[q][1])*V},j=Z=>{let ae=0,q=0;for(let V=Math.max(Z-22,0);V<=Math.min(Z+22,w.n-1);V++,q++)ae+=R.yr[V]+w.m*R.pz[V];return ae/q},Y=[],W=[],re=[],k=j(z),Q=0,te=new Float64Array(w.n);for(let Z=z+1;Z<=K;Z++)te[Z]=Q-=D(w.s0+Z*w.step)*w.step;Q=0;for(let Z=z-1;Z>=N;Z--)te[Z]=Q+=D(w.s0+Z*w.step)*w.step;for(let Z=N;Z<=K;Z+=2)Y.push(R.pz[Z]),W.push(R.px[Z]),re.push(te[Z]+k-j(Z));let ce=R.pz[z],ye=R.pz[O]-ce||1,fe=Um(Y.map(Z=>(Z-ce)/ye),re,7);R.liftU={on:1,zf:ce,sc:ye,zr:[Math.min(R.pz[N],R.pz[K]),Math.max(R.pz[N],R.pz[K])],a:fe.slice(0,4),b:[...fe.slice(4),0],x:Um(Y,W,4,Math.max(...Y.map(Math.abs),1)),w:[E.r0??260,E.r1??2400,i.sea??0,E.sea?.[0]??0],h:i.sea!==void 0&&E.sea?E.sea[1]:0}}let F=O=>O>30?O:Math.log(1+Math.exp(O)),H=(O,z,N)=>(N=Math.min(Math.max((N-O)/(z-O),0),1),N*N*(3-2*N));return R.lift=(O,z,N)=>{let{on:K,zf:D,sc:j,zr:Y,a:W,b:re,x:k,w:Q,h:te}=R.liftU;if(!K)return 0;let ce=Y[1]-55*F((Y[1]-N)/55);ce=Y[0]+55*F((ce-Y[0])/55);let ye=(ce-D)/j,fe=W[0]+ye*(W[1]+ye*(W[2]+ye*(W[3]+ye*(re[0]+ye*(re[1]+ye*re[2]))))),Z=1-H(Q[0],Q[1],Math.abs(O-(((k[3]*N+k[2])*N+k[1])*N+k[0])));return te>0&&(Z*=Math.min(Math.max((z-Q[2]-Q[3])/(te-Q[3]),0),1)),fe*Z},R.warpZ=O=>{if(!R.warp)return O;let{u0:z,c:N,w:K}=R.warp,D=(-O-z)/K,j=D>30?D:Math.log(1+Math.exp(D));return O+(1-1/N)*j*K},R.path=O=>{let z=(O-R.s0)/R.step;return{x:c(R.px,z),z:c(R.pz,z),th:c(R.th,z),y:c(R.yr,z)}},R.sunAt=O=>R.sv?R.sv[Math.min(Math.max(Math.round((O-R.s0)/R.step),0),R.n-1)*i.cols.length+30]/255:1,R.kappa=O=>{let z=(O-R.s0)/R.step;return(c(R.th,z+3)-c(R.th,z-3))/(6*R.step)},R.relAt=(O,z)=>{let N=i.cols,K=Math.min(Math.max((O-R.s0)/R.step,0),R.n-1.01),D=K|0,j=K-D,Y=0;for(;Y<N.length-2&&N[Y+1]<z;)Y++;let W=Math.min(Math.max((z-N[Y])/(N[Y+1]-N[Y]),0),1),re=N.length,k=(Q,te)=>R.rel[Q*re+te];return(k(D,Y)*(1-W)+k(D,Y+1)*W)*(1-j)+(k(D+1,Y)*(1-W)+k(D+1,Y+1)*W)*j},R.bank=(O,z)=>{if(Re.id==="h3")return 0;let[N,K]=h(O),D=Math.max(N-z,z-K,0),j=(Y,W,re)=>(re=Math.min(Math.max((re-Y)/(W-Y),0),1),re*re*(3-2*re));return j(0,.8,D)*.13+j(.7,3.2,D)*.12*(1-j(5,14,D))+j(.1,1.5,D)*.05*Math.sin(O*.9+z)*Math.sin(O*.37-z*1.3)},R.at=(O,z=0,N=0,K=new X)=>{let D=R.path(O),j=D.x+z*Math.cos(D.th),Y=D.z+z*Math.sin(D.th),W=D.y+R.relAt(O,z)+R.bank(O,z);return K.set(j,W+N+R.m*Y+R.lift(j,W,Y),R.warpZ(Y))},R.fall=O=>(R.at(O-2,0,0,GM).y-R.at(O+2,0,0,WM).y)/4,y(R,dd[P]),R});function y(w,P){let R=i.cols,E=(H,O)=>{let z=w.path(H),N=z.y+w.relAt(H,O),K=z.z+O*Math.sin(z.th);return N+w.m*K+w.lift(z.x+O*Math.cos(z.th),N,K)},I=P.map(([H,O,z])=>[H,O,E(H,O)+z]),F=[];for(let H=0;H<w.n;H++)R.forEach((O,z)=>{let N=w.s0+H*w.step,K=0,D=0;for(let[j,Y,W]of I){let re=1-$e(6.5,16,Math.hypot(N-j,O-Y));re>0&&(K+=re,D+=re*(W-E(N,O)))}K&&F.push([H*R.length+z,D/Math.max(1,K)])});for(let[H,O]of F)w.rel[H]+=O}let C=Re.lit?await fs(Re.dir+"esya.json"):null;return i.ot&&(i.grass={ot:i.ot,otData:new Uint8Array(e,i.ot.data[0],i.ot.data[1])}),{meta:i,scenes:v,edges:h,edge:r,tongueField:f,snowAt:M,half:i.half,extra:C}}function fd(i){let[e,t]=i.meta.fr,n=new Float32Array(e*t*3),s=new Float32Array(e*t*3),r=new Float32Array(e*t),a=i.svf?new Float32Array(e*t):null,[o,l,c,h=0,g=0]=i.meta.far||[90,6800,64],d=new Uint32Array((e-1)*(t-1)*6);for(let _=0;_<e;_++){let f=Math.exp(Math.log(o)+(Math.log(l)-Math.log(o))*_/(e-1));for(let m=0;m<t;m++){let x=(-c+2*c*m/(t-1))*Math.PI/180,b=_*t+m;n[b*3]=h+f*Math.sin(x),n[b*3+1]=i.hf[b]/20,n[b*3+2]=g-f*Math.cos(x);let M=i.nxf[b]/127,T=i.nzf[b]/127;s[b*3]=M,s[b*3+2]=T,s[b*3+1]=Math.sqrt(Math.max(.02,1-M*M-T*T)),r[b]=i.lap[b]/60,a&&(a[b]=i.svf[b]/255)}}let u=0;for(let _=0;_<e-1;_++)for(let f=0;f<t-1;f++){let m=_*t+f;d[u++]=m,d[u++]=m+1,d[u++]=m+t,d[u++]=m+1,d[u++]=m+t+1,d[u++]=m+t}let p=new Et;return p.setAttribute("position",new At(n,3)),p.setAttribute("normal",new At(s,3)),p.setAttribute("aLap",new At(r,1)),a&&p.setAttribute("aSv",new At(a,1)),p.setIndex(new At(d,1)),p}var Po=`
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
`,qM=Po+`
void main() { vec2 u = vUv; float n1 = fb(u, 24, 4, 11), n2 = vn(u, 900, 5), n3 = vn(u, 420, 6);
  float h = .16 + .12 * n3 + .06 * n2, al = .115 + .05 * n3 + .05 * n2; vec3 id; vec2 w = u + (vec2(vn(u, 300, 1), vn(u, 300, 2)) - .5) * .0016;
  for (int L = 0; L < 3; L++) { int per = L == 0 ? 430 : L == 1 ? 215 : 128; float den = L == 0 ? .85 : L == 1 ? .80 : .66; float m = chip(w, per, 100 + L * 9, den, L == 2 ? vec2(.36, .62) : vec2(.34, .60), id); float k = smoothstep(1.04, .86, m); if (k <= 0.) continue;
    float tone = .20 + .15 * id.z + .035 * (n1 - .5); if (id.x > .90) tone = .46 + .18 * id.y; if (id.y < .12) tone = .11; tone *= .90 + .20 * n2; float top = (L == 0 ? .40 : L == 1 ? .58 : .78) + .16 * (id.y - .5) - .10 * pow(min(m, 1.), 4.) + .05 * (n2 - .5);
    h = mix(h, top, k); al = mix(al, tone, k); al *= 1. - .45 * smoothstep(.10, .0, abs(m - 1.03)) * step(1., float(L) + .5); }
  oC = vec4(h, al, 0., 1.); }`,XM=Po+`
float ridge(vec2 u, int px, int py, int seed) { float a = 0., t = 0., w = .55; for (int i = 0; i < 4; i++) { vec2 q = u; int per = px; vec2 p = q * vec2(float(px), float(py)), I = floor(p), f = p - I; f = f * f * (3. - 2. * f); ivec2 c = ivec2(I);
    #define H(o) h3(ivec2((c.x + o.x) - px * ((c.x + o.x) / px), (c.y + o.y) - py * ((c.y + o.y) / py)), 4096, seed + i).x
    float v = mix(mix(H(ivec2(0)), H(ivec2(1, 0)), f.x), mix(H(ivec2(0, 1)), H(ivec2(1)), f.x), f.y); v = 1. - abs(2. * v - 1.); a += w * v * v; t += w; w *= .5; px *= 2; py *= 2; } return a / t; }
void main() { vec2 u = vUv; vec2 wv = (vec2(fb(u, 5, 3, 3), fb(u, 5, 3, 4)) - .5); float big = fb(u, 4, 4, 21); vec2 q = fract(u + wv * .045);
  float sas = ridge(q, 5, 14, 40), rip = ridge(fract(q + .37), 12, 46, 60); float soft = fb(u + wv * .02, 22, 4, 30), rough = fb(u, 150, 4, 33), patchy = smoothstep(.42, .62, fb(u, 6, 3, 50));
  float h = .30 * big + .30 * sas * (.35 + .65 * (1. - patchy)) + .10 * rip * (1. - .5 * patchy) + .16 * soft + .075 * rough * (.35 + patchy) ; vec3 id; float c = chip(u, 46, 300, .10 + .10 * patchy, vec2(.10, .34), id); h += .10 * sqrt(max(0., 1. - min(c, 1.) * min(c, 1.))) * (.5 + .5 * id.z);
  oC = vec4(h, 1., 0., 1.); }`,YM=Po+`
void main() { vec2 u = vUv; float h = 0.; vec2 w = u + (vec2(fb(u, 40, 3, 1), fb(u, 40, 3, 2)) - .5) * .020; vec3 id; float gate = smoothstep(.40, .60, fb(u, 5, 3, 9));
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 13 : L == 1 ? 29 : L == 2 ? 62 : 130; float sz = L == 0 ? 1. : L == 1 ? .52 : L == 2 ? .27 : .13; float den = (L == 0 ? .30 : L == 1 ? .42 : L == 2 ? .52 : .60) * (.25 + .75 * gate);
    float m = chip(w + float(L) * .137, per, 400 + L * 17, den, vec2(.16, .52), id); float b = sqrt(max(0., 1. - min(m, 1.) * min(m, 1.))); float n = fb(u, per * 5, 3, 500 + L); b *= .72 + .5 * n; h = max(h, h * .45 + sz * b * (.45 + .55 * id.z)); }
  h += .05 * fb(u, 160, 3, 77); oC = vec4(h, 1., 0., 1.); }`,ZM=Po+`
void main() { vec2 u = vUv; vec3 id; float c = chip(u, 96, 5, .9, vec2(.35, .62), id); float c2 = chip(u, 190, 8, .9, vec2(.35, .62), id); float h = .42 * fb(u, 34, 4, 3) + .30 * (1. - min(c, 1.)) + .22 * (1. - min(c2, 1.)) + .06 * vn(u, 256, 2); oC = vec4(h, 1., 0., 1.); }`,KM=Po+`
void main() { vec2 u = vUv, w = u + (vec2(fb(u, 60, 4, 1), fb(u, 60, 4, 2)) - .5) * .030; float h = 0., fine = fb(u, 170, 3, 40), fib = vn(u, 420, 41); vec3 id;
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 9 : L == 1 ? 17 : L == 2 ? 33 : 61; float m = chip(w + float(L) * .211, per, 600 + L * 13, L == 0 ? .55 : .62, vec2(.30, .72), id); float b = max(0., 1. - m * m) * (.35 + .65 * id.z) * (L == 0 ? 1. : L == 1 ? .92 : L == 2 ? .80 : .66); h = max(h, b); }
  h = clamp(h * (.72 + .56 * fine) + (fib - .5) * .16 * smoothstep(.02, .2, h), 0., 1.); oC = vec4(h, clamp(.10 + .55 * fine * fine + .55 * fib * fib, 0., 1.), 0., 1.); }`,JM=`
precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tH; uniform float uStr, uMode; uniform vec2 uCav;
void main() { ivec2 s = textureSize(tH, 0), p = ivec2(gl_FragCoord.xy); 
  #define T(x, y) texelFetch(tH, (p + ivec2(x, y) + s) % s, 0).r
  float l = T(-1, 0), r = T(1, 0), d = T(0, -1), u = T(0, 1), a = T(-1, -1), b = T(1, -1), c = T(-1, 1), e = T(1, 1); vec2 g = vec2((r - l) * 2. + (b + e - a - c), (u - d) * 2. + (c + e - a - b)) / 8. * uStr; vec3 n = normalize(vec3(-g, 1.));
  vec2 ha = texelFetch(tH, p, 0).rg; float cav = 0.; for (int i = 0; i < 4; i++) { float L = uCav.x + float(i) * uCav.y; cav += textureLod(tH, vUv, L).r - ha.x; } cav *= .25; oC = vec4(n.xy * .5 + .5, ha.x, uMode > .5 ? ha.y : clamp(1. - max(cav, 0.) * 4.5 + min(cav, 0.) * -.6 - .12, 0., 1.)); }`,km="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }";function pd(i){let e=new gt(new Et().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3))),t=new kn,n=new Ti;e.frustumCulled=!1,t.add(e);let s=(c,h)=>{e.material=c,i.setRenderTarget(h),i.render(t,n)},r=new ht({glslVersion:pi,vertexShader:km,fragmentShader:JM,uniforms:{tH:{value:null},uStr:{value:1},uMode:{value:0},uCav:{value:new Le(3,1)}},depthTest:!1,depthWrite:!1}),a=(c,h,g,d,u,p)=>{let _={wrapS:qn,wrapT:qn,depthBuffer:!1},f=new zt(h,h,{..._,type:en,minFilter:En,generateMipmaps:!0}),m=new zt(h,h,{..._,minFilter:En,generateMipmaps:!0,anisotropy:p}),x=new ht({glslVersion:pi,vertexShader:km,fragmentShader:c,depthTest:!1,depthWrite:!1});return s(x,f),r.uniforms.tH.value=f.texture,r.uniforms.uStr.value=g,r.uniforms.uMode.value=d,r.uniforms.uCav.value.set(...u),s(r,m),x.dispose(),f.dispose(),m.texture},o=c=>Math.min(c,Mn.aniso,i.capabilities.getMaxAnisotropy()),l={asphalt:a(qM,Mn.stone,.0035*Mn.stone/1.6,1,[2,1],o(8)),crust:a(XM,Mn.crust,.085*Mn.crust/6,0,[4,1.2],o(6)),clods:a(YM,1024,.11*1024/3,0,[3,1],o(4)),grain:a(ZM,512,.0045*512/.4,0,[2,1],o(4)),scrub:a(KM,1024,.25*1024/12,1,[2,1],o(4))};return i.setRenderTarget(null),r.dispose(),e.geometry.dispose(),l}var Ht=512,md=null;function Bm(){let i=md=new Uint8Array(Ht*Ht*4),e=1234567,t=()=>(e=e*48271%2147483647)/2147483647;[[4,5],[8,5],[16,5]].forEach(([s,r],a)=>{let o=new Float32Array(Ht*Ht),l=1,c=9,h=-9;for(let g=0,d=s;g<r;g++,d*=2,l*=.55){let u=Float32Array.from({length:d*d},t);for(let p=0;p<Ht;p++){let _=p/Ht*d,f=_|0,m=_-f,x=m*m*(3-2*m),b=(f+1)%d;for(let M=0;M<Ht;M++){let T=M/Ht*d,S=T|0,v=T-S,y=v*v*(3-2*v),C=(S+1)%d;o[p*Ht+M]+=l*((u[f*d+S]*(1-y)+u[f*d+C]*y)*(1-x)+(u[b*d+S]*(1-y)+u[b*d+C]*y)*x)}}}for(let g of o)g<c&&(c=g),g>h&&(h=g);for(let g=0;g<Ht*Ht;g++)i[g*4+a]=(o[g]-c)/(h-c)*255});for(let s=0;s<Ht;s++)for(let r=0;r<Ht;r++){let a=(o,l)=>i[((s*o+l)%Ht*Ht+(r*o+l)%Ht)*4];i[(s*Ht+r)*4+3]=a(1,0)*.55+a(2,87)*.27+a(4,210)*.18}let n=new Sn(i,Ht,Ht);return n.wrapS=n.wrapT=qn,n.minFilter=En,n.magFilter=Lt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function gd(i,e,t){i=i*Ht-.5,e=e*Ht-.5;let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=(l,c)=>md[((c%Ht+Ht)%Ht*Ht+(l%Ht+Ht)%Ht)*4+t];return((o(n,s)*(1-r)+o(n+1,s)*r)*(1-a)+(o(n,s+1)*(1-r)+o(n+1,s+1)*r)*a)/255}var zm=(i,e)=>gd(i,e,3),vd=(i,e)=>md.subarray((e*Ht+i)*4,(e*Ht+i)*4+4);var Hm=`
// x: dense patches (scrub belt, straw), y: scattered growth. 0..1
vec2 growth(int k, vec2 sd) {
  float d = sd.y, a = abs(d), m = fbm(sd * vec2(.0085, .026) + .6), n = N2(sd * vec2(.021, .034) + .13).g, belt = 0., loose = 0.;
  if (k == 0) { belt = d > 0. ? smoothstep(8., 12., d) * smoothstep(50., 26., d) * smoothstep(.50, .62, m) : smoothstep(11., 17., a) * smoothstep(80., 34., a) * smoothstep(.555, .64, m); loose = smoothstep(13., 34., a) * smoothstep(.40, .72, n * .7 + m * .3) * .62; }
  else if (k == 1) { belt = smoothstep(8.5, 11.5, d) * smoothstep(48., 28., d) * smoothstep(.43, .53, m); loose = smoothstep(9., 26., a) * smoothstep(.36, .70, n * .7 + m * .3) * (d > 0. ? .74 : .60); }
  else loose = smoothstep(9., 24., a) * smoothstep(.38, .74, n * .65 + m * .35) * .66;
  return vec2(belt, loose);
}
`;function Vm(i,e,t){let n=Math.abs(t),s=zm(e*.0085+.6,t*.026+.6),r=gd(e*.021+.13,t*.034+.13,1),a=0,o=0,l=(c,h,g)=>c<h?$e(c,h,g):1-$e(h,c,g);return i===0?(a=t>0?l(8,12,t)*l(50,26,t)*l(.5,.62,s):l(11,17,n)*l(80,34,n)*l(.555,.64,s),o=l(13,34,n)*l(.4,.72,r*.7+s*.3)*.62):i===1?(a=l(8.5,11.5,t)*l(48,28,t)*l(.43,.53,s),o=l(9,26,n)*l(.36,.7,r*.7+s*.3)*(t>0?.74:.6)):o=l(9,24,n)*l(.38,.74,r*.65+s*.35)*.66,[a,o]}var Io=4.4,Do=1.5,xd=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),lu=(i,e)=>(i%e+e)%e;function $M(i,e){let[t,n,s]=vd(lu(i*37+11,512),lu(e*59+23,512)),r=[(31*t+17*n+7*s)%97/97,(13*t+29*n+53*s)%89/89,(7*t+3*n+41*s)%83/83,(19*t+47*n+5*s)%79/79];return{u:r,a:Io-.3-.55*r[1],b:.3+(Do-.6)*r[2],r:.05+.14*r[3]*r[3]}}var QM=(i,e,t,n,s)=>(.035+.4*xd(.56,.74,vd(lu(Math.floor(i*.11),512),lu(Math.floor(e*.11),512))[1]/255)+.3*xd(520,300,t)*(n<0?1:.4))*xd(1.1,2.4,s)*(Math.abs(n)<75?1:0),Gm=`
  if (o > .2 && D < 170.) {
    const vec2 RC = vec2(${Io.toFixed(1)}, ${Do.toFixed(1)}); vec2 sg = normalize(uSun.xz), tg = vec2(-sg.y, sg.x), P = vec2(dot(vW.xz, sg), dot(vW.xz, tg)), ci = floor(P / RC);
    vec3 b = floor(texelFetch(uNoise, ivec2(mod(ci * vec2(37., 59.) + vec2(11., 23.), 512.)), 0).rgb * 255. + .5);
    vec4 u = fract(vec4(dot(b, vec3(31., 17., 7.)) / 97., dot(b, vec3(13., 29., 53.)) / 89., dot(b, vec3(7., 3., 41.)) / 83., dot(b, vec3(19., 47., 5.)) / 79.));
    vec2 c0 = vec2(RC.x - .30 - .55 * u.y, .30 + (RC.y - .60) * u.z), q = P - ci * RC - c0, wo = sg * q.x + tg * q.y, sw = sg * (ci.x * RC.x + c0.x) + tg * (ci.y * RC.y + c0.y);
    float ds = d - dot(wo, lat.xz), s_ = s - dot(wo, fwd.xz), os = max(vR.z - ds, ds - vR.w);   // the stone's own place along and across the road
    float p = (.035 + .40 * smoothstep(.56, .74, texelFetch(uNoise, ivec2(mod(floor(sw * .11), 512.)), 0).g) + .30 * smoothstep(520., 300., s_) * (ds < 0. ? 1. : .4)) * smoothstep(1.1, 2.4, os) * step(abs(ds), 75.);
    if (u.x < p) { float r = .05 + .14 * u.w * u.w, t = -q.x / (r * 10.5), wd = r * mix(1.05, .3, sat(t));
      gSun *= 1. - .92 * smoothstep(wd, wd * .4, abs(q.y)) * step(q.x, r * .5) * smoothstep(1., .7, t) * mix(1., .6, sat(t)) * smoothstep(170., 90., D); } }
`;function Wm(i,e,t){let n=Math.hypot(t.x,t.z),s=[t.x/n,t.z/n],r=[-s[1],s[0]],a=e.s0+(e.n-4)*e.step,o=[],l=[1e9,1e9],c=[-1e9,-1e9];for(let g=0;g<e.n;g++){let d=[e.px[g]*s[0]+e.pz[g]*s[1],e.px[g]*r[0]+e.pz[g]*r[1]];for(let u of[0,1])l[u]=Math.min(l[u],d[u]-80),c[u]=Math.max(c[u],d[u]+80)}let h={x:0,y:0,z:0,set(g,d,u){return this.x=g,this.y=d,this.z=u,this}};for(let g=Math.floor(l[1]/Do);g<=c[1]/Do;g++)for(let d=Math.floor(l[0]/Io);d<=c[0]/Io;d++){let u=$M(d,g);if(u.u[0]>=.735)continue;let p=d*Io+u.a,_=g*Do+u.b,f=s[0]*p+r[0]*_,m=s[1]*p+r[1]*_,x=0,b=1e18;for(let P=0;P<e.n;P+=8){let R=(f-e.px[P])**2+(m-e.pz[P])**2;R<b&&([b,x]=[R,P])}if(b>8100)continue;for(let P=Math.max(0,x-8),R=Math.min(e.n-1,x+8);P<=R;P++){let E=(f-e.px[P])**2+(m-e.pz[P])**2;E<b&&([b,x]=[E,P])}let M=e.s0+x*e.step,T=e.path(M);for(let P=0;P<3;P++)M+=(f-T.x)*Math.sin(T.th)-(m-T.z)*Math.cos(T.th),T=e.path(M);let S=(f-T.x)*Math.cos(T.th)+(m-T.z)*Math.sin(T.th);if(M<e.s0+6||M>a)continue;let[v,y]=i.edges(M);if(u.u[0]>=QM(f,m,M,S,Math.max(v-S,S-y)))continue;let C=e.at(M,S,0,h).y,w=u.u;o.push([f,C,m,u.r,w[1]*6.283,1+.5*w[2],.6+.3*w[1],.85+.45*w[0]*1.36,M])}return o}var yr=16.5,yd=.3,ha=64,cu=8,_d=`
uniform sampler2D tDrift; uniform float uL; varying vec4 vR; // s, d, left edge, right edge
float mapS(float s) { s = abs(s); return s > uL ? 2. * uL - s : s; }
vec2 tongue(vec2 sd) { return textureLod(tDrift, vec2((sd.y + ${cu}.) / ${cu*2}., (sd.x / ${yd} + .5) / float(textureSize(tDrift, 0).y)), 0.).rg; } // metres inside the drift, drift length there
// where the plough left its clods: a broken band beside the asphalt
float clodBand(float s, float o, float side) {
#ifdef H3
  return 0.;
#endif
  float g = N2(vec2(s * .0061, side * .21 + .4)).r * .6 + N2(vec2(s * .023, side * .37 + .1)).g * .4; return smoothstep(.12, .45, o) * smoothstep(3.0, 1.0, o) * smoothstep(.40, .62, g) + smoothstep(1.5, 4., o) * smoothstep(.62, .74, g) * .35; }
`,jM=yt+_d+`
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
  float edge = 1. - smoothstep(${(yr-3).toFixed(1)}, ${yr.toFixed(1)}, abs(d)), off = smoothstep(.05, .7, o);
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
}`,eb=yt+`
attribute vec4 aR; attribute vec2 aT; varying vec4 vR; varying vec3 vW, vN; varying vec2 vT; varying float vReal, vLf;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main() { vR = aR; vT = aT; vN = normal;
#ifdef IZ
  vSv = aSv;
#endif
 vLf = liftAt(position); vec3 p = warpP(position); vW = p; vReal = length(p - uCam); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,qm=`uniform sampler2D tShadow; uniform mat4 uShM; uniform vec4 uSh; // range of the shadow picture in metres, its width in metres, how dark, -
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
`,tb=yt+_d+Hm+`
uniform sampler2DArray tRoad; uniform sampler2D tAs, tCr, tCl, tGr, tSc; uniform float uHalf, uBias; uniform int uScene; uniform vec3 uAsp, uPaint;
varying vec3 vW, vN; varying vec2 vT; varying float vReal;
#ifdef IZ
varying float vSv;
${qm}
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
  ${Gm}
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
}`;function Md(i,e,t,n,s){let r=i.meta,a=r.cols,o=St,l=(Y,W,re,k,Q)=>{let te=new Sn(Y,W,re,k,Q);return te.minFilter=te.magFilter=o,te.needsUpdate=!0,te},c=Math.ceil((r.L+40)/yd),h=new Uint16Array(c*ha*2),g=Us.toHalfFloat;for(let Y=0;Y<c;Y++)for(let W=0;W<ha;W++){let[re,k]=i.tongueField(Y*yd,-cu+(W+.5)*cu*2/ha);h[(Y*ha+W)*2]=g(re),h[(Y*ha+W)*2+1]=g(k)}let d=new Sn(h,ha,c,Zn,en);d.minFilter=d.magFilter=Lt,d.needsUpdate=!0;let u=i.edge.length/2,p=1024,_=Math.ceil(u/p),f=new Float32Array(p*_*2);f.set(i.edge);let m=l(f,p,_,Zn,cn),x=(i.extra||{}).posts||[],b=new Float32Array(2048*2);for(let Y=0,W=0;Y<2048;Y++){let re=Y-47.5;for(;W<x.length&&x[W]<=re;)W++;b[Y*2]=W?x[W-1]:-1e4,b[Y*2+1]=W<x.length?x[W]:1e4}let M=l(b,2048,1,Zn,cn),T=[];{let Y=0,W=[];for(;Y<yr;){let k=Y<2.2?.275:(Y<5?.07:Y<8.5?.125:.25)*(Mn.grid>1?1.4:1);W.push(k),Y+=k}for(;W.length%8;)W.push(.25);Y=0,T.push(0);for(let k of W)Y+=k,T.push(Y);let re=yr/Y;for(let k=0;k<T.length;k++)T[k]*=re}let S=[...T.slice(1).reverse().map(Y=>-Y),...T],v=Y=>{let W=0;for(;W<a.length-2&&a[W+1]<Y;)W++;return W+Math.min(1,Math.max(0,(Y-a[W])/(a[W+1]-a[W])))},y=.8*Mn.grid,C=[[1.6,12.8,y/16,1],[12.8,32,y/8,2],[32,64,y/4,4],[64,128,y/2,8],[128,256,y,8]],w=[],P=[];C.forEach(([Y,W,re,k],Q)=>{let te=Math.round((W-Y)/re),ce=Q+1<C.length?C[Q+1][3]:k,ye=w.length/3,fe=[];for(let ae=0;ae<S.length;ae+=k)fe.push(ae);let Z=fe.length;for(let ae=0;ae<=te;ae++)for(let q of fe){let V=ae===te&&q%ce?q-q%ce:q;w.push(Y+ae*re,S[V],v(S[V]))}for(let ae=0;ae<te;ae++)for(let q=0;q<Z-1;q++){let V=ye+ae*Z+q;P.push(V,V+1,V+Z,V+1,V+Z+1,V+Z)}});let R=new Et;R.setAttribute("aG",new At(new Float32Array(w),3)),R.setAttribute("position",R.getAttribute("aG")),R.setIndex(new At(new Uint32Array(P),1));let E=256,I=new X(.6,.42,.28),F=Re.ASP,[H,O]=Re.windDir,z=Y=>Y.replaceAll(".98723",H.toFixed(4)).replaceAll(".15932",O.toFixed(4)),[N,K,D]=[jM,eb,rn?Cm(yt,_d,qm):tb].map(z);return{scenes:i.scenes.map((Y,W)=>{let re=new Float32Array(Y.n*4);for(let V=0;V<Y.n;V++)re.set([Y.px[V],Y.pz[V],Y.th[V],Y.yr[V]],V*4);let k={...e,tDrift:{value:d},uL:{value:r.L},uHalf:{value:i.half},uScene:{value:W},tRoad:{value:n},tAs:{value:t.asphalt},tCr:{value:t.crust},tCl:{value:t.clods},tGr:{value:t.grain},tSc:{value:t.scrub},uAsp:{value:new X(...F[W])},uPaint:{value:I}};if(Pn&&Object.assign(k,{tShadow:e.tShadow,uShM:e.uShM,uSh:e.uSh}),rn){let V=J=>({value:new et(...J)});Object.assign(k,au(r,s),{tRoad:{value:n.light},tRoadC:{value:n.colour},tFine:{value:n.fine},uRG:V(r.yol.g),uRCG:V(r.yrn.g),uHalf:{value:r.yol.half},uSeaY:{value:r.sea}})}if(xr){let V=new Sn(Y.sv,a.length,Y.n,fi,Tn);V.minFilter=V.magFilter=Lt,V.unpackAlignment=1,V.needsUpdate=!0,Object.assign(k,{tSun:{value:V},tPost:{value:M}})}let Q={value:0},te=new ht({vertexShader:N,fragmentShader:D,uniforms:{...k,uS0:Q,uPT:{value:new X(Y.s0,Y.step,Y.n)},tPath:{value:l(re,Y.n,1,Ln,cn)},tRel:{value:l(Y.rel,a.length,Y.n,fi,cn)},tEdge:{value:m}}}),ce=new ht({vertexShader:K,fragmentShader:D,uniforms:k}),ye=new wn,fe=new gt(R,te);fe.frustumCulled=!1,ye.add(fe);let Z=[a.map((V,J)=>[V,J]).filter(V=>Math.abs(V[0])<=yr),a.map((V,J)=>[V,J]).filter(V=>V[0]<=-yr),a.map((V,J)=>[V,J]).filter(V=>V[0]>=yr)].map((V,J)=>{let ee=V.length,ne=new Float32Array(Y.n*ee*3),xe=new Float32Array(Y.n*ee*4),we=new Float32Array(Y.n*ee*2),Ce=xr?new Float32Array(Y.n*ee):null,ke=[];for(let Qe=0;Qe<Y.n;Qe++){let Se=Y.s0+Qe*Y.step,nt=Y.th[Qe],[Ee,pt]=i.edges(Se);V.forEach(([Ve,Ge],U)=>{let A=Qe*ee+U;ne.set([Y.px[Qe]+Ve*Math.cos(nt),Y.yr[Qe]+Y.rel[Qe*a.length+Ge]+Y.bank(Se,Ve)-(J===0?.012:0),Y.pz[Qe]+Ve*Math.sin(nt)],A*3),xe.set([Se,Ve,Ee,pt],A*4),we.set([Math.cos(nt),Math.sin(nt)],A*2),Ce&&(Ce[A]=Y.sv[Qe*a.length+Ge]/255),Qe<Y.n-1&&U<ee-1&&ke.push(A,A+1,A+ee,A+1,A+ee+1,A+ee)})}let Ye=new Et;Ye.setAttribute("position",new At(ne,3)),Ye.setAttribute("aR",new At(xe,4)),Ye.setAttribute("aT",new At(we,2)),Ce&&Ye.setAttribute("aSv",new At(Ce,1)),Ye.setIndex(ke),Ye.computeVertexNormals();let G=new gt(Ye,ce);return G.frustumCulled=!1,ye.add(G),{me:G,row:(ee-1)*6}}),ae=(V,J,ee)=>{J=Math.min(Math.max(Math.floor(J),0),Y.n-1),ee=Math.min(Math.max(Math.ceil(ee),J),Y.n-1),V.me.geometry.setDrawRange(J*V.row,(ee-J)*V.row)};return{group:ye,update:(V,J)=>{Q.value=Math.floor(V/y)*y;let ee=ne=>(ne-Y.s0)/Y.step;ae(Z[0],ee(Q.value+E-.1),ee(V+J)),ae(Z[1],ee(V-6),ee(V+J)),ae(Z[2],ee(V-6),ee(V+J))},mats:[te,ce]}}),verts:w.length/3,tris:P.length/3}}var nb=yt+Ro+`varying vec2 vNdc; uniform mat4 uInv;
void main() { vec4 a = uInv * vec4(vNdc, 1., 1.); vec3 d = normalize(a.xyz / a.w - uCam);
#ifdef LIT
  gl_FragColor = vec4(skyCol(d), 0.);
#else
  float sq = 1. - exp(-uAtm.y * 4.); gl_FragColor = vec4(OUT(mix(skyCol(d), uSkyLow * 1.02, sat(sq))), 0.);
#endif
}`,ib=`#define PANO 1
`+yt.replace("uNoise, uPano","uNoise").replace(/vec3 atmos\([\s\S]*?\n}\n/g,"").replace(/vec3 FIN\(.*\n/g,"")+Ro+`varying vec2 vNdc;
void main() { float az = vNdc.x * PI, w = vNdc.y, el = sign(w) * w * w * PI * .5; vec3 d = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)); vec3 h = normalize(vec3(d.x, max(d.y, .03), d.z));
  gl_FragColor = vec4(skyCol(h), fbm(vec2(az * 1.4 - uTime * .35, d.y * 3. + uTime * .05))); }`,sb=`precision highp float; uniform sampler2D tP; uniform float uK; varying vec2 vNdc; const float PI = 3.14159265;
vec3 sky(vec3 d) { float el = asin(clamp(d.y, -1., 1.)), w = sign(el) * sqrt(abs(el) / (PI * .5)); vec3 c = texture2D(tP, vec2(atan(d.x, -d.z) / (2. * PI) + .5, w * .5 + .5)).rgb; ${Pn?"return c;":"return pow(max(c, 0.), vec3(2.2));"} }
void main() { float az = vNdc.x * PI, el = vNdc.y * PI * .5; vec3 n = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)), t = normalize(cross(vec3(0., 1., 0.), abs(n.y) > .999 ? vec3(1., 0., 0.) : n)), b = cross(n, t), s = vec3(0.); float w = 0.;
  for (int i = 0; i < 128; i++) { float u = (float(i) + .5) / 128., ph = float(i) * 2.3999632, c = pow(1. - u, 1. / (uK + 1.)), r = sqrt(max(0., 1. - c * c)); vec3 d = t * (r * cos(ph)) + b * (r * sin(ph)) + n * c; if (d.y > 0.) { s += sky(normalize(d)); w += 1.; } }
  gl_FragColor = w > 0. ? vec4(s / w, w / 128.) : vec4(sky(normalize(vec3(n.x, .02, n.z + 1e-4))), 0.); }`,bd=i=>`varying vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, ${i}, 1.); }`;async function rb(i,e){let t=await fs(Re.dir+"gok.json"),n=new Uint16Array(await qi(Re.dir+"gok.bin")),[s,r]=t.lo,[a,o]=t.dome,l=(u,p,_,f)=>{let m=new Uint16Array(_*f*4);for(let b=0;b<_*f;b++)m[b*4]=u[p+b*3],m[b*4+1]=u[p+b*3+1],m[b*4+2]=u[p+b*3+2],m[b*4+3]=15360;let x=new Sn(m,_,f,Ln,en);return x.minFilter=x.magFilter=Lt,x.needsUpdate=!0,x},c=l(n,0,s,r),h=l(n,s*r*3,a,o),g=new vn(await To(Re.dir+"gok.jpg"));h.wrapS=qn,g.flipY=!1,g.generateMipmaps=!0,g.minFilter=En,g.anisotropy=e,g.needsUpdate=!0;let d=Math.PI/180;Object.assign(i,{tSkyD:{value:g},tSkyLo:{value:c},tDome:{value:h},uSkyWin:{value:new et(t.win[2]*d,t.win[3]*d,t.win[4]*d,42)}})}async function Xm(i,e){Pn&&await rb(i,e);let t=new Et().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),n={value:new je},s=new gt(t,new ht({vertexShader:bd(".99999"),fragmentShader:nb,uniforms:{...i,uInv:n},depthWrite:!1,depthFunc:Cs}));s.frustumCulled=!1,s.renderOrder=4,s.onBeforeRender=(d,u,p)=>n.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse).invert();let{uPano:r,...a}=i,o=new zt(512,192,{type:en,minFilter:Lt,magFilter:Lt,wrapS:qn,depthBuffer:!1});r.value=o.texture;let l=new gt(t,new ht({vertexShader:bd("0."),fragmentShader:ib,uniforms:a,depthTest:!1,depthWrite:!1})),c=new kn,h=new Ti;l.frustumCulled=!1,c.add(l);let g=[[32,17,1,i.uIrr],[64,33,16,i.uGls]].map(([d,u,p,_])=>{let f=new zt(d,u,{type:en,minFilter:Lt,magFilter:Lt,wrapS:qn,depthBuffer:!1});return _.value=f.texture,{t:f,m:new ht({vertexShader:bd("0."),fragmentShader:sb,uniforms:{tP:{value:o.texture},uK:{value:p}},depthTest:!1,depthWrite:!1})}});return{mesh:s,update(d){let u=l.material;d.setRenderTarget(o),d.render(c,h);for(let{t:p,m:_}of g)l.material=_,d.setRenderTarget(p),d.render(c,h);l.material=u}}}var _r=3,ab="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",ob=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tC, tH, tD; uniform mat4 uM; uniform vec2 uIn, uOut, uJ; uniform float uReset;`+cd+`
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
}`,lb=yt+ua+ru+`
in vec2 vUv; out vec4 oC; uniform sampler2D tC, tD; uniform mat4 uIVP; uniform float uFr;
void main() {
  float z = textureLod(tD, vUv, 0.).r, a = textureLod(tC, vUv, 0.).a; vec4 q = uIVP * vec4(vec3(vUv, z) * 2. - 1., 1.); vec3 v = q.xyz / q.w - uCam; float D = length(v); v /= D; if (z >= 1.) D = 4000.;
  float hc = max(dot(uPlane.xyz, uCam) + uPlane.w, .05), he = (dot(uPlane.xyz, uCam + v * D) + uPlane.w) * (1. - a * smoothstep(420., 110., D)); // near ground follows the road's plane exactly; far land is wherever it is. Heights above the ground: of the camera, and where the ray ends (0 on the ground itself)
  hc += max(-he, 0.); he = max(he, 0.); // land that lies below the road (the lake plain) has its own layer hugging it: seen from higher above, through less of it
  float H = uFog.y, top = H * 9., t0 = 0., t1 = 1.; if (he > hc) t1 = min(1., (top - hc) / (he - hc)); else if (hc > top) t0 = min(1., (hc - top) / max(hc - he, 1e-4));
  float tau = 0.;
  if (t1 > t0) {
    float ha = mix(hc, he, t0), hb = mix(hc, he, t1), L = D * (t1 - t0), j = ign(gl_FragCoord.xy + uFr * 5.588), wa = exp(-ha / H), wb = exp(-hb / H), sum = 0.; bool slope = abs(hb - ha) > .02;
    const int N = ${Mn.fog};
    for (int i = 0; i < N; i++) { // more steps where the snow is densest
      float u = (float(i) + j) / float(N), h = slope ? -H * log(max(mix(wa, wb, u), 1e-5)) : ha, t = slope ? mix(t0, t1, (h - ha) / (hb - ha)) : mix(t0, t1, u);
      sum += streamers((uCam + v * (D * t)).xz, h, D * t); }
    float dense = sum / float(N) * (slope ? H * L / abs(hb - ha) * abs(wb - wa) : wa * L); tau = uFog.x * (dense + uFog.z * L * slab(ha, hb, H * 6.));
#ifdef LIT
    tau *= exp(-max(D * t1 - 40., 0.) / 90.); // on clear days the far plains lie still, and in the shade of the mountains: the films show no veil over them
#endif
  }
  float T = exp(-tau); oC = vec4(snowLight(v) * (1. - T), T);
}`,cb=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tC, tD, tF; uniform vec2 uLens;
float far(vec2 p) { return uLens.y / (textureLod(tD, p, 0.).r * 2. - 1. + uLens.x); }
void main() {
  vec2 n = vec2(textureSize(tF, 0)), p = vUv * n - .5, f = fract(p); ivec2 i = ivec2(floor(p)), hi = ivec2(n) - 1; vec4 c = textureLod(tC, vUv, 0.), s = vec4(0.); float z = far(vUv), w = 0.;
  for (int k = 0; k < 4; k++) { ivec2 o = ivec2(k & 1, k >> 1), t = clamp(i + o, ivec2(0), hi); float e = far((vec2(t) + .5) / n), g = (o.x == 1 ? f.x : 1. - f.x) * (o.y == 1 ? f.y : 1. - f.y) / (.04 + abs(e - z) / min(abs(e), abs(z))) + 1e-5; s += texelFetch(tF, t, 0) * g; w += g; }
  s /= w; oC = vec4(c.rgb * s.a + s.rgb, c.a);
}`,ub=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tT; uniform vec2 uPx; uniform float uFirst;

vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
vec3 tap(vec2 o) { vec3 c = texture(tT, vUv + o * uPx).rgb; if (uFirst > .5) { c = min(dec(c), vec3(40.)); c /= 1. + max(c.r, max(c.g, c.b)) * .04; } return c; }
void main() { oC = vec4((tap(vec2(-1., -1.)) + tap(vec2(1., -1.)) + tap(vec2(-1., 1.)) + tap(vec2(1., 1.))) * .25, 1.); } // 4 x 4 pixels into one`,Ym=`
  vec3 bl = vec3(0.); vec2 gp = 1. / vec2(textureSize(tBl, 0)), gr = vec2(cos(ga), sin(ga));
  for (int i = 0; i < 5; i++) { float lv = float(i) + .6, r = exp2(lv) * .55; vec2 o = gr * r * gp;
    bl += (textureLod(tBl, vUv + o, lv).rgb + textureLod(tBl, vUv - o, lv).rgb + textureLod(tBl, vUv + vec2(-o.y, o.x), lv).rgb + textureLod(tBl, vUv - vec2(-o.y, o.x), lv).rgb) * (.035 + .0075 * float(i)); }`,hb="precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tBl; void main() { float ga = .6;"+Ym+" oC = vec4(bl, 1.); }",db=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tT, tD, tS, tS2, tBl; uniform mat4 uM; uniform vec2 uOut, uSkFit, uSkFit2; uniform vec4 uBox, uBox2, uTone, uGhost; uniform vec3 uGrade; uniform float uShut, uFr, uSharp;
uniform sampler2D tO; uniform vec4 uBoxO[${_r}], uFitO[${_r}]; uniform vec2 uO[${_r}], uLens; uniform ivec2 uNO;   // the other riders: how solid and how far away; how many of them stand behind the skater, and how many there are
${ua}`+cd+`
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
${_n?"  vec3 bl = texture(tBl, vUv).rgb;":"  float ga = ign(gl_FragCoord.xy + uFr * 3.31) * 1.5708;"+Ym}
  c = mix(c, bl, uTone.z); float far = uLens.y / (z * 2. - 1. + uLens.x);
  for (int i = 0; i < uNO.x; i++) rider(i, c, bl, far);
  // the skater stands in front of most of that glow; after a fall his board is a picture of its own, in front of him or behind
  vec2 s = gl_FragCoord.xy - uBox.xy; if (s.x > 0. && s.y > 0. && s.x < uBox.z && s.y < uBox.w) { vec4 k = texture(tS, s * uSkFit); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  s = gl_FragCoord.xy - uBox2.xy; if (s.x > 0. && s.y > 0. && s.x < uBox2.z && s.y < uBox2.w) { vec4 k = texture(tS2, s * uSkFit2); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  for (int i = uNO.x; i < uNO.y; i++) rider(i, c, bl, far);

  if (uGhost.z > 0.) { vec2 g = (vUv - uGhost.xy) * vec2(uOut.x / uOut.y, 1.); float r = length(g); c += vec3(.10, .95, .50) * uGhost.z * (smoothstep(.0105, .0085, r) * .55 + .45 * exp(-r * r * 9000.)); } // the lens's own reflection of the sun
${Re.ootf?`  c *= pow(max(dot(c, vec3(.27, .67, .06)), 1e-4) / .45, ${Re.ootf.toFixed(2)}); // the film's own system gamma: what makes the phone's picture look crisp
`:""}  c *= uTone.x; vec3 over = max(c - uTone.y, 0.) / (1. - uTone.y); c = min(c, vec3(uTone.y)) + (1. - uTone.y) * (1. - exp(-over));   // exposure, and a soft shoulder instead of clipping
  c = pow(c, vec3(1. / 2.2));
  vec2 w = vUv - .5; c *= 1. - dot(w, w) * uGrade.z; float L = dot(c, vec3(.3, .59, .11)); c = mix(vec3(L), c, uGrade.x); c = mix(c, c * c * (3. - 2. * c), uGrade.y);
  c += (h1(gl_FragCoord.xy + fract(uFr * .137) * 91.) - .5) * .014; oC = vec4(c, 1.);
}`;function Zm(i,e){let t=new Et().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),n=new gt(t),s=new kn,r=new Ti;n.frustumCulled=!1,s.add(n);let a=()=>new Le,o=k=>({value:k}),l=(k,Q)=>new ht({glslVersion:pi,vertexShader:ab,fragmentShader:k,uniforms:Q,depthTest:!1,depthWrite:!1}),c=l(ob,{tC:o(null),tH:o(null),tD:o(null),uM:o(new je),uIn:o(a()),uOut:o(a()),uJ:o(a()),uReset:o(1)}),h=l(db,{tT:o(null),tD:o(null),tS:o(null),tS2:o(null),tBl:o(null),uM:o(new je),uOut:o(a()),uSkFit:o(a()),uSkFit2:o(a()),uBox:o(new et),uBox2:o(new et),uTone:o(new et(Re.exposure,Re.knee,Re.bloom,0)),uGhost:o(new et),uGrade:o(new X(...Re.grade)),uShut:o(.5),uFr:o(0),uSharp:o(.22),tO:o(null),uBoxO:o(Array.from({length:_r},()=>new et)),uFitO:o(Array.from({length:_r},()=>new et)),uO:o(Array.from({length:_r},a)),uLens:o(a()),uNO:o(a())}),g={tC:o(null),tD:o(null),uIVP:o(new je),uFr:o(0)},d=l(lb,{...e,...g}),u=l(cb,{tC:g.tC,tD:g.tD,tF:o(null),uLens:o(a())}),p=_n?l(hb,{tBl:o(null)}):null,_=l(ub,{tT:o(null),uPx:o(a()),uFirst:o(1)}),f={minFilter:Lt,magFilter:Lt,type:en,generateMipmaps:!1},m=1,x=1,b=1,M,T,S,v=[],y=null,C=null,w=[],P=null,R=0,E=0,I=0,F=!0,H=new je,O=new je,z=new je,N=new et,K=(k,Q)=>{let te=1,ce=0;for(;k>0;)te/=Q,ce+=te*(k%Q),k=Math.floor(k/Q);return ce},D=(k,Q)=>{n.material=k,i.setRenderTarget(Q),Q&&i.clear(!0,!1,!1),i.render(s,r)};function j(k,Q,te){let ce=9,ye=9,fe=-9,Z=-9,ae=0;for(let q of k){if(N.set(q.x,q.y,q.z,1).applyMatrix4(H),ae+=N.w/k.length,N.w<.15)continue;let V=N.w,J=q.w*te[0]/V,ee=q.w*te[5]/V;ce=Math.min(ce,N.x/V-J),fe=Math.max(fe,N.x/V+J),ye=Math.min(ye,N.y/V-ee),Z=Math.max(Z,N.y/V+ee)}return{x0:Math.max(0,Math.floor((ce*.5+.5)*m)-8),y0:Math.max(0,Math.floor((ye*.5+.5)*x)-8),x1:Math.min(m,Math.ceil((fe*.5+.5)*m)+8),y1:Math.min(x,Math.ceil((Z*.5+.5)*x)+8),w:ae}}function Y(k,Q,{x0:te,y0:ce,x1:ye,y1:fe},Z,ae,q,V=0,J=Z.width){let ee=ye-te,ne=fe-ce;if(ee<=0||ne<=0)return ae.set(0,0,0,0);let xe=Math.min(1,J/ee,Z.height/ne),we=Math.min(J,Math.ceil(ee*xe)),Ce=Math.min(Z.height,Math.ceil(ne*xe));Q.setViewOffset(m*xe,x*xe,te*xe,x*xe-ce*xe-Ce,we,Ce),Z.viewport.set(V,0,we,Ce),Z.scissor.set(V,0,we,Ce),Z.scissorTest=!0,i.setRenderTarget(Z),i.setClearColor(0,0),i.clear(),i.render(k,Q),Q.clearViewOffset(),ae.set(te,ce,ee,ne),q.set(xe/Z.width,xe/Z.height,V/Z.width,0)}function W(k){R=k,P?.dispose(),E=Math.min(m,Math.ceil(x*.46)),P=k?new zt(E*k,Math.ceil(x*.46),{...f,samples:4}):null}let re={get scale(){return b},get width(){return m},get height(){return x},get inner(){return[M.width,M.height]},final:h,gather:c,snow:d,off:{fog:!1,glow:!1},resize(k,Q,te){m=k,x=Q;for(let ce of v)ce.dispose();y?.dispose(),C?.dispose();for(let ce of w)ce.dispose();v=[0,1].map(()=>new zt(m,x,{...f,depthBuffer:!1})),y=new zt(Math.ceil(m/4),Math.ceil(x/4),{...f,depthBuffer:!1,generateMipmaps:!0,minFilter:En}),C=p?new zt(y.width,y.height,{...f,depthBuffer:!1}):null,w=[[.64,.7],[.3,.2]].map(([ce,ye])=>new zt(Math.min(m,Math.ceil(x*ce)),Math.ceil(x*ye),{...f,samples:4})),W(R),F=!0,re.setScale(te??b)},riders(k){k!==R&&W(Math.min(k,_r))},setScale(k){b=k,M?.dispose(),S?.dispose(),T?.dispose();let Q=Math.max(16,Math.round(m*b)),te=Math.max(16,Math.round(x*b));M=new zt(Q,te,f),M.depthTexture=new ii(Q,te,cn),S=new zt(Q,te,{...f,minFilter:St,magFilter:St,depthBuffer:!1}),T=new zt(Math.ceil(Q/2),Math.ceil(te/2),{...f,minFilter:St,magFilter:St,depthBuffer:!1})},cut(){F=!0},render({cam:k,dt:Q,shutter:te,worldScene:ce,skater:ye,others:fe=[],overlay:Z,sunAt:ae,rehearse:q}){k.updateMatrixWorld(),H.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),O.copy(H).invert(),F&&z.copy(H),I++;let V=M.width,J=M.height,ee=Math.max(8,Math.min(32,Math.round(8/(b*b)))),ne=I%ee+1,xe=K(ne,2)-.5,we=K(ne,3)-.5,Ce=k.projectionMatrix.elements,ke=Ce[8],Ye=Ce[9];Ce[8]=ke-2*xe/V,Ce[9]=Ye-2*we/J,i.setRenderTarget(M),i.setClearColor(0,0),i.clear(),i.render(ce,k);let G=!re.off.fog&&e.uFog.value.x>.002;G&&(g.uIVP.value.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse).invert(),g.tC.value=M.texture,g.tD.value=M.depthTexture,g.uFr.value=I%1024,e.uPix.value=2/Ce[5]/T.height,D(d,T),u.uniforms.tF.value=T.texture,u.uniforms.uLens.value.set(Ce[10],Ce[14]),D(u,S)),Ce[8]=ke,Ce[9]=Ye;let Qe=c.uniforms,Se=h.uniforms,nt=v[I&1],Ee=v[1-(I&1)];Qe.tC.value=(G?S:M).texture,Qe.tD.value=M.depthTexture,Qe.tH.value=Ee.texture,Qe.uM.value.multiplyMatrices(z,O),Qe.uIn.value.set(V,J),Qe.uOut.value.set(m,x),Qe.uJ.value.set(xe,we),Qe.uReset.value=F?1:0,D(c,nt),re.off.glow||(_.uniforms.tT.value=nt.texture,_.uniforms.uPx.value.set(1/m,1/x),D(_,y),p&&(p.uniforms.tBl.value=y.texture,D(p,C)));let[pt,Ve]=ye.parts.map(pe=>j(pe.balls,k,Ce)),Ge={x0:Math.min(pt.x0,Ve.x0),y0:Math.min(pt.y0,Ve.y0),x1:Math.max(pt.x1,Ve.x1),y1:Math.max(pt.y1,Ve.y1)},U=q||ye.loose&&Math.min(w[0].width/(Ge.x1-Ge.x0),w[0].height/(Ge.y1-Ge.y0))<.85,A=ye.mesh.geometry;if(Se.uBox2.value.set(0,0,0,0),Se.tS.value=Se.tS2.value=w[0].texture,!U)Y(ye.scene,k,Ge,w[0],Se.uBox.value,Se.uSkFit.value);else{let pe=Ve.w<pt.w;ye.parts.forEach((ge,Te)=>{let Ae=pe===(Te===1);A.setDrawRange(ge.from,ge.count),Y(ye.scene,k,Te?Ve:pt,w[Te],(Ae?Se.uBox2:Se.uBox).value,(Ae?Se.uSkFit2:Se.uSkFit).value),(Ae?Se.tS2:Se.tS).value=w[Te].texture}),A.setDrawRange(0,1/0)}let ie=P?fe.filter(pe=>pe.alpha>.01).slice(0,R).map(pe=>({q:pe,b:j(pe.balls,k,Ce)})).filter(({b:pe})=>pe.w>.5&&pe.x1>pe.x0&&pe.y1>pe.y0).sort((pe,ge)=>ge.b.w-pe.b.w):[];ie.forEach(({q:pe,b:ge},Te)=>{Y(pe.scene,k,ge,P,Se.uBoxO.value[Te],Se.uFitO.value[Te],Te*E,E),Se.uO.value[Te].set(pe.alpha,ge.w)}),Se.uNO.value.set(ie.filter(({b:pe})=>pe.w>=pt.w).length,ie.length),Se.uLens.value.set(Ce[10],Ce[14]),Se.tO.value=P?.texture||w[0].texture,Se.tT.value=nt.texture,Se.tD.value=M.depthTexture,Se.tBl.value=(C||y).texture,Se.uM.value.copy(Qe.uM.value),Se.uOut.value.set(m,x),Se.uShut.value=Q>0&&!F?Math.min(1,te/Q):0,Se.uFr.value=I%1024,ae?Se.uGhost.value.set(1-ae.x,1-ae.y,ae.z,0):Se.uGhost.value.z=0,D(h,null),Z&&i.render(Z,k),z.copy(H),F=!1}};return re}var mi=_n?[[.45,.6],[.55,.6],[.65,.6],[.75,.62],[.87,.65],[1,.68],[1,.8]]:[[.5,.6],[.6,.6],[.75,.6],[1,.5],[1,.6],[1,.7],[1,.78],[1,.88],[1,1]],Km=3,Jm=_n?3:6,fb=864e5,$m=i=>mi[i][0]**2*(4.5+3.9*mi[i][1]**2);function Qm(i,e,t){let n=i.getContext(),s=n.getExtension("EXT_disjoint_timer_query_webgl2"),r=[],a=[],o=[],l=null,c=Jm,h=0,g=60,d=0,u=0,p=0,_=!1,f=!1,m=0,x=mi.length,b=0,M=0,T=0,S=y=>{M=y>c?360:0,c=y,g=40,d=u=m=0,a.length=0,e(...mi[y])},v=()=>{x=c,T=M>0?T+1:1,c>(p<13&&!_?Km:0)?S(c-1):!_&&(p<13||_n)&&(_=!0,x=mi.length,b=T=0,S(Jm+1))};return{get info(){return{level:c,scale:mi[c],gpu:+d.toFixed(2),refresh:+p.toFixed(2),half:_,timer:!!s}},get now(){return mi[c]},measure(y){o.length=0,h=y},measuring(y){if(!h)return!1;if(o.push(y)<=h)return!0;let C=o.slice(1).sort((w,P)=>w-P)[h/3|0];return h=0,g=Math.max(g,20),C>45||Math.abs(C-p)<p*.15||(p=Math.max(4,C),_=_n&&C<13,x=mi.length,b=T=a.length=0,t?.()),!1},skip(){return _&&(f=!f)},begin(){s&&!l&&r.length<4&&(l=n.createQuery(),n.beginQuery(s.TIME_ELAPSED_EXT,l))},end(){l&&(n.endQuery(s.TIME_ELAPSED_EXT),r.push(l),l=null)},update(y,C){if(s)for(;r.length&&n.getQueryParameter(r[0],n.QUERY_RESULT_AVAILABLE);){let H=r.shift();if(!n.getParameter(s.GPU_DISJOINT_EXT)){let O=n.getQueryParameter(H,n.QUERY_RESULT)/1e6;d=u?d+(O-d)*.06:O,u++}n.deleteQuery(H)}if(_&&!f)return;if(g>0){g--;return}if(!p||y<3||y>120)return;let w=p*(_?2:1);a.push(y>w*1.45),a.length>300&&a.shift();let P=a.length,R=0,E=0;for(let H=0;H<P;H++)a[H]&&(E++,H>=P-60&&R++);if(m=R<2?m+1:0,M>0&&--M===0&&(b=T=0,x=mi.length),P>40&&R>7||P>=300&&E>5||M>0&&P>24&&R>3){v();return}if(c>=mi.length-1||m<90)return;let I=s&&u>20&&d*$m(c+1)/$m(c)<w*.7,F=C&&m>150&&b<5||m>360&&b<9;(I||F)&&(c+1<x||m>1500*Math.min(4,T))&&(I||b++,S(c+1))},get state(){return{level:c,half:_,hz:p?Math.round(1e3/p):0,at:Date.now()}},restore(y){return!p||!y||!(y.level>=0&&y.level<mi.length)||Math.abs(y.hz-1e3/p)>6||(_=p<13?!!y.half||_n:!!y.half&&_n&&Date.now()-y.at<fb,!_&&p<13&&y.level<Km)?!1:(x=mi.length,b=T=0,S(y.level),M=360,!0)},pause(){a.length=0,g=Math.max(g,40),m=0}}}var Mr=X,jm=()=>{let i=new hr;return i.setAttribute("position",new mt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i},pb=()=>new Et().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),uu={transparent:!0,depthWrite:!1,depthTest:!1,blending:ia,blendSrc:sa,blendDst:pr,side:jt},mb=yt+`
attribute vec4 aB; uniform vec3 uRel, uBox, uFlow; uniform float uShut, uAsp, uCount; varying float vA, vS; varying vec2 vQ;
void main() {
  vec3 p = mod(aB.xyz * uBox + uFlow - uCam, uBox) - uBox * .5; p.z -= uBox.z * .36; p.y += 1.2;
  vec3 w0 = uCam + p; w0.xy += vec2(sin(uTime * 1.7 + aB.w * 40.), cos(uTime * 1.3 + aB.w * 23.)) * .12; vec3 w1 = w0 - uRel * uShut;
  vec4 a = projectionMatrix * viewMatrix * vec4(w0, 1.), b = projectionMatrix * viewMatrix * vec4(w1, 1.);
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), dir = B - A; float L = length(dir); dir = L > 1e-5 ? dir / L : vec2(1., 0.); vec2 nn = vec2(-dir.y, dir.x);
  float D = length(p), r = (.0036 + .0034 * aB.w) * 1.7 / max(D, 1.2) * 2.2; r = max(r, .0010); vec2 q = position.xy, o = (q.x > 0. ? B : A) + dir * q.x * r + nn * q.y * r; vQ = q; vS = L / r;
  vA = smoothstep(uBox.z * .8, uBox.z * .3, D) * smoothstep(1.4, 3.2, D) * (.35 + .65 * aB.w) * clamp(r * 2.4 / (L + r * 2.), .10, 1.);
  if (a.w < .3 || b.w < .3 || float(gl_InstanceID) > uCount) vA = 0.; gl_Position = vec4(vA > 0. ? o / vec2(uAsp, 1.) : vec2(9.), 0., 1.); }`,gb=`precision highp float; varying float vA, vS; varying vec2 vQ; uniform vec3 uSkyLow;
void main() { float a = vA * smoothstep(1., .15, abs(vQ.y)) * smoothstep(1., .55, abs(vQ.x)); gl_FragColor = vec4(mix(uSkyLow, vec3(1.), .72) * a, a); }`,vb=yt+`
attribute vec4 aP, aV, aS; uniform vec3 uCamV; uniform float uShut, uAsp; varying vec2 vQ; varying float vA, vK, vR, vH;
void main() {
  vQ = position.xy; vA = aV.w; vK = aS.x; vR = aS.y; vH = aS.z; float D = length(aP.xyz - uCam);
  vec4 a = projectionMatrix * viewMatrix * vec4(aP.xyz, 1.), b = projectionMatrix * viewMatrix * vec4(aP.xyz - (aV.xyz - uCamV) * uShut, 1.);
  if (vA <= 0. || a.w < .35 || b.w < .35) { gl_Position = vec4(9., 9., 0., 1.); return; }
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), m = (A + B) * .5, d = B - A; float L = length(d); d = L > 1e-5 ? d / L : vec2(1., 0.);
  float r = aP.w * projectionMatrix[1][1] / a.w; vA *= smoothstep(.5, 1.7, D) * r / (r + L * mix(.35, .8, vK));
  vec2 o = m + d * position.x * (r + L * .5) + vec2(-d.y, d.x) * position.y * r; gl_Position = vec4(o / vec2(uAsp, 1.), 0., 1.); }`,xb=yt+`
varying vec2 vQ; varying float vA, vK, vR, vH; uniform vec3 uCol;
void main() {
  float r = dot(vQ, vQ); if (r > 1.) discard; float a;
  if (vK > .5) a = smoothstep(1., .35, r);
  else { float c = cos(vR * 6.28), s = sin(vR * 6.28); vec2 q = mat2(c, -s, s, c) * vQ; float n = N2(q * .11 + vR).r * .55 + N2(q * .27 + vR * 1.7).g * .30 + N2(q * .7 + vR * 2.3).b * .15; a = (1. - r) * (1. - r) * smoothstep(.22, .72, n + (1. - r) * .22); }
  a *= vA; vec3 col = uCol * mix(.90, 1.06, smoothstep(-.7, .8, vQ.y * .5 + vH)); gl_FragColor = vec4(min(col, 1.) * a, a); }`,yb="varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",_b=yt+`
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
  gl_FragColor = vec4(min(c, 1.) * a, a); }`,Mb=yt+"attribute vec2 aE; varying vec2 vE; varying vec3 vW; void main() { vE = aE; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",bb=yt+`varying vec2 vE; varying vec3 vW;
void main() { float x = abs(vE.x), n = N2(vW.xz * vec2(1.9, 1.7)).b, m = N2(vW.xz * .43 + .3).g, deep = smoothstep(.75, .25, x + (n - .5) * .5) * smoothstep(.15, .65, m + n * .4), rim = smoothstep(.55, .80, x) * smoothstep(1., .85, x) * n * .55; float a = vE.y * max(deep * .52, rim);
  
#ifdef LIT
  gl_FragColor = vec4(mix((uSkyC + uSunC * uSun.y * uSunK) * 1.12, uSkyC * .85, step(rim, deep)) * a, a);
#else
  gl_FragColor = vec4(OUT(mix(uNearSnow * 1.12, uNearSnow * vec3(.66, .73, .82), step(rim, deep))) * a, a);
#endif
}`,hu=4,da=80,wb=.07;function e0(i,e){let t=new kn,n=2600,s=jm();s.setAttribute("aB",new zi(new Float32Array(n*4).map(()=>Math.random()),4)),s.instanceCount=n;let r=new ht({vertexShader:mb,fragmentShader:gb,uniforms:{...e,uRel:{value:new Mr},uFlow:{value:new Mr},uBox:{value:new Mr(26,11,30)},uShut:{value:1/60},uAsp:{value:1},uCount:{value:300}},...uu}),a=new gt(s,r);a.frustumCulled=!1,a.renderOrder=2,t.add(a);let o=900,l=jm(),c=I=>{let F=new zi(new Float32Array(o*4),4);return F.setUsage(_o),l.setAttribute(I,F),F},h=c("aP"),g=c("aV"),d=c("aS");l.instanceCount=0;let u=new ht({vertexShader:vb,fragmentShader:xb,uniforms:{...e,uCamV:{value:new Mr},uShut:{value:1/90},uAsp:{value:1},uCol:{value:new Mr}},...uu}),p=new gt(l,u);p.frustumCulled=!1,p.renderOrder=1,t.add(p);let _=new ht({vertexShader:yb,fragmentShader:_b,uniforms:{...e,uK:{value:0},uAsp:{value:1},uCol:u.uniforms.uCol},...uu}),f=new gt(pb(),_);f.frustumCulled=!1,f.renderOrder=3,f.visible=!1,t.add(f);let m=Array.from({length:o},()=>({x:new Mr,v:new Mr,l:0,m:1,r:.1,g:1,a:0,k:0,q:0,h:0})),x=0;function b(I,F,H,O){let z=O.path(H.s).th+H.phi,N=Math.sin(z),K=Math.cos(z),D=Math.min(1,Math.abs(H.slip)*2.2+H.brake*.9+H.deep*.7+F*.3);for(let j=0;j<I*2;j++){let Y=m[x=(x+1)%o],W=Math.random()<.34,re=Math.random()<.4?.36:-.38,k=Math.random()<.5?-.1:.1;O.at(H.s,H.d,.02,Y.x),Y.x.x+=N*re+K*k,Y.x.z+=-K*re+N*k;let Q=(Math.sign(k)*(.5+Math.random()*1.1)-H.slip*6.5)*(.5+D)+(Math.random()-.5)*F*2.4,te=H.v*(.3+Math.random()*.42),ce=(.35+Math.random()*(W?2.2:1.3))*(.5+D*.9);Y.v.set(N*te+K*Q,ce,-K*te+N*Q),Y.k=W?1:0,Y.q=Math.random(),Y.h=Math.random()-.3,Y.m=Y.l=W?.3+Math.random()*.35:.45+Math.random()*.75+F*.1,Y.r=W?.003+Math.random()*Math.random()*.011:.05+Math.random()*.09,Y.g=W?0:.22+D*.55,Y.a=W?.95:(.13+Math.random()*.2)*(.45+.75*D)*(F?.62:1)}}function M(I,F,H,O,z){if(!F.length)return;let N=Math.hypot(H.x,H.z);for(let K=0;K<I;K++){let D=m[x=(x+1)%o],j=F[Math.floor(Math.random()*F.length)],Y=Math.random()<.6,W=Math.random()*6.283,re=(.3+Math.random())*(.5+N*.07+O*1.3),k=.25+Math.random()*.5;D.x.set(j.x+(Math.random()-.5)*.3,j.y+.03,j.z+(Math.random()-.5)*.3),D.v.set(H.x*k+Math.cos(W)*re,(.4+Math.random()*(Y?2:1.2))*(.45+N*.045+O*.8),H.z*k+Math.sin(W)*re),D.k=Y?1:0,D.q=Math.random(),D.h=Math.random()-.3,D.m=D.l=Y?.3+Math.random()*.45:.5+Math.random()*.8+O*.25,D.r=Y?.003+Math.random()*Math.random()*.014:.06+Math.random()*.12,D.g=Y?0:.28+O*.3+N*.015,D.a=Y?.95:(.07+Math.random()*.15)*(.45+.6*z)}}function T(I,F){f.visible=I>.004,_.uniforms.uK.value=F?I:-I}function S(I,F,H,O,z){let N=F.aspect;r.uniforms.uAsp.value=u.uniforms.uAsp.value=_.uniforms.uAsp.value=N,r.uniforms.uCount.value=Math.min(n,z),I>0&&r.uniforms.uFlow.value.addScaledVector(O,I),r.uniforms.uRel.value.copy(O).sub(H),u.uniforms.uCamV.value.copy(H),u.uniforms.uCol.value.copy(e.uNearSnow.value).multiplyScalar(1.15);let K=0;for(let D of m){if(D.l<=0||(D.l-=I,D.l<=0))continue;let j=1-D.l/D.m;if(D.k)D.v.y-=9.8*I,D.v.multiplyScalar(1-.9*I);else{let Y=Math.min(1,3.4*I);D.v.x+=(O.x*.35-D.v.x)*Y,D.v.z-=D.v.z*Y*.8,D.v.y+=(.1-D.v.y)*Y*.7}D.x.addScaledVector(D.v,I),h.array.set([D.x.x,D.x.y,D.x.z,D.r+D.g*Math.sqrt(j)],K*4),g.array.set([D.v.x,D.v.y,D.v.z,D.a*(D.k?1-j*j:(1-j)*(1-j)*Math.min(1,j*14))],K*4),d.array.set([D.k,D.q,D.h,0],K*4),K++}l.instanceCount=K,p.visible=K>0,h.needsUpdate=g.needsUpdate=d.needsUpdate=!0}let v=new Et,y=new At(new Float32Array(hu*da*6),3),C=new At(new Float32Array(hu*da*4),2),w=[];y.setUsage(_o),C.setUsage(_o);for(let I=0;I<hu;I++)for(let F=0;F<da-1;F++){let H=(I*da+F)*2;w.push(H,H+1,H+2,H+1,H+3,H+2)}v.setAttribute("position",y),v.setAttribute("aE",C),v.setIndex(w);let P=new gt(v,new ht({vertexShader:Mb,fragmentShader:bb,uniforms:e,...uu}));P.frustumCulled=!1,P.renderOrder=4.3;let R=Array.from({length:hu},()=>[]);function E(I,F){let H=0;I.forEach((O,z)=>{let N=R[z],K=N[1];(!K||Math.hypot(O.x-K.x,O.z-K.z)>wb)&&(K&&Math.hypot(O.x-K.x,O.z-K.z)>2.5&&(N.length=0),N.unshift({x:O.x,y:O.y,z:O.z,a:0}),N.length>da&&N.pop()),N[0].x=O.x,N[0].y=O.y,N[0].z=O.z,N[0].a=F[z];for(let D=0;D<da;D++,H++){let j=N[Math.min(D,N.length-1)],Y=N[Math.min(D+1,N.length-1)],W=N[Math.max(0,Math.min(D,N.length-1)-1)],re=W.x-Y.x,k=W.z-Y.z,Q=Math.hypot(re,k)||1,te=.03;re*=te/Q,k*=te/Q;let ce=D<N.length?j.a*Math.min(1,(N.length-1-D)/12):0;y.array.set([j.x-k,j.y+.012,j.z+re,j.x+k,j.y+.012,j.z-re],H*6),C.array.set([-1,ce,1,ce],H*4)}}),y.needsUpdate=C.needsUpdate=!0}return{overlay:t,tracks:P,roll:E,emit:b,scrape:M,veil:T,update:S,clear(){for(let I of m)I.l=0;for(let I of R)I.length=0}}}var tn=(i,e,t)=>new X(i,e,t),oi=Math.PI/180;var n0=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),Ed=(i,e=0,t=0)=>new ft().setFromEuler(new fn(e*oi,i*oi,t*oi,"YXZ")),wd=(i,e=0,t=0)=>new ft().setFromAxisAngle(tn(0,0,1),-t*oi).multiply(Ed(i,e,0)),It=21.8,du=(i,e,t,n)=>{let s=Math.cos(i*oi),r=Math.sin(i*oi);return[e*s-t*r,It,e*r+t*s,n-i,0]},fu={ride:{hip:[-6,75,10],P:[126,36,0],C:[156,57,0],H:[175,12,0],fL:[-3,It,-25,130,0],fR:[-5,It,23,98,0],k:[-26,18],hL:[-32,-42,-24],hR:[32,-44,-4],e:[22,-34],c:.4},cross:{hip:[-4,82,6],P:[128,26,0],C:[158,42,0],H:[176,8,0],fL:[-3,It,-25,129,0],fR:[-5,It,23,97,0],k:[-26,20],hL:[-47,-30,-24],hR:[45,-33,6],e:[8,-22],c:.32},stand:{hip:[7,86,6],P:[150,6,-3],C:[163,10,3],H:[181,4,-2],fL:[-3,It,-20,150,0],fR:[22,10.2,14,146,0],k:[-24,-6],hL:[-26,-42,-15],hR:[25,-45,-7],e:[10,-20],c:.6},tuck:{hip:[-2,80,21],P:[158,72,0],C:[172,92,0],H:[180,40,0],fL:[-1,It,-20,151,0],fR:[1,It+6,14,158,34],k:[-12,-8],hL:[-7,7,33],hR:[8,10,35],e:[84,-86],c:.5},carveR:{hip:[30,71,5],P:[120,26,26],C:[156,44,33],H:[170,10,12],fL:[-3,It,-25,128,0],fR:[-5,It,23,97,0],k:[-24,-20],hL:[-55,-3,-16],hR:[34,-48,-10],e:[-14,-34],c:.25},carveL:{hip:[-37,60,10],P:[128,34,-22],C:[160,50,-30],H:[186,10,-10],fL:[-3,It,-25,128,0],fR:[-5,It,23,98,0],k:[-34,24],hL:[-42,-40,12],hR:[52,-10,-26],e:[14,-8],c:.25},lowR:{hip:[36,46,4],P:[118,16,33],C:[162,40,44],H:[162,2,12],fL:[-3,It,-26,124,0],fR:[-5,It,24,94,0],k:[-45,-32],hL:[-50,12,-14],hR:[92,6,-3,"w"],e:[-22,-46],c:.14,gR:[.55,0,.8]},lowL:{hip:[-52,36,11],P:[126,34,-35],C:[166,40,-47],H:[194,4,-10],fL:[-3,It,-26,124,0],fR:[-5,It,24,94,0],k:[-18,40],hL:[-92,6,-2,"w"],hR:[53,8,-20],e:[-10,-8],c:.14,gL:[-.5,0,.85]},driftR:{hip:[39,45,4],P:[112,16,34],C:[164,40,44],H:[171,2,12],fL:du(38,-3,-26,126),fR:du(38,-5,24,96),k:[-45,-20],hL:[-48,16,-16],hR:[96,6,-1,"w"],e:[-22,-46],c:.14,board:[38,0],gR:[.45,0,.9]},driftL:{hip:[-52,37,9],P:[134,34,-34],C:[170,40,-47],H:[189,4,-10],fL:du(-38,-3,-26,126),fR:du(-38,-5,24,96),k:[-18,40],hL:[-93,6,0,"w"],hR:[53,9,-20],e:[-10,-8],c:.14,board:[-38,0],gL:[-.4,0,.9]},slide:{hip:[-40,37,14],P:[148,34,-30],C:[174,42,-50],H:[184,2,-8],fL:[27,It,-8,168,0],fR:[-18,It,4,176,0],k:[33,-45],hL:[-88,6,6,"w"],hR:[56,14,-14],e:[18,-30],c:.08,board:[62,6],gL:[-.35,0,.9]},push0:{hip:[1,78,-6],P:[172,20,2],C:[176,26,0],H:[180,6,0],fL:[-2,It,-20,172,0],fR:[21,12,-30,176,-8],k:[-8,1],hL:[-26,-34,-26],hR:[30,-34,16],e:[17,-40],c:.5},push1:{hip:[3,74,-4],P:[174,24,3],C:[174,28,0],H:[180,6,0],fL:[-2,It,-20,172,0],fR:[22,10.2,6,176,4],k:[-7,6],hL:[-28,-38,-8],hR:[30,-38,-8],e:[20,-30],c:.5},push2:{hip:[1,75,-8],P:[178,32,2],C:[170,36,0],H:[180,8,0],fL:[-2,It,-20,172,0],fR:[21,20,52,176,48],k:[-1,15],hL:[-28,-30,20],hR:[26,-30,-30],e:[32,-21],c:.5},push3:{hip:[0,77,-8],P:[178,28,0],C:[173,32,0],H:[180,8,0],fL:[-2,It,-20,172,0],fR:[19,38,40,176,62],k:[-2,27],hL:[-28,-34,4],hR:[27,-34,-16],e:[23,-26],c:.5},half:{hip:[-4,78,14],P:[142,50,0],C:[162,70,0],H:[177,24,0],fL:[-2,It,-22,141,0],fR:[-2,It+2.4,19,128,13],k:[-20,6],hL:[-36,-16,22],hR:[36,-14,28],e:[46,-52],c:.42},halfR:{hip:[17,72,13],P:[138,44,17],C:[160,62,23],H:[170,18,9],fL:[-2,It,-22,141,0],fR:[-2,It+2.4,19,128,13],k:[-22,-8],hL:[-50,-8,6],hR:[38,-36,14],e:[18,-44],c:.36},halfL:{hip:[-23,70,14],P:[144,46,-16],C:[164,64,-20],H:[186,18,-8],fL:[-2,It,-22,141,0],fR:[-2,It+2.4,19,128,13],k:[-25,8],hL:[-42,-30,16],hR:[50,-20,2],e:[32,-42],c:.36},tuckR:{hip:[17,75,20],P:[152,70,15],C:[165,89,20],H:[173,40,8],fL:[-1,It,-20,151,0],fR:[1,It+6,14,158,34],k:[-14,-9],hL:[-5,8,33],hR:[10,8,35],e:[84,-80],c:.5},tuckL:{hip:[-22,74,20],P:[166,70,-15],C:[183,89,-19],H:[189,40,-8],fL:[-1,It,-20,151,0],fR:[1,It+6,14,158,34],k:[-16,-12],hL:[-12,5,33],hR:[5,9,35],e:[78,-82],c:.5}},li=Object.keys(fu);var gi=li.map(i=>{let e=fu[i],t=e.board||[0,0];return{hip:tn(...e.hip),P:wd(...e.P),C:wd(...e.C),H:wd(...e.H),fL:tn(...e.fL),fR:tn(...e.fR),qL:Ed(e.fL[3],e.fL[4]),qR:Ed(e.fR[3],e.fR[4]),k:e.k,e:e.e,r:e.r||[0,0],hL:tn(...e.hL),hR:tn(...e.hR),gL:e.gL&&tn(...e.gL).normalize(),gR:e.gR&&tn(...e.gR).normalize(),wL:e.hL[3]==="w"?1:0,wR:e.hR[3]==="w"?1:0,c:e.c,by:t[0],br:t[1],on:[e.fL,e.fR].map(n=>n[1]>=It-1&&n[1]<=It+7?1:0)}});function Sd(i,e){let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=new X().crossVectors(n,t);return new je().makeBasis(t,s,n)}function i0(i){let e=i.map(D=>tn(D.w[12],D.w[13],D.w[14])),t=i.map(D=>D.p),n=Object.fromEntries(i.map((D,j)=>[D.n.replace("Bip01_",""),j])),s=i.length,r=i.map(()=>new ft),a=i.map(()=>tn(0,0,0)),o=new Array(s).fill(!1),l=D=>n[D],c=new je,h=[];{let D=new Set,j=Y=>{D.has(Y)||(t[Y]>=0&&j(t[Y]),D.add(Y),h.push(Y))};for(let Y=0;Y<s;Y++)j(Y)}let g=D=>{let j=t[D];a[D].copy(e[D]).sub(e[j]).applyQuaternion(r[j]).add(a[j])},d=["L","R"].map((D,j)=>{let Y=k=>e[l(D+"_Finger"+k)].clone(),W=Y(2).sub(e[l(D+"_Hand")]).normalize(),re=Y(4).sub(Y(1)).normalize();return Sd(W,re.cross(W).multiplyScalar(j?-1:1)).transpose()});function u(D,j,Y,W,re,k,Q,te){let ce=l(D),ye=l(j),fe=l(Y),Z=r[l(W)];g(ce);let ae=e[ye].clone().sub(e[ce]),q=e[fe].clone().sub(e[ye]),V=ae.length(),J=q.length(),ee=re.clone().sub(a[ce]),ne=Math.max(Math.min(te||ee.length(),(V+J)*.996),Math.abs(V-J)+1);ee.normalize();let xe=(V*V+ne*ne-J*J)/(2*V*ne),we=V*Math.sqrt(Math.max(0,1-xe*xe)),Ce=e[fe].clone().sub(e[ce]).normalize(),ke=k.clone().addScaledVector(Ce,-k.dot(Ce)).normalize().applyQuaternion(p.setFromUnitVectors(Ce,f.copy(ee).applyQuaternion(_.copy(Z).invert()))).applyQuaternion(Z).applyAxisAngle(ee,Q*oi),Ye=ke.clone().cross(ee),G=a[ce].clone().addScaledVector(ee,xe*V).addScaledVector(ke,we),Qe=a[ce].clone().addScaledVector(ee,ne),Se=(nt,Ee,pt)=>{let Ve=Ee.normalize();c.makeBasis(Ve,Ye,new X().crossVectors(Ve,Ye)).multiply(Sd(pt,k).transpose()),r[nt].setFromRotationMatrix(c),o[nt]=!0};Se(ce,G.clone().sub(a[ce]),ae),g(ye),Se(ye,Qe.sub(G),q),g(fe)}let p=new ft,_=new ft,f=tn(0,0,0),m=tn(0,0,0),x=[0,0],b=[0,0],M=[0,0],T=[0,0],S=tn(0,6.5,0),v=new ft,y=new ft,C=tn(0,0,1),w=tn(0,-.25,-1),P=tn(0,-1,0),R={by:0,br:0},E={hip:tn(),hL:tn(),hR:tn(),fL:tn(),fR:tn(),P:new ft,C:new ft,H:new ft,qL:new ft,qR:new ft};function I(D,j,Y=D){let W=0,re=0;for(let q of["hip","hL","hR","fL","fR"])E[q].set(0,0,0);x.fill(0),b.fill(0),M.fill(0),T.fill(0);let k=0,Q=0,te=0,ce=0,ye=0,fe=(q,V,J,ee)=>{ee===0?q.copy(V):q.slerp(V,J/(ee+J))};for(let q=0;q<gi.length;q++){let V=D[q],J=Y[q],ee=gi[q];if(V>1e-4){for(let ne of["hip","fL","fR"])E[ne].addScaledVector(ee[ne],V);for(let ne=0;ne<2;ne++)x[ne]+=ee.k[ne]*V,T[ne]+=ee.on[ne]*V;fe(E.P,ee.P,V,W),fe(E.qL,ee.qL,V,W),fe(E.qR,ee.qR,V,W),W+=V,ce+=ee.by*V,ye+=ee.br*V}if(J>1e-4){for(let ne=0;ne<2;ne++)b[ne]+=ee.e[ne]*J,M[ne]+=ee.r[ne]*J;fe(E.C,ee.C,J,re),fe(E.H,ee.H,J,re),re+=J,k+=ee.c*J,Q+=ee.wL*J,te+=ee.wR*J}}if(o.fill(!1),R.by=ce,R.br=ye,v.copy(E.H),j){if(j.k&&(x[0]+=j.k[0],x[1]+=j.k[1]),E.hip.add(j.hip),E.P.premultiply(j.P),E.C.premultiply(j.C),E.H.premultiply(j.H),v.premultiply(j.C),j.yaw){p.setFromAxisAngle(f.set(0,1,0),-j.yaw*oi);for(let[q,V,J]of[[E.fL,E.qL,0],[E.fR,E.qR,1]])T[J]<.5||(q.applyQuaternion(p),V.premultiply(p))}if(j.deck){let q=(ce+(j.yaw||0))*oi;for(let[V,J,ee]of[[E.fL,E.qL,0],[E.fR,E.qR,1]])p.setFromAxisAngle(f.set(Math.sin(q),0,-Math.cos(q)),j.deck*T[ee]*oi),V.sub(S).applyQuaternion(p).add(S),J.premultiply(p)}}let Z=l("Pelvis");a[Z].copy(E.hip),r[Z].copy(E.P),o[Z]=!0,["Spine","Spine1","Spine2"].forEach((q,V)=>{let J=l(q);g(J),r[J].copy(E.P).slerp(E.C,[.3,.7,1][V]),o[J]=!0});{let q=l("Neck");g(q),r[q].copy(E.C).slerp(E.H,.5),o[q]=!0;let V=l("Head");g(V),r[V].copy(E.H),o[V]=!0}u("L_Thigh","L_Calf","L_Foot","Pelvis",E.fL,C,x[0]),u("R_Thigh","R_Calf","R_Foot","Pelvis",E.fR,C,x[1]);for(let[q,V]of[["L_Foot",E.qL],["R_Foot",E.qR]]){let J=l(q);g(J),r[J].copy(V),o[J]=!0}let ae=a[l("Spine2")];for(let q=0;q<gi.length;q++){let V=Y[q];if(V<1e-4)continue;let J=gi[q];for(let[ee,ne,xe]of[[E.hL,J.hL,J.wL],[E.hR,J.hR,J.wR]])m.copy(ne),xe||(j&&m.applyQuaternion(j.C),m.add(ae)),ee.addScaledVector(m,V)}for(let[q,V,J,ee,ne]of[["L",E.hL,b[0],1,M[0]],["R",E.hR,b[1],-1,M[1]]]){let xe=l(q+"_UpperArm"),we=l(q+"_Clavicle"),Ce=Se=>{let nt=a[l("Spine2")].clone().add(e[xe].clone().sub(e[l("Spine2")]).applyQuaternion(E.C)),Ee=Se.clone().sub(nt).normalize(),pt=tn(ee,0,0).applyQuaternion(E.C),Ve=new X().crossVectors(pt,tn(0,1,0).applyQuaternion(E.C)).normalize();r[we].copy(E.C).premultiply(new ft().setFromAxisAngle(Ve,(Ee.y*14+4)*oi)),g(xe)};a[we].copy(e[we]).sub(e[t[we]]).applyQuaternion(y.copy(E.C).slerp(v,.5)).add(a[t[we]]),o[we]=!0,Ce(V);let ke=0;for(let Se=0;Se<gi.length;Se++){let nt=Y[Se];if(nt<1e-4)continue;let Ee=ee>0?gi[Se].hL:gi[Se].hR;m.copy(Ee),(ee>0?gi[Se].wL:gi[Se].wR)||(j&&m.applyQuaternion(j.C),m.add(ae)),ke+=nt*m.distanceTo(a[xe])}ke/=re,j&&Ce(V.add(ee>0?j.hL:j.hR)),u(q+"_UpperArm",q+"_Forearm",q+"_Hand",q+"_Clavicle",V,w,J,ke);let Ye=l(q+"_Forearm"),G=l(q+"_Hand");g(G),r[G].copy(r[Ye]).multiply(p.setFromAxisAngle(f.copy(e[G]).sub(e[Ye]).normalize(),ne*oi));let Qe=0;f.set(0,0,0);for(let Se=0;Se<gi.length;Se++){let nt=ee>0?gi[Se].gL:gi[Se].gR;!nt||Y[Se]<1e-4||(f.addScaledVector(nt,Y[Se]),Qe+=Y[Se])}Qe&&r[G].slerp(p.setFromRotationMatrix(c.multiplyMatrices(Sd(f,P),d[ee>0?0:1])),n0(.35,1,Qe)),o[G]=!0}return F(k),R.wl=Q,R.wr=te,R}function F(D){for(let j of h){if(o[j]||t[j]<0)continue;g(j);let Y=/^Bip01_([LR])_Finger(\d)(\d?)$/.exec(i[j].n);if(r[j].copy(r[t[j]]),Y){let W=Y[1]==="L",re=+Y[2],k=Y[3]===""?0:+Y[3];if(re>0){let Q=e[l(Y[1]+"_Finger"+re+"1")].clone().sub(e[l(Y[1]+"_Finger"+re)]).normalize(),te=e[l(Y[1]+"_Finger4")].clone().sub(e[l(Y[1]+"_Finger1")]).normalize(),ce=te.addScaledVector(Q,-te.dot(Q)).normalize(),ye=(D*(k===0?62:k===1?78:48)+(re-2.5)*3*D)*oi*(W?1:-1);r[j].multiply(new ft().setFromAxisAngle(ce,ye))}}}}function H(D,j,Y){o.fill(!1);let W=(re,k)=>{let Q=l(re);re==="Pelvis"?a[Q].copy(D):g(Q),r[Q].copy(k),o[Q]=!0};W("Pelvis",j.Pelvis),["Spine","Spine1","Spine2"].forEach((re,k)=>W(re,p.copy(j.Pelvis).slerp(j.Spine2,[.3,.7,1][k]))),W("Neck",p.copy(j.Spine2).slerp(j.Head,.5)),W("Head",j.Head);for(let re of["L_","R_"]){W(re+"Clavicle",j.Spine2);for(let k of["UpperArm","Forearm","Hand","Thigh","Calf","Foot"])W(re+k,j[re+k])}F(Y)}let O=tn(1,1,1),z=new je,N=new je;return{solve:I,play:H,mats:D=>{for(let j=0;j<s;j++)z.makeTranslation(-e[j].x,-e[j].y,-e[j].z),N.compose(a[j],r[j],O).multiply(z),N.toArray(D,j*16);return D},X:a,Q:r,rest:e,id:n,par:t,N:s,out:R}}var ai=Object.fromEntries(li.map((i,e)=>[i,e])),t0=[.4,1.3,.6,.95];function s0(i,e){e.fill(0);let t=1,n=i.brake;e[ai.slide]=t*n,t*=1-n;let s=i.push;if(s>0){let p=(i.ph%1+1)%1,_=[.05,.3,.56,.8,1.05],f=0,m=p<.05?p+1:p;for(;f<3&&m>=_[f+1];)f++;let x=(m-_[f])/(_[f+1]-_[f]),b=t0[f],M=t0[(f+1)%4],T=Math.min(1,Math.max(0,(x*x*x-2*x*x+x)*b+(3-2*x)*x*x+(x*x*x-x*x)*M));e[ai["push"+f]]+=t*s*(1-T),e[ai["push"+(f+1)%4]]+=t*s*T,t*=1-s}e[ai.stand]=t*i.stand,t*=1-i.stand;let r=p=>{let _=Math.min(1,.5*(p+Math.sqrt(p*p+.012))/1.12);return .62*_+.38*n0(0,1,_)},a=r(i.lean),o=r(-i.lean),l=Math.max(0,1-a-o),c=i.tuck,h=1-Math.abs(2*c-1),g=Math.max(0,2*c-1),d=Math.max(0,1-2*c),u=i.deep||0;e[ai.ride]=t*d*l*(1-i.busy),e[ai.cross]=t*d*l*i.busy,e[ai.half]=t*h*l,e[ai.tuck]=t*g*l;for(let[p,_,f]of[["R",a,Math.min(1,Math.max(0,i.drift||0))],["L",o,Math.min(1,Math.max(0,-(i.drift||0)))]])e[ai["half"+p]]=t*h*_,e[ai["tuck"+p]]=t*g*_,e[ai["carve"+p]]=t*d*_*(1-u),e[ai["low"+p]]=t*d*_*u*(1-f),e[ai["drift"+p]]=t*d*_*u*f;return e}var Sb=.13,fa=20,pu=32767,Eb=1e4;function r0(i,e){let{cols:t,parts:n,list:s,shapes:r}=e,a={name:"",no:-1,hit:0,w:0,side:0,ahead:0,up:0,turn:Object.fromEntries(n.map(h=>[h,new ft])),board:{side:0,ahead:0,up:0,turn:new ft},shape:new Float32Array(r)},o=null;function l(h){let g=Math.abs(h.slip)>.3&&h.snow<.6,d=g?-h.fdir:h.fdir,u=(g?"H":"")+(d>0?"R":"L"),p=h.v+(Math.random()-.5)*3;return o=s[h.which]||s.filter(_=>_.kind===u).reduce((_,f)=>Math.abs(f.v-p)<Math.abs(_.v-p)?f:_),a.name=o.name,a.no=s.indexOf(o),a.hit=o.hit,c(0)}function c(h){let g=Fe(h*60,0,o.n-1.001),d=Math.floor(g),u=g-d,p=(o.row+d)*t,_=p+t,f=(b,M)=>(i[p+b]*(1-u)+i[_+b]*u)/M,m=(b,M)=>b.set(f(M,pu),f(M+1,pu),f(M+2,pu),f(M+3,pu)).normalize();a.w=$e(0,Sb,h),a.side=f(0,fa*100),a.up=f(1,fa),a.ahead=f(2,fa*100);let x=3;for(let b of n)m(a.turn[b],x),x+=4;a.board.side=f(x,fa*100),a.board.up=f(x+1,fa),a.board.ahead=f(x+2,fa*100),m(a.board.turn,x+3),x+=7;for(let b=0;b<r;b++)a.shape[b]=f(x+b,Eb);return a}return{begin:l,read:c,now:a}}var Tb=[.0712,.0493,.0745,.0639,.0631,.0792,.077,.0835,.0739],Ab=Uint8Array.from(atob("Md0ayf3vTVggL98eyffyTF0qLd4cx/ftSWIrKtcLwvjlQ2gnJs7zvvfjOW4nI8viv/ftK3MpIs/aw/X9HXUpIdPXxfUJDnYiH9fVxPcRAnccGdvYw/sV+3cVFOLdwwIY83cJE+zjwQkb53X1EvjlvQ8b13LeCA/ZtxIayWzL9jXHsBEcwmG95VjAqQchwjy43mfEpPgiyfO33lHNp+0Z2LW93Q3SteYO8JnE2sTV1OIADo7M3KXb9ODyJIjT5KHnCt7iLIbc76b2H9rXKYbl+r8GMNneFYPnAOcOPd75+oLhAQAKRecQ5YHVAQgKTe4d14HMARUWVPIszILD/yweW/I6w4W9/TgNXvNBvoi+ADLtXfU/vovEBxPjVvcxwpDPDNz7Svocy5vgDa8jPAEF1K3wCaQ8Mgr51bzzBrpGMRQKzLzgA9xNNBsnxLPK//BLNho7wqfB+PhAORZGxZ297gAsPxJKypq75AwUSBFLzpm73xX9UBBJ0pm+3Q70UAtF15vD4fMBRv8/253J59oROvI53J/N6tcXNus3257M6d0MMuk82p7H5OPzJ+xH2KK+4erjF/NO16m15PLhC/xL2q+z6vji/QY75Le67/jk4xAf9cPL8PXnyRkCBc3b7/Lpth7yC9Pg7fLrrB7sDN/h7fftqxvsDPjk7QLvrRjtDRTp7Q3xsw/uESjy7BbzuP/xGTj/6Rf1vvP2I0UP5xP3xfH5KE0b5w34zvT6J1Il6Qn50vj5JFYx7wr70fvxIlk99wr80PvmH1hC/QL91PrcG1NBAfT+3fjaFUw9A+b+6PrfEEc7Bd3/8APlDkQ7Btb/7xHlEEM8C9D/6h7cE0Q7FdD/6CLNFUQ4Itv/6CHAF0EyKfX/6hy7GDgpKRb+7Ba7GCwZKDH+8RDBFhsDJkH9+QTNFArtI0b7/fXcEv/dIEf6+uztEPvQHEr48e34Df7IFk726/D9CQLFCk306/L9AwjI/Ejx7fT7/RHQ80Du9fH7+hze7jjrBuP9+CLv7TDoGNAE+ib+7yfkG8UR/C0J8xzgFcMg/jYT9hHcFsQq/j0d9QrXH8Ms/0El8QjSIb8uAkQr6wjNFbouBkgx5AjIB7UuB0s23gfD/bErA0442ga++q0n/VE71wW5/qkm9FQ91QK1AqUm7FZA2fuwAqEk5FhC4fCs+58f21lC6+Oo8J0a0VhA8dml6ZoWx1g98tWi65UTwVg6+NOh8ZIQv1U4CNOl+pEJwE05H9S0BZL/xEI9MtTMC5PzyTc7Q9DjDJnk0DAuVs33BKrN4CkQaNMP+cm08iPsc+Eq8fyiAxvHeuhH7jmVEwulfd9g8WKMKPOQf8xw+HOGPtuHf7x48nmCSc6Ffrd73XyBSMqGd8J8xn6CPcuMZ9Z8uX+GLcuZTux8t36TG8CwO/p7unytDK3TLvp6wXjUC54JIvN3zHP2GZQ+GfJ2420RO41gDwN3CWQoXYl1/ix2O1c5aol86lByXkxKbI57311maEpSZZZy3GFPakhRWJ5m3F4xaD1HQqNZ21ggZSU/K6dO2FMdYws8Has+1EwVYPg9GLEp1D0EXOpAF7oY2R38UtlDF8YM4+gHNrdHFc0J7cMWDplIEc0L9ron+5ZEEMsP/7o1/qc8E9AQBrxAB8UzFtsLD8ZACdAtFeQBHecrCdEmEOX1KxATDN8fCODuNSYNC/YX/9juNycOBAMQ9dXwKRII/PsN6ePzDvX79OkR4f3z9OHh7tUb4BHw6dnD7MMg5xHr7N+6870V8v3f8/jHAMEH/ejQ/hvpD8n/BtnICzIQHtX5A9DEGTcXJuT389C5JzEAIvn74tapMybrGAsA1dmZOwndDwsC1eWRP+DPB/3+3QCdQsHB//T26RXIR6629fLr9yT7T5+t6vPmCDswV5Gm3vDmGVhbW4mkzeTpLWdwWYmkuNTrO2t5S5CmpMXmPGJ3Mpiml7fhMUhwE5+mk7LdGytk86iqkrvaBCRUz7i6lNbV9y1GrsndmfHO8S1Im9sPoP/P7xxfk/Y7pgLa7wxwkCdZqADy8A1zkFdrqv0J9RNvlGpxsPgW/xJcnHBzvPAdCw04pXByzOsiEAQLqnBw2esoEfrwrm9t3ekzEvDmsm1q3eE9E+nitGln2dVBEOXhtWFl1sxADOPjslZl1cg+BefvrEpn1sw+APQDqTVq2tY++goaqBdt2+A89RopqQJw1OU68Rotqv9yx+o16xAqqvxzuvYv3wYhqexysQUt1f8do85xrg0v0v0lmrRwsQox0gM4k6dwxAQ30hZRkaBv4wZBzi1kj5ps+hdOyD5sj5ZqADBXwUVvj5RlA0xctzJpkpReCGBerQZOmpRTEmlep+cDqpdIHWtYo+S41aM0ImpIofOWFMMUH2syov+INgTxDW4YpgSEPz/a9HH6rAaEQlrS4HPdtgaFRWTP1HTIwgaHRmfF03O3zACJQGmz3XKp0/aNMmWe93Ce3e6SIVmTGm6Z7OaYEkSRPWuW/uCjBjCQWGiVCduxAB2RZWKSD9zD+gqTaVOQGeDV8P2XaTGSKunn6e2gavWWPvX/9NGvaLmeVAAcD7XKZJuraAkxLarvXZK6cg47SLAJVo/HeA9DXr4QTY/PewxIac4SQ5DSfQdLbeYVOpLQfgFNcQgaOJfNfv1QdR8hQaDGffpSeiYqU6q9ffdQfSQ3Y7azfPRMfiFHbMeqe/NIfR5Rbt6id/RHfBpVavOdbvVGehRRYQOiXfZCcw5GURC4Qfg3ZQsyLhLuGfglVA0eBgYn9PIXQw4R9PA33OYTMgsN9+Aw09gWJAcRBN4e1socGwceCtcH3r0mGQouCMHx6rQyHQ46/ane+7A5IxU875rQDbE7KR4025TJHbc8LCYoyJDEKsBALy0fvo6/M8dHMTQVvIy6NspOMj0Kwou2NMlRM0QAy4q0LMhQMUD91oq1GslKLS0A6Iu7/co+KwUHApDJ3csoLdkOFZnZw8kOM78OIKTlssX2N7IFJrXupcHdO6z5Kdb6oMHDQaXwLP8CocauSJ7kNiIAqtCjTJnUTT32vtueTJrJZlfp3eGcSp/HdGne/eWbSKzNeXDWI+WdQsnYfHLRSeKjPPnhfnXLXduvOCbff3fHZtO7NULafnfFZcnEMFndfXfGW73MK2noe3fOR7bTJXDseXjbMrbaG3PheHjpJLzgDHXXdnjzGMXl+3bScHf8DNLq7XfQY3UIA93s5HXPVHMZ/Obq3nDNQHEq9/Pm3mPLHm419AXi4UrI92c49BPo5x7F3Vo2+xf27+3CzE43AhQC9s2/vkg6AxIE+7y7tEg8/BAA/7m4skg69Q/9A7+0tEI47wz8CMmwuDY25Qn+D9GtvS412wX+GNOpwzE42gD8Ic2myEE83vr4KcKjzlo/5vbwL7mg1GpB7PTlMLef3G0+8PLdLryk4mw69O7bKMXD3mg2+OvgIMoA0mYz/uvoGsUpwmcxBO/sFLs6s2otC/bvC7VGq2spEgDz/rJTqWslGgv68a9ermkjIRcE5qxjuGUiJCYO2rNfyGIgHjQS0sRY3GEcED8Q0N1O7l8T/kQH0PpF/FcF7Eb70BlDCiry2kLw0jRIF9vfyDzo1kRSHq7QujXj3ExaHp7Ery3d3kZgE5y9qybY2TdkAp65qiDVziZi8aC9rxrTwhxa4J7FtxTRvRhO0pfTwgvTvhFCyJDkzwTZxP80wI3x3gPly+Qot4377Qb11MsirJEC8gwH3b4hppYH7RAU7L8nrZ0D4g4aA8Mxu6b42QIgIsQ+zLrq1O4pPsFE2t7e098wUbU+5AXc2NoxXqg07x7g39otYKA0/B3q59wlWpxEDA72698bRZtYIPwB7OYSJJtjNPQM6/QG/qBkP/EY5gj54axfRu4i3hvs0sBRSuwq1S3dxtY4Te8v0EHNvvsfTv8u0lDCvCsSTxQp2Vi+vkoITiMj5F3Av1f4TSoi7GHBwVvnTDEs7GS8xV7ZSjs55mazzl/ORURD3Waq3WG/Q0FH12Sm7mWtRyZI1V2oAmmeTANK2FWuHWqZS/JJ4E64OmibQvRF60TFTmGlLQA/9zbUWFGzDQo5AybbWT3B7QYqDAnaWTTT3vgSGN7dWjPt3+r4J8TuWi4N5uTnMsYJXCQu6ujfNtYdYCFK5vPaOeojZyde3QDZOf4kbjFt2AbcNg4ocjtz3ATiMRgvbj5v5P/kKhw3ZUBl6v3mIhs9V0ZV7P/wFRZFRk1C7QH/BwtQOU838wENAP5aMkw7/QgU/fVhL0NJBh0b++9jKz1NDC8h9ehgGD8nDysm8OJZ+EfeDRIo8d1U4FCzAOsm+dtU21Oj9MkgA9xW5E6d7rwZC+ZT7ESZ7b4YD/pJ7j2Z9s8bDxI27DmaBeYcChsk6jObGPkbAQQa6CedKP8b+egX4w+fLvIf+OIX3+ygLuIk+vMX38iiKN0o/BkX4LWjIeIp+zQR3bOlGuYp8TD71rSmE+Mn5h3fza2nDdYl4wbNyKKoCMUk5/LCyZypAbol7OW6zZup9Lcr7du0z52p5b407tevzaKp3sY97terwqup19NG6tuosbqox/JP3+SopNartSdTyvCrnvu7q0xVt/i0nxb7p1lTsvvDpSVNpV9NufzWry5up2RBxP3ouzV4qWYwzv31x0N6sl8d2Pf8zU96zU4G5/P/xVZ1Ay7v9+8BuVhiOQ3hA+UEslEeV/DcEOIJrkjQZtfaHO0Rq0GsbcvWJAkcqDudc8bTLSEkqDCYeMbQNyclqSGWfMnLPh4iqwuWfs7DQBEVsPiXf9O8Pg7/uv+ef9q3OBfmyB+0fuG0LRfT30bied+zHPvQ+l0ScNe0BsrVGWQ7X86276bhOmVUTca53ZfuV2VTNbu81pj2aWdIHLHA1pz6b2tIDKrE15z+c29S/aPK15wFeG9Y6ZrQ3KkNe2dZ1pLZ5M4QfFRWy43l6AMKez9SyYrx5Sz+ejdN0or020PkdzVD5Y3wzFO8cTUwBJbou1yZbDgcJKLfrF+IazgQPq/WoGCDbi8LUMXPmV+BchELWfTJl16CdegLXjDEll2EdcsJX1O8lVeIc78KWmevlUyRbbgTTnKhljWiZqkcQXiYmRa+W5QcOHuUov3lSogVMHyVtOkSMYgIJHyn3dcyGo37GH3LE8hFBZTxDX36RLtW8pzw+HwmZq9m66MB1nhHdahz7KsguWxafad877Aypldif6t/77Mwm09of7F+6rMdl1Nofbh75LEImFJje7524LT9nUpaeMJx2b//pkBOdMdp0dYMtzdAatNfzPMb0SwyWulSygUm6hItSgFCygwu/egwQQ8xzAYwC8g2OBYa0fovE7o6LhsD2vgpFLw5JBP64QgjEcwyGwAC4SEeCuUnFesT3SwVAvMbD94a2iQJ+PASCtwN1xoE7eoMBt8B1BcP5+gHCegH1RQe6OkGEu4V3Aon7OMJHO8b5AIs79YLIvAa5wcv8s4NJfEW5RQw9dMOJfMW3h4v9uYNJPUW1Rwo9QQMIPwR0gwe9B8JGgYJ1Poa9SYFFQwE2+gf+Bj+Fg0H5tQh+AX5GQ4L9M4X8ff4HQsO/9UH5vP3IAUQB9/52vz0IvcQDt/tzgvuIuUKFdbcxR/qIdb5GsfIwjjqHc3lIba5x1HtEsbYK6evzmX2BcTNMp2k1HEE/cbCMJqa2XUY/My5K5qW6HMn+dOxMpmYA3As8NSsRZieHWwo59GqW5q2M2Uf5cmyZqTqSVkQ58LFXcI+XjwD6b7qRvl0bBQA674XKTN9b/AF7MUyEFt/b9gK7tU6+HJ/bcsI8OU25n5+bcYC9Oou3n97bsIBAeQl3Hl5bL4DE+Ec4Gx2Y7kEGekT6FpxV7YHEfwO70FmUr4KBg8P9StYVc8L/xsQ/SZHV+QC7iILBC47Uu7x1CYBBT02QuPkvyn0/0U3K9XntC7k9z8+EN/2tzTY8y9O9v4IwTjU7hxf6hwUzDXe5Apm5y4Y0i3v3Ptl5TUZ1SYC2u1Y5jUb2CMN3uEd9zIZ3SAP4NTOFzYU6BsN38SuLEMR9BQJ4LylMU4Q/RAG3cemNEgMBgcE1uisOzYFFvkAzxG3QhX4KOz8yi2/SebrMuH5yT/BTLrfNNf7yErFS6nSNM3+ykXQRLXMM8L8zzXtNdPRML334B0XEP/kKcf1+Qsw3yn+H9v+Ag42yD0PFu4L+SA1yjgOE/gP8ywq2w4EGQEV/SQZ4+P/HBwiEwYO2uUCEzotIeQN1AIB/k41HNIL2CH441U9CND/3yfvz1dE7d/q5iLqx1lJ3PrP6Rvpwl5J1xS86RTmvmVG1yC36xbgwmg91By36Brcz2YxyAaz2BrZ4WMiu/CuyhPX8WAVtOmsyQvT914Usuyu0QTR9lwbsO+x3fzV71kmruu15/Hf51QwreG46OTt5U00rNm84tj65UczqtG/1tL+50Mtqc7CytP960ElqtvFxtX/80EZrPfIyNIEAD8NsAvLy8oDCzoEtgrNy8f5DDT3w//PydDqAS3r2/jUyuTh9SXt9vrZz/nk7B37CAHS0wXw5hkEDQbK1Qn25B8BDf3F1Ajk5inxCum+0APV8jTe/NyzyvnaAz/U4tSqx+jmEk3Qxdekx9jtIVvPseSfys/sMWbQqP2dx8rmRGnRpBmeub7eWWjVoCyfqbbTaWbenDafo7XJcmTvmT2gobfAdmAJmUegm7O6eVgnnFKglKS2e0VKolqfkJexfCNmsF6fkZWwfPtyxV2elJ+we9543ladmbWveMh39FGcoc2rdLF0/1KbreCoa51rAlaawe6oW45bAFWb4vqvRIpE/0yfAAi9KIwwATCyDxbTBZUhA/nYHiXz46ISAMEEODkawbP1+KYbTko8pcPN8aIdWlBMmMuy66EbX0hTk8+n4ZodYjRXktmm2ZUiYx9Xlvin2JskXhBRoCGr3K4fVQNGsDOz5MkSSgE1xSW/7OkHPRIb4P/N7w4GLiX9/c3d7ykHICjwFrfw8TMBFBz2J7wA+yz+AA4KLMkHDRz74vUeJ9YBIAf7wccqGeDyK/EEraAtA+bfKOsRqJEm6O7OGvgdrJEc1frHBwYdvKUU0AzR+QIX1M0Q0h3i+NsO4vcL1iLu/rYF4hAH3R71Aa/93BsH5Bn2/7Ty3ScK5hf1+bnk5jAO5Bbx8rrY8DIT4Rju6bvM8i4Y4x/u4sS+6y8Z6ifw4de05zoQ8C304+mt7UUG6C705Pin/k0E1yzu5g+iElQGzSjl7S+gGlsE0CPZ9kOiFlz+2B3QAT+wDlP74x7SDi3NCD358CPcGxcEAhD0/yXuIgMp/OHnECX8JvAu+tbUIycBK9wr9uPJNCr6MM0k6/nIPi/uNcsZ3QvPQzfsN9AQ0Q/YSUL1NdcTywfkTE4L"),i=>i.charCodeAt(0)),Td=new Int8Array(Ab.buffer),mu=Td.length/9;function a0(i,e){let t=(i*20%mu+mu)%mu,n=Math.floor(t),s=t-n,r=s*s*(3-2*s)*.5+s*.5;for(let a=0;a<9;a++)e[a]=(Td[n*9+a]*(1-r)+Td[(n+1)%mu*9+a]*r)*Tb[a];return e}var o0=yt+`
attribute float aLap; varying vec3 vW,vP,vN; varying float vLap;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main(){ vP=position; vN=normal; vLap=aLap;
#ifdef IZ
 vSv=aSv;
#endif
 vec3 p=warpP(position); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,l0=yt+Ro+`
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
`,Ad="precision highp isampler2DArray;"+yt+`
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
 vSG=max(sg,0.); vN=mat3(modelMatrix)*n; vec4 w=modelMatrix*vec4(P,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,c0=yt+ru+`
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
}`,u0=yt+"uniform float uHalf; out vec2 vP; void main(){ vP=position.xz*uHalf; vec4 w=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }",h0=`precision highp float; precision highp sampler2DArray; in vec2 vP; out vec4 oC;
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
  float e = max(abs(vP.x), abs(vP.y)) / uHalf, a = (1. - pow(g, .85)) * smoothstep(1., .72, e) * uA; oC = vec4(vec3(.0001, .0002, .0003) * a, a); }`,No=yt+"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Fo=yt+`varying vec3 vW; void main(){ float D=length(vW-uCam); float a=.45*exp(-D*uAtm.y*.09)*smoothstep(420.,120.,D); 
#ifdef LIT
#ifdef H3
 a*=.62*smoothstep(330.,60.,D);
#endif
 gl_FragColor=vec4(.10,.11,.13,min(1.,a*1.3));
#else
 gl_FragColor=vec4(OUT(vec3(.50,.56,.63)),a);
#endif
 }`,d0=yt+"varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uTime*5.+uv.x*9.)*.07*(1.-abs(uv.x*2.-1.)); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",f0=yt+`varying vec2 vUv; varying vec3 vW; uniform sampler2D uFl; void main(){ vec3 c=texture(uFl,vUv).rgb*(.86+.10*sin(uTime*5.+vUv.x*9.+.8)); 
#ifdef LIT
 gl_FragColor=vec4(atmos(lin(c)*(uSkyC*2.6+uSunC*uSunK*.30),vW,length(vW-uCam)),0.);   // the low sun shines through the cloth
#else
 gl_FragColor=vec4(OUT(atmos(c*mix(vec3(1.),uCloud*1.1,.4),vW,length(vW-uCam))),1.);
#endif
 }`;var Xi=(i=0,e=0,t=0)=>new X(i,e,t),vi=Math.PI/180,gu=12,Cb={int8:Int8Array,uint8:Uint8Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array};async function Lb(i){let e=new Uint8Array(await new Response(new Blob([await qi("sk.gz")]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t={},n=0;for(let[s,[r,a]]of Object.entries(i)){let o=Cb[r],l=o.BYTES_PER_ELEMENT,c=a[0],h=a.slice(1).reduce((d,u)=>d*u,1),g=new o(c*h);for(let d=0;d<h;d++,n+=c*l){let u=n+c,p=u+c,_=p+c,f=0;if(l===1)for(let m=0,x=d;m<c;m++,x+=h)g[x]=f=f+e[n+m]|0;else if(l===2)for(let m=0,x=d;m<c;m++,x+=h)g[x]=f=f+(e[n+m]|e[u+m]<<8)|0;else for(let m=0,x=d;m<c;m++,x+=h)g[x]=f=f+(e[n+m]|e[u+m]<<8|e[p+m]<<16|e[_+m]<<24)|0}t[s]=g}return t}function Rd(i,e,{order:t,from:n}){let s=t.length;for(let r of t){let[a,o=a]=n[r];if(a!==void 0)for(let l=0;l<i.length;l+=s*e)for(let c=0;c<e;c++)i[l+r*e+c]+=i[l+a*e+c]+i[l+o*e+c]>>1}}function Pb(i,e){let t=new Float32Array(e*3);for(let n=0;n<e;n++){let s=i[n*2]/127,r=i[n*2+1]/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let l=(1-Math.abs(r))*(s>=0?1:-1),c=(1-Math.abs(s))*(r>=0?1:-1);s=l,r=c}let o=Math.hypot(s,r,a);t.set([s/o,r/o,a/o],n*3)}return t}function vu(i,e,t,n,s){let r=new or(i,e,t,n);return Object.assign(r,{minFilter:St,magFilter:St,generateMipmaps:!1,unpackAlignment:1},s),r.needsUpdate=!0,r.onUpdate=()=>r.image.data=null,r}async function p0(i,e){let t=await fs("sk.json"),n=await Lb(t.parts),s=t.n,r=t.ng,a=t.keys.length,o=a-t.falls.shapes;Rd(n.d,3,t),Rd(n.dn,2,t),Rd(n.sg,2,t);let l=new Et,c=(z,N,K,D)=>l.setAttribute(z,new At(N,K,D));c("position",Float32Array.from(n.pos,z=>z/150),3),c("normal",Pb(n.nor,s),3),c("uv",n.uv,2,!0),c("aMat",Float32Array.from(n.mat),1),c("aSI",Float32Array.from(n.si),4),c("aSW",n.sw,4,!0),l.setIndex(new At(n.idx,1));let h=1024,g=Math.ceil(r/h),d=Math.ceil(s/h),u=new Int16Array(h*g*a*4),p=new Uint8Array(h*d*a*2),_=new Int8Array(h*g*4*4);for(let z=0;z<a;z++){for(let N=0,K=z*h*g*4;N<r;N++,K+=4){let D=N*a+z;u[K]=n.d[D*3],u[K+1]=n.d[D*3+1],u[K+2]=n.d[D*3+2],u[K+3]=n.dn[D*2]*2+128|n.dn[D*2+1]*2+128<<8}for(let N=0,K=z*h*d*2;N<s;N++,K+=2){let D=N*a+z;p[K]=n.sg[D*2]*5.1,p[K+1]=n.sg[D*2+1]*5.1}}for(let z=0;z<4;z++)for(let N=0;N<r;N++)for(let K=0;K<3;K++)_[(z*h*g+N)*4+K]=n.fl[N*12+z*3+K];let f=vu(u,h,g,a,{format:gr,type:fo,internalFormat:"RGBA16I"}),m=vu(p,h,d,a,{format:Zn,type:Tn}),x=vu(_,h,g,4,{format:gr,type:ho,internalFormat:"RGBA8I"}),b=vu(n.ga,t.gn,t.gn,o,{format:fi,type:Tn,minFilter:Lt,magFilter:Lt}),[M,T,S,v]=await Promise.all(["A_alb.jpg","A_nor.jpg","B_alb.jpg","B_nor.jpg"].map(z=>i(z))),y=z=>({value:z}),C=t.bones,w=y(o),P=[["Pelvis","Spine2",.17],["Spine2","Neck",.18],["Head","Head",.11],["L_UpperArm","L_Forearm",.075],["R_UpperArm","R_Forearm",.075],["L_Forearm","L_Hand",.065],["R_Forearm","R_Hand",.065],["L_Thigh","L_Calf",.1],["R_Thigh","R_Calf",.1],["L_Calf","L_Foot",.08],["R_Calf","R_Foot",.08]],R=li.map(z=>t.keys.indexOf(z)),E=["tuck","tuckL","tuckR"].map(z=>li.indexOf(z)),I=["ride","cross"].map(z=>li.indexOf(z)),F=["hL","hR"].map(z=>li.map(N=>fu[N][z][3]==="w"?1:0)),H=t.keys.flatMap((z,N)=>z.includes("+")?[[...z.split("+").map(K=>li.indexOf(K)),N]]:[]);function O(z={}){let N=new Float32Array(C*4*4),K=new Sn(N,C,4,Ln,cn),D=y(new Int32Array(gu)),j=y(new Float32Array(gu*2)),Y=y(new Le),W=y(1),re=new ht({glslVersion:pi,vertexShader:Ad,fragmentShader:c0,side:jt,uniforms:{...e,tD:y(f),tS:y(m),tF:y(x),tB:y(K),uK:D,uWk:j,uFl:Y,uFF:w,uNG:y(r),uDS:y(t.ds),aA:y(M),aN:y(T),bA:y(S),bN:y(v),uGc:y(Xi(.3,.33,.38)),uSnowy:y(.5),uCaked:y(0),uTint:y(new et(...z.tint||[0,0,0,0])),uAir:y(z.away?1:0),uRip:y(0)}}),k=new ht({glslVersion:pi,vertexShader:Ad,fragmentShader:"precision highp float; out vec4 oC; void main() { oC = vec4(1.); }",side:jt,uniforms:re.uniforms}),Q=new gt(l,re),te=new wn;Q.frustumCulled=!1,Q.matrixAutoUpdate=te.matrixAutoUpdate=!1,te.add(Q);let ce=new gt(new cs(2,2).rotateX(-Math.PI/2),new ht({glslVersion:pi,vertexShader:u0,fragmentShader:h0,uniforms:{...e,tG:y(b),uK:D,uWk:j,uA:W},transparent:!0,depthWrite:!1,depthTest:!1,blending:ia,blendSrc:sa,blendDst:pr})),ye=y(Array.from({length:P.length+1},()=>new et)),fe=y(Array.from({length:P.length+1},()=>new et)),Z=y(t.gr/100);Object.assign(re.uniforms,{uCa:ye,uCb:fe}),Object.assign(ce.material.uniforms,{uCa:ye,uCb:fe,uHalf:Z,uFF:w,uGR:y(t.gr/100)}),ce.matrixAutoUpdate=!1,ce.renderOrder=4.5,ce.frustumCulled=!1;let ae=i0(t.names.map((B,se)=>({n:B,p:t.parent[se],w:[1,0,0,0,0,1,0,0,0,0,1,0,...t.rest[se],1]}))),q=r0(n.fm,t.falls),V=Object.fromEntries(t.falls.parts.map(B=>[B,new ft])),J=Xi(),ee=new Float32Array(li.length),ne=[new Float32Array(li.length),new Float32Array(li.length)],xe=[new Float32Array(a),new Float32Array(a)],we=!0,Ce=0,ke={hip:Xi(),P:new ft,C:new ft,H:new ft,hL:Xi(),hR:Xi(),k:[0,0],deck:0,yaw:0},Ye=new fn(0,0,0,"YXZ"),G=new je,Qe=new je,Se=new je,nt=new je,Ee=new je,pt=[new je,new je],Ve=new ft,Ge=Xi(),U=Xi(1,1,1),A=Xi(),ie=[["Pelvis",.36],["Spine2",.38],["Head",.38],["L_Hand",.26],["R_Hand",.26],["L_Forearm",.2],["R_Forearm",.2],["L_Calf",.22],["R_Calf",.22],["L_Foot",.28],["R_Foot",.28]].map(([B,se])=>[ae.id[B],se]),pe=Array.from({length:ie.length+4},()=>new et),ge=t.wheels.map(()=>Xi()),Te=new Array(9).fill(0),Ae=(B,se,de,be)=>Math.sin(B*se+be)*.6+Math.sin(B*de+be*1.7)*.4;function me(B,se,de){let be=se.elements;for(let Pe=0;Pe<3;Pe++)N.set([be[Pe],be[4+Pe],be[8+Pe],be[12+Pe]],(Pe*C+B)*4);N.set([de.x,de.y,de.z,de.w],(3*C+B)*4)}let ve=12,Ne=10;function Xe(B,se,de){let be=Math.min(.05,Math.max(0,se.t-Ce)),Pe=we||se.snap,Me=se.t,De=se.m,_e=Math.min(1,se.speed/17),it=se.fall,Ie=1-(it?it.w:0);Ce=se.t;for(let Be=0;Be<2;Be++){let dt=ne[Be];if(s0({...se,lean:Be?De.up:De.low,tuck:Be?De.tuckU:De.tuckL,brake:Be?De.brakeU:De.brakeL,push:De.push,stand:De.stand,deep:De.deep,drift:De.drift,busy:De.busy},ee),se.force){ee.fill(0);for(let[Mt,L]of Object.entries(se.force))ee[li.indexOf(Mt)]=L}let Gt=0;for(let Mt=0;Mt<ee.length;Mt++)dt[Mt]=Pe?ee[Mt]:dt[Mt]+(ee[Mt]-dt[Mt])*Math.min(1,be*30),dt[Mt]<.002&&(dt[Mt]=0),Gt+=dt[Mt];for(let Mt=0;Mt<dt.length;Mt++)dt[Mt]/=Gt}we=!1;let Oe=se.vib*(Math.sin(Me*58)*.22+Math.sin(Me*31+1)*.3+Math.sin(Me*11.3)*.5)+se.brake*_e*(Math.sin(Me*47)*.35+Math.sin(Me*29+1)*.5),Ze=Math.max(-.6,Math.min(.6,De.up-De.low))*Ie,Ct=Math.min(1,E.reduce((Be,dt)=>Be+ne[1][dt],0)),Dn=I.reduce((Be,dt)=>Be+ne[0][dt],0),bs=$e(9,29,se.speed)*(1-Ct)*(1-.8*De.sail)*Ie,Cr=Math.min(1.5,1-$e(3.5,12,se.speed)+1.3*De.sail)*(1-Ct)*(1-(se.stand||0))*(1-(se.push||0))*Ie,Vn=(.3+.85*Math.min(1,se.speed/14))*(1-.62*Ct)*(1-.35*Math.min(1,Math.abs(De.low)))*(1-.8*(se.stand||0))*(1-.7*(se.push||0))*Ie,Cn=a0(Me+(z.beat||0),Te),Js=Math.sin(Me*1.9+.6*Math.sin(Me*.23))*Ie,Pi=(se.stand||0)*Ie,[Lr,Sa]=F.map(Be=>Math.min(1,Be.reduce((dt,Gt,Mt)=>dt+Gt*ne[1][Mt],0)));ke.hip.set(Cn[3]*Vn*.8+De.sway*Ie,Cn[4]*Vn*.8+(Ae(Me,1.35,2.9,2)*.5+Oe+De.rise+De.bob+Js*.35)*Ie-(6*bs-4.5*Cr)*Dn,Ae(Me,1.1,2.3,4)*1.2*_e+2*bs+De.fore*Ie),ke.P.setFromEuler(Ye.set((Ae(Me,1.5,3.3,1)-Cn[2]*Vn*.3-De.pitch*.3*Ie)*vi,-De.twist*.3*Ie*vi,(-Cn[0]*Vn*.55+De.sway*.45*Ie)*vi)),ke.C.setFromEuler(Ye.set((Ae(Me,1.4,3.1,5)+Oe*.5-Cn[2]*Vn*.6-(8*bs-7*Cr)*Dn-(De.pitch+Js*.7*(1-Ct))*Ie)*vi,(Ae(Me,.9,2.1,1)*2.2-Ze*16-De.twist*Ie)*vi,(-(Cn[0]+Cn[1]*.6)*Vn-De.roll*Ie)*vi)),ke.H.setFromEuler(Ye.set((Ae(Me,.8,1.9,2)*1.2-Cn[2]*Vn*.15-De.nod*Ie)*vi,Math.max(-.66,Math.min(.66,(Ae(Me,.5,1.3,8)*3-De.look*20)*vi-De.gaze))*Ie,(-Cn[0]*Vn*.25+De.roll*.4*Ie)*vi)),ke.deck=De.deck*ve*Ie+Cn[3]*Vn*.22,ke.yaw=De.yaw*Ie,ke.k[0]=De.kL*Ie,ke.k[1]=De.kR*Ie;let Ea=(1-.8*Ct)*Ie;ke.hL.set(Cn[5]*Vn*.85+De.hL[0],(Cn[6]*Vn*.85+Oe+De.hL[1])*(1-Lr),Ae(Me,1.3,3.8,3)*2.2+De.hL[2]+Pi*Js*.6).multiplyScalar(Ea*(1-.7*Lr)),ke.hR.set(Cn[7]*Vn*.85+De.hR[0],(Cn[8]*Vn*.85+Oe+De.hR[1])*(1-Sa),Ae(Me,1.5,3.4,9)*2.2+De.hR[2]-Pi*Js*.6).multiplyScalar(Ea*(1-.7*Sa));let $s=Ie>0?ae.solve(ne[0],ke,ne[1]):ae.out;if(it){if(J.set(0,it.up,0),Ie>0){J.lerp(ae.X[ae.id.Pelvis],Ie);for(let Be in V)V[Be].copy(ae.Q[ae.id[Be]]).slerp(it.turn[Be],it.w)}ae.play(J,Ie>0?V:it.turn,.25)}for(let Be=0;Be<ae.N;Be++)G.makeTranslation(-ae.rest[Be].x,-ae.rest[Be].y,-ae.rest[Be].z),Qe.compose(ae.X[Be],ae.Q[Be],U).multiply(G),me(Be,Qe,ae.Q[Be]);let Ta=Ee.copy(B).invert().multiply(de).multiply(G.makeRotationY(-($s.by*Ie+ke.yaw)*vi));G.makeTranslation(0,6.5,0).multiply(Qe.makeRotationZ(-($s.br*Ie+ke.deck)*vi)).multiply(Se.makeTranslation(0,-6.5,0)),nt.multiplyMatrices(Ta,G),nt.decompose(Ge,Ve,A),me(ae.N,nt,Ve);for(let Be=0;Be<2;Be++){let dt=Be?37:-37;G.makeTranslation(0,0,dt).multiply(Qe.makeRotationY((Be?1:-1)*ke.deck*Ne*vi/ve)).multiply(Se.makeTranslation(0,0,-dt)),pt[Be].multiplyMatrices(Ta,G),pt[Be].decompose(Ge,Ve,A),me(ae.N+5+Be,pt[Be],Ve)}t.wheels.forEach((Be,dt)=>{G.makeTranslation(Be[0],Be[1],Be[2]).multiply(Qe.makeRotationX(se.roll)).multiply(Se.makeTranslation(-Be[0],-Be[1],-Be[2])),Qe.multiplyMatrices(pt[Be[2]>0?1:0],G),Qe.decompose(Ge,Ve,A),me(ae.N+1+dt,Qe,Ve)}),K.needsUpdate=!0;for(let Be=0;Be<2;Be++){let dt=ne[Be],Gt=xe[Be];Gt.fill(0);for(let Mt=0;Mt<dt.length;Mt++)Gt[R[Mt]]+=dt[Mt];for(let[Mt,L,$]of H){let ue=4*dt[Mt]*dt[L];ue&&(Gt[$]+=ue,Gt[R[Mt]]-=ue/2,Gt[R[L]]-=ue/2)}if(it){for(let Mt=0;Mt<o;Mt++)Gt[Mt]*=Ie;it.shape.forEach((Mt,L)=>Gt[o+L]=Mt*it.w)}}let Pr=Be=>Math.abs(xe[0][Be])+Math.abs(xe[1][Be]),ws=Array.from(xe[0],(Be,dt)=>dt).filter(Be=>Pr(Be)>.006).sort((Be,dt)=>Pr(dt)-Pr(Be)).slice(0,gu),Ou=[0,1].map(Be=>ws.reduce((dt,Gt)=>dt+xe[Be][Gt],0));for(let Be=0;Be<gu;Be++){let dt=ws[Be];D.value[Be]=dt??0;for(let Gt=0;Gt<2;Gt++)j.value[Be*2+Gt]=dt===void 0?0:xe[Gt][dt]/Ou[Gt]}let Aa=(.1+.62*_e*_e)*Ie+(se.gust||0)*.3,Ra=.45*Ae(Me,6.1,9.7,2);Y.value.set(Aa*(Ae(Me,23,37,0)*.6+Ra),Aa*(Ae(Me,27,33,3)*.6-Ra)),te.matrix.copy(B),te.matrixWorldNeedsUpdate=!0,ie.forEach(([Be,dt],Gt)=>{Ge.copy(ae.X[Be]).applyMatrix4(B),pe[Gt].set(Ge.x,Ge.y,Ge.z,dt)}),Z.value=it?2.4:t.gr/100,re.uniforms.uRip.value=(.05+.4*$e(6,29,se.speed)+.14*(se.gust||0))*Ie,it&&P.forEach(([Be,dt,Gt],Mt)=>{let L=ae.X[ae.id[Be]],$=ae.X[ae.id[dt]];ye.value[Mt].set(L.x/100,L.y/100,L.z/100,Gt),fe.value[Mt].set($.x/100,$.y/100+.001,$.z/100,Gt)});for(let[Be,dt]of[[ye,44],[fe,-44]])Ge.set(0,10.8,dt).applyMatrix4(Ee).multiplyScalar(.01),Be.value[P.length].set(Ge.x,Ge.y,Ge.z,.1);G.copy(B).multiply(Ee),t.wheels.forEach((Be,dt)=>ge[dt].set(Be[0],0,Be[2]).applyMatrix4(G));for(let Be=0;Be<4;Be++)Ge.set(Be&1?14:-14,8,Be&2?52:-52).applyMatrix4(G),pe[ie.length+Be].set(Ge.x,Ge.y,Ge.z,.16)}return{group:te,mesh:Q,shadow:ce,update:Xe,falls:q,parts:[{balls:pe.slice(0,ie.length),from:0,count:t.ni},{balls:pe.slice(ie.length),from:t.ni,count:t.nt*3-t.ni}],half:()=>Z.value,touching:()=>ye.value.slice(0,P.length).flatMap((B,se)=>[B,fe.value[se]].filter(de=>de.y-de.w<.09).map(de=>Xi(de.x*100,0,de.z*100).applyMatrix4(te.matrix))),wheels:ge,depthMat:k,weights:()=>Object.fromEntries(li.map((B,se)=>[B,+ne[0][se].toFixed(2),+ne[1][se].toFixed(2)]).filter(B=>B[1]||B[2]).map(B=>[B[0],[B[1],B[2]]])),meta:t,another:O,dark:W}}return O()}var Ib=.61,Vt=()=>({x:0,v:0});function Xt(i,e,t,n,s){return i.v+=((e-i.x)*t*t-2*n*t*i.v)*s,i.x+=i.v*s,i.x}var Gs=i=>{let e=Math.sin(i*12.9898+4.1414)*43758.5453;return 2*(e-Math.floor(e))-1},Db=i=>i*i*i*(i*(i*6-15)+10),m0=(i,e)=>{let t=Math.floor(i),n=i-t,s=Db(n),r=e*71.7;return 2*((1-s)*Gs(t+r)*n+s*Gs(t+1+r)*(n-1))},Hn=(i,e)=>m0(i,e)+.5*m0(i*2.17+3.1,e+.37);function g0(){let i=Vt(),e=Vt(),t=Vt(),n=Vt(),s=Vt(),r=Vt(),a=Vt(),o=Vt(),l=Vt(),c=Vt(),h=Vt(),g=Vt(),d=Vt(),u=Vt(),p=Vt(),_=Vt(),f=Vt(),m=Vt(),x=Vt(),b=Vt(),M=Vt(),T=Vt(),S=Vt(),v=Vt(),y=[Vt(),Vt(),Vt()],C=[Vt(),Vt(),Vt()],w=[i,e,t,n,s,r,a,o,l,c,h,g,d,u,p,_,f,m,x,b,M,T,S,v,...y,...C];_.x=1;let P=0,R=0,E=0,I=0,F=0,H=0,O=-1,z=-1,N={look:0,up:0,low:0,deck:0,rise:0,tuck:0,tuckL:0,tuckU:0,brakeL:0,brakeU:0,push:0,stand:1,deep:0,drift:0,busy:0,gaze:0,sail:0,sway:0,fore:0,bob:0,roll:0,pitch:0,twist:0,nod:0,hL:[0,0,0],hR:[0,0,0],kL:0,kR:0,yaw:0};function K(D,j,Y,W,re=0){if(!(W>0))return N;let k=D.fall>0,Q=D.t,te=Fe((D.psi-P)/Math.max(W,1e-4)+Y*D.v,-2,2);P=D.psi,R+=(Math.atan(D.v*te/9.81)/Ib-R)*Math.min(1,W*15),E=Math.abs(D.steer)>.7?E+W:0;let ce=D.v-I;F+=((Math.abs(ce)>3?0:Fe(ce/Math.max(W,1e-4),-12,12))-F)*Math.min(1,W*10),I=D.v;let ye=Math.max(1,Math.ceil(W*120)),fe=W/ye,Z=Math.abs(D.slip),ae=D.snow||0,q=D.vib||0,V=D.gust||0,J=D.stand??0,ee=$e(1.5,7,D.v),ne=$e(.6,4,Q),xe=Fe(.3+.45*q+1.3*ae*ee+3*Z+.5*V*ee+(D.wob||0)+.7*D.brake*ee,0,2.4),we=k?0:ne*(1-.62*D.tuck)*(1-.45*J)*(1-.4*D.push),Ce=we*(.55+.45*ee)*(.75+.5*xe),ke=k?0:Fe(D.steer*.6*Fe(D.v/9,.2,1)+R*.58+Fe(D.slip*1.7,-.75,.75),-1.25,1.25)*(1-.6*D.brake),Ye=k?0:Math.max($e(.5,1,E)*$e(9,13,D.v),$e(.1,.26,Z)*$e(4,8,D.v))*(1-D.brake),G=k?0:$e(.08,.26,Z)*$e(.3,.7,ae)*$e(4,8,D.v)*(1-D.brake),Qe=Math.max($e(.5,1,Math.abs(e.x)),Ye);H=Math.abs(ke)>.4?H+W:Math.max(0,H-W*3);let Se=$e(.1,1,H),nt=$e(.3,.8,Math.abs(ke)),Ee=Ce*(1-.6*nt)*.11*Hn(Q*.29,1),pt=Ce*(1-.5*nt)*(.15*Hn(Q*.29+.35,1)+.06*Hn(Q*.71,2)),Ve=.04*nt*Math.sin(Q*4.4+1.3*Hn(Q*.4,3)),Ge=ke*(.9+.1*Se)+Ee+Ve,U=ke*(.9+.13*Se)+j*.22*Fe(D.v/9,.3,1)*(1-.6*D.brake)+pt+Ve*1.6-V*.07*ee*(1-nt),A=t.x>=0?1:-1,ie=Math.floor(Q/.31);if(ie!==O){O=ie;let de=Gs(ie*3+1),be=Gs(ie*3+2),Pe=Gs(ie*3+3);if(Math.abs(de)<.07+.17*Math.min(xe,1.6)){let Me=Math.sign(be)*(.55+.45*Math.abs(Pe))*(.5+.9*xe)*we*(.4+.6*ee);x.v+=17*Me,M.v+=30*Me*Pe,y[0].v-=62*Me*(Pe>0?1:.5),C[0].v-=62*Me*(Pe>0?.5:1),y[1].v+=48*Math.abs(Me)*(Me<0?1:.35),C[1].v+=48*Math.abs(Me)*(Me>0?1:.35)}}let pe=Math.floor(Q/.17);if(pe!==z&&(z=pe,!k&&Math.abs(Gs(pe*5+.5))<.26*q)){let de=(.5+Math.abs(Gs(pe*5+1.5)))*ne;m.v-=22*de,y[1].v-=9*de,C[1].v-=11*de,b.v+=5*Gs(pe*5+2.5)*de}let ge=k?0:$e(.5,1.8,-F)*(1-D.brake)*(1-D.tuck)*$e(9,14,D.v)*(1-nt),Te=[0,1].map(de=>[Ce*(4.2*Hn(Q*.27,21+de)+1.6*Hn(Q*.9,23+de)),Ce*3.4*Hn(Q*.33,25+de),Ce*3.8*Hn(Q*.25,27+de)]),Ae=Ce*2.3*Hn(Q*.37,11),me=Ce*1.7*Hn(Q*.31,12),ve=Ce*4.5*Hn(Q*.33,13),Ne=k?0:Fe(re*.6,-.6,.6)+we*(.08+.2*J)*Hn(Q*.23,14),Xe=k?0:Se*$e(.3,.9,Math.abs(t.x))*(1-Fe(o.x,0,1))*(1-D.tuck);for(let de=0;de<ye;de++){let be=Math.abs(Ge)<Math.abs(t.x)&&Ge*t.x>=0?.74:1,Pe=e.v;Xt(i,Fe(j*.75+ke*.45,-1,1),12,1,fe),Xt(e,Fe(U,-1.25,1.25),7.2*be,.72,fe),Xt(t,Fe(Ge,-1.25,1.25),5.4*be,.8,fe),Xt(n,ke,10.5*be,.8,fe),Xt(s,Fe(n.x*.6+R*.55,-1,1),15,.9,fe),Xt(r,5.5*Fe(Math.abs(t.v)/2.6,0,1)*(1-Math.min(1,Math.abs(t.x)))**2-4.5*Math.min(1,Math.abs(R)),13,.8,fe),Xt(a,Qe,Qe>a.x?9:3.6,1,fe),Xt(o,Ye,Ye>o.x?5:3.5,1,fe),Xt(l,G*Math.sign(D.slip||1),8,1,fe);let Me=Math.max($e(.25,.7,Math.abs(t.x)),k?0:$e(.95,1.7,xe)*ee*(1-D.tuck));Xt(c,Me,Me>c.x?9:2.2,1,fe),Xt(h,D.tuck,D.tuck>h.x?11:6.5,1,fe),Xt(g,D.tuck,D.tuck>g.x?6.5:12,1,fe),Xt(u,D.brake,D.brake>u.x?9.5:6,1,fe),Xt(d,D.brake,D.brake>d.x?6.8:10,1,fe),Xt(p,D.push,11,1,fe),Xt(_,J,7,1,fe),Xt(f,k?0:Fe(F/7,-1,1),7.5,.5,fe),Xt(m,0,14,.33,fe),Xt(x,Ae,5.5,.5,fe),Xt(b,me,5,.55,fe),Xt(M,ve,6,.5,fe),Xt(T,Ne,6,1,fe),Xt(S,Xe,Xe>S.x?4.5:5,.75,fe),Xt(v,ge,ge>v.x?4.5:2.2,.9,fe);let De=Fe((e.v-Pe)/fe,-60,60),_e=S.x,it=Ze=>Te[Ze][0]-(Ze?-1:1)*(2.5*Math.max(0,-m.x)+6*v.x)+(A>0?Ze?0:-8:Ze?8:0)*_e,Ie=Ze=>Te[Ze][1]+(A>0==!Ze?21:-7)*_e+.5*m.x+(Ze?8:10)*v.x,Oe=Ze=>Te[Ze][2]+f.x*7*(Ze?1:.8);[y,C].forEach((Ze,Ct)=>{let Dn=Ct?74:56,bs=Ct?8:6.6;Ze[0].v+=(De*-13+(it(Ct)-Ze[0].x)*Dn-Ze[0].v*bs)*fe,Ze[0].x+=Ze[0].v*fe,Xt(Ze[1],Ie(Ct)+Math.abs(Ze[0].x)*.3,Ct?7.4:8.1,.5,fe),Xt(Ze[2],Oe(Ct),Ct?6.9:6.2,.52,fe)})}let B=1-Fe(a.x,0,1),se=.35+.65*$e(1,6,D.v);N.look=i.x,N.up=e.x,N.low=t.x,N.deck=Fe(s.x,-1.05,1.05)*(1-D.push),N.rise=r.x,N.tuckL=N.tuck=Fe(h.x,0,1)*B,N.tuckU=Fe(g.x,0,1)*B,N.brakeL=Fe(d.x,0,1)*se,N.brakeU=Fe(u.x,0,1)*se,N.push=Fe(p.x,0,1),N.stand=Fe(_.x,0,1),N.deep=Fe(o.x,0,1),N.drift=Fe(l.x,-1,1),N.sail=Fe(v.x,0,1),N.busy=Fe(Math.max(c.x,N.sail)+Ce*.32*Math.max(0,Hn(Q*.19,15))*(1-nt)+.45*we*(1-$e(6,15,D.v))*(1-J),0,1),N.gaze=T.x,N.sway=Fe(x.x,-6,6),N.fore=Fe(b.x+f.x*2.2,-6,6),N.bob=Fe(m.x,-4,3),N.roll=Fe(-x.x*1.25,-8,8),N.pitch=Fe(f.x*-6.5-b.x*1.1,-9,9),N.twist=Fe(M.x,-10,10),N.nod=Fe(f.x*3-m.x*.8,-6,6);for(let de=0;de<3;de++)N.hL[de]=Fe(y[de].x,-22,22),N.hR[de]=Fe(C[de].x,-22,22);return N.kL=Fe(x.x*1.3+Ce*2.2*Hn(Q*.41,31),-7,7),N.kR=Fe(x.x*1.3+Ce*2.2*Hn(Q*.36,32),-7,7),N.yaw=k?0:D.brake*ee*3.2*Hn(Q*2.1,33),N}return{m:N,step:K,reset(D){for(let j of w)j.x=j.v=0;_.x=D.stand??0,p.x=D.push||0,P=D.psi,I=D.v,R=E=F=H=0}}}var v0=(i,e,t,n)=>i<e?e-n*(1-Math.exp((i-e)/n)):i>t?t+n*(1-Math.exp((t-i)/n)):i;function xu(){let i={back:4.9,d:.4,yaw:0,roll:0,fov:36,low:0,head:null,s:0,side:1,round:0,dist:4.75,la:30,near:0,still:1},e=g0(),t=new je,n=new je,s=new X,r=new X,a=new X,o=new X,l=new X(.01,.01,.01),c=new ft,h=new ft,g=new fn(0,0,0,"YXZ"),d={d:0,ahead:0,tilt:0,struck:!1,d0:0,s0:0,yaw:0,off:0},u={},p=null,_=null,f=null,m=!1;function x(y,C,w,P,R,E){return C.at(w,P,0,a),C.at(w+.5,P,0,r),y.setFromEuler(g.set(Math.asin(Fe(r.sub(a).normalize().y,-1,1)),-R,E))}function b(y){return!f||y.fall>0?!1:(f=null,d.ahead=d.tilt=0,i.back=4.85,i.d=y.d*.72+.06,i.yaw=i.roll=i.low=i.round=0,e.reset(y),m=!0,!0)}function M(y,C,w,P,R,E){let I=(ne,xe,we)=>ne+(xe-ne)*Math.min(1,P*we),F=!!f,H=F?d.d:C.d,O=C.s+(F?d.ahead*.92:0),z=C.mode==="end",N=$e(5,29,C.v),[K,D,j]=Re.cam,Y=w.kappa(C.s),W=w.path(C.s).th+C.psi;(i.head===null||Math.abs(C.s-i.s)>25||m)&&(i.head=W),i.s=C.s,C.mode!=="pause"&&(i.still=C.mode==="menu"||C.mode==="load"?1:C.mode==="count"?$e(0,1,C.count/3.2):I(i.still,0,4));let re=i.still,k=(ne,xe)=>ne+(xe-ne)*re;i.head=I(i.head,W,2.4);let Q=Fe(W-i.head,-K,K),te=Fe(Math.max(C.brake,$e(.12,.3,Math.abs(C.slip))*$e(4,9,C.v))+(F?.75:0)+(z?.6:0),0,1);Math.abs(Q)>.05&&(i.side=Math.sign(Q)),i.round=I(i.round,te*D*i.side*(1-re),1.9);let ce=Fe(Q+i.round,-K,K)-C.psi,ye=k(4.45+.45*N*C.tuck-1.35*te*(z?0:1)+(z?1.6:0),4.75);i.dist=I(i.dist,ye,z?1:1.9),i.back=i.dist*Math.cos(ce);let fe=O-i.back,[Z,ae]=_?_(fe):[-9,9];i.d=I(i.d,v0(H*k(.8,.72)+.06*re+i.dist*Math.sin(ce),Z+.45,ae-.45,.5),k(5,3.6)),i.yaw=I(i.yaw,C.psi*.55,3),i.roll=I(i.roll,-C.phi*.16*(F?.7:1)-e.m.low*.03-Fe(Y*C.v*C.v/9.81,-.7,.7)*.11-Q*.1,3),i.fov=I(i.fov,k(Math.min(j,40+20*N*(.55+.45*C.tuck)-6*te),37),2),i.low=I(i.low,F?1:0,2.4),i.la=I(i.la,Fe(.9/Math.max(Math.abs(w.kappa(C.s+5)),Math.abs(Y),1e-4),8,30)*(1-.45*te),2.5),i.near=I(i.near,k(.22+.3*te,0),3),C.shake=Math.max(0,C.shake-P*.5);let q=C.t,V=.0015*(C.v/17)**1.5+C.shake*.035,J=7e-4*N*C.vib,ee=E?.h??k(1.24-.2*N-.2*te*(1-.5*i.low)-.3*i.low*(1-.45*N),1.56);if(w.at(fe,i.d,0,a),a.y=Math.max(a.y,w.at(fe,0,0,r).y)+ee,y.position.copy(a),w.at(fe+i.la,i.d*.55+H*.2,0,r),r.y+=ee-1.08*(i.la/30)**.5,r.sub(a).normalize(),w.at(O,H,0,o),o.y+=.95-.35*i.low,o.sub(a).normalize(),r.lerp(o,i.near).add(a),y.up.set(0,1,0),y.lookAt(r),y.rotateY(-i.yaw*.3+(Math.sin(q*7.3)+Math.sin(q*12.7+1))*V),y.rotateX((Math.sin(q*8.9+2)+Math.sin(q*15.1))*V+Math.sin(q*61)*Math.sin(q*7.7)*J-.04*i.low),y.rotateZ(i.roll),y.aspect=R,y.fov=E?.fov??(R<1.2?i.fov*1.25:i.fov),E?.free){let ne=E.free;w.at(C.s+(F?d.ahead:0),H,0,a),y.position.set(a.x+ne[0],a.y+ne[1],a.z+ne[2]),y.lookAt(a.x+ne[3],a.y+ne[4],a.z+ne[5]),ne[6]&&y.rotateZ(ne[6])}y.updateProjectionMatrix(),y.updateMatrixWorld(!0)}function T(y,C,w,P,R){let E=Fe(y.v*1.1,8,26);e.step(y,w,C.kappa(y.s),P,(C.kappa(y.s+E*.33)+C.kappa(y.s+E*.66)+C.kappa(y.s+E))/3*E),y.fall>0&&p&&(f||(f=p.begin(y),Object.assign(d,{struck:!1,d0:y.d,s0:y.s,yaw:y.phi,off:Math.sin(y.psi)})),p.read(y.fall*Ri));let I=f?f.w:0,[F,H]=f?_(y.s):[0,0],O=d.d0+d.off*(y.s-d.s0),z=K=>v0(K,Math.min(d.d0,F-.5),Math.max(d.d0,H+.5),.9);if(f){d.ahead=I*f.ahead,d.d=z(O+I*f.side);let K=y.s+d.ahead,[D,j]=[-.5,.5].map(Y=>C.at(K,d.d+Y,0,r).y);d.tilt+=(I*Math.atan(j-D)-d.tilt)*Math.min(1,P*9),C.at(K,d.d,0,s),x(c,C,K,d.d,C.path(K).th+d.yaw,d.tilt)}else C.at(y.s,y.d,0,s),x(c,C,y.s,y.d,C.path(y.s).th+y.phi,0);if(t.compose(s,c,l),n.copy(t),f){let K=f.board,D=y.s+K.ahead,j=z(O+K.side);x(h,C,D,j,C.path(D).th+d.yaw,0).multiply(K.turn),C.at(D,j,K.up/100,o).add(r.set(0,-.108,0).applyQuaternion(h)),C.at(y.s,O,0,a),n.compose(a.lerp(o,I),c.clone().slerp(h,I),l)}let N=m||R?.snap;return m=!1,Object.assign(u,{push:y.push,ph:y.ph,brake:y.brake,m:e.m,t:y.t,fall:f,vib:y.vib,roll:-y.roll,speed:y.v,stand:y.stand,gust:y.gust,snap:N,force:R?.force})}function S(y){return!f||d.struck||y.fall*Ri<f.hit?!1:d.struck=!0}function v(y,C){a.copy(s).y+=.012,y.compose(a,c,r.set(C,1,C))}return{view:i,motion:e,root:t,board:n,at:s,body:d,camera:M,place:T,under:v,back:b,struck:S,get falling(){return f},use(y,C){p=y,_=C}}}var yu=.55,x0={near:.68,far:.92,shadow:.5,fade:[.45,2.1],least:0,back:[-.9,.5]},Nb={near:1,far:1,shadow:.9,fade:[.15,.85],least:.3,back:[-2.6,-1.4]};function y0(i,e){let t=i.another({away:!0}),n=xu(),s=new kn,r=t.mesh.material.uniforms,a={s:zn,d:yu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,snow:0,fall:0,which:-1,t:0,ph:.7,vib:0,roll:0,stand:1,gust:0},o={R:a,scene:s,who:t,shadow:t.shadow,balls:t.parts.flatMap(g=>g.balls),head:t.parts[0].balls[2],ahead:0,alpha:0,player:null,name:""},l=0,c=!0,h=x0;return n.use(t.falls,e.edges),s.add(t.group),t.shadow.visible=!1,o.be=(g,d="",u=Re.ghost,p=!1)=>{o.player=g,o.name=d,h=p?Nb:x0,r.uTint.value.set(...u),o.reset()},o.reset=()=>{a.fall=0,Object.assign(a,{s:zn,d:yu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,which:-1,ph:.7,stand:1}),n.back(a),n.motion.reset(a),l=0,c=!0},o.step=(g,d,u,p,_)=>{if(o.alpha=0,t.shadow.visible=!1,!o.player)return;let f=a.fall>0;o.player.read(g,a),f&&!(a.fall>0)&&(n.back(a),n.motion.reset(a),l=0,c=!0);let[m,x]=e.edges(a.s),b=a.s>u.s0+1&&a.s<u.s0+(u.n-3)*u.step,M=a.s-d.s,T=a.d-d.d;a.snow+=((a.d<m||a.d>x?1:e.snowAt(a.s,a.d))-a.snow)*Math.min(1,p*14),a.t=d.t+3.7,a.ph=a.push>.05?a.ph+p*1.28:.7,a.vib=Fe(a.v/18,0,1)*Ot(1,.35,a.snow),a.roll+=a.v*p/.037,a.gust=d.gust,a.stand+=((a.v<.5&&a.push<.2&&!(a.fall>0)?1:0)-a.stand)*Math.min(1,p*5);let S=Ot(h.least,1,$e(...h.fade,Math.hypot(M*.7,T)))*$e(...h.back,M),v=1-$e(o.player.total+.4,o.player.total+1.8,g),y=1-$e(.86,.99,a.fall);l+=((b?1:0)-l)*Math.min(1,p*4);let C=l*S*v*y*(1-$e(210,260,M));o.ahead=M,!(!b||M<h.back[0])&&(t.update(n.root,n.place(a,u,a.steer,p,c?{snap:!0}:null),n.board),c=!1,n.under(t.shadow.matrix,t.half()),t.shadow.matrixWorldNeedsUpdate=!0,_(r,a,u),r.uSnowy.value=Re.snowy(a.s,$e),o.alpha=C*Ot(h.near,h.far,$e(12,60,M)),t.dark.value=C*h.shadow*(1-$e(30,55,M)),t.shadow.visible=t.dark.value>.01)},o}var br=10,wr=[["s",100],["d",100],["phi",250],["psi",250],["steer",50],["push",15],["tuck",15],["brake",15]],Qn=wr.length,_0=1;function M0(){let i=[],e=[],t=null,n=0,s=r=>wr.map(([a])=>r[a]);return{start(r){i.length=e.length=0,n=0,t=s(r),t.forEach((a,o)=>i.push(Math.round(a*wr[o][1])))},note(r,a){let o=s(r);for(let l=i.length/Qn;l/br<=a;l++){let c=a>n?(l/br-n)/(a-n):1;o.forEach((h,g)=>i.push(Math.round(Ot(t[g],h,c)*wr[g][1])))}t=o,n=a},fell(r,a){e.push([Math.max(0,r),a])},ride:r=>({t:r,rows:Int32Array.from(i),falls:e.map(a=>[...a])})}}async function b0(i,e){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new e("deflate"))).arrayBuffer())}async function _u({t:i,rows:e,falls:t}){let n=[_0],s=e.length/Qn,r=o=>{for(o=o<0?-2*o-1:2*o;o>127;o=Math.floor(o/128))n.push(o%128+128);n.push(o)};r(Math.round(i*1e3)),r(s),r(t.length);for(let[o,l]of t)r(Math.round(o*100)),r(l);for(let o=0;o<Qn;o++)for(let l=0,c=0;l<s;l++)r(e[l*Qn+o]-c),c=e[l*Qn+o];let a="";for(let o of await b0(Uint8Array.from(n),CompressionStream))a+=String.fromCharCode(o);return btoa(a).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}async function w0(i){try{let e=await b0(Uint8Array.from(atob(i.replaceAll("-","+").replaceAll("_","/")),l=>l.charCodeAt(0)),DecompressionStream),t=0,n=()=>{let l=0,c=1;for(;;){let h=e[t++];if(h===void 0)throw 0;if(l+=h%128*c,h<128)break;c*=128}return l%2?-(l+1)/2:l/2};if(e[t++]!==_0)return null;let s=n()/1e3,r=n(),a=Array.from({length:Math.min(99,n())},()=>[n()/100,n()]);if(!(r>10&&r<6100)||Math.abs(r/br-s)>.25)return null;let o=new Int32Array(r*Qn);for(let l=0;l<Qn;l++)for(let c=0,h=0;c<r;c++)o[c*Qn+l]=h+=n();for(let l=1;l<r;l++)if(o[l*Qn]<o[l*Qn-Qn])return null;return o[(r-1)*Qn]/wr[0][1]>$n-5?{t:s,rows:o,falls:a}:null}catch{return null}}function S0({t:i,rows:e,falls:t},n){let s=e.length/Qn,r=(a,o)=>e[Math.min(s-1,Math.max(0,a))*Qn+o]/wr[o][1];return{total:i,read(a,o){let l=Math.max(0,a*br),c=Math.min(Math.floor(l),s-2),h=Math.min(l-c,1);wr.forEach(([g],d)=>{let u=r(c,d),p=r(c+1,d);if(d>1)o[g]=Ot(u,p,h);else{let _=p-u,f=c>0?(p-r(c-1,d))/2:_,m=c+2<s?(r(c+2,d)-u)/2:_;o[g]=u+h*(f+h*(3*_-2*f-m+h*(f+m-2*_))),d||(o.v=Math.max(0,(f+h*(2*(3*_-2*f-m)+3*h*(f+m-2*_)))*br/Math.cos(o.psi||0)))}}),l>s-1&&(o.s+=o.v*(l-s+1)/br),o.slip=o.phi-o.psi,o.fall=0,o.which=-1;for(let[g,d]of t)a>g&&a<g+n&&(o.fall=(a-g)/n,o.which=d);return o},when(a){let o=0,l=s-1;if(a>=r(l,0))return i;for(;l-o>1;){let h=o+l>>1;r(h,0)<=a?o=h:l=h}let c=r(l,0)-r(o,0);return(o+(c>0?Math.min(1,Math.max(0,(a-r(o,0))/c)):0))/br}}}var Mu={apiKey:"AIzaSyC51hZj2Tz34ta0u2X6G4ji5ea_694EFwY",authDomain:"bogaz-taksi-bda1d.firebaseapp.com",projectId:"bogaz-taksi-bda1d",appId:"1:875844678581:web:04a8db0c0e332f1c82dffc",databaseURL:"https://bogaz-taksi-bda1d-default-rtdb.europe-west1.firebasedatabase.app"},Uo=new URLSearchParams(location.search).get("net")==="local",pa=`${ms}/${Re.id}`,Fb=9e3,E0=50,ci=Uo||!!window.__N;async function Sr(i,e="",t){if(Uo)return Ob(i,e,t);let n=await fetch(`${Mu.databaseURL}/ky/${i}.json${e}`,{signal:AbortSignal.timeout(Fb),cache:"no-store",...t});if(!n.ok)throw new Error("board "+n.status);return n.json()}var T0=null,Ld=()=>T0??=import(new URL(window.__N,document.baseURI).href).catch(i=>{throw T0=null,i});async function Cd(){return Uo?(xt.get("sahte.ben")||xt.set("sahte.ben","u"+Math.random().toString(36).slice(2,9)),{uid:xt.get("sahte.ben"),token:async()=>""}):(await Ld()).signIn(Mu)}var R0=([i,e])=>e&&typeof e.n=="string"&&e.t>0?[{id:i,n:e.n,t:+e.t,falls:+e.d||0,phone:e.c==="t",at:+e.z||0}]:[],Ub=i=>Object.entries(i||{}).flatMap(R0).sort((e,t)=>e.t-t.t||e.at-t.at),Er=null,A0=0,pn={get id(){return xt.get("no")},async top(i=!1){return Er&&!i&&Date.now()-A0<2e4||(Er=Ub(await Sr(pa+"/t",`?orderBy=${encodeURIComponent('"t"')}&limitToFirst=${E0}`)),A0=Date.now()),Er},async place(i){let e=await pn.top();return e.length<E0||i<=e.at(-1).t?e.filter(t=>t.t<i).length+1:Object.keys(await Sr(pa+"/t",`?orderBy=${encodeURIComponent('"t"')}&endAt=${i-1}&limitToFirst=3000`)||{}).length+1},async one(i){return R0([i,await Sr(`${pa}/t/${encodeURIComponent(i)}`)])[0]||null},async ghost(i,e){let t=await Sr(`${pa}/g/${encodeURIComponent(i)}`);return t&&t.t===e&&typeof t.k=="string"?t.k:null},async send({n:i,t:e,falls:t,k:n}){let s=await Cd();await Sr(pa,"?auth="+await s.token(),{method:"PATCH",body:JSON.stringify({["t/"+s.uid]:{n:i,t:e,d:Math.min(99,t),c:_n?"t":"b",z:{".sv":"timestamp"}},["g/"+s.uid]:{t:e,k:n}})}),xt.set("no",s.uid),Er=null},async rename(i,e){let t=await Cd(),n="?auth="+await t.token();for(let s of e)await Sr(`${ms}/${s}/t/${t.uid}`,n,{method:"PATCH",body:JSON.stringify({n:i})});Er=null},async erase(){let i=await Cd();await Sr(pa,"?auth="+await i.token(),{method:"PATCH",body:JSON.stringify({["t/"+i.uid]:null,["g/"+i.uid]:null})}),Er=null}};async function Ob(i,e,t){if(await new Promise(d=>setTimeout(d,120)),xt.get("sahte.kopuk")==="1")throw new Error("board offline");let n=JSON.parse(xt.get("sahte")||"{}"),s=d=>d.split("/").reduce((u,p)=>u?.[p],n);if(!t){let d=new URLSearchParams(e),u=s(i)??null;if(!d.has("orderBy")||!u)return u;let p=d.has("endAt")?+d.get("endAt"):1/0;return Object.fromEntries(Object.entries(u).filter(([,_])=>_.t<=p).sort((_,f)=>_[1].t-f[1].t).slice(0,+d.get("limitToFirst")))}let r=xt.get("sahte.ben"),a=JSON.parse(JSON.stringify(n));for(let[d,u]of Object.entries(JSON.parse(t.body))){let p=`${i}/${d}`.split("/"),_=p.pop(),f=p.reduce((m,x)=>m[x]??={},n);u===null?delete f[_]:f[_]=u?.z?{...u,z:Date.now()}:u}let[o,l]=i.split("/"),c=n[o]?.[l]?.t?.[r],h=n[o]?.[l]?.g?.[r],g=a[o]?.[l]?.t?.[r];if(c&&(c.t!==h?.t||c.t>(g?.t??6e5)||c.t<2e4||h.k.length>14e3||h.k.length<200))throw new Error("board 401");return xt.set("sahte",JSON.stringify(n)),{}}var C0=i=>i.replace(/[a-z]/g,e=>String.fromCharCode((e.charCodeAt(0)-97+13)%26+97)).split(" "),L0=i=>i.replace(/(.)\1+/gu,"$1"),kb=C0("bebfch lneenx lnenx fvxgve fvxrlvz fvxvf fvxvx nzpvx nzvanx tning crmrirax xnucr voar fheghx tbgirera frersfvm trevmrxnyv xnygnx shpx avttre avttn snttbg ovgpu juber cravf intvan uvgyre encvfg cbea crqbsvy").map(L0),Bb=C0("fvx nzx nzd nd bp cvp tbg qvpx pbpx nffubyr fuvg phag fyhg anmv"),zb=i=>i.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu,"").replaceAll("\u0131","i").replace(/[013457]/g,e=>({0:"o",1:"i",3:"e",4:"a",5:"s",7:"t"})[e]),Pd=i=>[...String(i).normalize("NFC").replace(/[^\p{L}\p{M}\p{N} ._-]/gu,"").replace(/\s+/g," ").trim()].slice(0,16).join("").trim();function Oo(i){let e=Pd(i),t=zb(e);if([...e].length<2||!/[\p{L}\p{N}]/u.test(e))return"n_short";let n=L0(t.replace(/[^\p{L}]/gu,""));return kb.some(s=>n.includes(s))||t.split(/[^\p{L}]+/u).some(s=>Bb.includes(s))?"n_bad":""}var Dt=i=>document.getElementById(i),ko=["up","top","me","off"],bu=i=>Jn(i/1e3,2),Id=new URLSearchParams(location.search).get("hayalet");function P0({ui:i,against:e,begin:t}){let n=ci?xt.get("rakip")||"up":"me",s=null,r=0,a=!1,o=null;ko.includes(n)||(n="up"),Id&&ci&&(n="#"+Id);let l=()=>{try{let E=JSON.parse(xt.get("kayit."+Re.id)||"null");return E&&E.v===ms&&E.t>0&&E.k?E:null}catch{return null}},c=E=>xt.set("kayit."+Re.id,JSON.stringify({v:ms,...E})),h=()=>xt.get("ad")||"",g=new Map;async function d(E){let I=E.id+E.t;if(!g.has(I)){let F=await w0(E.k||await pn.ghost(E.id,E.t)||"");g.set(I,F&&Math.abs(F.t*1e3-E.t)<2?F:null)}return g.get(I)}async function u(){let E=l(),I=E&&{id:"me",n:Ue("g_you"),t:E.t,k:E.k,me:!0};if(n==="off")return null;if(n==="me"||!ci)return I;try{if(n[0]==="#"){let O=n.slice(1);return O===pn.id?I:(await pn.top()).find(z=>z.id===O)||await pn.one(O)||I}let F=(await pn.top()).filter(O=>O.id!==pn.id),H=E?F.filter(O=>O.t<E.t):F;return(n==="top"?H[0]:H.at(-1))||I}catch{return I}}async function p(){let E=++r;_(!0);let I=await u(),F=null;try{F=I&&await d(I)}catch{}if(E!==r)return!1;if(I&&!F&&!I.me){let H=l();if(I=H&&{id:"me",n:Ue("g_you"),t:H.t,k:H.k,me:!0},F=I&&await d(I),E!==r)return!1}return s=F?I:null,e(F,s&&(s.me?Ue("g_you"):s.n)),_(),!!F}function _(E){let I=n[0]==="#"?"":Ue("g_"+n);Dt("riv").hidden=!ci&&!l(),Dt("riv").textContent=Ue("g_vs",E?Ue("g_wait"):s?s.me?`${Ue("g_me")} \xB7 ${Ue("sec",bu(s.t))}`:`${s.n} \xB7 ${Ue("sec",bu(s.t))}${I?` (${I})`:""}`:Ue("g_off"))}Dt("riv").addEventListener("click",async E=>{E.currentTarget.blur();let I=s?.id;for(let F=0;F<ko.length&&(n=ko[(ko.indexOf(n)+1)%ko.length],(await u())?.id===I);F++);xt.set("rakip",n),p()});let f=E=>Dt("erank").textContent=E;function m(){let E=l();Dt("esave").hidden=!ci||!E||!!E.s||!!h(),Dt("share").hidden=!ci||!E?.s}async function x(E){let I=l();if(!ci||!I||!h()||a)return;a=!0,E||f(Ue("r_send"));let F=h();try{await pn.send({n:F,t:I.t,falls:I.d,k:I.k}),c({...l(),s:F}),f(Ue("r_place",await pn.place(I.t)))}catch{f(E?"":Ue("r_fail"))}a=!1,m(),p()}async function b(E,I){f(""),m();let F=l();if(E.ok&&I){let H=Math.round(E.t*1e3);if(!F||H<F.t)return c(F={t:H,d:E.falls,k:await _u(I),s:""}),g.delete("me"+H),m(),h()?x():p()}if(!(!ci||!F)){if(!F.s)return x();pn.place(F.t).then(H=>f(Ue("r_place",H)),()=>{})}}let M="menu",T=(E,I,F)=>{let H=document.createElement(E);return I&&(H.className=I),F!==void 0&&(H.textContent=F),H},S=E=>E?new Date(E).toLocaleDateString(Ao(),{day:"numeric",month:"short"}):"";function v(E,I){let F=E.id===pn.id,H=T("li",F?"me":""),O=T("button","quiet",Ue("b_race")),z=Oo(E.n)==="n_bad";return H.append(T("b","",String(I)),T("span","nm",F?Ue("b_you",E.n):z?"\u2022\u2022\u2022":E.n),T("span","tm",bu(E.t)),T("span","x",E.falls?E.falls===1?Ue("b_fall1"):Ue("b_falls",E.falls):Ue("b_fall0")),T("span","x",S(E.at)),O),O.addEventListener("click",async()=>{O.textContent="\u2026",n=F?"me":"#"+E.id,await p()?t():(i.toast(Ue("g_gone")),O.textContent=Ue("b_race"))}),H}async function y(){let E=Dt("rows"),I=Dt("bnote"),F=l();Dt("bname").textContent=Ue(h()?"n_edit":"n_new"),Dt("bname").hidden=!h()&&!F,Dt("bdel").hidden=!F?.s,Dt("bdel").textContent=Ue("n_del"),E.children.length||(I.textContent=Ue("b_wait"));try{let H=await pn.top(!0),O=H.map((z,N)=>v(z,N+1));if(F?.s&&!H.some(z=>z.id===pn.id)){let z=await pn.one(pn.id);z&&O.push(v(z,await pn.place(z.t)))}I.textContent=H.length?"":Ue("b_none"),E.replaceChildren(...O),E.querySelector(".me")?.scrollIntoView({block:"center"})}catch{I.textContent=Ue("b_off"),E.replaceChildren()}}let C={open(){M=document.documentElement.dataset.scr,Dt("rows").replaceChildren(),i.show("board"),y()},close(){if(w())return R();i.show(M)},get busy(){return w()||document.documentElement.dataset.scr==="board"},done:b,pick:p,named:E=>h()?E():P(E),async start(){let E=l();E&&!E.s&&h()?await x(!0):await p()&&Id&&s&&!s.me&&i.toast(Ue("g_call",s.n)),m()},paint(){_(),f("")}};Dt("tab1").hidden=Dt("tab2").hidden=!ci,Dt("tab1").addEventListener("click",C.open),Dt("tab2").addEventListener("click",C.open),Dt("bclose").addEventListener("click",C.close),Dt("bdel").addEventListener("click",async E=>{let I=E.currentTarget;if(I.textContent!==Ue("n_del2"))return I.textContent=Ue("n_del2");try{await pn.erase(),c({...l(),s:""}),xt.set("ad",""),i.toast(Ue("n_gone"))}catch{i.toast(Ue("b_off"))}m(),y(),p()});let w=()=>Dt("name").classList.contains("on");function P(E){o=E,Dt("nin").value=h(),Dt("nin").placeholder=Eo()?Ue("n_title"):"",Dt("nerr").textContent="",Dt("name").classList.add("on"),Dt("nin").focus()}function R(){Dt("nin").blur(),Dt("name").classList.remove("on"),setTimeout(()=>scrollTo(0,0),80)}return Dt("name").addEventListener("submit",async E=>{E.preventDefault();let I=Pd(Dt("nin").value),F=Oo(I);if(F)return Dt("nerr").textContent=Ue(F);let H=h();if(xt.set("ad",I),R(),H&&H!==I){let O=Object.keys(Bs).filter(z=>{try{let N=JSON.parse(xt.get("kayit."+z)||"null");return N?.s&&N.v===ms}catch{return!1}});try{O.length&&await pn.rename(I,O)}catch{i.toast(Ue("b_off")),xt.set("ad",H)}}o?.()}),Dt("ncancel").addEventListener("click",R),Dt("esave").addEventListener("click",()=>P(()=>x())),Dt("bname").addEventListener("click",()=>P(async()=>{l()&&!l().s&&await x(),y()})),Dt("share").addEventListener("click",E=>{E.currentTarget.blur();let I=l(),F=`${location.origin}${location.pathname}?h=${Re.id}&hayalet=${pn.id}`;i.share(Ue("sharet",Ue(Re.id+"_name"),bu(I.t)),F)}),m(),C}var Hb="ky/oda";async function I0(){return Uo?Gb():(await Ld()).rooms(Mu,Hb)}var Vb="s"+Math.random().toString(36).slice(2,9);async function Gb(){let i=new BroadcastChannel("karliyol.oda"),e=new Set,t={},n=[],s=!1,r=d=>d.split("/").filter(Boolean),a=d=>r(d).reduce((u,p)=>u?.[p],t)??null,o=d=>d==null?null:JSON.parse(JSON.stringify(d),(u,p)=>p?.[".sv"]?Date.now():p);function l(d,u){let p=r(d),_=p.pop(),f=t,m=[];for(let x of p)m.push([f,x]),f=f[x]??={};u===null?delete f[_]:f[_]=u;for(let[x,b]of m.reverse())Object.keys(x[b]).length||delete x[b]}function c(d,u=!0){u&&(d=Object.fromEntries(Object.entries(d).map(([_,f])=>[_,o(f)])));let p=Object.keys(d);for(let _ of p)l(_,o(d[_]));u&&i.postMessage({o:d});for(let _ of[...n])p.some(f=>`${f}/`.startsWith(`${_.p}/`)||`${_.p}/`.startsWith(`${f}/`))&&_.run()}i.onmessage=({data:d})=>{d.ask?i.postMessage({tree:t}):d.tree?(s||(t=d.tree),s=!0):c(d.o,!1)},i.postMessage({ask:1});for(let d=0;d<20&&!s;d++)await new Promise(u=>setTimeout(u,120));s=!0;let h=()=>{e.size&&c(Object.fromEntries([...e].map(d=>[d,null]))),e.clear()};addEventListener("pagehide",h);let g=(d,u)=>{let p={p:d,run:u};return n.push(p),()=>n=n.filter(_=>_!==p)};return{uid:Vb,now:()=>Date.now(),get:async d=>o(a(d)),set:async(d,u)=>c({[d]:u}),update:async(d,u)=>c(Object.fromEntries(Object.entries(u).map(([p,_])=>[`${d}/${p}`,_]))),remove:async d=>c({[d]:null}),on(d,u){return u(o(a(d))),g(d,()=>u(o(a(d))))},each(d,u){let p=new Map,_=()=>{for(let[f,m]of Object.entries(a(d)||{})){let x=JSON.stringify(m);p.get(f)!==x&&(p.set(f,x),u(f,o(m)))}};return _(),g(d,_)},connected(d){return d(!0),()=>{}},whenGone:async d=>e.add(d),stay:async d=>e.delete(d),stamp:{".sv":"timestamp"},close:h,open(){}}}var Dd=i=>Math.round(Fe(i,0,1)*15),D0=(i,e,t,n)=>[i*1e3,e.s*100,e.d*100,e.v*50,e.phi*250,e.psi*250,e.steer*50,Dd(e.push)+16*Dd(e.tuck)+256*Dd(e.brake),t,n*100].map(Math.round).join();function N0(i){let e=null,t=0,n=0,s=-1,r=[],a={phi:0,psi:0,steer:0,push:0,tuck:0,brake:0},o=(l,c)=>{let h=Fe(c-l.t,0,.9);return[l.s+l.v*Math.cos(l.psi)*h,l.d+l.v*Math.sin(l.psi)*Math.min(h,.4)]};return{get total(){return e?e.t+2.6:1e9},get heard(){return e?e.t:-1},gone:l=>!!e&&l-e.t>3&&e.s<$n,push(l){let c=String(l).split(",").map(Number);if(c.length!==10||!c.every(Number.isFinite))return;let h={t:c[0]/1e3,s:Fe(c[1]/100,0,1e4),d:Fe(c[2]/100,-12,12),v:Fe(c[3]/50,0,40),phi:Fe(c[4]/250,-1.5,1.5),psi:Fe(c[5]/250,-1.5,1.5),steer:Fe(c[6]/50,-1,1),push:(c[7]&15)/15,tuck:(c[7]>>4&15)/15,brake:(c[7]>>8&15)/15,which:c[8],fell:c[9]/100};if(!(e&&h.t<=e.t)){if(e&&s>=0){let[g,d]=o(e,s),[u,p]=o(h,s);t+=g-u,n+=d-p,Math.hypot(t,n)>9&&(t=n=0)}e=h,r.push([h.t,h.s])}},read(l,c){let h=s<0?1:Fe(l-s,0,.25);if(s=l,!e)return Object.assign(c,{s:zn,d:i,v:0,phi:0,psi:0,slip:0,steer:0,push:0,tuck:0,brake:0,fall:0,which:-1});let g=Math.exp(-h/.16),d=1-Math.exp(-h*15),[u,p]=o(e,l);t*=g,n*=g,c.s=u+t,c.d=p+n,c.v=l-e.t>1?0:e.v;for(let f in a)c[f]=a[f]+=(e[f]-a[f])*d;c.slip=c.phi-c.psi;let _=e.which>=0?(l-e.fell)/Ri:0;return c.fall=_>0&&_<1?_:0,c.which=e.which,c},when(l){if(!e)return 0;if(l>e.s)return e.t+(l-e.s)/Math.max(e.v,4);let c=r.length-1;for(;c>0&&r[c][1]>l;)c--;let[h,g]=r[c],[d,u]=r[c+1]||r[c];return u>g?h+(Fe((l-g)/(u-g),0,1)||0)*(d-h):h}}}var un=i=>document.getElementById(i),F0="ABCDEFGHJKLMNPRSTUVYZ",Wb=4600,qb=.1,ma=[[[0,0,0,0],"#e0404a"],[[.12,.42,1.9,1],"#5b8cff"],[[1.7,.85,.05,1],"#f5b02e"],[[.25,1.3,.35,1],"#3ecb74"]],wu=ma.length;function U0({ui:i,askName:e,race:t,back:n}){let s=null,r="",a=null,o={},l=[],c=0,h=0,g=0,d=new Map,u=-1,p=[-1,0],_=0,f=0,m=0,x=new Map,b="",M=()=>Object.entries(o).map(([Z,ae])=>({id:Z,...ae,me:Z===s?.uid})).sort((Z,ae)=>Z.z-ae.z||(Z.id<ae.id?-1:1)),T=()=>xt.get("ad")||"",S=Z=>Math.min(wu-1,Math.max(0,Z.r|0)),v=(Z,ae)=>{let[q,V,J]=String(Z.b||"").split(":").map(Number);return q===ae?{ms:V,falls:J}:null},y=Z=>Oo(Z.n)==="n_bad"?"\u2022\u2022\u2022":Z.n,C=()=>!!a&&a.s===s?.uid,w=()=>!!a?.y&&!!a.t&&s.now()<a.t+(Co+6)*1e3&&M().some(Z=>Z.h===a.y&&!v(Z,a.y)),P=()=>(s.now()-g)/1e3,R=Z=>Promise.race([Z,new Promise((ae,q)=>setTimeout(()=>q(new Error("no answer")),12e3))]);async function E(Z){if(f||r)return;let ae=f=++m,q=()=>{if(ae!==f)throw"gone"};b="",ye();let V="";try{s??=await R(I0()),q();let J=s.uid,ee={n:T(),z:s.stamp};if(Z){let ne=await R(s.get(Z)),xe=Object.entries(ne?.k||{}).filter(([we])=>we!==J);if(q(),!xe.length||!ne.b)throw"l_none";if(ne.b.h!==Re.id){if(!Bs[ne.b.h])throw"l_none";s.close(),location.search=`?h=${ne.b.h}&oda=${Z}${/[?&]net=local\b/.test(location.search)?"&net=local":""}`;return}if(xe.length>=wu)throw"l_full";ee.r=I(xe.map(([,we])=>we.r)),c=ne.b.y,V=Z,await R(F(V)),await R(s.set(`${V}/k/${J}`,ee))}else{for(let ne=0;ne<9&&!V;ne++){let xe=Array.from({length:4},()=>F0[Math.floor(Math.random()*F0.length)]).join("");await R(s.get(xe+"/k"))||(V=xe)}if(q(),!V)throw"l_off";c=0,await R(F(V)),await R(s.update(V,{b:{h:Re.id,s:J,y:0,t:0,z:s.stamp},["k/"+J]:{...ee,r:0}}))}q(),r=V,x.clear(),z()}catch(J){if(ae!==f)return f||r||H();b=typeof J=="string"?J:"l_off",typeof J!="string"&&console.warn(J),H()}f=0,ye()}let I=Z=>[0,1,2,3].find(ae=>!Z.includes(ae))??wu-1,F=Z=>Promise.all([s.whenGone(`${Z}/k/${s.uid}`),s.whenGone(`${Z}/p/${s.uid}`)]);function H(){for(let Z of l)Z();l=[],s?.close(),s=null,a=null,o={},d.clear(),h=0}async function O(){let Z=s,ae=r,q=s?.uid,V=C()&&M().length<2;if(r="",f=0,Z&&ae)try{for(let J of l)J();l=[],await Promise.race([Promise.all([Z.update(ae,{["k/"+q]:null,["p/"+q]:null,...V&&{b:null}}),Z.stay(`${ae}/k/${q}`),Z.stay(`${ae}/p/${q}`)]),new Promise(J=>setTimeout(J,1500))])}catch{}s===Z&&H(),ye()}function z(){let Z=s.uid,ae=()=>{b="l_off",r="",H(),ye()},q=!0;l=[s.on(`${r}/k`,V=>{for(let[ne,xe]of Object.entries(o))!V?.[ne]&&a?.y&&v(xe,a.y)&&x.set(ne,xe);o=V||{};let J=M();if(!o[Z])return ye();let ee=o[Z];J.some(ne=>!ne.me&&ne.r===ee.r&&(ne.z<ee.z||ne.z===ee.z&&ne.id<Z))&&s.update(`${r}/k/${Z}`,{r:I(J.filter(ne=>!ne.me).map(ne=>ne.r))}),a&&!o[a.s]&&J[0]?.me&&s.update(`${r}/b`,{s:Z,z:s.stamp}),K(),ye()},ae),s.on(`${r}/b`,V=>{a=V,K(),ye()},ae),s.each(`${r}/p`,(V,J)=>V!==Z&&d.get(V)?.push(J),ae),s.connected(async V=>{if(V&&!q&&r){let J=o[Z]||{n:T(),r:I(M().map(ee=>ee.r))};await F(r),await s.set(`${r}/k/${Z}`,{...J,n:T(),z:s.stamp})}q=V})]}let N=Z=>Z.z<=a.z;function K(){let Z=o[s?.uid];!a||!Z||a.y<=c||(c=a.y,N(Z)&&a.t>s.now()-Co*1e3&&j())}async function D(){!C()||w()||await s.update(`${r}/b`,{y:a.y+1,t:Math.round(s.now())+Wb,z:s.stamp})}function j(){let Z=M().filter(N).sort((J,ee)=>J.r-ee.r);x.clear(),h=a.y,g=a.t,u=-1,_=0,p=[-1,0],d=new Map;let ae=J=>yu+(J-(Z.length-1)/2)*1.5,q=Z.flatMap((J,ee)=>{if(J.me)return[];let ne=N0(ae(ee));return d.set(J.id,ne),[{name:y(J),tint:ma[S(J)][0],css:ma[S(J)][1],player:ne}]}),V=Math.max(0,Z.findIndex(J=>J.me));s.update(`${r}/k/${s.uid}`,{h,b:null}),t({d:ae(V),tint:ma[S(Z[V]||{r:0})][0],css:ma[S(Z[V]||{r:0})][1],others:q.slice(0,wu-1)})}function Y(Z,ae){if(!h||!s)return;let q=P();ae&&p[0]<0&&(p=[ae.no,q-Z.fall*Ri]),ae||(p=[-1,0]),!(q<u+qb||_&&q>_+3)&&(u=q,s.set(`${r}/p/${s.uid}`,D0(q,Z,...p)))}function W(Z){!h||!s||(_=P(),s.update(`${r}/k/${s.uid}`,{b:`${h}:${Z.ok?Math.round(Z.t*1e3):-1}:${Math.min(99,Z.falls)}`}))}let re=(Z,ae,q)=>{let V=document.createElement(Z);return ae&&(V.className=ae),q!==void 0&&(V.textContent=q),V},k=()=>[...x].filter(([Z,ae])=>!o[Z]&&v(ae,a?.y)).map(([Z,ae])=>({id:Z,...ae,left:!0}));function Q(){let Z=a?.y||0;return[...M(),...k()].map(ae=>({...ae,res:Z?v(ae,Z):null,on:Z>0&&ae.h===Z})).sort((ae,q)=>te(ae)-te(q)||ae.z-q.z)}let te=Z=>Z.res?Z.res.ms>0?Z.res.ms:2e9:Z.on?1e9:3e9,ce="";function ye(){let Z=!!r,ae=Z&&w(),q=Z&&Q().find(xe=>xe.me);if(un("lout").hidden=Z,un("lin").hidden=!Z,un("lerr").textContent=f?Ue("b_wait"):b?Ue(b):"",un("lmake").disabled=!!f,un("lclose").textContent=Ue(Z?"l_leave":"close"),un("lback").hidden=!(Z&&h&&!_&&ae),!Z)return;un("lkod").textContent=r;let V=Q().map((xe,we)=>{let Ce=re("li",xe.me?"me":""),ke=re("i");return ke.style.background=ma[S(xe)][1],Ce.append(re("b","",xe.res?.ms>0?String(we+1):""),ke,re("span","nm",xe.me?Ue("b_you",xe.n):y(xe)),re("span","x",xe.left?Ue("l_left"):xe.id===a?.s?Ue("l_host"):""),re("span","tm",xe.res?xe.res.ms>0?Jn(xe.res.ms/1e3,2):Ue("l_late"):xe.on?Ue("l_riding"):Ue("l_ready"))),Ce}),J=V.map(xe=>xe.outerHTML).join("");J!==ce&&un("lmen").replaceChildren(...V),ce=J;let ee=M().length<2,ne=M().find(xe=>xe.id===a?.s);un("lgo").hidden=!C()||ae,un("lgo").disabled=ee,un("lgo").textContent=Ue(a?.y?"l_again":"l_go"),un("lnote").textContent=ae?q?.on&&!q.res?"":Ue("l_wait"):ee?Ue("l_alone"):C()?"":Ue("l_host2",ne?y(ne):"\u2026")}setInterval(()=>r&&document.documentElement.dataset.scr==="room"&&ye(),1e3);let fe={open(){b="",i.show("room"),ye()},async close(){(r||f)&&await O(),i.show("menu"),n()},get busy(){return document.documentElement.dataset.scr==="room"},get racing(){return h>0&&!!r},get inRoom(){return!!r},time:P,step:Y,finish:W,paint:ye,rank(Z){let ae=[...M().filter(J=>J.h===h||J.me),...k()],q=P(),V=1;for(let J of ae){if(J.me)continue;let ee=v(J,h);(ee?ee.ms>0&&ee.ms<q*1e3:(d.get(J.id)?.heard??-1)>=0&&d.get(J.id).when(Z.s)<q)&&V++}return[V,ae.length]},show(){i.show("room"),ye()},renamed(){r&&s.update(`${r}/k/${s.uid}`,{n:T()})},async start(){let Z=new URLSearchParams(location.search).get("oda");!ci||!/^[A-Za-z]{4}$/.test(Z||"")||(fe.open(),e(()=>E(Z.toUpperCase())))}};return un("live1").hidden=!ci,un("live1").addEventListener("click",fe.open),un("lclose").addEventListener("click",fe.close),un("lback").addEventListener("click",()=>i.show("hud")),un("lmake").addEventListener("click",()=>e(()=>E())),un("lgo").addEventListener("click",Z=>{Z.currentTarget.blur(),D()}),un("lform").addEventListener("submit",Z=>{Z.preventDefault();let ae=un("lcode").value.trim().toUpperCase();un("lcode").blur(),/^[A-Z]{4}$/.test(ae)?e(()=>E(ae)):(b="l_bad",ye())}),un("lshare").addEventListener("click",Z=>{Z.currentTarget.blur(),i.share(Ue("l_text",Ue(Re.id+"_name"),r),`${location.origin}${location.pathname}?h=${Re.id}&oda=${r}`)}),addEventListener("pagehide",()=>r&&s?.close()),addEventListener("pageshow",Z=>Z.persisted&&r&&s?.open()),fe}var O0=[.98,.69,.06,6],k0=[.9,.87,.79,6],Nd=[.62,.66,.68,0],Fd=[.45,.52,.55,0],B0=[.73,.71,.68,2],Su=[.42,.38,.35,2],Ud=[.12,.3,.26,0],z0=[.5,.55,.57,1],Xb=[.5,.53,.56,1],Od=[.13,.17,.15,0],ga=[.9,.92,.93,0],Yb=[.86,.84,.77,5],Zb=[.5,.6,.7,0],H0=[.8,.84,.87,0],Kb=[.24,.3,.36,0],kd=[.14,.19,.24,0],Jb=[.6,.56,.5,2];function V0({W:i,S:e,U:t,at:n,put:s,group:r,random:a,tools:{tube:o,box:l,merge:c,paint:h,roundStone:g}}){let d=i.extra,u=a(907),p=(k=0,Q=0,te=0)=>new X(k,Q,te),_=e.s0+(e.n-4)*e.step,f=(k,Q,te)=>h(new Is(new ls(k.map(([ce,ye])=>new Le(ce,ye))),{depth:Q,bevelEnabled:!1}).translate(0,0,-Q/2),te),m=.052,x=(k,Q,te)=>{let ce=[f([[-m,-.35],[m,-.35],[m,.99],[-m,.93]],.022,k),f([[-m,.93],[m,.99],[m,1.12],[-m,1.05]],.024,Q),f([[-m,1.05],[m,1.12],[m,1.135],[-m,1.065]],.026,k)];return te&&ce.push(f([[-m-.001,.76],[m+.001,.79],[m+.001,.86],[-m-.001,.83]],.026,Fd)),c(ce)},b=(k,Q,te)=>k.filter(([ce,,ye])=>!!ye===Q&&ce>e.s0+6&&ce<_).map(([ce,ye])=>n(ce,ye,-.02,te+(u()-.5)*.22,(u()-.5)*.09));s(x(O0,Nd,!1),b(d.right,!1,0)),s(x(k0,Nd,!1),b(d.right,!0,0)),s(x(O0,Fd,!0),b(d.left,!1,Math.PI)),s(x(k0,Fd,!0),b(d.left,!0,Math.PI));let M=[],T=(k,Q,te,ce=14)=>{for(let ye=0;ye<ce;ye++)for(let fe of[ye,ye+1]){let Z=fe/ce;M.push(k.x+(Q.x-k.x)*Z,k.y+(Q.y-k.y)*Z-4*Z*(1-Z)*te,k.z+(Q.z-k.z)*Z)}},S=c([o(.15,.105,10.1,-.5,B0,10),l(2.1,.11,.1,0,9.05,.12,Su),...[-.95,.95].map(k=>o(.045,.05,.2,9.1,Ud,7).translate(k,0,.12)),o(.045,.05,.2,9.6,Ud,7)]),v=d.line.map(([k,Q])=>e.at(k,Q,0,p())),y=v.map((k,Q)=>{let te=v[Math.max(0,Q-1)],ce=v[Math.min(v.length-1,Q+1)];return Math.atan2(ce.x-te.x,ce.z-te.z)}),C=(k,Q)=>(Q?p(Q*.95*Math.cos(y[k]),9.3,-Q*.95*Math.sin(y[k])):p(0,9.8,0)).add(v[k]),w=new ft;s(S,v.map((k,Q)=>new je().compose(k,w.setFromEuler(new fn(0,y[Q],0)).clone(),p(1,1,1))));for(let k=0;k<v.length-1;k++)for(let Q of[-1,0,1])T(C(k,Q),C(k+1,Q),C(k,Q).distanceTo(C(k+1,Q))*.013);let[P,R]=d.trafo,E=d.line.reduce((k,Q,te)=>Math.abs(Q[0]-P)<Math.abs(d.line[k][0]-P)?te:k,0),I=(k,Q)=>o(.14,.11,9.2,-.5,B0,10).applyMatrix4(new je().makeRotationZ(Q)).translate(k,0,0);s(c([I(-.95,-.02),I(.95,.02),l(2.5,.2,.2,0,8.6,0,Su),l(.62,.95,.5,.28,5.95,0,z0),l(1.9,.09,.09,0,5.45,.18,Su),l(1.9,.09,.09,0,6.05,.18,Su),...[.1,.28,.46].map(k=>o(.035,.05,.32,6.42,Nd,7).translate(k,0,0)),...[-.9,0,.9].map(k=>o(.05,.06,.2,8.7,Ud,7).translate(k,0,0))]),[n(P,R,0,.35,0)]);let F=e.at(P,R,8.85,p());T(C(E,1),F,.5);let H=[],O=p();for(let k=196;k<436;k+=1.7){e.at(k-80,0,1.6,O);let Q=-20,te=-9;for(let ce=-14;ce>-150;ce-=2){let ye=e.at(k,ce,0,p()),fe=(ye.y-O.y)/Math.hypot(ye.x-O.x,ye.z-O.z);fe>te&&(te=fe,Q=ce)}for(let ce=0;ce<2;ce++){if(u()<.38)continue;let ye=.22+u()**2.2*.85,fe=e.at(k+u()*1.7,Q+(u()-.6)*5,ye*.18,p());H.push(new je().compose(fe,w.setFromEuler(new fn((u()-.5)*.6,u()*6.3,(u()-.5)*.6)).clone(),p(ye*(.9+u()*.8),ye*(.45+u()*.45),ye*(.8+u()*.6))))}}s(h(g(1),[.33,.31,.3,7]),H);let z=[];for(let[k,Q]of d.fence){let te=Math.hypot(Q[0]-k[0],Q[1]-k[1]),ce=Math.atan2(Q[0]-k[0],Q[1]-k[1]);for(let ye=0;ye<te;ye+=.185)z.push(n(k[0]+(Q[0]-k[0])*ye/te,k[1]+(Q[1]-k[1])*ye/te,-.03+(u()-.5)*.05,ce,(u()-.5)*.05))}s(c([l(.095,1.5,.02,0,.75,0,Od),l(.19,.08,.04,0,.42,-.03,Od),l(.19,.08,.04,0,1.12,-.03,Od)]),z);let N=({w:k,d:Q,h:te,rise:ce,wall:ye,roof:fe,over:Z=.3,wins:ae=[],ends:q=[],door:V})=>{let J=[l(k,te+1.2,Q,0,(te-1.2)/2,0,ye)],ee=-Z*(ce/(Q/2)),ne=(we,Ce,ke,Ye=0)=>{let G=new ls(we.map(([Qe,Se])=>new Le(Qe,Se)));J.push(h(new Is(G,{depth:Ce,bevelEnabled:!1}).translate(0,te,-Ce/2).rotateY(Math.PI/2).translate(Ye,0,0),ke))};ne([[-Q/2,0],[0,ce],[Q/2,0]],k,ye);let xe=Q/2+Z;ne([[-xe,ee],[0,ce],[xe,ee],[xe,ee+.09],[0,ce+.1],[-xe,ee+.09]],k+Z*2,fe);for(let we of[-1,1])ne([[-xe,ee-.1],[0,ce-.08],[xe,ee-.1],[xe,ee+.1],[0,ce+.11],[-xe,ee+.1]],.06,Kb,we*(k/2+Z));for(let[we,Ce,ke,Ye,G]of ae)J.push(l(ke+.18,Ye+.18,.14,we,G,Ce*(Q/2),ga),l(ke,Ye,.26,we,G,Ce*(Q/2),kd),l(.07,Ye,.38,we+ke*.12,G,Ce*(Q/2),ga));for(let[we,Ce,ke,Ye,G]of q)J.push(l(.2,Ye,ke,Ce*(k/2),G,we,kd),l(.32,Ye,.07,Ce*(k/2),G,we,ga));return V&&J.push(l(.12,1.85,1.1,V*(k/2),.95,0,ga),l(.24,.95,.72,V*(k/2),1.25,0,kd)),c(J)},K=Math.PI/2;s(N({w:3.4,d:2.7,h:1.95,rise:.62,wall:Yb,roof:Zb,over:.28,door:1}),[n(d.hut[0],d.hut[1],.05,K-.12,0)]);let[D,j,Y]=d.house;s(N({w:15.5,d:8.4,h:2.65,rise:1.35,wall:ga,roof:H0,over:.45,wins:[[-4.6,1,1.5,1.15,1.6],[-.4,1,1.5,1.15,1.6],[4.2,1,.9,.8,1.7],[-4,-1,1.5,1.1,1.6],[3,-1,1.5,1.1,1.6]],ends:[[-1.7,1,1.5,1.15,1.6],[1.9,1,1.5,1.15,1.6],[0,-1,1.4,1.1,1.6]]}),[n(D,j,.1,Y,0)]),s(N({w:9,d:5.6,h:2.5,rise:.8,wall:ga,roof:H0,over:.35,wins:[[-2.4,1,.8,.7,1.7],[1.6,1,.8,.7,1.7]]}),[n(D+4.8,j-10.5,.1,Y,0)]);for(let[k,Q,te,ce,ye,fe]of d.barn)s(N({w:te,d:ce,h:ye,rise:ce*.16,wall:[.72,.75,.76,0],roof:[.56,.58,.58,0],over:.4,ends:[[0,1,2.6,2.4,1.3]]}),[n(k,Q,0,K+fe,0)]);s(o(.045,.04,1.35,-.3,Jb,7),d.stakes.map(([k,Q])=>n(k,Q,0,0,(u()-.5)*.12))),s(c([o(.034,.034,2.9,-.4,Xb,9),l(.02,.42,.62,.05,2.2,0,z0)]),d.sign.map(([k,Q],te)=>n(k,Q,0,.12-te*.3,.015)));let W=new Et;W.setAttribute("position",new mt(M,3));let re=new Ps(W,new ht({vertexShader:No,fragmentShader:Fo,uniforms:{...t},transparent:!0,depthWrite:!1}));return re.frustumCulled=!1,r.add(re),r}var va=[.66,.69,.72,1],gs=[.6,.635,.665,1],G0=[.4,.43,.46,1],Bo=[.93,.17,.15,0],Yi=[.98,.98,.98,0],Bd=[.43,.39,.37,2],$b=[.4,.4,.41,5],zd=[.29,.32,.35,0],Eu=[.09,.1,.12,0],W0=[.2,.185,.17,7],Qb=yt+`
attribute vec4 color; varying vec4 vC; varying vec3 vW, vN, vO;
void main() {
  vC = color; vO = position; vec4 w = vec4(position, 1.); mat3 m = mat3(modelMatrix);
  vec3 n = normal;
  #ifdef USE_INSTANCING
    mat3 im = mat3(instanceMatrix); w = instanceMatrix * w; n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));   // right for stretched things too
  #endif
  vN = m * n; w = modelMatrix * w; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,jb=yt+`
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
  gl_FragColor = vec4(FIN(c, vW, D), 0.); }`,jn=(i=0,e=0,t=0)=>new X(i,e,t),Hd=i=>()=>(i=i*16807%2147483647)/2147483647,Tr=(i,e)=>{let t=i.attributes.position.count,n=new Float32Array(t*4);for(let s=0;s<t;s++)n.set(e,s*4);return i.setAttribute("color",new At(n,4)),i},Yt=(i,e,t,n,s,r=10)=>{let a=new Jr(e,i,t,r,1);return a.translate(0,n+t/2,0),Tr(a,s)},kt=(i,e,t,n,s,r,a)=>{let o=new os(i,e,t);return o.translate(n,s,r),Tr(o,a)},Tu=(i,e,t,n)=>{let s=new Jr(i,i,.012,18);return s.rotateX(Math.PI/2),s.translate(0,e,t),Tr(s,n)};function Zi(i){let e=0,t=0;for(let l of i)e+=l.attributes.position.count,t+=l.index?l.index.count:l.attributes.position.count;let n={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*4)},s=new Uint32Array(t),r=0,a=0;for(let l of i){let c=l.attributes.position.count;for(let h in n)n[h].set(l.attributes[h].array,r*(h==="color"?4:3));if(l.index)for(let h of l.index.array)s[a++]=h+r;else for(let h=0;h<c;h++)s[a++]=h+r;r+=c}let o=new Et;for(let l in n)o.setAttribute(l,new At(n[l],l==="color"?4:3));return o.setIndex(new At(s,1)),o}var Z0=i=>new ht({vertexShader:Qb,fragmentShader:jb,uniforms:{...i}}),ew=i=>Zi([Yt(.112,.105,.06,-.02,gs,16),Yt(.092,.082,4.62,-.4,va,16),Yt(.082,.064,.1,4.22,gs,16),Yt(.064,.048,3.9,4.3,gs,14),kt(.1,.36,.05,i*.02,.98,.075,gs),kt(.62,.045,.05,i*.3,8.15,0,gs),kt(.5,.055,.21,i*.66,8.145,0,G0),kt(.34,.05,.15,i*.6,8.19,0,G0),kt(.4,.012,.16,i*.68,8.112,0,[.8,.82,.8,0]),Yt(.095,.095,.1,.55,Yi,16)]),tw=()=>Zi([Yt(.021,.021,.78,-.1,Bo,8),Yt(.0225,.0225,.07,.68,Yi,8),Yt(.02,.02,.62,.75,Bo,8),Yt(.0215,.0215,.07,1.37,Yi,8),Yt(.018,.016,.36,1.44,Bo,8)]),q0=i=>Zi([Yt(.032,.03,2.75,-.3,zd),Yt(.036,.036,.1,.46,Yi),...i?[kt(.17,.46,.03,0,2.6,.045,Eu),Tu(.052,2.71,.064,Yi),Tu(.052,2.49,.064,Yi)]:[kt(.17,.5,.03,0,2.62,.045,Eu),kt(.082,.36,.012,0,2.62,.064,Yi)]]);function nw(i,e,t,n){let s=[.23,.195,.19,5],r=[.78,.78,.76,0],a=[.4,.46,.53,0],o=[1.02,.76,.44,4],l=e*.24,c=[kt(i,t+.15,e,0,t/2-.075,0,s),kt(i-.3,6,e-.3,0,-3.1,0,$b),kt(.5,1.2,.5,i*.2,t+l+.1,0,[.3,.28,.29,0])],h=(p,_,f)=>{let m=new ls(p.map(([x,b])=>new Le(x,b)));c.push(Tr(new Is(m,{depth:_,bevelEnabled:!1}).translate(0,t,-_/2).rotateY(Math.PI/2),f))},g=e/2+.45,d=-.45*(l/(e/2));h([[-e/2,0],[0,l],[e/2,0]],i,s),h([[-g,d],[0,l],[g,d],[g,d+.12],[0,l+.12],[-g,d+.12]],i+.9,s),h([[-g-.06,d+.1],[0,l+.1],[g+.06,d+.1],[g,d+.4],[0,l+.46],[-g,d+.4]],i+1,[.85,.9,.95,3]);let u=(p,_,f,m)=>{for(let x of[kt(1.16,1.12,.05,0,0,0,r),kt(.96,.92,.07,0,0,0,m?o:a),kt(.06,.92,.09,0,0,0,r)])c.push(x.rotateY(f).translate(p,t*.55,_))};for(let p=-i/2+1.4;p<i/2-1;p+=2.6)for(let _ of[-e/2,e/2])u(p,_,0,n&&p<-i/2+3);return u(-i/2,0,Math.PI/2,n),Zi(c)}var iw=[.93,.74,.12,0],X0=[.3,.26,.24,2],sw=()=>{let i=(e,t,n,s,r,a)=>{let o=new os(e,1,t,1,6,1),l=o.attributes.position,c=new Float32Array(l.count*4);for(let h=0;h<l.count;h++){let g=l.getY(h)+.5,d=Math.min(.999,g)*(a.length-1),u=Math.floor(d);l.setY(h,n+(s-n)*g+l.getX(h)/e*.055*(r+(1-r)*g));for(let p=0;p<3;p++)c[h*4+p]=a[u][p]+(a[u+1][p]-a[u][p])*(d-u);c[h*4+3]=6}return o.setAttribute("color",new At(c,4)),o};return Zi([i(.118,.022,-.12,.8,0,[[.56,.4,.29],[.54,.4,.29],[.49,.41,.32],[.52,.47,.39]]),i(.121,.026,.655,.803,1,[[.49,.52,.56],[.52,.55,.59]])])},rw=()=>{let i=[kt(4.6,.16,.16,0,8.3,0,X0)];for(let e of[-1.75,1.75])i.push(Yt(.15,.11,9.6,-.6,X0,9).translate(e,0,0));for(let e of[-2.15,0,2.15])i.push(Yt(.05,.06,.5,7.72,[.42,.33,.3,0],8).translate(e,0,0));return Zi(i)},Y0=i=>{let e=[Yt(.03,.03,2.85,-.4,va,10)];if(i==="limit")e.push(Tu(.36,2.05,.04,Bo),Tu(.275,2.05,.052,Yi),kt(.22,.045,.012,0,2.05,.058,Eu)),e.push(kt(.4,.4,.02,0,0,0,Yi).rotateZ(Math.PI/4).translate(0,1.32,.04),kt(.3,.3,.02,0,0,0,iw).rotateZ(Math.PI/4).translate(0,1.32,.052));else{let t=[.2,.21,.23,0],n=[.05,.055,.06,0],s=[.42,.43,.4,0];e.length=0;for(let r of[-.85,.85])e.push(Yt(.06,.06,2.2,-.4,va,10).translate(r,0,0));e.push(kt(3,1.25,.14,0,2.38,0,t),kt(2.76,.2,.02,0,2.82,.075,s),kt(1.98,.46,.02,-.38,2.38,.075,n),kt(.56,.46,.02,1.02,2.38,.075,n),kt(2.76,.22,.02,0,1.94,.075,[.24,.25,.27,0])),e.push(kt(.34,.46,.26,.85,.42,.02,gs),Yt(.012,.012,.28,3,va,6).translate(-.82,0,0),Yt(.016,.016,.16,3,va,6).translate(.72,0,0),kt(.09,.09,.09,.72,3.2,0,gs))}return Zi(e)},Vd=i=>{let e=new ao(1,i),t=e.attributes.position,n=jn();for(let r=0;r<t.count;r++){n.fromBufferAttribute(t,r);let a=1+.16*Math.sin(n.x*3.1+1.3)*Math.sin(n.y*2.3+.4)+.12*Math.sin(n.z*4.3+n.x*1.7);t.setXYZ(r,n.x*a,n.y*a,n.z*a)}let s=e.attributes.normal;for(let r=0;r<t.count;r++)n.fromBufferAttribute(t,r).normalize(),s.setXYZ(r,n.x,n.y,n.z);return e},aw=()=>Zi([Yt(.055,.04,10.2,-.3,va,8),kt(1.2,.04,.04,0,9.4,0,gs),Yt(.06,.06,.16,9.42,Eu,8).translate(-.58,0,0),kt(.05,.26,.3,.58,9.55,0,Yi),kt(.62,.5,.05,0,2.5,.12,[.1,.12,.2,0]),kt(.4,.5,.24,0,1.6,.14,gs)]);function ow(i,e,t,n,s,r){let a=Hd(4711),o=[],l=e.s0+(e.n-4)*e.step;for(let R of(i.extra||{}).posts||[])if(R>e.s0+6&&R<l)for(let E of[-1,1])o.push(n(R,E*3.41,-.02,E>0?0:Math.PI,(a()-.5)*.07));s(sw(),o),s(Y0("limit"),[n(372,5.4,0,0,.02)]),s(Y0("board"),[n(228,9.5,0,0,0)]);let c=[Tr(Vd(0),W0),Tr(Vd(1),W0)],h=new ft,g=jn(0,1,0),d=new Map,u=r.children.length;for(let[R,E,I,F,H,O,z,N,K]of Wm(i,e,Re.PAL[0].sun.clone().normalize())){let D=Math.floor(K/80)*2+(F>.085?1:0);d.has(D)||d.set(D,[]),d.get(D).push(new je().compose(jn(R,E+F*(.86-z),I),h.setFromAxisAngle(g,H),jn(F*O,F*z,F*N)))}for(let[R,E]of d)s(c[R&1],E),r.children[r.children.length-1].userData.from=Math.floor(R/2)*80;let p=r.children.slice(u);r.userData.tick=R=>{for(let E of p)E.visible=E.userData.from>R-110&&E.userData.from<R+300};let _=i.extra||{};for(let R of _.mast||[])s(aw(),[n(R.s,R.d,0,.6,0)]);let f=[],m=[],x=R=>15+2.5*Math.sin(R*.011),b=[];for(let R=938;R<1570;R+=4)f.push(n(R,x(R),0,0,(a()-.5)*.08)),b.push([R,x(R)]);s(Yt(.045,.04,1.35,-.3,Bd,7),f);for(let R=0;R<b.length-1;R++)for(let E of[.34,.66,.98]){let I=e.at(b[R][0],b[R][1],E,jn()),F=e.at(b[R+1][0],b[R+1][1],E,jn());m.push(I.x,I.y,I.z,F.x,F.y,F.z)}let M=(_.towers||[]).map(R=>{let E=Math.abs(R.d)<11?R.d<0?-11.5:11.5:R.d;return Math.abs(E)<168&&R.s>e.s0+6&&R.s<l?e.at(R.s,E,0,jn()):jn(R.x,R.y+e.m*R.z+e.lift(R.x,R.y,R.z),R.z)}),T=[],S=new ft,v=1.17,y=1.6,C=jn(v,y,v);M.forEach((R,E)=>{let I=M[Math.max(0,E-1)],F=M[Math.min(M.length-1,E+1)];R.yaw=Math.atan2(F.x-I.x,F.z-I.z),T.push(new je().compose(R,S.setFromEuler(new fn(0,R.yaw,0)),C))}),s(rw(),T);for(let R=0;R<M.length-1;R++)for(let E of[-2.15,0,2.15]){let I=z=>jn(z.x+E*v*Math.cos(z.yaw),z.y+7.72*y,z.z-E*v*Math.sin(z.yaw)),F=I(M[R]),H=I(M[R+1]),O=F.distanceTo(H)*.022;for(let z=0;z<12;z++)for(let N of[z,z+1]){let K=N/12,D=F.clone().lerp(H,K);m.push(D.x,D.y-4*K*(1-K)*O,D.z)}}let w=new Et;w.setAttribute("position",new mt(m,3));let P=new Ps(w,new ht({vertexShader:No,fragmentShader:Fo,uniforms:{...t},transparent:!0,depthWrite:!1}));return P.frustumCulled=!1,r.add(P),r}function K0(i,e,t){let n=new wn,s=Hd(77+e.k*991),r=Z0(t),a=jn(),o=e.s0+4,l=e.s0+(e.n-4)*e.step,c=(f,m,x=0,b=0,M=0)=>(e.at(f,m,x,a),new je().compose(a,new ft().setFromEuler(new fn(0,b-e.path(f).th,0)).multiply(new ft().setFromAxisAngle(jn(0,0,1),M)),jn(1,1,1))),h=(f,m)=>{if(!m.length)return;let x=new Za(f,r,m.length);m.forEach((b,M)=>x.setMatrixAt(M,b)),x.frustumCulled=!1,n.add(x)},g=(f,m,x)=>{for(let b=Math.ceil(o/f)*f+m;b<l;b+=f)x(b,i.edges(b))};if(xr)return ow(i,e,t,c,h,n);if(rn)return V0({W:i,S:e,U:t,at:c,put:h,group:n,random:Hd,tools:{tube:Yt,box:kt,merge:Zi,paint:Tr,roundStone:Vd}});let d=[],u=[],p=[],_=[];if(e.k<2?(g(43,12,(f,m)=>d.push(c(f,e.k===0?Math.max(m[1],2.6)+2.15:Math.min(m[0],-2.9)-1.7))),g(20.5,0,(f,m)=>{let x=(s()-.5)*2;u.push(c(f+x,Math.max(m[1],2.5)+.85+s()*.25,0,0,-.1-s()*.1),c(f+6+x,Math.min(m[0],-2.6)-.95-s()*.3,0,0,.13+s()*.13))})):(g(25,0,(f,m)=>{s()>.55&&u.push(c(f+s()*6,Math.min(i.edges(f)[0],-2.6)-1.5,0,0,.05+s()*.16))}),g(12.5,0,(f,m)=>{p.push(c(f,Math.max(m[1],2.8)+.95,0,0,(s()-.5)*.02)),_.push(c(f+4,Math.min(m[0],-2.8)-1.05,0,0,(s()-.5)*.03))})),h(ew(e.k===0?-1:1),d),h(tw(),u),h(q0(!1),p),h(q0(!0),_),e.k===0){let f=[],m=[],x=[];for(let M=-40;M<l;M+=46){let T=33+3*Math.sin(M*.02);f.push(c(M,T)),m.push(e.at(M,T,6.75,jn()))}h(Zi([Yt(.11,.08,7.4,-.4,Bd,9),kt(1.5,.1,.1,0,6.7,0,Bd),Yt(.03,.03,.16,6.75,zd,6).translate(-.65,0,0),Yt(.03,.03,.16,6.75,zd,6).translate(.65,0,0)]),f);for(let M=0;M<m.length-1;M++)for(let T of[-.65,.65])for(let S=0;S<8;S++)for(let v of[S,S+1]){let y=v/8,C=m[M].clone().lerp(m[M+1],y);x.push(C.x+T,C.y+.12-4*y*(1-y)*.9,C.z)}let b=new Et;b.setAttribute("position",new mt(x,3)),n.add(new Ps(b,new ht({vertexShader:No,fragmentShader:Fo,uniforms:{...t},transparent:!0,depthWrite:!1})))}for(let[f,m,x,b,M,T,S,v]of dd[e.k])h(nw(M,T,S,v),[c(f,m,-.12,b)]);return n}function J0(i,e,t,n,s){let r=new wn,a=i.edges(n),o=a[0]-1.3,l=a[1]+1.3,c=l-o,h=Z0(t),g=Yt(.06,.06,4.6,-.3,Bo,12);for(let m of[o,l]){let x=new gt(g,h);e.at(n,m,0,x.position),r.add(x)}let d=document.createElement("canvas");d.width=1024,d.height=160;let u=d.getContext("2d"),p=new Ja(d);p.anisotropy=8;let _=()=>{u.fillStyle="#b3202a",u.fillRect(0,0,1024,160),u.fillStyle="#f3f6fa",u.font='700 118px "Barlow Condensed","Arial Narrow",Arial,sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(Ue(s),512,86);for(let m=0;m<6;m++)for(let x=0;x<4;x++)(m+x)%2&&(u.fillRect(m*27,x*40,27,40),u.fillRect(1024-(m+1)*27,x*40,27,40));p.needsUpdate=!0};_();let f=new gt(new cs(c,c*.155,40,1),new ht({vertexShader:d0,fragmentShader:f0,uniforms:{...t,uFl:{value:p}},side:jt}));return e.at(n,(o+l)/2,3.85,f.position),f.rotation.y=-e.path(n).th,r.add(f),r.userData.relabel=_,r}var lw=yt+`
attribute vec4 aI, aJ, aK; // foot + size | picture (x, y, w, h) | ground slope x, z, phase, width
varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.1 + aK.z * 40.) * .6 + sin(uTime * 5.3 + aK.z * 90.) * .4; q.x += sway * (.006 + .010 * uAtm.z) * q.y * q.y;
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .12; // a little towards the viewer, so snow bumps do not cut it
  vW = w; float u = fract(aK.z * 7.3) < .5 ? position.x + .5 : .5 - position.x; vUv = aJ.xy + vec2(u, position.y) * aJ.zw; vFade = smoothstep(260., 170., D) * smoothstep(1.2, 2.6, D); vTone = .84 + .32 * fract(aK.z * 13.1);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,cw=yt+ua+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard;
  vec3 raw = lin(t.rgb); float straw = smoothstep(.10, .30, t.g - t.b); // dry grass: under this grey sky the film shows it pale, dusted with frost, never yellow
  raw = mix(raw, mix(vec3(dot(raw, vec3(.3, .6, .1))), raw, .42) * 1.12 + .035, straw);
  vec3 c = raw * lin(uNearSnow) * 1.12 * vTone; gl_FragColor = vec4(FIN(c, vW, length(vW - uCam)), 1.); }`,uw=yt+ud+`
attribute vec4 aI, aJ, aK, aL; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.3 + aK.z * 40. + aI.x * .35) * .6 + sin(uTime * 5.9 + aK.z * 90.) * .4; q.x += (sway * (.010 + .025 * uAtm.z)) * q.y * (aL.w > .5 ? 1. : q.y * .06);
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .10;
  vW = w; vUv = aJ.xy + vec2(position.x + .5, position.y) * aJ.zw; vFade = smoothstep(aL.z, aL.z * .72, D) * smoothstep(1., 2.2, D);
  vec3 F = sideAt(aL.x, aL.y); vC = (aL.w < 0. ? vec3(.92, 1., 1.06) * -aL.w : mix(vec3(1.), clamp(F / vec3(.57, .35, .155), .25, 1.7), aL.w)) * (.86 + .28 * fract(aK.z * 13.1)) * 1.4;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,hw=yt+ua+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard; gl_FragColor = vec4(lin(t.rgb) * vC, 0.); }`,dw=i=>()=>(i=i*16807%2147483647)/2147483647,Gd=(i,e)=>[i*512,e*256,512,256],fw={scrub:[[0,0],[1,0],[2,0],[3,0]].map(i=>[...Gd(...i),1.7,.85]),heather:[[0,1],[1,1],[2,1],[3,1]].map(i=>[...Gd(...i),1.4,.7]),straw:[[0,2],[1,2],[2,2],[3,2]].map(i=>[...Gd(...i),1.2,.6]),belt:[[0,768,1024,256,3.4,.85],[1024,768,1024,256,3.4,.85]],birch:[0,1,2,3].map(i=>[i*512,1024,512,512,2.4,2.4])},pw={tuft:[0,1,2,3].map(i=>[i*512,0,512,256,1.3,.65]),sward:[0,1].map(i=>[i*1024,256,1024,256,3.4,.85]),poplar:[0,1,2,3].map(i=>[i*512,512,512,512,9,9]),bush:[0,1,2].map(i=>[i*512,1024,512,512,2.4,2.4]),scrub:[0,1].map(i=>[1536,1024+i*256,512,256,1.7,.85])},mw={tuft:110,sward:230,scrub:700,bush:700,poplar:1200},gw={scrub:.62,bush:.6,poplar:.5},vw=({ot:i,otData:e})=>(t,n)=>{let s=Math.min(Math.max(Math.round((t-i.t0)/i.dt),0),i.n-1),r=Math.round((n-i.d0)/i.dd);return r<0||r>=i.m?0:e[s*i.m+r]/255};function $0(i,e,t,n,s){let r=dw(131+e.k*77),a=[],o=new X,l=new X,c=new X,h=2048,g=1536,d=e.s0+2,u=e.s0+(e.n-4)*e.step,p=(T,S,v,y,C=.02)=>{let w=(rn?pw:fw)[T],P=w[r()*w.length|0];e.at(S,v,-C*y,o),e.at(S,v-.6,0,l),e.at(S,v+.6,0,c);let R=e.path(S).th,E=(c.y-l.y)/1.2;e.at(S-.6,v,0,l),e.at(S+.6,v,0,c);let I=(c.y-l.y)/1.2,F=Math.cos(R),H=Math.sin(R);a.push([S,o.x,o.y,o.z,P[5]*y,P[0]/h,(P[1]+P[3])/g,P[2]/h,-P[3]/g,E*F+I*H,E*H-I*F,r(),P[4]*y,S,v,mw[T],T==="tuft"||T==="sward"?.8:-gw[T]])},_=(T,S,v,y)=>{for(let C=d;C<u;C+=T)for(let w=S;w<v;w+=T){let P=C+r()*T,R=w+r()*T;y(P,R,Vm(e.k,P,R),r())}};if(rn){let T=vw(i.meta.grass),S=_n?.6:1,v=(y,C,w,P)=>{for(let R of[-1,1])for(let E=d;E<u;E+=y)for(let I=C;I<w;I+=y){let F=E+r()*y,H=R*(I+r()*y);P(F,H,T(F,H)*S,r())}};v(.8,4.75,9,(y,C,w,P)=>P<w*.62&&p("tuft",y,C,.42+r()*.45,.05)),v(1.2,9,22,(y,C,w,P)=>P<w*.55&&p(r()<.45?"sward":"tuft",y,C,.5+r()*.45,.06)),v(2.3,22,58,(y,C,w,P)=>P<w*.5&&p("sward",y,C,.75+r()*.5,.07));for(let[y,C,w,P]of(i.extra||{}).plants||[])p(y,C,w,P,.03)}else if(e.k===0){_(1.25,8,52,(T,S,[v,y],C)=>{C<v*.78?p(r()<.8?"straw":"heather",T,S,.62+r()*.75):C<y*.16&&p("heather",T,S,.6+r()*.5,.06)}),_(1.5,-84,-11,(T,S,[v,y],C)=>{C<v*.8?p(r()<.3?"scrub":"heather",T,S,.7+r()*.6):C<y*.14&&p("heather",T,S,.55+r()*.5,.06)});for(let T=d;T<u;T+=9)r()<.16&&p("birch",T,-(9+r()*34),.55+r()*.45),r()<.1&&p("birch",T,14+r()*30,.5+r()*.4)}else if(e.k===1){_(1.55,8,50,(T,S,[v,y],C)=>{C<v*.95?p(r()<.55?"belt":"scrub",T,S,.72+r()*.5):C<y*.3&&p(r()<.4?"scrub":"heather",T,S,.5+r()*.5,.07)}),_(1.7,-72,-8.5,(T,S,[,v],y)=>{y<v*.26&&p(r()<.25?"scrub":"heather",T,S,.55+r()*.6,.07)});for(let T=d;T<u;T+=8)r()<.34&&p("birch",T,15+r()*46,.6+r()*.6),r()<.12&&p("birch",T,-(12+r()*40),.5+r()*.4)}else{_(1.7,-70,70,(T,S,[,v],y)=>{Math.abs(S)>8&&y<v*.24&&p(r()<.4?"scrub":"heather",T,S,.55+r()*.65,.05)});for(let T=d;T<u;T+=8)r()<.24&&p("birch",T,(r()<.55?1:-1)*(8+r()*34),.5+r()*.5)}let f=40,m=[],x=new wn,b={value:0},M=new ht({vertexShader:rn?uw:lw,fragmentShader:rn?hw:cw,uniforms:{...t,uPl:{value:n},uFrame:b,...rn?au(i.meta,s):null},side:jt});for(let T of a)(m[Math.floor((T[0]-e.s0)/f)]??=[]).push(T);return m.forEach((T,S)=>{T.sort((w,P)=>w[0]-P[0]);let v=T.length,y=new hr;y.setAttribute("position",new mt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),y.setIndex([0,1,2,0,2,3]),y.instanceCount=v,[["aI",1],["aJ",5],["aK",9],...rn?[["aL",13]]:[]].forEach(([w,P])=>y.setAttribute(w,new zi(Float32Array.from({length:v*4},(R,E)=>T[E>>2][P+(E&3)]),4)));let C=new gt(y,M);C.frustumCulled=!1,C.renderOrder=1+S*.01,C.userData.s=e.s0+S*f,x.add(C)}),{group:x,count:a.length,update(T){b.value=(b.value+1)%1024;for(let S of x.children)S.visible=S.userData.s+f>T+1&&S.userData.s<T+(rn?900:262)}}}var Jd=["ruzgar","hava","asfalt","kar","kayma","savrulma","mont"].map(i=>["ses/"+i,i]);Re.id==="h3"&&Jd.push(["h3/deniz","deniz"]);var Au=24e3,$d={on:.5,low:.17,off:0},xw={on:"low",low:"off",off:"on"},xs=$d[xt.get("ses")]===void 0?"on":xt.get("ses"),Qt=null,xa,Cu=null,qs=null,ng,Qd,ig=0,Wd=!1,Ws=0,qd=0,Xd=!1,Q0=0,j0=0,Yd=0,eg=-1,Ru=1,Zd=0;function sg(){let i=window.OfflineAudioContext||window.webkitOfflineAudioContext,e=async t=>new i(2,1,Au).decodeAudioData(await qi(t+".mp3"));Cu=(async()=>{let t=await fs("ses/liste.json"),[n,...s]=await Promise.all([e("ses/tek"),...Jd.map(([o])=>e(o))]);ng=n,Qd=t.ones;let r=n.getChannelData(0),a=0;for(;a<Au&&Math.abs(r[a])<.35;)a++;return ig=a<Au?a/Au:0,Jd.map(([,o],l)=>[o,s[l],t.loops[o].P])})(),Cu.catch(()=>{})}var ya=(i,e)=>(i.connect(e),i);function yw(i,e,t,n,s=0){let r=ya(Qt.createBiquadFilter(),n);return r.type=i,r.frequency.value=e,r.Q.value=t,r.gain.value=s,r}function rg(i,e){if(!i||!Qt.createStereoPanner)return e;let t=ya(Qt.createStereoPanner(),e);return t.pan.value=i,t}function _w(i){qs={};for(let[e,t,n]of i){let s=ya(Qt.createGain(),e==="deniz"?rg(.45,xa):xa),r=Qt.createBufferSource(),a=s,o=null;(e==="ruzgar"||e==="hava"||e==="deniz")&&(a=o=yw("lowpass",800,.4,s)),s.gain.value=0,r.buffer=t,r.loop=!0,r.loopStart=.12,r.loopEnd=.12+n,r.connect(a),r.start(0,.12+Math.random()*n),qs[e]={gain:s.gain,rate:r.playbackRate,cut:o?.frequency}}}function vs(i,e,t=1,n=0,s=0){if(!Qt||!Qd||xs==="off")return;let[r,a]=Qd[i],o=Qt.createBufferSource(),l=ya(Qt.createGain(),rg(s,xa));o.buffer=ng,o.playbackRate.value=t,l.gain.value=e,o.connect(l),o.start(Qt.currentTime+n,ig+r,a+.02)}var Ar=i=>Math.floor(Math.random()*i),Ki=(i,e)=>i*(1+(Math.random()*2-1)*e),An=(i,e,t)=>i&&i.setTargetAtTime(e,Qt.currentTime,t),Kd=i=>Math.sin(i*127.1+311.7)*43758.5453%1,tg=i=>{let e=Math.floor(i),t=i-e;return Math.abs(Kd(e))+(Math.abs(Kd(e+1))-Math.abs(Kd(e)))*t*t*(3-2*t)},Mw=i=>.6*tg(i/62)+.4*tg(i/15+40),mn={get level(){return xs},start(){if(Qt){Qt.resume();return}try{Qt=new(window.AudioContext||window.webkitAudioContext);let i=ya(Qt.createDynamicsCompressor(),Qt.destination);i.threshold.value=-10,i.knee.value=10,i.ratio.value=10,i.attack.value=.004,i.release.value=.22,xa=ya(Qt.createGain(),i),xa.gain.value=$d[xs],Cu?.then(_w).catch(()=>{})}catch{Qt=null}},ready:()=>Cu?.then(()=>new Promise(i=>setTimeout(i))),get state(){return{ctx:Qt?.state,level:xs,lanes:qs&&Object.fromEntries(Object.entries(qs).map(([i,e])=>[i,+e.gain.value.toFixed(3)]))}},wake(){Qt?.state==="suspended"&&!document.hidden&&Qt.resume()},toggle(){return xs=xw[xs],xt.set("ses",xs),Qt&&An(xa.gain,$d[xs],.05),xs},quiet(){if(Wd=!1,qs)for(let i of Object.values(qs))An(i.gain,0,.12)},sleep(i){Qt&&(i?(mn.quiet(),setTimeout(()=>document.hidden&&Qt.suspend(),250)):Qt.resume())},update({on:i,over:e,v:t,snow:n,deep:s,wind:r,gust:a,brake:o,fall:l,push:c,ph:h,tuck:g,steer:d,slip:u,s:p}){if(!qs)return;if(!i){Wd&&mn.quiet();return}Wd=!0;let _=Qt.currentTime,f=l>0,m=Fe(Math.max(n,s),0,1),x=Fe(t/22,0,1.35),b=e&&t<1?.45:1,M=Fe(.3*r+.7*a,0,1),T=Fe(t/26,0,1.15)**2,S=$e(.8,12,t),v=Math.min(1,Math.abs(Ws)),y=qs,C=t*.12+m*1.2+Ws*.7;if(Ru+=(Fe(Math.abs(C-Zd)*30,0,1)-Ru)*(Math.abs(C-Zd)*30>Ru?.12:.0035),Zd=C,An(y.ruzgar.gain,(.2+.95*M)*b,.35),An(y.ruzgar.cut,600+2600*M,.35),An(y.hava.gain,T*(1-.4*g),.18),An(y.hava.cut,380+2e3*T*(1-.45*g),.18),An(y.mont.gain,$e(7,26,t)*.5*(1-.6*g)+(t>.5?.2:.08)*a,.25),An(y.mont.rate,.75+.3*x,.3),An(y.asfalt.gain,f?0:(1-m)**1.2*x**1.1*(.5+.75*Mw(p))*(.72+.28*Ru)*(1-.6*o)*(1+.1*g+.2*v),.06),An(y.asfalt.rate,.4+.6*x,.08),An(y.kar.gain,f?0:m*x**.9*.8*(1-.4*o),.07),An(y.kar.rate,.6+.5*x,.1),An(y.kayma.gain,f?0:(o*$e(1.5,10,t)*.75+.16*v**2*$e(11,24,t))*(1-m),.05),An(y.kayma.rate,.78+.25*x,.1),An(y.savrulma.gain,S*(f?.3+.45*m:m*Math.max(o*.8,$e(.06,.24,Math.abs(u))*.75,s*.6)),.06),An(y.savrulma.rate,.85+.2*x,.1),y.deniz){let R=$e(200,1500,p);An(y.deniz.gain,(.5+.5*R)*(1-.35*Fe(x,0,1))*b,.5),An(y.deniz.cut,900+2600*R,.5)}let w=h%1;c>.3&&!f&&j0<.06&&w>=.06&&w<.5&&vs((m>.45?"kadim":"adim")+Ar(3),Ki(.55,.25),Ki(1,.1),0,.12),j0=w,Ws+=(d-Ws)*.12;let P=Xd?g>.35:g>.65;if(!f&&t>4&&_>Q0&&(Math.abs(Ws-qd)>.75||P!==Xd)?(vs("hisirti"+Ar(3),Ki(.35+.45*x,.2),Ki(1,.1),0,Fe(Ws,-1,1)*.3),Q0=_+.5,qd=Ws,Xd=P):Math.abs(Ws)<.15&&(qd*=.95),Math.abs(p-eg)>30&&(Yd=p+8),eg=p,p>Yd&&(Yd=p+18+60*Math.random()**1.6,m<.5&&!f&&t>2.5)){let R=Ki(.45,.35)*Fe(t/16,.3,1.1),E=Ki(1,.08),I=(Math.random()-.5)*.4;vs("ek"+Ar(3),R,E,0,I),vs("ek"+Ar(3),R*.8,E*.97,.62/t,I)}},beep(i){vs(i?"basla":"say",1)},knock(){let i=.02,e=.9;for(let t=0,n=Ar(3);t<5;t++)vs("tahta"+(n+t)%3,e,Ki(1,.09),i,(Math.random()-.5)*.7),i+=Ki(.1+.05*t,.3),e*=Ki(.55,.15)},thud(){vs("govde"+Ar(2),.8,Ki(1,.07)),vs("hisirti"+Ar(3),1.1,.85,.09)},finish(i){vs(i?"bitis":"sure",1,1,.12)}};var ct=i=>document.getElementById(i),bw=["load","menu","pause","end","maps","board","room"],ag=i=>Eo()||ct(i).focus({preventScroll:!0});function og(){let i={},e=[0,0,0],t="",n=!1,s=null,r="on",a=null,o=0,l=0,c=0;for(let[u,p]of[["go","start"],["resume","resume"],["again","again"],["snd","mute"],["maps1","maps"],["maps2","maps"],["bp","pause"],["again2","again"],["maps3","maps"]])ct(u).addEventListener("click",_=>{i[p]?.(),_.currentTarget.blur()});ct("retry").addEventListener("click",()=>location.reload());let h={on(u,p){i[u]=p},progress(u){u=Math.min(1,u),ct("bar").style.width=Math.round(u*100)+"%",ct("pct").textContent=Ue("load",Math.round(u*100))},fail(u=""){ct("pct").textContent=Ue(u?"fail_"+u:"fail"),ct("retry").hidden=!u},show(u){clearTimeout(o),clearTimeout(l);let p=ct("load"),_=u==="menu"&&!p.hidden;for(let f of bw)ct(f).hidden=f!==u;document.documentElement.dataset.scr=u,p.classList.toggle("out",_),_&&(p.hidden=!1,l=setTimeout(()=>p.hidden=!0,700)),ct("hud").hidden=["load","menu","maps","board","room"].includes(u),ct("bl").hidden=u==="end"||u==="pause",u==="menu"&&ag("go")},choose(){for(let u of Object.keys(Bs)){let p=parseFloat(xt.get(Lo(u)))||u==="no"&&parseFloat(xt.get("best"))||null;ct("b-"+u).dataset.best=p?Jn(p):""}g(),h.show("maps")},best(u){a=u,ct("best").textContent=u?Ue("best",Jn(u)):""},sound(u){r=u,ct("snd").textContent=Ue("s_"+u)},toast(u){let p=ct("toast");p.textContent=u,p.classList.add("on"),clearTimeout(c),c=setTimeout(()=>p.classList.remove("on"),1300)},count(u){if(u===t)return;t=u;let p=ct("count");p.textContent=u,p.classList.remove("pop"),p.offsetWidth,u&&p.classList.add("pop")},hud(u){let p=Math.max(0,u.time),_=u.deep>.1?"deep":u.snow>.5?"ice":"grip",f=(b,M)=>{let T=ct(b);T.textContent!==M&&(T.textContent=M)};f("time",Jn(p)),f("spd",String(Math.round(u.v))),f("grip",Ue(_==="deep"&&rn?"h3deep":_)),f("bu",Ue(u.push?"b_push":"b_tuck")),ct("grip").className=_,f("where",Ue(u.scene));let m=Math.max(u.gust,u.gustSoon),x=ct("wind");if(n=n?m>.3:m>.5,x.hidden===n&&(x.hidden=!n),n){let b=u.gust>.42?"now":"soon";x.className!==b&&(x.className=b),f("windt",Ue(m>.8?"gust2":"gust")),s!==u.windAng&&x.style.setProperty("--wa",(s=u.windAng)+"deg")}ct("fill").style.width=Math.min(100,Math.max(0,u.s*100)).toFixed(1)+"%";for(let b=0;b<3;b++){let M=ct("gm"+b),T=u.others[b];M.hidden=!T,T&&(M.style.left=Math.min(100,Math.max(0,T.s*100)).toFixed(1)+"%")}if(ct("gap").hidden=!u.gap,u.gap){let b=Math.round(u.gap.by*10)/10;f("gap",`${u.gap.rank?u.gap.rank.join("/")+"  ":""}${u.gap.name} ${b>0?"+":b<0?"\u2212":""}${Jn(Math.abs(b))}`),ct("gap").className=b>0?"late":""}["j1","j2"].forEach((b,M)=>{ct(b).hidden=u.joins[M]===void 0,u.joins[M]!==void 0&&(ct(b).style.left=u.joins[M]*100+"%")})},tags(u){let p=[];for(let _ of u){let f=ct("tag"+_.i);if(f.style.opacity=_.on.toFixed(2),!(_.on>0))continue;let m=_.x*innerWidth,x=(e[_.i]||=f.firstChild.offsetWidth)/2+3,b=_.y*innerHeight;for(let M of p)Math.abs(M.x-m)<M.w+x&&Math.abs(M.y-b)<19&&(b=M.y-19);p.push({x:m,y:b,w:x}),f.style.transform=`translate(${m.toFixed(1)}px,${b.toFixed(1)}px)`}},along(u){for(let p=0;p<3;p++){let _=ct("tag"+p);_.firstChild.textContent=u[p]?.name||"",e[p]=0,_.style.opacity=0;for(let f of[_,ct("gm"+p)])f.style.setProperty("--c",u[p]?.css||"#8fcaff")}},async share(u,p){try{navigator.share&&matchMedia("(pointer:coarse)").matches?await navigator.share({title:Ue("title"),text:u,url:p}):(await navigator.clipboard.writeText(`${u} ${p}`),h.toast(Ue("shared")))}catch{}},meter(u){ct("olc").textContent=u},end(u,p){ct("etitle").textContent=Ue(u.ok?u.rec?"rec":"done":"late"),ct("ebig").textContent=u.ok?Ue("sec",Jn(u.t,2)):Ue("left",Math.round(u.left)),ct("e1").textContent=Math.round(u.avg)+" "+Ue("kmh"),ct("e2").textContent=String(u.falls),ct("e3").textContent=Math.round(u.top)+" "+Ue("kmh"),ct("e4").textContent=u.best?Ue("sec",Jn(u.best,2)):"\u2013",o=setTimeout(()=>{if(p)return p();h.show("end"),ag("again")},u.ok?1100:300)}},g=()=>{document.documentElement.lang=Ao(),document.title=Ue("title")+(So?" \xB7 "+Ue(Re.id+"_name"):"");for(let u of document.querySelectorAll("[data-t]"))u.textContent=Ue(u.dataset.t.replace("@",Re.id+"_"));for(let u of document.querySelectorAll("[data-best]"))u.textContent=u.dataset.best?Ue("bestm",u.dataset.best):Ue("nobest");ct("bp").ariaLabel=Ue("pause"),ct("bu").textContent=Ue("b_push"),ct("how1").textContent=Ue(nu()?"how1r":"how1");for(let u of["side","side2"])ct(u).textContent=Ue("side"+ +nu());for(let u of["full","full2"])ct(u).textContent=Ue(ds.on?"full1":"full"),ct(u).hidden=wm;h.sound(r),h.best(a)};g();for(let u of["side","side2"])ct(u).addEventListener("click",()=>{Mm(),g()});let d=u=>ct("inst").classList.toggle("on",u);for(let u of["full","full2"])ct(u).addEventListener("click",()=>{if(!ds.can)return d(!0);xt.set("tam",ds.on?0:1),ds.set(!ds.on)});ct("instok").addEventListener("click",()=>d(!1));for(let u of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(u,g);for(let u of["lang","lang2"])ct(u).addEventListener("click",p=>{Rm(Ao()==="tr"?"en":"tr"),g(),i.lang?.(),p.currentTarget.blur()});return ct("time").textContent=Jn(0),h}var zo=i=>document.getElementById(i);function lg(i){let e=zo("pad"),t=zo("knob"),n=zo("hold"),s=zo("bu"),r=zo("bd"),a=null,o=0,l=0,c=null,h=()=>Fe(innerWidth*.075,46,74);function g(m){let x=h(),b=m-o;Math.abs(b)>x*1.35&&(o=m-Math.sign(b)*x*1.35,b=m-o);let M=Fe(b/x,-1,1),T=Math.max(0,Math.abs(M)-.06)/.94,S=T**1.25;i.r=M>0?S:0,i.l=M<0?S:0,t.style.setProperty("--x",(M*x*.8).toFixed(1)+"px")}function d(){a=null,i.l=i.r=0,t.classList.remove("on")}e.addEventListener("pointerdown",m=>{m.preventDefault(),a=m.pointerId,o=m.clientX;let x=e.getBoundingClientRect();t.style.left=m.clientX-x.left+"px",t.style.top=m.clientY-x.top+"px",t.classList.add("on"),f(e,m),g(m.clientX),++l>6&&e.classList.add("known")}),e.addEventListener("pointermove",m=>m.pointerId===a&&g(m.clientX));let u=(m,x)=>{let b=m.getBoundingClientRect();return Math.hypot(x.clientX-b.left-b.width/2,x.clientY-b.top-b.height/2)/(b.width/2)};function p(m){i.u=m===s?1:0,i.d=m===r?1:0,s.classList.toggle("on",m===s),r.classList.toggle("on",m===r)}let _=m=>p(u(r,m)<1.9&&u(r,m)<u(s,m)?r:s);n.addEventListener("pointerdown",m=>{m.preventDefault(),c=m.pointerId,f(n,m),_(m)}),n.addEventListener("pointermove",m=>m.pointerId===c&&_(m));function f(m,x){try{m.setPointerCapture(x.pointerId)}catch{}}for(let[m,x,b]of[[e,()=>a,d],[n,()=>c,()=>{c=null,p(null)}]]){for(let M of["pointerup","pointercancel","lostpointercapture"])m.addEventListener(M,T=>T.pointerId===x()&&b());m.addEventListener("touchstart",M=>M.cancelable&&M.preventDefault(),{passive:!1}),m.addEventListener("contextmenu",M=>M.preventDefault())}return{release(){d(),c=null,p(null)}}}var an=X,af=window.__dbgMode|0,ww=1/180,Pu=Re.PAL,yg=document.getElementById("c"),Ft=og(),Ci=new Wn(36,1,.12,Re.far||9e3),Iu=new kn,uf=new kn,hn,ot,nn,_s,he,Rr,on,Qi,of,wa,In,Rn,Nu=[],_g=[],Yn=null,Li,Ks,Kt;async function Sw(){let i=await Am(x=>Ft.progress(x*.9))?.9:0,e=0,t=25,n=0,s=()=>Ft.progress(n=Math.max(n,i+(1-i)*++e/Math.max(t,e)));hn=new Qc({canvas:yg,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1});{let x=hn.getContext();if(!x.getExtension("EXT_color_buffer_float")&&!x.getExtension("EXT_color_buffer_half_float"))throw new Error("no float render targets")}hn.autoClear=!1,hn.toneMapping=di,wt.enabled=!1,hn.outputColorSpace=ar;let r=Math.min(Mn.aniso,hn.capabilities.getMaxAnisotropy()),a=x=>({value:x});ot={uCam:a(new an),uTime:a(0),uNoise:a(Bm()),uPano:a(null),uSkyTop:a(new an),uSkyMid:a(new an),uSkyLow:a(new an),uCloud:a(new an),uLit:a(new an),uShade:a(new an),uNearSnow:a(new an),uSun:a(new an(0,1,0)),uAtm:a(new et),uCl:a(new et),uShear:a(0),uLift:a(new et),uLiftZ:a(new Le(0,1)),uLiftA:a(new et),uLiftB:a(new et),uLiftX:a(new et),uLiftW:a(new et(0,1,0,0)),uLiftH:a(0),uWarp:a(new an),uBias:a(-.5),uIrr:a(null),uGls:a(null),uPlane:a(new et(0,1,0,0)),uFog:a(new et(0,.12,.03,10)),uWind:a(new Le(1,0)),uPix:a(.001)},Pn&&(Yn={rt:new zt(Mn.shadow,Mn.shadow,{minFilter:St,magFilter:St}),cam:new jr(-1.75,1.75,1.75,-1.75,.2,26)},Yn.rt.depthTexture=new ii(Mn.shadow,Mn.shadow),Yn.rt.depthTexture.minFilter=Yn.rt.depthTexture.magFilter=St,Object.assign(ot,{uSunC:a(new an(...Re.sunC)),uSkyC:a(new an(...Re.skyC)),uSunK:a(1),tShadow:a(Yn.rt.depthTexture),uShM:a(new je),uSh:a(new et(25.8,3.5,.8,0))}));let o=async(x,b)=>{let M=new vn(await To(x));return M.flipY=!1,M.generateMipmaps=!0,M.minFilter=En,M.anisotropy=r,b&&(M.wrapS=M.wrapT=qn),M.needsUpdate=!0,s(),M};nn=await Om(),rn&&(t=16+["yol","yrn","yan","rnk"].reduce((x,b)=>x+nn.meta[b].n,4)),_s=Fm(nn,{spray:(x,b)=>Zt.falling||Qi.emit(b?x*Ot(.25,.8,Math.max(he.snow,he.deep)):x,b,he,nn.scenes[Vs(he.s-Ms.back)]),thud:()=>mn.knock(),end:Dw}),{G:he,K:Rr}=_s,s(),of=await Xm(ot,r),Iu.add(of.mesh),Qi=e0(nn,ot),In=Zm(hn,ot),Rn=Qm(hn,Fu,()=>{try{let x=JSON.parse(xt.get("kalite."+Re.id)||"null");x&&Math.abs(x.px/Eg()-1)<.12&&Rn.restore(x)}catch{}});let l=async(x,b)=>cg(x,b.n,s,r),{meta:c}=nn,h=null;if(rn){let[x,b,M,T,S]=[await l("yol",c.yol),await l("yrn",c.yrn),await l("ince",{n:4}),await l("yan",c.yan),await l("rnk",c.rnk)];h={light:T,colour:S},wa=Md(nn,ot,pd(hn),{light:x,colour:b,fine:M},h)}else wa=Md(nn,ot,pd(hn),await cg("yol",c.tiles,s,r));s();let g=await o("rock.jpg",!0),d=await Promise.all(Re.photos.map(x=>o(Re.dir+x))),u=Re.photoLimit,p=rn?await o(Re.dir+"uzak.webp"):null,_=rn?await o(Re.dir+"ucurum.webp"):null,f=Pn&&!rn?null:await o(Re.dir+"bitki.webp"),m=nn.scenes.length-1;nn.scenes.forEach((x,b)=>{let M=wa.scenes[b].group,T=x.cam||{x:0,y:0,z:0,yaw:0,hy:0,f:1,roll:0},S=p?Pm(ot,fd(x),p,_,nn.meta.uzak,nn.meta.ucurum):new gt(fd(x),new ht({vertexShader:o0,fragmentShader:l0,side:jt,uniforms:{...ot,uRock:a(g),uPhoto:a(d[b]||null),uPC:a(new et(T.x,T.y,T.z,T.yaw)),uPQ:a(new et(T.hy,T.f,T.roll,(u?.[b]||0)/2048)),uScene:a(b)}}));if(S.frustumCulled=!1,S.renderOrder=3,Nu[b]=f?$0(nn,x,ot,f,h):{group:new wn,update(){}},x.props=K0(nn,x,ot),M.add(S,x.props,Nu[b].group),p){let v=x.path((zn+$n)/2),[y,C]=Re.windDir;M.add(Im(ot,p,nn.meta.uzak,nn.meta.sea,x.meta.far.slice(3),Lm(x,nn.meta),new Le(Math.cos(v.th)*y+Math.sin(v.th)*C,Math.sin(v.th)*y-Math.cos(v.th)*C).normalize()))}for(let[v,y,C]of[[zn+9,"start",b===0],[$n,"finish",b===m]])if(C){let w=J0(nn,x,ot,v,y);_g.push(w),M.add(w)}M.visible=!1,Iu.add(M)}),on=await p0(x=>o(x),ot),Zt.use(on.falls,nn.edges),uf.add(on.group),Li=[0,1,2].map(()=>y0(on,nn)),Iu.add(on.shadow,...Li.map(x=>x.shadow),Qi.tracks),sg();for(let x of[...d,g])hn.initTexture(x)}var Ew=new Set(["yrn","rnk"]);async function cg(i,e,t,n){let s=Re.roadFile||"jpg",r=hn.getContext(),a=r.TEXTURE_2D_ARRAY,[o,l]=s==="webp"&&!Ew.has(i)?[r.R8,r.RED]:[r.RGBA8,r.RGBA],c=r.createTexture(),h=()=>hn.state.bindTexture(a,c);for(let d=0;d<e;d++){let u=await To(`${Re.dir}${i}${String(d).padStart(2,"0")}.${s}`);h(),d||r.texStorage3D(a,Math.floor(Math.log2(Math.max(u.width,u.height)))+1,o,u.width,u.height,e),r.texSubImage3D(a,0,0,0,d,u.width,u.height,1,l,r.UNSIGNED_BYTE,u),u.close(),t()}r.generateMipmap(a);for(let[d,u]of[[r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR],[r.TEXTURE_MAG_FILTER,r.LINEAR],[r.TEXTURE_WRAP_S,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE],[r.TEXTURE_WRAP_T,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE]])r.texParameteri(a,d,u);let g=r.getExtension("EXT_texture_filter_anisotropic");return g&&r.texParameterf(a,g.TEXTURE_MAX_ANISOTROPY_EXT,n),new cr(c)}function Tw(i){let e=ps.map(c=>$e(c-45,c+45,i)),t=ps.length>1&&e[1]>0?1:0,n=ps.length?e[t]:0,s=Pu[t],r=Pu[Math.min(t+1,Pu.length-1)],a=c=>Ot(s[c],r[c],n);for(let[c,h]of[["uSkyTop","top"],["uSkyMid","mid"],["uSkyLow","low"],["uCloud","cloud"],["uLit","lit"],["uShade","shade"],["uNearSnow","near"],["uSun","sun"]])ot[c].value.copy(s[h]).lerp(r[h],n);ot.uSun.value.normalize();let o=Math.max(0,...ps.map(c=>Math.exp(-(((i-c+2)/34)**4)))),l=Math.max(0,...ps.map(c=>Math.exp(-(((i-c)/80)**2))));return ot.uAtm.value.set(a("fog"),o*1.45+l*.022,Math.min(1.15,(a("drift")+l*.6)*(Pn?.42+.8*he.gust:1)),a("hide")),ot.uCl.value.set(...s.cl.map((c,h)=>Ot(c,r.cl[h],n))),{flakes:a("flakes")+l*1300,wind:a("wind")+l*7}}function Aw(i,e){let t=i.path(e),n=Math.cos(t.th),s=Math.sin(t.th),[r,a,o,l]=Re.snow;i.at(e,Ms.d,0,ef),i.at(e+8,Ms.d,0,tf),tf.sub(ef).normalize(),Xs.set(n,0,s).cross(tf).normalize(),Xs.y<0&&Xs.negate(),ot.uPlane.value.set(Xs.x,Xs.y,Xs.z,-Xs.dot(ef)),ot.uWind.value.set(n*Re.windDir[0]+s*Re.windDir[1],s*Re.windDir[0]-n*Re.windDir[1]),ot.uFog.value.set(r*ot.uAtm.value.z*(.4+.75*he.gust),a*(.85+.5*he.gust),o,l)}var ug=new an,Ji=new an;function Rw(i,e,t){let n=e.sunAt(he.s);ot.uSunK.value+=(n-ot.uSunK.value)*Math.min(1,i>0?i*2:1);let s=ot.uSunK.value;ot.uNearSnow.value.set(Ot(.5,.8,s),Ot(.6,.79,s),Ot(.74,.76,s));let r=Zt.falling?Zt.falling.w:0,a=1.75+.85*r;jd.copy(Zt.at).y+=.9-.4*r,Yn.cam.right!==a&&(Object.assign(Yn.cam,{left:-a,right:a,top:a,bottom:-a}).updateProjectionMatrix(),ot.uSh.value.y=2*a),Yn.cam.position.copy(jd).addScaledVector(ot.uSun.value,12),Yn.cam.up.set(0,1,0),Yn.cam.lookAt(jd),Yn.cam.updateMatrixWorld(!0),ot.uShM.value.multiplyMatrices(Yn.cam.projectionMatrix,Yn.cam.matrixWorldInverse),ot.uSh.value.z=.55+.3*s;let o=on.mesh.material;on.mesh.material=on.depthMat,hn.setRenderTarget(Yn.rt),hn.clear(),hn.render(uf,Yn.cam),on.mesh.material=o,ug.copy(Ci.position).addScaledVector(ot.uSun.value,1e3),Ji.copy(ug).project(Ci);let l=Ji.z<1&&Math.abs(Ji.x)<1.15&&Math.abs(Ji.y)<1.15,c=Math.hypot(Ji.x,Ji.y*.6);Ji.set(Ji.x*.5+.5,Ji.y*.5+.5,l?.55*s*$e(.16,.34,c):0)}var Zt=xu(),{view:Ms}=Zt,jd=new an,ef=new an,tf=new an,Xs=new an,nf=new an,Ho=new an,sf=new an,hg=new an,_a=new an,Wo=M0(),dg=!1,ys=0,Uu=0,xi=null,Ma=null;function fg(i,e){Ma={ride:i,name:e},!Kt?.racing&&(he.mode==="menu"||he.mode==="count")&&hf()}function hf(){Ma&&(xi=Ma.ride&&{name:Ma.name,player:S0(Ma.ride,Ri)}),Ma=null,Li.forEach((i,e)=>i.be(!e&&xi?.player||null,xi?.name)),Mg(xi?[xi]:[],[0,0,0,0])}function Mg(i,e){In.riders(i.length),Ft.along(i),on.mesh.material.uniforms.uTint.value.set(...e)}var Cw=0,Ys=0,ba=0,pg=-1,df=null;function Lw(i){let e=Zt.falling;if(e&&i>0){_a.copy(Zt.at).sub(hg).divideScalar(i),_a.length()>40&&_a.set(0,0,0);let t=Math.hypot(_a.x,_a.z),n=Math.max(he.snow,he.deep,.12),s=Zt.struck(he),r=t*i*(2+13*n)+(s?10+44*n:0),a=on.touching();Qi.scrape(Math.floor(r)+(Math.random()<r%1?1:0),a,_a,s?1.1:0,n),a.length&&(ba=Math.min(1,ba+i*2.4*n*Math.min(1,.3+t/4)+(s?.22*n:0))),s&&(mn.thud(),he.shake=Math.max(he.shake,.3))}e||(ba=Math.max(0,ba-i*(.03+.0026*he.v))),on.mesh.material.uniforms.uCaked.value=ba,hg.copy(Zt.at),Ys=e?$e(.85,.995,he.fall):Math.max(0,Ys-i/.8),Qi.veil(e?Ys:Ys*Ys,!!e)}function bg(i,e){if(Pn){let t=ot.uSkyC.value,n=ot.uSunC.value,s=ot.uSun.value.y*ot.uSunK.value,r=Ot(.42,1,e.snow);i.uGc.value.set((t.x+n.x*s)*r,(t.y+n.y*s)*r,(t.z+n.z*s)*r)}else{let t=ot.uNearSnow.value,n=Ot(.8,.98,e.snow);i.uGc.value.set((t.x*n)**2.2,(t.y*n)**2.2,(t.z*n)**2.2)}}function Pw(i,e){on.update(Zt.root,Zt.place(he,i,he.mode==="run"?Rr.r-Rr.l:0,e,df),Zt.board);let t=!!Zt.falling;t&&!dg&&Wo.fell(he.runT-he.fall*Ri,Zt.falling.no),dg=t,bg(on.mesh.material.uniforms,he);{let n=i.path(he.s).th,s=Math.sin(n),r=Math.cos(n),[a,o]=nn.edges(he.s);Qi.roll(on.wheels,on.wheels.map(l=>{let c=l.x-Zt.at.x,h=l.z-Zt.at.z,g=he.s+s*c-r*h,d=he.d+r*c+s*h;return t||he.mode==="menu"?0:d<a||d>o?1:nn.snowAt(g,d)}))}on.mesh.material.uniforms.uSnowy.value=Re.snowy(he.s,$e),Zt.under(on.shadow.matrix,on.half()),on.shadow.matrixWorldNeedsUpdate=!0,Lw(e)}function Go(i,e=!1){let t=Zt.back(he),n=he.s-Ms.back,s=Vs(n),r=nn.scenes[s],a=Tw(n);wa.scenes.forEach((o,l)=>{o.group.visible=l===s}),wa.scenes[s].update(n,Re.view[s]),Nu[s].update(n),r.props.userData.tick?.(he.s),ot.uShear.value=r.m,ot.uLift.value.set(r.liftU.on,r.liftU.zf,1/r.liftU.sc,0),ot.uLiftZ.value.fromArray(r.liftU.zr),ot.uLiftA.value.fromArray(r.liftU.a),ot.uLiftB.value.fromArray(r.liftU.b),ot.uLiftX.value.fromArray(r.liftU.x),ot.uLiftW.value.fromArray(r.liftU.w),ot.uLiftH.value=r.liftU.h,r.warp?ot.uWarp.value.set(r.warp.u0,r.warp.c,r.warp.w):ot.uWarp.value.set(0,0,1),_s.setBack(Ms.back),Zt.camera(Ci,he,r,i,In.width/In.height,df),Pw(r,i);for(let o of Li)o.step(ys,he,r,i,bg);if(Ft.tags(Li.map((o,l)=>{let c=o.player&&o.alpha>.05?$e(6,13,o.ahead)*Math.min(1,o.alpha*1.6):0,h=Xs.set(o.head.x,o.head.y+.42,o.head.z).project(Ci);return{i:l,on:c,x:h.x*.5+.5,y:.5-h.y*.5,far:o.ahead}}).sort((o,l)=>o.far-l.far)),ot.uCam.value.copy(Ci.position),ot.uTime.value=he.t,ot.uBias.value=Math.log2(In.scale)-.35,(s!==pg||t)&&(In.cut(),nf.copy(Ci.position),pg=s),Pn){let o=r.path(n).th,l=a.wind*(.8+.6*he.gust),[c,h]=Re.windDir;sf.set(l*(Math.cos(o)*c+Math.sin(o)*h),-.25,l*(Math.sin(o)*c-Math.cos(o)*h))}else sf.set(a.wind*(.8+.5*he.gust),-.9,1.2);i>0?Ho.copy(Ci.position).sub(nf).divideScalar(i):Ho.set(0,0,0),Ho.length()>40&&Ho.set(0,0,0),nf.copy(Ci.position),Qi.update(i,Ci,Ho,sf,a.flakes),(!Pn||Cw++<3)&&of.update(hn),Pn&&Rw(i,r,n),Aw(r,n),In.render({cam:Ci,dt:i,shutter:ww,worldScene:Iu,skater:{scene:uf,mesh:on.mesh,parts:on.parts,loose:!!Zt.falling},others:Li.filter(o=>o.player),overlay:Qi.overlay,sunAt:Pn?Ji:null,rehearse:e})}function Fu(i=Rn.now[0],e=Rn.now[1]){let t=Math.min(Mn.dpr,devicePixelRatio||1),n=Math.max(320,innerWidth)*t,s=Math.max(240,innerHeight)*t,r=i*Math.min(1,Math.sqrt(Mn.px/(n*s)),hn.capabilities.maxTextureSize/Math.max(n,s));n=Math.round(n*r),s=Math.round(s*r),n!==In.width||s!==In.height?(hn.setPixelRatio(1),hn.setSize(n,s,!1),In.resize(n,s,e),Rn.pause()):e!==In.scale&&In.setScale(e)}var mg=0;function lf(){Fu();let i=()=>he.mode==="pause"&&!iu();i()&&(Go(0),clearTimeout(mg),mg=setTimeout(()=>{for(let e=0;e<12&&i();e++)Go(0)},150))}var ff=null,wg=0,Vo=null;function Zs(i){!i&&Kt.inRoom||(mn.start(),ds.can&&xt.get("tam")==="1"&&ds.set(!0),clearTimeout(wg),_s.restart(),Zt.back(he),Zt.motion.reset(he),i?(he.d=i.d,Li.forEach((e,t)=>e.be(i.others[t]?.player||null,i.others[t]?.name,i.others[t]?.tint,!0)),Mg(i.others,i.tint)):hf(),ys=Uu=0,Wo.start(he),Object.assign($i,{n:0,ms:0,slow:0,worst:0}),Qi.clear(),Ys=ba=0,Ms.d=.4,ff=null,Ft.show("hud"),In.cut(),Rn.measure(9))}function Lu(){if(!(he.mode!=="run"&&he.mode!=="count")){if(Kt.racing)return Vo.release(),Kt.show();ff=he.mode,he.mode="pause",Vo.release(),Ft.show("pause"),mn.quiet()}}function Iw(){Ft.sound(mn.toggle()),Ft.toast(Ue("s_"+mn.level))}function rf(){he.mode==="pause"&&(mn.start(),he.mode=ff,Rn.pause(),Rn.measure(9),Ft.show("hud"))}var Sg=()=>parseFloat(xt.get(Lo(Re.id)))||Re.id==="no"&&parseFloat(xt.get("best"))||null,Eg=()=>Math.round(innerWidth*innerHeight*(devicePixelRatio||1)**2);function Dw(i){xt.set("kalite."+Re.id,JSON.stringify({...Rn.state,px:Eg()}));let e=Sg(),t=i.ok&&(!e||i.t<e);t&&xt.set(Lo(Re.id),i.t),mn.finish(i.ok),bm&&Ft.meter(Nw()),Ft.end({...i,rec:t,best:t?i.t:e},Kt.racing&&Kt.show),Kt.racing?Kt.finish(i):xi&&(Uu=(i.ok?i.t:he.runT)-(i.ok?xi.player.total:xi.player.when(he.s))),Ks.done(i,i.ok&&Bw?Wo.ride(i.t):null)}var $i={n:0,ms:0,slow:0,worst:0};function Nw(){let i=Rn.info,e=1e3/i.refresh;return`${Ue("fps",Jn(1e3*$i.n/Math.max(1,$i.ms)))} \xB7 >34 ms: ${$i.slow} \xB7 max ${Math.round($i.worst)} ms \xB7 ${In.width}\xD7${In.height} (${i.level}${i.half?"\xBD":""}) \xB7 ${[30,60,90,120].find(t=>Math.abs(t-e)<t*.12)||Math.round(e)} Hz`}var Fw=Math.round(Math.atan2(...Re.windDir??[.98723,.15932])*180/Math.PI),gg=()=>location.assign(location.pathname),vg={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d"};function Uw(){Vo=lg(Rr),addEventListener("pointerdown",e=>e.pointerType==="touch"&&tu(!0),!0),ld.addEventListener("change",()=>iu()?Kt.racing?Vo.release():Lu():lf());for(let e of["pointerup","touchend","keydown"])addEventListener(e,mn.wake,!0);addEventListener("keydown",e=>{if(Ks.busy){e.code==="Escape"&&Ks.close();return}if(Kt.busy){e.code==="Escape"&&!Kt.inRoom?Kt.close():(e.code==="Escape"||e.code==="KeyP")&&Kt.racing&&(he.mode==="run"||he.mode==="count")&&Ft.show("hud");return}if(e.metaKey||e.ctrlKey||e.altKey||he.mode==="load")return;let t=vg[e.code],n=e.code==="Enter"||e.code==="Space";if(!(n&&e.target.closest?.("a, button"))){if(t){Rr[t]=1,tu(!1),e.preventDefault(),he.mode==="menu"&&t==="u"&&!e.repeat&&Zs();return}e.repeat||(n?(e.preventDefault(),he.mode==="menu"||he.mode==="end"?Zs():he.mode==="pause"&&rf()):e.code==="KeyR"?Zs():e.code==="KeyM"?Iw():e.code==="Escape"&&(he.mode==="end"||he.mode==="menu")?gg():(e.code==="Escape"||e.code==="KeyP")&&(he.mode==="pause"?rf():Lu()))}}),addEventListener("keyup",e=>{let t=vg[e.code];t&&(Rr[t]=0)});let i=()=>{_s.release(),Kt.racing?Vo.release():af!==1&&Lu()};addEventListener("blur",i),document.addEventListener("visibilitychange",()=>{document.hidden&&i(),mn.sleep(document.hidden)}),Ft.on("lang",()=>{_g.forEach(e=>e.userData.relabel()),Ks.paint(),Kt.paint()}),Ft.on("maps",gg),Ft.on("start",()=>Zs()),Ft.on("again",()=>Zs()),Ft.on("resume",rf),Ft.on("pause",Lu),Ft.sound(mn.level),Ft.on("mute",()=>Ft.sound(mn.toggle())),addEventListener("resize",lf),yg.addEventListener("webglcontextlost",e=>{e.preventDefault(),he.mode="load",_s.release(),mn.sleep(!0),Ft.show("load"),Ft.fail("lost")})}function Ow(){if(!Kt.racing)return xi&&{name:xi.name,by:Uu};let i=Li.filter(e=>e.player&&!e.player.gone(ys)).map(e=>({name:e.name,by:ys-e.player.when(he.s)})).sort((e,t)=>Math.abs(e.by)-Math.abs(t.by))[0];return i&&he.mode==="run"?{...i,rank:Kt.rank(he)}:null}function kw(){Object.assign(he,{mode:"menu",count:0,s:Re.menu[0],d:Re.menu[1],v:0,fall:0,psi:0,phi:0,slip:0,tuck:0,push:0,brake:0,steer:0,stand:1}),Zt.back(he),Zt.motion.reset(he),Object.assign(Ms,{back:4.75,d:he.d*.72+.06,yaw:0,roll:0,low:0,fov:37}),hf(),ys=0,mn.quiet(),In.cut()}var Tg=location.hash==="#demo",Bw=!Tg||/[?&]net=local\b/.test(location.search),cf=()=>`${screen.width},${screen.height},${screen.availLeft},${screen.availTop},${devicePixelRatio}`,Du=0,xg=cf();function Ag(i){requestAnimationFrame(Ag);let e=i-Du;if(cf()!==xg&&(xg=cf(),lf(),Rn.measure(9)),he.mode==="pause"||he.mode==="load"||iu()||Rn.measuring(e)){Du=i;return}if(Rn.update(e,he.mode!=="run"),Rn.skip())return;he.mode==="run"&&e<1e3&&($i.n++,$i.ms+=e,e>34.5&&$i.slow++,$i.worst=Math.max($i.worst,e)),Du=i;let t=Fe(e/1e3,.001,.05);if(he.mode==="count"){let n=Math.ceil(he.count);he.count=Kt.racing?-Kt.time():he.count-t;let s=Math.ceil(he.count);s!==n&&(s<=0&&(he.mode="run"),mn.beep(s<=0)),Ft.count(he.mode==="run"?Ue("go"):s>3&&Kt.racing?Ue("l_set"):String(Fe(s,1,3))),he.mode==="run"&&(wg=setTimeout(()=>Ft.count(""),700)),he.t+=t}else he.mode==="menu"&&(he.t+=t,he.s=Re.menu[0],he.d=Re.menu[1],he.v=0);if(he.stand+=((he.v<.5&&he.push<.2&&!(he.fall>0)?1:0)-he.stand)*Math.min(1,t*5),Tg&&he.mode==="run"&&_s.demo(),he.mode==="run"||he.mode==="end"){let n=Math.ceil(t*90-1e-6);for(let s=0;s<n;s++)_s.step(t/n),he.mode==="run"&&Wo.note(he,he.runT);if(ys+=t,Kt.racing){ys=Kt.time();let s=ys-he.runT;he.mode==="run"&&s>.12&&(he.runT+=s,he.time-=s),Kt.step(he,Zt.falling)}else xi&&he.mode==="run"&&(Uu=he.runT-xi.player.when(he.s))}Rn.begin(),Go(t),Rn.end(),he.mode!=="menu"&&Ft.hud({time:he.runT,v:he.v*3.6,s:(he.s-zn)/($n-zn),joins:ps.map(n=>(n-zn)/($n-zn)),push:he.v<hd,snow:he.snow,deep:he.deep,gust:he.mode==="run"&&Re.gustHud(he.s)?he.gust:0,gustSoon:he.mode==="run"&&Re.gustHud(he.s+he.v*1.6)?he.gustSoon:0,windAng:Fw,scene:Re.id+Vs(he.s),others:Li.filter(n=>n.player).map(n=>({s:(n.R.s-zn)/($n-zn)})),gap:Ow()}),mn.update({on:he.mode==="run"||he.mode==="count"||he.mode==="end",over:he.mode==="end",v:he.v,snow:he.snow,deep:he.deep,wind:Pu[Vs(he.s)].wind/12,gust:he.gust,brake:he.brake,fall:he.fall,push:he.push,ph:he.ph,tuck:he.tuck,steer:he.steer,slip:he.slip,s:he.s})}(async()=>{if(!So)return Ft.choose();let i=!1;try{await Sw(),Fu(),he.mode="menu",he.s=Re.menu[0],he.d=Re.menu[1],Object.assign(Ms,{back:4.75,d:he.d*.72+.06,fov:37});for(let e=0;e<12;e++)he.t+=1/60,e<3&&(Ys=.5),e===3&&(Ys=0),Go(1/60,e<3);Ft.best(Sg()),Ks=P0({ui:Ft,against:fg,begin:Zs}),Kt=U0({ui:Ft,askName:Ks.named,race:Zs,back:kw}),Uw(),Ft.show("menu"),Ks.start(),Kt.start(),i=!0}catch(e){console.error(e),Ft.fail(/^\S+ \d{3}$|fetch|network|load failed/i.test(String(e?.message))?"net":"")}i&&(af&&(window.__g={G:he,K:Rr,W:nn,M:Re,sceneAt:Vs,U:ot,view:Ms,plants:Nu,frame:Go,game:_s,begin:Zs,resize:Fu,ui:Ft,pipe:In,quality:Rn,cam:Ci,gl:hn,SK:on,Sound:mn,get ghost(){return Li[0]},crew:Li,board:Ks,live:Kt,against:fg,pack:_u,foeAt:e=>{ys=e},notes:Wo,fx:Qi,ground:wa,set:e=>{df=e},sceneIdx:Vs},window.__ready=!0),af!==1&&(Rn.measure(26),requestAnimationFrame(e=>{Du=e,Ag(e)})))})();})();
