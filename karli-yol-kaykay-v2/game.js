(()=>{var up=0,Ih=1,hp=2;var vo=1,fp=2,pa=3,Js=0,Jn=1,Zt=2,Sr=0,ma=1,Dh=2,Fh=3,Nh=4,ga=5;var Er=100,dp=101,pp=102,mp=103,gp=104,vp=200,va=201,xp=202,yp=203,Uh=204,Tr=205,_p=206,Mp=207,bp=208,wp=209,Sp=210,Ep=211,Tp=212,Ap=213,Rp=214,Fl=0,Nl=1,Ul=2,Gs=3,kl=4,Ol=5,zl=6,Bl=7,kh=0,Cp=1,Lp=2,Mi=0,Oh=1,zh=2,Bh=3,Hh=4,Vh=5,Gh=6,Wh=7;var qh=300,Ts=301,$s=302,xo=303,yo=304,Zn=1e3,Zi=1001,Hl=1002,St=1003,_c=1004;var Xh=1005;var It=1006,Pp=1007;var Fn=1008;var _n=1009,_o=1010,Mo=1011,xa=1012,Mc=1013,zi=1014,ln=1015,en=1016,bc=1017,wc=1018,Ar=1020,Yh=35902,Kh=35899,Zh=1021,Jh=1022,Sn=1023,$i=1026,ts=1027,$n=1028,Sc=1029,ni=1030,Ec=1031;var Rr=1033,bo=33776,wo=33777,So=33778,Eo=33779,Tc=35840,Ac=35841,Rc=35842,Cc=35843,Lc=36196,Pc=37492,Ic=37496,Dc=37488,Fc=37489,To=37490,Nc=37491,Uc=37808,kc=37809,Oc=37810,zc=37811,Bc=37812,Hc=37813,Vc=37814,Gc=37815,Wc=37816,qc=37817,Xc=37818,Yc=37819,Kc=37820,Zc=37821,Jc=36492,$c=36494,jc=36495,Qc=36283,eu=36284,Ao=36285,tu=36286;var Ya=2300,Vl=2301,Il=2302,bh=2303,wh=2400,Sh=2401,Eh=2402;var Ip=3200;var $h=0,Dp=1,As="",ci="srgb",yr="srgb-linear",Ka="linear",qt="srgb";var Dl=7680;var Fp=519,Np=512,Up=513,kp=514,jh=515,Op=516,zp=517,Qh=518,ef=519,Bp=35044,Ro=35048;var bi="300 es",_i=2e3,Za=2001;function Wg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var qg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qg.Float16Array=Float16Array);function Xg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){let i=Ja("canvas");return i.style.display="block",i}var Rd={},aa=null;function tf(...i){let e="THREE."+i.shift();aa?aa("log",e,...i):console.log(e,...i)}function Vp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=Vp(i);let e="THREE."+i.shift();if(aa)aa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Vp(i);let e="THREE."+i.shift();if(aa)aa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ji(...i){let e=i.join(" ");e in Rd||(Rd[e]=!0,ot(...i))}function Gp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wp={[Fl]:Fl,[Ul]:zl,[kl]:kl,[Gs]:Ol,[Nl]:Nl,[zl]:Ul,[Bl]:Bl,[Ol]:Gs},ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zu=Math.PI/180,Gl=180/Math.PI;function ya(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function Yg(i,e){return(i%e+e)%e}function Ju(i,e,t){return(1-t)*i+t*e}function nu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function nf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],g=n[s+3],f=r[a+0],p=r[a+1],h=r[a+2],_=r[a+3];if(g!==_||l!==f||c!==p||u!==h){let d=l*f+c*p+u*h+g*_;d<0&&(f=-f,p=-p,h=-h,_=-_,d=-d);let m=1-o;if(d<.9995){let x=Math.acos(d),b=Math.sin(x);m=Math.sin(m*x)/b,o=Math.sin(o*x)/b,l=l*m+f*o,c=c*m+p*o,u=u*m+h*o,g=g*m+_*o}else{l=l*m+f*o,c=c*m+p*o,u=u*m+h*o,g=g*m+_*o;let x=1/Math.sqrt(l*l+c*c+u*u+g*g);l*=x,c*=x,u*=x,g*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],g=r[a],f=r[a+1],p=r[a+2],h=r[a+3];return e[t]=o*h+u*g+l*p-c*f,e[t+1]=l*h+u*f+c*g-o*p,e[t+2]=c*h+u*p+o*f-l*g,e[t+3]=u*h-o*g-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),g=o(r/2),f=l(n/2),p=l(s/2),h=l(r/2);switch(a){case"XYZ":this._x=f*u*g+c*p*h,this._y=c*p*g-f*u*h,this._z=c*u*h+f*p*g,this._w=c*u*g-f*p*h;break;case"YXZ":this._x=f*u*g+c*p*h,this._y=c*p*g-f*u*h,this._z=c*u*h-f*p*g,this._w=c*u*g+f*p*h;break;case"ZXY":this._x=f*u*g-c*p*h,this._y=c*p*g+f*u*h,this._z=c*u*h+f*p*g,this._w=c*u*g-f*p*h;break;case"ZYX":this._x=f*u*g-c*p*h,this._y=c*p*g+f*u*h,this._z=c*u*h-f*p*g,this._w=c*u*g+f*p*h;break;case"YZX":this._x=f*u*g+c*p*h,this._y=c*p*g+f*u*h,this._z=c*u*h-f*p*g,this._w=c*u*g-f*p*h;break;case"XZY":this._x=f*u*g-c*p*h,this._y=c*p*g-f*u*h,this._z=c*u*h+f*p*g,this._w=c*u*g+f*p*h;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],g=t[10],f=n+o+g;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>g){let p=2*Math.sqrt(1+n-o-g);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>g){let p=2*Math.sqrt(1+o-n-g);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+g-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+l*c+a*g-o*u,this.y=n+l*u+o*c-r*g,this.z=s+l*g+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$u=new Y,Cd=new _t,gt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],g=n[7],f=n[2],p=n[5],h=n[8],_=s[0],d=s[3],m=s[6],x=s[1],b=s[4],M=s[7],S=s[2],T=s[5],v=s[8];return r[0]=a*_+o*x+l*S,r[3]=a*d+o*b+l*T,r[6]=a*m+o*M+l*v,r[1]=c*_+u*x+g*S,r[4]=c*d+u*b+g*T,r[7]=c*m+u*M+g*v,r[2]=f*_+p*x+h*S,r[5]=f*d+p*b+h*T,r[8]=f*m+p*M+h*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],g=u*a-o*c,f=o*l-u*r,p=c*r-a*l,h=t*g+n*f+s*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/h;return e[0]=g*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ju.makeScale(e,t)),this}rotate(e){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ju.makeRotation(-e)),this}translate(e,t){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ju=new gt,Ld=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jg(){let i={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qt&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qt&&(s.r=ra(s.r),s.g=ra(s.g),s.b=ra(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yr]:{primaries:e,whitePoint:n,transfer:Ka,toXYZ:Ld,fromXYZ:Pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:Ld,fromXYZ:Pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),i}var Pt=Jg();function _s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ra(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qr,Wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qr===void 0&&(qr=Ja("canvas")),qr.width=e.width,qr.height=e.height;let s=qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ja("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_s(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$g=0,oa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=ya(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qu(s[a].image)):r.push(Qu(s[a]))}else r=Qu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var jg=0,eh=new Y,Rn=class i extends ji{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=It,a=Fn,o=Sn,l=_n,c=i.DEFAULT_ANISOTROPY,u=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=ya(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case Hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case Hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=qh;Rn.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],g=l[8],f=l[1],p=l[5],h=l[9],_=l[2],d=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(g-_)<.01&&Math.abs(h-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(g+_)<.1&&Math.abs(h+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(p+1)/2,S=(m+1)/2,T=(u+f)/4,v=(g+_)/4,y=(h+d)/4;return b>M&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=v/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=y/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((d-h)*(d-h)+(g-_)*(g-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(d-h)/x,this.y=(g-_)/x,this.z=(f-u)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new oa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,g,f,p,h,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,g,f,p,h,_,d)}set(e,t,n,s,r,a,o,l,c,u,g,f,p,h,_,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=g,m[14]=f,m[3]=p,m[7]=h,m[11]=_,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),a=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*g,h=o*u,_=o*g;t[0]=l*u,t[4]=-l*g,t[8]=c,t[1]=p+h*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=h+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*g,h=c*u,_=c*g;t[0]=f+_*o,t[4]=h*o-p,t[8]=a*c,t[1]=a*g,t[5]=a*u,t[9]=-o,t[2]=p*o-h,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*g,h=c*u,_=c*g;t[0]=f-_*o,t[4]=-a*g,t[8]=h+p*o,t[1]=p+h*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*g,h=o*u,_=o*g;t[0]=l*u,t[4]=h*c-p,t[8]=f*c+_,t[1]=l*g,t[5]=_*c+f,t[9]=p*c-h,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,h=o*l,_=o*c;t[0]=l*u,t[4]=_-f*g,t[8]=h*g+p,t[1]=g,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*g+h,t[10]=f-_*g}else if(e.order==="XZY"){let f=a*l,p=a*c,h=o*l,_=o*c;t[0]=l*u,t[4]=-g,t[8]=c*u,t[1]=f*g+_,t[5]=a*u,t[9]=p*g-h,t[2]=h*g-p,t[6]=o*u,t[10]=_*g+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qg,e,ev)}lookAt(e,t,n){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),zs.crossVectors(n,oi),zs.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),zs.crossVectors(n,oi)),zs.normalize(),nl.crossVectors(oi,zs),s[0]=zs.x,s[4]=nl.x,s[8]=oi.x,s[1]=zs.y,s[5]=nl.y,s[9]=oi.y,s[2]=zs.z,s[6]=nl.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],g=n[5],f=n[9],p=n[13],h=n[2],_=n[6],d=n[10],m=n[14],x=n[3],b=n[7],M=n[11],S=n[15],T=s[0],v=s[4],y=s[8],A=s[12],E=s[1],I=s[5],R=s[9],w=s[13],P=s[2],F=s[6],B=s[10],O=s[14],z=s[3],U=s[7],J=s[11],N=s[15];return r[0]=a*T+o*E+l*P+c*z,r[4]=a*v+o*I+l*F+c*U,r[8]=a*y+o*R+l*B+c*J,r[12]=a*A+o*w+l*O+c*N,r[1]=u*T+g*E+f*P+p*z,r[5]=u*v+g*I+f*F+p*U,r[9]=u*y+g*R+f*B+p*J,r[13]=u*A+g*w+f*O+p*N,r[2]=h*T+_*E+d*P+m*z,r[6]=h*v+_*I+d*F+m*U,r[10]=h*y+_*R+d*B+m*J,r[14]=h*A+_*w+d*O+m*N,r[3]=x*T+b*E+M*P+S*z,r[7]=x*v+b*I+M*F+S*U,r[11]=x*y+b*R+M*B+S*J,r[15]=x*A+b*w+M*O+S*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],g=e[6],f=e[10],p=e[14],h=e[3],_=e[7],d=e[11],m=e[15],x=l*p-c*f,b=o*p-c*g,M=o*f-l*g,S=a*p-c*u,T=a*f-l*u,v=a*g-o*u;return t*(_*x-d*b+m*M)-n*(h*x-d*S+m*T)+s*(h*b-_*S+m*v)-r*(h*M-_*T+d*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],g=e[9],f=e[10],p=e[11],h=e[12],_=e[13],d=e[14],m=e[15],x=t*o-n*a,b=t*l-s*a,M=t*c-r*a,S=n*l-s*o,T=n*c-r*o,v=s*c-r*l,y=u*_-g*h,A=u*d-f*h,E=u*m-p*h,I=g*d-f*_,R=g*m-p*_,w=f*m-p*d,P=x*w-b*R+M*I+S*E-T*A+v*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return e[0]=(o*w-l*R+c*I)*F,e[1]=(s*R-n*w-r*I)*F,e[2]=(_*v-d*T+m*S)*F,e[3]=(f*T-g*v-p*S)*F,e[4]=(l*E-a*w-c*A)*F,e[5]=(t*w-s*E+r*A)*F,e[6]=(d*M-h*v-m*b)*F,e[7]=(u*v-f*M+p*b)*F,e[8]=(a*R-o*E+c*y)*F,e[9]=(n*E-t*R-r*y)*F,e[10]=(h*T-_*M+m*x)*F,e[11]=(g*M-u*T-p*x)*F,e[12]=(o*A-a*I-l*y)*F,e[13]=(t*I-n*A+s*y)*F,e[14]=(_*b-h*S-d*x)*F,e[15]=(u*S-g*b+f*x)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,g=o+o,f=r*c,p=r*u,h=r*g,_=a*u,d=a*g,m=o*g,x=l*c,b=l*u,M=l*g,S=n.x,T=n.y,v=n.z;return s[0]=(1-(_+m))*S,s[1]=(p+M)*S,s[2]=(h-b)*S,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+m))*T,s[6]=(d+x)*T,s[7]=0,s[8]=(h+b)*v,s[9]=(d-x)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Xr.set(s[0],s[1],s[2]).length(),o=Xr.set(s[4],s[5],s[6]).length(),l=Xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ii.copy(this);let c=1/a,u=1/o,g=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=g,Ii.elements[9]*=g,Ii.elements[10]*=g,t.setFromRotationMatrix(Ii),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=_i,l=!1){let c=this.elements,u=2*r/(t-e),g=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),h,_;if(l)h=r/(a-r),_=a*r/(a-r);else if(o===_i)h=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Za)h=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=g,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=_i,l=!1){let c=this.elements,u=2/(t-e),g=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),h,_;if(l)h=1/(a-r),_=a/(a-r);else if(o===_i)h=-2/(a-r),_=-(a+r)/(a-r);else if(o===Za)h=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=g,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xr=new Y,Ii=new nt,Qg=new Y(0,0,0),ev=new Y(1,1,1),zs=new Y,nl=new Y,oi=new Y,Id=new nt,Dd=new _t,wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],g=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Id,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tv=0,Fd=new Y,Yr=new _t,ps=new nt,il=new Y,ka=new Y,nv=new Y,iv=new _t,Nd=new Y(1,0,0),Ud=new Y(0,1,0),kd=new Y(0,0,1),Od={type:"added"},sv={type:"removed"},Kr={type:"childadded",child:null},th={type:"childremoved",child:null},nh=!0,ih=!0,ki=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new wn,n=new _t,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new gt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=nh,this.matrixWorldAutoUpdate=ih,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Ud,e)}rotateZ(e){return this.rotateOnAxis(kd,e)}translateOnAxis(e,t){return Fd.copy(e).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Ud,e)}translateZ(e){return this.translateOnAxis(kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?il.copy(e):il.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(ka,il,this.up):ps.lookAt(il,ka,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(ps),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sv),th.child=e,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,nv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),g=a(e.shapes),f=a(e.skeletons),p=a(e.animations),h=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),h.length>0&&(n.nodes=h)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ih=e}};ki.DEFAULT_UP=new Y(0,1,0);var xn=class extends ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},rv={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let d=t.getJointPose(_,n),m=this._getHandJoint(c,_);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let u=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],f=u.position.distanceTo(g.position),p=.02,h=.005;c.inputState.pinching&&f>p+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},dr={h:0,s:0,l:0};function sh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Pt.workingColorSpace){if(e=Yg(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=sh(a,r,e+1/3),this.g=sh(a,r,e),this.b=sh(a,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=ci){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){let n=qp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return Pt.workingToColorSpace(Vn.copy(this),e),Math.round(Rt(Vn.r*255,0,255))*65536+Math.round(Rt(Vn.g*255,0,255))*256+Math.round(Rt(Vn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=u<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=ci){Pt.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,s=Vn.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(dr),Di.s===0&&(Di.h=dr.h),dr.s===0&&(dr.h=Di.h);let n=Ju(Di.h,dr.h,t),s=Ju(Di.s,dr.s,t),r=Ju(Di.l,dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Ft;Ft.NAMES=qp;var Gn=class extends ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new Y,ms=new Y,rh=new Y,gs=new Y,Zr=new Y,Jr=new Y,zd=new Y,ah=new Y,oh=new Y,lh=new Y,ch=new $e,uh=new $e,hh=new $e,ja=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fi.subVectors(s,t),ms.subVectors(n,t),rh.subVectors(e,t);let a=Fi.dot(Fi),o=Fi.dot(ms),l=Fi.dot(rh),c=ms.dot(ms),u=ms.dot(rh),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let f=1/g,p=(c*l-o*u)*f,h=(a*u-o*l)*f;return r.set(1-p-h,h,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(a,gs.y),l.addScaledVector(o,gs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ch.setScalar(0),uh.setScalar(0),hh.setScalar(0),ch.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,n),hh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ch,r.x),a.addScaledVector(uh,r.y),a.addScaledVector(hh,r.z),a}static isFrontFacing(e,t,n,s){return Fi.subVectors(n,t),ms.subVectors(e,t),Fi.cross(ms).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Fi.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zr.subVectors(s,n),Jr.subVectors(r,n),ah.subVectors(e,n);let l=Zr.dot(ah),c=Jr.dot(ah);if(l<=0&&c<=0)return t.copy(n);oh.subVectors(e,s);let u=Zr.dot(oh),g=Jr.dot(oh);if(u>=0&&g<=u)return t.copy(s);let f=l*g-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Zr,a);lh.subVectors(e,r);let p=Zr.dot(lh),h=Jr.dot(lh);if(h>=0&&p<=h)return t.copy(r);let _=p*c-l*h;if(_<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Jr,o);let d=u*h-p*g;if(d<=0&&g-u>=0&&p-h>=0)return zd.subVectors(r,s),o=(g-u)/(g-u+(p-h)),t.copy(s).addScaledVector(zd,o);let m=1/(d+_+f);return a=_*m,o=f*m,t.copy(n).addScaledVector(Zr,a).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qi=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ni):Ni.fromBufferAttribute(r,a),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sl.copy(n.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Oa),rl.subVectors(this.max,Oa),$r.subVectors(e.a,Oa),jr.subVectors(e.b,Oa),Qr.subVectors(e.c,Oa),!fh(av,$r,jr,Qr,rl)))return!1;Bs.subVectors(jr,$r),Hs.subVectors(Qr,jr),pr.subVectors($r,Qr);let t=[0,-Bs.z,Bs.y,0,-Hs.z,Hs.y,0,-pr.z,pr.y,Bs.z,0,-Bs.x,Hs.z,0,-Hs.x,pr.z,0,-pr.x,-Bs.y,Bs.x,0,-Hs.y,Hs.x,0,-pr.y,pr.x,0];return fh(t,$r,jr,Qr,rl)?(al.crossVectors(Bs,Hs),t=[al.x,al.y,al.z],fh(t,$r,jr,Qr,rl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Ni=new Y,sl=new Qi,$r=new Y,jr=new Y,Qr=new Y,Bs=new Y,Hs=new Y,pr=new Y,Oa=new Y,rl=new Y,al=new Y,mr=new Y,av=[1,0,0,0,1,0,0,0,1];function fh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mr.fromArray(i,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),u=n.dot(mr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var bn=new Y,ol=new Ue,ov=0,vt=class extends ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ov++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bp,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=e!==void 0?nf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zg(e,this.array)}};var Qa=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var eo=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},lv=new Qi,za=new Y,dh=new Y,Ms=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(za,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(dh)),this.expandByPoint(za.copy(e.center).sub(dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cv=0,yi=new nt,ph=new ki,ea=new Y,li=new Qi,Ba=new Qi,Yi=new Y,ll=new Y,cl=new Y,wt=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wg(e)?eo:Qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ea).negate(),this.translate(ea.x,ea.y,ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(ll.addVectors(this.boundingBox.min,li.min),cl.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(ll),this.boundingBox.expandByPoint(cl)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(ll.addVectors(li.min,Ba.min),cl.addVectors(li.max,Ba.max),li.expandByPoint(ll),li.expandByPoint(cl)):(li.expandByPoint(Ba.min),li.expandByPoint(Ba.max))}li.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Yi.fromBufferAttribute(o,c),l&&(ea.fromBufferAttribute(e,c),Yi.add(ea)),s=Math.max(s,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new Y,l[A]=new Y;let u=new Y,g=new Y,f=new Y,p=new Ue,h=new Ue,_=new Ue,d=new Y,m=new Y;function x(A,E,I){c[A]=c[E]=c[I]=1,u.fromBufferAttribute(n,A),g.fromBufferAttribute(n,E),f.fromBufferAttribute(n,I),p.fromBufferAttribute(r,A),h.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),g.sub(u),f.sub(u),h.sub(p),_.sub(p);let R=1/(h.x*_.y-_.x*h.y);isFinite(R)&&(d.copy(g).multiplyScalar(_.y).addScaledVector(f,-h.y).multiplyScalar(R),m.copy(f).multiplyScalar(h.x).addScaledVector(g,-_.x).multiplyScalar(R),o[A].add(d),o[E].add(d),o[I].add(d),l[A].add(m),l[E].add(m),l[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,E=b.length;A<E;++A){let I=b[A],R=I.start,w=I.count;for(let P=R,F=Math.min(e.count,R+w);P<F;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new Y,S=new Y,T=new Y,v=new Y;function y(A){T.fromBufferAttribute(s,A),v.copy(T);let E=o[A];M.copy(E),M.sub(T.multiplyScalar(T.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),S.crossVectors(v,E);let R=S.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,R)}for(let A=0,E=n.count;A<E;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,u=new Y,g=new Y;if(e)for(let f=0,p=e.count;f<p;f+=3){let h=e.getX(f+0),_=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,h),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,d),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),o.fromBufferAttribute(n,h),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(h,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,g=o.normalized,f=new c.constructor(l.length*u),p=0,h=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let m=0;m<u;m++)f[h++]=c[p++]}return new vt(f,u,g)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,g=c.length;u<g;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let g=0,f=c.length;g<f;g++){let p=c[g];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],g=r[c];for(let f=0,p=g.length;f<p;f++)u.push(g[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mh=new Y,uv=new Y,hv=new gt,Ui=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mh.subVectors(n,t).cross(uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hv.getNormalMatrix(e),s=this.coplanarPoint(mh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fv=0,Ws=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=ya(),this.name="",this.type="Material",this.blending=ma,this.side=Js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uh,this.blendDst=Tr,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xs=new Y,gh=new Y,ul=new Y,hl=new Y,to=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gh.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),hl.copy(this.origin).sub(gh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ul),o=hl.dot(this.direction),l=-hl.dot(ul),c=hl.lengthSq(),u=Math.abs(1-a*a),g,f,p,h;if(u>0)if(g=a*l-o,f=a*o-l,h=r*u,g>=0)if(f>=-h)if(f<=h){let _=1/u;g*=_,f*=_,p=g*(g+a*f+2*o)+f*(a*g+f+2*l)+c}else f=r,g=Math.max(0,-(a*f+o)),p=-g*g+f*(f+2*l)+c;else f=-r,g=Math.max(0,-(a*f+o)),p=-g*g+f*(f+2*l)+c;else f<=-h?(g=Math.max(0,-(-a*r+o)),f=g>0?-r:Math.min(Math.max(-r,-l),r),p=-g*g+f*(f+2*l)+c):f<=h?(g=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(g=Math.max(0,-(a*r+o)),f=g>0?r:Math.min(Math.max(-r,-l),r),p=-g*g+f*(f+2*l)+c);else f=a>0?-r:r,g=Math.max(0,-(a*f+o)),p=-g*g+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(gh).addScaledVector(ul,f),p}intersectSphere(e,t){if(e.radius<0)return null;xs.subVectors(e.center,this.origin);let n=xs.dot(this.direction),s=xs.dot(xs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-f.z)*g,l=(e.max.z-f.z)*g):(o=(e.max.z-f.z)*g,l=(e.min.z-f.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,g=e.x-a.x,f=e.y-a.y,p=e.z-a.z,h=t.x-a.x,_=t.y-a.y,d=t.z-a.z,m=n.x-a.x,x=n.y-a.y,b=n.z-a.z,M=Math.abs(l),S=Math.abs(c),T=Math.abs(u),v,y,A,E,I,R,w,P,F,B,O,z;if(M>=S&&M>=T?(A=l,R=g,F=h,z=m,l>=0?(v=c,y=u,E=f,I=p,w=_,P=d,B=x,O=b):(v=u,y=c,E=p,I=f,w=d,P=_,B=b,O=x)):S>=T?(A=c,R=f,F=_,z=x,c>=0?(v=u,y=l,E=p,I=g,w=d,P=h,B=b,O=m):(v=l,y=u,E=g,I=p,w=h,P=d,B=m,O=b)):(A=u,R=p,F=d,z=b,u>=0?(v=l,y=c,E=g,I=f,w=h,P=_,B=m,O=x):(v=c,y=l,E=f,I=g,w=_,P=h,B=x,O=m)),A===0)return null;let U=v/A,J=y/A,N=1/A,ie=E-U*R,Z=I-J*R,X=w-U*F,he=P-J*F,H=B-U*z,ee=O-J*z,oe=H*he-ee*X,ve=ie*ee-Z*H,Ce=X*Z-he*ie;if(s){if(oe<0||ve<0||Ce<0)return null}else if((oe<0||ve<0||Ce<0)&&(oe>0||ve>0||Ce>0))return null;let we=oe+ve+Ce;if(we===0)return null;let K=N*(oe*R+ve*F+Ce*z);return(we>0?K<0:K>0)?null:this.at(K/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yl=class extends Ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bd=new nt,gr=new to,fl=new Ms,Hd=new Y,dl=new Y,pl=new Y,ml=new Y,Vd=new Y,Gd=new Y,Wd=new Y,gl=new Ue,vl=new Ue,xl=new Ue,vh=new $e,yl=new $e,qd=new Y,_l=new Y,xt=class extends ki{constructor(e=new wt,t=new Yl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){yl.setScalar(0);for(let c=0,u=a.length;c<u;c++){let g=l[c];g!==0&&(vh.fromBufferAttribute(a[c],t),o?yl.addScaledVector(vh,g):yl.addScaledVector(vh.sub(n),g))}n.add(yl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(fl.containsPoint(gr.origin)===!1&&(gr.intersectSphere(fl,Hd)===null||gr.origin.distanceToSquared(Hd)>(e.far-e.near)**2))&&(Bd.copy(r).invert(),gr.copy(e.ray).applyMatrix4(Bd),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let h=0,_=f.length;h<_;h++){let d=f[h],m=a[d.materialIndex],x=Math.max(d.start,p.start),b=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=x,S=b;M<S;M+=3){let T=o.getX(M),v=o.getX(M+1),y=o.getX(M+2);s=Ml(this,m,e,n,c,u,g,T,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let h=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let d=h,m=_;d<m;d+=3){let x=o.getX(d),b=o.getX(d+1),M=o.getX(d+2);s=Ml(this,a,e,n,c,u,g,x,b,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let h=0,_=f.length;h<_;h++){let d=f[h],m=a[d.materialIndex],x=Math.max(d.start,p.start),b=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=x,S=b;M<S;M+=3){let T=M,v=M+1,y=M+2;s=Ml(this,m,e,n,c,u,g,T,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let h=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let d=h,m=_;d<m;d+=3){let x=d,b=d+1,M=d+2;s=Ml(this,a,e,n,c,u,g,x,b,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function dv(i,e,t,n,s,r,a,o){let l;if(e.side===Jn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Js,o),l===null)return null;_l.copy(o),_l.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_l);return c<t.near||c>t.far?null:{distance:c,point:_l.clone(),object:i}}function Ml(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,dl),i.getVertexAttribute("position",l,pl),i.getVertexAttribute("position",c,ml);let u=dv(i,e,t,n,dl,pl,ml,qd);if(u){let g=new Y;ja.getBarycoord(qd,dl,pl,ml,g),s&&(i.getVertexAttribute("uv",o,gl),i.getVertexAttribute("uv",l,vl),i.getVertexAttribute("uv",c,xl),u.uv=new Ue().addScaledVector(gl,g.x).addScaledVector(vl,g.y).addScaledVector(xl,g.z)),r&&(i.getVertexAttribute("uv1",o,gl),i.getVertexAttribute("uv1",l,vl),i.getVertexAttribute("uv1",c,xl),u.uv1=new Ue().addScaledVector(gl,g.x).addScaledVector(vl,g.y).addScaledVector(xl,g.z)),a&&(i.getVertexAttribute("normal",o,Vd),i.getVertexAttribute("normal",l,Gd),i.getVertexAttribute("normal",c,Wd),u.normal=new Y().addScaledVector(Vd,g.x).addScaledVector(Gd,g.y).addScaledVector(Wd,g.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Y,materialIndex:0};ja.getNormal(dl,pl,ml,f.normal),u.face=f,u.barycoord=g}return u}var dn=class extends Rn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=St,u=St,g,f){super(null,a,o,l,c,u,s,r,g,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class extends vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ta=new nt,Xd=new nt,bl=[],Yd=new Qi,pv=new nt,Ha=new xt,Va=new Ms,no=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ta),Yd.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(Yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ta),Va.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(Va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(n),e.ray.intersectsSphere(Va)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ta),Xd.multiplyMatrices(n,ta),Ha.matrixWorld=Xd,Ha.raycast(e,bl);for(let a=0,o=bl.length;a<o;a++){let l=bl[a];l.instanceId=r,l.object=this,t.push(l)}bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dn(new Float32Array(s*this.count),s,this.count,$n,ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vr=new Ms,mv=new Ue(.5,.5),wl=new Y,Mr=class{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,a=new Ui){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],g=r[5],f=r[6],p=r[7],h=r[8],_=r[9],d=r[10],m=r[11],x=r[12],b=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,p-u,m-h,S-x).normalize(),s[1].setComponents(c+a,p+u,m+h,S+x).normalize(),s[2].setComponents(c+o,p+g,m+_,S+b).normalize(),s[3].setComponents(c-o,p-g,m-_,S-b).normalize(),n)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,p-f,m-d,S-M).normalize();else if(s[4].setComponents(c-l,p-f,m-d,S-M).normalize(),t===_i)s[5].setComponents(c+l,p+f,m+d,S+M).normalize();else if(t===Za)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){vr.center.set(0,0,0);let t=mv.distanceTo(e.center);return vr.radius=.7071067811865476+t,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wl.x=s.normal.x>0?e.max.x:e.min.x,wl.y=s.normal.y>0?e.max.y:e.min.y,wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kd=new nt,Kl=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mr),n[s].setFromProjectionMatrix(Kd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Mr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zl=class extends Ws{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jl=new Y,$l=new Y,Zd=new nt,Ga=new to,Sl=new Ms,xh=new Y,Jd=new Y,jl=class extends ki{constructor(e=new wt,t=new Zl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Jl.fromBufferAttribute(t,s-1),$l.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Jl.distanceTo($l);e.setAttribute("lineDistance",new mt(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,e.ray.intersectsSphere(Sl)===!1)return;Zd.copy(s).invert(),Ga.copy(e.ray).applyMatrix4(Zd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),h=Math.min(u.count,a.start+a.count);for(let _=p,d=h-1;_<d;_+=c){let m=u.getX(_),x=u.getX(_+1),b=El(this,e,Ga,l,m,x,_);b&&t.push(b)}if(this.isLineLoop){let _=u.getX(h-1),d=u.getX(p),m=El(this,e,Ga,l,_,d,h-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let _=p,d=h-1;_<d;_+=c){let m=El(this,e,Ga,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=El(this,e,Ga,l,h-1,p,h-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function El(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Jl.fromBufferAttribute(o,s),$l.fromBufferAttribute(o,r),t.distanceSqToSegment(Jl,$l,xh,Jd)>n)return;xh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xh);if(!(c<e.near||c>e.far))return{distance:c,point:Jd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var $d=new Y,jd=new Y,qs=class extends jl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)$d.fromBufferAttribute(t,s),jd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$d.distanceTo(jd);e.setAttribute("lineDistance",new mt(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var io=class extends Rn{constructor(e=[],t=Ts,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},so=class extends Rn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends Rn{constructor(e,t,n=zi,s,r,a,o=St,l=St,c,u=$i,g=1){if(u!==$i&&u!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:g};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ro=class extends ui{constructor(e,t=zi,n=Ts,s,r,a=St,o=St,l,c=$i){let u={width:e,height:e,depth:1},g=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},br=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bs=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],g=[],f=0,p=0;h("z","y","x",-1,-1,n,t,e,a,r,0),h("z","y","x",1,-1,n,t,-e,a,r,1),h("x","z","y",1,1,e,n,t,s,a,2),h("x","z","y",1,-1,e,n,-t,s,a,3),h("x","y","z",1,-1,e,t,n,s,r,4),h("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(g,2));function h(_,d,m,x,b,M,S,T,v,y,A){let E=M/v,I=S/y,R=M/2,w=S/2,P=T/2,F=v+1,B=y+1,O=0,z=0,U=new Y;for(let J=0;J<B;J++){let N=J*I-w;for(let ie=0;ie<F;ie++){let Z=ie*E-R;U[_]=Z*x,U[d]=N*b,U[m]=P,c.push(U.x,U.y,U.z),U[_]=0,U[d]=0,U[m]=T>0?1:-1,u.push(U.x,U.y,U.z),g.push(ie/v),g.push(1-J/y),O+=1}}for(let J=0;J<y;J++)for(let N=0;N<v;N++){let ie=f+N+F*J,Z=f+N+F*(J+1),X=f+(N+1)+F*(J+1),he=f+(N+1)+F*J;l.push(ie,Z,he),l.push(Z,X,he),z+=6}o.addGroup(p,z,A),p+=z,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ca=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],g=[],f=[],p=[],h=0,_=[],d=n/2,m=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(p,2));function x(){let M=new Y,S=new Y,T=0,v=(t-e)/n;for(let y=0;y<=r;y++){let A=[],E=y/r,I=E*(t-e)+e;for(let R=0;R<=s;R++){let w=R/s,P=w*l+o,F=Math.sin(P),B=Math.cos(P);S.x=I*F,S.y=-E*n+d,S.z=I*B,g.push(S.x,S.y,S.z),M.set(F,v,B).normalize(),f.push(M.x,M.y,M.z),p.push(w,1-E),A.push(h++)}_.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let E=_[A][y],I=_[A+1][y],R=_[A+1][y+1],w=_[A][y+1];(e>0||A!==0)&&(u.push(E,I,w),T+=3),(t>0||A!==r-1)&&(u.push(I,R,w),T+=3)}c.addGroup(m,T,0),m+=T}function b(M){let S=h,T=new Ue,v=new Y,y=0,A=M===!0?e:t,E=M===!0?1:-1;for(let R=1;R<=s;R++)g.push(0,d*E,0),f.push(0,E,0),p.push(.5,.5),h++;let I=h;for(let R=0;R<=s;R++){let P=R/s*l+o,F=Math.cos(P),B=Math.sin(P);v.x=A*B,v.y=d*E,v.z=A*F,g.push(v.x,v.y,v.z),f.push(0,E,0),T.x=F*.5+.5,T.y=B*.5*E+.5,p.push(T.x,T.y),h++}for(let R=0;R<s;R++){let w=S+R,P=I+R;M===!0?u.push(P,P+1,w):u.push(P+1,P,w),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ql=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let b=new Y,M=new Y,S=new Y;for(let T=0;T<t.length;T+=3)p(t[T+0],b),p(t[T+1],M),p(t[T+2],S),l(b,M,S,x)}function l(x,b,M,S){let T=S+1,v=[];for(let y=0;y<=T;y++){v[y]=[];let A=x.clone().lerp(M,y/T),E=b.clone().lerp(M,y/T),I=T-y;for(let R=0;R<=I;R++)R===0&&y===T?v[y][R]=A:v[y][R]=A.clone().lerp(E,R/I)}for(let y=0;y<T;y++)for(let A=0;A<2*(T-y)-1;A++){let E=Math.floor(A/2);A%2===0?(f(v[y][E+1]),f(v[y+1][E]),f(v[y][E])):(f(v[y][E+1]),f(v[y+1][E+1]),f(v[y+1][E]))}}function c(x){let b=new Y;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function u(){let x=new Y;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let M=d(x)/2/Math.PI+.5,S=m(x)/Math.PI+.5;a.push(M,1-S)}h(),g()}function g(){for(let x=0;x<a.length;x+=6){let b=a[x+0],M=a[x+2],S=a[x+4],T=Math.max(b,M,S),v=Math.min(b,M,S);T>.9&&v<.1&&(b<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,b){let M=x*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function h(){let x=new Y,b=new Y,M=new Y,S=new Y,T=new Ue,v=new Ue,y=new Ue;for(let A=0,E=0;A<r.length;A+=9,E+=6){x.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),T.set(a[E+0],a[E+1]),v.set(a[E+2],a[E+3]),y.set(a[E+4],a[E+5]),S.copy(x).add(b).add(M).divideScalar(3);let I=d(S);_(T,E+0,x,I),_(v,E+2,b,I),_(y,E+4,M,I)}}function _(x,b,M,S){S<0&&x.x===1&&(a[b]=x.x-1),M.x===0&&M.z===0&&(a[b]=S/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ue:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,s=[],r=[],a=[],o=new Y,l=new nt;for(let p=0;p<=e;p++){let h=p/e;s[p]=this.getTangentAt(h,new Y)}r[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),g=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(Rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,h))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let h=1;h<=e;h++)r[h].applyMatrix4(l.makeRotationAxis(s[h],p*h)),a[h].crossVectors(s[h],r[h])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ua=class extends hi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),g=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*g+this.aX,c=f*g+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ec=class extends ua{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,g){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+g)+(l-o)/g;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Qd=new Y,ep=new Y,yh=new sf,_h=new sf,Mh=new sf,tc=class extends hi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Y){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ep.subVectors(s[0],s[1]).add(s[0]),c=ep);let g=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Qd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Qd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(g),p),_=Math.pow(g.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(u),p);_<1e-4&&(_=1),h<1e-4&&(h=_),d<1e-4&&(d=_),yh.initNonuniformCatmullRom(c.x,g.x,f.x,u.x,h,_,d),_h.initNonuniformCatmullRom(c.y,g.y,f.y,u.y,h,_,d),Mh.initNonuniformCatmullRom(c.z,g.z,f.z,u.z,h,_,d)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(c.x,g.x,f.x,u.x,this.tension),_h.initCatmullRom(c.y,g.y,f.y,u.y,this.tension),Mh.initCatmullRom(c.z,g.z,f.z,u.z,this.tension));return n.set(yh.calc(l),_h.calc(l),Mh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function gv(i,e){let t=1-i;return t*t*e}function vv(i,e){return 2*(1-i)*i*e}function xv(i,e){return i*i*e}function qa(i,e,t,n){return gv(i,e)+vv(i,t)+xv(i,n)}function yv(i,e){let t=1-i;return t*t*t*e}function _v(i,e){let t=1-i;return 3*t*t*i*e}function Mv(i,e){return 3*(1-i)*i*i*e}function bv(i,e){return i*i*i*e}function Xa(i,e,t,n,s){return yv(i,e)+_v(i,t)+Mv(i,n)+bv(i,s)}var ao=class extends hi{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,s.x,r.x,a.x,o.x),Xa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends hi{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,s.x,r.x,a.x,o.x),Xa(e,s.y,r.y,a.y,o.y),Xa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends hi{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends hi{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends hi{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends hi{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y),qa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(tp(o,l.x,c.x,u.x,g.x),tp(o,l.y,c.y,u.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},Th=Object.freeze({__proto__:null,ArcCurve:ec,CatmullRomCurve3:tc,CubicBezierCurve:ao,CubicBezierCurve3:nc,EllipseCurve:ua,LineCurve:oo,LineCurve3:ic,QuadraticBezierCurve:lo,QuadraticBezierCurve3:sc,SplineCurve:co}),rc=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Th[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},uo=class extends rc{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oo(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new lo(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ao(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s),new Ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new co(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ua(e,t,n,s,r,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ws=class extends uo{constructor(e){super(e),this.uuid=ya(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new uo().fromJSON(s))}return this}};function wv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Rv(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,g=l;for(let f=t;f<s;f+=t){let p=i[f],h=i[f+1];p<o&&(o=p),h<l&&(l=h),p>u&&(u=p),h>g&&(g=h)}c=Math.max(u-o,g-l),c=c!==0?32767/c:0}return ho(r,a,t,o,l,c,0),a}function Xp(i,e,t,n,s){let r;if(s===zv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=np(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=np(a/n|0,i[a],i[a+1],r);return r&&ha(r,r.next)&&(po(r),r=r.next),r}function wr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ha(t,t.next)||fn(t.prev,t,t.next)===0)){if(po(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ho(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Dv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ev(i,n,s,r):Sv(i)){e.push(l.i,i.i,c.i),po(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Tv(wr(i),e),ho(i,e,t,n,s,r,2)):a===2&&Av(i,e,t,n,s,r):ho(wr(i),e,t,n,s,r,1);break}}}function Sv(i){let e=i.prev,t=i,n=i.next;if(fn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),g=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),h=n.next;for(;h!==e;){if(h.x>=u&&h.x<=f&&h.y>=g&&h.y<=p&&Wa(s,o,r,l,a,c,h.x,h.y)&&fn(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function Ev(i,e,t,n){let s=i.prev,r=i,a=i.next;if(fn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,g=r.y,f=a.y,p=Math.min(o,l,c),h=Math.min(u,g,f),_=Math.max(o,l,c),d=Math.max(u,g,f),m=Ah(p,h,e,t,n),x=Ah(_,d,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=x;){if(b.x>=p&&b.x<=_&&b.y>=h&&b.y<=d&&b!==s&&b!==a&&Wa(o,u,l,g,c,f,b.x,b.y)&&fn(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=_&&M.y>=h&&M.y<=d&&M!==s&&M!==a&&Wa(o,u,l,g,c,f,M.x,M.y)&&fn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=p&&b.x<=_&&b.y>=h&&b.y<=d&&b!==s&&b!==a&&Wa(o,u,l,g,c,f,b.x,b.y)&&fn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=_&&M.y>=h&&M.y<=d&&M!==s&&M!==a&&Wa(o,u,l,g,c,f,M.x,M.y)&&fn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Tv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ha(n,s)&&Kp(n,t,t.next,s)&&fo(n,s)&&fo(s,n)&&(e.push(n.i,t.i,s.i),po(t),po(t.next),t=i=s),t=t.next}while(t!==i);return wr(t)}function Av(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Uv(a,o)){let l=Zp(a,o);a=wr(a,a.next),l=wr(l,l.next),ho(a,e,t,n,s,r,0),ho(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Rv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Xp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nv(c))}s.sort(Cv);for(let r=0;r<s.length;r++)t=Lv(s[r],t);return t}function Cv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Lv(i,e){let t=Pv(i,e);if(!t)return e;let n=Zp(t,i);return wr(n,n.next),wr(t,t.next)}function Pv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ha(i,t))return t;do{if(ha(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let g=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,a=t.x<t.next.x?t:t.next,g===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let g=Math.abs(s-t.y)/(n-t.x);fo(t,i)&&(g<u||g===u&&(t.x>a.x||t.x===a.x&&Iv(a,t)))&&(a=t,u=g)}t=t.next}while(t!==o);return a}function Iv(i,e){return fn(i.prev,i,e.prev)<0&&fn(e.next,i,i.next)<0}function Dv(i,e,t,n){let s=i;do s.z===0&&(s.z=Ah(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fv(s)}function Fv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ah(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Nv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Yp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Wa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Yp(i,e,t,n,s,r,a,o)}function Uv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kv(i,e)&&(fo(i,e)&&fo(e,i)&&Ov(i,e)&&(fn(i.prev,i,e.prev)||fn(i,e.prev,e))||ha(i,e)&&fn(i.prev,i,i.next)>0&&fn(e.prev,e,e.next)>0)}function fn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ha(i,e){return i.x===e.x&&i.y===e.y}function Kp(i,e,t,n){let s=Al(fn(i,e,t)),r=Al(fn(i,e,n)),a=Al(fn(t,n,i)),o=Al(fn(t,n,e));return!!(s!==r&&a!==o||s===0&&Tl(i,t,e)||r===0&&Tl(i,n,e)||a===0&&Tl(t,i,n)||o===0&&Tl(t,e,n))}function Tl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Al(i){return i>0?1:i<0?-1:0}function kv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Kp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fo(i,e){return fn(i.prev,i,i.next)<0?fn(i,e,i.next)>=0&&fn(i,i.prev,e)>=0:fn(i,e,i.prev)<0||fn(i,i.next,e)<0}function Ov(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zp(i,e){let t=Rh(i.i,i.x,i.y),n=Rh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function np(i,e,t,n){let s=Rh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function po(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ch=class{static triangulate(e,t,n=2){return wv(e,t,n)}},xr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ip(e),sp(n,e);let a=e.length;t.forEach(ip);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,sp(n,t[l]);let o=Ch.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ip(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Xs=class i extends wt{constructor(e=new ws([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,h=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Bv,b,M=!1,S,T,v,y;if(m){b=m.getSpacedPoints(u),M=!0,f=!1;let q=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(u,q),T=new Y,v=new Y,y=new Y}f||(d=0,p=0,h=0,_=0);let A=o.extractPoints(c),E=A.shape,I=A.holes;!xr.isClockWise(E)&&(E=E.reverse());for(let q=0,G=I.length;q<G;q++){let j=I[q];xr.isClockWise(j)&&(I[q]=j.reverse())}function w(q){let j=10000000000000001e-36,re=q[0];for(let ae=1;ae<=q.length;ae++){let Ee=ae%q.length,Fe=q[Ee],ke=Fe.x-re.x,Be=Fe.y-re.y,Je=ke*ke+Be*Be,W=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(re.x),Math.abs(re.y)),Qe=j*W*W;if(Je<=Qe){q.splice(Ee,1),ae--;continue}re=Fe}}w(E),I.forEach(w);let P=I.length,F=E;for(let q=0;q<P;q++){let G=I[q];E=E.concat(G)}function B(q,G,j){return G||ct("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(G,j)}let O=E.length;function z(q,G,j){let re,ae,Ee,Fe=q.x-G.x,ke=q.y-G.y,Be=j.x-q.x,Je=j.y-q.y,W=Fe*Fe+ke*ke,Qe=Fe*Je-ke*Be;if(Math.abs(Qe)>Number.EPSILON){let De=Math.sqrt(W),it=Math.sqrt(Be*Be+Je*Je),Ne=G.x-ke/De,pt=G.y+Fe/De,Ve=j.x-Je/it,Xe=j.y+Be/it,k=((Ve-Ne)*Je-(Xe-pt)*Be)/(Fe*Je-ke*Be);re=Ne+Fe*k-q.x,ae=pt+ke*k-q.y;let C=re*re+ae*ae;if(C<=2)return new Ue(re,ae);Ee=Math.sqrt(C/2)}else{let De=!1;Fe>Number.EPSILON?Be>Number.EPSILON&&(De=!0):Fe<-Number.EPSILON?Be<-Number.EPSILON&&(De=!0):Math.sign(ke)===Math.sign(Je)&&(De=!0),De?(re=-ke,ae=Fe,Ee=Math.sqrt(W)):(re=Fe,ae=ke,Ee=Math.sqrt(W/2))}return new Ue(re/Ee,ae/Ee)}let U=[];for(let q=0,G=F.length,j=G-1,re=q+1;q<G;q++,j++,re++)j===G&&(j=0),re===G&&(re=0),U[q]=z(F[q],F[j],F[re]);let J=[],N,ie=U.concat();for(let q=0,G=P;q<G;q++){let j=I[q];N=[];for(let re=0,ae=j.length,Ee=ae-1,Fe=re+1;re<ae;re++,Ee++,Fe++)Ee===ae&&(Ee=0),Fe===ae&&(Fe=0),N[re]=z(j[re],j[Ee],j[Fe]);J.push(N),ie=ie.concat(N)}let Z;if(d===0)Z=xr.triangulateShape(F,I);else{let q=[],G=[];for(let j=0;j<d;j++){let re=j/d,ae=p*Math.cos(re*Math.PI/2),Ee=h*Math.sin(re*Math.PI/2)+_;for(let Fe=0,ke=F.length;Fe<ke;Fe++){let Be=B(F[Fe],U[Fe],Ee);ve(Be.x,Be.y,-ae),re===0&&q.push(Be)}for(let Fe=0,ke=P;Fe<ke;Fe++){let Be=I[Fe];N=J[Fe];let Je=[];for(let W=0,Qe=Be.length;W<Qe;W++){let De=B(Be[W],N[W],Ee);ve(De.x,De.y,-ae),re===0&&Je.push(De)}re===0&&G.push(Je)}}Z=xr.triangulateShape(q,G)}let X=Z.length,he=h+_;for(let q=0;q<O;q++){let G=f?B(E[q],ie[q],he):E[q];M?(v.copy(S.normals[0]).multiplyScalar(G.x),T.copy(S.binormals[0]).multiplyScalar(G.y),y.copy(b[0]).add(v).add(T),ve(y.x,y.y,y.z)):ve(G.x,G.y,0)}for(let q=1;q<=u;q++)for(let G=0;G<O;G++){let j=f?B(E[G],ie[G],he):E[G];M?(v.copy(S.normals[q]).multiplyScalar(j.x),T.copy(S.binormals[q]).multiplyScalar(j.y),y.copy(b[q]).add(v).add(T),ve(y.x,y.y,y.z)):ve(j.x,j.y,g/u*q)}for(let q=d-1;q>=0;q--){let G=q/d,j=p*Math.cos(G*Math.PI/2),re=h*Math.sin(G*Math.PI/2)+_;for(let ae=0,Ee=F.length;ae<Ee;ae++){let Fe=B(F[ae],U[ae],re);ve(Fe.x,Fe.y,g+j)}for(let ae=0,Ee=I.length;ae<Ee;ae++){let Fe=I[ae];N=J[ae];for(let ke=0,Be=Fe.length;ke<Be;ke++){let Je=B(Fe[ke],N[ke],re);M?ve(Je.x,Je.y+b[u-1].y,b[u-1].x+j):ve(Je.x,Je.y,g+j)}}}H(),ee();function H(){let q=s.length/3;if(f){let G=0,j=O*G;for(let re=0;re<X;re++){let ae=Z[re];Ce(ae[2]+j,ae[1]+j,ae[0]+j)}G=u+d*2,j=O*G;for(let re=0;re<X;re++){let ae=Z[re];Ce(ae[0]+j,ae[1]+j,ae[2]+j)}}else{for(let G=0;G<X;G++){let j=Z[G];Ce(j[2],j[1],j[0])}for(let G=0;G<X;G++){let j=Z[G];Ce(j[0]+O*u,j[1]+O*u,j[2]+O*u)}}n.addGroup(q,s.length/3-q,0)}function ee(){let q=s.length/3,G=0;oe(F,G),G+=F.length;for(let j=0,re=I.length;j<re;j++){let ae=I[j];oe(ae,G),G+=ae.length}n.addGroup(q,s.length/3-q,1)}function oe(q,G){let j=q.length;for(;--j>=0;){let re=j,ae=j-1;ae<0&&(ae=q.length-1);for(let Ee=0,Fe=u+d*2;Ee<Fe;Ee++){let ke=O*Ee,Be=O*(Ee+1),Je=G+re+ke,W=G+ae+ke,Qe=G+ae+Be,De=G+re+Be;we(Je,W,Qe,De)}}}function ve(q,G,j){l.push(q),l.push(G),l.push(j)}function Ce(q,G,j){K(q),K(G),K(j);let re=s.length/3,ae=x.generateTopUV(n,s,re-3,re-2,re-1);fe(ae[0]),fe(ae[1]),fe(ae[2])}function we(q,G,j,re){K(q),K(G),K(re),K(G),K(j),K(re);let ae=s.length/3,Ee=x.generateSideWallUV(n,s,ae-6,ae-3,ae-2,ae-1);fe(Ee[0]),fe(Ee[1]),fe(Ee[3]),fe(Ee[1]),fe(Ee[2]),fe(Ee[3])}function K(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function fe(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Hv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Th[s.type]().fromJSON(s)),new i(n,e.options)}},Bv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Ue(r,a),new Ue(o,l),new Ue(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],g=e[n*3+2],f=e[s*3],p=e[s*3+1],h=e[s*3+2],_=e[r*3],d=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Ue(a,1-l),new Ue(c,1-g),new Ue(f,1-h),new Ue(_,1-m)]:[new Ue(o,1-l),new Ue(u,1-g),new Ue(p,1-h),new Ue(d,1-m)]}};function Hv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var mo=class i extends Ql{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ss=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,g=e/o,f=t/l,p=[],h=[],_=[],d=[];for(let m=0;m<u;m++){let x=m*f-a;for(let b=0;b<c;b++){let M=b*g-r;h.push(M,-x,0),_.push(0,0,1),d.push(b/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let b=x+c*m,M=x+c*(m+1),S=x+1+c*(m+1),T=x+1+c*m;p.push(b,M,T),p.push(M,S,T)}this.setIndex(p),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(rp(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(rp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=Cr(i[t]);for(let s in n)e[s]=n[s]}return e}function rp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var Jp={clone:Cr,merge:Wn},Gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends Ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gv,this.fragmentShader=Wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=Vv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ac=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var oc=class extends Ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lc=class extends Ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function na(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cc=class extends Ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sh:r=e,o=2*t-n;break;case Eh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:a=e,l=2*n-t;break;case Eh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,p=this._weightNext,h=(n-t)/(s-t),_=h*h,d=_*h,m=-f*d+2*f*_-f*h,x=(1+f)*d+(-1.5-2*f)*_+(-.5+f)*h+1,b=(-1-p)*d+(1.5+p)*_+.5*h,M=p*d-p*_;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+x*a[c+S]+b*a[l+S]+M*a[g+S];return r}},uc=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),g=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*g+a[l+f]*u;return r}},hc=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fc=class extends Ys{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,g=this.outTangents;if(!u||!g){let h=(n-t)/(s-t),_=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*h;return r}let f=o*2,p=e-1;for(let h=0;h!==o;++h){let _=a[c+h],d=a[l+h],m=p*f+h*2,x=g[m],b=g[m+1],M=e*f+h*2,S=u[M],T=u[M+1],v=Xv(n,t,x,S,s);r[h]=$p(v,_,b,T,d)}return r}};function $p(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=$p(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=qv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Rl(e.settings)&&(n.settings={inTangents:na(e.settings.inTangents,Array),outTangents:na(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ya:t=this.InterpolantFactoryMethodDiscrete;break;case Vl:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break;case bh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ya;case this.InterpolantFactoryMethodLinear:return Vl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Rl(this.settings)&&(ap(this.settings.inTangents,e),ap(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Rl(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ct("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Xg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*n,f=g-n,p=g+n;for(let h=0;h!==n;++h){let _=t[g+h];if(_!==t[f+h]||_!==t[p+h]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[g+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ap(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function op(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Vl;var Ks=class extends fi{constructor(e,t,n){super(e,t,n)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Ya;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};dc.prototype.ValueTypeName="color";var pc=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};pc.prototype.ValueTypeName="number";var mc=class extends Ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)_t.slerpFlat(r,0,a,c-o,a,c,l);return r}},go=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends fi{constructor(e,t,n){super(e,t,n)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Ya;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};gc.prototype.ValueTypeName="vector";var vc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,g){return c.push(u,g),this},this.removeHandler=function(u){let g=c.indexOf(u);return g!==-1&&c.splice(g,2),this},this.getHandler=function(u){for(let g=0,f=c.length;g<f;g+=2){let p=c[g],h=c[g+1];if(p.global&&(p.lastIndex=0),p.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jp=new vc,xc=class{constructor(e){this.manager=e!==void 0?e:jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cl=new Y,Ll=new _t,Ki=new Y,Oi=class extends ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cl,Ll,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Ll,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cl,Ll,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Ll,Ki.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vs=new Y,lp=new Ue,cp=new Ue,Kn=class extends Oi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(Zu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z)}getViewSize(e,t){return this.getViewBounds(e,lp,cp),t.subVectors(cp,lp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fa=class extends Oi{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Es=class extends wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ia=-90,sa=1,da=class extends ki{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(ia,sa,e,t);s.layers=this.layers,this.add(s);let r=new Kn(ia,sa,e,t);r.layers=this.layers,this.add(r);let a=new Kn(ia,sa,e,t);a.layers=this.layers,this.add(a);let o=new Kn(ia,sa,e,t);o.layers=this.layers,this.add(o);let l=new Kn(ia,sa,e,t);l.layers=this.layers,this.add(l);let c=new Kn(ia,sa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,g=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(g,f,p),e.xr.enabled=h,n.texture.needsPMREMUpdate=!0}},yc=class extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var af="\\[\\]\\.:\\/",Yv=new RegExp("["+af+"]","g"),of="[^"+af+"]",Kv="[^"+af.replace("\\.","")+"]",Zv=/((?:WC+[\/:])*)/.source.replace("WC",of),Jv=/(WCOD+)?/.source.replace("WCOD",Kv),$v=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",of),jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",of),Qv=new RegExp("^"+Zv+Jv+$v+jv+"$"),ex=["material","materials","bones","map"],Pl=["__proto__","constructor","prototype"],Lh=class{constructor(e,t,n){let s=n||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},on=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yv,"")}static parseTrackName(e){let t=Qv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pl.includes(n)||Pl.includes(t.objectIndex)||Pl.includes(s)||Pl.includes(r)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Lh;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hS=new Float32Array(1);var Ph=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ys=tx();function tx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function nx(i){Math.abs(i)>65504&&ot("DataUtils.toHalfFloat(): Value out of range."),i=Rt(i,-65504,65504),ys.floatView[0]=i;let e=ys.uint32View[0],t=e>>23&511;return ys.baseTable[t]+((e&8388607)>>ys.shiftTable[t])}function ix(i){let e=i>>10;return ys.uint32View[0]=ys.mantissaTable[ys.offsetTable[e]+(i&1023)]+ys.exponentTable[e],ys.floatView[0]}var es=class{static toHalfFloat(e){return nx(e)}static fromHalfFloat(e){return ix(e)}};function lf(i,e,t,n){let s=sx(n);switch(t){case Zh:return i*e;case $n:return i*e/s.components*s.byteLength;case Sc:return i*e/s.components*s.byteLength;case ni:return i*e*2/s.components*s.byteLength;case Ec:return i*e*2/s.components*s.byteLength;case Jh:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Rr:return i*e*4/s.components*s.byteLength;case bo:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Cc:return Math.max(i,16)*Math.max(e,8)/4;case Tc:case Rc:return Math.max(i,8)*Math.max(e,8)/2;case Lc:case Pc:case Dc:case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ic:case To:case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jc:case $c:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qc:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ao:case tu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sx(i){switch(i){case _n:case _o:return{byteLength:1,components:1};case xa:case Mo:case en:return{byteLength:2,components:1};case bc:case wc:return{byteLength:2,components:4};case zi:case Mc:case ln:return{byteLength:4,components:1};case Yh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _m(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ax(i){let e=new WeakMap;function t(l,c){let u=l.array,g=l.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,g),l.onUploadCallback();let h;if(u instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=i.HALF_FLOAT;else if(u instanceof Uint16Array)h=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=i.SHORT;else if(u instanceof Uint32Array)h=i.UNSIGNED_INT;else if(u instanceof Int32Array)h=i.INT;else if(u instanceof Int8Array)h=i.BYTE;else if(u instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let g=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,g);else{f.sort(s);let p=0;for(let h=1;h<f.length;h++){let _=f[p],d=f[h];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++p,f[p]=d)}f.length=p+1;for(let h=0,_=f.length;h<_;h++){let d=f[h];i.bufferSubData(u,d.start*g.BYTES_PER_ELEMENT,g,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lx=`#ifdef USE_ALPHAHASH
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
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dx=`#ifdef USE_AOMAP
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
#endif`,px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mx=`#ifdef USE_BATCHING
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
#endif`,gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,Mx=`#ifdef USE_BUMPMAP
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Px=`vec3 transformedNormal = objectNormal;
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
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ox=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,Kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jx=`#ifdef USE_ANISOTROPY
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,s1=`uniform sampler2D dfgLUT;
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
}`,r1=`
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_1=`#if defined( USE_MORPHCOLORS )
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
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`#ifdef USE_MORPHTARGETS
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
#endif`,w1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C1=`#ifdef USE_NORMALMAP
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
#endif`,L1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q1=`float getShadowMask() {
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
}`,X1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oy=`uniform sampler2D t2D;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform float backgroundBlurriness;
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`#include <common>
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
}`,dy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`uniform float scale;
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
}`,yy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,My=`uniform vec3 diffuse;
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
}`,by=`#define LAMBERT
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
}`,wy=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,Ey=`#define MATCAP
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
}`,Ty=`#define NORMAL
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
}`,Ay=`#define NORMAL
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
}`,Ry=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,ky=`uniform vec3 color;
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
}`,Oy=`uniform float rotation;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:ox,alphahash_pars_fragment:lx,alphamap_fragment:cx,alphamap_pars_fragment:ux,alphatest_fragment:hx,alphatest_pars_fragment:fx,aomap_fragment:dx,aomap_pars_fragment:px,batching_pars_vertex:mx,batching_vertex:gx,begin_vertex:vx,beginnormal_vertex:xx,bsdfs:yx,iridescence_fragment:_x,bumpmap_pars_fragment:Mx,clipping_planes_fragment:bx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:Ex,color_fragment:Tx,color_pars_fragment:Ax,color_pars_vertex:Rx,color_vertex:Cx,common:Lx,defaultnormal_vertex:Px,displacementmap_pars_vertex:Ix,displacementmap_vertex:Dx,emissivemap_fragment:Fx,emissivemap_pars_fragment:Nx,colorspace_fragment:Ux,colorspace_pars_fragment:kx,envmap_fragment:Ox,envmap_common_pars_fragment:zx,envmap_pars_fragment:Bx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:jx,envmap_vertex:Vx,fog_vertex:Gx,fog_pars_vertex:Wx,fog_fragment:qx,fog_pars_fragment:Xx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:Kx,lights_lambert_fragment:Zx,lights_lambert_pars_fragment:Jx,lights_pars_begin:$x,lights_toon_fragment:Qx,lights_toon_pars_fragment:e1,lights_phong_fragment:t1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:a1,lights_fragment_end:o1,lightprobes_pars_fragment:l1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:f1,map_fragment:d1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:x1,morphinstance_vertex:y1,morphcolor_vertex:_1,morphnormal_vertex:M1,morphtarget_pars_vertex:b1,morphtarget_vertex:w1,normal_fragment_begin:S1,normal_fragment_maps:E1,normal_pars_fragment:T1,normal_pars_vertex:A1,normal_vertex:R1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:D1,opaque_fragment:F1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:k1,dithering_fragment:O1,dithering_pars_fragment:z1,roughnessmap_fragment:B1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:G1,shadowmap_vertex:W1,shadowmask_pars_fragment:q1,skinbase_vertex:X1,skinning_pars_vertex:Y1,skinning_vertex:K1,skinnormal_vertex:Z1,specularmap_fragment:J1,specularmap_pars_fragment:$1,tonemapping_fragment:j1,tonemapping_pars_fragment:Q1,transmission_fragment:ey,transmission_pars_fragment:ty,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:ay,background_frag:oy,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:uy,cube_frag:hy,depth_vert:fy,depth_frag:dy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:vy,linedashed_vert:xy,linedashed_frag:yy,meshbasic_vert:_y,meshbasic_frag:My,meshlambert_vert:by,meshlambert_frag:wy,meshmatcap_vert:Sy,meshmatcap_frag:Ey,meshnormal_vert:Ty,meshnormal_frag:Ay,meshphong_vert:Ry,meshphong_frag:Cy,meshphysical_vert:Ly,meshphysical_frag:Py,meshtoon_vert:Iy,meshtoon_frag:Dy,points_vert:Fy,points_frag:Ny,shadow_vert:Uy,shadow_frag:ky,sprite_vert:Oy,sprite_frag:zy},Po=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bs(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:Sr});r.uniforms.tEquirect.value=t;let a=new xt(s,r),o=t.minFilter;return t.minFilter===Fn&&(t.minFilter=It),new da(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ru=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new da(1,10,null),this._boxMesh=new xt(new bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ts||e.mapping===$s?(this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function au(i,e,t){return new Po(i,{minFilter:Fn,generateMipmaps:e,type:en,colorSpace:yr,depthBuffer:t})}function Ma(i,e,t){return new ut({name:i,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:Jn,blending:Sr,depthTest:!1,depthWrite:!1})}function Qp(i){return Ma(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function em(i){return Ma(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var By=256,tm=256,Hy=512,hf=class{constructor(e){this._cubeMapGenerator=new ru(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nu(6/r),16),By),o=Math.min(2*a,tm),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=au(a,!1,!1),n.texture.minFilter=It);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vy());let f=this._blurMaterial.uniforms;return f.envMap.value=g.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(g.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ts||e.mapping===$s?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(nu(s),tm),Hy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=au(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Vy(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ye={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},is={basic:{uniforms:Wn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Wn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Wn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Wn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Wn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Wn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Wn([Ye.points,Ye.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Wn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Wn([Ye.common,Ye.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Wn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Wn([Ye.sprite,Ye.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Wn([Ye.common,Ye.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Wn([Ye.lights,Ye.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};is.physical={uniforms:Wn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var iu={r:0,b:0,g:0},Gy=new nt,Mm=new gt;Mm.set(-1,0,0,0,1,0,0,0,1);function Wy(i,e,t,n,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,u=null,g=0,f=null,p=new WeakMap,h=null;function _(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let v=T.mapping;(v===Ts||v===$s||v===xo||v===yo)&&S.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=d(S):T=e.get(T)}return T}function d(S){let T=S.background,v=p.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(S,v));let y=S.backgroundBlurriness;if(v.texture!==T||v.version!==T.pmremVersion||v.blurriness!==y){let A=T.image;if(!(A&&(T.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;h===null&&(h=new hf(i)),v.renderTarget=h.fromTexture(T,y,v.renderTarget),v.texture!==T&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),T.addEventListener("dispose",v.onTextureDispose),v.texture=T),v.version=T.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function m(S){let T=!1,v=_(S);v===null?b(a,o):v&&v.isColor&&(b(v,1),T=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,T){let v=_(T);v&&v.isCubeTexture?(c===void 0&&(c=new xt(new bs(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Cr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mm),c.material.toneMapped=Pt.getTransfer(v.colorSpace)!==qt,(u!==v||g!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,g=v.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xt(new Ss(2,2),new ut({name:"BackgroundMaterial",uniforms:Cr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:Js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(v.colorSpace)!==qt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||g!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,g=v.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function b(S,T){S.getRGB(iu,rf(i)),t.buffers.color.setClear(iu.r,iu.g,iu.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,b(a,o)},render:m,addToRenderList:x,dispose:M}}function qy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,R,w,P,F){let B=!1,O=g(I,P,w,R);r!==O&&(r=O,c(r.object)),B=p(I,P,w,F),B&&h(I,P,w,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(I,R,w,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function g(I,R,w,P){let F=P.wireframe===!0,B=n[R.id];B===void 0&&(B={},n[R.id]=B);let O=I.isInstancedMesh===!0?I.id:0,z=B[O];z===void 0&&(z={},B[O]=z);let U=z[w.id];U===void 0&&(U={},z[w.id]=U);let J=U[F];return J===void 0&&(J=f(l()),U[F]=J),J}function f(I){let R=[],w=[],P=[];for(let F=0;F<t;F++)R[F]=0,w[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:w,attributeDivisors:P,object:I,attributes:{},index:null}}function p(I,R,w,P){let F=r.attributes,B=R.attributes,O=0,z=w.getAttributes();for(let U in z)if(z[U].location>=0){let N=F[U],ie=B[U];if(ie===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor)),N===void 0||N.attribute!==ie||ie&&N.data!==ie.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function h(I,R,w,P){let F={},B=R.attributes,O=0,z=w.getAttributes();for(let U in z)if(z[U].location>=0){let N=B[U];N===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(N=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(N=I.instanceColor));let ie={};ie.attribute=N,N&&N.data&&(ie.data=N.data),F[U]=ie,O++}r.attributes=F,r.attributesNum=O,r.index=P}function _(){let I=r.newAttributes;for(let R=0,w=I.length;R<w;R++)I[R]=0}function d(I){m(I,0)}function m(I,R){let w=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;w[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),F[I]!==R&&(i.vertexAttribDivisor(I,R),F[I]=R)}function x(){let I=r.newAttributes,R=r.enabledAttributes;for(let w=0,P=R.length;w<P;w++)R[w]!==I[w]&&(i.disableVertexAttribArray(w),R[w]=0)}function b(I,R,w,P,F,B,O){O===!0?i.vertexAttribIPointer(I,R,w,F,B):i.vertexAttribPointer(I,R,w,P,F,B)}function M(I,R,w,P){_();let F=P.attributes,B=w.getAttributes(),O=R.defaultAttributeValues;for(let z in B){let U=B[z];if(U.location>=0){let J=F[z];if(J===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let N=J.normalized,ie=J.itemSize,Z=e.get(J);if(Z===void 0)continue;let X=Z.buffer,he=Z.type,H=Z.bytesPerElement,ee=he===i.INT||he===i.UNSIGNED_INT||J.gpuType===Mc;if(J.isInterleavedBufferAttribute){let oe=J.data,ve=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Ce=J.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let we=0;we<U.locationSize;we++)m(U.location+we,oe.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let we=0;we<U.locationSize;we++)d(U.location+we);i.bindBuffer(i.ARRAY_BUFFER,X);for(let we=0;we<U.locationSize;we++)b(U.location+we,ie/U.locationSize,he,N,ve*H,(Ce+ie/U.locationSize*we)*H,ee)}else{if(J.isInstancedBufferAttribute){for(let oe=0;oe<U.locationSize;oe++)m(U.location+oe,J.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let oe=0;oe<U.locationSize;oe++)d(U.location+oe);i.bindBuffer(i.ARRAY_BUFFER,X);for(let oe=0;oe<U.locationSize;oe++)b(U.location+oe,ie/U.locationSize,he,N,ie*H,ie/U.locationSize*oe*H,ee)}}else if(O!==void 0){let N=O[z];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(U.location,N);break;case 3:i.vertexAttrib3fv(U.location,N);break;case 4:i.vertexAttrib4fv(U.location,N);break;default:i.vertexAttrib1fv(U.location,N)}}}}x()}function S(){A();for(let I in n){let R=n[I];for(let w in R){let P=R[w];for(let F in P){let B=P[F];for(let O in B)u(B[O].object),delete B[O];delete P[F]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;let R=n[I.id];for(let w in R){let P=R[w];for(let F in P){let B=P[F];for(let O in B)u(B[O].object),delete B[O];delete P[F]}}delete n[I.id]}function v(I){for(let R in n){let w=n[R];for(let P in w){let F=w[P];if(F[I.id]===void 0)continue;let B=F[I.id];for(let O in B)u(B[O].object),delete B[O];delete F[I.id]}}}function y(I){for(let R in n){let w=n[R],P=I.isInstancedMesh===!0?I.id:0,F=w[P];if(F!==void 0){for(let B in F){let O=F[B];for(let z in O)u(O[z].object),delete O[z];delete F[B]}delete w[P],Object.keys(w).length===0&&delete n[R]}}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:d,disableUnusedAttributes:x}}function Xy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Sn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let y=v===en&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==_n&&v!==ln&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ot("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:p,maxVertexTextures:h,maxTextureSize:_,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:S,samples:T}}function Ky(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ui,o=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let p=g.length!==0||f||n!==0||s;return s=f,n=g.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,f){t=u(g,f,0)},this.setState=function(g,f,p){let h=g.clippingPlanes,_=g.clipIntersection,d=g.clipShadows,m=i.get(g);if(!s||h===null||h.length===0||r&&!d)r?u(null):c();else{let x=r?0:n,b=x*4,M=m.clippingState||null;l.value=M,M=u(h,f,b,p);for(let S=0;S!==b;++S)M[S]=t[S];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(g,f,p,h){let _=g!==null?g.length:0,d=null;if(_!==0){if(d=l.value,h!==!0||d===null){let m=p+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<m)&&(d=new Float32Array(m));for(let b=0,M=p;b!==_;++b,M+=4)a.copy(g[b]).applyMatrix4(x,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}var nm=256,Zy=3,Jy=20,bm=256,wm=16,$y=3,jy=new Y,Qy=new Ft,ou=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ru(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=jy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,h=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Qy));let d=new da(n,s,u);return d.position.copy(o),d.update(l,e),l.autoClear=g,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=h,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nm,nu(e))}_fromTexture(e,t){e.mapping===Ts||e.mapping===$s?this._setSize(e.image.length===0?nm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=au(e,!1,!1),n=Math.log2(e)-Zy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=au(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e_(),this._integrationMaterial=t_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$y)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(bm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function e_(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bm}u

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
	`)}function t_(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function n_(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jy}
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
	`)}function i_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===xo||p===yo)if(e.has(f)){let h=e.get(f).texture;return o(h,f.mapping)}else{let h=f.image;if(h&&h.height>0){let _=new Po(h.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,h=p===xo||p===yo,_=p===Ts||p===$s;if(h||_){let d=t.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new ou(i)),d=h?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let x=f.image;return h&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new ou(i)),d=h?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function o(f,p){return p===xo?f.mapping=Ts:p===yo&&(f.mapping=$s),f}function l(f){let p=0,h=6;for(let _=0;_<h;_++)f[_]!==void 0&&p++;return p===h}function c(f){let p=f.target;p.removeEventListener("dispose",c);let h=e.get(p);h!==void 0&&(e.delete(p),h.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let h=t.get(p);h!==void 0&&(t.delete(p),h.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function s_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ji("WebGLRenderer: "+n+" extension not supported."),s}}}function r_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(h=>delete s[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let d in h.attributes)e.remove(h.attributes[d]);h.removeEventListener("dispose",o),delete s[h.id],a.unregister(h);let _=r.get(h);_&&(e.remove(_),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(h){let _=h.attributes;for(let d in _)e.update(_[d],i.ARRAY_BUFFER)}function g(h){let _=h.index,d=h.attributes.position,m=0;if(d===void 0)return;let x=_!==null?_.count:d.count-1,b=d.count>=65535?eo:Qa,M=new b(Math.ceil(x/3)*6,1),S=M.array;if(_!==null){let v=_.array;m=_.version;for(let y=0,A=0;y<x;y+=3){let E=v[y+0],I=v[y+1],R=v[y+2];S[A++]=E,S[A++]=I,S[A++]=I,S[A++]=R,S[A++]=R,S[A++]=E}}else{m=d.version;for(let v=0,y=0;v<x;v+=3){let A=v+0,E=v+1,I=v+2;S[y++]=A,S[y++]=E,S[y++]=E,S[y++]=I,S[y++]=I,S[y++]=A}}M.version=m;let T=r.get(h);T&&e.remove(T),r.set(h,M)}function f(h){let _=r.get(h);if(_){let d=h.index;d!==null&&_.version<d.version&&g(h)}else g(h);return r.get(h)}function p(){for(let h in s){let _=s[h].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function a_(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,f){i.drawElements(n,f,r,g*a),t.update(f,n,1)}function c(g,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,g*a,p),t.update(f,n,p))}function u(g,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,g,0,p);let _=0;for(let d=0;d<p;d++)_+=f[d];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function o_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function l_(i,e,t){let n=new WeakMap,s=new $e;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==g){let A=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;p===!0&&(b=1),h===!0&&(b=2),_===!0&&(b=3);let M=o.attributes.position.count*b,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*S*4*g),v=new _r(T,M,S,g);v.type=ln,v.needsUpdate=!0;let y=b*4;for(let E=0;E<g;E++){let I=d[E],R=m[E],w=x[E],P=M*S*4*E;for(let F=0;F<I.count;F++){let B=F*y;p===!0&&(s.fromBufferAttribute(I,F),T[P+B+0]=s.x,T[P+B+1]=s.y,T[P+B+2]=s.z,T[P+B+3]=0),h===!0&&(s.fromBufferAttribute(R,F),T[P+B+4]=s.x,T[P+B+5]=s.y,T[P+B+6]=s.z,T[P+B+7]=0),_===!0&&(s.fromBufferAttribute(w,F),T[P+B+8]=s.x,T[P+B+9]=s.y,T[P+B+10]=s.z,T[P+B+11]=w.itemSize===4?s.w:1)}}f={count:g,texture:v,size:new Ue(M,S)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let h=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",h),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function c_(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,g=c.geometry,f=e.get(c,g);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var u_={[Oh]:"LINEAR_TONE_MAPPING",[zh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[Hh]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Wh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function h_(i,e,t,n,s,r){let a=new Xt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new wt;u.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new mt([0,2,0,0,2,0],2));let g=new ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xt(u,g),p=new fa(-1,1,1,-1,0,1),h=null,_=null,d=!1,m,x=null,b=[],M=!1,S=performance.now();this.setSize=function(T,v){a.setSize(T,v),o!==null&&o.setSize(T,v),l!==null&&l.setSize(T,v);for(let y=0;y<b.length;y++){let A=b[y];A.setSize&&A.setSize(T,v)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let v=a.width,y=a.height;b.length>0&&o===null&&(o=new Xt(v,y,{type:en,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(v,y,{type:en,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&b.some(E=>E.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new ui(v,y),r===!0&&(c.format=ts,c.type=Ar)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let E=0;E<b.length;E++){let I=b[E];I.setSize&&I.setSize(v,y),A&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(T,v){if(d||T.toneMapping===Mi&&b.length===0)return!1;if(x=v,v!==null){let y=v.width,A=v.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Mi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,d=!0;let v=performance.now(),y=(v-S)/1e3;S=v;let A=a,E=o;for(let I=0;I<b.length;I++){let R=b[I];R.enabled!==!1&&(R.render(T,E,A,y),R.needsSwap!==!1&&(A=E,E=E===o?l:o))}if(h!==T.outputColorSpace||_!==T.toneMapping){h=T.outputColorSpace,_=T.toneMapping,g.defines={},Pt.getTransfer(h)===qt&&(g.defines.SRGB_TRANSFER="");let I=u_[_];I&&(g.defines[I]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=A.texture,T.setRenderTarget(x),T.render(f,p),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),g.dispose()}}var Sm=new Rn,Em=new ui(1,1),Tm=new ro(1),Am=new _r,Rm=new Xl,Cm=new io,im=[],sm=[],rm=new Float32Array(16),am=new Float32Array(9),om=new Float32Array(4);function ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=im[s];if(r===void 0&&(r=new Float32Array(s),im[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cu(i,e){let t=sm[e];t===void 0&&(t=new Int32Array(e),sm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function f_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),Ln(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),Ln(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),Ln(t,e)}}function g_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Cn(t,n))return;om.set(n),i.uniformMatrix2fv(this.addr,!1,om),Ln(t,n)}}function v_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Cn(t,n))return;am.set(n),i.uniformMatrix3fv(this.addr,!1,am),Ln(t,n)}}function x_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Cn(t,n))return;rm.set(n),i.uniformMatrix4fv(this.addr,!1,rm),Ln(t,n)}}function y_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),Ln(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),Ln(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),Ln(t,e)}}function w_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),Ln(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),Ln(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),Ln(t,e)}}function uu(i){return i.version===0&&(i.compareFunction=ef,i.needsUpdate=!0),i}function A_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uu(Em):r=Sm,t.setTexture2D(e||r,s)}function R_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rm,s)}function C_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uu(Tm):r=Cm,t.setTextureCube(e||r,s)}function L_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Am,s)}function P_(i){switch(i){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return v_;case 35676:return x_;case 5124:case 35670:return y_;case 35667:case 35671:return __;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return w_;case 36294:return S_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return L_}}function I_(i,e){i.uniform1fv(this.addr,e)}function D_(i,e){let t=ba(e,this.size,2);i.uniform2fv(this.addr,t)}function F_(i,e){let t=ba(e,this.size,3);i.uniform3fv(this.addr,t)}function N_(i,e){let t=ba(e,this.size,4);i.uniform4fv(this.addr,t)}function U_(i,e){let t=ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k_(i,e){let t=ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function O_(i,e){let t=ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function z_(i,e){i.uniform1iv(this.addr,e)}function B_(i,e){i.uniform2iv(this.addr,e)}function H_(i,e){i.uniform3iv(this.addr,e)}function V_(i,e){i.uniform4iv(this.addr,e)}function G_(i,e){i.uniform1uiv(this.addr,e)}function W_(i,e){i.uniform2uiv(this.addr,e)}function q_(i,e){i.uniform3uiv(this.addr,e)}function X_(i,e){i.uniform4uiv(this.addr,e)}function Y_(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uu(Em):a=Sm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function K_(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Rm,r[a])}function Z_(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uu(Tm):a=Cm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function J_(i,e,t){let n=this.cache,s=e.length,r=cu(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Am,r[a])}function $_(i){switch(i){case 5126:return I_;case 35664:return D_;case 35665:return F_;case 35666:return N_;case 35674:return U_;case 35675:return k_;case 35676:return O_;case 5124:case 35670:return z_;case 35667:case 35671:return B_;case 35668:case 35672:return H_;case 35669:case 35673:return V_;case 5125:return G_;case 36294:return W_;case 36295:return q_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}var ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=P_(t.type)}},df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$_(t.type)}},pf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;function lm(i,e){i.seq.push(e),i.map[e.id]=e}function j_(i,e,t){let n=i.name,s=n.length;for(cf.lastIndex=0;;){let r=cf.exec(n),a=cf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lm(t,c===void 0?new ff(o,i,e):new df(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new pf(o),lm(t,g)),t=g}}}var _a=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);j_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function cm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q_=37297,eM=0;function tM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var um=new gt;function nM(i){Pt._getMatrix(um,Pt.workingColorSpace,i);let e=`mat3( ${um.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tM(i.getShaderSource(e),o)}else return r}function iM(i,e){let t=nM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sM={[Oh]:"Linear",[zh]:"Reinhard",[Bh]:"Cineon",[Hh]:"ACESFilmic",[Gh]:"AgX",[Wh]:"Neutral",[Vh]:"Custom"};function rM(i,e){let t=sM[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var su=new Y;function aM(){Pt.getLuminanceCoefficients(su);let i=su.x.toFixed(4),e=su.y.toFixed(4),t=su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function lM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Lo(i){return i!==""}function fm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uM=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(i){return i.replace(uM,hM)}function hM(i,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mf(t)}var fM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pm(i){return i.replace(fM,dM)}function dM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var pM={[vo]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function mM(i){return pM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gM={[$s]:"ENVMAP_MODE_REFRACTION"};function vM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xM={[kh]:"ENVMAP_BLENDING_MULTIPLY",[Cp]:"ENVMAP_BLENDING_MIX",[Lp]:"ENVMAP_BLENDING_ADD"};function yM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xM[i.combine]||"ENVMAP_BLENDING_NONE"}function _M(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vM(t),g=yM(t),f=oM(t),p=lM(r),h=s.createProgram(),_,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Lo).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Lo).join(`
`),d.length>0&&(d+=`
`)):(_=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),d=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Et.tonemapping_pars_fragment:"",t.toneMapping!==Mi?rM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,iM("linearToOutputTexel",t.outputColorSpace),aM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),a=mf(a),a=fm(a,t),a=dm(a,t),o=mf(o),o=fm(o,t),o=dm(o,t),a=pm(a),o=pm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",t.glslVersion===bi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=m+_+a,b=m+d+o,M=cm(s,s.VERTEX_SHADER,x),S=cm(s,s.FRAGMENT_SHADER,b);s.attachShader(h,M),s.attachShader(h,S),t.index0AttributeName!==void 0?s.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function T(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(h)||"",R=s.getShaderInfoLog(M)||"",w=s.getShaderInfoLog(S)||"",P=I.trim(),F=R.trim(),B=w.trim(),O=!0,z=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,h,M,S);else{let U=hm(s,M,"vertex"),J=hm(s,S,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+U+`
`+J)}else P!==""?ot("WebGLProgram: Program Info Log:",P):(F===""||B==="")&&(z=!1);z&&(E.diagnostics={runnable:O,programLog:P,vertexShader:{log:F,prefix:_},fragmentShader:{log:B,prefix:d}})}s.deleteShader(M),s.deleteShader(S),v=new _a(s,h),y=cM(s,h)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(h,Q_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eM++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=M,this.fragmentShader=S,this}var MM=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vf(e),t.set(e,n)),n}},vf=class{constructor(e){this.id=MM++,this.code=e,this.usedTimes=0}};function bM(i){return i===ni||i===To||i===Ao}function wM(i,e,t,n,s,r){let a=new $a,o=new gf,l=new Set,c=[],u=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function h(v,y,A,E,I,R){let w=E.fog,P=I.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||F,B),z=f[v.type],U=n.precision;v.precision!==null&&(U=n.getMaxPrecision(v.precision),U!==v.precision&&ot("WebGLProgram.getParameters:",v.precision,"not supported, using",U,"instead."));let J=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,N=J!==void 0?J.length:0,ie=0;P.morphAttributes.position!==void 0&&(ie=1),P.morphAttributes.normal!==void 0&&(ie=2),P.morphAttributes.color!==void 0&&(ie=3);let Z,X,he,H;if(z){let Pe=is[z];Z=Pe.vertexShader,X=Pe.fragmentShader}else{Z=v.vertexShader,X=v.fragmentShader;let Pe=o.getVertexShaderStage(v),Oe=o.getFragmentShaderStage(v);o.update(v,Pe,Oe),he=Pe.id,H=Oe.id}let ee=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),ve=I.isInstancedMesh===!0,Ce=I.isBatchedMesh===!0,we=!!v.map,K=!!v.matcap,fe=!!O,q=fe&&O.isPMREMTexture===!0,G=!!v.aoMap,j=!!v.lightMap,re=!!v.bumpMap&&v.wireframe===!1,ae=!!v.normalMap,Ee=!!v.displacementMap,Fe=!!v.emissiveMap,ke=!!v.metalnessMap,Be=!!v.roughnessMap,Je=v.anisotropy>0,W=v.clearcoat>0,Qe=v.diffuseRoughness>0,De=v.dispersion>0,it=v.retroreflectivity>0,Ne=v.iridescence>0,pt=v.sheen>0,Ve=v.transmission>0,Xe=Je&&!!v.anisotropyMap,k=W&&!!v.clearcoatMap,C=W&&!!v.clearcoatNormalMap,le=W&&!!v.clearcoatRoughnessMap,V=Qe&&!!v.diffuseRoughnessMap,$=Ne&&!!v.iridescenceMap,pe=Ne&&!!v.iridescenceThicknessMap,de=pt&&!!v.sheenColorMap,ne=pt&&!!v.sheenRoughnessMap,se=!!v.specularMap,ue=!!v.specularColorMap,Re=!!v.specularIntensityMap,D=Ve&&!!v.transmissionMap,Q=Ve&&!!v.thicknessMap,ce=!!v.gradientMap,xe=!!v.alphaMap,Se=v.alphaTest>0,me=!!v.alphaHash,Te=!!v.extensions,_e=Mi;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(_e=i.toneMapping);let He=q?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ae={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:X,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:H,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:U,batching:Ce,batchingColor:Ce&&I._colorsTexture!==null,instancing:ve,instancingColor:ve&&I.instanceColor!==null,instancingMorph:ve&&I.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:we,matcap:K,envMap:fe,envMapMode:fe&&O.mapping,envMapPMREM:q,envMapMaxLod:q?He.length-1:null,envMapSize:q?He[0].width:null,aoMap:G,lightMap:j,bumpMap:re,normalMap:ae,displacementMap:Ee,emissiveMap:Fe,normalMapObjectSpace:ae&&v.normalMapType===Dp,normalMapTangentSpace:ae&&v.normalMapType===$h,packedNormalMap:ae&&v.normalMapType===$h&&bM(v.normalMap.format),metalnessMap:ke,roughnessMap:Be,anisotropy:Je,anisotropyMap:Xe,clearcoat:W,clearcoatMap:k,clearcoatNormalMap:C,clearcoatRoughnessMap:le,diffuseRoughness:Qe,diffuseRoughnessMap:V,dispersion:De,retroreflection:it,iridescence:Ne,iridescenceMap:$,iridescenceThicknessMap:pe,sheen:pt,sheenColorMap:de,sheenRoughnessMap:ne,specularMap:se,specularColorMap:ue,specularIntensityMap:Re,transmission:Ve,transmissionMap:D,thicknessMap:Q,gradientMap:ce,opaque:v.transparent===!1&&v.blending===ma&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:Se,alphaHash:me,combine:v.combine,mapUv:we&&p(v.map.channel),aoMapUv:G&&p(v.aoMap.channel),lightMapUv:j&&p(v.lightMap.channel),bumpMapUv:re&&p(v.bumpMap.channel),normalMapUv:ae&&p(v.normalMap.channel),displacementMapUv:Ee&&p(v.displacementMap.channel),emissiveMapUv:Fe&&p(v.emissiveMap.channel),metalnessMapUv:ke&&p(v.metalnessMap.channel),roughnessMapUv:Be&&p(v.roughnessMap.channel),anisotropyMapUv:Xe&&p(v.anisotropyMap.channel),clearcoatMapUv:k&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:$&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:de&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ne&&p(v.sheenRoughnessMap.channel),specularMapUv:se&&p(v.specularMap.channel),specularColorMapUv:ue&&p(v.specularColorMap.channel),specularIntensityMapUv:Re&&p(v.specularIntensityMap.channel),transmissionMapUv:D&&p(v.transmissionMap.channel),thicknessMapUv:Q&&p(v.thicknessMap.channel),alphaMapUv:xe&&p(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ae||Je),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(we||xe),fog:!!w,useFog:v.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&ae===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:oe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:ie,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:we&&v.map.isVideoTexture===!0&&Pt.getTransfer(v.map.colorSpace)===qt,decodeVideoTextureEmissive:Fe&&v.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(v.emissiveMap.colorSpace)===qt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Zt,flipSided:v.side===Jn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Te&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&v.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function _(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)y.push(A),y.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(d(y,v),m(y,v)),y.push(v.customProgramCacheKey),y.join()}function d(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let y=f[v.type],A;if(y){let E=is[y];A=Jp.clone(E.uniforms)}else A=v.uniforms;return A}function b(v,y){let A=u.get(y);return A!==void 0?++A.usedTimes:(A=new _M(i,y,v,s),c.push(A),u.set(y,A)),A}function M(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function T(){o.dispose()}return{getParameters:h,getProgramCacheKey:_,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:T}}function SM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function EM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,h,_,d,m){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:p,material:h,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:d,group:m},i[e]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=h,x.materialVariant=a(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=d,x.group=m),e++,x}function l(f,p,h,_,d,m,x){x.reversedDepth===!0&&(d=-d);let b=o(f,p,h,_,d,m);h.transmission>0?n.push(b):h.transparent===!0?s.push(b):t.push(b)}function c(f,p,h,_,d,m){let x=o(f,p,h,_,d,m);h.transmission>0?n.unshift(x):h.transparent===!0?s.unshift(x):t.unshift(x)}function u(f,p){t.length>1&&t.sort(f||EM),n.length>1&&n.sort(p||gm),s.length>1&&s.sort(p||gm)}function g(){for(let f=e,p=i.length;f<p;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:u}}function TM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new vm,i.set(n,[a])):s>=r.length?(a=new vm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function AM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Ft};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":t={color:new Ft,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function RM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var CM=0;function LM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function PM(i){let e=new AM,t=RM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new nt,a=new nt;function o(c){let u=0,g=0,f=0,p=0,h=0,_=0,d=0,m=0,x=0,b=0,M=0,S=0,T=0,v=0,y=0,A=0;c.sort(LM);for(let I=0,R=c.length;I<R;I++){let w=c[I],P=w.color,F=w.intensity,B=w.distance,O=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===ni?O=w.shadow.map.texture:O=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=P.r*F,g+=P.g*F,f+=P.b*F;else if(w.isSunLight){let z=e.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let U=w.shadow,J=t.get(w);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[h]=J,n.sunShadowMap[h]=O;let N=U.getViewportCount();for(let ie=0;ie<N;ie++)n.sunShadowMatrix[_+ie]=U.getMatrix(ie),n.sunShadowCascade[_+ie]=U._cascadeData[ie];_+=N,h++}n.sun[p]=z,p++}else if(w.isDirectionalLight){let z=e.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let U=w.shadow,J=t.get(w);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize=U.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=w.shadow.matrix,S++}n.directional[d]=z,d++}else if(w.isSpotLight){let z=e.get(w);z.position.setFromMatrixPosition(w.matrixWorld),z.color.copy(P).multiplyScalar(F),z.distance=B,z.coneCos=Math.cos(w.angle),z.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),z.decay=w.decay,n.spot[x]=z;let U=w.shadow;if(w.map&&(n.spotLightMap[y]=w.map,y++,U.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[x]=U.matrix,w.castShadow){let J=t.get(w);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize=U.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=O,v++}x++}else if(w.isRectAreaLight){let z=e.get(w);z.color.copy(P).multiplyScalar(F),z.halfWidth.set(w.width*.5,0,0),z.halfHeight.set(0,w.height*.5,0),n.rectArea[b]=z,b++}else if(w.isPointLight){let z=e.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),z.distance=w.distance,z.decay=w.decay,w.castShadow){let U=w.shadow,J=t.get(w);J.shadowIntensity=U.intensity,J.shadowBias=U.bias,J.shadowNormalBias=U.normalBias,J.shadowRadius=U.radius,J.shadowMapSize=U.mapSize,J.shadowCameraNear=U.camera.near,J.shadowCameraFar=U.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=w.shadow.matrix,T++}n.point[m]=z,m++}else if(w.isHemisphereLight){let z=e.get(w);z.skyColor.copy(w.color).multiplyScalar(F),z.groundColor.copy(w.groundColor).multiplyScalar(F),n.hemi[M]=z,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=f;let E=n.hash;(E.sunLength!==p||E.directionalLength!==d||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==b||E.hemiLength!==M||E.numSunShadows!==h||E.numDirectionalShadows!==S||E.numPointShadows!==T||E.numSpotShadows!==v||E.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=d,n.spot.length=x,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=h,n.sunShadowMap.length=h,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,E.sunLength=p,E.directionalLength=d,E.pointLength=m,E.spotLength=x,E.rectAreaLength=b,E.hemiLength=M,E.numSunShadows=h,E.numDirectionalShadows=S,E.numPointShadows=T,E.numSpotShadows=v,E.numSpotMaps=y,n.version=CM++)}function l(c,u){let g=0,f=0,p=0,h=0,_=0,d=0,m=u.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let M=c[x];if(M.isSunLight){let S=n.sun[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),g++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=n.spot[h];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(M.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let S=n.hemi[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:n}}function xm(i){let e=new PM(i),t=[],n=[],s=[];function r(g){u.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function l(){e.setup(t),s.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function c(g){e.setupView(t,g)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function IM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new xm(i),e.set(s,[o])):r>=a.length?(o=new xm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var DM=`void main() {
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
}`,NM=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],UM=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],ym=new nt,Co=new Y,uf=new Y;function kM(i,e,t){let n=new Mr,s=new Ue,r=new Ue,a=new $e,o=new oc,l=new lc,c={},u=t.maxTextureSize,g={[Js]:Jn,[Jn]:Js,[Zt]:Zt},f=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:DM,fragmentShader:FM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new wt;h.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xt(h,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo;let m=this.type;this.render=function(T,v,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===fp&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vo);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Sr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let w=m!==this.type;w&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=T.length;P<F;P++){let B=T[P],O=B.shadow;if(O===void 0){ot("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let z=O.getFrameExtents();s.multiply(z),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,O.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=U,O.map===null||w===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===pa){if(B.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Xt(s.x,s.y,{format:ni,type:en,minFilter:It,magFilter:It,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new ui(s.x,s.y,ln),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=$i,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=St,O.map.depthTexture.magFilter=St}else B.isPointLight?(O.map=new Po(s.x),O.map.depthTexture=new ro(s.x,zi)):(O.map=new Xt(s.x,s.y),O.map.depthTexture=new ui(s.x,s.y,zi)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=$i,this.type===vo?(O.map.depthTexture.compareFunction=U?Qh:jh,O.map.depthTexture.minFilter=It,O.map.depthTexture.magFilter=It):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=St,O.map.depthTexture.magFilter=St);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,y);let N=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let ie=0;ie<J;ie++){let Z=O.getCamera(ie);if(B.isPointLight){let X=O.camera,he=O.matrix,H=B.distance||X.far;H!==X.far&&(X.far=H,X.updateProjectionMatrix()),Co.setFromMatrixPosition(B.matrixWorld),X.position.copy(Co),uf.copy(X.position),uf.add(NM[ie]),X.up.copy(UM[ie]),X.lookAt(uf),X.updateMatrixWorld(),he.makeTranslation(-Co.x,-Co.y,-Co.z),ym.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(ym,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(O.map),i.clear());let X=O.getViewport(ie);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),R.viewport(a)}n=O.getFrustum(ie),M(v,y,Z,B,N,this.type)}O.isPointLightShadow!==!0&&this.type===pa&&x(O,y),O.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(A,E,I)};function x(T,v){let y=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Xt(s.x,s.y,{format:ni,type:en}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,y,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,y,p,_,null)}function b(T,v,y,A){let E=null,I=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)E=I;else if(E=y.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=E.uuid,w=v.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let F=P[w];F===void 0&&(F=E.clone(),P[w]=F,v.addEventListener("dispose",S)),E=F}if(E.visible=v.visible,E.wireframe=v.wireframe,A===pa?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:g[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=i.properties.get(E);R.light=y}return E}function M(T,v,y,A,E,I){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===pa)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let P=e.update(T),F=T.material;if(Array.isArray(F)){let B=P.groups;for(let O=0,z=B.length;O<z;O++){let U=B[O],J=F[U.materialIndex];if(J&&J.visible){let N=b(T,J,A,I);T.onBeforeShadow(i,T,v,y,P,N,U),i.renderBufferDirect(y,null,P,N,T,U),T.onAfterShadow(i,T,v,y,P,N,U)}}}else if(F.visible){let B=b(T,F,A,I);T.onBeforeShadow(i,T,v,y,P,B,null),i.renderBufferDirect(y,null,P,B,T,null),T.onAfterShadow(i,T,v,y,P,B,null)}}let w=T.children;for(let P=0,F=w.length;P<F;P++)M(w[P],v,y,A,E,I)}function S(T){T.target.removeEventListener("dispose",S);for(let y in c){let A=c[y],E=T.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function OM(i,e){function t(){let D=!1,Q=new $e,ce=null,xe=new $e(0,0,0,0);return{setMask:function(Se){ce!==Se&&!D&&(i.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){D=Se},setClear:function(Se,me,Te,_e,He){He===!0&&(Se*=_e,me*=_e,Te*=_e),Q.set(Se,me,Te,_e),xe.equals(Q)===!1&&(i.clearColor(Se,me,Te,_e),xe.copy(Q))},reset:function(){D=!1,ce=null,xe.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,ce=null,xe=null,Se=null;return{setReversed:function(me){if(Q!==me){let Te=e.get("EXT_clip_control");me?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),Q=me;let _e=Se;Se=null,this.setClear(_e)}},getReversed:function(){return Q},setTest:function(me){me?oe(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(me){ce!==me&&!D&&(i.depthMask(me),ce=me)},setFunc:function(me){if(Q&&(me=Wp[me]),xe!==me){switch(me){case Fl:i.depthFunc(i.NEVER);break;case Nl:i.depthFunc(i.ALWAYS);break;case Ul:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case Ol:i.depthFunc(i.GEQUAL);break;case zl:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=me}},setLocked:function(me){D=me},setClear:function(me){Se!==me&&(Se=me,Q&&(me=1-me),i.clearDepth(me))},reset:function(){D=!1,ce=null,xe=null,Se=null,Q=!1}}}function s(){let D=!1,Q=null,ce=null,xe=null,Se=null,me=null,Te=null,_e=null,He=null;return{setTest:function(Ae){D||(Ae?oe(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Ae){Q!==Ae&&!D&&(i.stencilMask(Ae),Q=Ae)},setFunc:function(Ae,Pe,Oe){(ce!==Ae||xe!==Pe||Se!==Oe)&&(i.stencilFunc(Ae,Pe,Oe),ce=Ae,xe=Pe,Se=Oe)},setOp:function(Ae,Pe,Oe){(me!==Ae||Te!==Pe||_e!==Oe)&&(i.stencilOp(Ae,Pe,Oe),me=Ae,Te=Pe,_e=Oe)},setLocked:function(Ae){D=Ae},setClear:function(Ae){He!==Ae&&(i.clearStencil(Ae),He=Ae)},reset:function(){D=!1,Q=null,ce=null,xe=null,Se=null,me=null,Te=null,_e=null,He=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},g={},f={},p=new WeakMap,h=[],_=null,d=!1,m=null,x=null,b=null,M=null,S=null,T=null,v=null,y=new Ft(0,0,0),A=0,E=!1,I=null,R=null,w=null,P=null,F=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=z>=2);let J=null,N={},ie=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),X=new $e().fromArray(ie),he=new $e().fromArray(Z);function H(D,Q,ce,xe){let Se=new Uint8Array(4),me=i.createTexture();i.bindTexture(D,me),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<ce;Te++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(Q+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return me}let ee={};ee[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(Gs),ae(!1),Ee(Ih),oe(i.CULL_FACE),j(Sr);function oe(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ve(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ce(D,Q){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Q&&f[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),f[i.DRAW_FRAMEBUFFER]=Q,f[i.READ_FRAMEBUFFER]=Q,!0):f[D]===Q?!1:(i.bindFramebuffer(D,Q),f[D]=Q,!0)}function we(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function K(D,Q){let ce=h,xe=!1;if(D){ce=p.get(Q),ce===void 0&&(ce=[],p.set(Q,ce));let Se=D.textures;if(ce.length!==Se.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Te=Se.length;me<Te;me++)ce[me]=i.COLOR_ATTACHMENT0+me;ce.length=Se.length,xe=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ce)}function fe(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let q={[Er]:i.FUNC_ADD,[dp]:i.FUNC_SUBTRACT,[pp]:i.FUNC_REVERSE_SUBTRACT};q[mp]=i.MIN,q[gp]=i.MAX;let G={[vp]:i.ZERO,[va]:i.ONE,[xp]:i.SRC_COLOR,[Uh]:i.SRC_ALPHA,[Sp]:i.SRC_ALPHA_SATURATE,[bp]:i.DST_COLOR,[_p]:i.DST_ALPHA,[yp]:i.ONE_MINUS_SRC_COLOR,[Tr]:i.ONE_MINUS_SRC_ALPHA,[wp]:i.ONE_MINUS_DST_COLOR,[Mp]:i.ONE_MINUS_DST_ALPHA,[Ep]:i.CONSTANT_COLOR,[Tp]:i.ONE_MINUS_CONSTANT_COLOR,[Ap]:i.CONSTANT_ALPHA,[Rp]:i.ONE_MINUS_CONSTANT_ALPHA};function j(D,Q,ce,xe,Se,me,Te,_e,He,Ae){if(D===Sr){d===!0&&(ve(i.BLEND),d=!1);return}if(d===!1&&(oe(i.BLEND),d=!0),D!==ga){if(D!==m||Ae!==E){if((x!==Er||S!==Er)&&(i.blendEquation(i.FUNC_ADD),x=Er,S=Er),Ae)switch(D){case ma:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",D);break}else switch(D){case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fh:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",D);break}b=null,M=null,T=null,v=null,y.set(0,0,0),A=0,m=D,E=Ae}return}Se=Se||Q,me=me||ce,Te=Te||xe,(Q!==x||Se!==S)&&(i.blendEquationSeparate(q[Q],q[Se]),x=Q,S=Se),(ce!==b||xe!==M||me!==T||Te!==v)&&(i.blendFuncSeparate(G[ce],G[xe],G[me],G[Te]),b=ce,M=xe,T=me,v=Te),(_e.equals(y)===!1||He!==A)&&(i.blendColor(_e.r,_e.g,_e.b,He),y.copy(_e),A=He),m=D,E=!1}function re(D,Q){D.side===Zt?ve(i.CULL_FACE):oe(i.CULL_FACE);let ce=D.side===Jn;Q&&(ce=!ce),ae(ce),D.blending===ma&&D.transparent===!1?j(Sr):j(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let xe=D.stencilWrite;o.setTest(xe),xe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ke(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function Ee(D){D!==up?(oe(i.CULL_FACE),D!==R&&(D===Ih?i.cullFace(i.BACK):D===hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),R=D}function Fe(D){D!==w&&(O&&i.lineWidth(D),w=D)}function ke(D,Q,ce){D?(oe(i.POLYGON_OFFSET_FILL),(P!==Q||F!==ce)&&(P=Q,F=ce,a.getReversed()&&(Q=-Q,ce=-ce),i.polygonOffset(Q,ce))):ve(i.POLYGON_OFFSET_FILL)}function Be(D){D?oe(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Je(D){D===void 0&&(D=i.TEXTURE0+B-1),J!==D&&(i.activeTexture(D),J=D)}function W(D,Q,ce){ce===void 0&&(J===null?ce=i.TEXTURE0+B-1:ce=J);let xe=N[ce];xe===void 0&&(xe={type:void 0,texture:void 0},N[ce]=xe),(xe.type!==D||xe.texture!==Q)&&(J!==ce&&(i.activeTexture(ce),J=ce),i.bindTexture(D,Q||ee[D]),xe.type=D,xe.texture=Q)}function Qe(){let D=N[J];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function De(){try{i.compressedTexImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function Ne(){try{i.texSubImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function pt(){try{i.texSubImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function k(){try{i.texStorage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function C(){try{i.texStorage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function le(){try{i.texImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function V(){try{i.texImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function $(D){return g[D]!==void 0?g[D]:i.getParameter(D)}function pe(D,Q){g[D]!==Q&&(i.pixelStorei(D,Q),g[D]=Q)}function de(D){X.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),X.copy(D))}function ne(D){he.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),he.copy(D))}function se(D,Q){let ce=c.get(Q);ce===void 0&&(ce=new WeakMap,c.set(Q,ce));let xe=ce.get(D);xe===void 0&&(xe=i.getUniformBlockIndex(Q,D.name),i.uniformBlockBinding(Q,xe,xe),ce.set(D,xe))}function ue(D,Q,ce){let Se=c.get(Q).get(D);l[Se]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,ce),l[Se]=ce)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},g={},J=null,N={},f={},l={},p=new WeakMap,h=[],_=null,d=!1,m=null,x=null,b=null,M=null,S=null,T=null,v=null,y=new Ft(0,0,0),A=0,E=!1,I=null,R=null,w=null,P=null,F=null,X.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:ve,bindFramebuffer:Ce,getBoundFramebuffer:we,drawBuffers:K,useProgram:fe,setBlending:j,setMaterial:re,setFlipSided:ae,setCullFace:Ee,setLineWidth:Fe,setPolygonOffset:ke,setScissorTest:Be,activeTexture:Je,bindTexture:W,unbindTexture:Qe,compressedTexImage2D:De,compressedTexImage3D:it,texImage2D:le,texImage3D:V,pixelStorei:pe,getParameter:$,updateUBOMapping:se,uniformBlockBinding:ue,texStorage2D:k,texStorage3D:C,texSubImage2D:Ne,texSubImage3D:pt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Xe,scissor:de,viewport:ne,reset:Re}}function zM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,g=new Set,f,p=new WeakMap,h=new Set,_=new FinalizationRegistry(k=>h.delete(k)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,C){return d?new OffscreenCanvas(k,C):Ja("canvas")}function x(k,C,le){let V=1,$=Xe(k);if(($.width>le||$.height>le)&&(V=le/Math.max($.width,$.height)),V<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let pe=Math.floor(V*$.width),de=Math.floor(V*$.height);f===void 0&&(f=m(pe,de));let ne=C?m(pe,de):f;return ne.width=pe,ne.height=de,ne.getContext("2d").drawImage(k,0,0,pe,de),ot("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+pe+"x"+de+")."),ne}else return"data"in k&&ot("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),k;return k}function b(k){return k.type===ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function M(k){i.generateMipmap(k)}function S(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(k,C,le,V,$,pe=!1){if(k!==null){if(i[k]!==void 0)return i[k];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let de;V&&(de=e.get("EXT_texture_norm16"),de||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=C;if(C===i.RED&&(le===i.FLOAT&&(ne=i.R32F),le===i.HALF_FLOAT&&(ne=i.R16F),le===i.UNSIGNED_BYTE&&(ne=i.R8),le===i.UNSIGNED_SHORT&&de&&(ne=de.R16_EXT),le===i.SHORT&&de&&(ne=de.R16_SNORM_EXT)),C===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(ne=i.R8UI),le===i.UNSIGNED_SHORT&&(ne=i.R16UI),le===i.UNSIGNED_INT&&(ne=i.R32UI),le===i.BYTE&&(ne=i.R8I),le===i.SHORT&&(ne=i.R16I),le===i.INT&&(ne=i.R32I)),C===i.RG&&(le===i.FLOAT&&(ne=i.RG32F),le===i.HALF_FLOAT&&(ne=i.RG16F),le===i.UNSIGNED_BYTE&&(ne=i.RG8),le===i.UNSIGNED_SHORT&&de&&(ne=de.RG16_EXT),le===i.SHORT&&de&&(ne=de.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(ne=i.RG8UI),le===i.UNSIGNED_SHORT&&(ne=i.RG16UI),le===i.UNSIGNED_INT&&(ne=i.RG32UI),le===i.BYTE&&(ne=i.RG8I),le===i.SHORT&&(ne=i.RG16I),le===i.INT&&(ne=i.RG32I)),C===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),le===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),le===i.UNSIGNED_INT&&(ne=i.RGB32UI),le===i.BYTE&&(ne=i.RGB8I),le===i.SHORT&&(ne=i.RGB16I),le===i.INT&&(ne=i.RGB32I)),C===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),le===i.UNSIGNED_INT&&(ne=i.RGBA32UI),le===i.BYTE&&(ne=i.RGBA8I),le===i.SHORT&&(ne=i.RGBA16I),le===i.INT&&(ne=i.RGBA32I)),C===i.RGB&&(le===i.UNSIGNED_SHORT&&de&&(ne=de.RGB16_EXT),le===i.SHORT&&de&&(ne=de.RGB16_SNORM_EXT),le===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),le===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),C===i.RGBA){let se=pe?Ka:Pt.getTransfer($);le===i.FLOAT&&(ne=i.RGBA32F),le===i.HALF_FLOAT&&(ne=i.RGBA16F),le===i.UNSIGNED_BYTE&&(ne=se===qt?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT&&de&&(ne=de.RGBA16_EXT),le===i.SHORT&&de&&(ne=de.RGBA16_SNORM_EXT),le===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(k,C){let le;return k?C===null||C===zi||C===Ar?le=i.DEPTH24_STENCIL8:C===ln?le=i.DEPTH32F_STENCIL8:C===xa&&(le=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===zi||C===Ar?le=i.DEPTH_COMPONENT24:C===ln?le=i.DEPTH_COMPONENT32F:C===xa&&(le=i.DEPTH_COMPONENT16),le}function y(k,C){return b(k)===!0||k.isFramebufferTexture&&k.minFilter!==St&&k.minFilter!==It?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function A(k){let C=new WeakRef(k);n.get(k).__ref=C,h.add(C),_.register(k,C,C)}function E(k){let C=n.get(k).__ref;C!==void 0&&(h.delete(C),_.unregister(C))}function I(k){w(k.target)}function R(k){P(k.target)}function w(k){k.removeEventListener("dispose",I),E(k),B(k),k.isVideoTexture&&u.delete(k),k.isHTMLTexture&&g.delete(k)}function P(k){k.removeEventListener("dispose",R),E(k),z(k)}function F(){for(let k of h){let C=k.deref();C!==void 0&&(C.isRenderTarget===!0?P(C):w(C))}h.clear(),g.clear()}function B(k){let C=n.get(k);if(C.__webglInit===void 0)return;let le=k.source,V=p.get(le);if(V){let $=V[C.__cacheKey];$.usedTimes--,$.usedTimes===0&&O(k),Object.keys(V).length===0&&p.delete(le)}n.remove(k)}function O(k){let C=n.get(k);i.deleteTexture(C.__webglTexture);let le=k.source,V=p.get(le);delete V[C.__cacheKey],a.memory.textures--}function z(k){let C=n.get(k);C.__depthDisposeCallback&&C.__depthDisposeCallback();let le=k.depthTexture;if(le&&le.renderTarget===k&&w(le),k.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(C.__webglFramebuffer[$]))for(let pe=0;pe<C.__webglFramebuffer[$].length;pe++)i.deleteFramebuffer(C.__webglFramebuffer[$][pe]);else i.deleteFramebuffer(C.__webglFramebuffer[$]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[$])}else{if(Array.isArray(C.__webglFramebuffer))for(let $=0;$<C.__webglFramebuffer.length;$++)i.deleteFramebuffer(C.__webglFramebuffer[$]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let $=0;$<C.__webglColorRenderbuffer.length;$++)C.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[$]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let V=k.textures;for(let $=0,pe=V.length;$<pe;$++){let de=n.get(V[$]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(V[$])}n.remove(k)}let U=0;function J(){U=0}function N(){return U}function ie(k){U=k}function Z(){let k=U;return k>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,k}function X(k){let C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.mipmapsAutoUpdate),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function he(k,C){let le=n.get(k);if(k.isVideoTexture&&pt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&le.__version!==k.version){let V=k.image;if(V===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{j(le,k,C);return}}else k.isExternalTexture&&(le.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+C)}function H(k,C){let le=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&le.__version!==k.version){j(le,k,C);return}else k.isExternalTexture&&(le.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+C)}function ee(k,C){let le=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&le.__version!==k.version){j(le,k,C);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+C)}function oe(k,C){let le=n.get(k);if(k.version>0&&le.__version!==k.version){re(le,k,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+C)}let ve={[Zn]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[Hl]:i.MIRRORED_REPEAT},Ce={[St]:i.NEAREST,[_c]:i.NEAREST_MIPMAP_NEAREST,[Xh]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[Pp]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},we={[Np]:i.NEVER,[ef]:i.ALWAYS,[Up]:i.LESS,[jh]:i.LEQUAL,[kp]:i.EQUAL,[Qh]:i.GEQUAL,[Op]:i.GREATER,[zp]:i.NOTEQUAL};function K(k,C){let le=C.magFilter,V=C.minFilter;if(C.type===ln&&C.format!==$i&&C.format!==ts&&e.has("OES_texture_float_linear")===!1&&((le!==St||V!==St&&V!==_c)&&Ji("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),le=St,V=V!==St&&V!==It&&C.mipmaps.length>0?_c:St),i.texParameteri(k,i.TEXTURE_WRAP_S,ve[C.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ve[C.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ve[C.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Ce[le]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Ce[V]),C.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,we[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===St||C.minFilter!==Xh&&C.minFilter!==Fn||C.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function fe(k,C){let le=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",I),A(C));let V=C.source,$=p.get(V);$===void 0&&($={},p.set(V,$));let pe=X(C);if(pe!==k.__cacheKey){$[pe]===void 0&&($[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,le=!0),$[pe].usedTimes++;let de=$[k.__cacheKey];de!==void 0&&($[k.__cacheKey].usedTimes--,de.usedTimes===0&&O(C)),k.__cacheKey=pe,k.__webglTexture=$[pe].texture}return le}function q(k,C,le){return Math.floor(Math.floor(k/le)/C)}function G(k,C,le,V){let pe=k.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,le,V,C.data);else{pe.sort((Re,D)=>Re.start-D.start);let de=0;for(let Re=1;Re<pe.length;Re++){let D=pe[de],Q=pe[Re],ce=D.start+D.count,xe=q(Q.start,C.width,4),Se=q(D.start,C.width,4);Q.start<=ce+1&&xe===Se&&q(Q.start+Q.count-1,C.width,4)===xe?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++de,pe[de]=Q)}pe.length=de+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Re=0,D=pe.length;Re<D;Re++){let Q=pe[Re],ce=Math.floor(Q.start/4),xe=Math.ceil(Q.count/4),Se=ce%C.width,me=Math.floor(ce/C.width),Te=xe,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,Se,me,Te,_e,le,V,C.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function j(k,C,le){let V=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(V=i.TEXTURE_3D);let $=fe(k,C),pe=C.source;t.bindTexture(V,k.__webglTexture,i.TEXTURE0+le);let de=n.get(pe);if(pe.version!==de.__version||$===!0){if(t.activeTexture(i.TEXTURE0+le),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let _e=Pt.getPrimaries(Pt.workingColorSpace),He=C.colorSpace===As?null:Pt.getPrimaries(C.colorSpace),Ae=C.colorSpace===As||_e===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let se=x(C.image,!1,s.maxTextureSize);se=Ve(C,se);let ue=r.convert(C.format,C.colorSpace),Re=r.convert(C.type),D=T(C.internalFormat,ue,Re,C.normalized,C.colorSpace,C.isVideoTexture);K(V,C);let Q,ce=C.mipmaps,xe=C.isVideoTexture!==!0,Se=de.__version===void 0||$===!0,me=pe.dataReady,Te=y(C,se);if(C.isDepthTexture)D=v(C.format===ts,C.type),Se&&(xe?t.texStorage2D(i.TEXTURE_2D,1,D,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,D,se.width,se.height,0,ue,Re,null));else if(C.isDataTexture)if(ce.length>0){xe&&Se&&t.texStorage2D(i.TEXTURE_2D,Te,D,ce[0].width,ce[0].height);for(let _e=0,He=ce.length;_e<He;_e++)Q=ce[_e],xe?me&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Q.width,Q.height,ue,Re,Q.data):t.texImage2D(i.TEXTURE_2D,_e,D,Q.width,Q.height,0,ue,Re,Q.data);C.generateMipmaps=!1}else xe?(Se&&t.texStorage2D(i.TEXTURE_2D,Te,D,se.width,se.height),me&&G(C,se,ue,Re)):t.texImage2D(i.TEXTURE_2D,0,D,se.width,se.height,0,ue,Re,se.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){xe&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,D,ce[0].width,ce[0].height,se.depth);for(let _e=0,He=ce.length;_e<He;_e++)if(Q=ce[_e],C.format!==Sn)if(ue!==null)if(xe){if(me)if(C.layerUpdates.size>0){let Ae=lf(Q.width,Q.height,C.format,C.type);for(let Pe of C.layerUpdates){let Oe=Q.data.subarray(Pe*Ae/Q.data.BYTES_PER_ELEMENT,(Pe+1)*Ae/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Pe,Q.width,Q.height,1,ue,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Q.width,Q.height,se.depth,ue,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,D,Q.width,Q.height,se.depth,0,Q.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Q.width,Q.height,se.depth,ue,Re,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,D,Q.width,Q.height,se.depth,0,ue,Re,Q.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{xe&&Se&&t.texStorage2D(i.TEXTURE_2D,Te,D,ce[0].width,ce[0].height);for(let _e=0,He=ce.length;_e<He;_e++)Q=ce[_e],C.format!==Sn?ue!==null?xe?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Q.width,Q.height,ue,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,D,Q.width,Q.height,0,Q.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?me&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Q.width,Q.height,ue,Re,Q.data):t.texImage2D(i.TEXTURE_2D,_e,D,Q.width,Q.height,0,ue,Re,Q.data)}else if(C.isDataArrayTexture)if(xe){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,D,se.width,se.height,se.depth),me)if(C.layerUpdates.size>0){let _e=lf(se.width,se.height,C.format,C.type);for(let He of C.layerUpdates){let Ae=se.data.subarray(He*_e/se.data.BYTES_PER_ELEMENT,(He+1)*_e/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,se.width,se.height,1,ue,Re,Ae)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ue,Re,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,se.width,se.height,se.depth,0,ue,Re,se.data);else if(C.isData3DTexture)xe?(Se&&t.texStorage3D(i.TEXTURE_3D,Te,D,se.width,se.height,se.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ue,Re,se.data)):t.texImage3D(i.TEXTURE_3D,0,D,se.width,se.height,se.depth,0,ue,Re,se.data);else if(C.isFramebufferTexture){if(Se)if(xe)t.texStorage2D(i.TEXTURE_2D,Te,D,se.width,se.height);else{let _e=se.width,He=se.height;for(let Ae=0;Ae<Te;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,D,_e,He,0,ue,Re,null),_e>>=1,He>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==_e){_e.appendChild(se),g.add(C),_e.onpaint=Oe=>{let je=Oe.changedElements;for(let At of g)je.includes(At.image)&&(At.needsUpdate=!0)},_e.requestPaint();return}let He;try{He=_e.getElementImageDefaultSize(se)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;_e.requestPaint();return}let Ae=Math.ceil(He.width),Pe=Math.ceil(He.height);if(Ae===0||Pe===0)return;(Se||k.__width!==Ae||k.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ae,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),k.__width=Ae,k.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:Ae,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(xe&&Se){let _e=Xe(ce[0]);t.texStorage2D(i.TEXTURE_2D,Te,D,_e.width,_e.height)}for(let _e=0,He=ce.length;_e<He;_e++)Q=ce[_e],xe?me&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ue,Re,Q):t.texImage2D(i.TEXTURE_2D,_e,D,ue,Re,Q);C.generateMipmaps=!1}else if(xe){if(Se){let _e=Xe(se);t.texStorage2D(i.TEXTURE_2D,Te,D,_e.width,_e.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Re,se)}else t.texImage2D(i.TEXTURE_2D,0,D,ue,Re,se);b(C)&&C.mipmapsAutoUpdate===!0&&M(V),de.__version=pe.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function re(k,C,le){if(C.image.length!==6)return;let V=fe(k,C),$=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+le);let pe=n.get($);if($.version!==pe.__version||V===!0){t.activeTexture(i.TEXTURE0+le);let de=Pt.getPrimaries(Pt.workingColorSpace),ne=C.colorSpace===As?null:Pt.getPrimaries(C.colorSpace),se=C.colorSpace===As||de===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ue=C.isCompressedTexture||C.image[0].isCompressedTexture,Re=C.image[0]&&C.image[0].isDataTexture,D=[];for(let Pe=0;Pe<6;Pe++)!ue&&!Re?D[Pe]=x(C.image[Pe],!0,s.maxCubemapSize):D[Pe]=Re?C.image[Pe].image:C.image[Pe],D[Pe]=Ve(C,D[Pe]);let Q=D[0],ce=r.convert(C.format,C.colorSpace),xe=r.convert(C.type),Se=T(C.internalFormat,ce,xe,C.normalized,C.colorSpace),me=C.isVideoTexture!==!0,Te=pe.__version===void 0||V===!0,_e=$.dataReady,He=y(C,Q);K(i.TEXTURE_CUBE_MAP,C);let Ae;if(C.isDepthTexture){if(Se=v(C.format===ts,C.type),Te)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,Q.width,Q.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,Q.width,Q.height,0,ce,xe,null)}else if(ue){me&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,Se,Q.width,Q.height);for(let Pe=0;Pe<6;Pe++){Ae=D[Pe].mipmaps;for(let Oe=0;Oe<Ae.length;Oe++){let je=Ae[Oe];C.format!==Sn?ce!==null?me?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Oe,0,0,je.width,je.height,ce,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Oe,Se,je.width,je.height,0,je.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Oe,0,0,je.width,je.height,ce,xe,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Oe,Se,je.width,je.height,0,ce,xe,je.data)}}}else{if(Ae=C.mipmaps,me&&Te){Ae.length>0&&He++;let Pe=Xe(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,Se,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Re){me?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,D[Pe].width,D[Pe].height,ce,xe,D[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,D[Pe].width,D[Pe].height,0,ce,xe,D[Pe].data);for(let Oe=0;Oe<Ae.length;Oe++){let At=Ae[Oe].image[Pe].image;me?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Oe+1,0,0,At.width,At.height,ce,xe,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Oe+1,Se,At.width,At.height,0,ce,xe,At.data)}}else{me?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ce,xe,D[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Se,ce,xe,D[Pe]);for(let Oe=0;Oe<Ae.length;Oe++){let je=Ae[Oe];me?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Oe+1,0,0,ce,xe,je.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Oe+1,Se,ce,xe,je.image[Pe])}}}b(C)&&C.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pe.__version=$.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function ae(k,C,le,V,$,pe){let de=r.convert(le.format,le.colorSpace),ne=r.convert(le.type),se=T(le.internalFormat,de,ne,le.normalized,le.colorSpace),ue=n.get(C),Re=n.get(le);if(Re.__renderTarget=C,!ue.__hasExternalTextures){let D=Math.max(1,C.width>>pe),Q=Math.max(1,C.height>>pe);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,pe,se,D,Q,C.depth,0,de,ne,null):t.texImage2D($,pe,se,D,Q,0,de,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Ne(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,$,Re.__webglTexture,0,it(C)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,$,Re.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(k,C,le){if(i.bindRenderbuffer(i.RENDERBUFFER,k),C.depthBuffer){let V=C.depthTexture,$=V&&V.isDepthTexture?V.type:null,pe=v(C.stencilBuffer,$),de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ne(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(C),pe,C.width,C.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(C),pe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,pe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,k)}else{let V=C.textures;for(let $=0;$<V.length;$++){let pe=V[$],de=r.convert(pe.format,pe.colorSpace),ne=r.convert(pe.type),se=T(pe.internalFormat,de,ne,pe.normalized,pe.colorSpace);Ne(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(C),se,C.width,C.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(C),se,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,se,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(k,C,le){let V=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(C.depthTexture);$.__renderTarget=C;let pe=V?C.depthTexture.image[0]:C.depthTexture.image;(!$.__webglTexture||pe.width!==C.width||pe.height!==C.height)&&(pe.width=C.width,pe.height=C.height,C.depthTexture.needsUpdate=!0),V?oe(C.depthTexture,0):he(C.depthTexture,0);let de=$.__webglTexture,ne=it(C),se=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+le:i.TEXTURE_2D,ue=C.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===$i)Ne(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,se,de,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ue,se,de,0);else if(C.depthTexture.format===ts)Ne(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,se,de,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ue,se,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(k){let C=n.get(k),le=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){let V=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),V){let $=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,V.removeEventListener("dispose",$)};V.addEventListener("dispose",$),C.__depthDisposeCallback=$}C.__boundDepthTexture=V}if(k.depthTexture&&!C.__autoAllocateDepthBuffer)if(le)for(let V=0;V<6;V++)Fe(C.__webglFramebuffer[V],k,V);else k.texture.mipmaps.length>0?Fe(C.__webglFramebuffer[0],k,0):Fe(C.__webglFramebuffer,k,0);else if(le){C.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[V]),C.__webglDepthbuffer[V]===void 0)C.__webglDepthbuffer[V]=i.createRenderbuffer(),Ee(C.__webglDepthbuffer[V],k,!1);else{let $=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=C.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,pe)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ee(C.__webglDepthbuffer,k,!1);else{let $=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(k,C,le){let V=n.get(k);C!==void 0&&ae(V.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&ke(k)}function Je(k){let C=k.texture,le=n.get(k),V=n.get(C);k.addEventListener("dispose",R),A(k);let $=k.textures,pe=k.isWebGLCubeRenderTarget===!0,de=$.length>1;if(de||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=C.version,a.memory.textures++),pe){le.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0){le.__webglFramebuffer[ne]=[];for(let se=0;se<C.mipmaps.length;se++)le.__webglFramebuffer[ne][se]=i.createFramebuffer()}else le.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(C.mipmaps.length>0){le.__webglFramebuffer=[];for(let ne=0;ne<C.mipmaps.length;ne++)le.__webglFramebuffer[ne]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(de)for(let ne=0,se=$.length;ne<se;ne++){let ue=n.get($[ne]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&Ne(k)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let ne=0;ne<$.length;ne++){let se=$[ne];le.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[ne]);let ue=r.convert(se.format,se.colorSpace),Re=r.convert(se.type),D=T(se.internalFormat,ue,Re,se.normalized,se.colorSpace,k.isXRRenderTarget===!0),Q=it(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,D,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,le.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(le.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),K(i.TEXTURE_CUBE_MAP,C);for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)ae(le.__webglFramebuffer[ne][se],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else ae(le.__webglFramebuffer[ne],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);b(C)?M(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(de){for(let ne=0,se=$.length;ne<se;ne++){let ue=$[ne],Re=n.get(ue),D=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(D=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Re.__webglTexture),K(D,ue),ae(le.__webglFramebuffer,k,ue,i.COLOR_ATTACHMENT0+ne,D,0),b(ue)&&M(D)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ne=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,V.__webglTexture),K(ne,C),C.mipmaps.length>0)for(let se=0;se<C.mipmaps.length;se++)ae(le.__webglFramebuffer[se],k,C,i.COLOR_ATTACHMENT0,ne,se);else ae(le.__webglFramebuffer,k,C,i.COLOR_ATTACHMENT0,ne,0);b(C)?M(ne):C.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&ke(k)}function W(k){let C=k.textures;for(let le=0,V=C.length;le<V;le++){let $=C[le];if(b($)&&$.mipmapsAutoUpdate===!0){let pe=S(k),de=n.get($).__webglTexture;t.bindTexture(pe,de),M(pe),t.unbindTexture()}}}let Qe=[];function De(k){if(k.samples>0){if(Ne(k)===!1){let C=k.textures,le=k.width,V=k.height,$=i.COLOR_BUFFER_BIT,pe=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(k),ne=C.length>1;if(ne)for(let ue=0;ue<C.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ue=0;ue<C.length;ue++){if(k.resolveDepthBuffer&&(k.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let Re=n.get(C[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,le,V,0,0,le,V,$,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+ue),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Qe.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ue=0;ue<C.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,de.__webglColorRenderbuffer[ue]);let Re=n.get(C[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let C=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function it(k){return Math.min(s.maxSamples,k.samples)}function Ne(k){let C=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function pt(k){let C=a.render.frame;u.get(k)!==C&&(u.set(k,C),k.update())}function Ve(k,C){let le=k.colorSpace,V=k.format,$=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||le!==yr&&le!==As&&(Pt.getTransfer(le)===qt?(V!==Sn||$!==_n)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",le)),C}function Xe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=J,this.getTextureUnits=N,this.setTextureUnits=ie,this.setTexture2D=he,this.setTexture2DArray=H,this.setTexture3D=ee,this.setTextureCube=oe,this.rebindTextures=Be,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Ne,this.dispose=F}function BM(i,e){function t(n,s=As){let r,a=Pt.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_o)return i.BYTE;if(n===Mo)return i.SHORT;if(n===xa)return i.UNSIGNED_SHORT;if(n===Mc)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===en)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Sn)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===$n)return i.RED;if(n===Sc)return i.RED_INTEGER;if(n===ni)return i.RG;if(n===Ec)return i.RG_INTEGER;if(n===Rr)return i.RGBA_INTEGER;if(n===bo||n===wo||n===So||n===Eo)if(a===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Pc||n===Ic||n===Dc||n===Fc||n===To||n===Nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Pc)return a===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dc)return r.COMPRESSED_R11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===To)return r.COMPRESSED_RG11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uc||n===kc||n===Oc||n===zc||n===Bc||n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===Kc||n===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return a===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===$c||n===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return a===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===eu||n===Ao||n===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var HM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VM=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:HM,fragmentShader:VM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends ji{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,g=null,f=null,p=null,h=null,_=typeof XRWebGLBinding<"u",d=new xf,m={},x=t.getContextAttributes(),b=null,M=null,S=[],T=[],v=new Ue,y=null,A=null,E=new Kn;E.viewport=new $e;let I=new Kn;I.viewport=new $e;let R=[E,I],w=new yc,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let he=S[X];return he===void 0&&(he=new la,S[X]=he),he.getTargetRaySpace()},this.getControllerGrip=function(X){let he=S[X];return he===void 0&&(he=new la,S[X]=he),he.getGripSpace()},this.getHand=function(X){let he=S[X];return he===void 0&&(he=new la,S[X]=he),he.getHandSpace()};function B(X){let he=T.indexOf(X.inputSource);if(he===-1)return;let H=S[he];H!==void 0&&(H.update(X.inputSource,X.frame,c||a),H.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let X=0;X<S.length;X++){let he=T[X];he!==null&&(T[X]=null,S[X].disconnect(he))}P=null,F=null,d.reset();for(let X in m)delete m[X];if(e.setRenderTarget(b),p=null,f=null,g=null,s=null,M=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),A!==null){let X=A.camera;X.fov=A.fov,X.zoom=A.zoom,X.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,ee=null,oe=null;x.depth&&(oe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=x.stencil?ts:$i,ee=x.stencil?Ar:zi);let ve={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};g=this.getBinding(),f=g.createProjectionLayer(ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Xt(f.textureWidth,f.textureHeight,{format:Sn,type:_n,depthTexture:new ui(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let H={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Xt(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function z(X){for(let he=0;he<X.removed.length;he++){let H=X.removed[he],ee=T.indexOf(H);ee>=0&&(T[ee]=null,S[ee].disconnect(H))}for(let he=0;he<X.added.length;he++){let H=X.added[he],ee=T.indexOf(H);if(ee===-1){for(let ve=0;ve<S.length;ve++)if(ve>=T.length){T.push(H),ee=ve;break}else if(T[ve]===null){T[ve]=H,ee=ve;break}if(ee===-1)break}let oe=S[ee];oe&&oe.connect(H)}}function U(X,he){he===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(he.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let he=X.near,H=X.far;d.texture!==null&&(d.depthNear>0&&(he=d.depthNear),d.depthFar>0&&(H=d.depthFar)),w.near=I.near=E.near=he,w.far=I.far=E.far=H,(P!==w.near||F!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),P=w.near,F=w.far),w.layers.mask=X.layers.mask|6,E.layers.mask=w.layers.mask&-5,I.layers.mask=w.layers.mask&-3;let ee=X.parent,oe=w.cameras;U(w,ee);for(let ve=0;ve<oe.length;ve++)U(oe[ve],ee);w.projectionMatrix.copy(E.projectionMatrix),w.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&X.isPerspectiveCamera&&(A={camera:X,fov:X.fov,zoom:X.zoom}),J(X,w,ee)};function J(X,he,H){H===null?X.matrix.copy(he.matrixWorld):(X.matrix.copy(H.matrixWorld),X.matrix.invert(),X.matrix.multiply(he.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(he.projectionMatrix),X.projectionMatrixInverse.copy(he.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Gl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(w)},this.getCameraTexture=function(X){return m[X]};let N=null;function ie(X,he){if(u=he.getViewerPose(c||a),h=he,u!==null){let H=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ee=!1;H.length!==w.cameras.length&&(w.cameras.length=0,ee=!0);for(let we=0;we<H.length;we++){let K=H[we],fe=null;if(p!==null)fe=p.getViewport(K);else{let G=g.getViewSubImage(f,K);fe=G.viewport,we===0&&(e.setRenderTargetTextures(M,G.colorTexture,G.depthStencilTexture),e.setRenderTarget(M))}let q=R[we];q===void 0&&(q=new Kn,q.layers.enable(we),q.viewport=new $e,R[we]=q),q.matrix.fromArray(K.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(K.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(fe.x,fe.y,fe.width,fe.height),we===0&&(w.matrix.copy(q.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ee===!0&&w.cameras.push(q)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=n.getBinding();let we=g.getDepthInformation(H[0]);we&&we.isValid&&we.texture&&d.init(we,s.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),g=n.getBinding();for(let we=0;we<H.length;we++){let K=H[we].camera;if(K){let fe=m[K];fe||(fe=new br,m[K]=fe);let q=g.getCameraImage(K);fe.sourceTexture=q}}}}for(let H=0;H<S.length;H++){let ee=T[H],oe=S[H];ee!==null&&oe!==void 0&&oe.update(ee,he,c||a)}N&&N(X,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),h=null}let Z=new _m;Z.setAnimationLoop(ie),this.setAnimationLoop=function(X){N=X},this.dispose=function(){}}},GM=new nt,Lm=new gt;Lm.set(-1,0,0,0,1,0,0,0,1);function WM(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,rf(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,x,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),g(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),h(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),_(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,x,b):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Jn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Jn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let x=e.get(m),b=x.envMap,M=x.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Lm),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,x,b){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*x,d.scale.value=b*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function g(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,x){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function h(d,m){m.matcap&&(d.matcap.value=m.matcap)}function _(d,m){let x=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qM(i,e,t,n){let s={},r={};function a(x,b){let M=b.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,b){let M=s[x.id];M===void 0&&(h(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",d));let S=b.program;n.updateUBOMapping(x,S);let T=e.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let b=i.createBuffer(),M=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],M=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,v=M.length;T<v;T++){let y=M[T];if(Array.isArray(y))for(let A=0,E=y.length;A<E;A++)u(y[A],T,A,S);else u(y,T,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,b,M,S){if(f(x,b,M,S)===!0){let T=x.__offset,v=x.value;if(Array.isArray(v)){let y=0;for(let A=0;A<v.length;A++){let E=v[A],I=_(E,!0);g(E,x.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else g(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function g(x,b,M){typeof x=="number"||typeof x=="boolean"?b[M]=x:x.isMatrix3?(b[M]=x.elements[0],b[M+1]=x.elements[1],b[M+2]=x.elements[2],b[M+3]=0,b[M+4]=x.elements[3],b[M+5]=x.elements[4],b[M+6]=x.elements[5],b[M+7]=0,b[M+8]=x.elements[6],b[M+9]=x.elements[7],b[M+10]=x.elements[8],b[M+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-M),M):x.toArray(b,M)}function f(x,b,M,S){let T=x.value,v=b+"_"+M;if(Array.isArray(T)){S[v]===void 0&&(S[v]=[]);let y=S[v],A=!1;for(let E=0;E<T.length;E++)p(T[E],y,E)===!0&&(A=!0);return A}return p(T,S,v)}function p(x,b,M){if(b[M]===void 0)return typeof x=="number"||typeof x=="boolean"?b[M]=x:ArrayBuffer.isView(x)?b[M]=x.slice():b[M]=x.clone(),!0;{let S=b[M];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return b[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function h(x){let b=x.uniforms,M=0,S=16;for(let v=0,y=b.length;v<y;v++){let A=Array.isArray(b[v])?b[v]:[b[v]];for(let E=0,I=A.length;E<I;E++){let R=A[E],w=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(b[v])||Array.isArray(R.value),F=M;for(let O=0,z=w.length;O<z;O++){let U=w[O],J=_(U,P),N=M%S,ie=N%J.boundary,Z=N+ie;M+=ie,Z!==0&&S-Z<J.storage&&(M+=S-Z),O===0&&(F=M),M+=J.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((M-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let T=M%S;return T>0&&(M+=S-T),x.__size=M,x.__cache={},this}function _(x,b){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(x){let b=x.target;b.removeEventListener("dispose",d),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var XM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function YM(){return ns===null&&(ns=new dn(XM,16,16,ni,en),ns.name="DFG_LUT",ns.minFilter=It,ns.magFilter=It,ns.wrapS=Zi,ns.wrapT=Zi,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var lu=class{constructor(e={}){let{canvas:t=Hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:p=_n}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let _=p,d=new Set([Rr,Ec,Sc]),m=new Set([_n,zi,xa,Ar,bc,wc]),x=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,T=null,v=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,R=null,w=null,P=null,F=null;this._outputColorSpace=ci;let B=0,O=0,z=null,U=-1,J=null,N=new $e,ie=new $e,Z=null,X=new Ft(0),he=0,H=t.width,ee=t.height,oe=1,ve=null,Ce=null,we=new $e(0,0,H,ee),K=new $e(0,0,H,ee),fe=!1,q=new Mr,G=new Kl,j=!1,re=!1,ae=new nt,Ee=new Y,Fe=new $e,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function Je(){return z===null?oe:1}let W=n;function Qe(L,te){return t.getContext(L,te)}let De,it,Ne,pt,Ve,Xe,k,C,le,V,$,pe,de,ne,se,ue,Re,D,Q,ce,xe,Se,me;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),W===null){let te="webgl2";if(W=Qe(te,L),W===null)throw Qe(te)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(L){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),ct("WebGLRenderer: "+L.message),L}function Te(){De=new s_(W),De.init(),xe=new BM(W,De),it=new Yy(W,De,e,xe),Ne=new OM(W,De),it.reversedDepthBuffer&&f&&Ne.buffers.depth.setReversed(!0),w=W.createFramebuffer(),P=W.createFramebuffer(),F=W.createFramebuffer(),pt=new o_(W),Ve=new SM,Xe=new zM(W,De,Ne,Ve,it,xe,pt),k=new i_(E),C=new ax(W),Se=new qy(W,C),le=new r_(W,C,pt,Se),V=new c_(W,le,C,Se,pt),D=new l_(W,it,Xe),se=new Ky(Ve),$=new wM(E,k,De,it,Se,se),pe=new WM(E,Ve),de=new TM,ne=new IM(De),Re=new Wy(E,k,Ne,V,h,l),ue=new kM(E,V,it),me=new qM(W,pt,it,Ne),Q=new Xy(W,De,pt),ce=new a_(W,De,pt),pt.programs=$.programs,E.capabilities=it,E.extensions=De,E.properties=Ve,E.renderLists=de,E.shadowMap=ue,E.state=Ne,E.info=pt}_!==_n&&(A=new h_(_,t.width,t.height,o,s,r));let _e=new yf(E,W);this.xr=_e,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let L=De.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=De.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(L){L===void 0||L===oe||(oe=L,this.setSize(H,ee,!1))},this.getSize=function(L){return L.set(H,ee)},this.setSize=function(L,te,be=!0){if(_e.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}H=L,ee=te,t.width=Math.floor(L*oe),t.height=Math.floor(te*oe),be===!0&&(t.style.width=L+"px",t.style.height=te+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,L,te)},this.getDrawingBufferSize=function(L){return L.set(H*oe,ee*oe).floor()},this.setDrawingBufferSize=function(L,te,be){H=L,ee=te,oe=be,t.width=Math.floor(L*be),t.height=Math.floor(te*be),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,L,te)},this.setEffects=function(L){if(_===_n){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let te=0;te<L.length;te++)if(L[te].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(N)},this.getViewport=function(L){return L.copy(we)},this.setViewport=function(L,te,be,ge){L.isVector4?we.set(L.x,L.y,L.z,L.w):we.set(L,te,be,ge),Ne.viewport(N.copy(we).multiplyScalar(Je()).round())},this.getScissor=function(L){return L.copy(K)},this.setScissor=function(L,te,be,ge){L.isVector4?K.set(L.x,L.y,L.z,L.w):K.set(L,te,be,ge),Ne.scissor(ie.copy(K).multiplyScalar(Je()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(L){Ne.setScissorTest(fe=L)},this.setOpaqueSort=function(L){ve=L},this.setTransparentSort=function(L){Ce=L},this.getClearColor=function(L){return L.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(L=!0,te=!0,be=!0){let ge=0;if(L){let ye=!1;if(z!==null){let We=z.texture.format;ye=d.has(We)}if(ye){let We=z.texture.type,et=m.has(We),qe=Re.getClearColor(),Ke=Re.getClearAlpha(),at=qe.r,ft=qe.g,Dt=qe.b;et?(x[0]=at,x[1]=ft,x[2]=Dt,x[3]=Ke,W.clearBufferuiv(W.COLOR,0,x)):(b[0]=at,b[1]=ft,b[2]=Dt,b[3]=Ke,W.clearBufferiv(W.COLOR,0,b))}else ge|=W.COLOR_BUFFER_BIT}te&&(ge|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),be&&(ge|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ge!==0&&W.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),A!==null&&A.dispose(),Re.dispose(),de.dispose(),ne.dispose(),Xe.dispose(),Ve.dispose(),k.dispose(),V.dispose(),le.dispose(),Se.dispose(),me.dispose(),$.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Ht),_e.removeEventListener("sessionend",Wi),vi.stop()};function He(L){L.preventDefault(),tf("WebGLRenderer: Context Lost."),I=!0}function Ae(){tf("WebGLRenderer: Context Restored."),I=!1;let L=pt.autoReset,te=ue.enabled,be=ue.autoUpdate,ge=ue.needsUpdate,ye=ue.type;Te(),pt.autoReset=L,ue.enabled=te,ue.autoUpdate=be,ue.needsUpdate=ge,ue.type=ye}function Pe(L){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Oe(L){let te=L.target;te.removeEventListener("dispose",Oe),je(te)}function je(L){At(L),Ve.remove(L)}function At(L){let te=Ve.get(L).programs;te!==void 0&&(te.forEach(function(be){$.releaseProgram(be)}),(L.isShaderMaterial||L.isNodeMaterial)&&$.releaseShaderCache(L))}this.renderBufferDirect=function(L,te,be,ge,ye,We){te===null&&(te=ke);let et=ye.isMesh&&ye.matrixWorld.determinantAffine()<0,qe=Ge(L,te,be,ge,ye);Ne.setMaterial(ge,et);let Ke=be.index,at=1;if(ge.wireframe===!0){if(Ke=le.getWireframeAttribute(be),Ke===void 0)return;at=2}let ft=be.drawRange,Dt=be.attributes.position,st=ft.start*at,Lt=(ft.start+ft.count)*at;We!==null&&(st=Math.max(st,We.start*at),Lt=Math.min(Lt,(We.start+We.count)*at)),Ke!==null?(st=Math.max(st,0),Lt=Math.min(Lt,Ke.count)):Dt!=null&&(st=Math.max(st,0),Lt=Math.min(Lt,Dt.count));let vn=Lt-st;if(vn<0||vn===1/0)return;Se.setup(ye,ge,qe,be,Ke);let Qt,$t=Q;if(Ke!==null&&(Qt=C.get(Ke),$t=ce,$t.setIndex(Qt)),ye.isMesh)ge.wireframe===!0?(Ne.setLineWidth(ge.wireframeLinewidth*Je()),$t.setMode(W.LINES)):$t.setMode(W.TRIANGLES);else if(ye.isLine){let zn=ge.linewidth;zn===void 0&&(zn=1),Ne.setLineWidth(zn*Je()),ye.isLineSegments?$t.setMode(W.LINES):ye.isLineLoop?$t.setMode(W.LINE_LOOP):$t.setMode(W.LINE_STRIP)}else ye.isPoints?$t.setMode(W.POINTS):ye.isSprite&&$t.setMode(W.TRIANGLES);if(ye.isBatchedMesh)if(De.get("WEBGL_multi_draw"))$t.renderMultiDraw(ye._multiDrawStarts,ye._multiDrawCounts,ye._multiDrawCount);else{let zn=ye._multiDrawStarts,tt=ye._multiDrawCounts,Yn=ye._multiDrawCount,Gt=Ke?C.get(Ke).bytesPerElement:1,hr=Ve.get(ge).currentProgram.getUniforms();for(let Bn=0;Bn<Yn;Bn++)hr.setValue(W,"_gl_DrawID",Bn),$t.render(zn[Bn]/Gt,tt[Bn])}else if(ye.isInstancedMesh)$t.renderInstances(st,vn,ye.count);else if(be.isInstancedBufferGeometry){let zn=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,tt=Math.min(be.instanceCount,zn);$t.renderInstances(st,vn,tt)}else $t.render(st,vn)};function rt(L,te,be,ge){R!==null&&L.isNodeMaterial&&R.setObject(ge,L),j===!0&&se.setState(L,be,!1),L.transparent===!0&&L.side===Zt&&L.forceSinglePass===!1?(L.side=Jn,L.needsUpdate=!0,Li(L,te,ge),L.side=Js,L.needsUpdate=!0,Li(L,te,ge),L.side=Zt):Li(L,te,ge)}this.compile=function(L,te,be=null){be===null&&(be=L),R!==null&&R.renderStart(L,te,be),T=ne.get(be),T.init(te),y.push(T),be.traverseVisible(function(ye){ye.isLight&&ye.layers.test(te.layers)&&(T.pushLight(ye),ye.castShadow&&T.pushShadow(ye))}),L!==be&&L.traverseVisible(function(ye){ye.isLight&&ye.layers.test(te.layers)&&(T.pushLight(ye),ye.castShadow&&T.pushShadow(ye))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),re=this.localClippingEnabled,j=se.init(this.clippingPlanes,re),j===!0&&se.setGlobalState(this.clippingPlanes,te),R!==null&&ue.render(T.state.shadowsArray,be,te);let ge=new Set;return L.traverse(function(ye){if(!(ye.isMesh||ye.isPoints||ye.isLine||ye.isSprite))return;let We=ye.material;if(We)if(Array.isArray(We))for(let et=0;et<We.length;et++){let qe=We[et];rt(qe,be,te,ye),ge.add(qe)}else rt(We,be,te,ye),ge.add(We)}),T=y.pop(),R!==null&&R.renderEnd(),ge},this.compileAsync=function(L,te,be=null){let ge=this.compile(L,te,be);return new Promise(ye=>{function We(){if(ge.forEach(function(et){let Ke=Ve.get(et).currentProgram;(Ke===void 0||Ke.isReady())&&ge.delete(et)}),ge.size===0){ye(L);return}setTimeout(We,10)}De.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let bt=null;function kt(L){bt&&bt(L)}function Ht(){vi.stop()}function Wi(){vi.start()}let vi=new _m;vi.setAnimationLoop(kt),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(L){bt=L,_e.setAnimationLoop(L),L===null?vi.stop():vi.start()},_e.addEventListener("sessionstart",Ht),_e.addEventListener("sessionend",Wi),this.render=function(L,te){if(te!==void 0&&te.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;R!==null&&R.renderStart(L,te);let be=_e.enabled===!0&&_e.isPresenting===!0,ge=A!==null&&(z===null||be)&&A.begin(E,z);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(te),te=_e.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,te,z),T=ne.get(L,y.length),T.init(te),T.state.textureUnits=Xe.getTextureUnits(),y.push(T),ae.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),te.isArrayCamera?G.setFromArrayCamera(te):q.setFromProjectionMatrix(ae,_i,te.reversedDepth),re=this.localClippingEnabled,j=se.init(this.clippingPlanes,re),S=de.get(L,v.length),S.init(),v.push(S),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let et=E.xr.getDepthSensingMesh();et!==null&&xi(et,te,-1/0,E.sortObjects)}xi(L,te,0,E.sortObjects),S.finish(),R!==null&&R.updateLights(T.state.lightsArray),E.sortObjects===!0&&S.sort(ve,Ce),Be=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Be&&Re.addToRenderList(S,L),this.info.autoReset===!0&&this.info.reset(),j===!0&&se.beginShadows();let ye=T.state.shadowsArray;if(ue.render(ye,L,te),j===!0&&se.endShadows(),(ge&&A.hasRenderPass())===!1){let et=S.opaque,qe=S.transmissive;if(T.setupLights(),te.isArrayCamera){let Ke=te.cameras;if(qe.length>0)for(let at=0,ft=Ke.length;at<ft;at++){let Dt=Ke[at];qi(et,qe,L,Dt)}Be&&Re.render(L);for(let at=0,ft=Ke.length;at<ft;at++){let Dt=Ke[at];ur(S,L,Dt,Dt.viewport)}}else qe.length>0&&qi(et,qe,L,te),Be&&Re.render(L),ur(S,L,te)}z!==null&&O===0&&(Xe.updateMultisampleRenderTarget(z),Xe.updateRenderTargetMipmap(z)),ge&&A.end(E),L.isScene===!0&&L.onAfterRender(E,L,te),Se.resetDefaultState(),U=-1,J=null,y.pop(),y.length>0?(T=y[y.length-1],Xe.setTextureUnits(T.state.textureUnits),j===!0&&se.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,R!==null&&R.renderEnd()};function xi(L,te,be,ge){if(L.visible===!1)return;if(L.layers.test(te.layers)){if(L.isGroup)be=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(te);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){let et=te.isArrayCamera?G:q;if(!L.frustumCulled||L.intersectsFrustum(et)){ge&&Fe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ae);let qe=V.update(L),Ke=L.material;Ke.visible&&S.push(L,qe,Ke,be,Fe.z,null,te)}}else if(L.isMesh||L.isLine||L.isPoints){let et=te.isArrayCamera?G:q;if(!L.frustumCulled||L.intersectsFrustum(et)){let qe=V.update(L),Ke=L.material;if(ge&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Fe.copy(L.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Fe.copy(qe.boundingSphere.center)),Fe.applyMatrix4(L.matrixWorld).applyMatrix4(ae)),Array.isArray(Ke)){let at=qe.groups;for(let ft=0,Dt=at.length;ft<Dt;ft++){let st=at[ft],Lt=Ke[st.materialIndex];Lt&&Lt.visible&&S.push(L,qe,Lt,be,Fe.z,st,te)}}else Ke.visible&&S.push(L,qe,Ke,be,Fe.z,null,te)}}}let We=L.children;for(let et=0,qe=We.length;et<qe;et++)xi(We[et],te,be,ge)}function ur(L,te,be,ge){let{opaque:ye,transmissive:We,transparent:et}=L;T.setupLightsView(be),j===!0&&se.setGlobalState(E.clippingPlanes,be),ge&&Ne.viewport(N.copy(ge)),ye.length>0&&Ci(ye,te,be),We.length>0&&Ci(We,te,be),et.length>0&&Ci(et,te,be),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function qi(L,te,be,ge){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ge.id]===void 0){let st=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ge.id]=new Xt(1,1,{generateMipmaps:!0,type:st?en:_n,minFilter:Fn,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let We=T.state.transmissionRenderTarget[ge.id],et=ge.viewport||N;We.setSize(et.z*E.transmissionResolutionScale,et.w*E.transmissionResolutionScale);let qe=E.getRenderTarget(),Ke=E.getActiveCubeFace(),at=E.getActiveMipmapLevel();E.setRenderTarget(We),E.getClearColor(X),he=E.getClearAlpha(),he<1&&E.setClearColor(16777215,.5),E.clear(),Be&&Re.render(be);let ft=E.toneMapping;E.toneMapping=Mi;let Dt=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),T.setupLightsView(ge),j===!0&&se.setGlobalState(E.clippingPlanes,ge),Ci(L,be,ge),Xe.updateMultisampleRenderTarget(We),Xe.updateRenderTargetMipmap(We),De.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Lt=0,vn=te.length;Lt<vn;Lt++){let Qt=te[Lt],{object:$t,geometry:zn,material:tt,group:Yn}=Qt;if(tt.side===Zt&&$t.layers.test(ge.layers)){let Gt=tt.side;tt.side=Jn,tt.needsUpdate=!0,fs($t,be,ge,zn,tt,Yn),tt.side=Gt,tt.needsUpdate=!0,st=!0}}st===!0&&(Xe.updateMultisampleRenderTarget(We),Xe.updateRenderTargetMipmap(We))}E.setRenderTarget(qe,Ke,at),E.setClearColor(X,he),Dt!==void 0&&(ge.viewport=Dt),E.toneMapping=ft}function Ci(L,te,be){let ge=te.isScene===!0?te.overrideMaterial:null;for(let ye=0,We=L.length;ye<We;ye++){let et=L[ye],{object:qe,geometry:Ke,group:at}=et,ft=et.material;ft.allowOverride===!0&&ge!==null&&(ft=ge),qe.layers.test(be.layers)&&fs(qe,te,be,Ke,ft,at)}}function fs(L,te,be,ge,ye,We){R!==null&&ye.isNodeMaterial&&R.setObject(L,ye),L.onBeforeRender(E,te,be,ge,ye,We),L.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ye.onBeforeRender(E,te,be,ge,L,We),ye.transparent===!0&&ye.side===Zt&&ye.forceSinglePass===!1?(ye.side=Jn,ye.needsUpdate=!0,E.renderBufferDirect(be,te,ge,ye,L,We),ye.side=Js,ye.needsUpdate=!0,E.renderBufferDirect(be,te,ge,ye,L,We),ye.side=Zt):E.renderBufferDirect(be,te,ge,ye,L,We),L.onAfterRender(E,te,be,ge,ye,We)}function ds(L){let te=0;for(let be of L)be.texture!==null&&te++;return te}function Li(L,te,be){te.isScene!==!0&&(te=ke);let ge=Ve.get(L),ye=T.state.lights,We=T.state.shadowsArray,et=ye.state.version,qe=$.getParameters(L,ye.state,We,te,be,T.state.lightProbeGridArray),Ke=$.getProgramCacheKey(qe),at=ge.programs;ge.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?te.environment:null,ge.fog=te.fog;let ft=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ge.envMap=k.get(L.envMap||ge.environment,ft),ge.envMapRotation=ge.environment!==null&&L.envMap===null?te.environmentRotation:L.envMapRotation,at===void 0&&(L.addEventListener("dispose",Oe),at=new Map,ge.programs=at,ge.programVariants=new Map);let Dt=at.get(Ke);if(Dt!==void 0){if(ge.currentProgram===Dt&&ge.lightsStateVersion===et)return Ua(L,qe),Dt}else qe.uniforms=$.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,be,qe),L.onBeforeCompile(qe,E),Dt=$.acquireProgram(qe,Ke),at.set(Ke,Dt),ge.uniforms=qe.uniforms;let st=ge.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(st.clippingPlanes=se.uniform),Ua(L,qe),ge.needsLights=Jt(L),ge.lightsStateVersion=et,ge.needsLights&&(st.ambientLightColor.value=ye.state.ambient,st.sunLights.value=ye.state.sun,st.sunLightShadows.value=ye.state.sunShadow,st.directionalLights.value=ye.state.directional,st.directionalLightShadows.value=ye.state.directionalShadow,st.spotLights.value=ye.state.spot,st.spotLightShadows.value=ye.state.spotShadow,st.rectAreaLights.value=ye.state.rectArea,st.ltc_1.value=ye.state.rectAreaLTC1,st.ltc_2.value=ye.state.rectAreaLTC2,st.pointLights.value=ye.state.point,st.pointLightShadows.value=ye.state.pointShadow,st.hemisphereLights.value=ye.state.hemi,st.sunShadowMatrix.value=ye.state.sunShadowMatrix,st.sunShadowCascade.value=ye.state.sunShadowCascade,st.directionalShadowMatrix.value=ye.state.directionalShadowMatrix,st.spotLightMatrix.value=ye.state.spotLightMatrix,st.spotLightMap.value=ye.state.spotLightMap,st.pointShadowMatrix.value=ye.state.pointShadowMatrix),ge.numLightProbeGrids=ds(T.state.lightProbeGridArray),ge.currentProgram=Dt,ge.uniformsList=null,Dt}function Ku(L,te,be,ge,ye){let We=Ve.get(L),et=We.currentProgram.id+","+ge+","+ye,qe=We.programVariants.get(et);return qe===void 0?(qe=Li(L,te,be),We.programVariants.set(et,qe)):(We.currentProgram=qe,We.uniformsList=null,We.outputColorSpace=ge,We.toneMapping=ye),qe}function Na(L){if(L.uniformsList===null){let te=L.currentProgram.getUniforms();L.uniformsList=_a.seqWithValue(te.seq,L.uniforms)}return L.uniformsList}function Ua(L,te){let be=Ve.get(L);be.outputColorSpace=te.outputColorSpace,be.batching=te.batching,be.batchingColor=te.batchingColor,be.instancing=te.instancing,be.instancingColor=te.instancingColor,be.instancingMorph=te.instancingMorph,be.skinning=te.skinning,be.morphTargets=te.morphTargets,be.morphNormals=te.morphNormals,be.morphColors=te.morphColors,be.morphTargetsCount=te.morphTargetsCount,be.numClippingPlanes=te.numClippingPlanes,be.numIntersection=te.numClipIntersection,be.vertexAlphas=te.vertexAlphas,be.vertexTangents=te.vertexTangents,be.toneMapping=te.toneMapping}function Ge(L,te,be,ge,ye){te.isScene!==!0&&(te=ke),Xe.resetTextureUnits();let We=te.fog,et=ge.isMeshStandardMaterial||ge.isMeshLambertMaterial||ge.isMeshPhongMaterial?te.environment:null,qe=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Pt.workingColorSpace,Ke=ge.isMeshStandardMaterial||ge.isMeshLambertMaterial&&!ge.envMap||ge.isMeshPhongMaterial&&!ge.envMap,at=k.get(ge.envMap||et,Ke),ft=ge.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,Dt=!!be.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),st=!!be.morphAttributes.position,Lt=!!be.morphAttributes.normal,vn=!!be.morphAttributes.color,Qt=Mi;ge.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Qt=E.toneMapping);let $t=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,zn=$t!==void 0?$t.length:0,tt=Ve.get(ge),Yn=T.state.lights;if(j===!0&&(re===!0||L!==J)){let an=L===J&&ge.id===U;se.setState(ge,L,an)}let Gt=!1,hr=!1;ge.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==Yn.state.version||ye.isBatchedMesh&&tt.batching===!1||!ye.isBatchedMesh&&tt.batching===!0||ye.isBatchedMesh&&tt.batchingColor===!0&&ye._colorsTexture===null||ye.isBatchedMesh&&tt.batchingColor===!1&&ye._colorsTexture!==null||ye.isInstancedMesh&&tt.instancing===!1||!ye.isInstancedMesh&&tt.instancing===!0||ye.isSkinnedMesh&&tt.skinning===!1||!ye.isSkinnedMesh&&tt.skinning===!0||ye.isInstancedMesh&&tt.instancingColor===!0&&ye.instanceColor===null||ye.isInstancedMesh&&tt.instancingColor===!1&&ye.instanceColor!==null||ye.isInstancedMesh&&tt.instancingMorph===!0&&ye.morphTexture===null||ye.isInstancedMesh&&tt.instancingMorph===!1&&ye.morphTexture!==null||tt.envMap!==at||ge.fog===!0&&tt.fog!==We||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==se.numPlanes||tt.numIntersection!==se.numIntersection)||tt.vertexAlphas!==ft||tt.vertexTangents!==Dt||tt.morphTargets!==st||tt.morphNormals!==Lt||tt.morphColors!==vn||tt.morphTargetsCount!==zn||tt.numLightProbeGrids!==ds(T.state.lightProbeGridArray)?Gt=!0:(tt.outputColorSpace!==qe||tt.toneMapping!==Qt)&&(hr=!0):(Gt=!0,tt.__version=ge.version);let Bn=tt.currentProgram;(Gt===!0||hr===!0)&&(Bn=hr===!0?Ku(ge,te,ye,qe,Qt):Li(ge,te,ye),R&&ge.isNodeMaterial&&R.onUpdateProgram(ge,Bn,tt));let tl=!1,Os=!1,fr=!1,Ot=Bn.getUniforms(),Dn=tt.uniforms;if(Ne.useProgram(Bn.program)&&(tl=!0,Os=!0,fr=!0),ge.id!==U&&(U=ge.id,Os=!0),tl||J!==L){Ne.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ot.setValue(W,"projectionMatrix",L.projectionMatrix),Ot.setValue(W,"viewMatrix",L.matrixWorldInverse);let An=Ot.map.cameraPosition;An!==void 0&&An.setValue(W,Ee.setFromMatrixPosition(L.matrixWorld)),it.logarithmicDepthBuffer&&Ot.setValue(W,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&Ot.setValue(W,"isOrthographic",L.isOrthographicCamera===!0),J!==L&&(J=L,Os=!0,fr=!0)}if(tt.needsLights&&(Yn.state.sunShadowMap.length>0&&Ot.setValue(W,"sunShadowMap",Yn.state.sunShadowMap,Xe),Yn.state.directionalShadowMap.length>0&&Ot.setValue(W,"directionalShadowMap",Yn.state.directionalShadowMap,Xe),Yn.state.spotShadowMap.length>0&&Ot.setValue(W,"spotShadowMap",Yn.state.spotShadowMap,Xe),Yn.state.pointShadowMap.length>0&&Ot.setValue(W,"pointShadowMap",Yn.state.pointShadowMap,Xe)),ye.isSkinnedMesh){Ot.setOptional(W,ye,"bindMatrix"),Ot.setOptional(W,ye,"bindMatrixInverse");let an=ye.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ot.setValue(W,"boneTexture",an.boneTexture,Xe))}ye.isBatchedMesh&&(Ot.setOptional(W,ye,"batchingTexture"),Ot.setValue(W,"batchingTexture",ye._matricesTexture,Xe),Ot.setOptional(W,ye,"batchingIdTexture"),Ot.setValue(W,"batchingIdTexture",ye._indirectTexture,Xe),Ot.setOptional(W,ye,"batchingColorTexture"),ye._colorsTexture!==null&&Ot.setValue(W,"batchingColorTexture",ye._colorsTexture,Xe));let Pi=be.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&D.update(ye,be,Bn),(Os||tt.receiveShadow!==ye.receiveShadow)&&(tt.receiveShadow=ye.receiveShadow,Ot.setValue(W,"receiveShadow",ye.receiveShadow)),(ge.isMeshStandardMaterial||ge.isMeshLambertMaterial||ge.isMeshPhongMaterial)&&ge.envMap===null&&te.environment!==null&&(Dn.envMapIntensity.value=te.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=YM()),Os){if(Ot.setValue(W,"toneMappingExposure",E.toneMappingExposure),tt.needsLights&&yt(Dn,fr),We&&ge.fog===!0&&pe.refreshFogUniforms(Dn,We),pe.refreshMaterialUniforms(Dn,ge,oe,ee,T.state.transmissionRenderTarget[L.id]),tt.needsLights&&tt.numLightProbeGrids>0){let an=M,An=0;for(let Xi of T.state.lightProbeGridArray)Xi.texture!==null&&(an.textures[An]=Xi.texture,an.min[An]=Xi.boundingBox.min,an.max[An]=Xi.boundingBox.max,an.resolution[An]=Xi.resolution,an.intensity[An]=Xi.intensity,An++);for(let Xi in an)an[Xi].length=An;Dn.probesSH.value=an.textures,Dn.probesMin.value=an.min,Dn.probesMax.value=an.max,Dn.probesResolution.value=an.resolution,Dn.probesIntensity.value=an.intensity}_a.upload(W,Na(tt),Dn,Xe)}if(ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(_a.upload(W,Na(tt),Dn,Xe),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&Ot.setValue(W,"center",ye.center),Ot.setValue(W,"modelViewMatrix",ye.modelViewMatrix),Ot.setValue(W,"normalMatrix",ye.normalMatrix),Ot.setValue(W,"modelMatrix",ye.matrixWorld),ge.uniformsGroups!==void 0){let an=ge.uniformsGroups;for(let An=0,Xi=an.length;An<Xi;An++){let Ad=an[An];me.update(Ad,Bn),me.bind(Ad,Bn)}}return Bn}function yt(L,te){L.ambientLightColor.needsUpdate=te,L.sunLights.needsUpdate=te,L.sunLightShadows.needsUpdate=te,L.directionalLights.needsUpdate=te,L.directionalLightShadows.needsUpdate=te,L.pointLights.needsUpdate=te,L.pointLightShadows.needsUpdate=te,L.spotLights.needsUpdate=te,L.spotLightShadows.needsUpdate=te,L.rectAreaLights.needsUpdate=te,L.hemisphereLights.needsUpdate=te}function Jt(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(L,te,be){let ge=Ve.get(L);ge.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ge.__autoAllocateDepthBuffer===!1&&(ge.__useRenderToTexture=!1),Ve.get(L.texture).__webglTexture=te,Ve.get(L.depthTexture).__webglTexture=ge.__autoAllocateDepthBuffer?void 0:be,ge.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,te){let be=Ve.get(L);be.__webglFramebuffer=te,be.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(L,te=0,be=0){z=L,B=te,O=be;let ge=null,ye=!1,We=!1;if(L){let qe=Ve.get(L);if(qe.__useDefaultFramebuffer!==void 0){Ne.bindFramebuffer(W.FRAMEBUFFER,qe.__webglFramebuffer),N.copy(L.viewport),ie.copy(L.scissor),Z=L.scissorTest,Ne.viewport(N),Ne.scissor(ie),Ne.setScissorTest(Z),U=-1;return}else if(qe.__webglFramebuffer===void 0)Xe.setupRenderTarget(L);else if(qe.__hasExternalTextures)Xe.rebindTextures(L,Ve.get(L.texture).__webglTexture,Ve.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ft=L.depthTexture;if(qe.__boundDepthTexture!==ft){if(ft!==null&&Ve.has(ft)&&(L.width!==ft.image.width||L.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(L)}}let Ke=L.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(We=!0);let at=Ve.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(at[te])?ge=at[te][be]:ge=at[te],ye=!0):L.samples>0&&Xe.useMultisampledRTT(L)===!1?ge=Ve.get(L).__webglMultisampledFramebuffer:Array.isArray(at)?ge=at[be]:ge=at,N.copy(L.viewport),ie.copy(L.scissor),Z=L.scissorTest}else N.copy(we).multiplyScalar(oe).round(),ie.copy(K).multiplyScalar(oe).round(),Z=fe;if(be!==0&&(ge=w),Ne.bindFramebuffer(W.FRAMEBUFFER,ge)&&Ne.drawBuffers(L,ge),Ne.viewport(N),Ne.scissor(ie),Ne.setScissorTest(Z),ye){let qe=Ve.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+te,qe.__webglTexture,be)}else if(We){let qe=te;for(let Ke=0;Ke<L.textures.length;Ke++){let at=Ve.get(L.textures[Ke]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ke,at.__webglTexture,be,qe)}}else if(L!==null&&be!==0){let qe=Ve.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,qe.__webglTexture,be)}U=-1};function Ct(L){let te=Ve.get(L);return(te.__readFormat!==L.format||te.__readType!==L.type)&&(te.__readFormat=L.format,te.__readType=L.type,te.__formatReadable=it.textureFormatReadable(L.format),te.__typeReadable=it.textureTypeReadable(L.type)),te}this.readRenderTargetPixels=function(L,te,be,ge,ye,We,et,qe=0){if(!(L&&L.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=Ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&et!==void 0&&(Ke=Ke[et]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke){let at=Ne.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,Ke);try{let ft=L.textures[qe],Dt=ft.format,st=ft.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+qe);let Lt=Ct(ft);if(Lt.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=L.width-ge&&be>=0&&be<=L.height-ye&&W.readPixels(te,be,ge,ye,xe.convert(Dt),xe.convert(st),We)}finally{Ne.bindFramebuffer(W.READ_FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(L,te,be,ge,ye,We,et,qe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=Ve.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&et!==void 0&&(Ke=Ke[et]),Array.isArray(Ke)&&(Ke=Ke[0]),Ke)if(te>=0&&te<=L.width-ge&&be>=0&&be<=L.height-ye){let at=Ne.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,Ke);let ft=L.textures[qe],Dt=ft.format,st=ft.type;L.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+qe);let Lt=Ct(ft);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vn=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,vn),W.bufferData(W.PIXEL_PACK_BUFFER,We.byteLength,W.STREAM_READ),W.readPixels(te,be,ge,ye,xe.convert(Dt),xe.convert(st),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Ne.bindFramebuffer(W.READ_FRAMEBUFFER,at);let Qt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Gp(W,Qt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,vn),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,We),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(vn),W.deleteSync(Qt),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,te=null,be=0){let ge=Math.pow(2,-be),ye=Math.floor(L.image.width*ge),We=Math.floor(L.image.height*ge),et=te!==null?te.x:0,qe=te!==null?te.y:0;Xe.setTexture2D(L,0),Ne.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,be,0,0,et,qe,ye,We),Ne.unbindTexture()},this.copyTextureToTexture=function(L,te,be=null,ge=null,ye=0,We=0){let et,qe,Ke,at,ft,Dt,st,Lt,vn,Qt=L.isCompressedTexture?L.mipmaps[We]:L.image;if(be!==null)et=be.max.x-be.min.x,qe=be.max.y-be.min.y,Ke=be.isBox3?be.max.z-be.min.z:1,at=be.min.x,ft=be.min.y,Dt=be.isBox3?be.min.z:0;else{let Ot=Math.pow(2,-ye);et=Math.floor(L.width*Ot),qe=Math.floor(L.height*Ot),L.isDataArrayTexture?Ke=Qt.depth:L.isData3DTexture?Ke=Math.floor(Qt.depth*Ot):Ke=1,at=0,ft=0,Dt=0}ge!==null?(st=ge.x,Lt=ge.y,vn=ge.z):(st=0,Lt=0,vn=0);let $t=xe.convert(te.format),zn=xe.convert(te.type),tt;te.isData3DTexture?(Xe.setTexture3D(te,0),tt=W.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(Xe.setTexture2DArray(te,0),tt=W.TEXTURE_2D_ARRAY):(Xe.setTexture2D(te,0),tt=W.TEXTURE_2D),Ne.activeTexture(W.TEXTURE0),Ne.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,te.flipY),Ne.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),Ne.pixelStorei(W.UNPACK_ALIGNMENT,te.unpackAlignment);let Yn=Ne.getParameter(W.UNPACK_ROW_LENGTH),Gt=Ne.getParameter(W.UNPACK_IMAGE_HEIGHT),hr=Ne.getParameter(W.UNPACK_SKIP_PIXELS),Bn=Ne.getParameter(W.UNPACK_SKIP_ROWS),tl=Ne.getParameter(W.UNPACK_SKIP_IMAGES);Ne.pixelStorei(W.UNPACK_ROW_LENGTH,Qt.width),Ne.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Qt.height),Ne.pixelStorei(W.UNPACK_SKIP_PIXELS,at),Ne.pixelStorei(W.UNPACK_SKIP_ROWS,ft),Ne.pixelStorei(W.UNPACK_SKIP_IMAGES,Dt);let Os=L.isDataArrayTexture||L.isData3DTexture,fr=te.isDataArrayTexture||te.isData3DTexture;if(L.isDepthTexture){let Ot=Ve.get(L),Dn=Ve.get(te),Pi=Ve.get(Ot.__renderTarget),an=Ve.get(Dn.__renderTarget);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,Pi.__webglFramebuffer),Ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let An=0;An<Ke;An++)Os&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ve.get(L).__webglTexture,ye,Dt+An),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ve.get(te).__webglTexture,We,vn+An)),W.blitFramebuffer(at,ft,at+et,ft+qe,st,Lt,st+et,Lt+qe,W.DEPTH_BUFFER_BIT,W.NEAREST);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ye!==0||L.isRenderTargetTexture||Ve.has(L)){let Ot=Ve.get(L),Dn=Ve.get(te);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,P),Ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,F);for(let Pi=0;Pi<Ke;Pi++)Os?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ot.__webglTexture,ye,Dt+Pi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ot.__webglTexture,ye),fr?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dn.__webglTexture,We,vn+Pi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Dn.__webglTexture,We),ye!==0?W.blitFramebuffer(at,ft,at+et,ft+qe,st,Lt,st+et,Lt+qe,W.COLOR_BUFFER_BIT,W.NEAREST):fr?W.copyTexSubImage3D(tt,We,st,Lt,vn+Pi,at,ft,et,qe):W.copyTexSubImage2D(tt,We,st,Lt,at,ft,et,qe);Ne.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else fr?L.isDataTexture||L.isData3DTexture?W.texSubImage3D(tt,We,st,Lt,vn,et,qe,Ke,$t,zn,Qt.data):te.isCompressedArrayTexture?W.compressedTexSubImage3D(tt,We,st,Lt,vn,Qt.width,Qt.height,Ke,$t,Qt.data):W.texSubImage3D(tt,We,st,Lt,vn,et,qe,Ke,$t,zn,Qt):L.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,We,st,Lt,et,qe,$t,zn,Qt.data):L.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,We,st,Lt,Qt.width,Qt.height,$t,Qt.data):W.texSubImage2D(W.TEXTURE_2D,We,st,Lt,et,qe,$t,zn,Qt);Ne.pixelStorei(W.UNPACK_ROW_LENGTH,Yn),Ne.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Gt),Ne.pixelStorei(W.UNPACK_SKIP_PIXELS,hr),Ne.pixelStorei(W.UNPACK_SKIP_ROWS,Bn),Ne.pixelStorei(W.UNPACK_SKIP_IMAGES,tl),We===0&&te.generateMipmaps===!0&&te.mipmapsAutoUpdate===!0&&W.generateMipmap(tt),Ne.unbindTexture()},this.initRenderTarget=function(L){Ve.get(L).__webglFramebuffer===void 0&&Xe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Xe.setTextureCube(L,0):L.isData3DTexture?Xe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Xe.setTexture2DArray(L,0):Xe.setTexture2D(L,0),Ne.unbindTexture()},this.resetState=function(){B=0,O=0,z=null,Ne.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var Mt=(i,e,t)=>new Y(i/255,e/255,t/255),Pm={id:"no",dir:"no/",LIMIT:150,START:14,FINISH:1056,JOINS:[466.6,846.3],menu:[118,.9],view:[1100,1100,1e3],exposure:1,bloom:.035,knee:.86,grade:[1.07,.16,.2],PAL:[{top:Mt(150,189,228),mid:Mt(141,181,220),low:Mt(182,204,228),cloud:Mt(184,206,230),lit:Mt(214,226,240),shade:Mt(172,191,214),near:Mt(168,191,219),sun:new Y(.45,.72,.28),cl:[.165,.035,.05,170],fog:1/11e3,drift:.16,hide:1,flakes:160,wind:3},{top:Mt(163,185,214),mid:Mt(172,193,220),low:Mt(182,201,225),cloud:Mt(178,198,224),lit:Mt(217,230,244),shade:Mt(168,187,213),near:Mt(160,181,208),sun:new Y(-.25,.8,.3),cl:[.9,.3,.15,150],fog:1/13e3,drift:.42,hide:0,flakes:420,wind:6},{top:Mt(127,153,178),mid:Mt(130,157,182),low:Mt(134,161,186),cloud:Mt(130,157,182),lit:Mt(168,190,211),shade:Mt(144,169,194),near:Mt(138,164,190),sun:new Y(-.15,.85,.35),cl:[.9,.3,.05,190],fog:1/11e3,drift:1,hide:0,flakes:1500,wind:12}],ASP:[[.315,.372,.437],[.33,.388,.452],[.325,.4,.462]],photos:["photo_1680_500.jpg","photo_1685_1180.jpg","photo_1692_250.jpg"],photoLimit:[1851,1330,1538],HOUSES:[[[190,52,-.5,.5,11,6,2.7,1],[206,60,-.5,.5,7,5,2.4,0],[430,-50,1.1,-.2,14,5,2.3,0],[560,-26,0,.15,11,6,2.6,1],[585,-36,0,.1,8,5,2.4,0],[640,24,0,-.2,10,6,2.6,0]],[[720,-120,0,.4,9,6,2.5,0]],[]],tongues:[[150,9,1,1.9],[214,10,-1,2.3],[286,9,1,2.2],[352,11,-1,2.7],[418,10,1,2.4],[520,12,-1,3],[572,11,1,2.6],[628,12,-1,2.6],[684,12,1,3],[738,11,-1,3.1],[790,12,1,2.8],[874,12,-1,3.3],[909,11,1,2.7],[944,12,-1,2.9],[978,11,1,3.2],[1010,11,-1,3],[1038,9,1,2.4],[1085,12,-1,2.6]],WARP:[null,null,{u0:260,c:2.9,w:45}],LIFT:[{net:.066,from:14,to:466.6,r0:200,r1:1700},{net:.076,from:466.6,to:846.3,r0:200,r1:1700},{net:.07,from:846.3,to:1056,r0:200,r1:1700}],wind:(i,e)=>{let t=e(800,880,i);return t+e(480,540,i)*(1-t)*.32},windPush:[.35,1.9],windDir:[.987,.159],snow:[.5,.11,.03,9],gustHud:i=>i>800,snowy:(i,e)=>.35+.6*e(500,1e3,i),ghost:[.12,.42,1.9,1],cam:[.17,.13,55]},KM={id:"iz",lit:!0,dir:"iz/",LIMIT:240,START:14,FINISH:1886,JOINS:[],menu:[64,.9],roadFile:"webp",view:[1700],exposure:.576,bloom:.05,knee:.9,grade:[1,0,.07],ootf:-.143,PAL:[{top:Mt(96,142,196),mid:Mt(150,178,206),low:Mt(214,208,190),cloud:Mt(205,200,186),lit:Mt(226,220,204),shade:Mt(120,150,190),near:Mt(188,196,206),sun:new Y(.159,.082,-.984),cl:[.2,.05,.05,170],fog:1/28e4,drift:1,hide:0,flakes:260,wind:11}],ASP:[[.36,.37,.39]],sunC:[4.5,3.75,1.9],skyC:[.109,.2235,.362],photos:[],HOUSES:[[]],tongues:[],WARP:[null],LIFT:[{net:[[14,.068],[520,.06],[950,.082],[1400,.07],[1886,.084]],r0:240,r1:2600}],wind:(i,e)=>.55+.25*e(250,420,i)-.3*e(1180,1300,i)+.5*e(1480,1640,i),windPush:[.5,2.1],windDir:[.375,.927],snow:[.62,.13,.012,10],gustHud:()=>!0,snowy:()=>.25,ghost:[.12,.42,1.9,1],cam:[.45,.36,60]},ZM={id:"h3",lit:!0,dir:"h3/",LIMIT:240,START:14,FINISH:1824,JOINS:[],menu:[1330,.9],roadFile:"webp",view:[1e3],far:24e3,exposure:.576,bloom:.03,knee:.9,grade:[1,0,.07],ootf:-.143,PAL:[{top:Mt(120,160,205),mid:Mt(160,182,206),low:Mt(178,194,208),cloud:Mt(200,206,212),lit:Mt(236,236,226),shade:Mt(140,160,185),near:Mt(208,212,212),sun:new Y(.94,.215,.266),cl:[.2,.05,.05,170],fog:1/6e4,drift:.3,hide:0,flakes:40,wind:5}],ASP:[[.36,.37,.39]],sunC:[3,2.9,2.05],skyC:[.36,.42,.42],photos:[],HOUSES:[[]],tongues:[[120,10,1,3.3],[196,11,-1,3.2],[262,10,1,3.6],[345,12,-1,3.6],[398,10,1,3.2],[470,12,1,3.9],[540,11,-1,3.7],[596,10,1,3.4],[668,13,-1,4.2],[742,11,1,3.8],[800,11,-1,3.5],[866,12,1,4.1],[938,12,-1,4],[1e3,10,1,3.5],[1066,12,-1,4.1],[1130,11,1,3.9],[1205,12,-1,4.2],[1262,10,1,3.7],[1338,12,-1,4],[1404,11,1,4],[1476,12,1,3.7],[1540,12,-1,4.2],[1612,11,1,4],[1680,12,-1,4],[1746,11,1,3.9],[1786,9,-1,3.2]],WARP:[null],LIFT:[{net:[[14,.072],[600,.062],[1150,.082],[1824,.07]],r0:330,r1:2400,sea:[2.5,15]}],wind:(i,e)=>.12+.3*e(420,620,i)-.15*e(1250,1500,i),windPush:[.3,1.3],windDir:[.45,.893],snow:[.5,.08,.01,7],gustHud:()=>!1,snowy:()=>.06,ghost:[.12,.42,1.9,1],cam:[.45,.36,60]},hu={id:"fv",dir:"fv/",LIMIT:600,START:116,FINISH:7040,JOINS:[],menu:[4640,.6],view:[1],far:3e4,exposure:1,bloom:.045,knee:.82,grade:[1.04,.14,.22],PAL:[{top:Mt(132,170,214),mid:Mt(186,205,228),low:Mt(226,231,236),cloud:Mt(238,240,242),lit:Mt(236,238,240),shade:Mt(176,188,204),near:Mt(196,202,210),sun:new Y(.35,.8,-.3),cl:[.74,.3,.16,150],fog:1/26e3,drift:0,hide:0,flakes:0,wind:2}],ASP:[[.31,.315,.325]],photos:[],HOUSES:[[]],tongues:[],WARP:[null],wind:()=>0,windPush:[0,0],windDir:[.987,.159],snow:[0,.1,0,5],gustHud:()=>!1,snowy:()=>0,ghost:[.12,.42,1.9,1],cam:[.8,.4,60],ghostRate:5,hold:[8.4,3],placeAt:[0,105,2369,2625,3226,4564,4662,4926,5170,5574,6319,7001],placeName:"fvA fv0 fvB fv1 fvC fv1 fvD fv1 fvB fv2 fvE fv3".split(" "),place:i=>{let e=0;for(;e<hu.placeAt.length-1&&i>=hu.placeAt[e+1];)e++;return hu.placeName[e]}},Lr={no:Pm,iz:KM,h3:ZM,fv:hu},JM=["fv"],_f=new URLSearchParams(location.search),Io=JM.includes(_f.get("h"))&&!_f.has("yapim")?null:_f.get("h"),Le=Lr[Io]||Pm,On=!!Le.lit,Pr=Le.id==="iz",pn=Le.id==="h3",Bi=Le.id==="fv";var Ie=(i,e,t)=>Math.min(Math.max(i,e),t),zt=(i,e,t)=>i+(e-i)*t,Ze=(i,e,t)=>(t=Ie((t-i)/(e-i),0,1),t*t*(3-2*t));var Tt={get(i){try{return localStorage.getItem("karliyol."+i)}catch{return null}},set(i,e){try{localStorage.setItem("karliyol."+i,String(e))}catch{}}};var Im=new URLSearchParams(location.search).get("tel"),ss=document.documentElement,mn=Im?Im==="1":matchMedia("(hover:none) and (pointer:coarse)").matches,Pn=mn?{dpr:2.2,px:24e5,aniso:4,fog:5,grid:1.6,shadow:512,stone:1024,crust:2048}:{dpr:99,px:3840*2400,aniso:16,fog:12,grid:1,shadow:1024,stone:2048,crust:2048},fu=i=>ss.classList.toggle("touch",i),Do=()=>ss.classList.contains("touch");fu(mn);mn&&document.querySelector("meta[name=theme-color]")?.setAttribute("content","#16222e");var du=()=>ss.classList.contains("flip");function Dm(i=!du()){ss.classList.toggle("flip",i),Tt.set("ters",i?1:0)}ss.classList.toggle("flip",Tt.get("ters")==="1");var Mf=matchMedia("(orientation:portrait)"),pu=()=>Mf.matches&&Do(),Fm=(()=>{try{return new URLSearchParams(location.search).has("olc")&&sessionStorage.setItem("karliyol.olc","1"),sessionStorage.getItem("karliyol.olc")==="1"}catch{return!1}})(),Nm=matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches||navigator.standalone===!0,Rs={can:!!(ss.requestFullscreen||ss.webkitRequestFullscreen),get on(){return!!(document.fullscreenElement||document.webkitFullscreenElement)},async set(i){try{i&&!this.on?(await(ss.requestFullscreen?ss.requestFullscreen({navigationUI:"hide"}):ss.webkitRequestFullscreen()),await screen.orientation?.lock?.("landscape")):!i&&this.on&&await(document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen())}catch{}}};var $M=/^(sk\.json|sk\.gz|A_(alb|nor)\.jpg|(no|h3)\/bitki\.webp|h3\/(yol|yan|rnk)\d\d\.webp)$/,km=i=>mn&&$M.test(i),jM=i=>km(i)?"tel/"+i:i,Um=()=>window.__A,mu=new Map;function QM(i){let e=i.startsWith("tel/"),t=e?i.slice(4):i;return t.includes("/")&&!t.startsWith("ses/")&&!t.startsWith(Le.dir)||e!==km(t)}var eb=i=>({jpg:"image/jpeg",webp:"image/webp"})[i.split(".").pop()]||"application/octet-stream";function tb(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n}async function Om(i,e){let t=window.__F?.[i],n=await fetch("assets/"+(t?`${t.file}?v=${t.v}`:i));if(!n.ok)throw new Error(i+" "+n.status);if(!e||!n.body)return n.arrayBuffer();let s=n.body.getReader(),r=[],a=0;for(;;){let{done:c,value:u}=await s.read();if(c)break;r.push(u),a+=u.length,e(u.length)}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o.buffer}async function zm(i){let e=window.__F;if(!e)return;let t=Object.keys(e).filter(o=>!QM(o)),n=t.reduce((o,l)=>o+e[l].size,0),s=0,r=t.sort((o,l)=>e[l].size-e[o].size),a=async()=>{for(let o;o=r.shift();)for(let l=0;;l++){let c=0;try{mu.set(o,await Om(o,u=>{c+=u,s+=u,i(Math.min(1,s/n))}));break}catch(u){if(s-=c,l>1)throw u;await new Promise(g=>setTimeout(g,800*(l+1)))}}};return await Promise.all([1,2,3,4,5,6].map(a)),!0}async function wi(i){if(Um())return tb(Um()[i]).buffer;let e=jM(i);if(mu.has(e)){let t=mu.get(e);return mu.delete(e),t}return Om(e)}async function Hi(i){return JSON.parse(new TextDecoder().decode(await wi(i)))}async function Fo(i){let e=new Blob([await wi(i)],{type:eb(i)});return createImageBitmap(e,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})}var nb={load:["Yol haz\u0131rlan\u0131yor\u2026 %{}","Getting the road ready\u2026 {}%"],fail:["Oyun a\xE7\u0131lamad\u0131. Bu sayfay\u0131 g\xFCncel Chrome, Edge ya da Safari ile a\xE7.","The game could not open. Try a current Chrome, Edge or Safari."],fail_net:["Oyunun dosyalar\u0131 indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.","The game\u2019s files could not be downloaded. Check your connection and reload the page."],fail_lost:["Ekran kart\u0131 g\xF6r\xFCnt\xFCy\xFC b\u0131rakt\u0131. S\xFCrmeye devam etmek i\xE7in sayfay\u0131 yenile.","The graphics card dropped the picture. Reload the page to ride on."],reload:["Sayfay\u0131 yenile","Reload the page"],back:["\u2190 Projeler","\u2190 Projects"],title:["Karl\u0131 Yol 2","Snow Road 2"],pick:["Haritan\u0131 se\xE7","Choose your map"],maps:["Harita se\xE7","Choose map"],bestm:["En iyi s\xFCren {} sn","Your best {} s"],nobest:["Hen\xFCz s\xFCre yok","No time yet"],no_name:["Norve\xE7 \xB7 Hemsedal","Norway \xB7 Hemsedal"],no_info:["Rv52 \xB7 1,0 km \xB7 kapal\u0131 hava, sonunda tipi","Rv52 \xB7 1.0 km \xB7 overcast, a blizzard at the end"],iz_name:["\u0130zlanda \xB7 Vatnalei\xF0","Iceland \xB7 Vatnalei\xF0"],iz_info:["56 numaral\u0131 yol \xB7 1,9 km \xB7 al\xE7ak g\xFCne\u015F, yerden esen kar","Road 56 \xB7 1.9 km \xB7 low sun, drifting snow"],h3_name:["\u0130zlanda \xB7 Bat\u0131 Fiyortlar\u0131","Iceland \xB7 Westfjords"],h3_info:["60 numaral\u0131 yol \xB7 1,8 km \xB7 alt\u0131n otlar, deniz k\u0131y\u0131s\u0131","Road 60 \xB7 1.8 km \xB7 golden grass beside the sea"],fv_name:["Norve\xE7 \xB7 Aurland, Fv50","Norway \xB7 Aurland, Fv50"],fv_info:["Vassbygdevatnet ini\u015Fi \xB7 6,9 km \xB7 d\xF6rt firkete, be\u015F t\xFCnel","The descent to Vassbygdevatnet \xB7 6.9 km \xB7 four hairpins, five tunnels"],no_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Gri asfalt tutar ve h\u0131zland\u0131r\u0131r, beyaz kar kayd\u0131r\u0131r.","Reach the finish as fast as you can. Grey asphalt grips and is fast, white snow slides."],iz_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Islak asfalt tutar, kar kayd\u0131r\u0131r; soldan esen r\xFCzg\xE2r seni sa\u011Fa iter.","Reach the finish as fast as you can. Wet asphalt grips, snow slides; the wind from the left pushes you to the right."],h3_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Kuru asfalt tutar, beyaz \u015Feritler ve yolun kenar\u0131 kayd\u0131r\u0131r, otlar tekerle\u011Fi yakalar.","Reach the finish as fast as you can. Dry asphalt grips, white streaks and the road\u2019s edge slide, grass catches the wheels."],play:["Ba\u015Fla","Start"],lang:["English","T\xFCrk\xE7e"],turn:["Telefonu yan \xE7evir","Turn your phone sideways"],turn2:["D\xF6nm\xFCyorsa telefonun y\xF6n kilidini kapat.","If nothing happens, switch off the phone\u2019s orientation lock."],drag:["kayd\u0131r","slide"],b_push:["\u0130T","PUSH"],b_tuck:["\xC7\xD6MEL","TUCK"],b_brake:["FREN","BRAKE"],how1:["Sol ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Left thumb: slide to steer"],how1r:["Sa\u011F ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Right thumb: slide to steer"],how2:["B\xFCy\xFCk d\xFC\u011Fme: yava\u015Fken it, h\u0131zlan\u0131nca \xE7\xF6mel","Large button: push when slow, tuck when fast"],how3:["K\xFC\xE7\xFCk d\xFC\u011Fme: fren","Small button: brake"],side0:["Y\xF6n: solda","Steering: left"],side1:["Y\xF6n: sa\u011Fda","Steering: right"],full:["Tam ekran","Full screen"],full1:["Tam ekrandan \xE7\u0131k","Leave full screen"],inst0:["iPhone\u2019da taray\u0131c\u0131, sitelere tam ekran izni vermiyor. Oyunu ana ekrana eklersen adres \xE7ubu\u011Fu olmadan a\xE7\u0131l\u0131r:","On an iPhone the browser does not let a page fill the screen. Added to the home screen, the game opens without the address bar:"],inst1:["Safari\u2019de sa\u011F \xFCstteki Payla\u015F d\xFC\u011Fmesine dokun (kare ve yukar\u0131 ok).","In Safari tap Share at the top right (a square with an arrow up)."],inst2:["\u201CAna Ekrana Ekle\u201Dyi se\xE7.","Choose \u201CAdd to Home Screen\u201D."],inst3:["Ana ekrandaki Karl\u0131 Yol 2 simgesinden a\xE7.","Open it from the Snow Road 2 icon on your home screen."],ok:["Tamam","OK"],restart:["Ba\u015Ftan","Restart"],k1:["Y\xF6n ver","Steer"],k2:["Yava\u015Fken it, h\u0131zl\u0131yken \xE7\xF6mel","Push when slow, tuck when fast"],k3:["Kayarak fren","Slide to brake"],k4:["Ba\u015Ftan, duraklat, ses","Restart, pause, sound"],fv_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Kuru asfalt tutar, buz ve kenardaki m\u0131c\u0131r kayd\u0131r\u0131r. Firketeden \xF6nce fren yap: tekerlekler ancak belli bir h\u0131z\u0131 kald\u0131r\u0131r.","Reach the finish in the shortest time. Dry tar grips, ice and the grit along the edge slide. Brake before a hairpin: the wheels hold only so much."],no_credit:["Yol, da\u011Flar ve renkler Rv52 Hemsedal videolar\u0131ndan. Arazi: Kartverket (CC BY 4.0). Yol \xE7izgisi: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, mountains and colours come from videos of Rv52, Hemsedal. Terrain: Kartverket (CC BY 4.0). Road line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],iz_credit:["Yol, g\xF6ky\xFCz\xFC ve \u0131\u015F\u0131k Sn\xE6fellsnes\u2019teki 56 numaral\u0131 yolun videosundan. Arazi: ArcticDEM (Polar Geospatial Center), Mapzen arazi karolar\u0131. Yol ve elektrik hatt\u0131: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, sky and light come from a video of road 56 on Sn\xE6fellsnes. Terrain: ArcticDEM (Polar Geospatial Center), Mapzen terrain tiles. Road and power line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],fv_credit:["Yol \xE7izgisi, t\xFCneller, lambalar ve korkuluklar: Statens vegvesen, NVDB (NLOD 2.0). Y\xFCzeyler ve renkler: Statens vegvesen yol foto\u011Fraflar\u0131, 26 Mart 2025 (NLOD 2.0). Arazi: Kartverket lazer y\xFCkseklik modeli (CC BY 4.0). \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road line, tunnels, lamps and guard rails: Statens vegvesen, NVDB (NLOD 2.0). Surfaces and colours: Statens vegvesen road pictures, 26 March 2025 (NLOD 2.0). Terrain: Kartverket laser height model (CC BY 4.0). Human model: Microsoft Rocketbox (MIT)."],h3_credit:["Yol, yama\xE7, deniz ve g\xF6ky\xFCz\xFC, 60 numaral\u0131 yolda Foss\xE1 \xE7iftli\u011Finin \xF6n\xFCnden ge\xE7en bir videodan. Arazi: ArcticDEM (Polar Geospatial Center). Yol ve binalar: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, hillside, sea and sky come from a video driving past the farm Foss\xE1 on road 60. Terrain: ArcticDEM (Polar Geospatial Center). Road and buildings: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],lic:["Lisanslar","Licences"],tleft:["saniye","seconds"],kmh:["km/sa","km/h"],no0:["A\xE7\u0131k vadi","Open valley"],no1:["Plato","Plateau"],no2:["Tipi","Blizzard"],iz0:["Vatnalei\xF0","Vatnalei\xF0"],h30:["Foss\xE1 k\u0131y\u0131s\u0131","The Foss\xE1 shore"],fv0:["Stondalen","Stondalen"],fv1:["Vassbygdi yamac\u0131","Above Vassbygdi"],fv2:["Son firkete","The last hairpin"],fv3:["Vassbygdevatnet","Vassbygdevatnet"],fvA:["Stondal t\xFCneli","Stondal tunnel"],fvB:["L\xE5visberget t\xFCneli","L\xE5visberget tunnel"],fvC:["Lange t\xFCneli","Lange tunnel"],fvD:["Krok t\xFCneli","Krok tunnel"],fvE:["Haga t\xFCneli","Haga tunnel"],gust:["Yan r\xFCzg\xE2r","Crosswind"],gust2:["Sert yan r\xFCzg\xE2r","Strong crosswind"],bend:["Keskin viraj","Sharp bend"],wide:["\xC7ok h\u0131zl\u0131, tahta kay\u0131yor","Too fast, the board slides"],grip:["Asfalt tutuyor","Asphalt grips"],ice:["Kar kayd\u0131r\u0131yor","Snow slides"],deep:["Derin kar","Deep snow"],h3deep:["Yoldan \xE7\u0131kt\u0131n","Off the road"],fvice:["Buz kayd\u0131r\u0131yor","Ice slides"],go:["BA\u015ELA","GO"],start:["BA\u015ELANGI\xC7","START"],finish:["B\u0130T\u0130\u015E","FINISH"],paused:["Duraklat\u0131ld\u0131","Paused"],pause:["Duraklat","Pause"],resume:["Devam et","Resume"],s_on:["Ses a\xE7\u0131k","Sound on"],s_low:["Ses az","Sound low"],s_off:["Ses kapal\u0131","Sound off"],rec:["Yeni en iyi s\xFCre","New best time"],done:["Biti\u015Fe ula\u015Ft\u0131n","You reached the finish"],late:["S\xFCre doldu","Time is up"],sec:["{} sn","{} s"],left:["{} m kald\u0131","{} m to go"],pc:["%{}","{}%"],fps:["{} kare/sn","{} fps"],best:["En iyi s\xFCren {} sn","Your best {} s"],e1:["Ortalama h\u0131z","Average speed"],e2:["D\xFC\u015F\xFC\u015F","Falls"],e3:["En y\xFCksek h\u0131z","Top speed"],e4:["En iyi s\xFCre","Best time"],again:["Tekrar s\xFCr","Ride again"],ekeys:["Enter: tekrar s\xFCr \xB7 Esc: harita se\xE7","Enter: ride again \xB7 Esc: choose map"],board:["S\xFCre tablosu","Leaderboard"],b_wait:["Y\xFCkleniyor\u2026","Loading\u2026"],b_none:["Hen\xFCz kimse yok. \u0130lk s\xFCreyi sen yaz.","Nobody here yet. Set the first time."],b_off:["Tabloya ula\u015F\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","The leaderboard can\u2019t be reached. Check your connection."],b_falls:["{} d\xFC\u015F\xFC\u015F","{} falls"],b_fall1:["1 d\xFC\u015F\xFC\u015F","1 fall"],b_fall0:["d\xFC\u015Fmeden","no falls"],b_phone:["telefon","phone"],b_you:["{} (sen)","{} (you)"],b_race:["Yar\u0131\u015F","Race"],close:["Kapat","Close"],r_send:["Tabloya yaz\u0131l\u0131yor\u2026","Sending to the leaderboard\u2026"],r_place:["Tabloda {}. s\u0131radas\u0131n","You are number {} on the board"],r_fail:["Tabloya yaz\u0131lamad\u0131. Ba\u011Flant\u0131 gelince yeniden denenecek.","Could not reach the board. It will be sent when you are back online."],r_name:["S\xFCreni tabloya yaz","Put your time on the board"],share:["Arkada\u015F\u0131na g\xF6nder","Challenge a friend"],shared:["Ba\u011Flant\u0131 kopyaland\u0131","Link copied"],sharet:["Karl\u0131 Yol 2, {}: {} sn. Hayaletimi ge\xE7ebilir misin?","Snow Road 2, {}: {} s. Can you beat my ghost?"],n_title:["Tabloda g\xF6r\xFCnecek ad\u0131n","Your name on the board"],n_note:["Ad\u0131n\u0131, s\xFCreni ve s\xFCr\xFC\u015F\xFCn\xFC herkes g\xF6r\xFCr. Ger\xE7ek ad\u0131n\u0131 yazman gerekmez.","Everyone can see your name, your time and your ride. It need not be your real name."],n_short:["En az 2 harf yaz.","Use at least 2 letters."],n_bad:["Bu ad olmaz. Ba\u015Fka bir ad yaz.","This name won\u2019t do. Choose another one."],n_edit:["Ad\u0131n\u0131 de\u011Fi\u015Ftir","Change your name"],n_new:["Ad\u0131n\u0131 yaz","Enter your name"],n_del:["Kayd\u0131m\u0131 sil","Delete my record"],n_del2:["Silinsin mi? Bir daha dokun","Delete it? Tap again"],n_gone:["Kayd\u0131n silindi","Your record is deleted"],save:["Kaydet","Save"],cancel:["Vazge\xE7","Cancel"],g_vs:["Rakip: {}","Opponent: {}"],g_up:["bir \xFCst s\u0131radaki","next one up"],g_top:["birinci","first place"],g_me:["kendi en iyin","your own best"],g_off:["yok","none"],g_wait:["aran\u0131yor\u2026","looking\u2026"],g_you:["En iyi s\xFCren","Your best"],g_call:["{} seni yar\u0131\u015Fa \xE7a\u011F\u0131rd\u0131","{} challenges you"],live:["Canl\u0131 yar\u0131\u015F","Live race"],l_lead:["En \xE7ok d\xF6rt ki\u015Fi, herkes kendi cihaz\u0131nda, ayn\u0131 anda ba\u015Flar. Oda kur, kodu arkada\u015F\u0131na g\xF6nder.","Up to four riders, each on their own device, all starting together. Open a room and send the code to a friend."],l_make:["Oda kur","Open a room"],l_or:["ya da kodla kat\u0131l:","or join with a code:"],l_join:["Kat\u0131l","Join"],l_code:["Oda kodu","Room code"],l_go:["Yar\u0131\u015F\u0131 ba\u015Flat","Start the race"],l_again:["Yeni yar\u0131\u015F","New race"],l_back:["Yar\u0131\u015Fa d\xF6n","Back to the race"],l_leave:["Odadan \xE7\u0131k","Leave the room"],l_host:["oday\u0131 kuran","host"],l_ready:["haz\u0131r","ready"],l_riding:["yar\u0131\u015F\u0131yor","riding"],l_late:["bitiremedi","not finished"],l_left:["ayr\u0131ld\u0131","has left"],l_alone:["En az bir arkada\u015F\u0131n kat\u0131l\u0131nca ba\u015Flatabilirsin.","You can start as soon as a friend has joined."],l_host2:["{} ba\u015Flat\u0131nca yar\u0131\u015F ba\u015Flar.","The race starts when {} starts it."],l_wait:["Yar\u0131\u015F s\xFCr\xFCyor.","The race is on."],l_set:["HAZIR OL","GET READY"],l_none:["B\xF6yle bir oda yok. Kodu kontrol et.","There is no such room. Check the code."],l_full:["Oda dolu: en \xE7ok d\xF6rt ki\u015Fi.","The room is full: four riders at most."],l_bad:["Kod d\xF6rt harf olmal\u0131.","The code has four letters."],l_off:["Odaya ba\u011Flan\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","Could not connect to the room. Check your connection."],l_text:["Karl\u0131 Yol 2\u2019de yar\u0131\u015Fal\u0131m: {}. Oda kodu: {}","Race me in Snow Road 2: {}. Room code: {}"],g_gone:["Bu s\xFCr\xFC\u015F art\u0131k yok","This ride no longer exists"]},js=new URLSearchParams(location.search).get("lang");try{js||=localStorage.getItem("karliyol.dil")}catch{}js!=="tr"&&js!=="en"&&(js=(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en");var No=()=>js,ze=(i,...e)=>e.reduce((t,n)=>t.replace("{}",()=>n),(nb[i]||[i,i])[js==="tr"?0:1]),ii=(i,e=1)=>{let t=i.toFixed(e);return js==="tr"?t.replace(".",","):t};function Bm(i){js=i;try{localStorage.setItem("karliyol.dil",i)}catch{}}var ht=`
`+(On?`#define LIT 1
`:"")+(Pr?`#define IZ 1
`:"")+(pn?`#define H3 1
`:"")+`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray;
uniform vec3 uCam; uniform float uTime; uniform sampler2D uNoise, uPano;
uniform vec3 uSkyTop, uSkyMid, uSkyLow, uCloud, uLit, uShade, uNearSnow, uSun;
uniform vec3 uDim;    // how much light reaches the riders where they are: 1 under the open sky, the lamps' in a tunnel (fv.js)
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
`,Uo=On?`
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
`,gu=`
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
`,Qs=`
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`,bf=`
vec3 enc(vec3 c) { c = max(c, 0.); return pow(c / (1. + max(c.r, max(c.g, c.b)) * .25), vec3(1. / 2.2)); }
vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
`;var Nn=(i,e)=>{let t=Math.min(Math.max(Math.floor(e),0),i.length-2),n=Math.min(Math.max(e-t,0),1);return i[t]+(i[t+1]-i[t])*n},cn=i=>({value:i}),Qn={wall:.6,spring:2.3,crown:4.7,lamp:4.15},wf=14;async function Vm(){let i=await Hi(Le.dir+"world.json"),e=await new Response(new Blob([await wi(Le.dir+"arazi.bin")]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=(y,A=Float32Array)=>new A(e,i.a[y][0],i.a[y][1]),[n,s,r,a,o,l]=["px","pz","th","yr","half","bank"].map(y=>t(y)),c=i.n,u=c-1,[g,f,p,h]=i.grip,_=t("grip",Uint8Array),d=new Uint8Array(c),m=new Float32Array(c);for(let y of i.tun)for(let A=Math.ceil(y.s0);A<=Math.min(u,Math.floor(y.s1));A++)d[A]=1,m[A]=Math.min(y.s0>1?A-y.s0:1e4,y.s1-A);let x=y=>{let A=Nn(o,y);return[-A,A]},b=(y,A)=>{let E=Ie(y/p,0,g-1.001),I=(A+h)/(2*h)*f-.5;if(I<-.5||I>f-.5)return 0;let R=E|0,w=Ie(Math.floor(I),0,f-2),P=E-R,F=Ie(I-w,0,1),B=(O,z)=>_[O*f+z];return((B(R,w)*(1-F)+B(R,w+1)*F)*(1-P)+(B(R+1,w)*(1-F)+B(R+1,w+1)*F)*P)/255},M={k:0,meta:i,m:0,s0:0,step:1,n:c,px:n,pz:s,th:r,yr:a,cam:null,warp:null,liftU:{on:0,zf:0,sc:1,zr:[0,1],a:[0,0,0,0],b:[0,0,0,0],x:[0,0,0,0],w:[0,1,0,0],h:0},lift:()=>0,warpZ:y=>y,sunAt:()=>1,relAt:()=>0,bank:()=>0};M.path=y=>{if(y>u){let E=y-u;return{x:n[u]+Math.sin(r[u])*E,z:s[u]-Math.cos(r[u])*E,th:r[u],y:a[u]+(a[u]-a[u-1])*E}}let A=Math.max(y,0);return{x:Nn(n,A),z:Nn(s,A),th:Nn(r,A),y:Nn(a,A)}},M.kappa=y=>(Nn(r,y+3)-Nn(r,y-3))/6,M.at=(y,A=0,E=0,I=new Y)=>{let R=M.path(y),w=Ie(y,0,u),P=Nn(o,w),F=Math.abs(A)-P;return I.set(R.x+A*Math.cos(R.th),R.y+Nn(l,w)*Ie(A,-P-.9,P+.9)-(F>0?.06*Ze(0,.9,F):0)+E,R.z+A*Math.sin(R.th))},M.fall=y=>(Nn(a,Ie(y-2,0,u))-Nn(a,Ie(y+2,0,u)))/4;let S=t("lamps");return{meta:i,scenes:[M],edges:x,edge:null,tongueField:null,snowAt:b,half:3,extra:null,fv:{m:i,arr:t,raw:e,inT:d,depth:m,half:o,bank:l,lamps:S,L:u,dayAt:y=>{let A=Ie(Math.round(y),0,u);return d[A]?Math.exp(-m[A]/wf):1},lampAt:y=>{let A=0;for(let E=0;E<S.length;E++){let I=S[E]-y;if(I<-40)continue;if(I>40)break;let R=Qn.lamp-1,w=I*I+R*R+.6;A+=(R/Math.sqrt(w)*.85+.15)/w}return A}}}}var Gm=`
uniform sampler2D tHn, tHm, tHf, tCo; uniform vec4 uGn, uGm, uGf;   // the three height grids: x, z of their first sample and samples per metre
float fetch(sampler2D t, ivec2 i) { return texelFetch(t, clamp(i, ivec2(0), textureSize(t, 0) - 1), 0).r; }
float bil(sampler2D t, vec2 g) { vec2 fl = floor(g), f = g - fl; ivec2 i = ivec2(fl); return mix(mix(fetch(t, i), fetch(t, i + ivec2(1, 0)), f.x), mix(fetch(t, i + ivec2(0, 1)), fetch(t, i + ivec2(1, 1)), f.x), f.y); }
float inside(sampler2D t, vec2 g, float band) { vec2 s = vec2(textureSize(t, 0)) - 1.; return clamp(min(min(g.x, g.y), min(s.x - g.x, s.y - g.y)) / band, 0., 1.); }
`,ib=ht+Gm+`
uniform vec4 uLv;      // this grid: metres per cell, x and z of its middle, half its cells
uniform vec4 uIn;      // the finer grid inside it: x0, z0, x1, z1
uniform vec2 uMorph;
varying vec3 vW; varying vec4 vCo;
void main() {
  vec2 ij = position.xz; float c = uLv.x; vec2 p = uLv.yz + (ij - uLv.w) * c;
  // towards its rim every second point slides onto its neighbour: there the grid is the coarser one around it, and no gap opens between them
  vec2 q = abs(p - uCam.xz) / (uLv.w * c); float mo = smoothstep(uMorph.x, uMorph.y, max(q.x, q.y));
  p -= fract(ij * .5) * 2. * c * mo;
  float y = bil(tHf, (p - uGf.xy) * uGf.z);
  vec2 gm = (p - uGm.xy) * uGm.z; float wm = inside(tHm, gm, 10.);
  vec4 co = vec4(60., 0., -30., 0.);   // metres to the tar's edge | the road above the land | metres past a tunnel's mouth (before it: negative) | the cut's extra width there
  if (wm > 0.) {
    y = mix(y, bil(tHm, gm), wm);
    vec2 gn = (p - uGn.xy) * uGn.z; float wn = inside(tHn, gn, 12.);
    if (wn > 0.) {
      float hn = bil(tHn, gn); y = mix(y, hn, wn);
      // the road's bed: under the tar the land lies just below it; beside it a cut may rise and a fill may fall away only so steeply. In a tunnel the mountain is left alone
      vec2 fl = floor(gn), f = gn - fl; ivec2 i = ivec2(fl), mx = textureSize(tCo, 0) - 1;
      co = mix(mix(texelFetch(tCo, clamp(i, ivec2(0), mx), 0), texelFetch(tCo, clamp(i + ivec2(1, 0), ivec2(0), mx), 0), f.x),
               mix(texelFetch(tCo, clamp(i + ivec2(0, 1), ivec2(0), mx), 0), texelFetch(tCo, clamp(i + ivec2(1, 1), ivec2(0), mx), 0), f.x), f.y);
      float ry = hn + co.g, sink = .35 + distance(vec3(p.x, ry, p.y), uCam) * .0012, open = (1. - smoothstep(.6, 2.6, co.b)) * wn;
      float lo = ry - sink - max(co.r - .9, 0.) * 1.3, hi = ry - sink + max(co.r - 1. - co.a, 0.) * 2.4;
      y = mix(y, clamp(y, lo, hi), open);
      y -= 1.1 * smoothstep(5.6, 3.3, co.r) * open;      // the road's own mesh carries the banks beside it (smooth along the road); the grid stays just under them
      co.g = ry;
    }
  }
  if (uIn.z > uIn.x && p.x > uIn.x && p.x < uIn.z && p.y > uIn.y && p.y < uIn.w) y -= 400.;   // where the finer grid lies, this one dives out of sight
  vW = vec3(p.x, y, p.y); vCo = co;
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
}`,ko=`
uniform vec3 uLampC;
// alb: a surface's own colour as the camera would show it under the open sky; day: how much of the sky's light reaches it; lamps: the tunnel's light on it
vec3 shade(vec3 alb, vec3 n, float ao, float day, vec3 lamps) { return lin(alb * domeLight(n, ao)) * day + lin(alb) * lamps; }
vec3 lamp(vec3 p, vec3 n, vec3 l) { vec3 L = l - p; float r2 = dot(L, L) + .6; return uLampC * ((max(dot(n, L) * inversesqrt(r2) * .7 + .3, 0.) * .8 + .2) / r2); }
vec3 air(vec3 c, vec3 wp, float open) { return open > 0. ? mix(c, FIN(c, wp, distance(wp, uCam)), open) : c; }
// the ground just beside the road: grit by the tar, then whatever lies beyond. e: metres from the tar's edge
vec3 vergeCol(vec2 p, float e, vec3 beyond) { float a = fbm(p * .13 + .11), b = fbm(p * .9); return mix(mix(vec3(.33, .31, .285), vec3(.41, .39, .36), a) * (.85 + .3 * b), beyond, smoothstep(.9, 2.2, e)); }
// a surface on steep land: laid on from the side it faces, not smeared down from above
vec3 slate(sampler2D t, vec3 w, vec3 an, float D, float n1, float n2) {
  // from near its cleft faces, from far its great slabs: both laid on from the side the rock faces. The fine picture is gone before its repeating shows
  float wx = an.x / (an.x + an.z + 1e-4);
  vec3 rk = mix(texture(t, w.xy * .21).rgb, texture(t, w.zy * .21).rgb, wx), rkF = mix(vec3(.2, .19, .172), mix(texture(t, w.xy * .043 + .3).rgb, texture(t, w.zy * .043 + .3).rgb, wx), .55);
  return mix(rkF, rk, smoothstep(110., 25., D) * .8) * (.95 + .5 * n1) * mix(vec3(1.), vec3(1.25, 1.22, 1.2), smoothstep(.5, .8, n2));
}
vec3 tri(sampler2D t, vec3 w, vec3 an, float s) { float wy = smoothstep(.5, .78, an.y); vec3 top = texture(t, w.xz * s).rgb; if (wy > .999) return top; return mix(mix(texture(t, w.xy * s).rgb, texture(t, w.zy * s).rgb, an.x / (an.x + an.z + 1e-4)), top, wy); }
`,sb=ht+Gm+ko+`
uniform sampler2D tNn, tNm, tNf, tKaya, tYosun, tOt; uniform float uLake;
varying vec3 vW; varying vec4 vCo;
void main() {
  float e = vCo.r, ry = vCo.g, tn = smoothstep(.6, 2.6, vCo.b);
  if (vCo.b > -.25 && e < 1.5 && vW.y < ry + 5.3) discard;      // a tunnel and its mouth: the tube is its own mesh
  vec2 p = vW.xz; float D = distance(vW, uCam);
  // the land's shape, how tall the wood on it stands, how far the road is
  vec2 gf = (p - uGf.xy) * uGf.z, gm = (p - uGm.xy) * uGm.z, gn = (p - uGn.xy) * uGn.z;
  vec4 l = texture(tNf, (gf + .5) / vec2(textureSize(tNf, 0))); l.b = 0.; l.a = 1.;
  float wm = inside(tHm, gm, 10.), wn = inside(tHn, gn, 12.);
  if (wm > 0.) l = mix(l, texture(tNm, (gm + .5) / vec2(textureSize(tNm, 0))), wm);
  if (wn > 0.) l = mix(l, texture(tNn, (gn + .5) / vec2(textureSize(tNn, 0))), wn);
  vec2 nxz = l.xy * 2. - 1.; vec3 n = vec3(nxz.x, sqrt(max(1. - dot(nxz, nxz), .01)), nxz.y);
  vec3 ng = normalize(cross(dFdy(vW), dFdx(vW))); if (ng.y < 0.) ng = -ng;
  n = normalize(mix(n, ng, smoothstep(14., 5., e) * smoothstep(.82, .55, ng.y)));
  float wood = l.b * 63.75, road = l.a * 255.;                   // metres
  // grain
  float n1 = fbm(p * .0031), n2 = fbm(p * .021 + .37), n3 = fbm(p * .13 + .11), n4 = D < 90. ? fbm(p * .9) : .5;
  float steep = smoothstep(.76, .56, n.y + (n2 - .5) * .22 + (n3 - .5) * .12);
  // small unevenness of the ground; on a steep face it would be drawn out into stripes down the slope: there the rock's own picture gives the relief
  vec3 nd = normalize(n + vec3(n3 - .5, 0., fbm(p * .13 + .61) - .5) * (.5 * smoothstep(400., 20., D) * (1. - .9 * steep)));
  // late winter, as the road pictures show it: last year's grass, moss on the ledges, leaves under the birches, slate where it is too steep for anything to hold
  float near = smoothstep(260., 60., D);
  vec3 an = abs(n), ot = tri(tOt, vW, an, .23), yo = tri(tYosun, vW + 1.7, an, .19);
  vec3 otF = tri(tOt, vW + 16., an, .031), yoF = tri(tYosun, vW, an, .027);                 // the same surfaces from far off: their patches, not their blades
  ot = mix(otF, ot, near * .7) * (.86 + .28 * n2); yo = mix(yoF, yo, near * .7) * (.9 + .2 * n1);
  vec3 c = mix(ot, yo, smoothstep(.40, .62, n1 * .45 + n3 * .55 + steep * .15));
  c = mix(c, c * vec3(.80, .74, .70), smoothstep(2., 6., wood) * .6);
  vec3 sl = slate(tKaya, vW, an, D, n1, n2);
  c = mix(c, sl, steep); nd = normalize(nd + (sl - .22) * (1.1 * steep));
  // woods nobody stands close to are their own grey-brown haze of twigs
  float far = smoothstep(2.5, 7., wood) * smoothstep(110., 150., road) * (1. - steep * .6);
  c = mix(c, mix(vec3(.235, .195, .185), vec3(.29, .245, .23), n3) * (.85 + .3 * n2), far * .8);
  // snow: on the heights, and what the plough left beside the road
  float snow = smoothstep(880., 1120., vW.y + (n1 - .5) * 420. + (n2 - .5) * 130.) * smoothstep(.45, .7, n.y + n3 * .15);
  float left = 0.;   // what the plough left: old, grey with grit
  // the roadside: gravel and grit
  c = mix(c, vergeCol(p, e, c), 1. - tn);
  c = mix(c, vec3(.78, .80, .82) * (.8 + .35 * n4), left * (.55 + .45 * n4));
  c = mix(c, vec3(.90, .92, .95), snow);
  vec3 col = shade(c, nd, 1., 1., vec3(0.));
  if (vW.y < uLake + .12 && n.y > .995) {
    // the lake: the sky lies on it, and it darkens where one looks down into it
    vec3 v = normalize(vW - uCam); float fr = pow(1. - max(-v.y, 0.), 5.);
    float up = max(-v.y, .02) + (n3 - .5) * .02;      // how steeply the mirrored ray climbs
    vec3 sky = lin(textureLod(uPano, panoUV(vec3(v.x, up, v.z)), 0.).rgb);
    // the mountains across the water stand in it, dark; only a steep look down finds the sky
    vec3 hills = lin(mix(vec3(.15, .15, .145), vec3(.22, .205, .19), fbm(vec2(atan(v.z, v.x) * 5., up * 8.)))), mirror = mix(hills, sky, smoothstep(.2, .42, up));
    col = mix(lin(vec3(.085, .115, .125)), mirror, .06 + .94 * fr);
  }
  gl_FragColor = vec4(air(col, vW, 1.), 1.);
}`,rb=ht+`
attribute vec3 aSD; attribute vec2 aT; attribute vec3 aL0, aL1;
varying vec3 vW, vSD, vL0, vL1; varying vec2 vT;
void main() { vW = position; vSD = aSD; vT = aT; vL0 = aL0; vL1 = aL1; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,ab=ht+ko+`
uniform sampler2D tGrip, tTar, tOt, tYosun, tKaya; uniform vec2 uGrip;   // rows of the ice map per metre of road, metres it spans across
varying vec3 vW, vSD, vL0, vL1; varying vec2 vT;
void main() {
  float s = vSD.x, d = vSD.y, hw = vSD.z, o = abs(d) - hw, D = distance(vW, uCam), day = vT.x, tun = vT.y;
  vec2 q = vec2(d, s);
  float n1 = fbm(q * vec2(.11, .017)), n2 = fbm(q * vec2(.9, .13) + .3), n3 = D < 60. ? fbm(q * 3.1) : .5, n4 = D < 25. ? N2(q * 17.).g : .5;
  // tar: paler where the wheels run, darker patches, a fine grain
  float wheel = exp(-pow((abs(abs(d) - hw * .46) ) / .42, 2.)) ;
  vec3 c = mix(vec3(.305, .315, .31), vec3(.395, .405, .395), wheel * .6 + (n1 - .5) * .5);
  c *= .88 + .16 * n2 + .12 * (n3 - .5) + .16 * (n4 - .5);
  c *= mix(1., texture(tTar, q * vec2(.5, .125)).r * 2., smoothstep(90., 10., D));
  // the edge lines: short strokes, worn
  float lw = fwidth(d) * .75, line = smoothstep(.065 + lw, .065 - lw, abs(abs(d) - (hw - .48))) * step(fract(s / 5.7), .58) * (1. - tun * .35);
  c = mix(c, vec3(.74, .74, .72) * (.8 + .3 * n3), line * (.55 + .4 * n2));
  // grit and ice
  float g = texture(tGrip, vec2((d / uGrip.y) * .5 + .5, (s * uGrip.x + .5) / float(textureSize(tGrip, 0).y))).r * smoothstep(.45, .1, o), grit = smoothstep(.12, .34, g) * (1. - smoothstep(.42, .6, g)), gi = g + (n2 - .5) * .22 + (n3 - .5) * .2 + (n4 - .5) * .1, ice = smoothstep(.45, .8, gi), crust = smoothstep(.66, .95, gi + (n2 - .5) * .2);
  c = mix(c, vec3(.47, .44, .40) * (.8 + .4 * n4), grit * (.55 + .45 * n3));
  c = mix(c, vec3(.33, .30, .27) * (.8 + .4 * n3), tun * smoothstep(-.5, .1, o) * .8);     // in the tunnels dust lies along the walls
  // beside the tar: gravel
  vec3 n = normalize(vec3((n3 - .5) * .12, 1., (n4 - .5) * .12));
  if (o > -.36 && tun < .5) {
    // the shoulder: pale grit by the tar; then the bank, clothed as the land around it: grass and moss, slate where it is cut steep, here and there what the plough left
    vec2 p = vW.xz; float m1 = fbm(p * .0031), m2 = fbm(p * .021 + .37), m3 = fbm(p * .13 + .11);
    vec3 ng = normalize(cross(dFdy(vW), dFdx(vW))); if (ng.y < 0.) ng = -ng; vec3 an = abs(ng);
    float steep = smoothstep(.80, .58, ng.y + (m2 - .5) * .2 + (m3 - .5) * .12) * smoothstep(.9, 1.4, o);
    vec3 ot = tri(tOt, vW, an, .23) * (.86 + .28 * m2), yo = tri(tYosun, vW + 1.7, an, .19) * (.9 + .2 * m1);
    vec3 land = mix(ot, yo, smoothstep(.40, .62, m1 * .45 + m3 * .55 + steep * .15));
    land = mix(land, slate(tKaya, vW, an, D, m1, m2), steep);
    vec3 sh = mix(mix(vec3(.40, .385, .36), vec3(.50, .49, .47), n3) * (.82 + .36 * n4), mix(vergeCol(p, o, land), land, steep), smoothstep(.15, .85, o));
    float left = smoothstep(.66, .74, m2 * .5 + m3 * .5 + smoothstep(650., 250., vW.y) * -.1) * smoothstep(3.2, 1.6, o) * smoothstep(.9, 1.4, o) * (1. - steep) * smoothstep(.7, .9, ng.y);
    sh = mix(sh, vec3(.78, .80, .82) * (.8 + .35 * n4), left * (.55 + .45 * n4));
    float w = smoothstep(-.34, -.20 + (n3 - .5) * .1, o); c = mix(c, sh, w);
    n = normalize(mix(n, ng + vec3(m3 - .5, 0., fbm(p * .13 + .61) - .5) * .4, smoothstep(.9, 1.5, o)));
  }
  vec3 lamps = tun > 0. ? lamp(vW, n, vL0) + lamp(vW, n, vL1) : vec3(0.);
  // ice: milky, blue in its depth, and the sky lies on it
  vec3 v = normalize(vW - uCam); float fr = pow(1. - max(-v.y, 0.), 4.);
  c = mix(c, c * vec3(.55, .57, .62), smoothstep(.24, .46, gi) * (1. - ice));                                  // around it the tar is wet and dark
  vec3 ic = mix(c * .55 + vec3(.16, .19, .22), mix(vec3(.50, .56, .62), vec3(.66, .71, .76), n2), smoothstep(.15, .75, ice));   // thin, the tar shows through; thick, grey and blue
  ic = mix(ic, mix(vec3(.62, .63, .63), vec3(.80, .83, .86), smoothstep(.3, .7, n2 * .5 + n3 * .5)) * (.9 + .2 * n4), crust * .9);                                        // old snow frozen onto its middle
  c = mix(c, ic, smoothstep(0., .3, ice));
  vec3 col = shade(c, n, 1., day, lamps);
  vec3 sky = lin(textureLod(uPano, panoUV(vec3(v.x, max(-v.y, .03), v.z)), 0.).rgb) * day;
  col = mix(col, sky, fr * (.10 + .55 * ice * (1. - .85 * crust)) * step(o, 0.));
  gl_FragColor = vec4(air(col, vW, smoothstep(.25, 1., day)), 1.);
}`,Hm=ht+`
attribute vec3 aSD; attribute vec2 aT; attribute vec3 aL0, aL1;
varying vec3 vW, vN, vSD, vL0, vL1; varying vec2 vT;
void main() { vW = position; vN = normal; vSD = aSD; vT = aT; vL0 = aL0; vL1 = aL1; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,ob=ht+ko+`
uniform sampler2D tRock;
varying vec3 vW, vN, vSD, vL0, vL1; varying vec2 vT;
void main() {
  float s = vSD.x, u = vSD.y, D = distance(vW, uCam), day = vT.x, kind = vT.y;   // u: metres round the ring; kind 0 rock, 1 concrete, 2 a lamp
  vec2 q = vec2(s, u);
  if (kind > 1.5) { gl_FragColor = vec4(uLampC * 16., 0.); return; }
  float n1 = fbm(q * .045), n2 = fbm(q * .31 + .2), n3 = D < 50. ? fbm(q * 1.7) : .5;
  if (kind < -.5) {
    // the rock a mouth is cut into: the slate of the land around it
    vec3 nf = normalize(vN), rk = slate(tRock, vW, abs(nf), D, fbm(vW.xz * .0031), fbm(vW.xz * .021 + .37));
    vec3 nn = normalize(nf + (vec3(n2, n3, fbm(q * .31 + .7)) - .5) * .7 + (rk - .2) * .6);
    gl_FragColor = vec4(air(shade(rk, nn, 1., 1., vec3(0.)), vW, 1.), 0.); return;
  }
  vec3 tex = texture(tRock, q * .2).rgb;
  vec3 rock = tex * mix(vec3(1.5), vec3(2.3), smoothstep(.3, .75, n1 * .45 + n2 * .55)) * (.85 + .3 * n3);   // dustier and paler than the slate outside
  rock = mix(rock, vec3(.30, .26, .22), smoothstep(.55, .8, fbm(q * vec2(.6, .05) + .7)) * .5);                       // where water runs down, the rock rusts
  vec3 conc = vec3(.50, .50, .49) * (.86 + .2 * n2 + .1 * n3) * mix(1., .78, smoothstep(.6, .8, fbm(q * vec2(.05, .9))));
  vec3 c = mix(rock, conc, sat(kind));
  vec3 n = normalize(vN + (vec3(n2, n3, fbm(q * .31 + .7)) - .5) * (kind > .5 ? .12 : .9) + (tex - .2) * (kind > .5 ? 0. : .9));
  vec3 col = shade(c, n, 1., day * (.55 + .45 * sat(kind)), lamp(vW, n, vL0) + lamp(vW, n, vL1));
  gl_FragColor = vec4(air(col, vW, smoothstep(.6, 1., day) * sat(kind)), 0.);
}`,lb=ht+`
attribute vec4 aI, aJ; attribute vec2 aK;   // foot and height | its picture (x, y, w, h) | width, a number of its own
varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.x, position.y * aI.w);
  q.x += (sin(uTime * 1.3 + aK.y * 40.) * .6 + sin(uTime * 3.1 + aK.y * 90.) * .4) * .004 * q.y * q.y / max(aI.w, 1.) * 8.;
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x);
  vW = w; float u = fract(aK.y * 7.3) < .5 ? position.x + .5 : .5 - position.x; vUv = aJ.xy + vec2(u, 1. - position.y) * aJ.zw; vFade = smoothstep(1.5, 4., D); vTone = .78 + .3 * fract(aK.y * 13.1);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,cb=ht+Qs+ko+`
uniform sampler2D tTree; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() { vec4 t = texture(tTree, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard;
  vec3 c = lin(t.rgb * vTone * .8); gl_FragColor = vec4(air(c, vW, 1.), 0.); }`,ub=ht+ko+`
varying vec3 vW, vN, vSD, vL0, vL1; varying vec2 vT;
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  float post = vT.y, g = fbm(vec2(vSD.x * .7, vSD.y * 9.));
  vec3 c = mix(vec3(.50, .52, .53) * (.86 + .28 * g) * (.82 + .3 * smoothstep(-.2, .7, n.y)), vec3(.27, .235, .20) * (.8 + .4 * g), post);
  gl_FragColor = vec4(air(shade(c, n, 1., 1., vec3(0.)), vW, 1.), 0.);
}`,Ir=(i,e)=>{let t=i*374761393+e*668265263|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967295},wa=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Ir(t,n)*(1-a)+Ir(t+1,n)*a)*(1-o)+(Ir(t,n+1)*(1-a)+Ir(t+1,n+1)*a)*o};function Wm(i,e,{tar:t,rock:n,moss:s,grass:r,trees:a}){let{m:o,arr:l,raw:c,inT:u,depth:g,half:f,bank:p,lamps:h,L:_}=i.fv,d=i.scenes[0],m=new xn,{near:x,mid:b,far:M}=o,S=new Y,T=new Y,v=Float32Array.from(l("hn",Uint16Array),V=>V*.02),y=Float32Array.from(l("hm",Uint16Array),V=>V*.02),A=Float32Array.from(l("hf",Uint16Array),V=>V*.04),E=l("cn",Uint8Array),I=l("cm",Uint8Array),R=x.w,w=x.h,P=x.st,F=(V,$,pe)=>{let de=new dn(V,$,pe,$n,ln);return de.minFilter=de.magFilter=St,de.needsUpdate=!0,de},B=Math.ceil(R/4),O=Math.ceil(w/4),z=new Float32Array(B*O).fill(255);for(let V=0;V<=_;V+=6){if(u[V]&&g[V]>20)continue;let $=(U(V)-x.x0)/(P*4),pe=(J(V)-x.z0)/(P*4);for(let de=Math.max(0,Math.floor(pe)-21);de<=Math.min(O-1,Math.ceil(pe)+21);de++)for(let ne=Math.max(0,Math.floor($)-21);ne<=Math.min(B-1,Math.ceil($)+21);ne++){let se=Math.hypot(ne-$,de-pe)*P*4,ue=de*B+ne;se<z[ue]&&(z[ue]=se)}}function U(V){return Nn(d.px,V)}function J(V){return Nn(d.pz,V)}let N=(V,$,pe,de,ne,se)=>{let ue=new Uint8Array($*pe*4);for(let D=0;D<pe;D++)for(let Q=0;Q<$;Q++){let ce=D*$+Q,xe=(V[D*$+Math.min(Q+1,$-1)]-V[D*$+Math.max(Q-1,0)])/(2*de),Se=(V[Math.min(D+1,pe-1)*$+Q]-V[Math.max(D-1,0)*$+Q])/(2*de),me=1/Math.hypot(xe,1,Se);ue[ce*4]=Math.round((-xe*me*.5+.5)*255),ue[ce*4+1]=Math.round((-Se*me*.5+.5)*255),ue[ce*4+2]=ne?ne[ce]:0,ue[ce*4+3]=se?se(Q,D):255}let Re=new dn(ue,$,pe,Sn,_n);return Re.minFilter=Re.magFilter=It,Re.needsUpdate=!0,Re},ie=(V,$)=>{let pe=Math.min(V/4,B-1.001),de=Math.min($/4,O-1.001),ne=pe|0,se=de|0,ue=pe-ne,Re=de-se;return Math.min(255,(z[se*B+ne]*(1-ue)+z[se*B+ne+1]*ue)*(1-Re)+(z[(se+1)*B+ne]*(1-ue)+z[(se+1)*B+ne+1]*ue)*Re)},Z=new Float32Array(R*w).fill(60),X=new Float32Array(R*w),he=new Float32Array(R*w).fill(-30),H=new Float32Array(R*w),ee=new Float32Array(R*w).fill(1e9),oe=26,ve=Math.ceil(oe/P),Ce=o.tun.map(V=>({a:Math.max(0,Math.ceil(V.s0)-(V.s0>1?1:0)),b:Math.min(_,Math.floor(V.s1)+1),t:V})),we=V=>{let $=-30;for(let{a:pe,b:de}of Ce){if(V>=pe&&V<=de)return Math.min(pe>0?V-pe:1e4,de-V,60);$=Math.max($,-Math.min(pe>0?Math.abs(V-pe):1e4,Math.abs(V-de)))}return $};for(let V=0;V<=_*2;V++){let $=V/2,pe=we($),de=5*Ze(3.5,30,pe);if(pe>41)continue;let ne=Ie((12-Math.abs(pe))/8,0,1),se=d.path($),ue=Math.cos(se.th),Re=Math.sin(se.th),D=Nn(f,$),Q=Nn(p,$),ce=(se.x-x.x0)/P,xe=(se.z-x.z0)/P;for(let Se=Math.max(0,Math.floor(xe)-ve);Se<=Math.min(w-1,Math.ceil(xe)+ve);Se++)for(let me=Math.max(0,Math.floor(ce)-ve);me<=Math.min(R-1,Math.ceil(ce)+ve);me++){let Te=(me-ce)*P,_e=(Se-xe)*P,He=Math.hypot(Te,_e);if(He>oe)continue;let Ae=Se*R+me,Pe=se.y+Q*Ie(Te*ue+_e*Re,-D-.9,D+.9),Oe=He+1.5*Math.abs(v[Ae]-Pe-de);Oe<ee[Ae]&&(ee[Ae]=Oe,Z[Ae]=He-D,X[Ae]=Pe-v[Ae],he[Ae]=pe,H[Ae]=ne)}}let K=new Uint16Array(R*w*4),fe=es.toHalfFloat;for(let V=0;V<R*w;V++)K[V*4]=fe(Ie(Z[V],-8,60)),K[V*4+1]=fe(Ie(X[V],-200,200)),K[V*4+2]=fe(he[V]),K[V*4+3]=fe(H[V]);let q=new dn(K,R,w,Sn,en);q.minFilter=q.magFilter=St,q.needsUpdate=!0;let G=(V,$,pe,de,ne)=>{let se=Ie(de,0,$-1.001),ue=Ie(ne,0,pe-1.001),Re=se|0,D=ue|0,Q=se-Re,ce=ue-D;return(V[D*$+Re]*(1-Q)+V[D*$+Re+1]*Q)*(1-ce)+(V[(D+1)*$+Re]*(1-Q)+V[(D+1)*$+Re+1]*Q)*ce},j=(V,$,pe=!1)=>{let de=(V-x.x0)/P,ne=($-x.z0)/P,se=G(v,R,w,de,ne),ue=G(Z,R,w,de,ne),Re=se+G(X,R,w,de,ne),D=pe?1:1-Ze(.6,2.6,G(he,R,w,de,ne));return se+(Ie(se,Re-.35-Math.max(ue-.9,0)*1.3,Re-.35+Math.max(ue-1-G(H,R,w,de,ne),0)*2.4)-se)*D},re=(V,$)=>G(v,R,w,(V-x.x0)/P,($-x.z0)/P),ae={...e,tHn:cn(F(v,R,w)),tHm:cn(F(y,b.w,b.h)),tHf:cn(F(A,M.w,M.h)),tCo:cn(q),uGn:cn(new $e(x.x0,x.z0,1/x.st,0)),uGm:cn(new $e(b.x0,b.z0,1/b.st,0)),uGf:cn(new $e(M.x0,M.z0,1/M.st,0)),tNn:cn(N(v,R,w,P,E,ie)),tNm:cn(N(y,b.w,b.h,b.st,I)),tNf:cn(N(A,M.w,M.h,M.st)),uLake:cn(o.lake),tKaya:cn(n),tYosun:cn(s),tOt:cn(r),uLampC:cn(new Y(.86,.93,1).multiplyScalar(.95))},Ee=mn?64:128,Fe=mn?2:1,ke=mn?8:9,Be=new wt;{let V=new Float32Array((Ee+1)*(Ee+1)*3),$=new Uint32Array(Ee*Ee*6);for(let pe=0,de=0;pe<=Ee;pe++)for(let ne=0;ne<=Ee;ne++,de+=3)V[de]=ne,V[de+2]=pe;for(let pe=0,de=0;pe<Ee;pe++)for(let ne=0;ne<Ee;ne++,de+=6){let se=pe*(Ee+1)+ne,ue=se+Ee+1;$.set([se,ue+1,se+1,se,ue,ue+1],de)}Be.setAttribute("position",new vt(V,3)),Be.setIndex(new vt($,1))}let Je=[];for(let V=0;V<ke;V++){let $={...ae,uLv:cn(new $e),uIn:cn(new $e(0,0,-1,-1)),uMorph:cn(new Ue(Ee>100?.72:.66,Ee>100?.92:.86))},pe=new xt(Be,new ut({vertexShader:ib,fragmentShader:sb,uniforms:$}));pe.frustumCulled=!1,pe.renderOrder=.1+V*.01,Je.push({c:Fe<<V,u:$}),m.add(pe)}let W=Array.from(h,V=>d.at(V,0,Qn.lamp,new Y)),Qe=new Y(0,-1e5,0),De=V=>{let $=0;for(;$<h.length&&h[$]<=V;)$++;let pe=$>0&&u[Ie(Math.round(h[$-1]),0,_)]&&V-h[$-1]<60?W[$-1]:Qe,de=$<h.length&&h[$]-V<60?W[$]:Qe;return[pe,de]},it=V=>u[V]?Math.exp(-g[V]/wf):1;{let V=[0,.9,1.7,2.6,3.6,4.8,6,6.5],$=V.length*2+1,pe=new Float32Array((_+1)*$*3),de=new Float32Array((_+1)*$*3),ne=new Float32Array((_+1)*$*2),se=new Float32Array((_+1)*$*3),ue=new Float32Array((_+1)*$*3),Re=new Uint32Array(_*($-1)*6);for(let _e=0;_e<=_;_e++){let He=f[_e],[Ae,Pe]=De(_e);for(let Oe=0;Oe<$;Oe++){let je=_e*$+Oe,At=Math.abs(Oe-V.length),rt=At?V[At-1]:-He,bt=Math.sign(Oe-V.length)*(He+(u[_e]?Math.min(rt,Qn.wall+.05+rt*.01):rt));if(d.at(_e,bt,0,S),u[_e])rt>.9&&(S.y-=.1*rt);else if(rt>.9){S.y=j(S.x,S.z,!0)-(rt>6.2?1.6:0);let kt=S.y-d.at(_e,bt,0,T).y,Ht=(wa(_e*.31,Oe*1.9)-.5)*.8*Ze(.8,2.4,kt)*(1-Ze(3.6,6,rt));S.x+=Math.sign(bt)*Math.cos(d.th[_e])*Ht,S.z+=Math.sign(bt)*Math.sin(d.th[_e])*Ht}pe.set([S.x,S.y,S.z],je*3),de.set([_e,bt,He],je*3),ne.set([it(_e),u[_e]?1:0],je*2),se.set([Ae.x,Ae.y,Ae.z],je*3),ue.set([Pe.x,Pe.y,Pe.z],je*3)}if(_e<_)for(let Oe=0;Oe<$-1;Oe++){if(u[_e]!==u[_e+1]&&(Oe<V.length-2||Oe>V.length+1))continue;let je=_e*$+Oe,At=je+$;Re.set([je,je+1,At+1,je,At+1,At],(_e*($-1)+Oe)*6)}}let D=new wt;D.setAttribute("position",new vt(pe,3)),D.setAttribute("aSD",new vt(de,3)),D.setAttribute("aT",new vt(ne,2)),D.setAttribute("aL0",new vt(se,3)),D.setAttribute("aL1",new vt(ue,3)),D.setIndex(new vt(Re,1));let[Q,ce,xe,Se]=o.grip,me=new dn(l("grip",Uint8Array),ce,Q,$n,_n);me.minFilter=me.magFilter=It,me.needsUpdate=!0;let Te=new xt(D,new ut({vertexShader:rb,fragmentShader:ab,uniforms:{...ae,tGrip:cn(me),tTar:cn(t),uGrip:cn(new Ue(1/xe,Se))},side:Zt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));Te.frustumCulled=!1,Te.renderOrder=.3,m.add(Te)}let Ne=[],pt=(V,$,pe,de,ne)=>{let se=new wt;se.setAttribute("position",new mt(V.pos,3)),se.setAttribute("aSD",new mt(V.sd,3)),se.setAttribute("aT",new mt(V.tt,2)),se.setAttribute("aL0",new mt(V.l0,3)),se.setAttribute("aL1",new mt(V.l1,3)),se.setIndex(V.idx),se.computeVertexNormals();let ue=new xt(se,new ut({vertexShader:$,fragmentShader:pe,uniforms:de,side:Zt}));return ue.frustumCulled=!1,ue.renderOrder=ne,m.add(ue),ue},Ve=()=>({pos:[],sd:[],tt:[],l0:[],l1:[],idx:[]}),Xe=(V,$,pe,de,ne,se,ue,Re,D,Q=0)=>{let ce=d.path($),xe=V.pos.length/3,Se=d.at($,pe,de,new Y),me=ce.th+Q,Te=Math.sin(me),_e=-Math.cos(me),He=Math.cos(me),Ae=Math.sin(me),[Pe,Oe]=De($);for(let je=0;je<8;je++){let At=je&1?ne:-ne,rt=je&2?se:-se,bt=je&4?ue:-ue;V.pos.push(Se.x+Te*At+He*rt,Se.y+bt,Se.z+_e*At+Ae*rt),V.sd.push(...Re),V.tt.push(...D),V.l0.push(Pe.x,Pe.y,Pe.z),V.l1.push(Oe.x,Oe.y,Oe.z)}for(let je of[0,1,3,0,3,2,4,6,7,4,7,5,0,4,5,0,5,1,2,3,7,2,7,6,0,2,6,0,6,4,1,5,7,1,7,3])V.idx.push(xe+je)};for(let V of o.tun){let $=Math.max(0,Math.ceil(V.s0)-(V.s0>1?1:0)),pe=Math.min(_,Math.floor(V.s1)+1),de=17,ne=Ve();for(let ue=$;ue<=pe;ue++){let Re=d.path(ue),D=Math.cos(Re.th),Q=Math.sin(Re.th),ce=Math.max(0,Math.min(V.s0>1?ue-V.s0:1e4,V.s1-ue)),xe=Ze(4.5,8,ce),Se=f[ue]+Qn.wall+xe*(.12+.3*(wa(ue*.07,3.3)-.5)),me=Qn.crown+xe*(.1+.45*(wa(ue*.06,9.1)-.5)),Te=Qn.spring,[_e,He]=De(ue);for(let Ae=0;Ae<de;Ae++){let Pe,Oe;if(Ae<2)Pe=-Se,Oe=Ae?1.1:-.45;else if(Ae>de-3)Pe=Se,Oe=Ae===de-1?-.45:1.1;else{let kt=Math.PI*(1-(Ae-2)/(de-5));Pe=Se*Math.cos(kt),Oe=Te+(me-Te)*Math.sin(kt)}let je=xe*((wa(ue*.21,Ae*.9)-.5)*.6+(wa(ue*.09+7,Ae*.5)-.5)*.5),At=Math.max(Oe-Te,0),rt=Math.hypot(Pe,At)||1,bt=(ue-$)*de+Ae;Oe+=At/rt*je,Pe+=Pe/rt*je,ne.pos.push(Re.x+Pe*D,Re.y+Nn(p,ue)*Ie(Pe,-f[ue]-.9,f[ue]+.9)+Oe,Re.z+Pe*Q),ne.sd.push(ue,Ae*.72,0),ne.tt.push(Math.exp(-ce/wf),1-xe),ne.l0.push(_e.x,_e.y,_e.z),ne.l1.push(He.x,He.y,He.z),ue<pe&&Ae<de-1&&ne.idx.push(bt,bt+de,bt+de+1,bt,bt+de+1,bt+1)}}for(let[ue,Re]of[[$,1],[pe,-1]]){if(ue<2)continue;let D=(xe,Se)=>{let me=d.path(xe),Te=Math.cos(me.th),_e=Math.sin(me.th),He=f[xe]+Qn.wall+Se,Ae=ne.pos.length/3,[Pe,Oe]=De(xe);for(let je=0;je<de;je++){let At,rt;if(je<2)At=-He,rt=je?1.1:-.45;else if(je>de-3)At=He,rt=je===de-1?-.45:1.1;else{let bt=Math.PI*(1-(je-2)/(de-5));At=He*Math.cos(bt),rt=Qn.spring+(Qn.crown+Se-Qn.spring)*Math.sin(bt)}ne.pos.push(me.x+At*Te,me.y+Nn(p,xe)*Ie(At,-f[xe]-.9,f[xe]+.9)+rt,me.z+At*_e),ne.sd.push(xe,je*.72,0),ne.tt.push(1,1),ne.l0.push(Pe.x,Pe.y,Pe.z),ne.l1.push(Oe.x,Oe.y,Oe.z)}return Ae},Q=[D(ue,0),D(ue,.42)];for(let xe=0;xe<de-1;xe++)ne.idx.push(Q[0]+xe,Q[1]+xe,Q[1]+xe+1,Q[0]+xe,Q[1]+xe+1,Q[0]+xe+1);let ce=D(ue,.42);for(let xe=1;xe<=9;xe++){let Se=D(ue+Re*xe,.42);for(let me=0;me<de-1;me++)ne.idx.push(ce+me,Se+me,Se+me+1,ce+me,Se+me+1,ce+me+1);ce=Se}}for(let[ue,Re]of[[$,1],[pe,-1]]){if(ue<2)continue;let D=d.path(ue),Q=Math.cos(D.th),ce=Math.sin(D.th),xe=Math.sin(D.th)*Re,Se=-Math.cos(D.th)*Re,me=f[ue],Te=me+Qn.wall+.42,_e=Nn(p,ue),He=[],Ae=6,[Pe,Oe]=De(ue);for(let rt=0;rt<=16;rt++)He.push([-Te+2*Te*rt/16,1]);for(let rt of[-1,1]){He.push([rt*Te,0]);for(let bt of[1.7,2.6,3.6,4.8,6])He.push([rt*(me+bt),0]);for(let bt=7;bt<=20;bt++)He.push([rt*(me+bt),0])}He.sort((rt,bt)=>rt[0]-bt[0]||(rt[0]<0?rt[1]-bt[1]:bt[1]-rt[1]));let je=ne.pos.length/3,At=He.map(([rt,bt])=>{let kt=D.x+rt*Q,Ht=D.z+rt*ce,Wi=j(kt,Ht,!0),vi=bt?1:Ze(.15,1.5,re(kt,Ht)-Wi),xi=bt?D.y+_e*Ie(rt,-me-.9,me+.9)+Qn.spring+(Qn.crown+.42-Qn.spring)*Math.sqrt(Math.max(0,1-(rt/Te)**2)):Wi,ur=Math.max(xi,xi+(re(kt+xe*2.8,Ht+Se*2.8)-xi)*vi),qi=ur-xi;for(let Ci=0;Ci<=Ae;Ci++){let fs=Ci/Ae,ds=xi+qi*fs,Li=1.4*fs*Ze(0,2,qi)-(wa(rt*.4+ue*.37,ds*.4)-.5)*.8*Math.sin(Math.PI*fs)*Ze(.5,3,qi);ne.pos.push(kt+xe*Li,ds,Ht+Se*Li),ne.sd.push(ue,rt,0),ne.tt.push(1,-1),ne.l0.push(Pe.x,Pe.y,Pe.z),ne.l1.push(Oe.x,Oe.y,Oe.z)}return qi});for(let rt=0;rt<He.length-1;rt++)if(!(At[rt]<.02&&At[rt+1]<.02))for(let bt=0;bt<Ae;bt++){let kt=je+rt*(Ae+1)+bt,Ht=kt+Ae+1;Re>0?ne.idx.push(kt,Ht,Ht+1,kt,Ht+1,kt+1):ne.idx.push(kt,Ht+1,Ht,kt,kt+1,Ht+1)}}for(let ue of h)ue>V.s0+1&&ue<V.s1-1&&Xe(ne,ue,0,Qn.lamp+.16,.55,.09,.05,[ue,0,0],[0,2]);let se=[];for(let ue=$;ue<=pe;ue+=40)se.push(d.px[ue],d.pz[ue]);se.push(d.px[pe],d.pz[pe]),Ne.push({mesh:pt(ne,Hm,ob,{...ae,tRock:cn(n)},.05),a:$,b:pe,at:se})}{let V=Ve();for(let[$,pe]of o.rails){let de=new Float32Array(c,$,pe*2),ne=[[0,.47],[-.07,.55],[-.02,.62],[-.07,.69],[0,.77]],se=0,ue=0;for(let Re=0;Re<pe;Re++){let D=de[Re*2],Q=de[Re*2+1];if(u[Ie(Math.round(D),0,_)]){se=0;continue}if(Math.abs(Q)>f[Ie(Math.round(D),0,_)]+2.6){se=0;continue}Re&&Math.abs(D-de[Re*2-2])>6&&(se=0);let ce=V.pos.length/3,xe=Math.sign(Q),[Se,me]=De(D);for(let[Te,_e]of ne)d.at(D,Q-xe*Te,_e,S),V.pos.push(S.x,S.y,S.z),V.sd.push(D,_e,0),V.tt.push(1,0),V.l0.push(Se.x,Se.y,Se.z),V.l1.push(me.x,me.y,me.z);if(se)for(let Te=0;Te<4;Te++)V.idx.push(ue+Te,ce+Te,ce+Te+1,ue+Te,ce+Te+1,ue+Te+1);ue=ce,se++,Re%2===0&&Xe(V,D,Q+xe*.07,.3,.06,.06,.42,[D,0,0],[1,1])}}pt(V,Hm,ub,ae,.4)}let k=cn(0);{let V=l("trees"),$=V.length/4,pe=new Float32Array($*4),de=new Float32Array($*4),ne=new Float32Array($*2);for(let Re=0;Re<$;Re++){let D=V[Re*4],Q=V[Re*4+2],ce=Ir(Re,17),xe=Math.min(V[Re*4+3],21)*(.92+.3*Ir(Re,5)),Se=ce<.05?7:xe<4.5?5:xe<8.5?[3,4,6,4][ce*97&3]:[0,1,2,6][ce*131&3],me=[.95,.9,.86,.7,.62,.42,.8,.74][Se],Te=xe/me;pe.set([D,j(D,Q)-.12,Q,Te],Re*4),de.set([(Se&3)/4,Se>>2?.5:0,.25,.5],Re*4),ne.set([Te*.5,Ir(Re,3)],Re*2)}let se=new Es;se.setAttribute("position",new vt(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),se.setIndex([0,1,2,0,2,3]),se.setAttribute("aI",new ti(pe,4)),se.setAttribute("aJ",new ti(de,4)),se.setAttribute("aK",new ti(ne,2)),se.instanceCount=$;let ue=new xt(se,new ut({vertexShader:lb,fragmentShader:cb,uniforms:{...ae,tTree:cn(a),uFrame:k},side:Zt}));ue.frustumCulled=!1,ue.renderOrder=.5,m.add(ue)}let C=1,le=new Y(1,1,1);return{scenes:[{group:m,mats:[],update(){}}],groundAt:j,late(V,$,pe,de){let ne=V.position.x,se=V.position.z;Je.forEach((xe,Se)=>{let me=2*xe.c;if(xe.u.uLv.value.set(xe.c,Math.floor(ne/me)*me,Math.floor(se/me)*me,Ee/2),Se){let Te=Je[Se-1].u.uLv.value,_e=Ee/2*Te.x;xe.u.uIn.value.set(Te.y-_e,Te.z-_e,Te.y+_e,Te.z+_e)}});for(let xe of Ne){let Se=1e9;for(let me=0;me<xe.at.length;me+=2)Se=Math.min(Se,Math.hypot(xe.at[me]-ne,xe.at[me+1]-se));xe.mesh.visible=Se<1500}k.value=(k.value+1)%1024;let ue=i.fv.dayAt($-3+pe*.35),Re=1/Ie(ue+.12,.12,1);C+=(Re-C)*Math.min(1,de*(Re>C?1.1:2.6));let D=i.fv.dayAt($),Q=i.fv.lampAt($),ce=ae.uLampC.value;return le.set(D+ce.x*Q*1.6,D+ce.y*Q*1.6,D+ce.z*Q*1.6),{expo:C,dim:le}}}}var Sf=`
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
`,vu=(i,e)=>{let t=s=>({value:new $e(...s)}),n=i.yan;return{tSide:{value:e.light},tSideC:{value:e.colour},uSG:t(n.g),uSCG:t(i.rnk.g),uSide:t([n.left,n.w,n.d0,0]),uSideR:{value:new Ue(n.dl,n.dr)},uLast:t([i.yol.n-1,i.yrn.n-1,n.n-1,i.rnk.n-1])}},qm=(i,e,t)=>i+e+Sf+`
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
}`,hb=ht+`uniform vec3 uEye; uniform vec4 uWin; varying vec2 vF; varying vec3 vW, vN, vO; void main() { vO = position; vec3 v = position - uEye; float az = degrees(atan(v.x, -v.z)), el = degrees(atan(v.y, length(v.xz)));
  vF = vec2((az - uWin.x) / (uWin.y - uWin.x), (uWin.w - el) / (uWin.w - uWin.z)); vW = warpP(position); vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,fb=ht+`uniform sampler2D tFar, tCliff; uniform vec4 uCl0[3]; varying vec2 vF; varying vec3 vW, vN, vO;
void main() {
  vec3 R = texture(tFar, clamp(vF, vec2(.001, .004), vec2(.999, .996))).rgb, c = R * R * 1.7; float o = max(max(-vF.x, vF.x - 1.) * 30., 0.);
  if (o > 0.) { // land the strip does not hold: dark rock in layers, snow on its ledges, grass lower down
    vec3 n = normalize(vN); float g = fbm(vO.xz * .004), r = fbm(vO.xz * .031), e = N2(vec2(vO.y * .021, g * .6)).g, k = .55 + 1.1 * max(dot(n, uSun), 0.);
    vec3 l = mix(vec3(.13, .115, .10) * (.5 + e), vec3(.80, .84, .82), smoothstep(.45, .68, e * .55 + r * .35 + n.y * .18)); l = mix(vec3(.52, .37, .17) * (.7 + .6 * r), l, smoothstep(60., 130., vO.y + (g - .5) * 90.)); c = mix(c, l * k, min(o, 1.)); }
  // the cliffs above the road's end: a frame of the film, thrown back from where it was taken
  vec4 w = vec4(vO, 1.); vec3 q = vec3(dot(uCl0[0], w), dot(uCl0[1], w), dot(uCl0[2], w));
  if (q.z > 250.) { vec2 u = q.xy / q.z; float f = smoothstep(-.02, .03, u.x) * smoothstep(1., .90, u.x) * smoothstep(-.03, .01, u.y) * smoothstep(1., .93, u.y); if (f > 0.) { vec3 K = texture(tCliff, clamp(u, vec2(.002), vec2(.998))).rgb; c = mix(c, K * K * 1.7, f); } }
  gl_FragColor = vec4(c, 1.); }`,db=ht+`uniform sampler2D tFar, tShore; uniform vec4 uWin, uShoreBox; uniform vec2 uWindW; varying vec3 vW;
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
  c = mix(c, film * (1. + dot(sl, vec2(1.)) * 1.6), smoothstep(-2.6, -.7, el)); gl_FragColor = vec4(c, 1.); }`,er=160;function Xm(i,e){let t=e.cols,n=t.length,s=[];for(let d=0;d<i.n;d+=2){let m=i.s0+d*i.step,x=i.path(m);for(let b=1;b<n;b++){if(t[b]<12)continue;let M=i.yr[d]+i.rel[d*n+b-1]-e.sea-.25,S=i.yr[d]+i.rel[d*n+b]-e.sea-.25;if(S<0){let T=M>0?t[b-1]+(t[b]-t[b-1])*M/(M-S):t[b];s.push(x.x+T*Math.cos(x.th),x.z+T*Math.sin(x.th));break}}}if(s.length<4)return{tex:new dn(new Uint16Array([es.toHalfFloat(er)]),1,1,$n,en),box:new $e(0,0,0,0)};let r=1e9,a=-1e9,o=1e9,l=-1e9;for(let d=0;d<s.length;d+=2)r=Math.min(r,s[d]),a=Math.max(a,s[d]),o=Math.min(o,s[d+1]),l=Math.max(l,s[d+1]);r-=er+12,o-=er+12;let c=3,u=Math.ceil((a+er+12-r)/c),g=Math.ceil((l+er+12-o)/c),f=new Float32Array(u*g).fill(er*er),p=Math.ceil(er/c);for(let d=0;d+3<s.length;d+=2){let m=s[d],x=s[d+1],b=s[d+2]-m,M=s[d+3]-x,S=b*b+M*M;if(S>3600)continue;let T=Math.round((m+b/2-r)/c),v=Math.round((x+M/2-o)/c);for(let y=Math.max(v-p,0);y<=Math.min(v+p,g-1);y++)for(let A=Math.max(T-p,0);A<=Math.min(T+p,u-1);A++){let E=r+(A+.5)*c-m,I=o+(y+.5)*c-x,R=Math.min(Math.max((E*b+I*M)/(S||1),0),1),w=E-b*R,P=I-M*R,F=w*w+P*P;F<f[y*u+A]&&(f[y*u+A]=F)}}let h=new Uint16Array(u*g);for(let d=0;d<h.length;d++)h[d]=es.toHalfFloat(Math.sqrt(f[d]));let _=new dn(h,u,g,$n,en);return _.minFilter=_.magFilter=It,_.needsUpdate=!0,{tex:_,box:new $e(r,o,1/(u*c),1/(g*c))}}function Ym(i,e,t,n,s,r){return new xt(e,new ut({vertexShader:hb,fragmentShader:fb,side:Zt,uniforms:{...i,tFar:{value:t},tCliff:{value:n},uCl0:{value:[0,4,8].map(o=>new $e(...r.slice(o,o+4)))},uEye:{value:new Y(...s.eye)},uWin:{value:new $e(...s.win)}}}))}function Km(i,e,t,n,[s,r],a,o){let l=[],u=[],g=[];for(let p=40;p<23e3;p*=1.12)l.push(p);l.forEach(p=>{for(let h=0;h<=180;h++){let _=h/180*Math.PI*2;u.push(s+p*Math.sin(_),n-p*p/2/74e5,r-p*Math.cos(_))}});for(let p=0;p<l.length-1;p++)for(let h=0;h<180;h++){let _=p*181+h,d=_+180+1;g.push(_,_+1,d,_+1,d+1,d)}let f=new wt;return f.setAttribute("position",new mt(u,3)),f.setIndex(g),new xt(f,new ut({vertexShader:ht+"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:db,side:Zt,uniforms:{...i,tFar:{value:e},uWin:{value:new $e(...t.win)},tShore:{value:a.tex},uShoreBox:{value:a.box},uWindW:{value:o}}}))}var{LIMIT:Oo,START:qn,FINISH:si,JOINS:Cs}=Le,Ls=3,Vi=1.75,Ef=9.5,Jm=.075,xu=1.6,Sa=Le.hold,yu=i=>Sa?Math.sqrt(Sa[0]*.9/(.88*Math.max(Math.abs(i),1e-4))):99,zo=i=>"best."+(Ls>2?Ls+".":"")+i,tr=i=>{let e=0;for(;e<Cs.length&&i>=Cs[e];)e++;return e},Zm={s:qn,d:.55,v:0,psi:0,phi:0,steer:0,time:Oo,tuck:0,push:0,ph:0,brake:0,fall:0,slip:0,vib:0,inv:0,falls:0,snow:0,wasSnow:0,deep:0,gust:0,gustSoon:0,grade:Jm,windV:0,wob:0,over:0,bend:0,bendV:0,shake:0,snowT:0,runT:0,vmax:0};function $m(i,e){let t={...Zm,mode:"load",t:0,roll:0,fdir:1,stand:1,count:0},n={l:0,r:0,u:0,d:0},s=4.9;function r(p){t.inv>0||t.fall>0||(t.fall=1e-4,t.fdir=p||1,t.falls++,t.shake=.35,e.thud(),e.spray(46,2.6))}function a(p,h,_){if(t.fall+=p/Vi,t.v=Math.max(0,t.v-8.5*p),t.s+=t.v*p,t.d=zt(t.d,Ie(t.d,h+.5,_-.5),Math.min(1,p*2.2)),t.phi*=1-p*3,t.psi*=1-p*3,Math.random()<t.v*p*5&&e.spray(2,1.2),t.fall<1)return;t.fall=0,t.inv=1.4,t.v=3.2,t.psi=t.phi=t.slip=0;let d=0,m=9;for(let x=h+.5;x<_-.4;x+=.15){let b=i.snowAt(t.s+3,x)+i.snowAt(t.s+8,x)+Math.abs(x-t.d)*.25;b<m&&(m=b,d=x)}t.d=zt(t.d,d,.8)}let o=(p,h)=>Ie(Le.wind(h,Ze),0,1.2)*Ze(.25,.85,.5+.5*Math.sin(p*.95+1.2)*Math.sin(p*.37+.4));function l(p){let h=i.scenes[tr(t.s-s)],_=t.mode==="run";t.t+=p,_&&(t.time-=p,t.runT+=p),t.inv>0&&(t.inv-=p);let[d,m]=i.edges(t.s),x=Math.max(d-t.d,t.d-m),b=t.deep=Ie((x-.12)/.75,0,1);t.snow+=((x>0?1:i.snowAt(t.s,t.d))-t.snow)*Math.min(1,p*14);let M=t.snow;if(t.fall>0){a(p,d,m),_&&c();return}let S=_?n.r-n.l:0;t.steer+=Ie(S-t.steer,-p*5.5,p*5.5);let T=_&&n.u,v=_&&n.d,y=T&&!v&&t.v<Ef;t.brake+=((v&&t.v>.4?1:0)-t.brake)*Math.min(1,p*7),t.push+=((y?1:0)-t.push)*Math.min(1,p*6),t.tuck+=((T&&!y&&!v?1:0)-t.tuck)*Math.min(1,p*4.5),t.push>.05?t.ph+=p*1.28:t.ph=.7;let A=zt(.42,.185,Ie(t.v/14,0,1))*Math.min(1,19/Math.max(t.v,1))**.7*zt(1,2.1,M)*(1-.25*t.tuck),E=t.wob>0?Math.sin(t.t*38)*.05*t.wob:0;if(t.wob=Math.max(0,t.wob-p*1.4),t.phi+=(t.steer*A+E-t.phi)*Math.min(1,p*zt(5.2,3,M)),t.psi+=(t.phi-t.psi)*Math.min(1,p*zt(7.5,1.05,M)*(.35+.65*Math.min(1,9/Math.max(3,t.v)))),t.psi-=h.kappa(t.s)*t.v*p*zt(.12,.85,M),Sa){let F=h.kappa(t.s),B=t.v*t.v*Math.abs(F)*(1-zt(.12,.85,M)),O=zt(Sa[0],Sa[1],M),z=t.over=B/O-1;z>0&&(t.psi-=Math.sign(F)*((B-O)/Math.max(t.v,4))*p,t.v=Math.max(0,t.v-p*(1.5+5*Math.min(z,1.5))),t.shake=Math.max(t.shake,.06*Math.min(1,z)),_&&Math.random()<p*30*Math.min(1,z)&&e.spray(1,0),z>1.1&&t.v>9&&r(-Math.sign(F))),t.bend=0;for(let U=6;U<Math.max(70,t.v*4.5);U+=4){let J=h.kappa(t.s+U),N=yu(J);if(N<26&&t.v*t.v>N*N+2*4.2*Math.max(0,U-t.v*.6)){t.bend=Math.sign(J),t.bendV=Math.min(N,yu(h.kappa(t.s+U+6)),yu(h.kappa(t.s+U+12)));break}}}let I=t.slip;t.slip=t.phi-t.psi,Math.abs(I)>.2&&M<.35&&t.wasSnow>.6&&t.v>9&&(t.wob=Math.min(1.4,Math.abs(I)*4),t.shake=Math.max(t.shake,.12),t.v*=.95,Math.abs(I)>.37&&r(Math.sign(I))),t.wasSnow=zt(t.wasSnow,M,Math.min(1,p*6)),t.gust=o(t.t,t.s),t.gustSoon=Math.max(o(t.t+xu/2,t.s+t.v*xu/2),o(t.t+xu,t.s+t.v*xu)),t.windV+=((_?t.gust*zt(Le.windPush[0],Le.windPush[1],M)*Ze(.4,3.5,t.v):0)-t.windV)*Math.min(1,p*3),t.grade+=(h.fall(t.s)-t.grade)*Math.min(1,p*2.5);let R=Math.sqrt(Ie((t.grade-.012)/(Jm-.012),.12,1.25)),w=(zt(21.5,13,M)+zt(7.5,3,M)*t.tuck)*R*(1-.7*b),P=(w-t.v)*(t.v<w?.075+.05*t.tuck:.42);if(_||(P=t.mode==="end"?-t.v*.55:0),t.push>.3){let F=t.ph%1;F>.06&&F<.56&&(P+=zt(5.6,3,M)*t.push)}if(P-=t.brake*zt(6.8,3,M)*(t.v>.2?1:0)+b*(2.5*Ze(.3,2.5,t.v)+t.v*.75),t.v=Math.max(0,t.v+P*p),_&&t.v<.6&&!T&&!v&&(t.v+=.5*p),t.s+=t.v*Math.cos(t.psi)*p,t.d+=(t.v*Math.sin(t.psi)+t.windV)*p,t.roll+=t.v*p/.037,t.vib=Ie(t.v/18,0,1)*zt(1,.35,M),_&&t.v>t.vmax&&(t.vmax=t.v),b>.62&&t.v>6.5&&r(Math.sign(t.d)),x>1.05&&(t.d+=(t.d>0?-1:1)*(x-1.05),t.psi*=.6,t.v>4&&(t.v*=1-p*3)),_&&(M>.5&&(t.snowT+=p),c()),M>.45&&t.v>4||b>.1||t.brake>.5&&t.v>2){let F=t.v*p*(M*3.2+b*8+t.brake*3+Math.abs(t.slip)*14);e.spray(Math.floor(F)+(Math.random()<F%1?1:0),0)}}function c(){t.s>=si?u(!0):t.time<=0&&u(!1)}function u(p){t.mode="end";let h=p?(t.s-si)/Math.max(1,t.v*Math.cos(t.psi)):0,_=Math.min(Oo,t.runT-h);e.end({ok:p,t:_,falls:t.falls,snow:t.runT?t.snowT/t.runT:0,avg:(Math.min(t.s,si)-qn)/Math.max(1,_)*3.6,top:t.vmax*3.6,left:Math.max(0,si-t.s)})}let g={aim:.4,next:0};function f(){if(n.u=1,n.d=0,Sa){let h=i.scenes[0],_=99;for(let d=0;d<150;d+=3)_=Math.min(_,Math.sqrt(yu(h.kappa(t.s+d))**2*.86+2*4.6*Math.max(0,d-6)));t.v>_?(n.u=0,n.d=1):t.v>_-1.2&&(n.u=0)}if(t.t>g.next){g.next=t.t+.25;let[h,_]=i.edges(t.s+t.v*.8),d=1e9;for(let m=h+.35;m<_-.35;m+=.12){let x=Math.abs(m-t.d)*.35+Math.max(0,.7-(m-h))*2+Math.max(0,.7-(_-m))*2;for(let b of[.35,.7,1.1,1.6])x+=i.snowAt(t.s+t.v*b,m);x<d&&(d=x,g.aim=m)}}let p=g.aim-t.d-Math.sin(t.psi)*t.v*.4;n.r=p>.1?1:0,n.l=p<-.1?1:0}return{G:t,K:n,step:l,demo:f,restart(){Object.assign(t,Zm,{count:3.2,mode:"count"}),g.next=0},release(){n.l=n.r=n.u=n.d=0},setBack(p){s=p}}}var Tf=Le.HOUSES,pb=new Y,mb=new Y;function jm(i,e,t,n=1){let s=Array.from({length:t},()=>new Float64Array(t+1));i.forEach((r,a)=>{let o=r/n,l=[1];for(let c=1;c<t;c++)l.push(l[c-1]*o);for(let c=0;c<t;c++){for(let u=0;u<t;u++)s[c][u]+=l[c]*l[u];s[c][t]+=l[c]*e[a]}});for(let r=0;r<t;r++){let a=r;for(let o=r+1;o<t;o++)Math.abs(s[o][r])>Math.abs(s[a][r])&&(a=o);[s[r],s[a]]=[s[a],s[r]];for(let o=0;o<t;o++)if(o!==r&&s[r][r]){let l=s[o][r]/s[r][r];for(let c=r;c<=t;c++)s[o][c]-=l*s[r][c]}}return s.map((r,a)=>(r[a]?r[t]/r[a]:0)/n**a)}async function Qm(){let i=await Hi(Le.dir+"world.json"),e=await wi(Le.dir+"world.bin"),t=([E,I])=>new Float32Array(e,E,I),n=([E,I])=>new Int16Array(e,E,I),s=([E,I])=>new Int8Array(e,E,I),r=t(i.edge),a=new Uint8Array(e,i.snowData[0],i.snowData[1]),o=i.L,l=E=>(E=Math.abs(E),E>o&&(E=2*o-E),Math.min(Math.max(E,0),o-.3)),c=(E,I)=>{let R=Math.min(Math.max(Math.floor(I),0),E.length-2),w=Math.min(Math.max(I-R,0),1);return E[R]+(E[R+1]-E[R])*w},u=E=>{let I=l(E)/i.edgeStep,R=Math.min(Math.floor(I),r.length/2-2),w=I-R;return[r[R*2]*(1-w)+r[R*2+2]*w,r[R*2+1]*(1-w)+r[R*2+3]*w]},[g,f,p]=i.snow,h=(E,I)=>{let R=Math.min(Math.max(l(E)/p,0),f-1.01),w=Math.min(Math.max((I/i.half*.5+.5)*g-.5,0),g-1.01),P=R|0,F=w|0,B=w-F,O=R-P,z=(U,J)=>a[U*g+J];return((z(P,F)*(1-B)+z(P,F+1)*B)*(1-O)+(z(P+1,F)*(1-B)+z(P+1,F+1)*B)*O)/255},_=Le.tongues,d=(E,I)=>{let R=-1,w=0;for(let[P,F,B,O]of _){let z=(E-P)/(F*1.3);if(Math.abs(z)>=1)continue;let U=u(E)[B<0?0:1],J=O*(1-z*z)**1.7*(1-.35*z),N=J-(I-U)*-B;N>R&&(R=N,w=J)}return[Math.min(R,3),w]},m=(E,I)=>Math.min(1,Math.max(0,d(E,I)[0]/.45)),[x,b]=i.grip||[.14,.42],M=(E,I)=>{let R=(h(E,I)-x)/b;return R=Math.min(Math.max(R,0),1),Math.max(R*R*(3-2*R),m(E,I))},S=Le.WARP,T=new URLSearchParams(location.search).get("egim"),v=i.scenes.map((E,I)=>{let R={k:I,meta:E,m:E.m,s0:E.s0,step:E.step,n:E.n,px:t(E.px),pz:t(E.pz),th:t(E.th),yr:t(E.yr),rel:E.rel16?Float32Array.from(n(E.rel16),O=>O/50):t(E.rel),hf:n(E.hf),nxf:s(E.nxf),nzf:s(E.nzf),lap:s(E.lap),sv:E.sv?new Uint8Array(e,E.sv[0],E.sv[1]):null,svf:E.svf?new Uint8Array(e,E.svf[0],E.svf[1]):null,cam:E.cam,warp:S[I]},w=Le.LIFT?.[I],P=O=>Math.min(Math.max(Math.round((O-E.s0)/E.step),0),E.n-1);if(R.liftU={on:0,zf:0,sc:1,zr:[0,1],a:[0,0,0,0],b:[0,0,0,0],x:[0,0,0,0],w:[0,1,0,0],h:0},w&&T!=="0"){let O=P(w.from??Le.START),z=P(w.to??Le.FINISH),U=Math.max(O-Math.round((w.back??200)/E.step),0),J=Math.min(z+Math.round((w.on??160)/E.step),E.n-1),N=K=>{if(T!==null)return+T;let fe=w.net;if(!Array.isArray(fe))return fe;let q=0;for(;q<fe.length-2&&K>fe[q+1][0];)q++;let G=Math.min(Math.max((K-fe[q][0])/(fe[q+1][0]-fe[q][0]),0),1);return fe[q][1]+(fe[q+1][1]-fe[q][1])*G},ie=K=>{let fe=0,q=0;for(let G=Math.max(K-22,0);G<=Math.min(K+22,E.n-1);G++,q++)fe+=R.yr[G]+E.m*R.pz[G];return fe/q},Z=[],X=[],he=[],H=ie(z),ee=0,oe=new Float64Array(E.n);for(let K=z+1;K<=J;K++)oe[K]=ee-=N(E.s0+K*E.step)*E.step;ee=0;for(let K=z-1;K>=U;K--)oe[K]=ee+=N(E.s0+K*E.step)*E.step;for(let K=U;K<=J;K+=2)Z.push(R.pz[K]),X.push(R.px[K]),he.push(oe[K]+H-ie(K));let ve=R.pz[z],Ce=R.pz[O]-ve||1,we=jm(Z.map(K=>(K-ve)/Ce),he,7);R.liftU={on:1,zf:ve,sc:Ce,zr:[Math.min(R.pz[U],R.pz[J]),Math.max(R.pz[U],R.pz[J])],a:we.slice(0,4),b:[...we.slice(4),0],x:jm(Z,X,4,Math.max(...Z.map(Math.abs),1)),w:[w.r0??260,w.r1??2400,i.sea??0,w.sea?.[0]??0],h:i.sea!==void 0&&w.sea?w.sea[1]:0}}let F=O=>O>30?O:Math.log(1+Math.exp(O)),B=(O,z,U)=>(U=Math.min(Math.max((U-O)/(z-O),0),1),U*U*(3-2*U));return R.lift=(O,z,U)=>{let{on:J,zf:N,sc:ie,zr:Z,a:X,b:he,x:H,w:ee,h:oe}=R.liftU;if(!J)return 0;let ve=Z[1]-55*F((Z[1]-U)/55);ve=Z[0]+55*F((ve-Z[0])/55);let Ce=(ve-N)/ie,we=X[0]+Ce*(X[1]+Ce*(X[2]+Ce*(X[3]+Ce*(he[0]+Ce*(he[1]+Ce*he[2]))))),K=1-B(ee[0],ee[1],Math.abs(O-(((H[3]*U+H[2])*U+H[1])*U+H[0])));return oe>0&&(K*=Math.min(Math.max((z-ee[2]-ee[3])/(oe-ee[3]),0),1)),we*K},R.warpZ=O=>{if(!R.warp)return O;let{u0:z,c:U,w:J}=R.warp,N=(-O-z)/J,ie=N>30?N:Math.log(1+Math.exp(N));return O+(1-1/U)*ie*J},R.path=O=>{let z=(O-R.s0)/R.step;return{x:c(R.px,z),z:c(R.pz,z),th:c(R.th,z),y:c(R.yr,z)}},R.sunAt=O=>R.sv?R.sv[Math.min(Math.max(Math.round((O-R.s0)/R.step),0),R.n-1)*i.cols.length+30]/255:1,R.kappa=O=>{let z=(O-R.s0)/R.step;return(c(R.th,z+3)-c(R.th,z-3))/(6*R.step)},R.relAt=(O,z)=>{let U=i.cols,J=Math.min(Math.max((O-R.s0)/R.step,0),R.n-1.01),N=J|0,ie=J-N,Z=0;for(;Z<U.length-2&&U[Z+1]<z;)Z++;let X=Math.min(Math.max((z-U[Z])/(U[Z+1]-U[Z]),0),1),he=U.length,H=(ee,oe)=>R.rel[ee*he+oe];return(H(N,Z)*(1-X)+H(N,Z+1)*X)*(1-ie)+(H(N+1,Z)*(1-X)+H(N+1,Z+1)*X)*ie},R.bank=(O,z)=>{if(Le.id==="h3")return 0;let[U,J]=u(O),N=Math.max(U-z,z-J,0),ie=(Z,X,he)=>(he=Math.min(Math.max((he-Z)/(X-Z),0),1),he*he*(3-2*he));return ie(0,.8,N)*.13+ie(.7,3.2,N)*.12*(1-ie(5,14,N))+ie(.1,1.5,N)*.05*Math.sin(O*.9+z)*Math.sin(O*.37-z*1.3)},R.at=(O,z=0,U=0,J=new Y)=>{let N=R.path(O),ie=N.x+z*Math.cos(N.th),Z=N.z+z*Math.sin(N.th),X=N.y+R.relAt(O,z)+R.bank(O,z);return J.set(ie,X+U+R.m*Z+R.lift(ie,X,Z),R.warpZ(Z))},R.fall=O=>(R.at(O-2,0,0,pb).y-R.at(O+2,0,0,mb).y)/4,y(R,Tf[I]),R});function y(E,I){let R=i.cols,w=(B,O)=>{let z=E.path(B),U=z.y+E.relAt(B,O),J=z.z+O*Math.sin(z.th);return U+E.m*J+E.lift(z.x+O*Math.cos(z.th),U,J)},P=I.map(([B,O,z])=>[B,O,w(B,O)+z]),F=[];for(let B=0;B<E.n;B++)R.forEach((O,z)=>{let U=E.s0+B*E.step,J=0,N=0;for(let[ie,Z,X]of P){let he=1-Ze(6.5,16,Math.hypot(U-ie,O-Z));he>0&&(J+=he,N+=he*(X-w(U,O)))}J&&F.push([B*R.length+z,N/Math.max(1,J)])});for(let[B,O]of F)E.rel[B]+=O}let A=Le.lit?await Hi(Le.dir+"esya.json"):null;return i.ot&&(i.grass={ot:i.ot,otData:new Uint8Array(e,i.ot.data[0],i.ot.data[1])}),{meta:i,scenes:v,edges:u,edge:r,tongueField:d,snowAt:M,half:i.half,extra:A}}function Af(i){let[e,t]=i.meta.fr,n=new Float32Array(e*t*3),s=new Float32Array(e*t*3),r=new Float32Array(e*t),a=i.svf?new Float32Array(e*t):null,[o,l,c,u=0,g=0]=i.meta.far||[90,6800,64],f=new Uint32Array((e-1)*(t-1)*6);for(let _=0;_<e;_++){let d=Math.exp(Math.log(o)+(Math.log(l)-Math.log(o))*_/(e-1));for(let m=0;m<t;m++){let x=(-c+2*c*m/(t-1))*Math.PI/180,b=_*t+m;n[b*3]=u+d*Math.sin(x),n[b*3+1]=i.hf[b]/20,n[b*3+2]=g-d*Math.cos(x);let M=i.nxf[b]/127,S=i.nzf[b]/127;s[b*3]=M,s[b*3+2]=S,s[b*3+1]=Math.sqrt(Math.max(.02,1-M*M-S*S)),r[b]=i.lap[b]/60,a&&(a[b]=i.svf[b]/255)}}let p=0;for(let _=0;_<e-1;_++)for(let d=0;d<t-1;d++){let m=_*t+d;f[p++]=m,f[p++]=m+1,f[p++]=m+t,f[p++]=m+1,f[p++]=m+t+1,f[p++]=m+t}let h=new wt;return h.setAttribute("position",new vt(n,3)),h.setAttribute("normal",new vt(s,3)),h.setAttribute("aLap",new vt(r,1)),a&&h.setAttribute("aSv",new vt(a,1)),h.setIndex(new vt(f,1)),h}var Bo=`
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
`,gb=Bo+`
void main() { vec2 u = vUv; float n1 = fb(u, 24, 4, 11), n2 = vn(u, 900, 5), n3 = vn(u, 420, 6);
  float h = .16 + .12 * n3 + .06 * n2, al = .115 + .05 * n3 + .05 * n2; vec3 id; vec2 w = u + (vec2(vn(u, 300, 1), vn(u, 300, 2)) - .5) * .0016;
  for (int L = 0; L < 3; L++) { int per = L == 0 ? 430 : L == 1 ? 215 : 128; float den = L == 0 ? .85 : L == 1 ? .80 : .66; float m = chip(w, per, 100 + L * 9, den, L == 2 ? vec2(.36, .62) : vec2(.34, .60), id); float k = smoothstep(1.04, .86, m); if (k <= 0.) continue;
    float tone = .20 + .15 * id.z + .035 * (n1 - .5); if (id.x > .90) tone = .46 + .18 * id.y; if (id.y < .12) tone = .11; tone *= .90 + .20 * n2; float top = (L == 0 ? .40 : L == 1 ? .58 : .78) + .16 * (id.y - .5) - .10 * pow(min(m, 1.), 4.) + .05 * (n2 - .5);
    h = mix(h, top, k); al = mix(al, tone, k); al *= 1. - .45 * smoothstep(.10, .0, abs(m - 1.03)) * step(1., float(L) + .5); }
  oC = vec4(h, al, 0., 1.); }`,vb=Bo+`
float ridge(vec2 u, int px, int py, int seed) { float a = 0., t = 0., w = .55; for (int i = 0; i < 4; i++) { vec2 q = u; int per = px; vec2 p = q * vec2(float(px), float(py)), I = floor(p), f = p - I; f = f * f * (3. - 2. * f); ivec2 c = ivec2(I);
    #define H(o) h3(ivec2((c.x + o.x) - px * ((c.x + o.x) / px), (c.y + o.y) - py * ((c.y + o.y) / py)), 4096, seed + i).x
    float v = mix(mix(H(ivec2(0)), H(ivec2(1, 0)), f.x), mix(H(ivec2(0, 1)), H(ivec2(1)), f.x), f.y); v = 1. - abs(2. * v - 1.); a += w * v * v; t += w; w *= .5; px *= 2; py *= 2; } return a / t; }
void main() { vec2 u = vUv; vec2 wv = (vec2(fb(u, 5, 3, 3), fb(u, 5, 3, 4)) - .5); float big = fb(u, 4, 4, 21); vec2 q = fract(u + wv * .045);
  float sas = ridge(q, 5, 14, 40), rip = ridge(fract(q + .37), 12, 46, 60); float soft = fb(u + wv * .02, 22, 4, 30), rough = fb(u, 150, 4, 33), patchy = smoothstep(.42, .62, fb(u, 6, 3, 50));
  float h = .30 * big + .30 * sas * (.35 + .65 * (1. - patchy)) + .10 * rip * (1. - .5 * patchy) + .16 * soft + .075 * rough * (.35 + patchy) ; vec3 id; float c = chip(u, 46, 300, .10 + .10 * patchy, vec2(.10, .34), id); h += .10 * sqrt(max(0., 1. - min(c, 1.) * min(c, 1.))) * (.5 + .5 * id.z);
  oC = vec4(h, 1., 0., 1.); }`,xb=Bo+`
void main() { vec2 u = vUv; float h = 0.; vec2 w = u + (vec2(fb(u, 40, 3, 1), fb(u, 40, 3, 2)) - .5) * .020; vec3 id; float gate = smoothstep(.40, .60, fb(u, 5, 3, 9));
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 13 : L == 1 ? 29 : L == 2 ? 62 : 130; float sz = L == 0 ? 1. : L == 1 ? .52 : L == 2 ? .27 : .13; float den = (L == 0 ? .30 : L == 1 ? .42 : L == 2 ? .52 : .60) * (.25 + .75 * gate);
    float m = chip(w + float(L) * .137, per, 400 + L * 17, den, vec2(.16, .52), id); float b = sqrt(max(0., 1. - min(m, 1.) * min(m, 1.))); float n = fb(u, per * 5, 3, 500 + L); b *= .72 + .5 * n; h = max(h, h * .45 + sz * b * (.45 + .55 * id.z)); }
  h += .05 * fb(u, 160, 3, 77); oC = vec4(h, 1., 0., 1.); }`,yb=Bo+`
void main() { vec2 u = vUv; vec3 id; float c = chip(u, 96, 5, .9, vec2(.35, .62), id); float c2 = chip(u, 190, 8, .9, vec2(.35, .62), id); float h = .42 * fb(u, 34, 4, 3) + .30 * (1. - min(c, 1.)) + .22 * (1. - min(c2, 1.)) + .06 * vn(u, 256, 2); oC = vec4(h, 1., 0., 1.); }`,_b=Bo+`
void main() { vec2 u = vUv, w = u + (vec2(fb(u, 60, 4, 1), fb(u, 60, 4, 2)) - .5) * .030; float h = 0., fine = fb(u, 170, 3, 40), fib = vn(u, 420, 41); vec3 id;
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 9 : L == 1 ? 17 : L == 2 ? 33 : 61; float m = chip(w + float(L) * .211, per, 600 + L * 13, L == 0 ? .55 : .62, vec2(.30, .72), id); float b = max(0., 1. - m * m) * (.35 + .65 * id.z) * (L == 0 ? 1. : L == 1 ? .92 : L == 2 ? .80 : .66); h = max(h, b); }
  h = clamp(h * (.72 + .56 * fine) + (fib - .5) * .16 * smoothstep(.02, .2, h), 0., 1.); oC = vec4(h, clamp(.10 + .55 * fine * fine + .55 * fib * fib, 0., 1.), 0., 1.); }`,Mb=`
precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tH; uniform float uStr, uMode; uniform vec2 uCav;
void main() { ivec2 s = textureSize(tH, 0), p = ivec2(gl_FragCoord.xy); 
  #define T(x, y) texelFetch(tH, (p + ivec2(x, y) + s) % s, 0).r
  float l = T(-1, 0), r = T(1, 0), d = T(0, -1), u = T(0, 1), a = T(-1, -1), b = T(1, -1), c = T(-1, 1), e = T(1, 1); vec2 g = vec2((r - l) * 2. + (b + e - a - c), (u - d) * 2. + (c + e - a - b)) / 8. * uStr; vec3 n = normalize(vec3(-g, 1.));
  vec2 ha = texelFetch(tH, p, 0).rg; float cav = 0.; for (int i = 0; i < 4; i++) { float L = uCav.x + float(i) * uCav.y; cav += textureLod(tH, vUv, L).r - ha.x; } cav *= .25; oC = vec4(n.xy * .5 + .5, ha.x, uMode > .5 ? ha.y : clamp(1. - max(cav, 0.) * 4.5 + min(cav, 0.) * -.6 - .12, 0., 1.)); }`,e0="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }";function Rf(i){let e=new xt(new wt().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3))),t=new Gn,n=new Oi;e.frustumCulled=!1,t.add(e);let s=(c,u)=>{e.material=c,i.setRenderTarget(u),i.render(t,n)},r=new ut({glslVersion:bi,vertexShader:e0,fragmentShader:Mb,uniforms:{tH:{value:null},uStr:{value:1},uMode:{value:0},uCav:{value:new Ue(3,1)}},depthTest:!1,depthWrite:!1}),a=(c,u,g,f,p,h)=>{let _={wrapS:Zn,wrapT:Zn,depthBuffer:!1},d=new Xt(u,u,{..._,type:en,minFilter:Fn,generateMipmaps:!0}),m=new Xt(u,u,{..._,minFilter:Fn,generateMipmaps:!0,anisotropy:h}),x=new ut({glslVersion:bi,vertexShader:e0,fragmentShader:c,depthTest:!1,depthWrite:!1});return s(x,d),r.uniforms.tH.value=d.texture,r.uniforms.uStr.value=g,r.uniforms.uMode.value=f,r.uniforms.uCav.value.set(...p),s(r,m),x.dispose(),d.dispose(),m.texture},o=c=>Math.min(c,Pn.aniso,i.capabilities.getMaxAnisotropy()),l={asphalt:a(gb,Pn.stone,.0035*Pn.stone/1.6,1,[2,1],o(8)),crust:a(vb,Pn.crust,.085*Pn.crust/6,0,[4,1.2],o(6)),clods:a(xb,1024,.11*1024/3,0,[3,1],o(4)),grain:a(yb,512,.0045*512/.4,0,[2,1],o(4)),scrub:a(_b,1024,.25*1024/12,1,[2,1],o(4))};return i.setRenderTarget(null),r.dispose(),e.geometry.dispose(),l}var Yt=512,Cf=null;function t0(){let i=Cf=new Uint8Array(Yt*Yt*4),e=1234567,t=()=>(e=e*48271%2147483647)/2147483647;[[4,5],[8,5],[16,5]].forEach(([s,r],a)=>{let o=new Float32Array(Yt*Yt),l=1,c=9,u=-9;for(let g=0,f=s;g<r;g++,f*=2,l*=.55){let p=Float32Array.from({length:f*f},t);for(let h=0;h<Yt;h++){let _=h/Yt*f,d=_|0,m=_-d,x=m*m*(3-2*m),b=(d+1)%f;for(let M=0;M<Yt;M++){let S=M/Yt*f,T=S|0,v=S-T,y=v*v*(3-2*v),A=(T+1)%f;o[h*Yt+M]+=l*((p[d*f+T]*(1-y)+p[d*f+A]*y)*(1-x)+(p[b*f+T]*(1-y)+p[b*f+A]*y)*x)}}}for(let g of o)g<c&&(c=g),g>u&&(u=g);for(let g=0;g<Yt*Yt;g++)i[g*4+a]=(o[g]-c)/(u-c)*255});for(let s=0;s<Yt;s++)for(let r=0;r<Yt;r++){let a=(o,l)=>i[((s*o+l)%Yt*Yt+(r*o+l)%Yt)*4];i[(s*Yt+r)*4+3]=a(1,0)*.55+a(2,87)*.27+a(4,210)*.18}let n=new dn(i,Yt,Yt);return n.wrapS=n.wrapT=Zn,n.minFilter=Fn,n.magFilter=It,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Lf(i,e,t){i=i*Yt-.5,e=e*Yt-.5;let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=(l,c)=>Cf[((c%Yt+Yt)%Yt*Yt+(l%Yt+Yt)%Yt)*4+t];return((o(n,s)*(1-r)+o(n+1,s)*r)*(1-a)+(o(n,s+1)*(1-r)+o(n+1,s+1)*r)*a)/255}var n0=(i,e)=>Lf(i,e,3),Pf=(i,e)=>Cf.subarray((e*Yt+i)*4,(e*Yt+i)*4+4);var i0=`
// x: dense patches (scrub belt, straw), y: scattered growth. 0..1
vec2 growth(int k, vec2 sd) {
  float d = sd.y, a = abs(d), m = fbm(sd * vec2(.0085, .026) + .6), n = N2(sd * vec2(.021, .034) + .13).g, belt = 0., loose = 0.;
  if (k == 0) { belt = d > 0. ? smoothstep(8., 12., d) * smoothstep(50., 26., d) * smoothstep(.50, .62, m) : smoothstep(11., 17., a) * smoothstep(80., 34., a) * smoothstep(.555, .64, m); loose = smoothstep(13., 34., a) * smoothstep(.40, .72, n * .7 + m * .3) * .62; }
  else if (k == 1) { belt = smoothstep(8.5, 11.5, d) * smoothstep(48., 28., d) * smoothstep(.43, .53, m); loose = smoothstep(9., 26., a) * smoothstep(.36, .70, n * .7 + m * .3) * (d > 0. ? .74 : .60); }
  else loose = smoothstep(9., 24., a) * smoothstep(.38, .74, n * .65 + m * .35) * .66;
  return vec2(belt, loose);
}
`;function s0(i,e,t){let n=Math.abs(t),s=n0(e*.0085+.6,t*.026+.6),r=Lf(e*.021+.13,t*.034+.13,1),a=0,o=0,l=(c,u,g)=>c<u?Ze(c,u,g):1-Ze(u,c,g);return i===0?(a=t>0?l(8,12,t)*l(50,26,t)*l(.5,.62,s):l(11,17,n)*l(80,34,n)*l(.555,.64,s),o=l(13,34,n)*l(.4,.72,r*.7+s*.3)*.62):i===1?(a=l(8.5,11.5,t)*l(48,28,t)*l(.43,.53,s),o=l(9,26,n)*l(.36,.7,r*.7+s*.3)*(t>0?.74:.6)):o=l(9,24,n)*l(.38,.74,r*.65+s*.35)*.66,[a,o]}var Ho=4.4,Vo=1.5,If=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),_u=(i,e)=>(i%e+e)%e;function bb(i,e){let[t,n,s]=Pf(_u(i*37+11,512),_u(e*59+23,512)),r=[(31*t+17*n+7*s)%97/97,(13*t+29*n+53*s)%89/89,(7*t+3*n+41*s)%83/83,(19*t+47*n+5*s)%79/79];return{u:r,a:Ho-.3-.55*r[1],b:.3+(Vo-.6)*r[2],r:.05+.14*r[3]*r[3]}}var wb=(i,e,t,n,s)=>(.035+.4*If(.56,.74,Pf(_u(Math.floor(i*.11),512),_u(Math.floor(e*.11),512))[1]/255)+.3*If(520,300,t)*(n<0?1:.4))*If(1.1,2.4,s)*(Math.abs(n)<75?1:0),r0=`
  if (o > .2 && D < 170.) {
    const vec2 RC = vec2(${Ho.toFixed(1)}, ${Vo.toFixed(1)}); vec2 sg = normalize(uSun.xz), tg = vec2(-sg.y, sg.x), P = vec2(dot(vW.xz, sg), dot(vW.xz, tg)), ci = floor(P / RC);
    vec3 b = floor(texelFetch(uNoise, ivec2(mod(ci * vec2(37., 59.) + vec2(11., 23.), 512.)), 0).rgb * 255. + .5);
    vec4 u = fract(vec4(dot(b, vec3(31., 17., 7.)) / 97., dot(b, vec3(13., 29., 53.)) / 89., dot(b, vec3(7., 3., 41.)) / 83., dot(b, vec3(19., 47., 5.)) / 79.));
    vec2 c0 = vec2(RC.x - .30 - .55 * u.y, .30 + (RC.y - .60) * u.z), q = P - ci * RC - c0, wo = sg * q.x + tg * q.y, sw = sg * (ci.x * RC.x + c0.x) + tg * (ci.y * RC.y + c0.y);
    float ds = d - dot(wo, lat.xz), s_ = s - dot(wo, fwd.xz), os = max(vR.z - ds, ds - vR.w);   // the stone's own place along and across the road
    float p = (.035 + .40 * smoothstep(.56, .74, texelFetch(uNoise, ivec2(mod(floor(sw * .11), 512.)), 0).g) + .30 * smoothstep(520., 300., s_) * (ds < 0. ? 1. : .4)) * smoothstep(1.1, 2.4, os) * step(abs(ds), 75.);
    if (u.x < p) { float r = .05 + .14 * u.w * u.w, t = -q.x / (r * 10.5), wd = r * mix(1.05, .3, sat(t));
      gSun *= 1. - .92 * smoothstep(wd, wd * .4, abs(q.y)) * step(q.x, r * .5) * smoothstep(1., .7, t) * mix(1., .6, sat(t)) * smoothstep(170., 90., D); } }
`;function a0(i,e,t){let n=Math.hypot(t.x,t.z),s=[t.x/n,t.z/n],r=[-s[1],s[0]],a=e.s0+(e.n-4)*e.step,o=[],l=[1e9,1e9],c=[-1e9,-1e9];for(let g=0;g<e.n;g++){let f=[e.px[g]*s[0]+e.pz[g]*s[1],e.px[g]*r[0]+e.pz[g]*r[1]];for(let p of[0,1])l[p]=Math.min(l[p],f[p]-80),c[p]=Math.max(c[p],f[p]+80)}let u={x:0,y:0,z:0,set(g,f,p){return this.x=g,this.y=f,this.z=p,this}};for(let g=Math.floor(l[1]/Vo);g<=c[1]/Vo;g++)for(let f=Math.floor(l[0]/Ho);f<=c[0]/Ho;f++){let p=bb(f,g);if(p.u[0]>=.735)continue;let h=f*Ho+p.a,_=g*Vo+p.b,d=s[0]*h+r[0]*_,m=s[1]*h+r[1]*_,x=0,b=1e18;for(let I=0;I<e.n;I+=8){let R=(d-e.px[I])**2+(m-e.pz[I])**2;R<b&&([b,x]=[R,I])}if(b>8100)continue;for(let I=Math.max(0,x-8),R=Math.min(e.n-1,x+8);I<=R;I++){let w=(d-e.px[I])**2+(m-e.pz[I])**2;w<b&&([b,x]=[w,I])}let M=e.s0+x*e.step,S=e.path(M);for(let I=0;I<3;I++)M+=(d-S.x)*Math.sin(S.th)-(m-S.z)*Math.cos(S.th),S=e.path(M);let T=(d-S.x)*Math.cos(S.th)+(m-S.z)*Math.sin(S.th);if(M<e.s0+6||M>a)continue;let[v,y]=i.edges(M);if(p.u[0]>=wb(d,m,M,T,Math.max(v-T,T-y)))continue;let A=e.at(M,T,0,u).y,E=p.u;o.push([d,A,m,p.r,E[1]*6.283,1+.5*E[2],.6+.3*E[1],.85+.45*E[0]*1.36,M])}return o}var Dr=16.5,Df=.3,Ea=64,Mu=8,Ff=`
uniform sampler2D tDrift; uniform float uL; varying vec4 vR; // s, d, left edge, right edge
float mapS(float s) { s = abs(s); return s > uL ? 2. * uL - s : s; }
vec2 tongue(vec2 sd) { return textureLod(tDrift, vec2((sd.y + ${Mu}.) / ${Mu*2}., (sd.x / ${Df} + .5) / float(textureSize(tDrift, 0).y)), 0.).rg; } // metres inside the drift, drift length there
// where the plough left its clods: a broken band beside the asphalt
float clodBand(float s, float o, float side) {
#ifdef H3
  return 0.;
#endif
  float g = N2(vec2(s * .0061, side * .21 + .4)).r * .6 + N2(vec2(s * .023, side * .37 + .1)).g * .4; return smoothstep(.12, .45, o) * smoothstep(3.0, 1.0, o) * smoothstep(.40, .62, g) + smoothstep(1.5, 4., o) * smoothstep(.62, .74, g) * .35; }
`,Sb=ht+Ff+`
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
  float edge = 1. - smoothstep(${(Dr-3).toFixed(1)}, ${Dr.toFixed(1)}, abs(d)), off = smoothstep(.05, .7, o);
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
}`,Eb=ht+`
attribute vec4 aR; attribute vec2 aT; varying vec4 vR; varying vec3 vW, vN; varying vec2 vT; varying float vReal, vLf;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main() { vR = aR; vT = aT; vN = normal;
#ifdef IZ
  vSv = aSv;
#endif
 vLf = liftAt(position); vec3 p = warpP(position); vW = p; vReal = length(p - uCam); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,o0=`uniform sampler2D tShadow; uniform mat4 uShM; uniform vec4 uSh; // range of the shadow picture in metres, its width in metres, how dark, -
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
`,Tb=ht+Ff+i0+`
uniform sampler2DArray tRoad; uniform sampler2D tAs, tCr, tCl, tGr, tSc; uniform float uHalf, uBias; uniform int uScene; uniform vec3 uAsp, uPaint;
varying vec3 vW, vN; varying vec2 vT; varying float vReal;
#ifdef IZ
varying float vSv;
${o0}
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
  ${r0}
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
}`;function Nf(i,e,t,n,s){let r=i.meta,a=r.cols,o=St,l=(Z,X,he,H,ee)=>{let oe=new dn(Z,X,he,H,ee);return oe.minFilter=oe.magFilter=o,oe.needsUpdate=!0,oe},c=Math.ceil((r.L+40)/Df),u=new Uint16Array(c*Ea*2),g=es.toHalfFloat;for(let Z=0;Z<c;Z++)for(let X=0;X<Ea;X++){let[he,H]=i.tongueField(Z*Df,-Mu+(X+.5)*Mu*2/Ea);u[(Z*Ea+X)*2]=g(he),u[(Z*Ea+X)*2+1]=g(H)}let f=new dn(u,Ea,c,ni,en);f.minFilter=f.magFilter=It,f.needsUpdate=!0;let p=i.edge.length/2,h=1024,_=Math.ceil(p/h),d=new Float32Array(h*_*2);d.set(i.edge);let m=l(d,h,_,ni,ln),x=(i.extra||{}).posts||[],b=new Float32Array(2048*2);for(let Z=0,X=0;Z<2048;Z++){let he=Z-47.5;for(;X<x.length&&x[X]<=he;)X++;b[Z*2]=X?x[X-1]:-1e4,b[Z*2+1]=X<x.length?x[X]:1e4}let M=l(b,2048,1,ni,ln),S=[];{let Z=0,X=[];for(;Z<Dr;){let H=Z<2.2?.275:(Z<5?.07:Z<8.5?.125:.25)*(Pn.grid>1?1.4:1);X.push(H),Z+=H}for(;X.length%8;)X.push(.25);Z=0,S.push(0);for(let H of X)Z+=H,S.push(Z);let he=Dr/Z;for(let H=0;H<S.length;H++)S[H]*=he}let T=[...S.slice(1).reverse().map(Z=>-Z),...S],v=Z=>{let X=0;for(;X<a.length-2&&a[X+1]<Z;)X++;return X+Math.min(1,Math.max(0,(Z-a[X])/(a[X+1]-a[X])))},y=.8*Pn.grid,A=[[1.6,12.8,y/16,1],[12.8,32,y/8,2],[32,64,y/4,4],[64,128,y/2,8],[128,256,y,8]],E=[],I=[];A.forEach(([Z,X,he,H],ee)=>{let oe=Math.round((X-Z)/he),ve=ee+1<A.length?A[ee+1][3]:H,Ce=E.length/3,we=[];for(let fe=0;fe<T.length;fe+=H)we.push(fe);let K=we.length;for(let fe=0;fe<=oe;fe++)for(let q of we){let G=fe===oe&&q%ve?q-q%ve:q;E.push(Z+fe*he,T[G],v(T[G]))}for(let fe=0;fe<oe;fe++)for(let q=0;q<K-1;q++){let G=Ce+fe*K+q;I.push(G,G+1,G+K,G+1,G+K+1,G+K)}});let R=new wt;R.setAttribute("aG",new vt(new Float32Array(E),3)),R.setAttribute("position",R.getAttribute("aG")),R.setIndex(new vt(new Uint32Array(I),1));let w=256,P=new Y(.6,.42,.28),F=Le.ASP,[B,O]=Le.windDir,z=Z=>Z.replaceAll(".98723",B.toFixed(4)).replaceAll(".15932",O.toFixed(4)),[U,J,N]=[Sb,Eb,pn?qm(ht,Ff,o0):Tb].map(z);return{scenes:i.scenes.map((Z,X)=>{let he=new Float32Array(Z.n*4);for(let G=0;G<Z.n;G++)he.set([Z.px[G],Z.pz[G],Z.th[G],Z.yr[G]],G*4);let H={...e,tDrift:{value:f},uL:{value:r.L},uHalf:{value:i.half},uScene:{value:X},tRoad:{value:n},tAs:{value:t.asphalt},tCr:{value:t.crust},tCl:{value:t.clods},tGr:{value:t.grain},tSc:{value:t.scrub},uAsp:{value:new Y(...F[X])},uPaint:{value:P}};if(On&&Object.assign(H,{tShadow:e.tShadow,uShM:e.uShM,uSh:e.uSh}),pn){let G=j=>({value:new $e(...j)});Object.assign(H,vu(r,s),{tRoad:{value:n.light},tRoadC:{value:n.colour},tFine:{value:n.fine},uRG:G(r.yol.g),uRCG:G(r.yrn.g),uHalf:{value:r.yol.half},uSeaY:{value:r.sea}})}if(Pr){let G=new dn(Z.sv,a.length,Z.n,$n,_n);G.minFilter=G.magFilter=It,G.unpackAlignment=1,G.needsUpdate=!0,Object.assign(H,{tSun:{value:G},tPost:{value:M}})}let ee={value:0},oe=new ut({vertexShader:U,fragmentShader:N,uniforms:{...H,uS0:ee,uPT:{value:new Y(Z.s0,Z.step,Z.n)},tPath:{value:l(he,Z.n,1,Sn,ln)},tRel:{value:l(Z.rel,a.length,Z.n,$n,ln)},tEdge:{value:m}}}),ve=new ut({vertexShader:J,fragmentShader:N,uniforms:H}),Ce=new xn,we=new xt(R,oe);we.frustumCulled=!1,Ce.add(we);let K=[a.map((G,j)=>[G,j]).filter(G=>Math.abs(G[0])<=Dr),a.map((G,j)=>[G,j]).filter(G=>G[0]<=-Dr),a.map((G,j)=>[G,j]).filter(G=>G[0]>=Dr)].map((G,j)=>{let re=G.length,ae=new Float32Array(Z.n*re*3),Ee=new Float32Array(Z.n*re*4),Fe=new Float32Array(Z.n*re*2),ke=Pr?new Float32Array(Z.n*re):null,Be=[];for(let Qe=0;Qe<Z.n;Qe++){let De=Z.s0+Qe*Z.step,it=Z.th[Qe],[Ne,pt]=i.edges(De);G.forEach(([Ve,Xe],k)=>{let C=Qe*re+k;ae.set([Z.px[Qe]+Ve*Math.cos(it),Z.yr[Qe]+Z.rel[Qe*a.length+Xe]+Z.bank(De,Ve)-(j===0?.012:0),Z.pz[Qe]+Ve*Math.sin(it)],C*3),Ee.set([De,Ve,Ne,pt],C*4),Fe.set([Math.cos(it),Math.sin(it)],C*2),ke&&(ke[C]=Z.sv[Qe*a.length+Xe]/255),Qe<Z.n-1&&k<re-1&&Be.push(C,C+1,C+re,C+1,C+re+1,C+re)})}let Je=new wt;Je.setAttribute("position",new vt(ae,3)),Je.setAttribute("aR",new vt(Ee,4)),Je.setAttribute("aT",new vt(Fe,2)),ke&&Je.setAttribute("aSv",new vt(ke,1)),Je.setIndex(Be),Je.computeVertexNormals();let W=new xt(Je,ve);return W.frustumCulled=!1,Ce.add(W),{me:W,row:(re-1)*6}}),fe=(G,j,re)=>{j=Math.min(Math.max(Math.floor(j),0),Z.n-1),re=Math.min(Math.max(Math.ceil(re),j),Z.n-1),G.me.geometry.setDrawRange(j*G.row,(re-j)*G.row)};return{group:Ce,update:(G,j)=>{ee.value=Math.floor(G/y)*y;let re=ae=>(ae-Z.s0)/Z.step;fe(K[0],re(ee.value+w-.1),re(G+j)),fe(K[1],re(G-6),re(G+j)),fe(K[2],re(G-6),re(G+j))},mats:[oe,ve]}}),verts:E.length/3,tris:I.length/3}}var Ab=ht+Uo+`varying vec2 vNdc; uniform mat4 uInv;
void main() { vec4 a = uInv * vec4(vNdc, 1., 1.); vec3 d = normalize(a.xyz / a.w - uCam);
#ifdef LIT
  gl_FragColor = vec4(skyCol(d), 0.);
#else
  float sq = 1. - exp(-uAtm.y * 4.); gl_FragColor = vec4(OUT(mix(skyCol(d), uSkyLow * 1.02, sat(sq))), 0.);
#endif
}`,Rb=`#define PANO 1
`+ht.replace("uNoise, uPano","uNoise").replace(/vec3 atmos\([\s\S]*?\n}\n/g,"").replace(/vec3 FIN\(.*\n/g,"")+Uo+`varying vec2 vNdc;
void main() { float az = vNdc.x * PI, w = vNdc.y, el = sign(w) * w * w * PI * .5; vec3 d = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)); vec3 h = normalize(vec3(d.x, max(d.y, .03), d.z));
  gl_FragColor = vec4(skyCol(h), fbm(vec2(az * 1.4 - uTime * .35, d.y * 3. + uTime * .05))); }`,Cb=`precision highp float; uniform sampler2D tP; uniform float uK; varying vec2 vNdc; const float PI = 3.14159265;
vec3 sky(vec3 d) { float el = asin(clamp(d.y, -1., 1.)), w = sign(el) * sqrt(abs(el) / (PI * .5)); vec3 c = texture2D(tP, vec2(atan(d.x, -d.z) / (2. * PI) + .5, w * .5 + .5)).rgb; ${On?"return c;":"return pow(max(c, 0.), vec3(2.2));"} }
void main() { float az = vNdc.x * PI, el = vNdc.y * PI * .5; vec3 n = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)), t = normalize(cross(vec3(0., 1., 0.), abs(n.y) > .999 ? vec3(1., 0., 0.) : n)), b = cross(n, t), s = vec3(0.); float w = 0.;
  for (int i = 0; i < 128; i++) { float u = (float(i) + .5) / 128., ph = float(i) * 2.3999632, c = pow(1. - u, 1. / (uK + 1.)), r = sqrt(max(0., 1. - c * c)); vec3 d = t * (r * cos(ph)) + b * (r * sin(ph)) + n * c; if (d.y > 0.) { s += sky(normalize(d)); w += 1.; } }
  gl_FragColor = w > 0. ? vec4(s / w, w / 128.) : vec4(sky(normalize(vec3(n.x, .02, n.z + 1e-4))), 0.); }`,Uf=i=>`varying vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, ${i}, 1.); }`;async function Lb(i,e){let t=await Hi(Le.dir+"gok.json"),n=new Uint16Array(await wi(Le.dir+"gok.bin")),[s,r]=t.lo,[a,o]=t.dome,l=(p,h,_,d)=>{let m=new Uint16Array(_*d*4);for(let b=0;b<_*d;b++)m[b*4]=p[h+b*3],m[b*4+1]=p[h+b*3+1],m[b*4+2]=p[h+b*3+2],m[b*4+3]=15360;let x=new dn(m,_,d,Sn,en);return x.minFilter=x.magFilter=It,x.needsUpdate=!0,x},c=l(n,0,s,r),u=l(n,s*r*3,a,o),g=new Rn(await Fo(Le.dir+"gok.jpg"));u.wrapS=Zn,g.flipY=!1,g.generateMipmaps=!0,g.minFilter=Fn,g.anisotropy=e,g.needsUpdate=!0;let f=Math.PI/180;Object.assign(i,{tSkyD:{value:g},tSkyLo:{value:c},tDome:{value:u},uSkyWin:{value:new $e(t.win[2]*f,t.win[3]*f,t.win[4]*f,42)}})}async function l0(i,e){On&&await Lb(i,e);let t=new wt().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),n={value:new nt},s=new xt(t,new ut({vertexShader:Uf(".99999"),fragmentShader:Ab,uniforms:{...i,uInv:n},depthWrite:!1,depthFunc:Gs}));s.frustumCulled=!1,s.renderOrder=4,s.onBeforeRender=(f,p,h)=>n.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse).invert();let{uPano:r,...a}=i,o=new Xt(512,192,{type:en,minFilter:It,magFilter:It,wrapS:Zn,depthBuffer:!1});r.value=o.texture;let l=new xt(t,new ut({vertexShader:Uf("0."),fragmentShader:Rb,uniforms:a,depthTest:!1,depthWrite:!1})),c=new Gn,u=new Oi;l.frustumCulled=!1,c.add(l);let g=[[32,17,1,i.uIrr],[64,33,16,i.uGls]].map(([f,p,h,_])=>{let d=new Xt(f,p,{type:en,minFilter:It,magFilter:It,wrapS:Zn,depthBuffer:!1});return _.value=d.texture,{t:d,m:new ut({vertexShader:Uf("0."),fragmentShader:Cb,uniforms:{tP:{value:o.texture},uK:{value:h}},depthTest:!1,depthWrite:!1})}});return{mesh:s,update(f){let p=l.material;f.setRenderTarget(o),f.render(c,u);for(let{t:h,m:_}of g)l.material=_,f.setRenderTarget(h),f.render(c,u);l.material=p}}}var Fr=3,Pb="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",Ib=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tC, tH, tD; uniform mat4 uM; uniform vec2 uIn, uOut, uJ; uniform float uReset;`+bf+`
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
}`,Db=ht+Qs+gu+`
in vec2 vUv; out vec4 oC; uniform sampler2D tC, tD; uniform mat4 uIVP; uniform float uFr;
void main() {
  float z = textureLod(tD, vUv, 0.).r, a = textureLod(tC, vUv, 0.).a; vec4 q = uIVP * vec4(vec3(vUv, z) * 2. - 1., 1.); vec3 v = q.xyz / q.w - uCam; float D = length(v); v /= D; if (z >= 1.) D = 4000.;
  float hc = max(dot(uPlane.xyz, uCam) + uPlane.w, .05), he = (dot(uPlane.xyz, uCam + v * D) + uPlane.w) * (1. - a * smoothstep(420., 110., D)); // near ground follows the road's plane exactly; far land is wherever it is. Heights above the ground: of the camera, and where the ray ends (0 on the ground itself)
  hc += max(-he, 0.); he = max(he, 0.); // land that lies below the road (the lake plain) has its own layer hugging it: seen from higher above, through less of it
  float H = uFog.y, top = H * 9., t0 = 0., t1 = 1.; if (he > hc) t1 = min(1., (top - hc) / (he - hc)); else if (hc > top) t0 = min(1., (hc - top) / max(hc - he, 1e-4));
  float tau = 0.;
  if (t1 > t0) {
    float ha = mix(hc, he, t0), hb = mix(hc, he, t1), L = D * (t1 - t0), j = ign(gl_FragCoord.xy + uFr * 5.588), wa = exp(-ha / H), wb = exp(-hb / H), sum = 0.; bool slope = abs(hb - ha) > .02;
    const int N = ${Pn.fog};
    for (int i = 0; i < N; i++) { // more steps where the snow is densest
      float u = (float(i) + j) / float(N), h = slope ? -H * log(max(mix(wa, wb, u), 1e-5)) : ha, t = slope ? mix(t0, t1, (h - ha) / (hb - ha)) : mix(t0, t1, u);
      sum += streamers((uCam + v * (D * t)).xz, h, D * t); }
    float dense = sum / float(N) * (slope ? H * L / abs(hb - ha) * abs(wb - wa) : wa * L); tau = uFog.x * (dense + uFog.z * L * slab(ha, hb, H * 6.));
#ifdef LIT
    tau *= exp(-max(D * t1 - 40., 0.) / 90.); // on clear days the far plains lie still, and in the shade of the mountains: the films show no veil over them
#endif
  }
  float T = exp(-tau); oC = vec4(snowLight(v) * (1. - T), T);
}`,Fb=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tC, tD, tF; uniform vec2 uLens;
float far(vec2 p) { return uLens.y / (textureLod(tD, p, 0.).r * 2. - 1. + uLens.x); }
void main() {
  vec2 n = vec2(textureSize(tF, 0)), p = vUv * n - .5, f = fract(p); ivec2 i = ivec2(floor(p)), hi = ivec2(n) - 1; vec4 c = textureLod(tC, vUv, 0.), s = vec4(0.); float z = far(vUv), w = 0.;
  for (int k = 0; k < 4; k++) { ivec2 o = ivec2(k & 1, k >> 1), t = clamp(i + o, ivec2(0), hi); float e = far((vec2(t) + .5) / n), g = (o.x == 1 ? f.x : 1. - f.x) * (o.y == 1 ? f.y : 1. - f.y) / (.04 + abs(e - z) / min(abs(e), abs(z))) + 1e-5; s += texelFetch(tF, t, 0) * g; w += g; }
  s /= w; oC = vec4(c.rgb * s.a + s.rgb, c.a);
}`,Nb=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tT; uniform vec2 uPx; uniform float uFirst;

vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
vec3 tap(vec2 o) { vec3 c = texture(tT, vUv + o * uPx).rgb; if (uFirst > .5) { c = min(dec(c), vec3(40.)); c /= 1. + max(c.r, max(c.g, c.b)) * .04; } return c; }
void main() { oC = vec4((tap(vec2(-1., -1.)) + tap(vec2(1., -1.)) + tap(vec2(-1., 1.)) + tap(vec2(1., 1.))) * .25, 1.); } // 4 x 4 pixels into one`,c0=`
  vec3 bl = vec3(0.); vec2 gp = 1. / vec2(textureSize(tBl, 0)), gr = vec2(cos(ga), sin(ga));
  for (int i = 0; i < 5; i++) { float lv = float(i) + .6, r = exp2(lv) * .55; vec2 o = gr * r * gp;
    bl += (textureLod(tBl, vUv + o, lv).rgb + textureLod(tBl, vUv - o, lv).rgb + textureLod(tBl, vUv + vec2(-o.y, o.x), lv).rgb + textureLod(tBl, vUv - vec2(-o.y, o.x), lv).rgb) * (.035 + .0075 * float(i)); }`,Ub="precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tBl; void main() { float ga = .6;"+c0+" oC = vec4(bl, 1.); }",kb=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tT, tD, tS, tS2, tBl; uniform mat4 uM; uniform vec2 uOut, uSkFit, uSkFit2; uniform vec4 uBox, uBox2, uTone, uGhost; uniform vec3 uGrade; uniform float uShut, uFr, uSharp;
uniform sampler2D tO; uniform vec4 uBoxO[${Fr}], uFitO[${Fr}]; uniform vec2 uO[${Fr}], uLens; uniform ivec2 uNO;   // the other riders: how solid and how far away; how many of them stand behind the skater, and how many there are
${Qs}`+bf+`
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
${mn?"  vec3 bl = texture(tBl, vUv).rgb;":"  float ga = ign(gl_FragCoord.xy + uFr * 3.31) * 1.5708;"+c0}
  c = mix(c, bl, uTone.z); float far = uLens.y / (z * 2. - 1. + uLens.x);
  for (int i = 0; i < uNO.x; i++) rider(i, c, bl, far);
  // the skater stands in front of most of that glow; after a fall his board is a picture of its own, in front of him or behind
  vec2 s = gl_FragCoord.xy - uBox.xy; if (s.x > 0. && s.y > 0. && s.x < uBox.z && s.y < uBox.w) { vec4 k = texture(tS, s * uSkFit); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  s = gl_FragCoord.xy - uBox2.xy; if (s.x > 0. && s.y > 0. && s.x < uBox2.z && s.y < uBox2.w) { vec4 k = texture(tS2, s * uSkFit2); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  for (int i = uNO.x; i < uNO.y; i++) rider(i, c, bl, far);

  if (uGhost.z > 0.) { vec2 g = (vUv - uGhost.xy) * vec2(uOut.x / uOut.y, 1.); float r = length(g); c += vec3(.10, .95, .50) * uGhost.z * (smoothstep(.0105, .0085, r) * .55 + .45 * exp(-r * r * 9000.)); } // the lens's own reflection of the sun
${Le.ootf?`  c *= pow(max(dot(c, vec3(.27, .67, .06)), 1e-4) / .45, ${Le.ootf.toFixed(2)}); // the film's own system gamma: what makes the phone's picture look crisp
`:""}  c *= uTone.x; vec3 over = max(c - uTone.y, 0.) / (1. - uTone.y); c = min(c, vec3(uTone.y)) + (1. - uTone.y) * (1. - exp(-over));   // exposure, and a soft shoulder instead of clipping
  c = pow(c, vec3(1. / 2.2));
  vec2 w = vUv - .5; c *= 1. - dot(w, w) * uGrade.z; float L = dot(c, vec3(.3, .59, .11)); c = mix(vec3(L), c, uGrade.x); c = mix(c, c * c * (3. - 2. * c), uGrade.y);
  c += (h1(gl_FragCoord.xy + fract(uFr * .137) * 91.) - .5) * .014; oC = vec4(c, 1.);
}`;function u0(i,e){let t=new wt().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),n=new xt(t),s=new Gn,r=new Oi;n.frustumCulled=!1,s.add(n);let a=()=>new Ue,o=H=>({value:H}),l=(H,ee)=>new ut({glslVersion:bi,vertexShader:Pb,fragmentShader:H,uniforms:ee,depthTest:!1,depthWrite:!1}),c=l(Ib,{tC:o(null),tH:o(null),tD:o(null),uM:o(new nt),uIn:o(a()),uOut:o(a()),uJ:o(a()),uReset:o(1)}),u=l(kb,{tT:o(null),tD:o(null),tS:o(null),tS2:o(null),tBl:o(null),uM:o(new nt),uOut:o(a()),uSkFit:o(a()),uSkFit2:o(a()),uBox:o(new $e),uBox2:o(new $e),uTone:o(new $e(Le.exposure,Le.knee,Le.bloom,0)),uGhost:o(new $e),uGrade:o(new Y(...Le.grade)),uShut:o(.5),uFr:o(0),uSharp:o(.22),tO:o(null),uBoxO:o(Array.from({length:Fr},()=>new $e)),uFitO:o(Array.from({length:Fr},()=>new $e)),uO:o(Array.from({length:Fr},a)),uLens:o(a()),uNO:o(a())}),g={tC:o(null),tD:o(null),uIVP:o(new nt),uFr:o(0)},f=l(Db,{...e,...g}),p=l(Fb,{tC:g.tC,tD:g.tD,tF:o(null),uLens:o(a())}),h=mn?l(Ub,{tBl:o(null)}):null,_=l(Nb,{tT:o(null),uPx:o(a()),uFirst:o(1)}),d={minFilter:It,magFilter:It,type:en,generateMipmaps:!1},m=1,x=1,b=1,M,S,T,v=[],y=null,A=null,E=[],I=null,R=0,w=0,P=0,F=!0,B=new nt,O=new nt,z=new nt,U=new $e,J=(H,ee)=>{let oe=1,ve=0;for(;H>0;)oe/=ee,ve+=oe*(H%ee),H=Math.floor(H/ee);return ve},N=(H,ee)=>{n.material=H,i.setRenderTarget(ee),ee&&i.clear(!0,!1,!1),i.render(s,r)};function ie(H,ee,oe){let ve=9,Ce=9,we=-9,K=-9,fe=0;for(let q of H){if(U.set(q.x,q.y,q.z,1).applyMatrix4(B),fe+=U.w/H.length,U.w<.15)continue;let G=U.w,j=q.w*oe[0]/G,re=q.w*oe[5]/G;ve=Math.min(ve,U.x/G-j),we=Math.max(we,U.x/G+j),Ce=Math.min(Ce,U.y/G-re),K=Math.max(K,U.y/G+re)}return{x0:Math.max(0,Math.floor((ve*.5+.5)*m)-8),y0:Math.max(0,Math.floor((Ce*.5+.5)*x)-8),x1:Math.min(m,Math.ceil((we*.5+.5)*m)+8),y1:Math.min(x,Math.ceil((K*.5+.5)*x)+8),w:fe}}function Z(H,ee,{x0:oe,y0:ve,x1:Ce,y1:we},K,fe,q,G=0,j=K.width){let re=Ce-oe,ae=we-ve;if(re<=0||ae<=0)return fe.set(0,0,0,0);let Ee=Math.min(1,j/re,K.height/ae),Fe=Math.min(j,Math.ceil(re*Ee)),ke=Math.min(K.height,Math.ceil(ae*Ee));ee.setViewOffset(m*Ee,x*Ee,oe*Ee,x*Ee-ve*Ee-ke,Fe,ke),K.viewport.set(G,0,Fe,ke),K.scissor.set(G,0,Fe,ke),K.scissorTest=!0,i.setRenderTarget(K),i.setClearColor(0,0),i.clear(),i.render(H,ee),ee.clearViewOffset(),fe.set(oe,ve,re,ae),q.set(Ee/K.width,Ee/K.height,G/K.width,0)}function X(H){R=H,I?.dispose(),w=Math.min(m,Math.ceil(x*.46)),I=H?new Xt(w*H,Math.ceil(x*.46),{...d,samples:4}):null}let he={get scale(){return b},get width(){return m},get height(){return x},get inner(){return[M.width,M.height]},final:u,gather:c,snow:f,off:{fog:!1,glow:!1},resize(H,ee,oe){m=H,x=ee;for(let ve of v)ve.dispose();y?.dispose(),A?.dispose();for(let ve of E)ve.dispose();v=[0,1].map(()=>new Xt(m,x,{...d,depthBuffer:!1})),y=new Xt(Math.ceil(m/4),Math.ceil(x/4),{...d,depthBuffer:!1,generateMipmaps:!0,minFilter:Fn}),A=h?new Xt(y.width,y.height,{...d,depthBuffer:!1}):null,E=[[.64,.7],[.3,.2]].map(([ve,Ce])=>new Xt(Math.min(m,Math.ceil(x*ve)),Math.ceil(x*Ce),{...d,samples:4})),X(R),F=!0,he.setScale(oe??b)},riders(H){H!==R&&X(Math.min(H,Fr))},setScale(H){b=H,M?.dispose(),T?.dispose(),S?.dispose();let ee=Math.max(16,Math.round(m*b)),oe=Math.max(16,Math.round(x*b));M=new Xt(ee,oe,d),M.depthTexture=new ui(ee,oe,ln),T=new Xt(ee,oe,{...d,minFilter:St,magFilter:St,depthBuffer:!1}),S=new Xt(Math.ceil(ee/2),Math.ceil(oe/2),{...d,minFilter:St,magFilter:St,depthBuffer:!1})},cut(){F=!0},expose(H){u.uniforms.uTone.value.x=Le.exposure*H},render({cam:H,dt:ee,shutter:oe,worldScene:ve,skater:Ce,others:we=[],overlay:K,sunAt:fe,rehearse:q}){H.updateMatrixWorld(),B.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),O.copy(B).invert(),F&&z.copy(B),P++;let G=M.width,j=M.height,re=Math.max(8,Math.min(32,Math.round(8/(b*b)))),ae=P%re+1,Ee=J(ae,2)-.5,Fe=J(ae,3)-.5,ke=H.projectionMatrix.elements,Be=ke[8],Je=ke[9];ke[8]=Be-2*Ee/G,ke[9]=Je-2*Fe/j,i.setRenderTarget(M),i.setClearColor(0,0),i.clear(),i.render(ve,H);let W=!he.off.fog&&e.uFog.value.x>.002;W&&(g.uIVP.value.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse).invert(),g.tC.value=M.texture,g.tD.value=M.depthTexture,g.uFr.value=P%1024,e.uPix.value=2/ke[5]/S.height,N(f,S),p.uniforms.tF.value=S.texture,p.uniforms.uLens.value.set(ke[10],ke[14]),N(p,T)),ke[8]=Be,ke[9]=Je;let Qe=c.uniforms,De=u.uniforms,it=v[P&1],Ne=v[1-(P&1)];Qe.tC.value=(W?T:M).texture,Qe.tD.value=M.depthTexture,Qe.tH.value=Ne.texture,Qe.uM.value.multiplyMatrices(z,O),Qe.uIn.value.set(G,j),Qe.uOut.value.set(m,x),Qe.uJ.value.set(Ee,Fe),Qe.uReset.value=F?1:0,N(c,it),he.off.glow||(_.uniforms.tT.value=it.texture,_.uniforms.uPx.value.set(1/m,1/x),N(_,y),h&&(h.uniforms.tBl.value=y.texture,N(h,A)));let[pt,Ve]=Ce.parts.map(V=>ie(V.balls,H,ke)),Xe={x0:Math.min(pt.x0,Ve.x0),y0:Math.min(pt.y0,Ve.y0),x1:Math.max(pt.x1,Ve.x1),y1:Math.max(pt.y1,Ve.y1)},k=q||Ce.loose&&Math.min(E[0].width/(Xe.x1-Xe.x0),E[0].height/(Xe.y1-Xe.y0))<.85,C=Ce.mesh.geometry;if(De.uBox2.value.set(0,0,0,0),De.tS.value=De.tS2.value=E[0].texture,!k)Z(Ce.scene,H,Xe,E[0],De.uBox.value,De.uSkFit.value);else{let V=Ve.w<pt.w;Ce.parts.forEach(($,pe)=>{let de=V===(pe===1);C.setDrawRange($.from,$.count),Z(Ce.scene,H,pe?Ve:pt,E[pe],(de?De.uBox2:De.uBox).value,(de?De.uSkFit2:De.uSkFit).value),(de?De.tS2:De.tS).value=E[pe].texture}),C.setDrawRange(0,1/0)}let le=I?we.filter(V=>V.alpha>.01).slice(0,R).map(V=>({q:V,b:ie(V.balls,H,ke)})).filter(({b:V})=>V.w>.5&&V.x1>V.x0&&V.y1>V.y0).sort((V,$)=>$.b.w-V.b.w):[];le.forEach(({q:V,b:$},pe)=>{Z(V.scene,H,$,I,De.uBoxO.value[pe],De.uFitO.value[pe],pe*w,w),De.uO.value[pe].set(V.alpha,$.w)}),De.uNO.value.set(le.filter(({b:V})=>V.w>=pt.w).length,le.length),De.uLens.value.set(ke[10],ke[14]),De.tO.value=I?.texture||E[0].texture,De.tT.value=it.texture,De.tD.value=M.depthTexture,De.tBl.value=(A||y).texture,De.uM.value.copy(Qe.uM.value),De.uOut.value.set(m,x),De.uShut.value=ee>0&&!F?Math.min(1,oe/ee):0,De.uFr.value=P%1024,fe?De.uGhost.value.set(1-fe.x,1-fe.y,fe.z,0):De.uGhost.value.z=0,N(u,null),K&&i.render(K,H),z.copy(B),F=!1}};return he}var Si=mn?[[.45,.6],[.55,.6],[.65,.6],[.75,.62],[.87,.65],[1,.68],[1,.8]]:[[.5,.6],[.6,.6],[.75,.6],[1,.5],[1,.6],[1,.7],[1,.78],[1,.88],[1,1]],h0=3,f0=mn?3:6,Ob=864e5,d0=i=>Si[i][0]**2*(4.5+3.9*Si[i][1]**2);function p0(i,e,t){let n=i.getContext(),s=n.getExtension("EXT_disjoint_timer_query_webgl2"),r=[],a=[],o=[],l=null,c=f0,u=0,g=60,f=0,p=0,h=0,_=!1,d=!1,m=0,x=Si.length,b=0,M=0,S=0,T=y=>{M=y>c?360:0,c=y,g=40,f=p=m=0,a.length=0,e(...Si[y])},v=()=>{x=c,S=M>0?S+1:1,c>(h<13&&!_?h0:0)?T(c-1):!_&&(h<13||mn)&&(_=!0,x=Si.length,b=S=0,T(f0+1))};return{get info(){return{level:c,scale:Si[c],gpu:+f.toFixed(2),refresh:+h.toFixed(2),half:_,timer:!!s}},get now(){return Si[c]},measure(y){o.length=0,u=y},measuring(y){if(!u)return!1;if(o.push(y)<=u)return!0;let A=o.slice(1).sort((E,I)=>E-I)[u/3|0];return u=0,g=Math.max(g,20),A>45||Math.abs(A-h)<h*.15||(h=Math.max(4,A),_=mn&&A<13,x=Si.length,b=S=a.length=0,t?.()),!1},skip(){return _&&(d=!d)},begin(){s&&!l&&r.length<4&&(l=n.createQuery(),n.beginQuery(s.TIME_ELAPSED_EXT,l))},end(){l&&(n.endQuery(s.TIME_ELAPSED_EXT),r.push(l),l=null)},update(y,A){if(s)for(;r.length&&n.getQueryParameter(r[0],n.QUERY_RESULT_AVAILABLE);){let B=r.shift();if(!n.getParameter(s.GPU_DISJOINT_EXT)){let O=n.getQueryParameter(B,n.QUERY_RESULT)/1e6;f=p?f+(O-f)*.06:O,p++}n.deleteQuery(B)}if(_&&!d)return;if(g>0){g--;return}if(!h||y<3||y>120)return;let E=h*(_?2:1);a.push(y>E*1.45),a.length>300&&a.shift();let I=a.length,R=0,w=0;for(let B=0;B<I;B++)a[B]&&(w++,B>=I-60&&R++);if(m=R<2?m+1:0,M>0&&--M===0&&(b=S=0,x=Si.length),I>40&&R>7||I>=300&&w>5||M>0&&I>24&&R>3){v();return}if(c>=Si.length-1||m<90)return;let P=s&&p>20&&f*d0(c+1)/d0(c)<E*.7,F=A&&m>150&&b<5||m>360&&b<9;(P||F)&&(c+1<x||m>1500*Math.min(4,S))&&(P||b++,T(c+1))},get state(){return{level:c,half:_,hz:h?Math.round(1e3/h):0,at:Date.now()}},restore(y){return!h||!y||!(y.level>=0&&y.level<Si.length)||Math.abs(y.hz-1e3/h)>6||(_=h<13?!!y.half||mn:!!y.half&&mn&&Date.now()-y.at<Ob,!_&&h<13&&y.level<h0)?!1:(x=Si.length,b=S=0,T(y.level),M=360,!0)},pause(){a.length=0,g=Math.max(g,40),m=0}}}var Nr=Y,m0=()=>{let i=new Es;return i.setAttribute("position",new mt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i},zb=()=>new wt().setAttribute("position",new mt([-1,-1,0,3,-1,0,-1,3,0],3)),bu={transparent:!0,depthWrite:!1,depthTest:!1,blending:ga,blendSrc:va,blendDst:Tr,side:Zt},Bb=ht+`
attribute vec4 aB; uniform vec3 uRel, uBox, uFlow; uniform float uShut, uAsp, uCount; varying float vA, vS; varying vec2 vQ;
void main() {
  vec3 p = mod(aB.xyz * uBox + uFlow - uCam, uBox) - uBox * .5; p.z -= uBox.z * .36; p.y += 1.2;
  vec3 w0 = uCam + p; w0.xy += vec2(sin(uTime * 1.7 + aB.w * 40.), cos(uTime * 1.3 + aB.w * 23.)) * .12; vec3 w1 = w0 - uRel * uShut;
  vec4 a = projectionMatrix * viewMatrix * vec4(w0, 1.), b = projectionMatrix * viewMatrix * vec4(w1, 1.);
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), dir = B - A; float L = length(dir); dir = L > 1e-5 ? dir / L : vec2(1., 0.); vec2 nn = vec2(-dir.y, dir.x);
  float D = length(p), r = (.0036 + .0034 * aB.w) * 1.7 / max(D, 1.2) * 2.2; r = max(r, .0010); vec2 q = position.xy, o = (q.x > 0. ? B : A) + dir * q.x * r + nn * q.y * r; vQ = q; vS = L / r;
  vA = smoothstep(uBox.z * .8, uBox.z * .3, D) * smoothstep(1.4, 3.2, D) * (.35 + .65 * aB.w) * clamp(r * 2.4 / (L + r * 2.), .10, 1.);
  if (a.w < .3 || b.w < .3 || float(gl_InstanceID) > uCount) vA = 0.; gl_Position = vec4(vA > 0. ? o / vec2(uAsp, 1.) : vec2(9.), 0., 1.); }`,Hb=`precision highp float; varying float vA, vS; varying vec2 vQ; uniform vec3 uSkyLow;
void main() { float a = vA * smoothstep(1., .15, abs(vQ.y)) * smoothstep(1., .55, abs(vQ.x)); gl_FragColor = vec4(mix(uSkyLow, vec3(1.), .72) * a, a); }`,Vb=ht+`
attribute vec4 aP, aV, aS; uniform vec3 uCamV; uniform float uShut, uAsp; varying vec2 vQ; varying float vA, vK, vR, vH;
void main() {
  vQ = position.xy; vA = aV.w; vK = aS.x; vR = aS.y; vH = aS.z; float D = length(aP.xyz - uCam);
  vec4 a = projectionMatrix * viewMatrix * vec4(aP.xyz, 1.), b = projectionMatrix * viewMatrix * vec4(aP.xyz - (aV.xyz - uCamV) * uShut, 1.);
  if (vA <= 0. || a.w < .35 || b.w < .35) { gl_Position = vec4(9., 9., 0., 1.); return; }
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), m = (A + B) * .5, d = B - A; float L = length(d); d = L > 1e-5 ? d / L : vec2(1., 0.);
  float r = aP.w * projectionMatrix[1][1] / a.w; vA *= smoothstep(.5, 1.7, D) * r / (r + L * mix(.35, .8, vK));
  vec2 o = m + d * position.x * (r + L * .5) + vec2(-d.y, d.x) * position.y * r; gl_Position = vec4(o / vec2(uAsp, 1.), 0., 1.); }`,Gb=ht+`
varying vec2 vQ; varying float vA, vK, vR, vH; uniform vec3 uCol;
void main() {
  float r = dot(vQ, vQ); if (r > 1.) discard; float a;
  if (vK > .5) a = smoothstep(1., .35, r);
  else { float c = cos(vR * 6.28), s = sin(vR * 6.28); vec2 q = mat2(c, -s, s, c) * vQ; float n = N2(q * .11 + vR).r * .55 + N2(q * .27 + vR * 1.7).g * .30 + N2(q * .7 + vR * 2.3).b * .15; a = (1. - r) * (1. - r) * smoothstep(.22, .72, n + (1. - r) * .22); }
  a *= vA; vec3 col = uCol * mix(.90, 1.06, smoothstep(-.7, .8, vQ.y * .5 + vH)); gl_FragColor = vec4(min(col, 1.) * a, a); }`,Wb="varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",qb=ht+`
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
  gl_FragColor = vec4(min(c, 1.) * a, a); }`,Xb=ht+"attribute vec2 aE; varying vec2 vE; varying vec3 vW; void main() { vE = aE; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",Yb=ht+`varying vec2 vE; varying vec3 vW;
void main() { float x = abs(vE.x), n = N2(vW.xz * vec2(1.9, 1.7)).b, m = N2(vW.xz * .43 + .3).g, deep = smoothstep(.75, .25, x + (n - .5) * .5) * smoothstep(.15, .65, m + n * .4), rim = smoothstep(.55, .80, x) * smoothstep(1., .85, x) * n * .55; float a = vE.y * max(deep * .52, rim);
  
#ifdef LIT
  gl_FragColor = vec4(mix((uSkyC + uSunC * uSun.y * uSunK) * 1.12, uSkyC * .85, step(rim, deep)) * a, a);
#else
  gl_FragColor = vec4(OUT(mix(uNearSnow * 1.12, uNearSnow * vec3(.66, .73, .82), step(rim, deep))) * a, a);
#endif
}`,wu=4,Ta=80,Kb=.07;function g0(i,e){let t=new Gn,n=2600,s=m0();s.setAttribute("aB",new ti(new Float32Array(n*4).map(()=>Math.random()),4)),s.instanceCount=n;let r=new ut({vertexShader:Bb,fragmentShader:Hb,uniforms:{...e,uRel:{value:new Nr},uFlow:{value:new Nr},uBox:{value:new Nr(26,11,30)},uShut:{value:1/60},uAsp:{value:1},uCount:{value:300}},...bu}),a=new xt(s,r);a.frustumCulled=!1,a.renderOrder=2,t.add(a);let o=900,l=m0(),c=P=>{let F=new ti(new Float32Array(o*4),4);return F.setUsage(Ro),l.setAttribute(P,F),F},u=c("aP"),g=c("aV"),f=c("aS");l.instanceCount=0;let p=new ut({vertexShader:Vb,fragmentShader:Gb,uniforms:{...e,uCamV:{value:new Nr},uShut:{value:1/90},uAsp:{value:1},uCol:{value:new Nr}},...bu}),h=new xt(l,p);h.frustumCulled=!1,h.renderOrder=1,t.add(h);let _=new ut({vertexShader:Wb,fragmentShader:qb,uniforms:{...e,uK:{value:0},uAsp:{value:1},uCol:p.uniforms.uCol},...bu}),d=new xt(zb(),_);d.frustumCulled=!1,d.renderOrder=3,d.visible=!1,t.add(d);let m=Array.from({length:o},()=>({x:new Nr,v:new Nr,l:0,m:1,r:.1,g:1,a:0,k:0,q:0,h:0})),x=0;function b(P,F,B,O){let z=O.path(B.s).th+B.phi,U=Math.sin(z),J=Math.cos(z),N=Math.min(1,Math.abs(B.slip)*2.2+B.brake*.9+B.deep*.7+F*.3);for(let ie=0;ie<P*2;ie++){let Z=m[x=(x+1)%o],X=Math.random()<.34,he=Math.random()<.4?.36:-.38,H=Math.random()<.5?-.1:.1;O.at(B.s,B.d,.02,Z.x),Z.x.x+=U*he+J*H,Z.x.z+=-J*he+U*H;let ee=(Math.sign(H)*(.5+Math.random()*1.1)-B.slip*6.5)*(.5+N)+(Math.random()-.5)*F*2.4,oe=B.v*(.3+Math.random()*.42),ve=(.35+Math.random()*(X?2.2:1.3))*(.5+N*.9);Z.v.set(U*oe+J*ee,ve,-J*oe+U*ee),Z.k=X?1:0,Z.q=Math.random(),Z.h=Math.random()-.3,Z.m=Z.l=X?.3+Math.random()*.35:.45+Math.random()*.75+F*.1,Z.r=X?.003+Math.random()*Math.random()*.011:.05+Math.random()*.09,Z.g=X?0:.22+N*.55,Z.a=X?.95:(.13+Math.random()*.2)*(.45+.75*N)*(F?.62:1)}}function M(P,F,B,O,z){if(!F.length)return;let U=Math.hypot(B.x,B.z);for(let J=0;J<P;J++){let N=m[x=(x+1)%o],ie=F[Math.floor(Math.random()*F.length)],Z=Math.random()<.6,X=Math.random()*6.283,he=(.3+Math.random())*(.5+U*.07+O*1.3),H=.25+Math.random()*.5;N.x.set(ie.x+(Math.random()-.5)*.3,ie.y+.03,ie.z+(Math.random()-.5)*.3),N.v.set(B.x*H+Math.cos(X)*he,(.4+Math.random()*(Z?2:1.2))*(.45+U*.045+O*.8),B.z*H+Math.sin(X)*he),N.k=Z?1:0,N.q=Math.random(),N.h=Math.random()-.3,N.m=N.l=Z?.3+Math.random()*.45:.5+Math.random()*.8+O*.25,N.r=Z?.003+Math.random()*Math.random()*.014:.06+Math.random()*.12,N.g=Z?0:.28+O*.3+U*.015,N.a=Z?.95:(.07+Math.random()*.15)*(.45+.6*z)}}function S(P,F){d.visible=P>.004,_.uniforms.uK.value=F?P:-P}function T(P,F,B,O,z){let U=F.aspect;r.uniforms.uAsp.value=p.uniforms.uAsp.value=_.uniforms.uAsp.value=U,r.uniforms.uCount.value=Math.min(n,z),P>0&&r.uniforms.uFlow.value.addScaledVector(O,P),r.uniforms.uRel.value.copy(O).sub(B),p.uniforms.uCamV.value.copy(B),p.uniforms.uCol.value.copy(e.uNearSnow.value).multiplyScalar(1.15);let J=0;for(let N of m){if(N.l<=0||(N.l-=P,N.l<=0))continue;let ie=1-N.l/N.m;if(N.k)N.v.y-=9.8*P,N.v.multiplyScalar(1-.9*P);else{let Z=Math.min(1,3.4*P);N.v.x+=(O.x*.35-N.v.x)*Z,N.v.z-=N.v.z*Z*.8,N.v.y+=(.1-N.v.y)*Z*.7}N.x.addScaledVector(N.v,P),u.array.set([N.x.x,N.x.y,N.x.z,N.r+N.g*Math.sqrt(ie)],J*4),g.array.set([N.v.x,N.v.y,N.v.z,N.a*(N.k?1-ie*ie:(1-ie)*(1-ie)*Math.min(1,ie*14))],J*4),f.array.set([N.k,N.q,N.h,0],J*4),J++}l.instanceCount=J,h.visible=J>0,u.needsUpdate=g.needsUpdate=f.needsUpdate=!0}let v=new wt,y=new vt(new Float32Array(wu*Ta*6),3),A=new vt(new Float32Array(wu*Ta*4),2),E=[];y.setUsage(Ro),A.setUsage(Ro);for(let P=0;P<wu;P++)for(let F=0;F<Ta-1;F++){let B=(P*Ta+F)*2;E.push(B,B+1,B+2,B+1,B+3,B+2)}v.setAttribute("position",y),v.setAttribute("aE",A),v.setIndex(E);let I=new xt(v,new ut({vertexShader:Xb,fragmentShader:Yb,uniforms:e,...bu}));I.frustumCulled=!1,I.renderOrder=4.3;let R=Array.from({length:wu},()=>[]);function w(P,F){let B=0;P.forEach((O,z)=>{let U=R[z],J=U[1];(!J||Math.hypot(O.x-J.x,O.z-J.z)>Kb)&&(J&&Math.hypot(O.x-J.x,O.z-J.z)>2.5&&(U.length=0),U.unshift({x:O.x,y:O.y,z:O.z,a:0}),U.length>Ta&&U.pop()),U[0].x=O.x,U[0].y=O.y,U[0].z=O.z,U[0].a=F[z];for(let N=0;N<Ta;N++,B++){let ie=U[Math.min(N,U.length-1)],Z=U[Math.min(N+1,U.length-1)],X=U[Math.max(0,Math.min(N,U.length-1)-1)],he=X.x-Z.x,H=X.z-Z.z,ee=Math.hypot(he,H)||1,oe=.03;he*=oe/ee,H*=oe/ee;let ve=N<U.length?ie.a*Math.min(1,(U.length-1-N)/12):0;y.array.set([ie.x-H,ie.y+.012,ie.z+he,ie.x+H,ie.y+.012,ie.z-he],B*6),A.array.set([-1,ve,1,ve],B*4)}}),y.needsUpdate=A.needsUpdate=!0}return{overlay:t,tracks:I,roll:w,emit:b,scrape:M,veil:S,update:T,clear(){for(let P of m)P.l=0;for(let P of R)P.length=0}}}var un=(i,e,t)=>new Y(i,e,t),pi=Math.PI/180;var x0=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),zf=(i,e=0,t=0)=>new _t().setFromEuler(new wn(e*pi,i*pi,t*pi,"YXZ")),kf=(i,e=0,t=0)=>new _t().setFromAxisAngle(un(0,0,1),-t*pi).multiply(zf(i,e,0)),Nt=21.8,Su=(i,e,t,n)=>{let s=Math.cos(i*pi),r=Math.sin(i*pi);return[e*s-t*r,Nt,e*r+t*s,n-i,0]},Eu={ride:{hip:[-6,75,10],P:[126,36,0],C:[156,57,0],H:[175,12,0],fL:[-3,Nt,-25,130,0],fR:[-5,Nt,23,98,0],k:[-26,18],hL:[-32,-42,-24],hR:[32,-44,-4],e:[22,-34],c:.4},cross:{hip:[-4,82,6],P:[128,26,0],C:[158,42,0],H:[176,8,0],fL:[-3,Nt,-25,129,0],fR:[-5,Nt,23,97,0],k:[-26,20],hL:[-47,-30,-24],hR:[45,-33,6],e:[8,-22],c:.32},stand:{hip:[7,86,6],P:[150,6,-3],C:[163,10,3],H:[181,4,-2],fL:[-3,Nt,-20,150,0],fR:[22,10.2,14,146,0],k:[-24,-6],hL:[-26,-42,-15],hR:[25,-45,-7],e:[10,-20],c:.6},tuck:{hip:[-2,80,21],P:[158,72,0],C:[172,92,0],H:[180,40,0],fL:[-1,Nt,-20,151,0],fR:[1,Nt+6,14,158,34],k:[-12,-8],hL:[-7,7,33],hR:[8,10,35],e:[84,-86],c:.5},carveR:{hip:[30,71,5],P:[120,26,26],C:[156,44,33],H:[170,10,12],fL:[-3,Nt,-25,128,0],fR:[-5,Nt,23,97,0],k:[-24,-20],hL:[-55,-3,-16],hR:[34,-48,-10],e:[-14,-34],c:.25},carveL:{hip:[-37,60,10],P:[128,34,-22],C:[160,50,-30],H:[186,10,-10],fL:[-3,Nt,-25,128,0],fR:[-5,Nt,23,98,0],k:[-34,24],hL:[-42,-40,12],hR:[52,-10,-26],e:[14,-8],c:.25},lowR:{hip:[36,46,4],P:[118,16,33],C:[162,40,44],H:[162,2,12],fL:[-3,Nt,-26,124,0],fR:[-5,Nt,24,94,0],k:[-45,-32],hL:[-50,12,-14],hR:[92,6,-3,"w"],e:[-22,-46],c:.14,gR:[.55,0,.8]},lowL:{hip:[-52,36,11],P:[126,34,-35],C:[166,40,-47],H:[194,4,-10],fL:[-3,Nt,-26,124,0],fR:[-5,Nt,24,94,0],k:[-18,40],hL:[-92,6,-2,"w"],hR:[53,8,-20],e:[-10,-8],c:.14,gL:[-.5,0,.85]},driftR:{hip:[39,45,4],P:[112,16,34],C:[164,40,44],H:[171,2,12],fL:Su(38,-3,-26,126),fR:Su(38,-5,24,96),k:[-45,-20],hL:[-48,16,-16],hR:[96,6,-1,"w"],e:[-22,-46],c:.14,board:[38,0],gR:[.45,0,.9]},driftL:{hip:[-52,37,9],P:[134,34,-34],C:[170,40,-47],H:[189,4,-10],fL:Su(-38,-3,-26,126),fR:Su(-38,-5,24,96),k:[-18,40],hL:[-93,6,0,"w"],hR:[53,9,-20],e:[-10,-8],c:.14,board:[-38,0],gL:[-.4,0,.9]},slide:{hip:[-40,37,14],P:[148,34,-30],C:[174,42,-50],H:[184,2,-8],fL:[27,Nt,-8,168,0],fR:[-18,Nt,4,176,0],k:[33,-45],hL:[-88,6,6,"w"],hR:[56,14,-14],e:[18,-30],c:.08,board:[62,6],gL:[-.35,0,.9]},push0:{hip:[1,78,-6],P:[172,20,2],C:[176,26,0],H:[180,6,0],fL:[-2,Nt,-20,172,0],fR:[21,12,-30,176,-8],k:[-8,1],hL:[-26,-34,-26],hR:[30,-34,16],e:[17,-40],c:.5},push1:{hip:[3,74,-4],P:[174,24,3],C:[174,28,0],H:[180,6,0],fL:[-2,Nt,-20,172,0],fR:[22,10.2,6,176,4],k:[-7,6],hL:[-28,-38,-8],hR:[30,-38,-8],e:[20,-30],c:.5},push2:{hip:[1,75,-8],P:[178,32,2],C:[170,36,0],H:[180,8,0],fL:[-2,Nt,-20,172,0],fR:[21,20,52,176,48],k:[-1,15],hL:[-28,-30,20],hR:[26,-30,-30],e:[32,-21],c:.5},push3:{hip:[0,77,-8],P:[178,28,0],C:[173,32,0],H:[180,8,0],fL:[-2,Nt,-20,172,0],fR:[19,38,40,176,62],k:[-2,27],hL:[-28,-34,4],hR:[27,-34,-16],e:[23,-26],c:.5},half:{hip:[-4,78,14],P:[142,50,0],C:[162,70,0],H:[177,24,0],fL:[-2,Nt,-22,141,0],fR:[-2,Nt+2.4,19,128,13],k:[-20,6],hL:[-36,-16,22],hR:[36,-14,28],e:[46,-52],c:.42},halfR:{hip:[17,72,13],P:[138,44,17],C:[160,62,23],H:[170,18,9],fL:[-2,Nt,-22,141,0],fR:[-2,Nt+2.4,19,128,13],k:[-22,-8],hL:[-50,-8,6],hR:[38,-36,14],e:[18,-44],c:.36},halfL:{hip:[-23,70,14],P:[144,46,-16],C:[164,64,-20],H:[186,18,-8],fL:[-2,Nt,-22,141,0],fR:[-2,Nt+2.4,19,128,13],k:[-25,8],hL:[-42,-30,16],hR:[50,-20,2],e:[32,-42],c:.36},tuckR:{hip:[17,75,20],P:[152,70,15],C:[165,89,20],H:[173,40,8],fL:[-1,Nt,-20,151,0],fR:[1,Nt+6,14,158,34],k:[-14,-9],hL:[-5,8,33],hR:[10,8,35],e:[84,-80],c:.5},tuckL:{hip:[-22,74,20],P:[166,70,-15],C:[183,89,-19],H:[189,40,-8],fL:[-1,Nt,-20,151,0],fR:[1,Nt+6,14,158,34],k:[-16,-12],hL:[-12,5,33],hR:[5,9,35],e:[78,-82],c:.5}},mi=Object.keys(Eu);var Ei=mi.map(i=>{let e=Eu[i],t=e.board||[0,0];return{hip:un(...e.hip),P:kf(...e.P),C:kf(...e.C),H:kf(...e.H),fL:un(...e.fL),fR:un(...e.fR),qL:zf(e.fL[3],e.fL[4]),qR:zf(e.fR[3],e.fR[4]),k:e.k,e:e.e,r:e.r||[0,0],hL:un(...e.hL),hR:un(...e.hR),gL:e.gL&&un(...e.gL).normalize(),gR:e.gR&&un(...e.gR).normalize(),wL:e.hL[3]==="w"?1:0,wR:e.hR[3]==="w"?1:0,c:e.c,by:t[0],br:t[1],on:[e.fL,e.fR].map(n=>n[1]>=Nt-1&&n[1]<=Nt+7?1:0)}});function Of(i,e){let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=new Y().crossVectors(n,t);return new nt().makeBasis(t,s,n)}function y0(i){let e=i.map(N=>un(N.w[12],N.w[13],N.w[14])),t=i.map(N=>N.p),n=Object.fromEntries(i.map((N,ie)=>[N.n.replace("Bip01_",""),ie])),s=i.length,r=i.map(()=>new _t),a=i.map(()=>un(0,0,0)),o=new Array(s).fill(!1),l=N=>n[N],c=new nt,u=[];{let N=new Set,ie=Z=>{N.has(Z)||(t[Z]>=0&&ie(t[Z]),N.add(Z),u.push(Z))};for(let Z=0;Z<s;Z++)ie(Z)}let g=N=>{let ie=t[N];a[N].copy(e[N]).sub(e[ie]).applyQuaternion(r[ie]).add(a[ie])},f=["L","R"].map((N,ie)=>{let Z=H=>e[l(N+"_Finger"+H)].clone(),X=Z(2).sub(e[l(N+"_Hand")]).normalize(),he=Z(4).sub(Z(1)).normalize();return Of(X,he.cross(X).multiplyScalar(ie?-1:1)).transpose()});function p(N,ie,Z,X,he,H,ee,oe){let ve=l(N),Ce=l(ie),we=l(Z),K=r[l(X)];g(ve);let fe=e[Ce].clone().sub(e[ve]),q=e[we].clone().sub(e[Ce]),G=fe.length(),j=q.length(),re=he.clone().sub(a[ve]),ae=Math.max(Math.min(oe||re.length(),(G+j)*.996),Math.abs(G-j)+1);re.normalize();let Ee=(G*G+ae*ae-j*j)/(2*G*ae),Fe=G*Math.sqrt(Math.max(0,1-Ee*Ee)),ke=e[we].clone().sub(e[ve]).normalize(),Be=H.clone().addScaledVector(ke,-H.dot(ke)).normalize().applyQuaternion(h.setFromUnitVectors(ke,d.copy(re).applyQuaternion(_.copy(K).invert()))).applyQuaternion(K).applyAxisAngle(re,ee*pi),Je=Be.clone().cross(re),W=a[ve].clone().addScaledVector(re,Ee*G).addScaledVector(Be,Fe),Qe=a[ve].clone().addScaledVector(re,ae),De=(it,Ne,pt)=>{let Ve=Ne.normalize();c.makeBasis(Ve,Je,new Y().crossVectors(Ve,Je)).multiply(Of(pt,H).transpose()),r[it].setFromRotationMatrix(c),o[it]=!0};De(ve,W.clone().sub(a[ve]),fe),g(Ce),De(Ce,Qe.sub(W),q),g(we)}let h=new _t,_=new _t,d=un(0,0,0),m=un(0,0,0),x=[0,0],b=[0,0],M=[0,0],S=[0,0],T=un(0,6.5,0),v=new _t,y=new _t,A=un(0,0,1),E=un(0,-.25,-1),I=un(0,-1,0),R={by:0,br:0},w={hip:un(),hL:un(),hR:un(),fL:un(),fR:un(),P:new _t,C:new _t,H:new _t,qL:new _t,qR:new _t};function P(N,ie,Z=N){let X=0,he=0;for(let q of["hip","hL","hR","fL","fR"])w[q].set(0,0,0);x.fill(0),b.fill(0),M.fill(0),S.fill(0);let H=0,ee=0,oe=0,ve=0,Ce=0,we=(q,G,j,re)=>{re===0?q.copy(G):q.slerp(G,j/(re+j))};for(let q=0;q<Ei.length;q++){let G=N[q],j=Z[q],re=Ei[q];if(G>1e-4){for(let ae of["hip","fL","fR"])w[ae].addScaledVector(re[ae],G);for(let ae=0;ae<2;ae++)x[ae]+=re.k[ae]*G,S[ae]+=re.on[ae]*G;we(w.P,re.P,G,X),we(w.qL,re.qL,G,X),we(w.qR,re.qR,G,X),X+=G,ve+=re.by*G,Ce+=re.br*G}if(j>1e-4){for(let ae=0;ae<2;ae++)b[ae]+=re.e[ae]*j,M[ae]+=re.r[ae]*j;we(w.C,re.C,j,he),we(w.H,re.H,j,he),he+=j,H+=re.c*j,ee+=re.wL*j,oe+=re.wR*j}}if(o.fill(!1),R.by=ve,R.br=Ce,v.copy(w.H),ie){if(ie.k&&(x[0]+=ie.k[0],x[1]+=ie.k[1]),w.hip.add(ie.hip),w.P.premultiply(ie.P),w.C.premultiply(ie.C),w.H.premultiply(ie.H),v.premultiply(ie.C),ie.yaw){h.setFromAxisAngle(d.set(0,1,0),-ie.yaw*pi);for(let[q,G,j]of[[w.fL,w.qL,0],[w.fR,w.qR,1]])S[j]<.5||(q.applyQuaternion(h),G.premultiply(h))}if(ie.deck){let q=(ve+(ie.yaw||0))*pi;for(let[G,j,re]of[[w.fL,w.qL,0],[w.fR,w.qR,1]])h.setFromAxisAngle(d.set(Math.sin(q),0,-Math.cos(q)),ie.deck*S[re]*pi),G.sub(T).applyQuaternion(h).add(T),j.premultiply(h)}}let K=l("Pelvis");a[K].copy(w.hip),r[K].copy(w.P),o[K]=!0,["Spine","Spine1","Spine2"].forEach((q,G)=>{let j=l(q);g(j),r[j].copy(w.P).slerp(w.C,[.3,.7,1][G]),o[j]=!0});{let q=l("Neck");g(q),r[q].copy(w.C).slerp(w.H,.5),o[q]=!0;let G=l("Head");g(G),r[G].copy(w.H),o[G]=!0}p("L_Thigh","L_Calf","L_Foot","Pelvis",w.fL,A,x[0]),p("R_Thigh","R_Calf","R_Foot","Pelvis",w.fR,A,x[1]);for(let[q,G]of[["L_Foot",w.qL],["R_Foot",w.qR]]){let j=l(q);g(j),r[j].copy(G),o[j]=!0}let fe=a[l("Spine2")];for(let q=0;q<Ei.length;q++){let G=Z[q];if(G<1e-4)continue;let j=Ei[q];for(let[re,ae,Ee]of[[w.hL,j.hL,j.wL],[w.hR,j.hR,j.wR]])m.copy(ae),Ee||(ie&&m.applyQuaternion(ie.C),m.add(fe)),re.addScaledVector(m,G)}for(let[q,G,j,re,ae]of[["L",w.hL,b[0],1,M[0]],["R",w.hR,b[1],-1,M[1]]]){let Ee=l(q+"_UpperArm"),Fe=l(q+"_Clavicle"),ke=De=>{let it=a[l("Spine2")].clone().add(e[Ee].clone().sub(e[l("Spine2")]).applyQuaternion(w.C)),Ne=De.clone().sub(it).normalize(),pt=un(re,0,0).applyQuaternion(w.C),Ve=new Y().crossVectors(pt,un(0,1,0).applyQuaternion(w.C)).normalize();r[Fe].copy(w.C).premultiply(new _t().setFromAxisAngle(Ve,(Ne.y*14+4)*pi)),g(Ee)};a[Fe].copy(e[Fe]).sub(e[t[Fe]]).applyQuaternion(y.copy(w.C).slerp(v,.5)).add(a[t[Fe]]),o[Fe]=!0,ke(G);let Be=0;for(let De=0;De<Ei.length;De++){let it=Z[De];if(it<1e-4)continue;let Ne=re>0?Ei[De].hL:Ei[De].hR;m.copy(Ne),(re>0?Ei[De].wL:Ei[De].wR)||(ie&&m.applyQuaternion(ie.C),m.add(fe)),Be+=it*m.distanceTo(a[Ee])}Be/=he,ie&&ke(G.add(re>0?ie.hL:ie.hR)),p(q+"_UpperArm",q+"_Forearm",q+"_Hand",q+"_Clavicle",G,E,j,Be);let Je=l(q+"_Forearm"),W=l(q+"_Hand");g(W),r[W].copy(r[Je]).multiply(h.setFromAxisAngle(d.copy(e[W]).sub(e[Je]).normalize(),ae*pi));let Qe=0;d.set(0,0,0);for(let De=0;De<Ei.length;De++){let it=re>0?Ei[De].gL:Ei[De].gR;!it||Z[De]<1e-4||(d.addScaledVector(it,Z[De]),Qe+=Z[De])}Qe&&r[W].slerp(h.setFromRotationMatrix(c.multiplyMatrices(Of(d,I),f[re>0?0:1])),x0(.35,1,Qe)),o[W]=!0}return F(H),R.wl=ee,R.wr=oe,R}function F(N){for(let ie of u){if(o[ie]||t[ie]<0)continue;g(ie);let Z=/^Bip01_([LR])_Finger(\d)(\d?)$/.exec(i[ie].n);if(r[ie].copy(r[t[ie]]),Z){let X=Z[1]==="L",he=+Z[2],H=Z[3]===""?0:+Z[3];if(he>0){let ee=e[l(Z[1]+"_Finger"+he+"1")].clone().sub(e[l(Z[1]+"_Finger"+he)]).normalize(),oe=e[l(Z[1]+"_Finger4")].clone().sub(e[l(Z[1]+"_Finger1")]).normalize(),ve=oe.addScaledVector(ee,-oe.dot(ee)).normalize(),Ce=(N*(H===0?62:H===1?78:48)+(he-2.5)*3*N)*pi*(X?1:-1);r[ie].multiply(new _t().setFromAxisAngle(ve,Ce))}}}}function B(N,ie,Z){o.fill(!1);let X=(he,H)=>{let ee=l(he);he==="Pelvis"?a[ee].copy(N):g(ee),r[ee].copy(H),o[ee]=!0};X("Pelvis",ie.Pelvis),["Spine","Spine1","Spine2"].forEach((he,H)=>X(he,h.copy(ie.Pelvis).slerp(ie.Spine2,[.3,.7,1][H]))),X("Neck",h.copy(ie.Spine2).slerp(ie.Head,.5)),X("Head",ie.Head);for(let he of["L_","R_"]){X(he+"Clavicle",ie.Spine2);for(let H of["UpperArm","Forearm","Hand","Thigh","Calf","Foot"])X(he+H,ie[he+H])}F(Z)}let O=un(1,1,1),z=new nt,U=new nt;return{solve:P,play:B,mats:N=>{for(let ie=0;ie<s;ie++)z.makeTranslation(-e[ie].x,-e[ie].y,-e[ie].z),U.compose(a[ie],r[ie],O).multiply(z),U.toArray(N,ie*16);return N},X:a,Q:r,rest:e,id:n,par:t,N:s,out:R}}var di=Object.fromEntries(mi.map((i,e)=>[i,e])),v0=[.4,1.3,.6,.95];function _0(i,e){e.fill(0);let t=1,n=i.brake;e[di.slide]=t*n,t*=1-n;let s=i.push;if(s>0){let h=(i.ph%1+1)%1,_=[.05,.3,.56,.8,1.05],d=0,m=h<.05?h+1:h;for(;d<3&&m>=_[d+1];)d++;let x=(m-_[d])/(_[d+1]-_[d]),b=v0[d],M=v0[(d+1)%4],S=Math.min(1,Math.max(0,(x*x*x-2*x*x+x)*b+(3-2*x)*x*x+(x*x*x-x*x)*M));e[di["push"+d]]+=t*s*(1-S),e[di["push"+(d+1)%4]]+=t*s*S,t*=1-s}e[di.stand]=t*i.stand,t*=1-i.stand;let r=h=>{let _=Math.min(1,.5*(h+Math.sqrt(h*h+.012))/1.12);return .62*_+.38*x0(0,1,_)},a=r(i.lean),o=r(-i.lean),l=Math.max(0,1-a-o),c=i.tuck,u=1-Math.abs(2*c-1),g=Math.max(0,2*c-1),f=Math.max(0,1-2*c),p=i.deep||0;e[di.ride]=t*f*l*(1-i.busy),e[di.cross]=t*f*l*i.busy,e[di.half]=t*u*l,e[di.tuck]=t*g*l;for(let[h,_,d]of[["R",a,Math.min(1,Math.max(0,i.drift||0))],["L",o,Math.min(1,Math.max(0,-(i.drift||0)))]])e[di["half"+h]]=t*u*_,e[di["tuck"+h]]=t*g*_,e[di["carve"+h]]=t*f*_*(1-p),e[di["low"+h]]=t*f*_*p*(1-d),e[di["drift"+h]]=t*f*_*p*d;return e}var Zb=.13,Aa=20,Tu=32767,Jb=1e4;function M0(i,e){let{cols:t,parts:n,list:s,shapes:r}=e,a={name:"",no:-1,hit:0,w:0,side:0,ahead:0,up:0,turn:Object.fromEntries(n.map(u=>[u,new _t])),board:{side:0,ahead:0,up:0,turn:new _t},shape:new Float32Array(r)},o=null;function l(u){let g=Math.abs(u.slip)>.3&&u.snow<.6,f=g?-u.fdir:u.fdir,p=(g?"H":"")+(f>0?"R":"L"),h=u.v+(Math.random()-.5)*3;return o=s[u.which]||s.filter(_=>_.kind===p).reduce((_,d)=>Math.abs(d.v-h)<Math.abs(_.v-h)?d:_),a.name=o.name,a.no=s.indexOf(o),a.hit=o.hit,c(0)}function c(u){let g=Ie(u*60,0,o.n-1.001),f=Math.floor(g),p=g-f,h=(o.row+f)*t,_=h+t,d=(b,M)=>(i[h+b]*(1-p)+i[_+b]*p)/M,m=(b,M)=>b.set(d(M,Tu),d(M+1,Tu),d(M+2,Tu),d(M+3,Tu)).normalize();a.w=Ze(0,Zb,u),a.side=d(0,Aa*100),a.up=d(1,Aa),a.ahead=d(2,Aa*100);let x=3;for(let b of n)m(a.turn[b],x),x+=4;a.board.side=d(x,Aa*100),a.board.up=d(x+1,Aa),a.board.ahead=d(x+2,Aa*100),m(a.board.turn,x+3),x+=7;for(let b=0;b<r;b++)a.shape[b]=d(x+b,Jb);return a}return{begin:l,read:c,now:a}}var $b=[.0712,.0493,.0745,.0639,.0631,.0792,.077,.0835,.0739],jb=Uint8Array.from(atob("Md0ayf3vTVggL98eyffyTF0qLd4cx/ftSWIrKtcLwvjlQ2gnJs7zvvfjOW4nI8viv/ftK3MpIs/aw/X9HXUpIdPXxfUJDnYiH9fVxPcRAnccGdvYw/sV+3cVFOLdwwIY83cJE+zjwQkb53X1EvjlvQ8b13LeCA/ZtxIayWzL9jXHsBEcwmG95VjAqQchwjy43mfEpPgiyfO33lHNp+0Z2LW93Q3SteYO8JnE2sTV1OIADo7M3KXb9ODyJIjT5KHnCt7iLIbc76b2H9rXKYbl+r8GMNneFYPnAOcOPd75+oLhAQAKRecQ5YHVAQgKTe4d14HMARUWVPIszILD/yweW/I6w4W9/TgNXvNBvoi+ADLtXfU/vovEBxPjVvcxwpDPDNz7Svocy5vgDa8jPAEF1K3wCaQ8Mgr51bzzBrpGMRQKzLzgA9xNNBsnxLPK//BLNho7wqfB+PhAORZGxZ297gAsPxJKypq75AwUSBFLzpm73xX9UBBJ0pm+3Q70UAtF15vD4fMBRv8/253J59oROvI53J/N6tcXNus3257M6d0MMuk82p7H5OPzJ+xH2KK+4erjF/NO16m15PLhC/xL2q+z6vji/QY75Le67/jk4xAf9cPL8PXnyRkCBc3b7/Lpth7yC9Pg7fLrrB7sDN/h7fftqxvsDPjk7QLvrRjtDRTp7Q3xsw/uESjy7BbzuP/xGTj/6Rf1vvP2I0UP5xP3xfH5KE0b5w34zvT6J1Il6Qn50vj5JFYx7wr70fvxIlk99wr80PvmH1hC/QL91PrcG1NBAfT+3fjaFUw9A+b+6PrfEEc7Bd3/8APlDkQ7Btb/7xHlEEM8C9D/6h7cE0Q7FdD/6CLNFUQ4Itv/6CHAF0EyKfX/6hy7GDgpKRb+7Ba7GCwZKDH+8RDBFhsDJkH9+QTNFArtI0b7/fXcEv/dIEf6+uztEPvQHEr48e34Df7IFk726/D9CQLFCk306/L9AwjI/Ejx7fT7/RHQ80Du9fH7+hze7jjrBuP9+CLv7TDoGNAE+ib+7yfkG8UR/C0J8xzgFcMg/jYT9hHcFsQq/j0d9QrXH8Ms/0El8QjSIb8uAkQr6wjNFbouBkgx5AjIB7UuB0s23gfD/bErA0442ga++q0n/VE71wW5/qkm9FQ91QK1AqUm7FZA2fuwAqEk5FhC4fCs+58f21lC6+Oo8J0a0VhA8dml6ZoWx1g98tWi65UTwVg6+NOh8ZIQv1U4CNOl+pEJwE05H9S0BZL/xEI9MtTMC5PzyTc7Q9DjDJnk0DAuVs33BKrN4CkQaNMP+cm08iPsc+Eq8fyiAxvHeuhH7jmVEwulfd9g8WKMKPOQf8xw+HOGPtuHf7x48nmCSc6Ffrd73XyBSMqGd8J8xn6CPcuMZ9Z8uX+GLcuZTux8t36TG8CwO/p7unytDK3TLvp6wXjUC54JIvN3zHP2GZQ+GfJ2420RO41gDwN3CWQoXYl1/ix2O1c5aol86lByXkxKbI57311maEpSZZZy3GFPakhRWJ5m3F4xaD1HQqNZ21ggZSU/K6dO2FMdYws8Has+1EwVYPg9GLEp1D0EXOpAF7oY2R38UtlDF8YM4+gHNrdHFc0J7cMWDplIEc0L9ron+5ZEEMsP/7o1/qc8E9AQBrxAB8UzFtsLD8ZACdAtFeQBHecrCdEmEOX1KxATDN8fCODuNSYNC/YX/9juNycOBAMQ9dXwKRII/PsN6ePzDvX79OkR4f3z9OHh7tUb4BHw6dnD7MMg5xHr7N+6870V8v3f8/jHAMEH/ejQ/hvpD8n/BtnICzIQHtX5A9DEGTcXJuT389C5JzEAIvn74tapMybrGAsA1dmZOwndDwsC1eWRP+DPB/3+3QCdQsHB//T26RXIR6629fLr9yT7T5+t6vPmCDswV5Gm3vDmGVhbW4mkzeTpLWdwWYmkuNTrO2t5S5CmpMXmPGJ3Mpiml7fhMUhwE5+mk7LdGytk86iqkrvaBCRUz7i6lNbV9y1GrsndmfHO8S1Im9sPoP/P7xxfk/Y7pgLa7wxwkCdZqADy8A1zkFdrqv0J9RNvlGpxsPgW/xJcnHBzvPAdCw04pXByzOsiEAQLqnBw2esoEfrwrm9t3ekzEvDmsm1q3eE9E+nitGln2dVBEOXhtWFl1sxADOPjslZl1cg+BefvrEpn1sw+APQDqTVq2tY++goaqBdt2+A89RopqQJw1OU68Rotqv9yx+o16xAqqvxzuvYv3wYhqexysQUt1f8do85xrg0v0v0lmrRwsQox0gM4k6dwxAQ30hZRkaBv4wZBzi1kj5ps+hdOyD5sj5ZqADBXwUVvj5RlA0xctzJpkpReCGBerQZOmpRTEmlep+cDqpdIHWtYo+S41aM0ImpIofOWFMMUH2syov+INgTxDW4YpgSEPz/a9HH6rAaEQlrS4HPdtgaFRWTP1HTIwgaHRmfF03O3zACJQGmz3XKp0/aNMmWe93Ce3e6SIVmTGm6Z7OaYEkSRPWuW/uCjBjCQWGiVCduxAB2RZWKSD9zD+gqTaVOQGeDV8P2XaTGSKunn6e2gavWWPvX/9NGvaLmeVAAcD7XKZJuraAkxLarvXZK6cg47SLAJVo/HeA9DXr4QTY/PewxIac4SQ5DSfQdLbeYVOpLQfgFNcQgaOJfNfv1QdR8hQaDGffpSeiYqU6q9ffdQfSQ3Y7azfPRMfiFHbMeqe/NIfR5Rbt6id/RHfBpVavOdbvVGehRRYQOiXfZCcw5GURC4Qfg3ZQsyLhLuGfglVA0eBgYn9PIXQw4R9PA33OYTMgsN9+Aw09gWJAcRBN4e1socGwceCtcH3r0mGQouCMHx6rQyHQ46/ane+7A5IxU875rQDbE7KR4025TJHbc8LCYoyJDEKsBALy0fvo6/M8dHMTQVvIy6NspOMj0Kwou2NMlRM0QAy4q0LMhQMUD91oq1GslKLS0A6Iu7/co+KwUHApDJ3csoLdkOFZnZw8kOM78OIKTlssX2N7IFJrXupcHdO6z5Kdb6oMHDQaXwLP8CocauSJ7kNiIAqtCjTJnUTT32vtueTJrJZlfp3eGcSp/HdGne/eWbSKzNeXDWI+WdQsnYfHLRSeKjPPnhfnXLXduvOCbff3fHZtO7NULafnfFZcnEMFndfXfGW73MK2noe3fOR7bTJXDseXjbMrbaG3PheHjpJLzgDHXXdnjzGMXl+3bScHf8DNLq7XfQY3UIA93s5HXPVHMZ/Obq3nDNQHEq9/Pm3mPLHm419AXi4UrI92c49BPo5x7F3Vo2+xf27+3CzE43AhQC9s2/vkg6AxIE+7y7tEg8/BAA/7m4skg69Q/9A7+0tEI47wz8CMmwuDY25Qn+D9GtvS412wX+GNOpwzE42gD8Ic2myEE83vr4KcKjzlo/5vbwL7mg1GpB7PTlMLef3G0+8PLdLryk4mw69O7bKMXD3mg2+OvgIMoA0mYz/uvoGsUpwmcxBO/sFLs6s2otC/bvC7VGq2spEgDz/rJTqWslGgv68a9ermkjIRcE5qxjuGUiJCYO2rNfyGIgHjQS0sRY3GEcED8Q0N1O7l8T/kQH0PpF/FcF7Eb70BlDCiry2kLw0jRIF9vfyDzo1kRSHq7QujXj3ExaHp7Ery3d3kZgE5y9qybY2TdkAp65qiDVziZi8aC9rxrTwhxa4J7FtxTRvRhO0pfTwgvTvhFCyJDkzwTZxP80wI3x3gPly+Qot4377Qb11MsirJEC8gwH3b4hppYH7RAU7L8nrZ0D4g4aA8Mxu6b42QIgIsQ+zLrq1O4pPsFE2t7e098wUbU+5AXc2NoxXqg07x7g39otYKA0/B3q59wlWpxEDA72698bRZtYIPwB7OYSJJtjNPQM6/QG/qBkP/EY5gj54axfRu4i3hvs0sBRSuwq1S3dxtY4Te8v0EHNvvsfTv8u0lDCvCsSTxQp2Vi+vkoITiMj5F3Av1f4TSoi7GHBwVvnTDEs7GS8xV7ZSjs55mazzl/ORURD3Waq3WG/Q0FH12Sm7mWtRyZI1V2oAmmeTANK2FWuHWqZS/JJ4E64OmibQvRF60TFTmGlLQA/9zbUWFGzDQo5AybbWT3B7QYqDAnaWTTT3vgSGN7dWjPt3+r4J8TuWi4N5uTnMsYJXCQu6ujfNtYdYCFK5vPaOeojZyde3QDZOf4kbjFt2AbcNg4ocjtz3ATiMRgvbj5v5P/kKhw3ZUBl6v3mIhs9V0ZV7P/wFRZFRk1C7QH/BwtQOU838wENAP5aMkw7/QgU/fVhL0NJBh0b++9jKz1NDC8h9ehgGD8nDysm8OJZ+EfeDRIo8d1U4FCzAOsm+dtU21Oj9MkgA9xW5E6d7rwZC+ZT7ESZ7b4YD/pJ7j2Z9s8bDxI27DmaBeYcChsk6jObGPkbAQQa6CedKP8b+egX4w+fLvIf+OIX3+ygLuIk+vMX38iiKN0o/BkX4LWjIeIp+zQR3bOlGuYp8TD71rSmE+Mn5h3fza2nDdYl4wbNyKKoCMUk5/LCyZypAbol7OW6zZup9Lcr7du0z52p5b407tevzaKp3sY97terwqup19NG6tuosbqox/JP3+SopNartSdTyvCrnvu7q0xVt/i0nxb7p1lTsvvDpSVNpV9NufzWry5up2RBxP3ouzV4qWYwzv31x0N6sl8d2Pf8zU96zU4G5/P/xVZ1Ay7v9+8BuVhiOQ3hA+UEslEeV/DcEOIJrkjQZtfaHO0Rq0GsbcvWJAkcqDudc8bTLSEkqDCYeMbQNyclqSGWfMnLPh4iqwuWfs7DQBEVsPiXf9O8Pg7/uv+ef9q3OBfmyB+0fuG0LRfT30bied+zHPvQ+l0ScNe0BsrVGWQ7X86276bhOmVUTca53ZfuV2VTNbu81pj2aWdIHLHA1pz6b2tIDKrE15z+c29S/aPK15wFeG9Y6ZrQ3KkNe2dZ1pLZ5M4QfFRWy43l6AMKez9SyYrx5Sz+ejdN0or020PkdzVD5Y3wzFO8cTUwBJbou1yZbDgcJKLfrF+IazgQPq/WoGCDbi8LUMXPmV+BchELWfTJl16CdegLXjDEll2EdcsJX1O8lVeIc78KWmevlUyRbbgTTnKhljWiZqkcQXiYmRa+W5QcOHuUov3lSogVMHyVtOkSMYgIJHyn3dcyGo37GH3LE8hFBZTxDX36RLtW8pzw+HwmZq9m66MB1nhHdahz7KsguWxafad877Aypldif6t/77Mwm09of7F+6rMdl1Nofbh75LEImFJje7524LT9nUpaeMJx2b//pkBOdMdp0dYMtzdAatNfzPMb0SwyWulSygUm6hItSgFCygwu/egwQQ8xzAYwC8g2OBYa0fovE7o6LhsD2vgpFLw5JBP64QgjEcwyGwAC4SEeCuUnFesT3SwVAvMbD94a2iQJ+PASCtwN1xoE7eoMBt8B1BcP5+gHCegH1RQe6OkGEu4V3Aon7OMJHO8b5AIs79YLIvAa5wcv8s4NJfEW5RQw9dMOJfMW3h4v9uYNJPUW1Rwo9QQMIPwR0gwe9B8JGgYJ1Poa9SYFFQwE2+gf+Bj+Fg0H5tQh+AX5GQ4L9M4X8ff4HQsO/9UH5vP3IAUQB9/52vz0IvcQDt/tzgvuIuUKFdbcxR/qIdb5GsfIwjjqHc3lIba5x1HtEsbYK6evzmX2BcTNMp2k1HEE/cbCMJqa2XUY/My5K5qW6HMn+dOxMpmYA3As8NSsRZieHWwo59GqW5q2M2Uf5cmyZqTqSVkQ58LFXcI+XjwD6b7qRvl0bBQA674XKTN9b/AF7MUyEFt/b9gK7tU6+HJ/bcsI8OU25n5+bcYC9Oou3n97bsIBAeQl3Hl5bL4DE+Ec4Gx2Y7kEGekT6FpxV7YHEfwO70FmUr4KBg8P9StYVc8L/xsQ/SZHV+QC7iILBC47Uu7x1CYBBT02QuPkvyn0/0U3K9XntC7k9z8+EN/2tzTY8y9O9v4IwTjU7hxf6hwUzDXe5Apm5y4Y0i3v3Ptl5TUZ1SYC2u1Y5jUb2CMN3uEd9zIZ3SAP4NTOFzYU6BsN38SuLEMR9BQJ4LylMU4Q/RAG3cemNEgMBgcE1uisOzYFFvkAzxG3QhX4KOz8yi2/SebrMuH5yT/BTLrfNNf7yErFS6nSNM3+ykXQRLXMM8L8zzXtNdPRML334B0XEP/kKcf1+Qsw3yn+H9v+Ag42yD0PFu4L+SA1yjgOE/gP8ywq2w4EGQEV/SQZ4+P/HBwiEwYO2uUCEzotIeQN1AIB/k41HNIL2CH441U9CND/3yfvz1dE7d/q5iLqx1lJ3PrP6Rvpwl5J1xS86RTmvmVG1yC36xbgwmg91By36Brcz2YxyAaz2BrZ4WMiu/CuyhPX8WAVtOmsyQvT914Usuyu0QTR9lwbsO+x3fzV71kmruu15/Hf51QwreG46OTt5U00rNm84tj65UczqtG/1tL+50Mtqc7CytP960ElqtvFxtX/80EZrPfIyNIEAD8NsAvLy8oDCzoEtgrNy8f5DDT3w//PydDqAS3r2/jUyuTh9SXt9vrZz/nk7B37CAHS0wXw5hkEDQbK1Qn25B8BDf3F1Ajk5inxCum+0APV8jTe/NyzyvnaAz/U4tSqx+jmEk3Qxdekx9jtIVvPseSfys/sMWbQqP2dx8rmRGnRpBmeub7eWWjVoCyfqbbTaWbenDafo7XJcmTvmT2gobfAdmAJmUegm7O6eVgnnFKglKS2e0VKolqfkJexfCNmsF6fkZWwfPtyxV2elJ+we9543ladmbWveMh39FGcoc2rdLF0/1KbreCoa51rAlaawe6oW45bAFWb4vqvRIpE/0yfAAi9KIwwATCyDxbTBZUhA/nYHiXz46ISAMEEODkawbP1+KYbTko8pcPN8aIdWlBMmMuy66EbX0hTk8+n4ZodYjRXktmm2ZUiYx9Xlvin2JskXhBRoCGr3K4fVQNGsDOz5MkSSgE1xSW/7OkHPRIb4P/N7w4GLiX9/c3d7ykHICjwFrfw8TMBFBz2J7wA+yz+AA4KLMkHDRz74vUeJ9YBIAf7wccqGeDyK/EEraAtA+bfKOsRqJEm6O7OGvgdrJEc1frHBwYdvKUU0AzR+QIX1M0Q0h3i+NsO4vcL1iLu/rYF4hAH3R71Aa/93BsH5Bn2/7Ty3ScK5hf1+bnk5jAO5Bbx8rrY8DIT4Rju6bvM8i4Y4x/u4sS+6y8Z6ifw4de05zoQ8C304+mt7UUG6C705Pin/k0E1yzu5g+iElQGzSjl7S+gGlsE0CPZ9kOiFlz+2B3QAT+wDlP74x7SDi3NCD358CPcGxcEAhD0/yXuIgMp/OHnECX8JvAu+tbUIycBK9wr9uPJNCr6MM0k6/nIPi/uNcsZ3QvPQzfsN9AQ0Q/YSUL1NdcTywfkTE4L"),i=>i.charCodeAt(0)),Bf=new Int8Array(jb.buffer),Au=Bf.length/9;function b0(i,e){let t=(i*20%Au+Au)%Au,n=Math.floor(t),s=t-n,r=s*s*(3-2*s)*.5+s*.5;for(let a=0;a<9;a++)e[a]=(Bf[n*9+a]*(1-r)+Bf[(n+1)%Au*9+a]*r)*$b[a];return e}var w0=ht+`
attribute float aLap; varying vec3 vW,vP,vN; varying float vLap;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main(){ vP=position; vN=normal; vLap=aLap;
#ifdef IZ
 vSv=aSv;
#endif
 vec3 p=warpP(position); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,S0=ht+Uo+`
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
`,Hf="precision highp isampler2DArray;"+ht+`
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
 vSG=max(sg,0.); vN=mat3(modelMatrix)*n; vec4 w=modelMatrix*vec4(P,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,E0=ht+gu+`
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
  c *= uDim;
  vec4 low = before(vW); c = c * low.a + low.rgb; // the snow that streams past his feet
  if (uAir > 0.) c = FIN(c, vW, length(vW - uCam)); // anybody but the one the camera follows stands in the haze like the land around him
  oC = vec4(max(c, 0.), 1.);
}`,T0=ht+"uniform float uHalf; out vec2 vP; void main(){ vP=position.xz*uHalf; vec4 w=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }",A0=`precision highp float; precision highp sampler2DArray; in vec2 vP; out vec4 oC;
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
  float e = max(abs(vP.x), abs(vP.y)) / uHalf, a = (1. - pow(g, .85)) * smoothstep(1., .72, e) * uA; oC = vec4(vec3(.0001, .0002, .0003) * a, a); }`,Go=ht+"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Wo=ht+`varying vec3 vW; void main(){ float D=length(vW-uCam); float a=.45*exp(-D*uAtm.y*.09)*smoothstep(420.,120.,D); 
#ifdef LIT
#ifdef H3
 a*=.62*smoothstep(330.,60.,D);
#endif
 gl_FragColor=vec4(.10,.11,.13,min(1.,a*1.3));
#else
 gl_FragColor=vec4(OUT(vec3(.50,.56,.63)),a);
#endif
 }`,R0=ht+"varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uTime*5.+uv.x*9.)*.07*(1.-abs(uv.x*2.-1.)); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",C0=ht+`varying vec2 vUv; varying vec3 vW; uniform sampler2D uFl; void main(){ vec3 c=texture(uFl,vUv).rgb*(.86+.10*sin(uTime*5.+vUv.x*9.+.8)); 
#ifdef LIT
 gl_FragColor=vec4(atmos(lin(c)*(uSkyC*2.6+uSunC*uSunK*.30),vW,length(vW-uCam)),0.);   // the low sun shines through the cloth
#else
 gl_FragColor=vec4(OUT(atmos(c*mix(vec3(1.),uCloud*1.1,.4),vW,length(vW-uCam))),1.);
#endif
 }`;var rs=(i=0,e=0,t=0)=>new Y(i,e,t),Ti=Math.PI/180,Ru=12,ew={int8:Int8Array,uint8:Uint8Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array};async function tw(i){let e=new Uint8Array(await new Response(new Blob([await wi("sk.gz")]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t={},n=0;for(let[s,[r,a]]of Object.entries(i)){let o=ew[r],l=o.BYTES_PER_ELEMENT,c=a[0],u=a.slice(1).reduce((f,p)=>f*p,1),g=new o(c*u);for(let f=0;f<u;f++,n+=c*l){let p=n+c,h=p+c,_=h+c,d=0;if(l===1)for(let m=0,x=f;m<c;m++,x+=u)g[x]=d=d+e[n+m]|0;else if(l===2)for(let m=0,x=f;m<c;m++,x+=u)g[x]=d=d+(e[n+m]|e[p+m]<<8)|0;else for(let m=0,x=f;m<c;m++,x+=u)g[x]=d=d+(e[n+m]|e[p+m]<<8|e[h+m]<<16|e[_+m]<<24)|0}t[s]=g}return t}function Vf(i,e,{order:t,from:n}){let s=t.length;for(let r of t){let[a,o=a]=n[r];if(a!==void 0)for(let l=0;l<i.length;l+=s*e)for(let c=0;c<e;c++)i[l+r*e+c]+=i[l+a*e+c]+i[l+o*e+c]>>1}}function nw(i,e){let t=new Float32Array(e*3);for(let n=0;n<e;n++){let s=i[n*2]/127,r=i[n*2+1]/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let l=(1-Math.abs(r))*(s>=0?1:-1),c=(1-Math.abs(s))*(r>=0?1:-1);s=l,r=c}let o=Math.hypot(s,r,a);t.set([s/o,r/o,a/o],n*3)}return t}function Cu(i,e,t,n,s){let r=new _r(i,e,t,n);return Object.assign(r,{minFilter:St,magFilter:St,generateMipmaps:!1,unpackAlignment:1},s),r.needsUpdate=!0,r.onUpdate=()=>r.image.data=null,r}async function L0(i,e){let t=await Hi("sk.json"),n=await tw(t.parts),s=t.n,r=t.ng,a=t.keys.length,o=a-t.falls.shapes;Vf(n.d,3,t),Vf(n.dn,2,t),Vf(n.sg,2,t);let l=new wt,c=(z,U,J,N)=>l.setAttribute(z,new vt(U,J,N));c("position",Float32Array.from(n.pos,z=>z/150),3),c("normal",nw(n.nor,s),3),c("uv",n.uv,2,!0),c("aMat",Float32Array.from(n.mat),1),c("aSI",Float32Array.from(n.si),4),c("aSW",n.sw,4,!0),l.setIndex(new vt(n.idx,1));let u=1024,g=Math.ceil(r/u),f=Math.ceil(s/u),p=new Int16Array(u*g*a*4),h=new Uint8Array(u*f*a*2),_=new Int8Array(u*g*4*4);for(let z=0;z<a;z++){for(let U=0,J=z*u*g*4;U<r;U++,J+=4){let N=U*a+z;p[J]=n.d[N*3],p[J+1]=n.d[N*3+1],p[J+2]=n.d[N*3+2],p[J+3]=n.dn[N*2]*2+128|n.dn[N*2+1]*2+128<<8}for(let U=0,J=z*u*f*2;U<s;U++,J+=2){let N=U*a+z;h[J]=n.sg[N*2]*5.1,h[J+1]=n.sg[N*2+1]*5.1}}for(let z=0;z<4;z++)for(let U=0;U<r;U++)for(let J=0;J<3;J++)_[(z*u*g+U)*4+J]=n.fl[U*12+z*3+J];let d=Cu(p,u,g,a,{format:Rr,type:Mo,internalFormat:"RGBA16I"}),m=Cu(h,u,f,a,{format:ni,type:_n}),x=Cu(_,u,g,4,{format:Rr,type:_o,internalFormat:"RGBA8I"}),b=Cu(n.ga,t.gn,t.gn,o,{format:$n,type:_n,minFilter:It,magFilter:It}),[M,S,T,v]=await Promise.all(["A_alb.jpg","A_nor.jpg","B_alb.jpg","B_nor.jpg"].map(z=>i(z))),y=z=>({value:z}),A=t.bones,E=y(o),I=[["Pelvis","Spine2",.17],["Spine2","Neck",.18],["Head","Head",.11],["L_UpperArm","L_Forearm",.075],["R_UpperArm","R_Forearm",.075],["L_Forearm","L_Hand",.065],["R_Forearm","R_Hand",.065],["L_Thigh","L_Calf",.1],["R_Thigh","R_Calf",.1],["L_Calf","L_Foot",.08],["R_Calf","R_Foot",.08]],R=mi.map(z=>t.keys.indexOf(z)),w=["tuck","tuckL","tuckR"].map(z=>mi.indexOf(z)),P=["ride","cross"].map(z=>mi.indexOf(z)),F=["hL","hR"].map(z=>mi.map(U=>Eu[U][z][3]==="w"?1:0)),B=t.keys.flatMap((z,U)=>z.includes("+")?[[...z.split("+").map(J=>mi.indexOf(J)),U]]:[]);function O(z={}){let U=new Float32Array(A*4*4),J=new dn(U,A,4,Sn,ln),N=y(new Int32Array(Ru)),ie=y(new Float32Array(Ru*2)),Z=y(new Ue),X=y(1),he=new ut({glslVersion:bi,vertexShader:Hf,fragmentShader:E0,side:Zt,uniforms:{...e,tD:y(d),tS:y(m),tF:y(x),tB:y(J),uK:N,uWk:ie,uFl:Z,uFF:E,uNG:y(r),uDS:y(t.ds),aA:y(M),aN:y(S),bA:y(T),bN:y(v),uGc:y(rs(.3,.33,.38)),uSnowy:y(.5),uCaked:y(0),uTint:y(new $e(...z.tint||[0,0,0,0])),uAir:y(z.away?1:0),uRip:y(0)}}),H=new ut({glslVersion:bi,vertexShader:Hf,fragmentShader:"precision highp float; out vec4 oC; void main() { oC = vec4(1.); }",side:Zt,uniforms:he.uniforms}),ee=new xt(l,he),oe=new xn;ee.frustumCulled=!1,ee.matrixAutoUpdate=oe.matrixAutoUpdate=!1,oe.add(ee);let ve=new xt(new Ss(2,2).rotateX(-Math.PI/2),new ut({glslVersion:bi,vertexShader:T0,fragmentShader:A0,uniforms:{...e,tG:y(b),uK:N,uWk:ie,uA:X},transparent:!0,depthWrite:!1,depthTest:!1,blending:ga,blendSrc:va,blendDst:Tr})),Ce=y(Array.from({length:I.length+1},()=>new $e)),we=y(Array.from({length:I.length+1},()=>new $e)),K=y(t.gr/100);Object.assign(he.uniforms,{uCa:Ce,uCb:we}),Object.assign(ve.material.uniforms,{uCa:Ce,uCb:we,uHalf:K,uFF:E,uGR:y(t.gr/100)}),ve.matrixAutoUpdate=!1,ve.renderOrder=4.5,ve.frustumCulled=!1;let fe=y0(t.names.map((D,Q)=>({n:D,p:t.parent[Q],w:[1,0,0,0,0,1,0,0,0,0,1,0,...t.rest[Q],1]}))),q=M0(n.fm,t.falls),G=Object.fromEntries(t.falls.parts.map(D=>[D,new _t])),j=rs(),re=new Float32Array(mi.length),ae=[new Float32Array(mi.length),new Float32Array(mi.length)],Ee=[new Float32Array(a),new Float32Array(a)],Fe=!0,ke=0,Be={hip:rs(),P:new _t,C:new _t,H:new _t,hL:rs(),hR:rs(),k:[0,0],deck:0,yaw:0},Je=new wn(0,0,0,"YXZ"),W=new nt,Qe=new nt,De=new nt,it=new nt,Ne=new nt,pt=[new nt,new nt],Ve=new _t,Xe=rs(),k=rs(1,1,1),C=rs(),le=[["Pelvis",.36],["Spine2",.38],["Head",.38],["L_Hand",.26],["R_Hand",.26],["L_Forearm",.2],["R_Forearm",.2],["L_Calf",.22],["R_Calf",.22],["L_Foot",.28],["R_Foot",.28]].map(([D,Q])=>[fe.id[D],Q]),V=Array.from({length:le.length+4},()=>new $e),$=t.wheels.map(()=>rs()),pe=new Array(9).fill(0),de=(D,Q,ce,xe)=>Math.sin(D*Q+xe)*.6+Math.sin(D*ce+xe*1.7)*.4;function ne(D,Q,ce){let xe=Q.elements;for(let Se=0;Se<3;Se++)U.set([xe[Se],xe[4+Se],xe[8+Se],xe[12+Se]],(Se*A+D)*4);U.set([ce.x,ce.y,ce.z,ce.w],(3*A+D)*4)}let se=12,ue=10;function Re(D,Q,ce){let xe=Math.min(.05,Math.max(0,Q.t-ke)),Se=Fe||Q.snap,me=Q.t,Te=Q.m,_e=Math.min(1,Q.speed/17),He=Q.fall,Ae=1-(He?He.w:0);ke=Q.t;for(let Ge=0;Ge<2;Ge++){let yt=ae[Ge];if(_0({...Q,lean:Ge?Te.up:Te.low,tuck:Ge?Te.tuckU:Te.tuckL,brake:Ge?Te.brakeU:Te.brakeL,push:Te.push,stand:Te.stand,deep:Te.deep,drift:Te.drift,busy:Te.busy},re),Q.force){re.fill(0);for(let[Ct,L]of Object.entries(Q.force))re[mi.indexOf(Ct)]=L}let Jt=0;for(let Ct=0;Ct<re.length;Ct++)yt[Ct]=Se?re[Ct]:yt[Ct]+(re[Ct]-yt[Ct])*Math.min(1,xe*30),yt[Ct]<.002&&(yt[Ct]=0),Jt+=yt[Ct];for(let Ct=0;Ct<yt.length;Ct++)yt[Ct]/=Jt}Fe=!1;let Pe=Q.vib*(Math.sin(me*58)*.22+Math.sin(me*31+1)*.3+Math.sin(me*11.3)*.5)+Q.brake*_e*(Math.sin(me*47)*.35+Math.sin(me*29+1)*.5),Oe=Math.max(-.6,Math.min(.6,Te.up-Te.low))*Ae,je=Math.min(1,w.reduce((Ge,yt)=>Ge+ae[1][yt],0)),At=P.reduce((Ge,yt)=>Ge+ae[0][yt],0),rt=Ze(9,29,Q.speed)*(1-je)*(1-.8*Te.sail)*Ae,bt=Math.min(1.5,1-Ze(3.5,12,Q.speed)+1.3*Te.sail)*(1-je)*(1-(Q.stand||0))*(1-(Q.push||0))*Ae,kt=(.3+.85*Math.min(1,Q.speed/14))*(1-.62*je)*(1-.35*Math.min(1,Math.abs(Te.low)))*(1-.8*(Q.stand||0))*(1-.7*(Q.push||0))*Ae,Ht=b0(me+(z.beat||0),pe),Wi=Math.sin(me*1.9+.6*Math.sin(me*.23))*Ae,vi=(Q.stand||0)*Ae,[xi,ur]=F.map(Ge=>Math.min(1,Ge.reduce((yt,Jt,Ct)=>yt+Jt*ae[1][Ct],0)));Be.hip.set(Ht[3]*kt*.8+Te.sway*Ae,Ht[4]*kt*.8+(de(me,1.35,2.9,2)*.5+Pe+Te.rise+Te.bob+Wi*.35)*Ae-(6*rt-4.5*bt)*At,de(me,1.1,2.3,4)*1.2*_e+2*rt+Te.fore*Ae),Be.P.setFromEuler(Je.set((de(me,1.5,3.3,1)-Ht[2]*kt*.3-Te.pitch*.3*Ae)*Ti,-Te.twist*.3*Ae*Ti,(-Ht[0]*kt*.55+Te.sway*.45*Ae)*Ti)),Be.C.setFromEuler(Je.set((de(me,1.4,3.1,5)+Pe*.5-Ht[2]*kt*.6-(8*rt-7*bt)*At-(Te.pitch+Wi*.7*(1-je))*Ae)*Ti,(de(me,.9,2.1,1)*2.2-Oe*16-Te.twist*Ae)*Ti,(-(Ht[0]+Ht[1]*.6)*kt-Te.roll*Ae)*Ti)),Be.H.setFromEuler(Je.set((de(me,.8,1.9,2)*1.2-Ht[2]*kt*.15-Te.nod*Ae)*Ti,Math.max(-.66,Math.min(.66,(de(me,.5,1.3,8)*3-Te.look*20)*Ti-Te.gaze))*Ae,(-Ht[0]*kt*.25+Te.roll*.4*Ae)*Ti)),Be.deck=Te.deck*se*Ae+Ht[3]*kt*.22,Be.yaw=Te.yaw*Ae,Be.k[0]=Te.kL*Ae,Be.k[1]=Te.kR*Ae;let qi=(1-.8*je)*Ae;Be.hL.set(Ht[5]*kt*.85+Te.hL[0],(Ht[6]*kt*.85+Pe+Te.hL[1])*(1-xi),de(me,1.3,3.8,3)*2.2+Te.hL[2]+vi*Wi*.6).multiplyScalar(qi*(1-.7*xi)),Be.hR.set(Ht[7]*kt*.85+Te.hR[0],(Ht[8]*kt*.85+Pe+Te.hR[1])*(1-ur),de(me,1.5,3.4,9)*2.2+Te.hR[2]-vi*Wi*.6).multiplyScalar(qi*(1-.7*ur));let Ci=Ae>0?fe.solve(ae[0],Be,ae[1]):fe.out;if(He){if(j.set(0,He.up,0),Ae>0){j.lerp(fe.X[fe.id.Pelvis],Ae);for(let Ge in G)G[Ge].copy(fe.Q[fe.id[Ge]]).slerp(He.turn[Ge],He.w)}fe.play(j,Ae>0?G:He.turn,.25)}for(let Ge=0;Ge<fe.N;Ge++)W.makeTranslation(-fe.rest[Ge].x,-fe.rest[Ge].y,-fe.rest[Ge].z),Qe.compose(fe.X[Ge],fe.Q[Ge],k).multiply(W),ne(Ge,Qe,fe.Q[Ge]);let fs=Ne.copy(D).invert().multiply(ce).multiply(W.makeRotationY(-(Ci.by*Ae+Be.yaw)*Ti));W.makeTranslation(0,6.5,0).multiply(Qe.makeRotationZ(-(Ci.br*Ae+Be.deck)*Ti)).multiply(De.makeTranslation(0,-6.5,0)),it.multiplyMatrices(fs,W),it.decompose(Xe,Ve,C),ne(fe.N,it,Ve);for(let Ge=0;Ge<2;Ge++){let yt=Ge?37:-37;W.makeTranslation(0,0,yt).multiply(Qe.makeRotationY((Ge?1:-1)*Be.deck*ue*Ti/se)).multiply(De.makeTranslation(0,0,-yt)),pt[Ge].multiplyMatrices(fs,W),pt[Ge].decompose(Xe,Ve,C),ne(fe.N+5+Ge,pt[Ge],Ve)}t.wheels.forEach((Ge,yt)=>{W.makeTranslation(Ge[0],Ge[1],Ge[2]).multiply(Qe.makeRotationX(Q.roll)).multiply(De.makeTranslation(-Ge[0],-Ge[1],-Ge[2])),Qe.multiplyMatrices(pt[Ge[2]>0?1:0],W),Qe.decompose(Xe,Ve,C),ne(fe.N+1+yt,Qe,Ve)}),J.needsUpdate=!0;for(let Ge=0;Ge<2;Ge++){let yt=ae[Ge],Jt=Ee[Ge];Jt.fill(0);for(let Ct=0;Ct<yt.length;Ct++)Jt[R[Ct]]+=yt[Ct];for(let[Ct,L,te]of B){let be=4*yt[Ct]*yt[L];be&&(Jt[te]+=be,Jt[R[Ct]]-=be/2,Jt[R[L]]-=be/2)}if(He){for(let Ct=0;Ct<o;Ct++)Jt[Ct]*=Ae;He.shape.forEach((Ct,L)=>Jt[o+L]=Ct*He.w)}}let ds=Ge=>Math.abs(Ee[0][Ge])+Math.abs(Ee[1][Ge]),Li=Array.from(Ee[0],(Ge,yt)=>yt).filter(Ge=>ds(Ge)>.006).sort((Ge,yt)=>ds(yt)-ds(Ge)).slice(0,Ru),Ku=[0,1].map(Ge=>Li.reduce((yt,Jt)=>yt+Ee[Ge][Jt],0));for(let Ge=0;Ge<Ru;Ge++){let yt=Li[Ge];N.value[Ge]=yt??0;for(let Jt=0;Jt<2;Jt++)ie.value[Ge*2+Jt]=yt===void 0?0:Ee[Jt][yt]/Ku[Jt]}let Na=(.1+.62*_e*_e)*Ae+(Q.gust||0)*.3,Ua=.45*de(me,6.1,9.7,2);Z.value.set(Na*(de(me,23,37,0)*.6+Ua),Na*(de(me,27,33,3)*.6-Ua)),oe.matrix.copy(D),oe.matrixWorldNeedsUpdate=!0,le.forEach(([Ge,yt],Jt)=>{Xe.copy(fe.X[Ge]).applyMatrix4(D),V[Jt].set(Xe.x,Xe.y,Xe.z,yt)}),K.value=He?2.4:t.gr/100,he.uniforms.uRip.value=(.05+.4*Ze(6,29,Q.speed)+.14*(Q.gust||0))*Ae,He&&I.forEach(([Ge,yt,Jt],Ct)=>{let L=fe.X[fe.id[Ge]],te=fe.X[fe.id[yt]];Ce.value[Ct].set(L.x/100,L.y/100,L.z/100,Jt),we.value[Ct].set(te.x/100,te.y/100+.001,te.z/100,Jt)});for(let[Ge,yt]of[[Ce,44],[we,-44]])Xe.set(0,10.8,yt).applyMatrix4(Ne).multiplyScalar(.01),Ge.value[I.length].set(Xe.x,Xe.y,Xe.z,.1);W.copy(D).multiply(Ne),t.wheels.forEach((Ge,yt)=>$[yt].set(Ge[0],0,Ge[2]).applyMatrix4(W));for(let Ge=0;Ge<4;Ge++)Xe.set(Ge&1?14:-14,8,Ge&2?52:-52).applyMatrix4(W),V[le.length+Ge].set(Xe.x,Xe.y,Xe.z,.16)}return{group:oe,mesh:ee,shadow:ve,update:Re,falls:q,parts:[{balls:V.slice(0,le.length),from:0,count:t.ni},{balls:V.slice(le.length),from:t.ni,count:t.nt*3-t.ni}],half:()=>K.value,touching:()=>Ce.value.slice(0,I.length).flatMap((D,Q)=>[D,we.value[Q]].filter(ce=>ce.y-ce.w<.09).map(ce=>rs(ce.x*100,0,ce.z*100).applyMatrix4(oe.matrix))),wheels:$,depthMat:H,weights:()=>Object.fromEntries(mi.map((D,Q)=>[D,+ae[0][Q].toFixed(2),+ae[1][Q].toFixed(2)]).filter(D=>D[1]||D[2]).map(D=>[D[0],[D[1],D[2]]])),meta:t,another:O,dark:X}}return O()}var iw=.61,Kt=()=>({x:0,v:0});function tn(i,e,t,n,s){return i.v+=((e-i.x)*t*t-2*n*t*i.v)*s,i.x+=i.v*s,i.x}var nr=i=>{let e=Math.sin(i*12.9898+4.1414)*43758.5453;return 2*(e-Math.floor(e))-1},sw=i=>i*i*i*(i*(i*6-15)+10),P0=(i,e)=>{let t=Math.floor(i),n=i-t,s=sw(n),r=e*71.7;return 2*((1-s)*nr(t+r)*n+s*nr(t+1+r)*(n-1))},Xn=(i,e)=>P0(i,e)+.5*P0(i*2.17+3.1,e+.37);function I0(){let i=Kt(),e=Kt(),t=Kt(),n=Kt(),s=Kt(),r=Kt(),a=Kt(),o=Kt(),l=Kt(),c=Kt(),u=Kt(),g=Kt(),f=Kt(),p=Kt(),h=Kt(),_=Kt(),d=Kt(),m=Kt(),x=Kt(),b=Kt(),M=Kt(),S=Kt(),T=Kt(),v=Kt(),y=[Kt(),Kt(),Kt()],A=[Kt(),Kt(),Kt()],E=[i,e,t,n,s,r,a,o,l,c,u,g,f,p,h,_,d,m,x,b,M,S,T,v,...y,...A];_.x=1;let I=0,R=0,w=0,P=0,F=0,B=0,O=-1,z=-1,U={look:0,up:0,low:0,deck:0,rise:0,tuck:0,tuckL:0,tuckU:0,brakeL:0,brakeU:0,push:0,stand:1,deep:0,drift:0,busy:0,gaze:0,sail:0,sway:0,fore:0,bob:0,roll:0,pitch:0,twist:0,nod:0,hL:[0,0,0],hR:[0,0,0],kL:0,kR:0,yaw:0};function J(N,ie,Z,X,he=0){if(!(X>0))return U;let H=N.fall>0,ee=N.t,oe=Ie((N.psi-I)/Math.max(X,1e-4)+Z*N.v,-2,2);I=N.psi,R+=(Math.atan(N.v*oe/9.81)/iw-R)*Math.min(1,X*15),w=Math.abs(N.steer)>.7?w+X:0;let ve=N.v-P;F+=((Math.abs(ve)>3?0:Ie(ve/Math.max(X,1e-4),-12,12))-F)*Math.min(1,X*10),P=N.v;let Ce=Math.max(1,Math.ceil(X*120)),we=X/Ce,K=Math.abs(N.slip),fe=N.snow||0,q=N.vib||0,G=N.gust||0,j=N.stand??0,re=Ze(1.5,7,N.v),ae=Ze(.6,4,ee),Ee=Ie(.3+.45*q+1.3*fe*re+3*K+.5*G*re+(N.wob||0)+.7*N.brake*re,0,2.4),Fe=H?0:ae*(1-.62*N.tuck)*(1-.45*j)*(1-.4*N.push),ke=Fe*(.55+.45*re)*(.75+.5*Ee),Be=H?0:Ie(N.steer*.6*Ie(N.v/9,.2,1)+R*.58+Ie(N.slip*1.7,-.75,.75),-1.25,1.25)*(1-.6*N.brake),Je=H?0:Math.max(Ze(.5,1,w)*Ze(9,13,N.v),Ze(.1,.26,K)*Ze(4,8,N.v))*(1-N.brake),W=H?0:Ze(.08,.26,K)*Ze(.3,.7,fe)*Ze(4,8,N.v)*(1-N.brake),Qe=Math.max(Ze(.5,1,Math.abs(e.x)),Je);B=Math.abs(Be)>.4?B+X:Math.max(0,B-X*3);let De=Ze(.1,1,B),it=Ze(.3,.8,Math.abs(Be)),Ne=ke*(1-.6*it)*.11*Xn(ee*.29,1),pt=ke*(1-.5*it)*(.15*Xn(ee*.29+.35,1)+.06*Xn(ee*.71,2)),Ve=.04*it*Math.sin(ee*4.4+1.3*Xn(ee*.4,3)),Xe=Be*(.9+.1*De)+Ne+Ve,k=Be*(.9+.13*De)+ie*.22*Ie(N.v/9,.3,1)*(1-.6*N.brake)+pt+Ve*1.6-G*.07*re*(1-it),C=t.x>=0?1:-1,le=Math.floor(ee/.31);if(le!==O){O=le;let ce=nr(le*3+1),xe=nr(le*3+2),Se=nr(le*3+3);if(Math.abs(ce)<.07+.17*Math.min(Ee,1.6)){let me=Math.sign(xe)*(.55+.45*Math.abs(Se))*(.5+.9*Ee)*Fe*(.4+.6*re);x.v+=17*me,M.v+=30*me*Se,y[0].v-=62*me*(Se>0?1:.5),A[0].v-=62*me*(Se>0?.5:1),y[1].v+=48*Math.abs(me)*(me<0?1:.35),A[1].v+=48*Math.abs(me)*(me>0?1:.35)}}let V=Math.floor(ee/.17);if(V!==z&&(z=V,!H&&Math.abs(nr(V*5+.5))<.26*q)){let ce=(.5+Math.abs(nr(V*5+1.5)))*ae;m.v-=22*ce,y[1].v-=9*ce,A[1].v-=11*ce,b.v+=5*nr(V*5+2.5)*ce}let $=H?0:Ze(.5,1.8,-F)*(1-N.brake)*(1-N.tuck)*Ze(9,14,N.v)*(1-it),pe=[0,1].map(ce=>[ke*(4.2*Xn(ee*.27,21+ce)+1.6*Xn(ee*.9,23+ce)),ke*3.4*Xn(ee*.33,25+ce),ke*3.8*Xn(ee*.25,27+ce)]),de=ke*2.3*Xn(ee*.37,11),ne=ke*1.7*Xn(ee*.31,12),se=ke*4.5*Xn(ee*.33,13),ue=H?0:Ie(he*.6,-.6,.6)+Fe*(.08+.2*j)*Xn(ee*.23,14),Re=H?0:De*Ze(.3,.9,Math.abs(t.x))*(1-Ie(o.x,0,1))*(1-N.tuck);for(let ce=0;ce<Ce;ce++){let xe=Math.abs(Xe)<Math.abs(t.x)&&Xe*t.x>=0?.74:1,Se=e.v;tn(i,Ie(ie*.75+Be*.45,-1,1),12,1,we),tn(e,Ie(k,-1.25,1.25),7.2*xe,.72,we),tn(t,Ie(Xe,-1.25,1.25),5.4*xe,.8,we),tn(n,Be,10.5*xe,.8,we),tn(s,Ie(n.x*.6+R*.55,-1,1),15,.9,we),tn(r,5.5*Ie(Math.abs(t.v)/2.6,0,1)*(1-Math.min(1,Math.abs(t.x)))**2-4.5*Math.min(1,Math.abs(R)),13,.8,we),tn(a,Qe,Qe>a.x?9:3.6,1,we),tn(o,Je,Je>o.x?5:3.5,1,we),tn(l,W*Math.sign(N.slip||1),8,1,we);let me=Math.max(Ze(.25,.7,Math.abs(t.x)),H?0:Ze(.95,1.7,Ee)*re*(1-N.tuck));tn(c,me,me>c.x?9:2.2,1,we),tn(u,N.tuck,N.tuck>u.x?11:6.5,1,we),tn(g,N.tuck,N.tuck>g.x?6.5:12,1,we),tn(p,N.brake,N.brake>p.x?9.5:6,1,we),tn(f,N.brake,N.brake>f.x?6.8:10,1,we),tn(h,N.push,11,1,we),tn(_,j,7,1,we),tn(d,H?0:Ie(F/7,-1,1),7.5,.5,we),tn(m,0,14,.33,we),tn(x,de,5.5,.5,we),tn(b,ne,5,.55,we),tn(M,se,6,.5,we),tn(S,ue,6,1,we),tn(T,Re,Re>T.x?4.5:5,.75,we),tn(v,$,$>v.x?4.5:2.2,.9,we);let Te=Ie((e.v-Se)/we,-60,60),_e=T.x,He=Oe=>pe[Oe][0]-(Oe?-1:1)*(2.5*Math.max(0,-m.x)+6*v.x)+(C>0?Oe?0:-8:Oe?8:0)*_e,Ae=Oe=>pe[Oe][1]+(C>0==!Oe?21:-7)*_e+.5*m.x+(Oe?8:10)*v.x,Pe=Oe=>pe[Oe][2]+d.x*7*(Oe?1:.8);[y,A].forEach((Oe,je)=>{let At=je?74:56,rt=je?8:6.6;Oe[0].v+=(Te*-13+(He(je)-Oe[0].x)*At-Oe[0].v*rt)*we,Oe[0].x+=Oe[0].v*we,tn(Oe[1],Ae(je)+Math.abs(Oe[0].x)*.3,je?7.4:8.1,.5,we),tn(Oe[2],Pe(je),je?6.9:6.2,.52,we)})}let D=1-Ie(a.x,0,1),Q=.35+.65*Ze(1,6,N.v);U.look=i.x,U.up=e.x,U.low=t.x,U.deck=Ie(s.x,-1.05,1.05)*(1-N.push),U.rise=r.x,U.tuckL=U.tuck=Ie(u.x,0,1)*D,U.tuckU=Ie(g.x,0,1)*D,U.brakeL=Ie(f.x,0,1)*Q,U.brakeU=Ie(p.x,0,1)*Q,U.push=Ie(h.x,0,1),U.stand=Ie(_.x,0,1),U.deep=Ie(o.x,0,1),U.drift=Ie(l.x,-1,1),U.sail=Ie(v.x,0,1),U.busy=Ie(Math.max(c.x,U.sail)+ke*.32*Math.max(0,Xn(ee*.19,15))*(1-it)+.45*Fe*(1-Ze(6,15,N.v))*(1-j),0,1),U.gaze=S.x,U.sway=Ie(x.x,-6,6),U.fore=Ie(b.x+d.x*2.2,-6,6),U.bob=Ie(m.x,-4,3),U.roll=Ie(-x.x*1.25,-8,8),U.pitch=Ie(d.x*-6.5-b.x*1.1,-9,9),U.twist=Ie(M.x,-10,10),U.nod=Ie(d.x*3-m.x*.8,-6,6);for(let ce=0;ce<3;ce++)U.hL[ce]=Ie(y[ce].x,-22,22),U.hR[ce]=Ie(A[ce].x,-22,22);return U.kL=Ie(x.x*1.3+ke*2.2*Xn(ee*.41,31),-7,7),U.kR=Ie(x.x*1.3+ke*2.2*Xn(ee*.36,32),-7,7),U.yaw=H?0:N.brake*re*3.2*Xn(ee*2.1,33),U}return{m:U,step:J,reset(N){for(let ie of E)ie.x=ie.v=0;_.x=N.stand??0,h.x=N.push||0,I=N.psi,P=N.v,R=w=F=B=0}}}var D0=(i,e,t,n)=>i<e?e-n*(1-Math.exp((i-e)/n)):i>t?t+n*(1-Math.exp((t-i)/n)):i;function Lu(){let i={back:4.9,d:.4,yaw:0,roll:0,fov:36,low:0,head:null,s:0,side:1,round:0,dist:4.75,la:30,near:0,still:1},e=I0(),t=new nt,n=new nt,s=new Y,r=new Y,a=new Y,o=new Y,l=new Y(.01,.01,.01),c=new _t,u=new _t,g=new wn(0,0,0,"YXZ"),f={d:0,ahead:0,tilt:0,struck:!1,d0:0,s0:0,yaw:0,off:0},p={},h=null,_=null,d=null,m=!1;function x(y,A,E,I,R,w){return A.at(E,I,0,a),A.at(E+.5,I,0,r),y.setFromEuler(g.set(Math.asin(Ie(r.sub(a).normalize().y,-1,1)),-R,w))}function b(y){return!d||y.fall>0?!1:(d=null,f.ahead=f.tilt=0,i.back=4.85,i.d=y.d*.72+.06,i.yaw=i.roll=i.low=i.round=0,e.reset(y),m=!0,!0)}function M(y,A,E,I,R,w){let P=(ae,Ee,Fe)=>ae+(Ee-ae)*Math.min(1,I*Fe),F=!!d,B=F?f.d:A.d,O=A.s+(F?f.ahead*.92:0),z=A.mode==="end",U=Ze(5,29,A.v),[J,N,ie]=Le.cam,Z=E.kappa(A.s),X=E.path(A.s).th+A.psi;(i.head===null||Math.abs(A.s-i.s)>25||m)&&(i.head=X),i.s=A.s,A.mode!=="pause"&&(i.still=A.mode==="menu"||A.mode==="load"?1:A.mode==="count"?Ze(0,1,A.count/3.2):P(i.still,0,4));let he=i.still,H=(ae,Ee)=>ae+(Ee-ae)*he;i.head=P(i.head,X,2.4);let ee=Ie(X-i.head,-J,J),oe=Ie(Math.max(A.brake,Ze(.12,.3,Math.abs(A.slip))*Ze(4,9,A.v))+(F?.75:0)+(z?.6:0),0,1);Math.abs(ee)>.05&&(i.side=Math.sign(ee)),i.round=P(i.round,oe*N*i.side*(1-he),1.9);let ve=Ie(ee+i.round,-J,J)-A.psi,Ce=H(4.45+.45*U*A.tuck-1.35*oe*(z?0:1)+(z?1.6:0),4.75);i.dist=P(i.dist,Ce,z?1:1.9),i.back=i.dist*Math.cos(ve);let we=O-i.back,[K,fe]=_?_(we):[-9,9];i.d=P(i.d,D0(B*H(.8,.72)+.06*he+i.dist*Math.sin(ve),K+.45,fe-.45,.5),H(5,3.6)),i.yaw=P(i.yaw,A.psi*.55,3),i.roll=P(i.roll,-A.phi*.16*(F?.7:1)-e.m.low*.03-Ie(Z*A.v*A.v/9.81,-.7,.7)*.11-ee*.1,3),i.fov=P(i.fov,H(Math.min(ie,40+20*U*(.55+.45*A.tuck)-6*oe),37),2),i.low=P(i.low,F?1:0,2.4),i.la=P(i.la,Ie(.9/Math.max(Math.abs(E.kappa(A.s+5)),Math.abs(Z),1e-4),8,30)*(1-.45*oe),2.5),i.near=P(i.near,H(.22+.3*oe,0),3),A.shake=Math.max(0,A.shake-I*.5);let q=A.t,G=.0015*(A.v/17)**1.5+A.shake*.035,j=7e-4*U*A.vib,re=w?.h??H(1.24-.2*U-.2*oe*(1-.5*i.low)-.3*i.low*(1-.45*U),1.56);if(E.at(we,i.d,0,a),a.y=Math.max(a.y,E.at(we,0,0,r).y)+re,y.position.copy(a),E.at(we+i.la,i.d*.55+B*.2,0,r),r.y+=re-1.08*(i.la/30)**.5,r.sub(a).normalize(),E.at(O,B,0,o),o.y+=.95-.35*i.low,o.sub(a).normalize(),r.lerp(o,i.near).add(a),y.up.set(0,1,0),y.lookAt(r),y.rotateY(-i.yaw*.3+(Math.sin(q*7.3)+Math.sin(q*12.7+1))*G),y.rotateX((Math.sin(q*8.9+2)+Math.sin(q*15.1))*G+Math.sin(q*61)*Math.sin(q*7.7)*j-.04*i.low),y.rotateZ(i.roll),y.aspect=R,y.fov=w?.fov??(R<1.2?i.fov*1.25:i.fov),w?.free){let ae=w.free;E.at(A.s+(F?f.ahead:0),B,0,a),y.position.set(a.x+ae[0],a.y+ae[1],a.z+ae[2]),y.lookAt(a.x+ae[3],a.y+ae[4],a.z+ae[5]),ae[6]&&y.rotateZ(ae[6])}y.updateProjectionMatrix(),y.updateMatrixWorld(!0)}function S(y,A,E,I,R){let w=Ie(y.v*1.1,8,26);e.step(y,E,A.kappa(y.s),I,(A.kappa(y.s+w*.33)+A.kappa(y.s+w*.66)+A.kappa(y.s+w))/3*w),y.fall>0&&h&&(d||(d=h.begin(y),Object.assign(f,{struck:!1,d0:y.d,s0:y.s,yaw:y.phi,off:Math.sin(y.psi)})),h.read(y.fall*Vi));let P=d?d.w:0,[F,B]=d?_(y.s):[0,0],O=f.d0+f.off*(y.s-f.s0),z=J=>D0(J,Math.min(f.d0,F-.5),Math.max(f.d0,B+.5),.9);if(d){f.ahead=P*d.ahead,f.d=z(O+P*d.side);let J=y.s+f.ahead,[N,ie]=[-.5,.5].map(Z=>A.at(J,f.d+Z,0,r).y);f.tilt+=(P*Math.atan(ie-N)-f.tilt)*Math.min(1,I*9),A.at(J,f.d,0,s),x(c,A,J,f.d,A.path(J).th+f.yaw,f.tilt)}else A.at(y.s,y.d,0,s),x(c,A,y.s,y.d,A.path(y.s).th+y.phi,0);if(t.compose(s,c,l),n.copy(t),d){let J=d.board,N=y.s+J.ahead,ie=z(O+J.side);x(u,A,N,ie,A.path(N).th+f.yaw,0).multiply(J.turn),A.at(N,ie,J.up/100,o).add(r.set(0,-.108,0).applyQuaternion(u)),A.at(y.s,O,0,a),n.compose(a.lerp(o,P),c.clone().slerp(u,P),l)}let U=m||R?.snap;return m=!1,Object.assign(p,{push:y.push,ph:y.ph,brake:y.brake,m:e.m,t:y.t,fall:d,vib:y.vib,roll:-y.roll,speed:y.v,stand:y.stand,gust:y.gust,snap:U,force:R?.force})}function T(y){return!d||f.struck||y.fall*Vi<d.hit?!1:f.struck=!0}function v(y,A){a.copy(s).y+=.012,y.compose(a,c,r.set(A,1,A))}return{view:i,motion:e,root:t,board:n,at:s,body:f,camera:M,place:S,under:v,back:b,struck:T,get falling(){return d},use(y,A){h=y,_=A}}}var Pu=.55,F0={near:.68,far:.92,shadow:.5,fade:[.45,2.1],least:0,back:[-.9,.5]},rw={near:1,far:1,shadow:.9,fade:[.15,.85],least:.3,back:[-2.6,-1.4]};function N0(i,e){let t=i.another({away:!0}),n=Lu(),s=new Gn,r=t.mesh.material.uniforms,a={s:qn,d:Pu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,snow:0,fall:0,which:-1,t:0,ph:.7,vib:0,roll:0,stand:1,gust:0},o={R:a,scene:s,who:t,shadow:t.shadow,balls:t.parts.flatMap(g=>g.balls),head:t.parts[0].balls[2],ahead:0,alpha:0,player:null,name:""},l=0,c=!0,u=F0;return n.use(t.falls,e.edges),s.add(t.group),t.shadow.visible=!1,o.be=(g,f="",p=Le.ghost,h=!1)=>{o.player=g,o.name=f,u=h?rw:F0,r.uTint.value.set(...p),o.reset()},o.reset=()=>{a.fall=0,Object.assign(a,{s:qn,d:Pu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,which:-1,ph:.7,stand:1}),n.back(a),n.motion.reset(a),l=0,c=!0},o.step=(g,f,p,h,_)=>{if(o.alpha=0,t.shadow.visible=!1,!o.player)return;let d=a.fall>0;o.player.read(g,a),d&&!(a.fall>0)&&(n.back(a),n.motion.reset(a),l=0,c=!0);let[m,x]=e.edges(a.s),b=a.s>p.s0+1&&a.s<p.s0+(p.n-3)*p.step,M=a.s-f.s,S=a.d-f.d;a.snow+=((a.d<m||a.d>x?1:e.snowAt(a.s,a.d))-a.snow)*Math.min(1,h*14),a.t=f.t+3.7,a.ph=a.push>.05?a.ph+h*1.28:.7,a.vib=Ie(a.v/18,0,1)*zt(1,.35,a.snow),a.roll+=a.v*h/.037,a.gust=f.gust,a.stand+=((a.v<.5&&a.push<.2&&!(a.fall>0)?1:0)-a.stand)*Math.min(1,h*5);let T=zt(u.least,1,Ze(...u.fade,Math.hypot(M*.7,S)))*Ze(...u.back,M),v=1-Ze(o.player.total+.4,o.player.total+1.8,g),y=1-Ze(.86,.99,a.fall);l+=((b?1:0)-l)*Math.min(1,h*4);let A=l*T*v*y*(1-Ze(210,260,M));o.ahead=M,!(!b||M<u.back[0])&&(t.update(n.root,n.place(a,p,a.steer,h,c?{snap:!0}:null),n.board),c=!1,n.under(t.shadow.matrix,t.half()),t.shadow.matrixWorldNeedsUpdate=!0,_(r,a,p),r.uSnowy.value=Le.snowy(a.s,Ze),o.alpha=A*zt(u.near,u.far,Ze(12,60,M)),t.dark.value=A*u.shadow*(1-Ze(30,55,M)),t.shadow.visible=t.dark.value>.01)},o}var Ur=Le.ghostRate||10,kr=[["s",100],["d",100],["phi",250],["psi",250],["steer",50],["push",15],["tuck",15],["brake",15]],ri=kr.length,U0=1;function k0(){let i=[],e=[],t=null,n=0,s=r=>kr.map(([a])=>r[a]);return{start(r){i.length=e.length=0,n=0,t=s(r),t.forEach((a,o)=>i.push(Math.round(a*kr[o][1])))},note(r,a){let o=s(r);for(let l=i.length/ri;l/Ur<=a;l++){let c=a>n?(l/Ur-n)/(a-n):1;o.forEach((u,g)=>i.push(Math.round(zt(t[g],u,c)*kr[g][1])))}t=o,n=a},fell(r,a){e.push([Math.max(0,r),a])},ride:r=>({t:r,rows:Int32Array.from(i),falls:e.map(a=>[...a])})}}async function O0(i,e){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new e("deflate"))).arrayBuffer())}async function Iu({t:i,rows:e,falls:t}){let n=[U0],s=e.length/ri,r=o=>{for(o=o<0?-2*o-1:2*o;o>127;o=Math.floor(o/128))n.push(o%128+128);n.push(o)};r(Math.round(i*1e3)),r(s),r(t.length);for(let[o,l]of t)r(Math.round(o*100)),r(l);for(let o=0;o<ri;o++)for(let l=0,c=0;l<s;l++)r(e[l*ri+o]-c),c=e[l*ri+o];let a="";for(let o of await O0(Uint8Array.from(n),CompressionStream))a+=String.fromCharCode(o);return btoa(a).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}async function z0(i){try{let e=await O0(Uint8Array.from(atob(i.replaceAll("-","+").replaceAll("_","/")),l=>l.charCodeAt(0)),DecompressionStream),t=0,n=()=>{let l=0,c=1;for(;;){let u=e[t++];if(u===void 0)throw 0;if(l+=u%128*c,u<128)break;c*=128}return l%2?-(l+1)/2:l/2};if(e[t++]!==U0)return null;let s=n()/1e3,r=n(),a=Array.from({length:Math.min(99,n())},()=>[n()/100,n()]);if(!(r>10&&r<6100)||Math.abs(r/Ur-s)>.25)return null;let o=new Int32Array(r*ri);for(let l=0;l<ri;l++)for(let c=0,u=0;c<r;c++)o[c*ri+l]=u+=n();for(let l=1;l<r;l++)if(o[l*ri]<o[l*ri-ri])return null;return o[(r-1)*ri]/kr[0][1]>si-5?{t:s,rows:o,falls:a}:null}catch{return null}}function B0({t:i,rows:e,falls:t},n){let s=e.length/ri,r=(a,o)=>e[Math.min(s-1,Math.max(0,a))*ri+o]/kr[o][1];return{total:i,read(a,o){let l=Math.max(0,a*Ur),c=Math.min(Math.floor(l),s-2),u=Math.min(l-c,1);kr.forEach(([g],f)=>{let p=r(c,f),h=r(c+1,f);if(f>1)o[g]=zt(p,h,u);else{let _=h-p,d=c>0?(h-r(c-1,f))/2:_,m=c+2<s?(r(c+2,f)-p)/2:_;o[g]=p+u*(d+u*(3*_-2*d-m+u*(d+m-2*_))),f||(o.v=Math.max(0,(d+u*(2*(3*_-2*d-m)+3*u*(d+m-2*_)))*Ur/Math.cos(o.psi||0)))}}),l>s-1&&(o.s+=o.v*(l-s+1)/Ur),o.slip=o.phi-o.psi,o.fall=0,o.which=-1;for(let[g,f]of t)a>g&&a<g+n&&(o.fall=(a-g)/n,o.which=f);return o},when(a){let o=0,l=s-1;if(a>=r(l,0))return i;for(;l-o>1;){let u=o+l>>1;r(u,0)<=a?o=u:l=u}let c=r(l,0)-r(o,0);return(o+(c>0?Math.min(1,Math.max(0,(a-r(o,0))/c)):0))/Ur}}}var Du={apiKey:"AIzaSyC51hZj2Tz34ta0u2X6G4ji5ea_694EFwY",authDomain:"bogaz-taksi-bda1d.firebaseapp.com",projectId:"bogaz-taksi-bda1d",appId:"1:875844678581:web:04a8db0c0e332f1c82dffc",databaseURL:"https://bogaz-taksi-bda1d-default-rtdb.europe-west1.firebasedatabase.app"},qo=new URLSearchParams(location.search).get("net")==="local",Ra=`${Ls}/${Le.id}`,aw=9e3,H0=50,gi=qo||!!window.__N;async function Or(i,e="",t){if(qo)return lw(i,e,t);let n=await fetch(`${Du.databaseURL}/ky/${i}.json${e}`,{signal:AbortSignal.timeout(aw),cache:"no-store",...t});if(!n.ok)throw new Error("board "+n.status);return n.json()}var V0=null,Wf=()=>V0??=import(new URL(window.__N,document.baseURI).href).catch(i=>{throw V0=null,i});async function Gf(){return qo?(Tt.get("sahte.ben")||Tt.set("sahte.ben","u"+Math.random().toString(36).slice(2,9)),{uid:Tt.get("sahte.ben"),token:async()=>""}):(await Wf()).signIn(Du)}var W0=([i,e])=>e&&typeof e.n=="string"&&e.t>0?[{id:i,n:e.n,t:+e.t,falls:+e.d||0,phone:e.c==="t",at:+e.z||0}]:[],ow=i=>Object.entries(i||{}).flatMap(W0).sort((e,t)=>e.t-t.t||e.at-t.at),zr=null,G0=0,En={get id(){return Tt.get("no")},async top(i=!1){return zr&&!i&&Date.now()-G0<2e4||(zr=ow(await Or(Ra+"/t",`?orderBy=${encodeURIComponent('"t"')}&limitToFirst=${H0}`)),G0=Date.now()),zr},async place(i){let e=await En.top();return e.length<H0||i<=e.at(-1).t?e.filter(t=>t.t<i).length+1:Object.keys(await Or(Ra+"/t",`?orderBy=${encodeURIComponent('"t"')}&endAt=${i-1}&limitToFirst=3000`)||{}).length+1},async one(i){return W0([i,await Or(`${Ra}/t/${encodeURIComponent(i)}`)])[0]||null},async ghost(i,e){let t=await Or(`${Ra}/g/${encodeURIComponent(i)}`);return t&&t.t===e&&typeof t.k=="string"?t.k:null},async send({n:i,t:e,falls:t,k:n}){let s=await Gf();await Or(Ra,"?auth="+await s.token(),{method:"PATCH",body:JSON.stringify({["t/"+s.uid]:{n:i,t:e,d:Math.min(99,t),c:mn?"t":"b",z:{".sv":"timestamp"}},["g/"+s.uid]:{t:e,k:n}})}),Tt.set("no",s.uid),zr=null},async rename(i,e){let t=await Gf(),n="?auth="+await t.token();for(let s of e)await Or(`${Ls}/${s}/t/${t.uid}`,n,{method:"PATCH",body:JSON.stringify({n:i})});zr=null},async erase(){let i=await Gf();await Or(Ra,"?auth="+await i.token(),{method:"PATCH",body:JSON.stringify({["t/"+i.uid]:null,["g/"+i.uid]:null})}),zr=null}};async function lw(i,e,t){if(await new Promise(f=>setTimeout(f,120)),Tt.get("sahte.kopuk")==="1")throw new Error("board offline");let n=JSON.parse(Tt.get("sahte")||"{}"),s=f=>f.split("/").reduce((p,h)=>p?.[h],n);if(!t){let f=new URLSearchParams(e),p=s(i)??null;if(!f.has("orderBy")||!p)return p;let h=f.has("endAt")?+f.get("endAt"):1/0;return Object.fromEntries(Object.entries(p).filter(([,_])=>_.t<=h).sort((_,d)=>_[1].t-d[1].t).slice(0,+f.get("limitToFirst")))}let r=Tt.get("sahte.ben"),a=JSON.parse(JSON.stringify(n));for(let[f,p]of Object.entries(JSON.parse(t.body))){let h=`${i}/${f}`.split("/"),_=h.pop(),d=h.reduce((m,x)=>m[x]??={},n);p===null?delete d[_]:d[_]=p?.z?{...p,z:Date.now()}:p}let[o,l]=i.split("/"),c=n[o]?.[l]?.t?.[r],u=n[o]?.[l]?.g?.[r],g=a[o]?.[l]?.t?.[r];if(c&&(c.t!==u?.t||c.t>(g?.t??6e5)||c.t<2e4||u.k.length>3e4||u.k.length<200))throw new Error("board 401");return Tt.set("sahte",JSON.stringify(n)),{}}var q0=i=>i.replace(/[a-z]/g,e=>String.fromCharCode((e.charCodeAt(0)-97+13)%26+97)).split(" "),X0=i=>i.replace(/(.)\1+/gu,"$1"),cw=q0("bebfch lneenx lnenx fvxgve fvxrlvz fvxvf fvxvx nzpvx nzvanx tning crmrirax xnucr voar fheghx tbgirera frersfvm trevmrxnyv xnygnx shpx avttre avttn snttbg ovgpu juber cravf intvan uvgyre encvfg cbea crqbsvy").map(X0),uw=q0("fvx nzx nzd nd bp cvp tbg qvpx pbpx nffubyr fuvg phag fyhg anmv"),hw=i=>i.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu,"").replaceAll("\u0131","i").replace(/[013457]/g,e=>({0:"o",1:"i",3:"e",4:"a",5:"s",7:"t"})[e]),qf=i=>[...String(i).normalize("NFC").replace(/[^\p{L}\p{M}\p{N} ._-]/gu,"").replace(/\s+/g," ").trim()].slice(0,16).join("").trim();function Xo(i){let e=qf(i),t=hw(e);if([...e].length<2||!/[\p{L}\p{N}]/u.test(e))return"n_short";let n=X0(t.replace(/[^\p{L}]/gu,""));return cw.some(s=>n.includes(s))||t.split(/[^\p{L}]+/u).some(s=>uw.includes(s))?"n_bad":""}var Ut=i=>document.getElementById(i),Yo=["up","top","me","off"],Fu=i=>ii(i/1e3,2),Xf=new URLSearchParams(location.search).get("hayalet");function Y0({ui:i,against:e,begin:t}){let n=gi?Tt.get("rakip")||"up":"me",s=null,r=0,a=!1,o=null;Yo.includes(n)||(n="up"),Xf&&gi&&(n="#"+Xf);let l=()=>{try{let w=JSON.parse(Tt.get("kayit."+Le.id)||"null");return w&&w.v===Ls&&w.t>0&&w.k?w:null}catch{return null}},c=w=>Tt.set("kayit."+Le.id,JSON.stringify({v:Ls,...w})),u=()=>Tt.get("ad")||"",g=new Map;async function f(w){let P=w.id+w.t;if(!g.has(P)){let F=await z0(w.k||await En.ghost(w.id,w.t)||"");g.set(P,F&&Math.abs(F.t*1e3-w.t)<2?F:null)}return g.get(P)}async function p(){let w=l(),P=w&&{id:"me",n:ze("g_you"),t:w.t,k:w.k,me:!0};if(n==="off")return null;if(n==="me"||!gi)return P;try{if(n[0]==="#"){let O=n.slice(1);return O===En.id?P:(await En.top()).find(z=>z.id===O)||await En.one(O)||P}let F=(await En.top()).filter(O=>O.id!==En.id),B=w?F.filter(O=>O.t<w.t):F;return(n==="top"?B[0]:B.at(-1))||P}catch{return P}}async function h(){let w=++r;_(!0);let P=await p(),F=null;try{F=P&&await f(P)}catch{}if(w!==r)return!1;if(P&&!F&&!P.me){let B=l();if(P=B&&{id:"me",n:ze("g_you"),t:B.t,k:B.k,me:!0},F=P&&await f(P),w!==r)return!1}return s=F?P:null,e(F,s&&(s.me?ze("g_you"):s.n)),_(),!!F}function _(w){let P=n[0]==="#"?"":ze("g_"+n);Ut("riv").hidden=!gi&&!l(),Ut("riv").textContent=ze("g_vs",w?ze("g_wait"):s?s.me?`${ze("g_me")} \xB7 ${ze("sec",Fu(s.t))}`:`${s.n} \xB7 ${ze("sec",Fu(s.t))}${P?` (${P})`:""}`:ze("g_off"))}Ut("riv").addEventListener("click",async w=>{w.currentTarget.blur();let P=s?.id;for(let F=0;F<Yo.length&&(n=Yo[(Yo.indexOf(n)+1)%Yo.length],(await p())?.id===P);F++);Tt.set("rakip",n),h()});let d=w=>Ut("erank").textContent=w;function m(){let w=l();Ut("esave").hidden=!gi||!w||!!w.s||!!u(),Ut("share").hidden=!gi||!w?.s}async function x(w){let P=l();if(!gi||!P||!u()||a)return;a=!0,w||d(ze("r_send"));let F=u();try{await En.send({n:F,t:P.t,falls:P.d,k:P.k}),c({...l(),s:F}),d(ze("r_place",await En.place(P.t)))}catch{d(w?"":ze("r_fail"))}a=!1,m(),h()}async function b(w,P){d(""),m();let F=l();if(w.ok&&P){let B=Math.round(w.t*1e3);if(!F||B<F.t)return c(F={t:B,d:w.falls,k:await Iu(P),s:""}),g.delete("me"+B),m(),u()?x():h()}if(!(!gi||!F)){if(!F.s)return x();En.place(F.t).then(B=>d(ze("r_place",B)),()=>{})}}let M="menu",S=(w,P,F)=>{let B=document.createElement(w);return P&&(B.className=P),F!==void 0&&(B.textContent=F),B},T=w=>w?new Date(w).toLocaleDateString(No(),{day:"numeric",month:"short"}):"";function v(w,P){let F=w.id===En.id,B=S("li",F?"me":""),O=S("button","quiet",ze("b_race")),z=Xo(w.n)==="n_bad";return B.append(S("b","",String(P)),S("span","nm",F?ze("b_you",w.n):z?"\u2022\u2022\u2022":w.n),S("span","tm",Fu(w.t)),S("span","x",w.falls?w.falls===1?ze("b_fall1"):ze("b_falls",w.falls):ze("b_fall0")),S("span","x",T(w.at)),O),O.addEventListener("click",async()=>{O.textContent="\u2026",n=F?"me":"#"+w.id,await h()?t():(i.toast(ze("g_gone")),O.textContent=ze("b_race"))}),B}async function y(){let w=Ut("rows"),P=Ut("bnote"),F=l();Ut("bname").textContent=ze(u()?"n_edit":"n_new"),Ut("bname").hidden=!u()&&!F,Ut("bdel").hidden=!F?.s,Ut("bdel").textContent=ze("n_del"),w.children.length||(P.textContent=ze("b_wait"));try{let B=await En.top(!0),O=B.map((z,U)=>v(z,U+1));if(F?.s&&!B.some(z=>z.id===En.id)){let z=await En.one(En.id);z&&O.push(v(z,await En.place(z.t)))}P.textContent=B.length?"":ze("b_none"),w.replaceChildren(...O),w.querySelector(".me")?.scrollIntoView({block:"center"})}catch{P.textContent=ze("b_off"),w.replaceChildren()}}let A={open(){M=document.documentElement.dataset.scr,Ut("rows").replaceChildren(),i.show("board"),y()},close(){if(E())return R();i.show(M)},get busy(){return E()||document.documentElement.dataset.scr==="board"},done:b,pick:h,named:w=>u()?w():I(w),async start(){let w=l();w&&!w.s&&u()?await x(!0):await h()&&Xf&&s&&!s.me&&i.toast(ze("g_call",s.n)),m()},paint(){_(),d("")}};Ut("tab1").hidden=Ut("tab2").hidden=!gi,Ut("tab1").addEventListener("click",A.open),Ut("tab2").addEventListener("click",A.open),Ut("bclose").addEventListener("click",A.close),Ut("bdel").addEventListener("click",async w=>{let P=w.currentTarget;if(P.textContent!==ze("n_del2"))return P.textContent=ze("n_del2");try{await En.erase(),c({...l(),s:""}),Tt.set("ad",""),i.toast(ze("n_gone"))}catch{i.toast(ze("b_off"))}m(),y(),h()});let E=()=>Ut("name").classList.contains("on");function I(w){o=w,Ut("nin").value=u(),Ut("nin").placeholder=Do()?ze("n_title"):"",Ut("nerr").textContent="",Ut("name").classList.add("on"),Ut("nin").focus()}function R(){Ut("nin").blur(),Ut("name").classList.remove("on"),setTimeout(()=>scrollTo(0,0),80)}return Ut("name").addEventListener("submit",async w=>{w.preventDefault();let P=qf(Ut("nin").value),F=Xo(P);if(F)return Ut("nerr").textContent=ze(F);let B=u();if(Tt.set("ad",P),R(),B&&B!==P){let O=Object.keys(Lr).filter(z=>{try{let U=JSON.parse(Tt.get("kayit."+z)||"null");return U?.s&&U.v===Ls}catch{return!1}});try{O.length&&await En.rename(P,O)}catch{i.toast(ze("b_off")),Tt.set("ad",B)}}o?.()}),Ut("ncancel").addEventListener("click",R),Ut("esave").addEventListener("click",()=>I(()=>x())),Ut("bname").addEventListener("click",()=>I(async()=>{l()&&!l().s&&await x(),y()})),Ut("share").addEventListener("click",w=>{w.currentTarget.blur();let P=l(),F=`${location.origin}${location.pathname}?h=${Le.id}&hayalet=${En.id}`;i.share(ze("sharet",ze(Le.id+"_name"),Fu(P.t)),F)}),m(),A}var fw="ky/oda";async function K0(){return qo?pw():(await Wf()).rooms(Du,fw)}var dw="s"+Math.random().toString(36).slice(2,9);async function pw(){let i=new BroadcastChannel("karliyol.oda"),e=new Set,t={},n=[],s=!1,r=f=>f.split("/").filter(Boolean),a=f=>r(f).reduce((p,h)=>p?.[h],t)??null,o=f=>f==null?null:JSON.parse(JSON.stringify(f),(p,h)=>h?.[".sv"]?Date.now():h);function l(f,p){let h=r(f),_=h.pop(),d=t,m=[];for(let x of h)m.push([d,x]),d=d[x]??={};p===null?delete d[_]:d[_]=p;for(let[x,b]of m.reverse())Object.keys(x[b]).length||delete x[b]}function c(f,p=!0){p&&(f=Object.fromEntries(Object.entries(f).map(([_,d])=>[_,o(d)])));let h=Object.keys(f);for(let _ of h)l(_,o(f[_]));p&&i.postMessage({o:f});for(let _ of[...n])h.some(d=>`${d}/`.startsWith(`${_.p}/`)||`${_.p}/`.startsWith(`${d}/`))&&_.run()}i.onmessage=({data:f})=>{f.ask?i.postMessage({tree:t}):f.tree?(s||(t=f.tree),s=!0):c(f.o,!1)},i.postMessage({ask:1});for(let f=0;f<20&&!s;f++)await new Promise(p=>setTimeout(p,120));s=!0;let u=()=>{e.size&&c(Object.fromEntries([...e].map(f=>[f,null]))),e.clear()};addEventListener("pagehide",u);let g=(f,p)=>{let h={p:f,run:p};return n.push(h),()=>n=n.filter(_=>_!==h)};return{uid:dw,now:()=>Date.now(),get:async f=>o(a(f)),set:async(f,p)=>c({[f]:p}),update:async(f,p)=>c(Object.fromEntries(Object.entries(p).map(([h,_])=>[`${f}/${h}`,_]))),remove:async f=>c({[f]:null}),on(f,p){return p(o(a(f))),g(f,()=>p(o(a(f))))},each(f,p){let h=new Map,_=()=>{for(let[d,m]of Object.entries(a(f)||{})){let x=JSON.stringify(m);h.get(d)!==x&&(h.set(d,x),p(d,o(m)))}};return _(),g(f,_)},connected(f){return f(!0),()=>{}},whenGone:async f=>e.add(f),stay:async f=>e.delete(f),stamp:{".sv":"timestamp"},close:u,open(){}}}var Yf=i=>Math.round(Ie(i,0,1)*15),Z0=(i,e,t,n)=>[i*1e3,e.s*100,e.d*100,e.v*50,e.phi*250,e.psi*250,e.steer*50,Yf(e.push)+16*Yf(e.tuck)+256*Yf(e.brake),t,n*100].map(Math.round).join();function J0(i){let e=null,t=0,n=0,s=-1,r=[],a={phi:0,psi:0,steer:0,push:0,tuck:0,brake:0},o=(l,c)=>{let u=Ie(c-l.t,0,.9);return[l.s+l.v*Math.cos(l.psi)*u,l.d+l.v*Math.sin(l.psi)*Math.min(u,.4)]};return{get total(){return e?e.t+2.6:1e9},get heard(){return e?e.t:-1},gone:l=>!!e&&l-e.t>3&&e.s<si,push(l){let c=String(l).split(",").map(Number);if(c.length!==10||!c.every(Number.isFinite))return;let u={t:c[0]/1e3,s:Ie(c[1]/100,0,1e4),d:Ie(c[2]/100,-12,12),v:Ie(c[3]/50,0,40),phi:Ie(c[4]/250,-1.5,1.5),psi:Ie(c[5]/250,-1.5,1.5),steer:Ie(c[6]/50,-1,1),push:(c[7]&15)/15,tuck:(c[7]>>4&15)/15,brake:(c[7]>>8&15)/15,which:c[8],fell:c[9]/100};if(!(e&&u.t<=e.t)){if(e&&s>=0){let[g,f]=o(e,s),[p,h]=o(u,s);t+=g-p,n+=f-h,Math.hypot(t,n)>9&&(t=n=0)}e=u,r.push([u.t,u.s])}},read(l,c){let u=s<0?1:Ie(l-s,0,.25);if(s=l,!e)return Object.assign(c,{s:qn,d:i,v:0,phi:0,psi:0,slip:0,steer:0,push:0,tuck:0,brake:0,fall:0,which:-1});let g=Math.exp(-u/.16),f=1-Math.exp(-u*15),[p,h]=o(e,l);t*=g,n*=g,c.s=p+t,c.d=h+n,c.v=l-e.t>1?0:e.v;for(let d in a)c[d]=a[d]+=(e[d]-a[d])*f;c.slip=c.phi-c.psi;let _=e.which>=0?(l-e.fell)/Vi:0;return c.fall=_>0&&_<1?_:0,c.which=e.which,c},when(l){if(!e)return 0;if(l>e.s)return e.t+(l-e.s)/Math.max(e.v,4);let c=r.length-1;for(;c>0&&r[c][1]>l;)c--;let[u,g]=r[c],[f,p]=r[c+1]||r[c];return p>g?u+(Ie((l-g)/(p-g),0,1)||0)*(f-u):u}}}var yn=i=>document.getElementById(i),$0="ABCDEFGHJKLMNPRSTUVYZ",mw=4600,gw=.1,Ca=[[[0,0,0,0],"#e0404a"],[[.12,.42,1.9,1],"#5b8cff"],[[1.7,.85,.05,1],"#f5b02e"],[[.25,1.3,.35,1],"#3ecb74"]],Nu=Ca.length;function j0({ui:i,askName:e,race:t,back:n}){let s=null,r="",a=null,o={},l=[],c=0,u=0,g=0,f=new Map,p=-1,h=[-1,0],_=0,d=0,m=0,x=new Map,b="",M=()=>Object.entries(o).map(([K,fe])=>({id:K,...fe,me:K===s?.uid})).sort((K,fe)=>K.z-fe.z||(K.id<fe.id?-1:1)),S=()=>Tt.get("ad")||"",T=K=>Math.min(Nu-1,Math.max(0,K.r|0)),v=(K,fe)=>{let[q,G,j]=String(K.b||"").split(":").map(Number);return q===fe?{ms:G,falls:j}:null},y=K=>Xo(K.n)==="n_bad"?"\u2022\u2022\u2022":K.n,A=()=>!!a&&a.s===s?.uid,E=()=>!!a?.y&&!!a.t&&s.now()<a.t+(Oo+6)*1e3&&M().some(K=>K.h===a.y&&!v(K,a.y)),I=()=>(s.now()-g)/1e3,R=K=>Promise.race([K,new Promise((fe,q)=>setTimeout(()=>q(new Error("no answer")),12e3))]);async function w(K){if(d||r)return;let fe=d=++m,q=()=>{if(fe!==d)throw"gone"};b="",Ce();let G="";try{s??=await R(K0()),q();let j=s.uid,re={n:S(),z:s.stamp};if(K){let ae=await R(s.get(K)),Ee=Object.entries(ae?.k||{}).filter(([Fe])=>Fe!==j);if(q(),!Ee.length||!ae.b)throw"l_none";if(ae.b.h!==Le.id){if(!Lr[ae.b.h])throw"l_none";s.close(),location.search=`?h=${ae.b.h}&oda=${K}${/[?&]net=local\b/.test(location.search)?"&net=local":""}`;return}if(Ee.length>=Nu)throw"l_full";re.r=P(Ee.map(([,Fe])=>Fe.r)),c=ae.b.y,G=K,await R(F(G)),await R(s.set(`${G}/k/${j}`,re))}else{for(let ae=0;ae<9&&!G;ae++){let Ee=Array.from({length:4},()=>$0[Math.floor(Math.random()*$0.length)]).join("");await R(s.get(Ee+"/k"))||(G=Ee)}if(q(),!G)throw"l_off";c=0,await R(F(G)),await R(s.update(G,{b:{h:Le.id,s:j,y:0,t:0,z:s.stamp},["k/"+j]:{...re,r:0}}))}q(),r=G,x.clear(),z()}catch(j){if(fe!==d)return d||r||B();b=typeof j=="string"?j:"l_off",typeof j!="string"&&console.warn(j),B()}d=0,Ce()}let P=K=>[0,1,2,3].find(fe=>!K.includes(fe))??Nu-1,F=K=>Promise.all([s.whenGone(`${K}/k/${s.uid}`),s.whenGone(`${K}/p/${s.uid}`)]);function B(){for(let K of l)K();l=[],s?.close(),s=null,a=null,o={},f.clear(),u=0}async function O(){let K=s,fe=r,q=s?.uid,G=A()&&M().length<2;if(r="",d=0,K&&fe)try{for(let j of l)j();l=[],await Promise.race([Promise.all([K.update(fe,{["k/"+q]:null,["p/"+q]:null,...G&&{b:null}}),K.stay(`${fe}/k/${q}`),K.stay(`${fe}/p/${q}`)]),new Promise(j=>setTimeout(j,1500))])}catch{}s===K&&B(),Ce()}function z(){let K=s.uid,fe=()=>{b="l_off",r="",B(),Ce()},q=!0;l=[s.on(`${r}/k`,G=>{for(let[ae,Ee]of Object.entries(o))!G?.[ae]&&a?.y&&v(Ee,a.y)&&x.set(ae,Ee);o=G||{};let j=M();if(!o[K])return Ce();let re=o[K];j.some(ae=>!ae.me&&ae.r===re.r&&(ae.z<re.z||ae.z===re.z&&ae.id<K))&&s.update(`${r}/k/${K}`,{r:P(j.filter(ae=>!ae.me).map(ae=>ae.r))}),a&&!o[a.s]&&j[0]?.me&&s.update(`${r}/b`,{s:K,z:s.stamp}),J(),Ce()},fe),s.on(`${r}/b`,G=>{a=G,J(),Ce()},fe),s.each(`${r}/p`,(G,j)=>G!==K&&f.get(G)?.push(j),fe),s.connected(async G=>{if(G&&!q&&r){let j=o[K]||{n:S(),r:P(M().map(re=>re.r))};await F(r),await s.set(`${r}/k/${K}`,{...j,n:S(),z:s.stamp})}q=G})]}let U=K=>K.z<=a.z;function J(){let K=o[s?.uid];!a||!K||a.y<=c||(c=a.y,U(K)&&a.t>s.now()-Oo*1e3&&ie())}async function N(){!A()||E()||await s.update(`${r}/b`,{y:a.y+1,t:Math.round(s.now())+mw,z:s.stamp})}function ie(){let K=M().filter(U).sort((j,re)=>j.r-re.r);x.clear(),u=a.y,g=a.t,p=-1,_=0,h=[-1,0],f=new Map;let fe=j=>Pu+(j-(K.length-1)/2)*1.5,q=K.flatMap((j,re)=>{if(j.me)return[];let ae=J0(fe(re));return f.set(j.id,ae),[{name:y(j),tint:Ca[T(j)][0],css:Ca[T(j)][1],player:ae}]}),G=Math.max(0,K.findIndex(j=>j.me));s.update(`${r}/k/${s.uid}`,{h:u,b:null}),t({d:fe(G),tint:Ca[T(K[G]||{r:0})][0],css:Ca[T(K[G]||{r:0})][1],others:q.slice(0,Nu-1)})}function Z(K,fe){if(!u||!s)return;let q=I();fe&&h[0]<0&&(h=[fe.no,q-K.fall*Vi]),fe||(h=[-1,0]),!(q<p+gw||_&&q>_+3)&&(p=q,s.set(`${r}/p/${s.uid}`,Z0(q,K,...h)))}function X(K){!u||!s||(_=I(),s.update(`${r}/k/${s.uid}`,{b:`${u}:${K.ok?Math.round(K.t*1e3):-1}:${Math.min(99,K.falls)}`}))}let he=(K,fe,q)=>{let G=document.createElement(K);return fe&&(G.className=fe),q!==void 0&&(G.textContent=q),G},H=()=>[...x].filter(([K,fe])=>!o[K]&&v(fe,a?.y)).map(([K,fe])=>({id:K,...fe,left:!0}));function ee(){let K=a?.y||0;return[...M(),...H()].map(fe=>({...fe,res:K?v(fe,K):null,on:K>0&&fe.h===K})).sort((fe,q)=>oe(fe)-oe(q)||fe.z-q.z)}let oe=K=>K.res?K.res.ms>0?K.res.ms:2e9:K.on?1e9:3e9,ve="";function Ce(){let K=!!r,fe=K&&E(),q=K&&ee().find(Ee=>Ee.me);if(yn("lout").hidden=K,yn("lin").hidden=!K,yn("lerr").textContent=d?ze("b_wait"):b?ze(b):"",yn("lmake").disabled=!!d,yn("lclose").textContent=ze(K?"l_leave":"close"),yn("lback").hidden=!(K&&u&&!_&&fe),!K)return;yn("lkod").textContent=r;let G=ee().map((Ee,Fe)=>{let ke=he("li",Ee.me?"me":""),Be=he("i");return Be.style.background=Ca[T(Ee)][1],ke.append(he("b","",Ee.res?.ms>0?String(Fe+1):""),Be,he("span","nm",Ee.me?ze("b_you",Ee.n):y(Ee)),he("span","x",Ee.left?ze("l_left"):Ee.id===a?.s?ze("l_host"):""),he("span","tm",Ee.res?Ee.res.ms>0?ii(Ee.res.ms/1e3,2):ze("l_late"):Ee.on?ze("l_riding"):ze("l_ready"))),ke}),j=G.map(Ee=>Ee.outerHTML).join("");j!==ve&&yn("lmen").replaceChildren(...G),ve=j;let re=M().length<2,ae=M().find(Ee=>Ee.id===a?.s);yn("lgo").hidden=!A()||fe,yn("lgo").disabled=re,yn("lgo").textContent=ze(a?.y?"l_again":"l_go"),yn("lnote").textContent=fe?q?.on&&!q.res?"":ze("l_wait"):re?ze("l_alone"):A()?"":ze("l_host2",ae?y(ae):"\u2026")}setInterval(()=>r&&document.documentElement.dataset.scr==="room"&&Ce(),1e3);let we={open(){b="",i.show("room"),Ce()},async close(){(r||d)&&await O(),i.show("menu"),n()},get busy(){return document.documentElement.dataset.scr==="room"},get racing(){return u>0&&!!r},get inRoom(){return!!r},time:I,step:Z,finish:X,paint:Ce,rank(K){let fe=[...M().filter(j=>j.h===u||j.me),...H()],q=I(),G=1;for(let j of fe){if(j.me)continue;let re=v(j,u);(re?re.ms>0&&re.ms<q*1e3:(f.get(j.id)?.heard??-1)>=0&&f.get(j.id).when(K.s)<q)&&G++}return[G,fe.length]},show(){i.show("room"),Ce()},renamed(){r&&s.update(`${r}/k/${s.uid}`,{n:S()})},async start(){let K=new URLSearchParams(location.search).get("oda");!gi||!/^[A-Za-z]{4}$/.test(K||"")||(we.open(),e(()=>w(K.toUpperCase())))}};return yn("live1").hidden=!gi,yn("live1").addEventListener("click",we.open),yn("lclose").addEventListener("click",we.close),yn("lback").addEventListener("click",()=>i.show("hud")),yn("lmake").addEventListener("click",()=>e(()=>w())),yn("lgo").addEventListener("click",K=>{K.currentTarget.blur(),N()}),yn("lform").addEventListener("submit",K=>{K.preventDefault();let fe=yn("lcode").value.trim().toUpperCase();yn("lcode").blur(),/^[A-Z]{4}$/.test(fe)?e(()=>w(fe)):(b="l_bad",Ce())}),yn("lshare").addEventListener("click",K=>{K.currentTarget.blur(),i.share(ze("l_text",ze(Le.id+"_name"),r),`${location.origin}${location.pathname}?h=${Le.id}&oda=${r}`)}),addEventListener("pagehide",()=>r&&s?.close()),addEventListener("pageshow",K=>K.persisted&&r&&s?.open()),we}var Q0=[.98,.69,.06,6],eg=[.9,.87,.79,6],Kf=[.62,.66,.68,0],Zf=[.45,.52,.55,0],tg=[.73,.71,.68,2],Uu=[.42,.38,.35,2],Jf=[.12,.3,.26,0],ng=[.5,.55,.57,1],vw=[.5,.53,.56,1],$f=[.13,.17,.15,0],La=[.9,.92,.93,0],xw=[.86,.84,.77,5],yw=[.5,.6,.7,0],ig=[.8,.84,.87,0],_w=[.24,.3,.36,0],jf=[.14,.19,.24,0],Mw=[.6,.56,.5,2];function sg({W:i,S:e,U:t,at:n,put:s,group:r,random:a,tools:{tube:o,box:l,merge:c,paint:u,roundStone:g}}){let f=i.extra,p=a(907),h=(H=0,ee=0,oe=0)=>new Y(H,ee,oe),_=e.s0+(e.n-4)*e.step,d=(H,ee,oe)=>u(new Xs(new ws(H.map(([ve,Ce])=>new Ue(ve,Ce))),{depth:ee,bevelEnabled:!1}).translate(0,0,-ee/2),oe),m=.052,x=(H,ee,oe)=>{let ve=[d([[-m,-.35],[m,-.35],[m,.99],[-m,.93]],.022,H),d([[-m,.93],[m,.99],[m,1.12],[-m,1.05]],.024,ee),d([[-m,1.05],[m,1.12],[m,1.135],[-m,1.065]],.026,H)];return oe&&ve.push(d([[-m-.001,.76],[m+.001,.79],[m+.001,.86],[-m-.001,.83]],.026,Zf)),c(ve)},b=(H,ee,oe)=>H.filter(([ve,,Ce])=>!!Ce===ee&&ve>e.s0+6&&ve<_).map(([ve,Ce])=>n(ve,Ce,-.02,oe+(p()-.5)*.22,(p()-.5)*.09));s(x(Q0,Kf,!1),b(f.right,!1,0)),s(x(eg,Kf,!1),b(f.right,!0,0)),s(x(Q0,Zf,!0),b(f.left,!1,Math.PI)),s(x(eg,Zf,!0),b(f.left,!0,Math.PI));let M=[],S=(H,ee,oe,ve=14)=>{for(let Ce=0;Ce<ve;Ce++)for(let we of[Ce,Ce+1]){let K=we/ve;M.push(H.x+(ee.x-H.x)*K,H.y+(ee.y-H.y)*K-4*K*(1-K)*oe,H.z+(ee.z-H.z)*K)}},T=c([o(.15,.105,10.1,-.5,tg,10),l(2.1,.11,.1,0,9.05,.12,Uu),...[-.95,.95].map(H=>o(.045,.05,.2,9.1,Jf,7).translate(H,0,.12)),o(.045,.05,.2,9.6,Jf,7)]),v=f.line.map(([H,ee])=>e.at(H,ee,0,h())),y=v.map((H,ee)=>{let oe=v[Math.max(0,ee-1)],ve=v[Math.min(v.length-1,ee+1)];return Math.atan2(ve.x-oe.x,ve.z-oe.z)}),A=(H,ee)=>(ee?h(ee*.95*Math.cos(y[H]),9.3,-ee*.95*Math.sin(y[H])):h(0,9.8,0)).add(v[H]),E=new _t;s(T,v.map((H,ee)=>new nt().compose(H,E.setFromEuler(new wn(0,y[ee],0)).clone(),h(1,1,1))));for(let H=0;H<v.length-1;H++)for(let ee of[-1,0,1])S(A(H,ee),A(H+1,ee),A(H,ee).distanceTo(A(H+1,ee))*.013);let[I,R]=f.trafo,w=f.line.reduce((H,ee,oe)=>Math.abs(ee[0]-I)<Math.abs(f.line[H][0]-I)?oe:H,0),P=(H,ee)=>o(.14,.11,9.2,-.5,tg,10).applyMatrix4(new nt().makeRotationZ(ee)).translate(H,0,0);s(c([P(-.95,-.02),P(.95,.02),l(2.5,.2,.2,0,8.6,0,Uu),l(.62,.95,.5,.28,5.95,0,ng),l(1.9,.09,.09,0,5.45,.18,Uu),l(1.9,.09,.09,0,6.05,.18,Uu),...[.1,.28,.46].map(H=>o(.035,.05,.32,6.42,Kf,7).translate(H,0,0)),...[-.9,0,.9].map(H=>o(.05,.06,.2,8.7,Jf,7).translate(H,0,0))]),[n(I,R,0,.35,0)]);let F=e.at(I,R,8.85,h());S(A(w,1),F,.5);let B=[],O=h();for(let H=196;H<436;H+=1.7){e.at(H-80,0,1.6,O);let ee=-20,oe=-9;for(let ve=-14;ve>-150;ve-=2){let Ce=e.at(H,ve,0,h()),we=(Ce.y-O.y)/Math.hypot(Ce.x-O.x,Ce.z-O.z);we>oe&&(oe=we,ee=ve)}for(let ve=0;ve<2;ve++){if(p()<.38)continue;let Ce=.22+p()**2.2*.85,we=e.at(H+p()*1.7,ee+(p()-.6)*5,Ce*.18,h());B.push(new nt().compose(we,E.setFromEuler(new wn((p()-.5)*.6,p()*6.3,(p()-.5)*.6)).clone(),h(Ce*(.9+p()*.8),Ce*(.45+p()*.45),Ce*(.8+p()*.6))))}}s(u(g(1),[.33,.31,.3,7]),B);let z=[];for(let[H,ee]of f.fence){let oe=Math.hypot(ee[0]-H[0],ee[1]-H[1]),ve=Math.atan2(ee[0]-H[0],ee[1]-H[1]);for(let Ce=0;Ce<oe;Ce+=.185)z.push(n(H[0]+(ee[0]-H[0])*Ce/oe,H[1]+(ee[1]-H[1])*Ce/oe,-.03+(p()-.5)*.05,ve,(p()-.5)*.05))}s(c([l(.095,1.5,.02,0,.75,0,$f),l(.19,.08,.04,0,.42,-.03,$f),l(.19,.08,.04,0,1.12,-.03,$f)]),z);let U=({w:H,d:ee,h:oe,rise:ve,wall:Ce,roof:we,over:K=.3,wins:fe=[],ends:q=[],door:G})=>{let j=[l(H,oe+1.2,ee,0,(oe-1.2)/2,0,Ce)],re=-K*(ve/(ee/2)),ae=(Fe,ke,Be,Je=0)=>{let W=new ws(Fe.map(([Qe,De])=>new Ue(Qe,De)));j.push(u(new Xs(W,{depth:ke,bevelEnabled:!1}).translate(0,oe,-ke/2).rotateY(Math.PI/2).translate(Je,0,0),Be))};ae([[-ee/2,0],[0,ve],[ee/2,0]],H,Ce);let Ee=ee/2+K;ae([[-Ee,re],[0,ve],[Ee,re],[Ee,re+.09],[0,ve+.1],[-Ee,re+.09]],H+K*2,we);for(let Fe of[-1,1])ae([[-Ee,re-.1],[0,ve-.08],[Ee,re-.1],[Ee,re+.1],[0,ve+.11],[-Ee,re+.1]],.06,_w,Fe*(H/2+K));for(let[Fe,ke,Be,Je,W]of fe)j.push(l(Be+.18,Je+.18,.14,Fe,W,ke*(ee/2),La),l(Be,Je,.26,Fe,W,ke*(ee/2),jf),l(.07,Je,.38,Fe+Be*.12,W,ke*(ee/2),La));for(let[Fe,ke,Be,Je,W]of q)j.push(l(.2,Je,Be,ke*(H/2),W,Fe,jf),l(.32,Je,.07,ke*(H/2),W,Fe,La));return G&&j.push(l(.12,1.85,1.1,G*(H/2),.95,0,La),l(.24,.95,.72,G*(H/2),1.25,0,jf)),c(j)},J=Math.PI/2;s(U({w:3.4,d:2.7,h:1.95,rise:.62,wall:xw,roof:yw,over:.28,door:1}),[n(f.hut[0],f.hut[1],.05,J-.12,0)]);let[N,ie,Z]=f.house;s(U({w:15.5,d:8.4,h:2.65,rise:1.35,wall:La,roof:ig,over:.45,wins:[[-4.6,1,1.5,1.15,1.6],[-.4,1,1.5,1.15,1.6],[4.2,1,.9,.8,1.7],[-4,-1,1.5,1.1,1.6],[3,-1,1.5,1.1,1.6]],ends:[[-1.7,1,1.5,1.15,1.6],[1.9,1,1.5,1.15,1.6],[0,-1,1.4,1.1,1.6]]}),[n(N,ie,.1,Z,0)]),s(U({w:9,d:5.6,h:2.5,rise:.8,wall:La,roof:ig,over:.35,wins:[[-2.4,1,.8,.7,1.7],[1.6,1,.8,.7,1.7]]}),[n(N+4.8,ie-10.5,.1,Z,0)]);for(let[H,ee,oe,ve,Ce,we]of f.barn)s(U({w:oe,d:ve,h:Ce,rise:ve*.16,wall:[.72,.75,.76,0],roof:[.56,.58,.58,0],over:.4,ends:[[0,1,2.6,2.4,1.3]]}),[n(H,ee,0,J+we,0)]);s(o(.045,.04,1.35,-.3,Mw,7),f.stakes.map(([H,ee])=>n(H,ee,0,0,(p()-.5)*.12))),s(c([o(.034,.034,2.9,-.4,vw,9),l(.02,.42,.62,.05,2.2,0,ng)]),f.sign.map(([H,ee],oe)=>n(H,ee,0,.12-oe*.3,.015)));let X=new wt;X.setAttribute("position",new mt(M,3));let he=new qs(X,new ut({vertexShader:Go,fragmentShader:Wo,uniforms:{...t},transparent:!0,depthWrite:!1}));return he.frustumCulled=!1,r.add(he),r}var Pa=[.66,.69,.72,1],Ps=[.6,.635,.665,1],rg=[.4,.43,.46,1],Ko=[.93,.17,.15,0],as=[.98,.98,.98,0],Qf=[.43,.39,.37,2],bw=[.4,.4,.41,5],ed=[.29,.32,.35,0],ku=[.09,.1,.12,0],ag=[.2,.185,.17,7],ww=ht+`
attribute vec4 color; varying vec4 vC; varying vec3 vW, vN, vO;
void main() {
  vC = color; vO = position; vec4 w = vec4(position, 1.); mat3 m = mat3(modelMatrix);
  vec3 n = normal;
  #ifdef USE_INSTANCING
    mat3 im = mat3(instanceMatrix); w = instanceMatrix * w; n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));   // right for stretched things too
  #endif
  vN = m * n; w = modelMatrix * w; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Sw=ht+`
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
  gl_FragColor = vec4(FIN(c, vW, D), 0.); }`,ai=(i=0,e=0,t=0)=>new Y(i,e,t),td=i=>()=>(i=i*16807%2147483647)/2147483647,Br=(i,e)=>{let t=i.attributes.position.count,n=new Float32Array(t*4);for(let s=0;s<t;s++)n.set(e,s*4);return i.setAttribute("color",new vt(n,4)),i},nn=(i,e,t,n,s,r=10)=>{let a=new ca(e,i,t,r,1);return a.translate(0,n+t/2,0),Br(a,s)},Wt=(i,e,t,n,s,r,a)=>{let o=new bs(i,e,t);return o.translate(n,s,r),Br(o,a)},Ou=(i,e,t,n)=>{let s=new ca(i,i,.012,18);return s.rotateX(Math.PI/2),s.translate(0,e,t),Br(s,n)};function os(i){let e=0,t=0;for(let l of i)e+=l.attributes.position.count,t+=l.index?l.index.count:l.attributes.position.count;let n={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*4)},s=new Uint32Array(t),r=0,a=0;for(let l of i){let c=l.attributes.position.count;for(let u in n)n[u].set(l.attributes[u].array,r*(u==="color"?4:3));if(l.index)for(let u of l.index.array)s[a++]=u+r;else for(let u=0;u<c;u++)s[a++]=u+r;r+=c}let o=new wt;for(let l in n)o.setAttribute(l,new vt(n[l],l==="color"?4:3));return o.setIndex(new vt(s,1)),o}var ug=i=>new ut({vertexShader:ww,fragmentShader:Sw,uniforms:{...i}}),Ew=i=>os([nn(.112,.105,.06,-.02,Ps,16),nn(.092,.082,4.62,-.4,Pa,16),nn(.082,.064,.1,4.22,Ps,16),nn(.064,.048,3.9,4.3,Ps,14),Wt(.1,.36,.05,i*.02,.98,.075,Ps),Wt(.62,.045,.05,i*.3,8.15,0,Ps),Wt(.5,.055,.21,i*.66,8.145,0,rg),Wt(.34,.05,.15,i*.6,8.19,0,rg),Wt(.4,.012,.16,i*.68,8.112,0,[.8,.82,.8,0]),nn(.095,.095,.1,.55,as,16)]),Tw=()=>os([nn(.021,.021,.78,-.1,Ko,8),nn(.0225,.0225,.07,.68,as,8),nn(.02,.02,.62,.75,Ko,8),nn(.0215,.0215,.07,1.37,as,8),nn(.018,.016,.36,1.44,Ko,8)]),og=i=>os([nn(.032,.03,2.75,-.3,ed),nn(.036,.036,.1,.46,as),...i?[Wt(.17,.46,.03,0,2.6,.045,ku),Ou(.052,2.71,.064,as),Ou(.052,2.49,.064,as)]:[Wt(.17,.5,.03,0,2.62,.045,ku),Wt(.082,.36,.012,0,2.62,.064,as)]]);function Aw(i,e,t,n){let s=[.23,.195,.19,5],r=[.78,.78,.76,0],a=[.4,.46,.53,0],o=[1.02,.76,.44,4],l=e*.24,c=[Wt(i,t+.15,e,0,t/2-.075,0,s),Wt(i-.3,6,e-.3,0,-3.1,0,bw),Wt(.5,1.2,.5,i*.2,t+l+.1,0,[.3,.28,.29,0])],u=(h,_,d)=>{let m=new ws(h.map(([x,b])=>new Ue(x,b)));c.push(Br(new Xs(m,{depth:_,bevelEnabled:!1}).translate(0,t,-_/2).rotateY(Math.PI/2),d))},g=e/2+.45,f=-.45*(l/(e/2));u([[-e/2,0],[0,l],[e/2,0]],i,s),u([[-g,f],[0,l],[g,f],[g,f+.12],[0,l+.12],[-g,f+.12]],i+.9,s),u([[-g-.06,f+.1],[0,l+.1],[g+.06,f+.1],[g,f+.4],[0,l+.46],[-g,f+.4]],i+1,[.85,.9,.95,3]);let p=(h,_,d,m)=>{for(let x of[Wt(1.16,1.12,.05,0,0,0,r),Wt(.96,.92,.07,0,0,0,m?o:a),Wt(.06,.92,.09,0,0,0,r)])c.push(x.rotateY(d).translate(h,t*.55,_))};for(let h=-i/2+1.4;h<i/2-1;h+=2.6)for(let _ of[-e/2,e/2])p(h,_,0,n&&h<-i/2+3);return p(-i/2,0,Math.PI/2,n),os(c)}var Rw=[.93,.74,.12,0],lg=[.3,.26,.24,2],Cw=()=>{let i=(e,t,n,s,r,a)=>{let o=new bs(e,1,t,1,6,1),l=o.attributes.position,c=new Float32Array(l.count*4);for(let u=0;u<l.count;u++){let g=l.getY(u)+.5,f=Math.min(.999,g)*(a.length-1),p=Math.floor(f);l.setY(u,n+(s-n)*g+l.getX(u)/e*.055*(r+(1-r)*g));for(let h=0;h<3;h++)c[u*4+h]=a[p][h]+(a[p+1][h]-a[p][h])*(f-p);c[u*4+3]=6}return o.setAttribute("color",new vt(c,4)),o};return os([i(.118,.022,-.12,.8,0,[[.56,.4,.29],[.54,.4,.29],[.49,.41,.32],[.52,.47,.39]]),i(.121,.026,.655,.803,1,[[.49,.52,.56],[.52,.55,.59]])])},Lw=()=>{let i=[Wt(4.6,.16,.16,0,8.3,0,lg)];for(let e of[-1.75,1.75])i.push(nn(.15,.11,9.6,-.6,lg,9).translate(e,0,0));for(let e of[-2.15,0,2.15])i.push(nn(.05,.06,.5,7.72,[.42,.33,.3,0],8).translate(e,0,0));return os(i)},cg=i=>{let e=[nn(.03,.03,2.85,-.4,Pa,10)];if(i==="limit")e.push(Ou(.36,2.05,.04,Ko),Ou(.275,2.05,.052,as),Wt(.22,.045,.012,0,2.05,.058,ku)),e.push(Wt(.4,.4,.02,0,0,0,as).rotateZ(Math.PI/4).translate(0,1.32,.04),Wt(.3,.3,.02,0,0,0,Rw).rotateZ(Math.PI/4).translate(0,1.32,.052));else{let t=[.2,.21,.23,0],n=[.05,.055,.06,0],s=[.42,.43,.4,0];e.length=0;for(let r of[-.85,.85])e.push(nn(.06,.06,2.2,-.4,Pa,10).translate(r,0,0));e.push(Wt(3,1.25,.14,0,2.38,0,t),Wt(2.76,.2,.02,0,2.82,.075,s),Wt(1.98,.46,.02,-.38,2.38,.075,n),Wt(.56,.46,.02,1.02,2.38,.075,n),Wt(2.76,.22,.02,0,1.94,.075,[.24,.25,.27,0])),e.push(Wt(.34,.46,.26,.85,.42,.02,Ps),nn(.012,.012,.28,3,Pa,6).translate(-.82,0,0),nn(.016,.016,.16,3,Pa,6).translate(.72,0,0),Wt(.09,.09,.09,.72,3.2,0,Ps))}return os(e)},nd=i=>{let e=new mo(1,i),t=e.attributes.position,n=ai();for(let r=0;r<t.count;r++){n.fromBufferAttribute(t,r);let a=1+.16*Math.sin(n.x*3.1+1.3)*Math.sin(n.y*2.3+.4)+.12*Math.sin(n.z*4.3+n.x*1.7);t.setXYZ(r,n.x*a,n.y*a,n.z*a)}let s=e.attributes.normal;for(let r=0;r<t.count;r++)n.fromBufferAttribute(t,r).normalize(),s.setXYZ(r,n.x,n.y,n.z);return e},Pw=()=>os([nn(.055,.04,10.2,-.3,Pa,8),Wt(1.2,.04,.04,0,9.4,0,Ps),nn(.06,.06,.16,9.42,ku,8).translate(-.58,0,0),Wt(.05,.26,.3,.58,9.55,0,as),Wt(.62,.5,.05,0,2.5,.12,[.1,.12,.2,0]),Wt(.4,.5,.24,0,1.6,.14,Ps)]);function Iw(i,e,t,n,s,r){let a=td(4711),o=[],l=e.s0+(e.n-4)*e.step;for(let R of(i.extra||{}).posts||[])if(R>e.s0+6&&R<l)for(let w of[-1,1])o.push(n(R,w*3.41,-.02,w>0?0:Math.PI,(a()-.5)*.07));s(Cw(),o),s(cg("limit"),[n(372,5.4,0,0,.02)]),s(cg("board"),[n(228,9.5,0,0,0)]);let c=[Br(nd(0),ag),Br(nd(1),ag)],u=new _t,g=ai(0,1,0),f=new Map,p=r.children.length;for(let[R,w,P,F,B,O,z,U,J]of a0(i,e,Le.PAL[0].sun.clone().normalize())){let N=Math.floor(J/80)*2+(F>.085?1:0);f.has(N)||f.set(N,[]),f.get(N).push(new nt().compose(ai(R,w+F*(.86-z),P),u.setFromAxisAngle(g,B),ai(F*O,F*z,F*U)))}for(let[R,w]of f)s(c[R&1],w),r.children[r.children.length-1].userData.from=Math.floor(R/2)*80;let h=r.children.slice(p);r.userData.tick=R=>{for(let w of h)w.visible=w.userData.from>R-110&&w.userData.from<R+300};let _=i.extra||{};for(let R of _.mast||[])s(Pw(),[n(R.s,R.d,0,.6,0)]);let d=[],m=[],x=R=>15+2.5*Math.sin(R*.011),b=[];for(let R=938;R<1570;R+=4)d.push(n(R,x(R),0,0,(a()-.5)*.08)),b.push([R,x(R)]);s(nn(.045,.04,1.35,-.3,Qf,7),d);for(let R=0;R<b.length-1;R++)for(let w of[.34,.66,.98]){let P=e.at(b[R][0],b[R][1],w,ai()),F=e.at(b[R+1][0],b[R+1][1],w,ai());m.push(P.x,P.y,P.z,F.x,F.y,F.z)}let M=(_.towers||[]).map(R=>{let w=Math.abs(R.d)<11?R.d<0?-11.5:11.5:R.d;return Math.abs(w)<168&&R.s>e.s0+6&&R.s<l?e.at(R.s,w,0,ai()):ai(R.x,R.y+e.m*R.z+e.lift(R.x,R.y,R.z),R.z)}),S=[],T=new _t,v=1.17,y=1.6,A=ai(v,y,v);M.forEach((R,w)=>{let P=M[Math.max(0,w-1)],F=M[Math.min(M.length-1,w+1)];R.yaw=Math.atan2(F.x-P.x,F.z-P.z),S.push(new nt().compose(R,T.setFromEuler(new wn(0,R.yaw,0)),A))}),s(Lw(),S);for(let R=0;R<M.length-1;R++)for(let w of[-2.15,0,2.15]){let P=z=>ai(z.x+w*v*Math.cos(z.yaw),z.y+7.72*y,z.z-w*v*Math.sin(z.yaw)),F=P(M[R]),B=P(M[R+1]),O=F.distanceTo(B)*.022;for(let z=0;z<12;z++)for(let U of[z,z+1]){let J=U/12,N=F.clone().lerp(B,J);m.push(N.x,N.y-4*J*(1-J)*O,N.z)}}let E=new wt;E.setAttribute("position",new mt(m,3));let I=new qs(E,new ut({vertexShader:Go,fragmentShader:Wo,uniforms:{...t},transparent:!0,depthWrite:!1}));return I.frustumCulled=!1,r.add(I),r}function hg(i,e,t){let n=new xn,s=td(77+e.k*991),r=ug(t),a=ai(),o=e.s0+4,l=e.s0+(e.n-4)*e.step,c=(d,m,x=0,b=0,M=0)=>(e.at(d,m,x,a),new nt().compose(a,new _t().setFromEuler(new wn(0,b-e.path(d).th,0)).multiply(new _t().setFromAxisAngle(ai(0,0,1),M)),ai(1,1,1))),u=(d,m)=>{if(!m.length)return;let x=new no(d,r,m.length);m.forEach((b,M)=>x.setMatrixAt(M,b)),x.frustumCulled=!1,n.add(x)},g=(d,m,x)=>{for(let b=Math.ceil(o/d)*d+m;b<l;b+=d)x(b,i.edges(b))};if(Pr)return Iw(i,e,t,c,u,n);if(pn)return sg({W:i,S:e,U:t,at:c,put:u,group:n,random:td,tools:{tube:nn,box:Wt,merge:os,paint:Br,roundStone:nd}});let f=[],p=[],h=[],_=[];if(e.k<2?(g(43,12,(d,m)=>f.push(c(d,e.k===0?Math.max(m[1],2.6)+2.15:Math.min(m[0],-2.9)-1.7))),g(20.5,0,(d,m)=>{let x=(s()-.5)*2;p.push(c(d+x,Math.max(m[1],2.5)+.85+s()*.25,0,0,-.1-s()*.1),c(d+6+x,Math.min(m[0],-2.6)-.95-s()*.3,0,0,.13+s()*.13))})):(g(25,0,(d,m)=>{s()>.55&&p.push(c(d+s()*6,Math.min(i.edges(d)[0],-2.6)-1.5,0,0,.05+s()*.16))}),g(12.5,0,(d,m)=>{h.push(c(d,Math.max(m[1],2.8)+.95,0,0,(s()-.5)*.02)),_.push(c(d+4,Math.min(m[0],-2.8)-1.05,0,0,(s()-.5)*.03))})),u(Ew(e.k===0?-1:1),f),u(Tw(),p),u(og(!1),h),u(og(!0),_),e.k===0){let d=[],m=[],x=[];for(let M=-40;M<l;M+=46){let S=33+3*Math.sin(M*.02);d.push(c(M,S)),m.push(e.at(M,S,6.75,ai()))}u(os([nn(.11,.08,7.4,-.4,Qf,9),Wt(1.5,.1,.1,0,6.7,0,Qf),nn(.03,.03,.16,6.75,ed,6).translate(-.65,0,0),nn(.03,.03,.16,6.75,ed,6).translate(.65,0,0)]),d);for(let M=0;M<m.length-1;M++)for(let S of[-.65,.65])for(let T=0;T<8;T++)for(let v of[T,T+1]){let y=v/8,A=m[M].clone().lerp(m[M+1],y);x.push(A.x+S,A.y+.12-4*y*(1-y)*.9,A.z)}let b=new wt;b.setAttribute("position",new mt(x,3)),n.add(new qs(b,new ut({vertexShader:Go,fragmentShader:Wo,uniforms:{...t},transparent:!0,depthWrite:!1})))}for(let[d,m,x,b,M,S,T,v]of Tf[e.k])u(Aw(M,S,T,v),[c(d,m,-.12,b)]);return n}function fg(i,e,t,n,s){let r=new xn,a=i.edges(n),o=a[0]-1.3,l=a[1]+1.3,c=l-o,u=ug(t),g=nn(.06,.06,4.6,-.3,Ko,12);for(let m of[o,l]){let x=new xt(g,u);e.at(n,m,0,x.position),r.add(x)}let f=document.createElement("canvas");f.width=1024,f.height=160;let p=f.getContext("2d"),h=new so(f);h.anisotropy=8;let _=()=>{p.fillStyle="#b3202a",p.fillRect(0,0,1024,160),p.fillStyle="#f3f6fa",p.font='700 118px "Barlow Condensed","Arial Narrow",Arial,sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillText(ze(s),512,86);for(let m=0;m<6;m++)for(let x=0;x<4;x++)(m+x)%2&&(p.fillRect(m*27,x*40,27,40),p.fillRect(1024-(m+1)*27,x*40,27,40));h.needsUpdate=!0};_();let d=new xt(new Ss(c,c*.155,40,1),new ut({vertexShader:R0,fragmentShader:C0,uniforms:{...t,uFl:{value:h}},side:Zt}));return e.at(n,(o+l)/2,3.85,d.position),d.rotation.y=-e.path(n).th,r.add(d),r.userData.relabel=_,r}var Dw=ht+`
attribute vec4 aI, aJ, aK; // foot + size | picture (x, y, w, h) | ground slope x, z, phase, width
varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.1 + aK.z * 40.) * .6 + sin(uTime * 5.3 + aK.z * 90.) * .4; q.x += sway * (.006 + .010 * uAtm.z) * q.y * q.y;
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .12; // a little towards the viewer, so snow bumps do not cut it
  vW = w; float u = fract(aK.z * 7.3) < .5 ? position.x + .5 : .5 - position.x; vUv = aJ.xy + vec2(u, position.y) * aJ.zw; vFade = smoothstep(260., 170., D) * smoothstep(1.2, 2.6, D); vTone = .84 + .32 * fract(aK.z * 13.1);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,Fw=ht+Qs+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard;
  vec3 raw = lin(t.rgb); float straw = smoothstep(.10, .30, t.g - t.b); // dry grass: under this grey sky the film shows it pale, dusted with frost, never yellow
  raw = mix(raw, mix(vec3(dot(raw, vec3(.3, .6, .1))), raw, .42) * 1.12 + .035, straw);
  vec3 c = raw * lin(uNearSnow) * 1.12 * vTone; gl_FragColor = vec4(FIN(c, vW, length(vW - uCam)), 1.); }`,Nw=ht+Sf+`
attribute vec4 aI, aJ, aK, aL; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.3 + aK.z * 40. + aI.x * .35) * .6 + sin(uTime * 5.9 + aK.z * 90.) * .4; q.x += (sway * (.010 + .025 * uAtm.z)) * q.y * (aL.w > .5 ? 1. : q.y * .06);
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .10;
  vW = w; vUv = aJ.xy + vec2(position.x + .5, position.y) * aJ.zw; vFade = smoothstep(aL.z, aL.z * .72, D) * smoothstep(1., 2.2, D);
  vec3 F = sideAt(aL.x, aL.y); vC = (aL.w < 0. ? vec3(.92, 1., 1.06) * -aL.w : mix(vec3(1.), clamp(F / vec3(.57, .35, .155), .25, 1.7), aL.w)) * (.86 + .28 * fract(aK.z * 13.1)) * 1.4;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,Uw=ht+Qs+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard; gl_FragColor = vec4(lin(t.rgb) * vC, 0.); }`,kw=i=>()=>(i=i*16807%2147483647)/2147483647,id=(i,e)=>[i*512,e*256,512,256],Ow={scrub:[[0,0],[1,0],[2,0],[3,0]].map(i=>[...id(...i),1.7,.85]),heather:[[0,1],[1,1],[2,1],[3,1]].map(i=>[...id(...i),1.4,.7]),straw:[[0,2],[1,2],[2,2],[3,2]].map(i=>[...id(...i),1.2,.6]),belt:[[0,768,1024,256,3.4,.85],[1024,768,1024,256,3.4,.85]],birch:[0,1,2,3].map(i=>[i*512,1024,512,512,2.4,2.4])},zw={tuft:[0,1,2,3].map(i=>[i*512,0,512,256,1.3,.65]),sward:[0,1].map(i=>[i*1024,256,1024,256,3.4,.85]),poplar:[0,1,2,3].map(i=>[i*512,512,512,512,9,9]),bush:[0,1,2].map(i=>[i*512,1024,512,512,2.4,2.4]),scrub:[0,1].map(i=>[1536,1024+i*256,512,256,1.7,.85])},Bw={tuft:110,sward:230,scrub:700,bush:700,poplar:1200},Hw={scrub:.62,bush:.6,poplar:.5},Vw=({ot:i,otData:e})=>(t,n)=>{let s=Math.min(Math.max(Math.round((t-i.t0)/i.dt),0),i.n-1),r=Math.round((n-i.d0)/i.dd);return r<0||r>=i.m?0:e[s*i.m+r]/255};function dg(i,e,t,n,s){let r=kw(131+e.k*77),a=[],o=new Y,l=new Y,c=new Y,u=2048,g=1536,f=e.s0+2,p=e.s0+(e.n-4)*e.step,h=(S,T,v,y,A=.02)=>{let E=(pn?zw:Ow)[S],I=E[r()*E.length|0];e.at(T,v,-A*y,o),e.at(T,v-.6,0,l),e.at(T,v+.6,0,c);let R=e.path(T).th,w=(c.y-l.y)/1.2;e.at(T-.6,v,0,l),e.at(T+.6,v,0,c);let P=(c.y-l.y)/1.2,F=Math.cos(R),B=Math.sin(R);a.push([T,o.x,o.y,o.z,I[5]*y,I[0]/u,(I[1]+I[3])/g,I[2]/u,-I[3]/g,w*F+P*B,w*B-P*F,r(),I[4]*y,T,v,Bw[S],S==="tuft"||S==="sward"?.8:-Hw[S]])},_=(S,T,v,y)=>{for(let A=f;A<p;A+=S)for(let E=T;E<v;E+=S){let I=A+r()*S,R=E+r()*S;y(I,R,s0(e.k,I,R),r())}};if(pn){let S=Vw(i.meta.grass),T=mn?.6:1,v=(y,A,E,I)=>{for(let R of[-1,1])for(let w=f;w<p;w+=y)for(let P=A;P<E;P+=y){let F=w+r()*y,B=R*(P+r()*y);I(F,B,S(F,B)*T,r())}};v(.8,4.75,9,(y,A,E,I)=>I<E*.62&&h("tuft",y,A,.42+r()*.45,.05)),v(1.2,9,22,(y,A,E,I)=>I<E*.55&&h(r()<.45?"sward":"tuft",y,A,.5+r()*.45,.06)),v(2.3,22,58,(y,A,E,I)=>I<E*.5&&h("sward",y,A,.75+r()*.5,.07));for(let[y,A,E,I]of(i.extra||{}).plants||[])h(y,A,E,I,.03)}else if(e.k===0){_(1.25,8,52,(S,T,[v,y],A)=>{A<v*.78?h(r()<.8?"straw":"heather",S,T,.62+r()*.75):A<y*.16&&h("heather",S,T,.6+r()*.5,.06)}),_(1.5,-84,-11,(S,T,[v,y],A)=>{A<v*.8?h(r()<.3?"scrub":"heather",S,T,.7+r()*.6):A<y*.14&&h("heather",S,T,.55+r()*.5,.06)});for(let S=f;S<p;S+=9)r()<.16&&h("birch",S,-(9+r()*34),.55+r()*.45),r()<.1&&h("birch",S,14+r()*30,.5+r()*.4)}else if(e.k===1){_(1.55,8,50,(S,T,[v,y],A)=>{A<v*.95?h(r()<.55?"belt":"scrub",S,T,.72+r()*.5):A<y*.3&&h(r()<.4?"scrub":"heather",S,T,.5+r()*.5,.07)}),_(1.7,-72,-8.5,(S,T,[,v],y)=>{y<v*.26&&h(r()<.25?"scrub":"heather",S,T,.55+r()*.6,.07)});for(let S=f;S<p;S+=8)r()<.34&&h("birch",S,15+r()*46,.6+r()*.6),r()<.12&&h("birch",S,-(12+r()*40),.5+r()*.4)}else{_(1.7,-70,70,(S,T,[,v],y)=>{Math.abs(T)>8&&y<v*.24&&h(r()<.4?"scrub":"heather",S,T,.55+r()*.65,.05)});for(let S=f;S<p;S+=8)r()<.24&&h("birch",S,(r()<.55?1:-1)*(8+r()*34),.5+r()*.5)}let d=40,m=[],x=new xn,b={value:0},M=new ut({vertexShader:pn?Nw:Dw,fragmentShader:pn?Uw:Fw,uniforms:{...t,uPl:{value:n},uFrame:b,...pn?vu(i.meta,s):null},side:Zt});for(let S of a)(m[Math.floor((S[0]-e.s0)/d)]??=[]).push(S);return m.forEach((S,T)=>{S.sort((E,I)=>E[0]-I[0]);let v=S.length,y=new Es;y.setAttribute("position",new mt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),y.setIndex([0,1,2,0,2,3]),y.instanceCount=v,[["aI",1],["aJ",5],["aK",9],...pn?[["aL",13]]:[]].forEach(([E,I])=>y.setAttribute(E,new ti(Float32Array.from({length:v*4},(R,w)=>S[w>>2][I+(w&3)]),4)));let A=new xt(y,M);A.frustumCulled=!1,A.renderOrder=1+T*.01,A.userData.s=e.s0+T*d,x.add(A)}),{group:x,count:a.length,update(S){b.value=(b.value+1)%1024;for(let T of x.children)T.visible=T.userData.s+d>S+1&&T.userData.s<S+(pn?900:262)}}}var ud=["ruzgar","hava","asfalt","kar","kayma","savrulma","mont"].map(i=>["ses/"+i,i]);Le.id==="h3"&&ud.push(["h3/deniz","deniz"]);var zu=24e3,hd={on:.5,low:.17,off:0},Gw={on:"low",low:"off",off:"on"},Ds=hd[Tt.get("ses")]===void 0?"on":Tt.get("ses"),Vt=null,Vr,Fs=null,Hu=null,sr=null,xg,fd,yg=0,sd=!1,ir=0,rd=0,ad=!1,pg=0,mg=0,od=0,gg=-1,Bu=1,ld=0;function _g(){let i=window.OfflineAudioContext||window.webkitOfflineAudioContext,e=async t=>new i(2,1,zu).decodeAudioData(await wi(t+".mp3"));Hu=(async()=>{let t=await Hi("ses/liste.json"),[n,...s]=await Promise.all([e("ses/tek"),...ud.map(([o])=>e(o))]);xg=n,fd=t.ones;let r=n.getChannelData(0),a=0;for(;a<zu&&Math.abs(r[a])<.35;)a++;return yg=a<zu?a/zu:0,ud.map(([,o],l)=>[o,s[l],t.loops[o].P])})(),Hu.catch(()=>{})}var Gr=(i,e)=>(i.connect(e),i);function Ww(i,e,t,n,s=0){let r=Gr(Vt.createBiquadFilter(),n);return r.type=i,r.frequency.value=e,r.Q.value=t,r.gain.value=s,r}function Mg(i,e){if(!i||!Vt.createStereoPanner)return e;let t=Gr(Vt.createStereoPanner(),e);return t.pan.value=i,t}function qw(i){sr={};for(let[e,t,n]of i){let s=Gr(Vt.createGain(),e==="deniz"?Mg(.45,Vr):Vr),r=Vt.createBufferSource(),a=s,o=null;(e==="ruzgar"||e==="hava"||e==="deniz")&&(a=o=Ww("lowpass",800,.4,s)),s.gain.value=0,r.buffer=t,r.loop=!0,r.loopStart=.12,r.loopEnd=.12+n,r.connect(a),r.start(0,.12+Math.random()*n),Fs&&(e==="asfalt"||e==="kayma"||e==="kar"||e==="hava")&&s.connect(Fs),sr[e]={gain:s.gain,rate:r.playbackRate,cut:o?.frequency}}}function Is(i,e,t=1,n=0,s=0){if(!Vt||!fd||Ds==="off")return;let[r,a]=fd[i],o=Vt.createBufferSource(),l=Gr(Vt.createGain(),Mg(s,Vr));o.buffer=xg,o.playbackRate.value=t,l.gain.value=e,o.connect(l),Fs&&l.connect(Fs),o.start(Vt.currentTime+n,yg+r,a+.02)}var Hr=i=>Math.floor(Math.random()*i),ls=(i,e)=>i*(1+(Math.random()*2-1)*e),In=(i,e,t)=>i&&i.setTargetAtTime(e,Vt.currentTime,t),cd=i=>Math.sin(i*127.1+311.7)*43758.5453%1,vg=i=>{let e=Math.floor(i),t=i-e;return Math.abs(cd(e))+(Math.abs(cd(e+1))-Math.abs(cd(e)))*t*t*(3-2*t)},Xw=i=>.6*vg(i/62)+.4*vg(i/15+40),Tn={get level(){return Ds},start(){if(Vt){Vt.resume();return}try{Vt=new(window.AudioContext||window.webkitAudioContext);let i=Gr(Vt.createDynamicsCompressor(),Vt.destination);if(i.threshold.value=-10,i.knee.value=10,i.ratio.value=10,i.attack.value=.004,i.release.value=.22,Vr=Gr(Vt.createGain(),i),Vr.gain.value=hd[Ds],Le.id==="fv"){let e=Math.floor(Vt.sampleRate*1.6),t=Vt.createBuffer(2,e,Vt.sampleRate);for(let s=0;s<2;s++){let r=t.getChannelData(s),a=0;for(let o=0;o<e;o++){let l=o/Vt.sampleRate;a+=(Math.random()*2-1-a)*(.55-.4*Math.min(1,l/.8)),r[o]=a*Math.exp(-l/.42)*(l<.012?l/.012:1)}for(let o=0;o<3;o++)r[Math.floor(([.017,.039,.071][o]+.004*s*(o+1))*Vt.sampleRate)]+=[.5,.35,.23][o]}Fs=Vt.createGain(),Fs.gain.value=0;let n=Gr(Vt.createConvolver(),Vr);n.buffer=t,Fs.connect(n)}Hu?.then(qw).catch(()=>{})}catch{Vt=null}},ready:()=>Hu?.then(()=>new Promise(i=>setTimeout(i))),get state(){return{ctx:Vt?.state,level:Ds,lanes:sr&&Object.fromEntries(Object.entries(sr).map(([i,e])=>[i,+e.gain.value.toFixed(3)]))}},wake(){Vt?.state==="suspended"&&!document.hidden&&Vt.resume()},toggle(){return Ds=Gw[Ds],Tt.set("ses",Ds),Vt&&In(Vr.gain,hd[Ds],.05),Ds},quiet(){if(sd=!1,sr)for(let i of Object.values(sr))In(i.gain,0,.12)},sleep(i){Vt&&(i?(Tn.quiet(),setTimeout(()=>document.hidden&&Vt.suspend(),250)):Vt.resume())},update({on:i,over:e,v:t,snow:n,deep:s,wind:r,gust:a,brake:o,fall:l,push:c,ph:u,tuck:g,steer:f,slip:p,s:h,inside:_=0}){if(!sr)return;if(!i){sd&&Tn.quiet();return}sd=!0;let d=Vt.currentTime,m=l>0,x=Ie(Math.max(n,s),0,1),b=Ie(t/22,0,1.35),M=e&&t<1?.45:1,S=Ie(.3*r+.7*a,0,1),T=Ie(t/26,0,1.15)**2,v=Ze(.8,12,t),y=Math.min(1,Math.abs(ir)),A=sr,E=t*.12+x*1.2+ir*.7;if(Bu+=(Ie(Math.abs(E-ld)*30,0,1)-Bu)*(Math.abs(E-ld)*30>Bu?.12:.0035),ld=E,In(A.ruzgar.gain,(.2+.95*S)*M*(1-.8*_),.35),Fs&&In(Fs.gain,_*.5,.3),In(A.ruzgar.cut,600+2600*S,.35),In(A.hava.gain,T*(1-.4*g),.18),In(A.hava.cut,380+2e3*T*(1-.45*g),.18),In(A.mont.gain,Ze(7,26,t)*.5*(1-.6*g)+(t>.5?.2:.08)*a,.25),In(A.mont.rate,.75+.3*b,.3),In(A.asfalt.gain,m?0:(1-x)**1.2*b**1.1*(.5+.75*Xw(h))*(.72+.28*Bu)*(1-.6*o)*(1+.1*g+.2*y),.06),In(A.asfalt.rate,.4+.6*b,.08),In(A.kar.gain,m?0:x*b**.9*.8*(1-.4*o),.07),In(A.kar.rate,.6+.5*b,.1),In(A.kayma.gain,m?0:(o*Ze(1.5,10,t)*.75+.16*y**2*Ze(11,24,t))*(1-x),.05),In(A.kayma.rate,.78+.25*b,.1),In(A.savrulma.gain,v*(m?.3+.45*x:x*Math.max(o*.8,Ze(.06,.24,Math.abs(p))*.75,s*.6)),.06),In(A.savrulma.rate,.85+.2*b,.1),A.deniz){let w=Ze(200,1500,h);In(A.deniz.gain,(.5+.5*w)*(1-.35*Ie(b,0,1))*M,.5),In(A.deniz.cut,900+2600*w,.5)}let I=u%1;c>.3&&!m&&mg<.06&&I>=.06&&I<.5&&Is((x>.45?"kadim":"adim")+Hr(3),ls(.55,.25),ls(1,.1),0,.12),mg=I,ir+=(f-ir)*.12;let R=ad?g>.35:g>.65;if(!m&&t>4&&d>pg&&(Math.abs(ir-rd)>.75||R!==ad)?(Is("hisirti"+Hr(3),ls(.35+.45*b,.2),ls(1,.1),0,Ie(ir,-1,1)*.3),pg=d+.5,rd=ir,ad=R):Math.abs(ir)<.15&&(rd*=.95),Math.abs(h-gg)>30&&(od=h+8),gg=h,h>od&&(od=h+18+60*Math.random()**1.6,x<.5&&!m&&t>2.5)){let w=ls(.45,.35)*Ie(t/16,.3,1.1),P=ls(1,.08),F=(Math.random()-.5)*.4;Is("ek"+Hr(3),w,P,0,F),Is("ek"+Hr(3),w*.8,P*.97,.62/t,F)}},beep(i){Is(i?"basla":"say",1)},knock(){let i=.02,e=.9;for(let t=0,n=Hr(3);t<5;t++)Is("tahta"+(n+t)%3,e,ls(1,.09),i,(Math.random()-.5)*.7),i+=ls(.1+.05*t,.3),e*=ls(.55,.15)},thud(){Is("govde"+Hr(2),.8,ls(1,.07)),Is("hisirti"+Hr(3),1.1,.85,.09)},finish(i){Is(i?"bitis":"sure",1,1,.12)}};var dt=i=>document.getElementById(i),Yw=["load","menu","pause","end","maps","board","room"],bg=i=>Do()||dt(i).focus({preventScroll:!0});function wg(){let i={},e=[0,0,0],t="",n=!1,s=1,r=null,a="on",o=null,l=0,c=0,u=0;for(let[h,_]of[["go","start"],["resume","resume"],["again","again"],["snd","mute"],["maps1","maps"],["maps2","maps"],["bp","pause"],["again2","again"],["maps3","maps"]])dt(h).addEventListener("click",d=>{i[_]?.(),d.currentTarget.blur()});dt("retry").addEventListener("click",()=>location.reload());let g={on(h,_){i[h]=_},progress(h){h=Math.min(1,h),dt("bar").style.width=Math.round(h*100)+"%",dt("pct").textContent=ze("load",Math.round(h*100))},fail(h=""){dt("pct").textContent=ze(h?"fail_"+h:"fail"),dt("retry").hidden=!h},show(h){clearTimeout(l),clearTimeout(c);let _=dt("load"),d=h==="menu"&&!_.hidden;for(let m of Yw)dt(m).hidden=m!==h;document.documentElement.dataset.scr=h,_.classList.toggle("out",d),d&&(_.hidden=!1,c=setTimeout(()=>_.hidden=!0,700)),dt("hud").hidden=["load","menu","maps","board","room"].includes(h),dt("bl").hidden=h==="end"||h==="pause",h==="menu"&&bg("go")},choose(){for(let h of Object.keys(Lr)){let _=parseFloat(Tt.get(zo(h)))||h==="no"&&parseFloat(Tt.get("best"))||null,d=dt("b-"+h);d&&(d.dataset.best=_?ii(_):"")}f(),g.show("maps")},best(h){o=h,dt("best").textContent=h?ze("best",ii(h)):""},sound(h){a=h,dt("snd").textContent=ze("s_"+h)},toast(h){let _=dt("toast");_.textContent=h,_.classList.add("on"),clearTimeout(u),u=setTimeout(()=>_.classList.remove("on"),1300)},count(h){if(h===t)return;t=h;let _=dt("count");_.textContent=h,_.classList.remove("pop"),_.offsetWidth,h&&_.classList.add("pop")},hud(h){let _=Math.max(0,h.time),d=h.deep>.1?"deep":h.snow>.5?"ice":"grip",m=(v,y)=>{let A=dt(v);A.textContent!==y&&(A.textContent=y)};m("time",ii(_)),m("spd",String(Math.round(h.v))),m("grip",ze(d==="deep"&&(pn||Bi)?"h3deep":d==="ice"&&Bi?"fvice":d)),m("bu",ze(h.push?"b_push":"b_tuck")),dt("grip").className=d,m("where",ze(h.scene));let x=Math.max(h.gust,h.gustSoon),b=dt("wind");if(n=n?x>.3:x>.5,b.hidden===n&&(b.hidden=!n),n){let v=h.gust>.42?"now":"soon";b.className!==v&&(b.className=v),m("windt",ze(x>.8?"gust2":"gust")),r!==h.windAng&&b.style.setProperty("--wa",(r=h.windAng)+"deg")}let M=dt("bend"),S=h.over>.04,T=!!h.bend||S;if(M.hidden===T&&(M.hidden=!T),T){h.bend&&(s=h.bend);let v=(S?"now":"soon")+(s<0?" l":"");M.className!==v&&(M.className=v),m("bendt",S?ze("wide"):ze("bend")+" \xB7 "+Math.max(20,Math.round(h.bendV/5)*5)+" "+ze("kmh"))}dt("fill").style.width=Math.min(100,Math.max(0,h.s*100)).toFixed(1)+"%";for(let v=0;v<3;v++){let y=dt("gm"+v),A=h.others[v];y.hidden=!A,A&&(y.style.left=Math.min(100,Math.max(0,A.s*100)).toFixed(1)+"%")}if(dt("gap").hidden=!h.gap,h.gap){let v=Math.round(h.gap.by*10)/10;m("gap",`${h.gap.rank?h.gap.rank.join("/")+"  ":""}${h.gap.name} ${v>0?"+":v<0?"\u2212":""}${ii(Math.abs(v))}`),dt("gap").className=v>0?"late":""}["j1","j2"].forEach((v,y)=>{dt(v).hidden=h.joins[y]===void 0,h.joins[y]!==void 0&&(dt(v).style.left=h.joins[y]*100+"%")})},tags(h){let _=[];for(let d of h){let m=dt("tag"+d.i);if(m.style.opacity=d.on.toFixed(2),!(d.on>0))continue;let x=d.x*innerWidth,b=(e[d.i]||=m.firstChild.offsetWidth)/2+3,M=d.y*innerHeight;for(let S of _)Math.abs(S.x-x)<S.w+b&&Math.abs(S.y-M)<19&&(M=S.y-19);_.push({x,y:M,w:b}),m.style.transform=`translate(${x.toFixed(1)}px,${M.toFixed(1)}px)`}},along(h){for(let _=0;_<3;_++){let d=dt("tag"+_);d.firstChild.textContent=h[_]?.name||"",e[_]=0,d.style.opacity=0;for(let m of[d,dt("gm"+_)])m.style.setProperty("--c",h[_]?.css||"#8fcaff")}},async share(h,_){try{navigator.share&&matchMedia("(pointer:coarse)").matches?await navigator.share({title:ze("title"),text:h,url:_}):(await navigator.clipboard.writeText(`${h} ${_}`),g.toast(ze("shared")))}catch{}},meter(h){dt("olc").textContent=h},end(h,_){dt("etitle").textContent=ze(h.ok?h.rec?"rec":"done":"late"),dt("ebig").textContent=h.ok?ze("sec",ii(h.t,2)):ze("left",Math.round(h.left)),dt("e1").textContent=Math.round(h.avg)+" "+ze("kmh"),dt("e2").textContent=String(h.falls),dt("e3").textContent=Math.round(h.top)+" "+ze("kmh"),dt("e4").textContent=h.best?ze("sec",ii(h.best,2)):"\u2013",l=setTimeout(()=>{if(_)return _();g.show("end"),bg("again")},h.ok?1100:300)}},f=()=>{document.documentElement.lang=No(),document.title=ze("title")+(Io?" \xB7 "+ze(Le.id+"_name"):"");for(let h of document.querySelectorAll("[data-t]"))h.textContent=ze(h.dataset.t.replace("@",Le.id+"_"));for(let h of document.querySelectorAll("[data-best]"))h.textContent=h.dataset.best?ze("bestm",h.dataset.best):ze("nobest");dt("bp").ariaLabel=ze("pause"),dt("bu").textContent=ze("b_push"),dt("how1").textContent=ze(du()?"how1r":"how1");for(let h of["side","side2"])dt(h).textContent=ze("side"+ +du());for(let h of["full","full2"])dt(h).textContent=ze(Rs.on?"full1":"full"),dt(h).hidden=Nm;g.sound(a),g.best(o)};f();for(let h of["side","side2"])dt(h).addEventListener("click",()=>{Dm(),f()});let p=h=>dt("inst").classList.toggle("on",h);for(let h of["full","full2"])dt(h).addEventListener("click",()=>{if(!Rs.can)return p(!0);Tt.set("tam",Rs.on?0:1),Rs.set(!Rs.on)});dt("instok").addEventListener("click",()=>p(!1));for(let h of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(h,f);for(let h of["lang","lang2"])dt(h).addEventListener("click",_=>{Bm(No()==="tr"?"en":"tr"),f(),i.lang?.(),_.currentTarget.blur()});return dt("time").textContent=ii(0),g}var Zo=i=>document.getElementById(i);function Sg(i){let e=Zo("pad"),t=Zo("knob"),n=Zo("hold"),s=Zo("bu"),r=Zo("bd"),a=null,o=0,l=0,c=null,u=()=>Ie(innerWidth*.075,46,74);function g(m){let x=u(),b=m-o;Math.abs(b)>x*1.35&&(o=m-Math.sign(b)*x*1.35,b=m-o);let M=Ie(b/x,-1,1),S=Math.max(0,Math.abs(M)-.06)/.94,T=S**1.25;i.r=M>0?T:0,i.l=M<0?T:0,t.style.setProperty("--x",(M*x*.8).toFixed(1)+"px")}function f(){a=null,i.l=i.r=0,t.classList.remove("on")}e.addEventListener("pointerdown",m=>{m.preventDefault(),a=m.pointerId,o=m.clientX;let x=e.getBoundingClientRect();t.style.left=m.clientX-x.left+"px",t.style.top=m.clientY-x.top+"px",t.classList.add("on"),d(e,m),g(m.clientX),++l>6&&e.classList.add("known")}),e.addEventListener("pointermove",m=>m.pointerId===a&&g(m.clientX));let p=(m,x)=>{let b=m.getBoundingClientRect();return Math.hypot(x.clientX-b.left-b.width/2,x.clientY-b.top-b.height/2)/(b.width/2)};function h(m){i.u=m===s?1:0,i.d=m===r?1:0,s.classList.toggle("on",m===s),r.classList.toggle("on",m===r)}let _=m=>h(p(r,m)<1.9&&p(r,m)<p(s,m)?r:s);n.addEventListener("pointerdown",m=>{m.preventDefault(),c=m.pointerId,d(n,m),_(m)}),n.addEventListener("pointermove",m=>m.pointerId===c&&_(m));function d(m,x){try{m.setPointerCapture(x.pointerId)}catch{}}for(let[m,x,b]of[[e,()=>a,f],[n,()=>c,()=>{c=null,h(null)}]]){for(let M of["pointerup","pointercancel","lostpointercapture"])m.addEventListener(M,S=>S.pointerId===x()&&b());m.addEventListener("touchstart",M=>M.cancelable&&M.preventDefault(),{passive:!1}),m.addEventListener("contextmenu",M=>M.preventDefault())}return{release(){f(),c=null,h(null)}}}var hn=Y,yd=window.__dbgMode|0,Kw=1/180,Gu=Le.PAL,Ng=document.getElementById("c"),Bt=wg(),Ai=new Kn(36,1,.12,Le.far||9e3),Wu=new Gn,wd=new Gn,Mn,lt,sn,Us,Me,Wr,gn,hs,_d,lr,Un,kn,$o=[],Ug=[],ei=null,Gi,cr,rn;async function Zw(){let i=await zm(x=>Bt.progress(x*.9))?.9:0,e=0,t=25,n=0,s=()=>Bt.progress(n=Math.max(n,i+(1-i)*++e/Math.max(t,e)));Mn=new lu({canvas:Ng,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1});{let x=Mn.getContext();if(!x.getExtension("EXT_color_buffer_float")&&!x.getExtension("EXT_color_buffer_half_float"))throw new Error("no float render targets")}Mn.autoClear=!1,Mn.toneMapping=Mi,Pt.enabled=!1,Mn.outputColorSpace=yr;let r=Math.min(Pn.aniso,Mn.capabilities.getMaxAnisotropy()),a=x=>({value:x});lt={uCam:a(new hn),uTime:a(0),uNoise:a(t0()),uPano:a(null),uSkyTop:a(new hn),uSkyMid:a(new hn),uSkyLow:a(new hn),uCloud:a(new hn),uLit:a(new hn),uShade:a(new hn),uNearSnow:a(new hn),uSun:a(new hn(0,1,0)),uAtm:a(new $e),uCl:a(new $e),uShear:a(0),uLift:a(new $e),uLiftZ:a(new Ue(0,1)),uLiftA:a(new $e),uLiftB:a(new $e),uLiftX:a(new $e),uLiftW:a(new $e(0,1,0,0)),uLiftH:a(0),uWarp:a(new hn),uBias:a(-.5),uIrr:a(null),uGls:a(null),uPlane:a(new $e(0,1,0,0)),uFog:a(new $e(0,.12,.03,10)),uWind:a(new Ue(1,0)),uPix:a(.001),uDim:a(new hn(1,1,1))},On&&(ei={rt:new Xt(Pn.shadow,Pn.shadow,{minFilter:St,magFilter:St}),cam:new fa(-1.75,1.75,1.75,-1.75,.2,26)},ei.rt.depthTexture=new ui(Pn.shadow,Pn.shadow),ei.rt.depthTexture.minFilter=ei.rt.depthTexture.magFilter=St,Object.assign(lt,{uSunC:a(new hn(...Le.sunC)),uSkyC:a(new hn(...Le.skyC)),uSunK:a(1),tShadow:a(ei.rt.depthTexture),uShM:a(new nt),uSh:a(new $e(25.8,3.5,.8,0))}));let o=async(x,b)=>{let M=new Rn(await Fo(x));return M.flipY=!1,M.generateMipmaps=!0,M.minFilter=Fn,M.anisotropy=r,b&&(M.wrapS=M.wrapT=Zn),M.needsUpdate=!0,s(),M};sn=Bi?await Vm():await Qm(),pn&&(t=16+["yol","yrn","yan","rnk"].reduce((x,b)=>x+sn.meta[b].n,4)),Us=$m(sn,{spray:(x,b)=>jt.falling||hs.emit(b?x*zt(.25,.8,Math.max(Me.snow,Me.deep)):x,b,Me,sn.scenes[tr(Me.s-ks.back)]),thud:()=>Tn.knock(),end:sS}),{G:Me,K:Wr}=Us,s(),_d=await l0(lt,r),Wu.add(_d.mesh),hs=g0(sn,lt),Un=u0(Mn,lt),kn=p0(Mn,Xu,()=>{try{let x=JSON.parse(Tt.get("kalite."+Le.id)||"null");x&&Math.abs(x.px/Hg()-1)<.12&&kn.restore(x)}catch{}});let l=async(x,b)=>Eg(x,b.n,s,r),{meta:c}=sn,u=null;if(pn){let[x,b,M,S,T]=[await l("yol",c.yol),await l("yrn",c.yrn),await l("ince",{n:4}),await l("yan",c.yan),await l("rnk",c.rnk)];u={light:S,colour:T},lr=Nf(sn,lt,Rf(Mn),{light:x,colour:b,fine:M},u)}else Bi||(lr=Nf(sn,lt,Rf(Mn),await Eg("yol",c.tiles,s,r)));s();let g=await o("rock.jpg",!0),f=await Promise.all(Le.photos.map(x=>o(Le.dir+x))),p=Le.photoLimit,h=pn?await o(Le.dir+"uzak.webp"):null,_=pn?await o(Le.dir+"ucurum.webp"):null,d=On&&!pn||Bi?null:await o(Le.dir+"bitki.webp"),m=sn.scenes.length-1;if(Bi){let[x,b,M,S]=[await o(Le.dir+"asfalt.jpg",!0),await o(Le.dir+"kaya.jpg",!0),await o(Le.dir+"yosun.jpg",!0),await o(Le.dir+"ot.jpg",!0)];lr=Wm(sn,lt,{tar:x,rock:b,moss:M,grass:S,trees:await o(Le.dir+"agac.webp")})}sn.scenes.forEach((x,b)=>{let M=lr.scenes[b].group;if(Bi)$o[b]={group:new xn,update(){}},x.props=new xn;else{let S=x.cam||{x:0,y:0,z:0,yaw:0,hy:0,f:1,roll:0},T=h?Ym(lt,Af(x),h,_,sn.meta.uzak,sn.meta.ucurum):new xt(Af(x),new ut({vertexShader:w0,fragmentShader:S0,side:Zt,uniforms:{...lt,uRock:a(g),uPhoto:a(f[b]||null),uPC:a(new $e(S.x,S.y,S.z,S.yaw)),uPQ:a(new $e(S.hy,S.f,S.roll,(p?.[b]||0)/2048)),uScene:a(b)}}));if(T.frustumCulled=!1,T.renderOrder=3,$o[b]=d?dg(sn,x,lt,d,u):{group:new xn,update(){}},x.props=hg(sn,x,lt),M.add(T,x.props,$o[b].group),h){let v=x.path((qn+si)/2),[y,A]=Le.windDir;M.add(Km(lt,h,sn.meta.uzak,sn.meta.sea,x.meta.far.slice(3),Xm(x,sn.meta),new Ue(Math.cos(v.th)*y+Math.sin(v.th)*A,Math.sin(v.th)*y-Math.cos(v.th)*A).normalize()))}}for(let[S,T,v]of[[qn+9,"start",b===0],[si,"finish",b===m]])if(v){let y=fg(sn,x,lt,S,T);Ug.push(y),M.add(y)}M.visible=!1,Wu.add(M)}),gn=await L0(x=>o(x),lt),jt.use(gn.falls,sn.edges),wd.add(gn.group),Gi=[0,1,2].map(()=>N0(gn,sn)),Wu.add(gn.shadow,...Gi.map(x=>x.shadow),hs.tracks),_g();for(let x of[...f,g])Mn.initTexture(x)}var Jw=new Set(["yrn","rnk"]);async function Eg(i,e,t,n){let s=Le.roadFile||"jpg",r=Mn.getContext(),a=r.TEXTURE_2D_ARRAY,[o,l]=s==="webp"&&!Jw.has(i)?[r.R8,r.RED]:[r.RGBA8,r.RGBA],c=r.createTexture(),u=()=>Mn.state.bindTexture(a,c);for(let f=0;f<e;f++){let p=await Fo(`${Le.dir}${i}${String(f).padStart(2,"0")}.${s}`);u(),f||r.texStorage3D(a,Math.floor(Math.log2(Math.max(p.width,p.height)))+1,o,p.width,p.height,e),r.texSubImage3D(a,0,0,0,f,p.width,p.height,1,l,r.UNSIGNED_BYTE,p),p.close(),t()}r.generateMipmap(a);for(let[f,p]of[[r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR],[r.TEXTURE_MAG_FILTER,r.LINEAR],[r.TEXTURE_WRAP_S,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE],[r.TEXTURE_WRAP_T,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE]])r.texParameteri(a,f,p);let g=r.getExtension("EXT_texture_filter_anisotropic");return g&&r.texParameterf(a,g.TEXTURE_MAX_ANISOTROPY_EXT,n),new br(c)}function $w(i){let e=Cs.map(c=>Ze(c-45,c+45,i)),t=Cs.length>1&&e[1]>0?1:0,n=Cs.length?e[t]:0,s=Gu[t],r=Gu[Math.min(t+1,Gu.length-1)],a=c=>zt(s[c],r[c],n);for(let[c,u]of[["uSkyTop","top"],["uSkyMid","mid"],["uSkyLow","low"],["uCloud","cloud"],["uLit","lit"],["uShade","shade"],["uNearSnow","near"],["uSun","sun"]])lt[c].value.copy(s[u]).lerp(r[u],n);lt.uSun.value.normalize();let o=Math.max(0,...Cs.map(c=>Math.exp(-(((i-c+2)/34)**4)))),l=Math.max(0,...Cs.map(c=>Math.exp(-(((i-c)/80)**2))));return lt.uAtm.value.set(a("fog"),o*1.45+l*.022,Math.min(1.15,(a("drift")+l*.6)*(On?.42+.8*Me.gust:1)),a("hide")),lt.uCl.value.set(...s.cl.map((c,u)=>zt(c,r.cl[u],n))),{flakes:a("flakes")+l*1300,wind:a("wind")+l*7}}function jw(i,e){let t=i.path(e),n=Math.cos(t.th),s=Math.sin(t.th),[r,a,o,l]=Le.snow;i.at(e,ks.d,0,pd),i.at(e+8,ks.d,0,md),md.sub(pd).normalize(),rr.set(n,0,s).cross(md).normalize(),rr.y<0&&rr.negate(),lt.uPlane.value.set(rr.x,rr.y,rr.z,-rr.dot(pd)),lt.uWind.value.set(n*Le.windDir[0]+s*Le.windDir[1],s*Le.windDir[0]-n*Le.windDir[1]),lt.uFog.value.set(r*lt.uAtm.value.z*(.4+.75*Me.gust),a*(.85+.5*Me.gust),o,l)}var Tg=new hn,cs=new hn;function Qw(i,e,t){let n=e.sunAt(Me.s);lt.uSunK.value+=(n-lt.uSunK.value)*Math.min(1,i>0?i*2:1);let s=lt.uSunK.value;lt.uNearSnow.value.set(zt(.5,.8,s),zt(.6,.79,s),zt(.74,.76,s));let r=jt.falling?jt.falling.w:0,a=1.75+.85*r;dd.copy(jt.at).y+=.9-.4*r,ei.cam.right!==a&&(Object.assign(ei.cam,{left:-a,right:a,top:a,bottom:-a}).updateProjectionMatrix(),lt.uSh.value.y=2*a),ei.cam.position.copy(dd).addScaledVector(lt.uSun.value,12),ei.cam.up.set(0,1,0),ei.cam.lookAt(dd),ei.cam.updateMatrixWorld(!0),lt.uShM.value.multiplyMatrices(ei.cam.projectionMatrix,ei.cam.matrixWorldInverse),lt.uSh.value.z=.55+.3*s;let o=gn.mesh.material;gn.mesh.material=gn.depthMat,Mn.setRenderTarget(ei.rt),Mn.clear(),Mn.render(wd,ei.cam),gn.mesh.material=o,Tg.copy(Ai.position).addScaledVector(lt.uSun.value,1e3),cs.copy(Tg).project(Ai);let l=cs.z<1&&Math.abs(cs.x)<1.15&&Math.abs(cs.y)<1.15,c=Math.hypot(cs.x,cs.y*.6);cs.set(cs.x*.5+.5,cs.y*.5+.5,l?.55*s*Ze(.16,.34,c):0)}var jt=Lu(),{view:ks}=jt,dd=new hn,pd=new hn,md=new hn,rr=new hn,gd=new hn,Jo=new hn,vd=new hn,Ag=new hn,Ia=new hn,el=k0(),Rg=!1,Ns=0,Yu=0,Ri=null,Da=null;function Cg(i,e){Da={ride:i,name:e},!rn?.racing&&(Me.mode==="menu"||Me.mode==="count")&&Sd()}function Sd(){Da&&(Ri=Da.ride&&{name:Da.name,player:B0(Da.ride,Vi)}),Da=null,Gi.forEach((i,e)=>i.be(!e&&Ri?.player||null,Ri?.name)),kg(Ri?[Ri]:[],[0,0,0,0])}function kg(i,e){Un.riders(i.length),Bt.along(i),gn.mesh.material.uniforms.uTint.value.set(...e)}var eS=0,ar=0,Fa=0,Lg=-1,Ed=null;function tS(i){let e=jt.falling;if(e&&i>0){Ia.copy(jt.at).sub(Ag).divideScalar(i),Ia.length()>40&&Ia.set(0,0,0);let t=Math.hypot(Ia.x,Ia.z),n=Math.max(Me.snow,Me.deep,.12),s=jt.struck(Me),r=t*i*(2+13*n)+(s?10+44*n:0),a=gn.touching();hs.scrape(Math.floor(r)+(Math.random()<r%1?1:0),a,Ia,s?1.1:0,n),a.length&&(Fa=Math.min(1,Fa+i*2.4*n*Math.min(1,.3+t/4)+(s?.22*n:0))),s&&(Tn.thud(),Me.shake=Math.max(Me.shake,.3))}e||(Fa=Math.max(0,Fa-i*(.03+.0026*Me.v))),gn.mesh.material.uniforms.uCaked.value=Fa,Ag.copy(jt.at),ar=e?Ze(.85,.995,Me.fall):Math.max(0,ar-i/.8),hs.veil(e?ar:ar*ar,!!e)}function Og(i,e){if(On){let t=lt.uSkyC.value,n=lt.uSunC.value,s=lt.uSun.value.y*lt.uSunK.value,r=zt(.42,1,e.snow);i.uGc.value.set((t.x+n.x*s)*r,(t.y+n.y*s)*r,(t.z+n.z*s)*r)}else{let t=lt.uNearSnow.value,n=zt(.8,.98,e.snow);i.uGc.value.set((t.x*n)**2.2,(t.y*n)**2.2,(t.z*n)**2.2)}}function nS(i,e){gn.update(jt.root,jt.place(Me,i,Me.mode==="run"?Wr.r-Wr.l:0,e,Ed),jt.board);let t=!!jt.falling;t&&!Rg&&el.fell(Me.runT-Me.fall*Vi,jt.falling.no),Rg=t,Og(gn.mesh.material.uniforms,Me);{let n=i.path(Me.s).th,s=Math.sin(n),r=Math.cos(n),[a,o]=sn.edges(Me.s);hs.roll(gn.wheels,gn.wheels.map(l=>{let c=l.x-jt.at.x,u=l.z-jt.at.z,g=Me.s+s*c-r*u,f=Me.d+r*c+s*u;return t||Me.mode==="menu"?0:f<a||f>o?1:sn.snowAt(g,f)}))}gn.mesh.material.uniforms.uSnowy.value=Le.snowy(Me.s,Ze),jt.under(gn.shadow.matrix,gn.half()),gn.shadow.matrixWorldNeedsUpdate=!0,tS(e)}function Qo(i,e=!1){let t=jt.back(Me),n=Me.s-ks.back,s=tr(n),r=sn.scenes[s],a=$w(n);if(lr.scenes.forEach((o,l)=>{o.group.visible=l===s}),lr.scenes[s].update(n,Le.view[s]),$o[s].update(n),r.props.userData.tick?.(Me.s),lt.uShear.value=r.m,lt.uLift.value.set(r.liftU.on,r.liftU.zf,1/r.liftU.sc,0),lt.uLiftZ.value.fromArray(r.liftU.zr),lt.uLiftA.value.fromArray(r.liftU.a),lt.uLiftB.value.fromArray(r.liftU.b),lt.uLiftX.value.fromArray(r.liftU.x),lt.uLiftW.value.fromArray(r.liftU.w),lt.uLiftH.value=r.liftU.h,r.warp?lt.uWarp.value.set(r.warp.u0,r.warp.c,r.warp.w):lt.uWarp.value.set(0,0,1),Us.setBack(ks.back),jt.camera(Ai,Me,r,i,Un.width/Un.height,Ed),nS(r,i),Bi){let o=lr.late(Ai,Me.s,Me.v,i);Un.expose(o.expo),lt.uDim.value.copy(o.dim)}for(let o of Gi)o.step(Ns,Me,r,i,Og);if(Bt.tags(Gi.map((o,l)=>{let c=o.player&&o.alpha>.05?Ze(6,13,o.ahead)*Math.min(1,o.alpha*1.6):0,u=rr.set(o.head.x,o.head.y+.42,o.head.z).project(Ai);return{i:l,on:c,x:u.x*.5+.5,y:.5-u.y*.5,far:o.ahead}}).sort((o,l)=>o.far-l.far)),lt.uCam.value.copy(Ai.position),lt.uTime.value=Me.t,lt.uBias.value=Math.log2(Un.scale)-.35,(s!==Lg||t)&&(Un.cut(),gd.copy(Ai.position),Lg=s),On){let o=r.path(n).th,l=a.wind*(.8+.6*Me.gust),[c,u]=Le.windDir;vd.set(l*(Math.cos(o)*c+Math.sin(o)*u),-.25,l*(Math.sin(o)*c-Math.cos(o)*u))}else vd.set(a.wind*(.8+.5*Me.gust),-.9,1.2);i>0?Jo.copy(Ai.position).sub(gd).divideScalar(i):Jo.set(0,0,0),Jo.length()>40&&Jo.set(0,0,0),gd.copy(Ai.position),hs.update(i,Ai,Jo,vd,a.flakes),(!On||eS++<3)&&_d.update(Mn),On&&Qw(i,r,n),jw(r,n),Un.render({cam:Ai,dt:i,shutter:Kw,worldScene:Wu,skater:{scene:wd,mesh:gn.mesh,parts:gn.parts,loose:!!jt.falling},others:Gi.filter(o=>o.player),overlay:hs.overlay,sunAt:On?cs:null,rehearse:e})}function Xu(i=kn.now[0],e=kn.now[1]){let t=Math.min(Pn.dpr,devicePixelRatio||1),n=Math.max(320,innerWidth)*t,s=Math.max(240,innerHeight)*t,r=i*Math.min(1,Math.sqrt(Pn.px/(n*s)),Mn.capabilities.maxTextureSize/Math.max(n,s));n=Math.round(n*r),s=Math.round(s*r),n!==Un.width||s!==Un.height?(Mn.setPixelRatio(1),Mn.setSize(n,s,!1),Un.resize(n,s,e),kn.pause()):e!==Un.scale&&Un.setScale(e)}var Pg=0;function Md(){Xu();let i=()=>Me.mode==="pause"&&!pu();i()&&(Qo(0),clearTimeout(Pg),Pg=setTimeout(()=>{for(let e=0;e<12&&i();e++)Qo(0)},150))}var Td=null,zg=0,jo=null;function or(i){!i&&rn.inRoom||(Tn.start(),Rs.can&&Tt.get("tam")==="1"&&Rs.set(!0),clearTimeout(zg),Us.restart(),jt.back(Me),jt.motion.reset(Me),i?(Me.d=i.d,Gi.forEach((e,t)=>e.be(i.others[t]?.player||null,i.others[t]?.name,i.others[t]?.tint,!0)),kg(i.others,i.tint)):Sd(),Ns=Yu=0,el.start(Me),Object.assign(us,{n:0,ms:0,slow:0,worst:0}),hs.clear(),ar=Fa=0,ks.d=.4,Td=null,Bt.show("hud"),Un.cut(),kn.measure(9))}function Vu(){if(!(Me.mode!=="run"&&Me.mode!=="count")){if(rn.racing)return jo.release(),rn.show();Td=Me.mode,Me.mode="pause",jo.release(),Bt.show("pause"),Tn.quiet()}}function iS(){Bt.sound(Tn.toggle()),Bt.toast(ze("s_"+Tn.level))}function xd(){Me.mode==="pause"&&(Tn.start(),Me.mode=Td,kn.pause(),kn.measure(9),Bt.show("hud"))}var Bg=()=>parseFloat(Tt.get(zo(Le.id)))||Le.id==="no"&&parseFloat(Tt.get("best"))||null,Hg=()=>Math.round(innerWidth*innerHeight*(devicePixelRatio||1)**2);function sS(i){Tt.set("kalite."+Le.id,JSON.stringify({...kn.state,px:Hg()}));let e=Bg(),t=i.ok&&(!e||i.t<e);t&&Tt.set(zo(Le.id),i.t),Tn.finish(i.ok),Fm&&Bt.meter(rS()),Bt.end({...i,rec:t,best:t?i.t:e},rn.racing&&rn.show),rn.racing?rn.finish(i):Ri&&(Yu=(i.ok?i.t:Me.runT)-(i.ok?Ri.player.total:Ri.player.when(Me.s))),cr.done(i,i.ok&&uS?el.ride(i.t):null)}var us={n:0,ms:0,slow:0,worst:0};function rS(){let i=kn.info,e=1e3/i.refresh;return`${ze("fps",ii(1e3*us.n/Math.max(1,us.ms)))} \xB7 >34 ms: ${us.slow} \xB7 max ${Math.round(us.worst)} ms \xB7 ${Un.width}\xD7${Un.height} (${i.level}${i.half?"\xBD":""}) \xB7 ${[30,60,90,120].find(t=>Math.abs(t-e)<t*.12)||Math.round(e)} Hz`}var aS=Math.round(Math.atan2(...Le.windDir??[.98723,.15932])*180/Math.PI),Ig=()=>location.assign(location.pathname),Dg={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d"};function oS(){jo=Sg(Wr),addEventListener("pointerdown",e=>e.pointerType==="touch"&&fu(!0),!0),Mf.addEventListener("change",()=>pu()?rn.racing?jo.release():Vu():Md());for(let e of["pointerup","touchend","keydown"])addEventListener(e,Tn.wake,!0);addEventListener("keydown",e=>{if(cr.busy){e.code==="Escape"&&cr.close();return}if(rn.busy){e.code==="Escape"&&!rn.inRoom?rn.close():(e.code==="Escape"||e.code==="KeyP")&&rn.racing&&(Me.mode==="run"||Me.mode==="count")&&Bt.show("hud");return}if(e.metaKey||e.ctrlKey||e.altKey||Me.mode==="load")return;let t=Dg[e.code],n=e.code==="Enter"||e.code==="Space";if(!(n&&e.target.closest?.("a, button"))){if(t){Wr[t]=1,fu(!1),e.preventDefault(),Me.mode==="menu"&&t==="u"&&!e.repeat&&or();return}e.repeat||(n?(e.preventDefault(),Me.mode==="menu"||Me.mode==="end"?or():Me.mode==="pause"&&xd()):e.code==="KeyR"?or():e.code==="KeyM"?iS():e.code==="Escape"&&(Me.mode==="end"||Me.mode==="menu")?Ig():(e.code==="Escape"||e.code==="KeyP")&&(Me.mode==="pause"?xd():Vu()))}}),addEventListener("keyup",e=>{let t=Dg[e.code];t&&(Wr[t]=0)});let i=()=>{Us.release(),rn.racing?jo.release():yd!==1&&Vu()};addEventListener("blur",i),document.addEventListener("visibilitychange",()=>{document.hidden&&i(),Tn.sleep(document.hidden)}),Bt.on("lang",()=>{Ug.forEach(e=>e.userData.relabel()),cr.paint(),rn.paint()}),Bt.on("maps",Ig),Bt.on("start",()=>or()),Bt.on("again",()=>or()),Bt.on("resume",xd),Bt.on("pause",Vu),Bt.sound(Tn.level),Bt.on("mute",()=>Bt.sound(Tn.toggle())),addEventListener("resize",Md),Ng.addEventListener("webglcontextlost",e=>{e.preventDefault(),Me.mode="load",Us.release(),Tn.sleep(!0),Bt.show("load"),Bt.fail("lost")})}function lS(){if(!rn.racing)return Ri&&{name:Ri.name,by:Yu};let i=Gi.filter(e=>e.player&&!e.player.gone(Ns)).map(e=>({name:e.name,by:Ns-e.player.when(Me.s)})).sort((e,t)=>Math.abs(e.by)-Math.abs(t.by))[0];return i&&Me.mode==="run"?{...i,rank:rn.rank(Me)}:null}function cS(){Object.assign(Me,{mode:"menu",count:0,s:Le.menu[0],d:Le.menu[1],v:0,fall:0,psi:0,phi:0,slip:0,tuck:0,push:0,brake:0,steer:0,stand:1}),jt.back(Me),jt.motion.reset(Me),Object.assign(ks,{back:4.75,d:Me.d*.72+.06,yaw:0,roll:0,low:0,fov:37}),Sd(),Ns=0,Tn.quiet(),Un.cut()}var Vg=location.hash==="#demo",uS=!Vg||/[?&]net=local\b/.test(location.search),bd=()=>`${screen.width},${screen.height},${screen.availLeft},${screen.availTop},${devicePixelRatio}`,qu=0,Fg=bd();function Gg(i){requestAnimationFrame(Gg);let e=i-qu;if(bd()!==Fg&&(Fg=bd(),Md(),kn.measure(9)),Me.mode==="pause"||Me.mode==="load"||pu()||kn.measuring(e)){qu=i;return}if(kn.update(e,Me.mode!=="run"),kn.skip())return;Me.mode==="run"&&e<1e3&&(us.n++,us.ms+=e,e>34.5&&us.slow++,us.worst=Math.max(us.worst,e)),qu=i;let t=Ie(e/1e3,.001,.05);if(Me.mode==="count"){let n=Math.ceil(Me.count);Me.count=rn.racing?-rn.time():Me.count-t;let s=Math.ceil(Me.count);s!==n&&(s<=0&&(Me.mode="run"),Tn.beep(s<=0)),Bt.count(Me.mode==="run"?ze("go"):s>3&&rn.racing?ze("l_set"):String(Ie(s,1,3))),Me.mode==="run"&&(zg=setTimeout(()=>Bt.count(""),700)),Me.t+=t}else Me.mode==="menu"&&(Me.t+=t,Me.s=Le.menu[0],Me.d=Le.menu[1],Me.v=0);if(Me.stand+=((Me.v<.5&&Me.push<.2&&!(Me.fall>0)?1:0)-Me.stand)*Math.min(1,t*5),Vg&&Me.mode==="run"&&Us.demo(),Me.mode==="run"||Me.mode==="end"){let n=Math.ceil(t*90-1e-6);for(let s=0;s<n;s++)Us.step(t/n),Me.mode==="run"&&el.note(Me,Me.runT);if(Ns+=t,rn.racing){Ns=rn.time();let s=Ns-Me.runT;Me.mode==="run"&&s>.12&&(Me.runT+=s,Me.time-=s),rn.step(Me,jt.falling)}else Ri&&Me.mode==="run"&&(Yu=Me.runT-Ri.player.when(Me.s))}kn.begin(),Qo(t),kn.end(),Me.mode!=="menu"&&Bt.hud({time:Me.runT,v:Me.v*3.6,s:(Me.s-qn)/(si-qn),joins:Cs.map(n=>(n-qn)/(si-qn)),push:Me.v<Ef,snow:Me.snow,deep:Me.deep,gust:Me.mode==="run"&&Le.gustHud(Me.s)?Me.gust:0,gustSoon:Me.mode==="run"&&Le.gustHud(Me.s+Me.v*1.6)?Me.gustSoon:0,windAng:aS,scene:Le.place?Le.place(Me.s):Le.id+tr(Me.s),bend:Me.mode==="run"&&!(Me.fall>0)?Me.bend:0,bendV:Me.bendV*3.6,over:Me.over,others:Gi.filter(n=>n.player).map(n=>({s:(n.R.s-qn)/(si-qn)})),gap:lS()}),Tn.update({on:Me.mode==="run"||Me.mode==="count"||Me.mode==="end",over:Me.mode==="end",v:Me.v,snow:Me.snow,deep:Me.deep,wind:Gu[tr(Me.s)].wind/12,inside:Bi?1-sn.fv.dayAt(Me.s):0,gust:Me.gust,brake:Me.brake,fall:Me.fall,push:Me.push,ph:Me.ph,tuck:Me.tuck,steer:Me.steer,slip:Me.slip,s:Me.s})}(async()=>{if(!Io)return Bt.choose();let i=!1;try{await Zw(),Xu(),Me.mode="menu",Me.s=Le.menu[0],Me.d=Le.menu[1],Object.assign(ks,{back:4.75,d:Me.d*.72+.06,fov:37});for(let e=0;e<12;e++)Me.t+=1/60,e<3&&(ar=.5),e===3&&(ar=0),Qo(1/60,e<3);Bt.best(Bg()),cr=Y0({ui:Bt,against:Cg,begin:or}),rn=j0({ui:Bt,askName:cr.named,race:or,back:cS}),oS(),Bt.show("menu"),cr.start(),rn.start(),i=!0}catch(e){console.error(e),Bt.fail(/^\S+ \d{3}$|fetch|network|load failed/i.test(String(e?.message))?"net":"")}i&&(yd&&(window.__g={G:Me,K:Wr,W:sn,M:Le,sceneAt:tr,U:lt,view:ks,plants:$o,frame:Qo,game:Us,begin:or,resize:Xu,ui:Bt,pipe:Un,quality:kn,cam:Ai,gl:Mn,SK:gn,Sound:Tn,get ghost(){return Gi[0]},crew:Gi,board:cr,live:rn,against:Cg,pack:Iu,foeAt:e=>{Ns=e},notes:el,fx:hs,ground:lr,ride:jt,set:e=>{Ed=e},sceneIdx:tr},window.__ready=!0),yd!==1&&(kn.measure(26),requestAnimationFrame(e=>{qu=e,Gg(e)})))})();})();
