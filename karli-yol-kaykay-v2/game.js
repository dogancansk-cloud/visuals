(()=>{var ap=0,Ih=1,op=2;var yo=1,lp=2,pa=3,Ji=0,Zn=1,Vt=2,wr=0,ma=1,Fh=2,Dh=3,Nh=4,ys=5;var Sr=100,cp=101,up=102,hp=103,fp=104,dp=200,ga=201,pp=202,mp=203,va=204,$i=205,gp=206,vp=207,xp=208,yp=209,_p=210,Mp=211,bp=212,wp=213,Sp=214,Dl=0,ra=1,Nl=2,zs=3,Ul=4,kl=5,Ol=6,Bl=7,Uh=0,Ep=1,Tp=2,gi=0,kh=1,Oh=2,Bh=3,zh=4,Hh=5,Vh=6,Gh=7;var Wh=300,_s=301,Zs=302,_o=303,Mo=304,Yn=1e3,Gi=1001,zl=1002,At=1003,yc=1004;var qh=1005;var Ct=1006,Ap=1007;var Rn=1008;var xn=1009,bo=1010,wo=1011,xa=1012,_c=1013,Di=1014,nn=1015,sn=1016,Mc=1017,bc=1018,Er=1020,Xh=35902,Yh=35899,Zh=1021,Kh=1022,In=1023,qi=1026,ji=1027,$n=1028,wc=1029,Hn=1030,Sc=1031;var Tr=1033,So=33776,Eo=33777,To=33778,Ao=33779,Ec=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Lc=37492,Pc=37496,Ic=37488,Fc=37489,Ro=37490,Dc=37491,Nc=37808,Uc=37809,kc=37810,Oc=37811,Bc=37812,zc=37813,Hc=37814,Vc=37815,Gc=37816,Wc=37817,qc=37818,Xc=37819,Yc=37820,Zc=37821,Kc=36492,Jc=36494,$c=36495,jc=36283,Qc=36284,Co=36285,eu=36286;var Ka=2300,Hl=2301,Il=2302,bh=2303,wh=2400,Sh=2401,Eh=2402;var Rp=3200;var Jh=0,Cp=1,Ms="",ri="srgb",xr="srgb-linear",Ja="linear",zt="srgb";var Fl=7680;var Lp=519,Pp=512,Ip=513,Fp=514,$h=515,Dp=516,Np=517,jh=518,Qh=519,Up=35044,Lo=35048;var vi="300 es",mi=2e3,$a=2001;function Wg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var qg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qg.Float16Array=Float16Array);function Xg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){let i=ja("canvas");return i.style.display="block",i}var Sd={},aa=null;function ef(...i){let e="THREE."+i.shift();aa?aa("log",e,...i):console.log(e,...i)}function Op(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function lt(...i){i=Op(i);let e="THREE."+i.shift();if(aa)aa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=Op(i);let e="THREE."+i.shift();if(aa)aa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wi(...i){let e=i.join(" ");e in Sd||(Sd[e]=!0,lt(...i))}function Bp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zp={[Dl]:Dl,[Nl]:Ol,[Ul]:Ul,[zs]:kl,[ra]:ra,[Ol]:Nl,[Bl]:Bl,[kl]:zs},Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ku=Math.PI/180,Vl=180/Math.PI;function ya(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function Yg(i,e){return(i%e+e)%e}function Ju(i,e,t){return(1-t)*i+t*e}function tu(i){return Math.pow(2,Math.floor(Math.log2(i)))}function tf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],g=n[s+3],f=r[a+0],p=r[a+1],h=r[a+2],x=r[a+3];if(g!==x||l!==f||c!==p||u!==h){let d=l*f+c*p+u*h+g*x;d<0&&(f=-f,p=-p,h=-h,x=-x,d=-d);let m=1-o;if(d<.9995){let y=Math.acos(d),b=Math.sin(y);m=Math.sin(m*y)/b,o=Math.sin(o*y)/b,l=l*m+f*o,c=c*m+p*o,u=u*m+h*o,g=g*m+x*o}else{l=l*m+f*o,c=c*m+p*o,u=u*m+h*o,g=g*m+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+g*g);l*=y,c*=y,u*=y,g*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],g=r[a],f=r[a+1],p=r[a+2],h=r[a+3];return e[t]=o*h+u*g+l*p-c*f,e[t+1]=l*h+u*f+c*g-o*p,e[t+2]=c*h+u*p+o*f-l*g,e[t+3]=u*h-o*g-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),g=o(r/2),f=l(n/2),p=l(s/2),h=l(r/2);switch(a){case"XYZ":this._x=f*u*g+c*p*h,this._y=c*p*g-f*u*h,this._z=c*u*h+f*p*g,this._w=c*u*g-f*p*h;break;case"YXZ":this._x=f*u*g+c*p*h,this._y=c*p*g-f*u*h,this._z=c*u*h-f*p*g,this._w=c*u*g+f*p*h;break;case"ZXY":this._x=f*u*g-c*p*h,this._y=c*p*g+f*u*h,this._z=c*u*h+f*p*g,this._w=c*u*g-f*p*h;break;case"ZYX":this._x=f*u*g-c*p*h,this._y=c*p*g+f*u*h,this._z=c*u*h-f*p*g,this._w=c*u*g+f*p*h;break;case"YZX":this._x=f*u*g+c*p*h,this._y=c*p*g+f*u*h,this._z=c*u*h-f*p*g,this._w=c*u*g-f*p*h;break;case"XZY":this._x=f*u*g-c*p*h,this._y=c*p*g-f*u*h,this._z=c*u*h+f*p*g,this._w=c*u*g+f*p*h;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],g=t[10],f=n+o+g;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>g){let p=2*Math.sqrt(1+n-o-g);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>g){let p=2*Math.sqrt(1+o-n-g);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+g-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+l*c+a*g-o*u,this.y=n+l*u+o*c-r*g,this.z=s+l*g+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$u=new Z,Ed=new vt,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],g=n[7],f=n[2],p=n[5],h=n[8],x=s[0],d=s[3],m=s[6],y=s[1],b=s[4],M=s[7],E=s[2],T=s[5],v=s[8];return r[0]=a*x+o*y+l*E,r[3]=a*d+o*b+l*T,r[6]=a*m+o*M+l*v,r[1]=c*x+u*y+g*E,r[4]=c*d+u*b+g*T,r[7]=c*m+u*M+g*v,r[2]=f*x+p*y+h*E,r[5]=f*d+p*b+h*T,r[8]=f*m+p*M+h*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],g=u*a-o*c,f=o*l-u*r,p=c*r-a*l,h=t*g+n*f+s*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/h;return e[0]=g*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ju.makeScale(e,t)),this}rotate(e){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ju.makeRotation(-e)),this}translate(e,t){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ju=new mt,Td=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jg(){let i={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?Ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xr]:{primaries:e,whitePoint:n,transfer:Ja,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),i}var Tt=Jg();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wr,Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wr===void 0&&(Wr=ja("canvas")),Wr.width=e.width,Wr.height=e.height;let s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ja("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$g=0,oa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=ya(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qu(s[a].image)):r.push(Qu(s[a]))}else r=Qu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var jg=0,eh=new Z,bn=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Ct,a=Rn,o=In,l=xn,c=i.DEFAULT_ANISOTROPY,u=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=ya(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Wh;bn.DEFAULT_ANISOTROPY=1;var je=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],g=l[8],f=l[1],p=l[5],h=l[9],x=l[2],d=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(g-x)<.01&&Math.abs(h-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(g+x)<.1&&Math.abs(h+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(p+1)/2,E=(m+1)/2,T=(u+f)/4,v=(g+x)/4,_=(h+d)/4;return b>M&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=v/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=_/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((d-h)*(d-h)+(g-x)*(g-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(d-h)/y,this.y=(g-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new oa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends Wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yr=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $e=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,g,f,p,h,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,g,f,p,h,x,d)}set(e,t,n,s,r,a,o,l,c,u,g,f,p,h,x,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=g,m[14]=f,m[3]=p,m[7]=h,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qr.setFromMatrixColumn(e,0).length(),r=1/qr.setFromMatrixColumn(e,1).length(),a=1/qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*g,h=o*u,x=o*g;t[0]=l*u,t[4]=-l*g,t[8]=c,t[1]=p+h*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=h+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*g,h=c*u,x=c*g;t[0]=f+x*o,t[4]=h*o-p,t[8]=a*c,t[1]=a*g,t[5]=a*u,t[9]=-o,t[2]=p*o-h,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*g,h=c*u,x=c*g;t[0]=f-x*o,t[4]=-a*g,t[8]=h+p*o,t[1]=p+h*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*g,h=o*u,x=o*g;t[0]=l*u,t[4]=h*c-p,t[8]=f*c+x,t[1]=l*g,t[5]=x*c+f,t[9]=p*c-h,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,h=o*l,x=o*c;t[0]=l*u,t[4]=x-f*g,t[8]=h*g+p,t[1]=g,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*g+h,t[10]=f-x*g}else if(e.order==="XZY"){let f=a*l,p=a*c,h=o*l,x=o*c;t[0]=l*u,t[4]=-g,t[8]=c*u,t[1]=f*g+x,t[5]=a*u,t[9]=p*g-h,t[2]=h*g-p,t[6]=o*u,t[10]=x*g+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qg,e,ev)}lookAt(e,t,n){let s=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Us.crossVectors(n,ii),Us.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Us.crossVectors(n,ii)),Us.normalize(),nl.crossVectors(ii,Us),s[0]=Us.x,s[4]=nl.x,s[8]=ii.x,s[1]=Us.y,s[5]=nl.y,s[9]=ii.y,s[2]=Us.z,s[6]=nl.z,s[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],g=n[5],f=n[9],p=n[13],h=n[2],x=n[6],d=n[10],m=n[14],y=n[3],b=n[7],M=n[11],E=n[15],T=s[0],v=s[4],_=s[8],R=s[12],w=s[1],L=s[5],A=s[9],S=s[13],I=s[2],F=s[6],z=s[10],O=s[14],B=s[3],D=s[7],J=s[11],N=s[15];return r[0]=a*T+o*w+l*I+c*B,r[4]=a*v+o*L+l*F+c*D,r[8]=a*_+o*A+l*z+c*J,r[12]=a*R+o*S+l*O+c*N,r[1]=u*T+g*w+f*I+p*B,r[5]=u*v+g*L+f*F+p*D,r[9]=u*_+g*A+f*z+p*J,r[13]=u*R+g*S+f*O+p*N,r[2]=h*T+x*w+d*I+m*B,r[6]=h*v+x*L+d*F+m*D,r[10]=h*_+x*A+d*z+m*J,r[14]=h*R+x*S+d*O+m*N,r[3]=y*T+b*w+M*I+E*B,r[7]=y*v+b*L+M*F+E*D,r[11]=y*_+b*A+M*z+E*J,r[15]=y*R+b*S+M*O+E*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],g=e[6],f=e[10],p=e[14],h=e[3],x=e[7],d=e[11],m=e[15],y=l*p-c*f,b=o*p-c*g,M=o*f-l*g,E=a*p-c*u,T=a*f-l*u,v=a*g-o*u;return t*(x*y-d*b+m*M)-n*(h*y-d*E+m*T)+s*(h*b-x*E+m*v)-r*(h*M-x*T+d*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],g=e[9],f=e[10],p=e[11],h=e[12],x=e[13],d=e[14],m=e[15],y=t*o-n*a,b=t*l-s*a,M=t*c-r*a,E=n*l-s*o,T=n*c-r*o,v=s*c-r*l,_=u*x-g*h,R=u*d-f*h,w=u*m-p*h,L=g*d-f*x,A=g*m-p*x,S=f*m-p*d,I=y*S-b*A+M*L+E*w-T*R+v*_;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return e[0]=(o*S-l*A+c*L)*F,e[1]=(s*A-n*S-r*L)*F,e[2]=(x*v-d*T+m*E)*F,e[3]=(f*T-g*v-p*E)*F,e[4]=(l*w-a*S-c*R)*F,e[5]=(t*S-s*w+r*R)*F,e[6]=(d*M-h*v-m*b)*F,e[7]=(u*v-f*M+p*b)*F,e[8]=(a*A-o*w+c*_)*F,e[9]=(n*w-t*A-r*_)*F,e[10]=(h*T-x*M+m*y)*F,e[11]=(g*M-u*T-p*y)*F,e[12]=(o*R-a*L-l*_)*F,e[13]=(t*L-n*R+s*_)*F,e[14]=(x*b-h*E-d*y)*F,e[15]=(u*E-g*b+f*y)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,g=o+o,f=r*c,p=r*u,h=r*g,x=a*u,d=a*g,m=o*g,y=l*c,b=l*u,M=l*g,E=n.x,T=n.y,v=n.z;return s[0]=(1-(x+m))*E,s[1]=(p+M)*E,s[2]=(h-b)*E,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+m))*T,s[6]=(d+y)*T,s[7]=0,s[8]=(h+b)*v,s[9]=(d-y)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=qr.set(s[0],s[1],s[2]).length(),o=qr.set(s[4],s[5],s[6]).length(),l=qr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ti.copy(this);let c=1/a,u=1/o,g=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=g,Ti.elements[9]*=g,Ti.elements[10]*=g,t.setFromRotationMatrix(Ti),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=mi,l=!1){let c=this.elements,u=2*r/(t-e),g=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),h,x;if(l)h=r/(a-r),x=a*r/(a-r);else if(o===mi)h=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===$a)h=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=g,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mi,l=!1){let c=this.elements,u=2/(t-e),g=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),h,x;if(l)h=1/(a-r),x=a/(a-r);else if(o===mi)h=-2/(a-r),x=-(a+r)/(a-r);else if(o===$a)h=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=g,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=h,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qr=new Z,Ti=new $e,Qg=new Z(0,0,0),ev=new Z(1,1,1),Us=new Z,nl=new Z,ii=new Z,Rd=new $e,Cd=new vt,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],g=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tv=0,Ld=new Z,Xr=new vt,cs=new $e,il=new Z,Ba=new Z,nv=new Z,iv=new vt,Pd=new Z(1,0,0),Id=new Z(0,1,0),Fd=new Z(0,0,1),Dd={type:"added"},sv={type:"removed"},Yr={type:"childadded",child:null},th={type:"childremoved",child:null},nh=!0,ih=!0,Pi=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new vn,n=new vt,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new mt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=nh,this.matrixWorldAutoUpdate=ih,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(Pd,e)}rotateY(e){return this.rotateOnAxis(Id,e)}rotateZ(e){return this.rotateOnAxis(Fd,e)}translateOnAxis(e,t){return Ld.copy(e).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pd,e)}translateY(e){return this.translateOnAxis(Id,e)}translateZ(e){return this.translateOnAxis(Fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?il.copy(e):il.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Ba,il,this.up):cs.lookAt(il,Ba,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(cs),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sv),th.child=e,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,nv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,iv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),g=a(e.shapes),f=a(e.skeletons),p=a(e.animations),h=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),h.length>0&&(n.nodes=h)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ih=e}};Pi.DEFAULT_UP=new Z(0,1,0);var dn=class extends Pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},rv={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,n),m=this._getHandJoint(c,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let u=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],f=u.position.distanceTo(g.position),p=.02,h=.005;c.inputState.pinching&&f>p+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},fr={h:0,s:0,l:0};function sh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Tt.workingColorSpace){if(e=Yg(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=sh(a,r,e+1/3),this.g=sh(a,r,e),this.b=sh(a,r,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=ri){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){let n=Hp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return Tt.workingToColorSpace(Bn.copy(this),e),Math.round(wt(Bn.r*255,0,255))*65536+Math.round(wt(Bn.g*255,0,255))*256+Math.round(wt(Bn.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,s=Bn.g,r=Bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=u<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=ri){Tt.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,n=Bn.g,s=Bn.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(fr),Ai.s===0&&(Ai.h=fr.h),fr.s===0&&(fr.h=Ai.h);let n=Ju(Ai.h,fr.h,t),s=Ju(Ai.s,fr.s,t),r=Ju(Ai.l,fr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Pt;Pt.NAMES=Hp;var zn=class extends Pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ri=new Z,us=new Z,rh=new Z,hs=new Z,Zr=new Z,Kr=new Z,Nd=new Z,ah=new Z,oh=new Z,lh=new Z,ch=new je,uh=new je,hh=new je,eo=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ri.subVectors(s,t),us.subVectors(n,t),rh.subVectors(e,t);let a=Ri.dot(Ri),o=Ri.dot(us),l=Ri.dot(rh),c=us.dot(us),u=us.dot(rh),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let f=1/g,p=(c*l-o*u)*f,h=(a*u-o*l)*f;return r.set(1-p-h,h,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(a,hs.y),l.addScaledVector(o,hs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ch.setScalar(0),uh.setScalar(0),hh.setScalar(0),ch.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,n),hh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ch,r.x),a.addScaledVector(uh,r.y),a.addScaledVector(hh,r.z),a}static isFrontFacing(e,t,n,s){return Ri.subVectors(n,t),us.subVectors(e,t),Ri.cross(us).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ri.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zr.subVectors(s,n),Kr.subVectors(r,n),ah.subVectors(e,n);let l=Zr.dot(ah),c=Kr.dot(ah);if(l<=0&&c<=0)return t.copy(n);oh.subVectors(e,s);let u=Zr.dot(oh),g=Kr.dot(oh);if(u>=0&&g<=u)return t.copy(s);let f=l*g-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Zr,a);lh.subVectors(e,r);let p=Zr.dot(lh),h=Kr.dot(lh);if(h>=0&&p<=h)return t.copy(r);let x=p*c-l*h;if(x<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Kr,o);let d=u*h-p*g;if(d<=0&&g-u>=0&&p-h>=0)return Nd.subVectors(r,s),o=(g-u)/(g-u+(p-h)),t.copy(s).addScaledVector(Nd,o);let m=1/(d+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(Zr,a).addScaledVector(Kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yi=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ci):Ci.fromBufferAttribute(r,a),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sl.copy(n.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(za),rl.subVectors(this.max,za),Jr.subVectors(e.a,za),$r.subVectors(e.b,za),jr.subVectors(e.c,za),!fh(av,Jr,$r,jr,rl)))return!1;ks.subVectors($r,Jr),Os.subVectors(jr,$r),dr.subVectors(Jr,jr);let t=[0,-ks.z,ks.y,0,-Os.z,Os.y,0,-dr.z,dr.y,ks.z,0,-ks.x,Os.z,0,-Os.x,dr.z,0,-dr.x,-ks.y,ks.x,0,-Os.y,Os.x,0,-dr.y,dr.x,0];return fh(t,Jr,$r,jr,rl)?(al.crossVectors(ks,Os),t=[al.x,al.y,al.z],fh(t,Jr,$r,jr,rl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ci=new Z,sl=new Yi,Jr=new Z,$r=new Z,jr=new Z,ks=new Z,Os=new Z,dr=new Z,za=new Z,rl=new Z,al=new Z,pr=new Z,av=[1,0,0,0,1,0,0,0,1];function fh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pr.fromArray(i,r);let o=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),l=e.dot(pr),c=t.dot(pr),u=n.dot(pr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var gn=new Z,ol=new Ce,ov=0,ht=class extends Xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ov++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Up,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e!==void 0?tf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kg(e,this.array)}};var to=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var no=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},lv=new Yi,Ha=new Z,dh=new Z,gs=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ha,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(dh)),this.expandByPoint(Ha.copy(e.center).sub(dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cv=0,pi=new $e,ph=new Pi,Qr=new Z,si=new Yi,Va=new Yi,Hi=new Z,ll=new Z,cl=new Z,xt=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wg(e)?no:to)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(ll.addVectors(this.boundingBox.min,si.min),cl.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(ll),this.boundingBox.expandByPoint(cl)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(ll.addVectors(si.min,Va.min),cl.addVectors(si.max,Va.max),si.expandByPoint(ll),si.expandByPoint(cl)):(si.expandByPoint(Va.min),si.expandByPoint(Va.max))}si.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Hi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Hi.fromBufferAttribute(o,c),l&&(Qr.fromBufferAttribute(e,c),Hi.add(Qr)),s=Math.max(s,n.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new Z,l[R]=new Z;let u=new Z,g=new Z,f=new Z,p=new Ce,h=new Ce,x=new Ce,d=new Z,m=new Z;function y(R,w,L){c[R]=c[w]=c[L]=1,u.fromBufferAttribute(n,R),g.fromBufferAttribute(n,w),f.fromBufferAttribute(n,L),p.fromBufferAttribute(r,R),h.fromBufferAttribute(r,w),x.fromBufferAttribute(r,L),g.sub(u),f.sub(u),h.sub(p),x.sub(p);let A=1/(h.x*x.y-x.x*h.y);isFinite(A)&&(d.copy(g).multiplyScalar(x.y).addScaledVector(f,-h.y).multiplyScalar(A),m.copy(f).multiplyScalar(h.x).addScaledVector(g,-x.x).multiplyScalar(A),o[R].add(d),o[w].add(d),o[L].add(d),l[R].add(m),l[w].add(m),l[L].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,w=b.length;R<w;++R){let L=b[R],A=L.start,S=L.count;for(let I=A,F=Math.min(e.count,A+S);I<F;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new Z,E=new Z,T=new Z,v=new Z;function _(R){T.fromBufferAttribute(s,R),v.copy(T);let w=o[R];M.copy(w),M.sub(T.multiplyScalar(T.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),E.crossVectors(v,w);let A=E.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,A)}for(let R=0,w=n.count;R<w;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,c=new Z,u=new Z,g=new Z;if(e)for(let f=0,p=e.count;f<p;f+=3){let h=e.getX(f+0),x=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,h),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),o.fromBufferAttribute(n,h),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(h,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hi.fromBufferAttribute(e,t),Hi.normalize(),e.setXYZ(t,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,g=o.normalized,f=new c.constructor(l.length*u),p=0,h=0;for(let x=0,d=l.length;x<d;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*u;for(let m=0;m<u;m++)f[h++]=c[p++]}return new ht(f,u,g)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,g=c.length;u<g;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let g=0,f=c.length;g<f;g++){let p=c[g];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],g=r[c];for(let f=0,p=g.length;f<p;f++)u.push(g[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mh=new Z,uv=new Z,hv=new mt,Li=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mh.subVectors(n,t).cross(uv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hv.getNormalMatrix(e),s=this.coplanarPoint(mh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fv=0,Hs=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=ya(),this.name="",this.type="Material",this.blending=ma,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=va,this.blendDst=$i,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fl,this.stencilZFail=Fl,this.stencilZPass=Fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ds=new Z,gh=new Z,ul=new Z,hl=new Z,io=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gh.copy(e).add(t).multiplyScalar(.5),ul.copy(t).sub(e).normalize(),hl.copy(this.origin).sub(gh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ul),o=hl.dot(this.direction),l=-hl.dot(ul),c=hl.lengthSq(),u=Math.abs(1-a*a),g,f,p,h;if(u>0)if(g=a*l-o,f=a*o-l,h=r*u,g>=0)if(f>=-h)if(f<=h){let x=1/u;g*=x,f*=x,p=g*(g+a*f+2*o)+f*(a*g+f+2*l)+c}else f=r,g=Math.max(0,-(a*f+o)),p=-g*g+f*(f+2*l)+c;else f=-r,g=Math.max(0,-(a*f+o)),p=-g*g+f*(f+2*l)+c;else f<=-h?(g=Math.max(0,-(-a*r+o)),f=g>0?-r:Math.min(Math.max(-r,-l),r),p=-g*g+f*(f+2*l)+c):f<=h?(g=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(g=Math.max(0,-(a*r+o)),f=g>0?r:Math.min(Math.max(-r,-l),r),p=-g*g+f*(f+2*l)+c);else f=a>0?-r:r,g=Math.max(0,-(a*f+o)),p=-g*g+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(gh).addScaledVector(ul,f),p}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-f.z)*g,l=(e.max.z-f.z)*g):(o=(e.max.z-f.z)*g,l=(e.min.z-f.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,g=e.x-a.x,f=e.y-a.y,p=e.z-a.z,h=t.x-a.x,x=t.y-a.y,d=t.z-a.z,m=n.x-a.x,y=n.y-a.y,b=n.z-a.z,M=Math.abs(l),E=Math.abs(c),T=Math.abs(u),v,_,R,w,L,A,S,I,F,z,O,B;if(M>=E&&M>=T?(R=l,A=g,F=h,B=m,l>=0?(v=c,_=u,w=f,L=p,S=x,I=d,z=y,O=b):(v=u,_=c,w=p,L=f,S=d,I=x,z=b,O=y)):E>=T?(R=c,A=f,F=x,B=y,c>=0?(v=u,_=l,w=p,L=g,S=d,I=h,z=b,O=m):(v=l,_=u,w=g,L=p,S=h,I=d,z=m,O=b)):(R=u,A=p,F=d,B=b,u>=0?(v=l,_=c,w=g,L=f,S=h,I=x,z=m,O=y):(v=c,_=l,w=f,L=g,S=x,I=h,z=y,O=m)),R===0)return null;let D=v/R,J=_/R,N=1/R,ne=w-D*A,$=L-J*A,X=S-D*F,re=I-J*F,G=z-D*B,ee=O-J*B,se=G*re-ee*X,le=ne*ee-$*G,ye=X*$-re*ne;if(s){if(se<0||le<0||ye<0)return null}else if((se<0||le<0||ye<0)&&(se>0||le>0||ye>0))return null;let de=se+le+ye;if(de===0)return null;let U=N*(se*A+le*F+ye*B);return(de>0?U<0:U>0)?null:this.at(U/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xl=class extends Hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ud=new $e,mr=new io,fl=new gs,kd=new Z,dl=new Z,pl=new Z,ml=new Z,Od=new Z,Bd=new Z,zd=new Z,gl=new Ce,vl=new Ce,xl=new Ce,vh=new je,yl=new je,Hd=new Z,_l=new Z,pt=class extends Pi{constructor(e=new xt,t=new Xl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){yl.setScalar(0);for(let c=0,u=a.length;c<u;c++){let g=l[c];g!==0&&(vh.fromBufferAttribute(a[c],t),o?yl.addScaledVector(vh,g):yl.addScaledVector(vh.sub(n),g))}n.add(yl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),mr.copy(e.ray).recast(e.near),!(fl.containsPoint(mr.origin)===!1&&(mr.intersectSphere(fl,kd)===null||mr.origin.distanceToSquared(kd)>(e.far-e.near)**2))&&(Ud.copy(r).invert(),mr.copy(e.ray).applyMatrix4(Ud),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let h=0,x=f.length;h<x;h++){let d=f[h],m=a[d.materialIndex],y=Math.max(d.start,p.start),b=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let M=y,E=b;M<E;M+=3){let T=o.getX(M),v=o.getX(M+1),_=o.getX(M+2);s=Ml(this,m,e,n,c,u,g,T,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let h=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let d=h,m=x;d<m;d+=3){let y=o.getX(d),b=o.getX(d+1),M=o.getX(d+2);s=Ml(this,a,e,n,c,u,g,y,b,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let h=0,x=f.length;h<x;h++){let d=f[h],m=a[d.materialIndex],y=Math.max(d.start,p.start),b=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=y,E=b;M<E;M+=3){let T=M,v=M+1,_=M+2;s=Ml(this,m,e,n,c,u,g,T,v,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let h=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let d=h,m=x;d<m;d+=3){let y=d,b=d+1,M=d+2;s=Ml(this,a,e,n,c,u,g,y,b,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function dv(i,e,t,n,s,r,a,o){let l;if(e.side===Zn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ji,o),l===null)return null;_l.copy(o),_l.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_l);return c<t.near||c>t.far?null:{distance:c,point:_l.clone(),object:i}}function Ml(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,dl),i.getVertexAttribute("position",l,pl),i.getVertexAttribute("position",c,ml);let u=dv(i,e,t,n,dl,pl,ml,Hd);if(u){let g=new Z;eo.getBarycoord(Hd,dl,pl,ml,g),s&&(i.getVertexAttribute("uv",o,gl),i.getVertexAttribute("uv",l,vl),i.getVertexAttribute("uv",c,xl),u.uv=new Ce().addScaledVector(gl,g.x).addScaledVector(vl,g.y).addScaledVector(xl,g.z)),r&&(i.getVertexAttribute("uv1",o,gl),i.getVertexAttribute("uv1",l,vl),i.getVertexAttribute("uv1",c,xl),u.uv1=new Ce().addScaledVector(gl,g.x).addScaledVector(vl,g.y).addScaledVector(xl,g.z)),a&&(i.getVertexAttribute("normal",o,Od),i.getVertexAttribute("normal",l,Bd),i.getVertexAttribute("normal",c,zd),u.normal=new Z().addScaledVector(Od,g.x).addScaledVector(Bd,g.y).addScaledVector(zd,g.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Z,materialIndex:0};eo.getNormal(dl,pl,ml,f.normal),u.face=f,u.barycoord=g}return u}var mn=class extends bn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=At,u=At,g,f){super(null,a,o,l,c,u,s,r,g,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=class extends ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new $e,Vd=new $e,bl=[],Gd=new Yi,pv=new $e,Ga=new pt,Wa=new gs,so=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),Gd.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(Gd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),Wa.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(Wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(n),e.ray.intersectsSphere(Wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ea),Vd.multiplyMatrices(n,ea),Ga.matrixWorld=Vd,Ga.raycast(e,bl);for(let a=0,o=bl.length;a<o;a++){let l=bl[a];l.instanceId=r,l.object=this,t.push(l)}bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mn(new Float32Array(s*this.count),s,this.count,$n,nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gr=new gs,mv=new Ce(.5,.5),wl=new Z,_r=class{constructor(e=new Li,t=new Li,n=new Li,s=new Li,r=new Li,a=new Li){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],g=r[5],f=r[6],p=r[7],h=r[8],x=r[9],d=r[10],m=r[11],y=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,p-u,m-h,E-y).normalize(),s[1].setComponents(c+a,p+u,m+h,E+y).normalize(),s[2].setComponents(c+o,p+g,m+x,E+b).normalize(),s[3].setComponents(c-o,p-g,m-x,E-b).normalize(),n)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,p-f,m-d,E-M).normalize();else if(s[4].setComponents(c-l,p-f,m-d,E-M).normalize(),t===mi)s[5].setComponents(c+l,p+f,m+d,E+M).normalize();else if(t===$a)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){gr.center.set(0,0,0);let t=mv.distanceTo(e.center);return gr.radius=.7071067811865476+t,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wl.x=s.normal.x>0?e.max.x:e.min.x,wl.y=s.normal.y>0?e.max.y:e.min.y,wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wd=new $e,Yl=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _r),n[s].setFromProjectionMatrix(Wd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _r),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zl=class extends Hs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kl=new Z,Jl=new Z,qd=new $e,qa=new io,Sl=new gs,xh=new Z,Xd=new Z,$l=class extends Pi{constructor(e=new xt,t=new Zl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Kl.fromBufferAttribute(t,s-1),Jl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Kl.distanceTo(Jl);e.setAttribute("lineDistance",new _t(n,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,e.ray.intersectsSphere(Sl)===!1)return;qd.copy(s).invert(),qa.copy(e.ray).applyMatrix4(qd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),h=Math.min(u.count,a.start+a.count);for(let x=p,d=h-1;x<d;x+=c){let m=u.getX(x),y=u.getX(x+1),b=El(this,e,qa,l,m,y,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(h-1),d=u.getX(p),m=El(this,e,qa,l,x,d,h-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let x=p,d=h-1;x<d;x+=c){let m=El(this,e,qa,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=El(this,e,qa,l,h-1,p,h-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function El(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Kl.fromBufferAttribute(o,s),Jl.fromBufferAttribute(o,r),t.distanceSqToSegment(Kl,Jl,xh,Xd)>n)return;xh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xh);if(!(c<e.near||c>e.far))return{distance:c,point:Xd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Yd=new Z,Zd=new Z,Vs=class extends $l{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yd.fromBufferAttribute(t,s),Zd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yd.distanceTo(Zd);e.setAttribute("lineDistance",new _t(n,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ro=class extends bn{constructor(e=[],t=_s,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ao=class extends bn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends bn{constructor(e,t,n=Di,s,r,a,o=At,l=At,c,u=qi,g=1){if(u!==qi&&u!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:g};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oo=class extends ai{constructor(e,t=Di,n=_s,s,r,a=At,o=At,l,c=qi){let u={width:e,height:e,depth:1},g=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ki=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vs=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],g=[],f=0,p=0;h("z","y","x",-1,-1,n,t,e,a,r,0),h("z","y","x",1,-1,n,t,-e,a,r,1),h("x","z","y",1,1,e,n,t,s,a,2),h("x","z","y",1,-1,e,n,-t,s,a,3),h("x","y","z",1,-1,e,t,n,s,r,4),h("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(g,2));function h(x,d,m,y,b,M,E,T,v,_,R){let w=M/v,L=E/_,A=M/2,S=E/2,I=T/2,F=v+1,z=_+1,O=0,B=0,D=new Z;for(let J=0;J<z;J++){let N=J*L-S;for(let ne=0;ne<F;ne++){let $=ne*w-A;D[x]=$*y,D[d]=N*b,D[m]=I,c.push(D.x,D.y,D.z),D[x]=0,D[d]=0,D[m]=T>0?1:-1,u.push(D.x,D.y,D.z),g.push(ne/v),g.push(1-J/_),O+=1}}for(let J=0;J<_;J++)for(let N=0;N<v;N++){let ne=f+N+F*J,$=f+N+F*(J+1),X=f+(N+1)+F*(J+1),re=f+(N+1)+F*J;l.push(ne,$,re),l.push($,X,re),B+=6}o.addGroup(p,B,R),p+=B,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ca=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],g=[],f=[],p=[],h=0,x=[],d=n/2,m=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(p,2));function y(){let M=new Z,E=new Z,T=0,v=(t-e)/n;for(let _=0;_<=r;_++){let R=[],w=_/r,L=w*(t-e)+e;for(let A=0;A<=s;A++){let S=A/s,I=S*l+o,F=Math.sin(I),z=Math.cos(I);E.x=L*F,E.y=-w*n+d,E.z=L*z,g.push(E.x,E.y,E.z),M.set(F,v,z).normalize(),f.push(M.x,M.y,M.z),p.push(S,1-w),R.push(h++)}x.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){let w=x[R][_],L=x[R+1][_],A=x[R+1][_+1],S=x[R][_+1];(e>0||R!==0)&&(u.push(w,L,S),T+=3),(t>0||R!==r-1)&&(u.push(L,A,S),T+=3)}c.addGroup(m,T,0),m+=T}function b(M){let E=h,T=new Ce,v=new Z,_=0,R=M===!0?e:t,w=M===!0?1:-1;for(let A=1;A<=s;A++)g.push(0,d*w,0),f.push(0,w,0),p.push(.5,.5),h++;let L=h;for(let A=0;A<=s;A++){let I=A/s*l+o,F=Math.cos(I),z=Math.sin(I);v.x=R*z,v.y=d*w,v.z=R*F,g.push(v.x,v.y,v.z),f.push(0,w,0),T.x=F*.5+.5,T.y=z*.5*w+.5,p.push(T.x,T.y),h++}for(let A=0;A<s;A++){let S=E+A,I=L+A;M===!0?u.push(I,I+1,S):u.push(I+1,I,S),_+=3}c.addGroup(m,_,M===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jl=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new Z,M=new Z,E=new Z;for(let T=0;T<t.length;T+=3)p(t[T+0],b),p(t[T+1],M),p(t[T+2],E),l(b,M,E,y)}function l(y,b,M,E){let T=E+1,v=[];for(let _=0;_<=T;_++){v[_]=[];let R=y.clone().lerp(M,_/T),w=b.clone().lerp(M,_/T),L=T-_;for(let A=0;A<=L;A++)A===0&&_===T?v[_][A]=R:v[_][A]=R.clone().lerp(w,A/L)}for(let _=0;_<T;_++)for(let R=0;R<2*(T-_)-1;R++){let w=Math.floor(R/2);R%2===0?(f(v[_][w+1]),f(v[_+1][w]),f(v[_][w])):(f(v[_][w+1]),f(v[_+1][w+1]),f(v[_+1][w]))}}function c(y){let b=new Z;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function u(){let y=new Z;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=d(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;a.push(M,1-E)}h(),g()}function g(){for(let y=0;y<a.length;y+=6){let b=a[y+0],M=a[y+2],E=a[y+4],T=Math.max(b,M,E),v=Math.min(b,M,E);T>.9&&v<.1&&(b<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,b){let M=y*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function h(){let y=new Z,b=new Z,M=new Z,E=new Z,T=new Ce,v=new Ce,_=new Ce;for(let R=0,w=0;R<r.length;R+=9,w+=6){y.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),T.set(a[w+0],a[w+1]),v.set(a[w+2],a[w+3]),_.set(a[w+4],a[w+5]),E.copy(y).add(b).add(M).divideScalar(3);let L=d(E);x(T,w+0,y,L),x(v,w+2,b,L),x(_,w+4,M,L)}}function x(y,b,M,E){E<0&&y.x===1&&(a[b]=y.x-1),M.x===0&&M.z===0&&(a[b]=E/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ce:new Z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Z,s=[],r=[],a=[],o=new Z,l=new $e;for(let p=0;p<=e;p++){let h=p/e;s[p]=this.getTangentAt(h,new Z)}r[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),g=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(wt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,h))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(wt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let h=1;h<=e;h++)r[h].applyMatrix4(l.makeRotationAxis(s[h],p*h)),a[h].crossVectors(s[h],r[h])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ua=class extends oi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),g=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*g+this.aX,c=f*g+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ql=class extends ua{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,g){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+g)+(l-o)/g;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Kd=new Z,Jd=new Z,yh=new nf,_h=new nf,Mh=new nf,ec=class extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Jd.subVectors(s[0],s[1]).add(s[0]),c=Jd);let g=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Kd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Kd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(g),p),x=Math.pow(g.distanceToSquared(f),p),d=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),h<1e-4&&(h=x),d<1e-4&&(d=x),yh.initNonuniformCatmullRom(c.x,g.x,f.x,u.x,h,x,d),_h.initNonuniformCatmullRom(c.y,g.y,f.y,u.y,h,x,d),Mh.initNonuniformCatmullRom(c.z,g.z,f.z,u.z,h,x,d)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(c.x,g.x,f.x,u.x,this.tension),_h.initCatmullRom(c.y,g.y,f.y,u.y,this.tension),Mh.initCatmullRom(c.z,g.z,f.z,u.z,this.tension));return n.set(yh.calc(l),_h.calc(l),Mh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $d(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function gv(i,e){let t=1-i;return t*t*e}function vv(i,e){return 2*(1-i)*i*e}function xv(i,e){return i*i*e}function Ya(i,e,t,n){return gv(i,e)+vv(i,t)+xv(i,n)}function yv(i,e){let t=1-i;return t*t*t*e}function _v(i,e){let t=1-i;return 3*t*t*i*e}function Mv(i,e){return 3*(1-i)*i*i*e}function bv(i,e){return i*i*i*e}function Za(i,e,t,n,s){return yv(i,e)+_v(i,t)+Mv(i,n)+bv(i,s)}var lo=class extends oi{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tc=class extends oi{constructor(e=new Z,t=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Z){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y),Za(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends oi{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends oi{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends oi{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(e,s.x,r.x,a.x),Ya(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends oi{constructor(e=new Z,t=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ya(e,s.x,r.x,a.x),Ya(e,s.y,r.y,a.y),Ya(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set($d(o,l.x,c.x,u.x,g.x),$d(o,l.y,c.y,u.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Th=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:ec,CubicBezierCurve:lo,CubicBezierCurve3:tc,EllipseCurve:ua,LineCurve:co,LineCurve3:nc,QuadraticBezierCurve:uo,QuadraticBezierCurve3:ic,SplineCurve:ho}),sc=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Th[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fo=class extends sc{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new co(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new uo(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new lo(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ho(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ua(e,t,n,s,r,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xs=class extends fo{constructor(e){super(e),this.uuid=ya(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fo().fromJSON(s))}return this}};function wv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Vp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Rv(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,g=l;for(let f=t;f<s;f+=t){let p=i[f],h=i[f+1];p<o&&(o=p),h<l&&(l=h),p>u&&(u=p),h>g&&(g=h)}c=Math.max(u-o,g-l),c=c!==0?32767/c:0}return po(r,a,t,o,l,c,0),a}function Vp(i,e,t,n,s){let r;if(s===Bv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=jd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=jd(a/n|0,i[a],i[a+1],r);return r&&ha(r,r.next)&&(go(r),r=r.next),r}function Mr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ha(t,t.next)||on(t.prev,t,t.next)===0)){if(go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function po(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Fv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ev(i,n,s,r):Sv(i)){e.push(l.i,i.i,c.i),go(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Tv(Mr(i),e),po(i,e,t,n,s,r,2)):a===2&&Av(i,e,t,n,s,r):po(Mr(i),e,t,n,s,r,1);break}}}function Sv(i){let e=i.prev,t=i,n=i.next;if(on(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),g=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),h=n.next;for(;h!==e;){if(h.x>=u&&h.x<=f&&h.y>=g&&h.y<=p&&Xa(s,o,r,l,a,c,h.x,h.y)&&on(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function Ev(i,e,t,n){let s=i.prev,r=i,a=i.next;if(on(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,g=r.y,f=a.y,p=Math.min(o,l,c),h=Math.min(u,g,f),x=Math.max(o,l,c),d=Math.max(u,g,f),m=Ah(p,h,e,t,n),y=Ah(x,d,e,t,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=m&&M&&M.z<=y;){if(b.x>=p&&b.x<=x&&b.y>=h&&b.y<=d&&b!==s&&b!==a&&Xa(o,u,l,g,c,f,b.x,b.y)&&on(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=x&&M.y>=h&&M.y<=d&&M!==s&&M!==a&&Xa(o,u,l,g,c,f,M.x,M.y)&&on(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=m;){if(b.x>=p&&b.x<=x&&b.y>=h&&b.y<=d&&b!==s&&b!==a&&Xa(o,u,l,g,c,f,b.x,b.y)&&on(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=x&&M.y>=h&&M.y<=d&&M!==s&&M!==a&&Xa(o,u,l,g,c,f,M.x,M.y)&&on(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Tv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ha(n,s)&&Wp(n,t,t.next,s)&&mo(n,s)&&mo(s,n)&&(e.push(n.i,t.i,s.i),go(t),go(t.next),t=i=s),t=t.next}while(t!==i);return Mr(t)}function Av(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Uv(a,o)){let l=qp(a,o);a=Mr(a,a.next),l=Mr(l,l.next),po(a,e,t,n,s,r,0),po(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Rv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Vp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nv(c))}s.sort(Cv);for(let r=0;r<s.length;r++)t=Lv(s[r],t);return t}function Cv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Lv(i,e){let t=Pv(i,e);if(!t)return e;let n=qp(t,i);return Mr(n,n.next),Mr(t,t.next)}function Pv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ha(i,t))return t;do{if(ha(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let g=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,a=t.x<t.next.x?t:t.next,g===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Gp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let g=Math.abs(s-t.y)/(n-t.x);mo(t,i)&&(g<u||g===u&&(t.x>a.x||t.x===a.x&&Iv(a,t)))&&(a=t,u=g)}t=t.next}while(t!==o);return a}function Iv(i,e){return on(i.prev,i,e.prev)<0&&on(e.next,i,i.next)<0}function Fv(i,e,t,n){let s=i;do s.z===0&&(s.z=Ah(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dv(s)}function Dv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ah(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Nv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Gp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Xa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Gp(i,e,t,n,s,r,a,o)}function Uv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kv(i,e)&&(mo(i,e)&&mo(e,i)&&Ov(i,e)&&(on(i.prev,i,e.prev)||on(i,e.prev,e))||ha(i,e)&&on(i.prev,i,i.next)>0&&on(e.prev,e,e.next)>0)}function on(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ha(i,e){return i.x===e.x&&i.y===e.y}function Wp(i,e,t,n){let s=Al(on(i,e,t)),r=Al(on(i,e,n)),a=Al(on(t,n,i)),o=Al(on(t,n,e));return!!(s!==r&&a!==o||s===0&&Tl(i,t,e)||r===0&&Tl(i,n,e)||a===0&&Tl(t,i,n)||o===0&&Tl(t,e,n))}function Tl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Al(i){return i>0?1:i<0?-1:0}function kv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mo(i,e){return on(i.prev,i,i.next)<0?on(i,e,i.next)>=0&&on(i,i.prev,e)>=0:on(i,e,i.prev)<0||on(i,i.next,e)<0}function Ov(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qp(i,e){let t=Rh(i.i,i.x,i.y),n=Rh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jd(i,e,t,n){let s=Rh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ch=class{static triangulate(e,t,n=2){return wv(e,t,n)}},vr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Qd(e),ep(n,e);let a=e.length;t.forEach(Qd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ep(n,t[l]);let o=Ch.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ep(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Gs=class i extends xt{constructor(e=new xs([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,h=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:zv,b,M=!1,E,T,v,_;if(m){b=m.getSpacedPoints(u),M=!0,f=!1;let V=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(u,V),T=new Z,v=new Z,_=new Z}f||(d=0,p=0,h=0,x=0);let R=o.extractPoints(c),w=R.shape,L=R.holes;!vr.isClockWise(w)&&(w=w.reverse());for(let V=0,H=L.length;V<H;V++){let Y=L[V];vr.isClockWise(Y)&&(L[V]=Y.reverse())}function S(V){let Y=10000000000000001e-36,j=V[0];for(let te=1;te<=V.length;te++){let fe=te%V.length,Me=V[fe],_e=Me.x-j.x,Se=Me.y-j.y,Be=_e*_e+Se*Se,q=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(j.x),Math.abs(j.y)),Xe=Y*q*q;if(Be<=Xe){V.splice(fe,1),te--;continue}j=Me}}S(w),L.forEach(S);let I=L.length,F=w;for(let V=0;V<I;V++){let H=L[V];w=w.concat(H)}function z(V,H,Y){return H||ut("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(H,Y)}let O=w.length;function B(V,H,Y){let j,te,fe,Me=V.x-H.x,_e=V.y-H.y,Se=Y.x-V.x,Be=Y.y-V.y,q=Me*Me+_e*_e,Xe=Me*Be-_e*Se;if(Math.abs(Xe)>Number.EPSILON){let Te=Math.sqrt(q),qe=Math.sqrt(Se*Se+Be*Be),Ae=H.x-_e/Te,at=H.y+Me/Te,Oe=Y.x-Be/qe,He=Y.y+Se/qe,k=((Oe-Ae)*Be-(He-at)*Se)/(Me*Be-_e*Se);j=Ae+Me*k-V.x,te=at+_e*k-V.y;let C=j*j+te*te;if(C<=2)return new Ce(j,te);fe=Math.sqrt(C/2)}else{let Te=!1;Me>Number.EPSILON?Se>Number.EPSILON&&(Te=!0):Me<-Number.EPSILON?Se<-Number.EPSILON&&(Te=!0):Math.sign(_e)===Math.sign(Be)&&(Te=!0),Te?(j=-_e,te=Me,fe=Math.sqrt(q)):(j=Me,te=_e,fe=Math.sqrt(q/2))}return new Ce(j/fe,te/fe)}let D=[];for(let V=0,H=F.length,Y=H-1,j=V+1;V<H;V++,Y++,j++)Y===H&&(Y=0),j===H&&(j=0),D[V]=B(F[V],F[Y],F[j]);let J=[],N,ne=D.concat();for(let V=0,H=I;V<H;V++){let Y=L[V];N=[];for(let j=0,te=Y.length,fe=te-1,Me=j+1;j<te;j++,fe++,Me++)fe===te&&(fe=0),Me===te&&(Me=0),N[j]=B(Y[j],Y[fe],Y[Me]);J.push(N),ne=ne.concat(N)}let $;if(d===0)$=vr.triangulateShape(F,L);else{let V=[],H=[];for(let Y=0;Y<d;Y++){let j=Y/d,te=p*Math.cos(j*Math.PI/2),fe=h*Math.sin(j*Math.PI/2)+x;for(let Me=0,_e=F.length;Me<_e;Me++){let Se=z(F[Me],D[Me],fe);le(Se.x,Se.y,-te),j===0&&V.push(Se)}for(let Me=0,_e=I;Me<_e;Me++){let Se=L[Me];N=J[Me];let Be=[];for(let q=0,Xe=Se.length;q<Xe;q++){let Te=z(Se[q],N[q],fe);le(Te.x,Te.y,-te),j===0&&Be.push(Te)}j===0&&H.push(Be)}}$=vr.triangulateShape(V,H)}let X=$.length,re=h+x;for(let V=0;V<O;V++){let H=f?z(w[V],ne[V],re):w[V];M?(v.copy(E.normals[0]).multiplyScalar(H.x),T.copy(E.binormals[0]).multiplyScalar(H.y),_.copy(b[0]).add(v).add(T),le(_.x,_.y,_.z)):le(H.x,H.y,0)}for(let V=1;V<=u;V++)for(let H=0;H<O;H++){let Y=f?z(w[H],ne[H],re):w[H];M?(v.copy(E.normals[V]).multiplyScalar(Y.x),T.copy(E.binormals[V]).multiplyScalar(Y.y),_.copy(b[V]).add(v).add(T),le(_.x,_.y,_.z)):le(Y.x,Y.y,g/u*V)}for(let V=d-1;V>=0;V--){let H=V/d,Y=p*Math.cos(H*Math.PI/2),j=h*Math.sin(H*Math.PI/2)+x;for(let te=0,fe=F.length;te<fe;te++){let Me=z(F[te],D[te],j);le(Me.x,Me.y,g+Y)}for(let te=0,fe=L.length;te<fe;te++){let Me=L[te];N=J[te];for(let _e=0,Se=Me.length;_e<Se;_e++){let Be=z(Me[_e],N[_e],j);M?le(Be.x,Be.y+b[u-1].y,b[u-1].x+Y):le(Be.x,Be.y,g+Y)}}}G(),ee();function G(){let V=s.length/3;if(f){let H=0,Y=O*H;for(let j=0;j<X;j++){let te=$[j];ye(te[2]+Y,te[1]+Y,te[0]+Y)}H=u+d*2,Y=O*H;for(let j=0;j<X;j++){let te=$[j];ye(te[0]+Y,te[1]+Y,te[2]+Y)}}else{for(let H=0;H<X;H++){let Y=$[H];ye(Y[2],Y[1],Y[0])}for(let H=0;H<X;H++){let Y=$[H];ye(Y[0]+O*u,Y[1]+O*u,Y[2]+O*u)}}n.addGroup(V,s.length/3-V,0)}function ee(){let V=s.length/3,H=0;se(F,H),H+=F.length;for(let Y=0,j=L.length;Y<j;Y++){let te=L[Y];se(te,H),H+=te.length}n.addGroup(V,s.length/3-V,1)}function se(V,H){let Y=V.length;for(;--Y>=0;){let j=Y,te=Y-1;te<0&&(te=V.length-1);for(let fe=0,Me=u+d*2;fe<Me;fe++){let _e=O*fe,Se=O*(fe+1),Be=H+j+_e,q=H+te+_e,Xe=H+te+Se,Te=H+j+Se;de(Be,q,Xe,Te)}}}function le(V,H,Y){l.push(V),l.push(H),l.push(Y)}function ye(V,H,Y){U(V),U(H),U(Y);let j=s.length/3,te=y.generateTopUV(n,s,j-3,j-2,j-1);K(te[0]),K(te[1]),K(te[2])}function de(V,H,Y,j){U(V),U(H),U(j),U(H),U(Y),U(j);let te=s.length/3,fe=y.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);K(fe[0]),K(fe[1]),K(fe[3]),K(fe[1]),K(fe[2]),K(fe[3])}function U(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function K(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Hv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Th[s.type]().fromJSON(s)),new i(n,e.options)}},zv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Ce(r,a),new Ce(o,l),new Ce(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],g=e[n*3+2],f=e[s*3],p=e[s*3+1],h=e[s*3+2],x=e[r*3],d=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Ce(a,1-l),new Ce(c,1-g),new Ce(f,1-h),new Ce(x,1-m)]:[new Ce(o,1-l),new Ce(u,1-g),new Ce(p,1-h),new Ce(d,1-m)]}};function Hv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vo=class i extends jl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ii=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,g=e/o,f=t/l,p=[],h=[],x=[],d=[];for(let m=0;m<u;m++){let y=m*f-a;for(let b=0;b<c;b++){let M=b*g-r;h.push(M,-y,0),x.push(0,0,1),d.push(b/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let b=y+c*m,M=y+c*(m+1),E=y+1+c*(m+1),T=y+1+c*m;p.push(b,M,T),p.push(M,E,T)}this.setIndex(p),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(tp(s))s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(tp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=Ar(i[t]);for(let s in n)e[s]=n[s]}return e}function tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var Xp={clone:Ar,merge:Vn},Gv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ot=class extends Hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gv,this.fragmentShader=Wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Vv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rc=class extends ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ac=class extends Hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends Hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ta(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lc=class extends Ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sh:r=e,o=2*t-n;break;case Eh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:a=e,l=2*n-t;break;case Eh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,p=this._weightNext,h=(n-t)/(s-t),x=h*h,d=x*h,m=-f*d+2*f*x-f*h,y=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*h+1,b=(-1-p)*d+(1.5+p)*x+.5*h,M=p*d-p*x;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+y*a[c+E]+b*a[l+E]+M*a[g+E];return r}},cc=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),g=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*g+a[l+f]*u;return r}},uc=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hc=class extends Ws{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,g=this.outTangents;if(!u||!g){let h=(n-t)/(s-t),x=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*x+a[l+d]*h;return r}let f=o*2,p=e-1;for(let h=0;h!==o;++h){let x=a[c+h],d=a[l+h],m=p*f+h*2,y=g[m],b=g[m+1],M=e*f+h*2,E=u[M],T=u[M+1],v=Xv(n,t,y,E,s);r[h]=Yp(v,x,b,T,d)}return r}};function Yp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function qv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Yp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=qv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var li=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Rl(e.settings)&&(n.settings={inTangents:ta(e.settings.inTangents,Array),outTangents:ta(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ka:t=this.InterpolantFactoryMethodDiscrete;break;case Hl:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break;case bh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return bh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Rl(this.settings)&&(np(this.settings.inTangents,e),np(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Rl(this.settings)&&(ip(this.settings.inTangents,e),ip(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ut("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Xg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*n,f=g-n,p=g+n;for(let h=0;h!==n;++h){let x=t[g+h];if(x!==t[f+h]||x!==t[p+h]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[g+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function np(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ip(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Hl;var qs=class extends li{constructor(e,t,n){super(e,t,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Ka;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};fc.prototype.ValueTypeName="color";var dc=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};dc.prototype.ValueTypeName="number";var pc=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)vt.slerpFlat(r,0,a,c-o,a,c,l);return r}},xo=class extends li{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends li{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=Ka;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};mc.prototype.ValueTypeName="vector";var gc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,g){return c.push(u,g),this},this.removeHandler=function(u){let g=c.indexOf(u);return g!==-1&&c.splice(g,2),this},this.getHandler=function(u){for(let g=0,f=c.length;g<f;g+=2){let p=c[g],h=c[g+1];if(p.global&&(p.lastIndex=0),p.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zp=new gc,vc=class{constructor(e){this.manager=e!==void 0?e:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cl=new Z,Ll=new vt,Vi=new Z,Fi=class extends Pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cl,Ll,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Ll,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cl,Ll,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Ll,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bs=new Z,sp=new Ce,rp=new Ce,Xn=class extends Fi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ku*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vl*2*Math.atan(Math.tan(Ku*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,sp,rp),t.subVectors(rp,sp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ku*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fa=class extends Fi{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var br=class extends xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var na=-90,ia=1,da=class extends Pi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(na,ia,e,t);s.layers=this.layers,this.add(s);let r=new Xn(na,ia,e,t);r.layers=this.layers,this.add(r);let a=new Xn(na,ia,e,t);a.layers=this.layers,this.add(a);let o=new Xn(na,ia,e,t);o.layers=this.layers,this.add(o);let l=new Xn(na,ia,e,t);l.layers=this.layers,this.add(l);let c=new Xn(na,ia,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,g=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(g,f,p),e.xr.enabled=h,n.texture.needsPMREMUpdate=!0}},xc=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var rf="\\[\\]\\.:\\/",Yv=new RegExp("["+rf+"]","g"),af="[^"+rf+"]",Zv="[^"+rf.replace("\\.","")+"]",Kv=/((?:WC+[\/:])*)/.source.replace("WC",af),Jv=/(WCOD+)?/.source.replace("WCOD",Zv),$v=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),Qv=new RegExp("^"+Kv+Jv+$v+jv+"$"),ex=["material","materials","bones","map"],Pl=["__proto__","constructor","prototype"],Lh=class{constructor(e,t,n){let s=n||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yv,"")}static parseTrackName(e){let t=Qv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pl.includes(n)||Pl.includes(t.objectIndex)||Pl.includes(s)||Pl.includes(r)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Lh;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _S=new Float32Array(1);var Ph=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ps=tx();function tx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function nx(i){Math.abs(i)>65504&&lt("DataUtils.toHalfFloat(): Value out of range."),i=wt(i,-65504,65504),ps.floatView[0]=i;let e=ps.uint32View[0],t=e>>23&511;return ps.baseTable[t]+((e&8388607)>>ps.shiftTable[t])}function ix(i){let e=i>>10;return ps.uint32View[0]=ps.mantissaTable[ps.offsetTable[e]+(i&1023)]+ps.exponentTable[e],ps.floatView[0]}var Ys=class{static toHalfFloat(e){return nx(e)}static fromHalfFloat(e){return ix(e)}};function of(i,e,t,n){let s=sx(n);switch(t){case Zh:return i*e;case $n:return i*e/s.components*s.byteLength;case wc:return i*e/s.components*s.byteLength;case Hn:return i*e*2/s.components*s.byteLength;case Sc:return i*e*2/s.components*s.byteLength;case Kh:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case Tr:return i*e*4/s.components*s.byteLength;case So:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(e,8)/4;case Ec:case Ac:return Math.max(i,8)*Math.max(e,8)/2;case Cc:case Lc:case Ic:case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pc:case Ro:case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kc:case Jc:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Co:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sx(i){switch(i){case xn:case bo:return{byteLength:1,components:1};case xa:case wo:case sn:return{byteLength:2,components:1};case Mc:case bc:return{byteLength:2,components:4};case Di:case _c:case nn:return{byteLength:4,components:1};case Xh:case Yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ax(i){let e=new WeakMap;function t(l,c){let u=l.array,g=l.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,g),l.onUploadCallback();let h;if(u instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=i.HALF_FLOAT;else if(u instanceof Uint16Array)h=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=i.SHORT;else if(u instanceof Uint32Array)h=i.UNSIGNED_INT;else if(u instanceof Int32Array)h=i.INT;else if(u instanceof Int8Array)h=i.BYTE;else if(u instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let g=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,g);else{f.sort(s);let p=0;for(let h=1;h<f.length;h++){let x=f[p],d=f[h];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++p,f[p]=d)}f.length=p+1;for(let h=0,x=f.length;h<x;h++){let d=f[h];i.bufferSubData(u,d.start*g.BYTES_PER_ELEMENT,g,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var ox=`#ifdef USE_ALPHAHASH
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
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
}`,Zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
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
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D1=`#ifdef OPAQUE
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
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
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
#endif`,Z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K1=`#ifdef USE_SKINNING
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
}`,Fy=`#define TOON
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
}`,Dy=`uniform float size;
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
}`,By=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:ox,alphahash_pars_fragment:lx,alphamap_fragment:cx,alphamap_pars_fragment:ux,alphatest_fragment:hx,alphatest_pars_fragment:fx,aomap_fragment:dx,aomap_pars_fragment:px,batching_pars_vertex:mx,batching_vertex:gx,begin_vertex:vx,beginnormal_vertex:xx,bsdfs:yx,iridescence_fragment:_x,bumpmap_pars_fragment:Mx,clipping_planes_fragment:bx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:Ex,color_fragment:Tx,color_pars_fragment:Ax,color_pars_vertex:Rx,color_vertex:Cx,common:Lx,defaultnormal_vertex:Px,displacementmap_pars_vertex:Ix,displacementmap_vertex:Fx,emissivemap_fragment:Dx,emissivemap_pars_fragment:Nx,colorspace_fragment:Ux,colorspace_pars_fragment:kx,envmap_fragment:Ox,envmap_common_pars_fragment:Bx,envmap_pars_fragment:zx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:jx,envmap_vertex:Vx,fog_vertex:Gx,fog_pars_vertex:Wx,fog_fragment:qx,fog_pars_fragment:Xx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:Zx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:Jx,lights_pars_begin:$x,lights_toon_fragment:Qx,lights_toon_pars_fragment:e1,lights_phong_fragment:t1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:s1,lights_fragment_begin:r1,lights_fragment_maps:a1,lights_fragment_end:o1,lightprobes_pars_fragment:l1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:f1,map_fragment:d1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:x1,morphinstance_vertex:y1,morphcolor_vertex:_1,morphnormal_vertex:M1,morphtarget_pars_vertex:b1,morphtarget_vertex:w1,normal_fragment_begin:S1,normal_fragment_maps:E1,normal_pars_fragment:T1,normal_pars_vertex:A1,normal_vertex:R1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:F1,opaque_fragment:D1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:k1,dithering_fragment:O1,dithering_pars_fragment:B1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:G1,shadowmap_vertex:W1,shadowmask_pars_fragment:q1,skinbase_vertex:X1,skinning_pars_vertex:Y1,skinning_vertex:Z1,skinnormal_vertex:K1,specularmap_fragment:J1,specularmap_pars_fragment:$1,tonemapping_fragment:j1,tonemapping_pars_fragment:Q1,transmission_fragment:ey,transmission_pars_fragment:ty,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:ay,background_frag:oy,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:uy,cube_frag:hy,depth_vert:fy,depth_frag:dy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:vy,linedashed_vert:xy,linedashed_frag:yy,meshbasic_vert:_y,meshbasic_frag:My,meshlambert_vert:by,meshlambert_frag:wy,meshmatcap_vert:Sy,meshmatcap_frag:Ey,meshnormal_vert:Ty,meshnormal_frag:Ay,meshphong_vert:Ry,meshphong_frag:Cy,meshphysical_vert:Ly,meshphysical_frag:Py,meshtoon_vert:Iy,meshtoon_frag:Fy,points_vert:Dy,points_frag:Ny,shadow_vert:Uy,shadow_frag:ky,sprite_vert:Oy,sprite_frag:By},Fo=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vs(5,5,5),r=new ot({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:wr});r.uniforms.tEquirect.value=t;let a=new pt(s,r),o=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Ct),new da(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},su=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new da(1,10,null),this._boxMesh=new pt(new vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_s||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ru(i,e,t){return new Fo(i,{minFilter:Rn,generateMipmaps:e,type:sn,colorSpace:xr,depthBuffer:t})}function Ma(i,e,t){return new ot({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:Zn,blending:wr,depthTest:!1,depthWrite:!1})}function Kp(i){return Ma(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jp(i){return Ma(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zy=256,$p=256,Hy=512,uf=class{constructor(e){this._cubeMapGenerator=new su(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tu(6/r),16),zy),o=Math.min(2*a,$p),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ru(a,!1,!1),n.texture.minFilter=Ct);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vy());let f=this._blurMaterial.uniforms;return f.envMap.value=g.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(g.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===_s||e.mapping===Zs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tu(s),$p),Hy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ru(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Vy(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ye={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},es={basic:{uniforms:Vn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Vn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Vn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Vn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Vn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Vn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Vn([Ye.points,Ye.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Vn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Vn([Ye.common,Ye.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Vn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Vn([Ye.sprite,Ye.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Vn([Ye.common,Ye.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Vn([Ye.lights,Ye.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};es.physical={uniforms:Vn([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var nu={r:0,b:0,g:0},Gy=new $e,vm=new mt;vm.set(-1,0,0,0,1,0,0,0,1);function Wy(i,e,t,n,s,r){let a=new Pt(0),o=s===!0?0:1,l,c,u=null,g=0,f=null,p=new WeakMap,h=null;function x(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let v=T.mapping;(v===_s||v===Zs||v===_o||v===Mo)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=d(E):T=e.get(T)}return T}function d(E){let T=E.background,v=p.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(E,v));let _=E.backgroundBlurriness;if(v.texture!==T||v.version!==T.pmremVersion||v.blurriness!==_){let R=T.image;if(!(R&&(T.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;h===null&&(h=new uf(i)),v.renderTarget=h.fromTexture(T,_,v.renderTarget),v.texture!==T&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),T.addEventListener("dispose",v.onTextureDispose),v.texture=T),v.version=T.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function m(E){let T=!1,v=x(E);v===null?b(a,o):v&&v.isColor&&(b(v,1),T=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,T){let v=x(T);v&&v.isCubeTexture?(c===void 0&&(c=new pt(new vs(1,1,1),new ot({name:"BackgroundCubeMaterial",uniforms:Ar(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vm),c.material.toneMapped=Tt.getTransfer(v.colorSpace)!==zt,(u!==v||g!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,g=v.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new pt(new Ii(2,2),new ot({name:"BackgroundMaterial",uniforms:Ar(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(v.colorSpace)!==zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||g!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,g=v.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,T){E.getRGB(nu,sf(i)),t.buffers.color.setClear(nu.r,nu.g,nu.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:m,addToRenderList:y,dispose:M}}function qy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,A,S,I,F){let z=!1,O=g(L,I,S,A);r!==O&&(r=O,c(r.object)),z=p(L,I,S,F),z&&h(L,I,S,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(L,A,S,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function g(L,A,S,I){let F=I.wireframe===!0,z=n[A.id];z===void 0&&(z={},n[A.id]=z);let O=L.isInstancedMesh===!0?L.id:0,B=z[O];B===void 0&&(B={},z[O]=B);let D=B[S.id];D===void 0&&(D={},B[S.id]=D);let J=D[F];return J===void 0&&(J=f(l()),D[F]=J),J}function f(L){let A=[],S=[],I=[];for(let F=0;F<t;F++)A[F]=0,S[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:S,attributeDivisors:I,object:L,attributes:{},index:null}}function p(L,A,S,I){let F=r.attributes,z=A.attributes,O=0,B=S.getAttributes();for(let D in B)if(B[D].location>=0){let N=F[D],ne=z[D];if(ne===void 0&&(D==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),D==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),N===void 0||N.attribute!==ne||ne&&N.data!==ne.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function h(L,A,S,I){let F={},z=A.attributes,O=0,B=S.getAttributes();for(let D in B)if(B[D].location>=0){let N=z[D];N===void 0&&(D==="instanceMatrix"&&L.instanceMatrix&&(N=L.instanceMatrix),D==="instanceColor"&&L.instanceColor&&(N=L.instanceColor));let ne={};ne.attribute=N,N&&N.data&&(ne.data=N.data),F[D]=ne,O++}r.attributes=F,r.attributesNum=O,r.index=I}function x(){let L=r.newAttributes;for(let A=0,S=L.length;A<S;A++)L[A]=0}function d(L){m(L,0)}function m(L,A){let S=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;S[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),F[L]!==A&&(i.vertexAttribDivisor(L,A),F[L]=A)}function y(){let L=r.newAttributes,A=r.enabledAttributes;for(let S=0,I=A.length;S<I;S++)A[S]!==L[S]&&(i.disableVertexAttribArray(S),A[S]=0)}function b(L,A,S,I,F,z,O){O===!0?i.vertexAttribIPointer(L,A,S,F,z):i.vertexAttribPointer(L,A,S,I,F,z)}function M(L,A,S,I){x();let F=I.attributes,z=S.getAttributes(),O=A.defaultAttributeValues;for(let B in z){let D=z[B];if(D.location>=0){let J=F[B];if(J===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let N=J.normalized,ne=J.itemSize,$=e.get(J);if($===void 0)continue;let X=$.buffer,re=$.type,G=$.bytesPerElement,ee=re===i.INT||re===i.UNSIGNED_INT||J.gpuType===_c;if(J.isInterleavedBufferAttribute){let se=J.data,le=se.isInterleavedBuffer===!0?se.stride:se.itemSize,ye=J.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let de=0;de<D.locationSize;de++)m(D.location+de,se.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let de=0;de<D.locationSize;de++)d(D.location+de);i.bindBuffer(i.ARRAY_BUFFER,X);for(let de=0;de<D.locationSize;de++)b(D.location+de,ne/D.locationSize,re,N,le*G,(ye+ne/D.locationSize*de)*G,ee)}else{if(J.isInstancedBufferAttribute){for(let se=0;se<D.locationSize;se++)m(D.location+se,J.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let se=0;se<D.locationSize;se++)d(D.location+se);i.bindBuffer(i.ARRAY_BUFFER,X);for(let se=0;se<D.locationSize;se++)b(D.location+se,ne/D.locationSize,re,N,ne*G,ne/D.locationSize*se*G,ee)}}else if(O!==void 0){let N=O[B];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(D.location,N);break;case 3:i.vertexAttrib3fv(D.location,N);break;case 4:i.vertexAttrib4fv(D.location,N);break;default:i.vertexAttrib1fv(D.location,N)}}}}y()}function E(){R();for(let L in n){let A=n[L];for(let S in A){let I=A[S];for(let F in I){let z=I[F];for(let O in z)u(z[O].object),delete z[O];delete I[F]}}delete n[L]}}function T(L){if(n[L.id]===void 0)return;let A=n[L.id];for(let S in A){let I=A[S];for(let F in I){let z=I[F];for(let O in z)u(z[O].object),delete z[O];delete I[F]}}delete n[L.id]}function v(L){for(let A in n){let S=n[A];for(let I in S){let F=S[I];if(F[L.id]===void 0)continue;let z=F[L.id];for(let O in z)u(z[O].object),delete z[O];delete F[L.id]}}}function _(L){for(let A in n){let S=n[A],I=L.isInstancedMesh===!0?L.id:0,F=S[I];if(F!==void 0){for(let z in F){let O=F[z];for(let B in O)u(O[B].object),delete O[B];delete F[z]}delete S[I],Object.keys(S).length===0&&delete n[A]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:d,disableUnusedAttributes:y}}function Xy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==In&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==xn&&v!==nn&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(lt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:p,maxVertexTextures:h,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:T}}function Zy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Li,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let p=g.length!==0||f||n!==0||s;return s=f,n=g.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,f){t=u(g,f,0)},this.setState=function(g,f,p){let h=g.clippingPlanes,x=g.clipIntersection,d=g.clipShadows,m=i.get(g);if(!s||h===null||h.length===0||r&&!d)r?u(null):c();else{let y=r?0:n,b=y*4,M=m.clippingState||null;l.value=M,M=u(h,f,b,p);for(let E=0;E!==b;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(g,f,p,h){let x=g!==null?g.length:0,d=null;if(x!==0){if(d=l.value,h!==!0||d===null){let m=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<m)&&(d=new Float32Array(m));for(let b=0,M=p;b!==x;++b,M+=4)a.copy(g[b]).applyMatrix4(y,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}var jp=256,Ky=3,Jy=20,xm=256,ym=16,$y=3,jy=new Z,Qy=new Pt,au=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new su(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=jy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,h=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Qy));let d=new da(n,s,u);return d.position.copy(o),d.update(l,e),l.autoClear=g,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=h,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jp,tu(e))}_fromTexture(e,t){e.mapping===_s||e.mapping===Zs?this._setSize(e.image.length===0?jp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ru(e,!1,!1),n=Math.log2(e)-Ky;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ru(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e_(),this._integrationMaterial=t_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ym);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$y)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(xm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function e_(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xm}u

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
	`)}function t_(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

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
	`)}function i_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===_o||p===Mo)if(e.has(f)){let h=e.get(f).texture;return o(h,f.mapping)}else{let h=f.image;if(h&&h.height>0){let x=new Fo(h.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,h=p===_o||p===Mo,x=p===_s||p===Zs;if(h||x){let d=t.get(f),m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new au(i)),d=h?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{let y=f.image;return h&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new au(i)),d=h?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function o(f,p){return p===_o?f.mapping=_s:p===Mo&&(f.mapping=Zs),f}function l(f){let p=0,h=6;for(let x=0;x<h;x++)f[x]!==void 0&&p++;return p===h}function c(f){let p=f.target;p.removeEventListener("dispose",c);let h=e.get(p);h!==void 0&&(e.delete(p),h.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let h=t.get(p);h!==void 0&&(t.delete(p),h.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function s_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wi("WebGLRenderer: "+n+" extension not supported."),s}}}function r_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(h=>delete s[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let d in h.attributes)e.remove(h.attributes[d]);h.removeEventListener("dispose",o),delete s[h.id],a.unregister(h);let x=r.get(h);x&&(e.remove(x),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(h){let x=h.attributes;for(let d in x)e.update(x[d],i.ARRAY_BUFFER)}function g(h){let x=h.index,d=h.attributes.position,m=0;if(d===void 0)return;let y=x!==null?x.count:d.count-1,b=d.count>=65535?no:to,M=new b(Math.ceil(y/3)*6,1),E=M.array;if(x!==null){let v=x.array;m=x.version;for(let _=0,R=0;_<y;_+=3){let w=v[_+0],L=v[_+1],A=v[_+2];E[R++]=w,E[R++]=L,E[R++]=L,E[R++]=A,E[R++]=A,E[R++]=w}}else{m=d.version;for(let v=0,_=0;v<y;v+=3){let R=v+0,w=v+1,L=v+2;E[_++]=R,E[_++]=w,E[_++]=w,E[_++]=L,E[_++]=L,E[_++]=R}}M.version=m;let T=r.get(h);T&&e.remove(T),r.set(h,M)}function f(h){let x=r.get(h);if(x){let d=h.index;d!==null&&x.version<d.version&&g(h)}else g(h);return r.get(h)}function p(){for(let h in s){let x=s[h].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function a_(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,f){i.drawElements(n,f,r,g*a),t.update(f,n,1)}function c(g,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,g*a,p),t.update(f,n,p))}function u(g,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,g,0,p);let x=0;for(let d=0;d<p;d++)x+=f[d];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function o_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function l_(i,e,t){let n=new WeakMap,s=new je;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==g){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;p===!0&&(b=1),h===!0&&(b=2),x===!0&&(b=3);let M=o.attributes.position.count*b,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*E*4*g),v=new yr(T,M,E,g);v.type=nn,v.needsUpdate=!0;let _=b*4;for(let w=0;w<g;w++){let L=d[w],A=m[w],S=y[w],I=M*E*4*w;for(let F=0;F<L.count;F++){let z=F*_;p===!0&&(s.fromBufferAttribute(L,F),T[I+z+0]=s.x,T[I+z+1]=s.y,T[I+z+2]=s.z,T[I+z+3]=0),h===!0&&(s.fromBufferAttribute(A,F),T[I+z+4]=s.x,T[I+z+5]=s.y,T[I+z+6]=s.z,T[I+z+7]=0),x===!0&&(s.fromBufferAttribute(S,F),T[I+z+8]=s.x,T[I+z+9]=s.y,T[I+z+10]=s.z,T[I+z+11]=S.itemSize===4?s.w:1)}}f={count:g,texture:v,size:new Ce(M,E)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let h=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",h),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function c_(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,g=c.geometry,f=e.get(c,g);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var u_={[kh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};function h_(i,e,t,n,s,r){let a=new Ht(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new xt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let g=new rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pt(u,g),p=new fa(-1,1,1,-1,0,1),h=null,x=null,d=!1,m,y=null,b=[],M=!1,E=performance.now();this.setSize=function(T,v){a.setSize(T,v),o!==null&&o.setSize(T,v),l!==null&&l.setSize(T,v);for(let _=0;_<b.length;_++){let R=b[_];R.setSize&&R.setSize(T,v)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let v=a.width,_=a.height;b.length>0&&o===null&&(o=new Ht(v,_,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new Ht(v,_,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new ai(v,_),r===!0&&(c.format=ji,c.type=Er)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<b.length;w++){let L=b[w];L.setSize&&L.setSize(v,_),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,v){if(d||T.toneMapping===gi&&b.length===0)return!1;if(y=v,v!==null){let _=v.width,R=v.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=gi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,d=!0;let v=performance.now(),_=(v-E)/1e3;E=v;let R=a,w=o;for(let L=0;L<b.length;L++){let A=b[L];A.enabled!==!1&&(A.render(T,w,R,_),A.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(h!==T.outputColorSpace||x!==T.toneMapping){h=T.outputColorSpace,x=T.toneMapping,g.defines={},Tt.getTransfer(h)===zt&&(g.defines.SRGB_TRANSFER="");let L=u_[x];L&&(g.defines[L]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=R.texture,T.setRenderTarget(y),T.render(f,p),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),g.dispose()}}var _m=new bn,Mm=new ai(1,1),bm=new oo(1),wm=new yr,Sm=new ql,Em=new ro,Qp=[],em=[],tm=new Float32Array(16),nm=new Float32Array(9),im=new Float32Array(4);function ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qp[s];if(r===void 0&&(r=new Float32Array(s),Qp[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lu(i,e){let t=em[e];t===void 0&&(t=new Int32Array(e),em[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function f_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wn(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function g_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(wn(t,n))return;im.set(n),i.uniformMatrix2fv(this.addr,!1,im),Sn(t,n)}}function v_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(wn(t,n))return;nm.set(n),i.uniformMatrix3fv(this.addr,!1,nm),Sn(t,n)}}function x_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(wn(t,n))return;tm.set(n),i.uniformMatrix4fv(this.addr,!1,tm),Sn(t,n)}}function y_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function w_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wn(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wn(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wn(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function cu(i){return i.version===0&&(i.compareFunction=Qh,i.needsUpdate=!0),i}function A_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cu(Mm):r=_m,t.setTexture2D(e||r,s)}function R_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sm,s)}function C_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cu(bm):r=Em,t.setTextureCube(e||r,s)}function L_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wm,s)}function P_(i){switch(i){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return v_;case 35676:return x_;case 5124:case 35670:return y_;case 35667:case 35671:return __;case 35668:case 35672:return M_;case 35669:case 35673:return b_;case 5125:return w_;case 36294:return S_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return L_}}function I_(i,e){i.uniform1fv(this.addr,e)}function F_(i,e){let t=ba(e,this.size,2);i.uniform2fv(this.addr,t)}function D_(i,e){let t=ba(e,this.size,3);i.uniform3fv(this.addr,t)}function N_(i,e){let t=ba(e,this.size,4);i.uniform4fv(this.addr,t)}function U_(i,e){let t=ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k_(i,e){let t=ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function O_(i,e){let t=ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function B_(i,e){i.uniform1iv(this.addr,e)}function z_(i,e){i.uniform2iv(this.addr,e)}function H_(i,e){i.uniform3iv(this.addr,e)}function V_(i,e){i.uniform4iv(this.addr,e)}function G_(i,e){i.uniform1uiv(this.addr,e)}function W_(i,e){i.uniform2uiv(this.addr,e)}function q_(i,e){i.uniform3uiv(this.addr,e)}function X_(i,e){i.uniform4uiv(this.addr,e)}function Y_(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cu(Mm):a=_m;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Z_(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sm,r[a])}function K_(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cu(bm):a=Em;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function J_(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);wn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wm,r[a])}function $_(i){switch(i){case 5126:return I_;case 35664:return F_;case 35665:return D_;case 35666:return N_;case 35674:return U_;case 35675:return k_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return H_;case 35669:case 35673:return V_;case 5125:return G_;case 36294:return W_;case 36295:return q_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return J_}}var hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=P_(t.type)}},ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$_(t.type)}},df=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lf=/(\w+)(\])?(\[|\.)?/g;function sm(i,e){i.seq.push(e),i.map[e.id]=e}function j_(i,e,t){let n=i.name,s=n.length;for(lf.lastIndex=0;;){let r=lf.exec(n),a=lf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sm(t,c===void 0?new hf(o,i,e):new ff(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new df(o),sm(t,g)),t=g}}}var _a=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);j_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function rm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q_=37297,eM=0;function tM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var am=new mt;function nM(i){Tt._getMatrix(am,Tt.workingColorSpace,i);let e=`mat3( ${am.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(i)){case Ja:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function om(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tM(i.getShaderSource(e),o)}else return r}function iM(i,e){let t=nM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sM={[kh]:"Linear",[Oh]:"Reinhard",[Bh]:"Cineon",[zh]:"ACESFilmic",[Vh]:"AgX",[Gh]:"Neutral",[Hh]:"Custom"};function rM(i,e){let t=sM[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var iu=new Z;function aM(){Tt.getLuminanceCoefficients(iu);let i=iu.x.toFixed(4),e=iu.y.toFixed(4),t=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function lM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Io(i){return i!==""}function lm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uM=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(i){return i.replace(uM,hM)}function hM(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pf(t)}var fM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(i){return i.replace(fM,dM)}function dM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var pM={[yo]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function mM(i){return pM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gM={[Zs]:"ENVMAP_MODE_REFRACTION"};function vM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xM={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Tp]:"ENVMAP_BLENDING_ADD"};function yM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xM[i.combine]||"ENVMAP_BLENDING_NONE"}function _M(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vM(t),g=yM(t),f=oM(t),p=lM(r),h=s.createProgram(),x,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Io).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Io).join(`
`),d.length>0&&(d+=`
`)):(x=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),d=[hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==gi?rM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,iM("linearToOutputTexel",t.outputColorSpace),aM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),a=pf(a),a=lm(a,t),a=cm(a,t),o=pf(o),o=lm(o,t),o=cm(o,t),a=um(a),o=um(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",t.glslVersion===vi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=m+x+a,b=m+d+o,M=rm(s,s.VERTEX_SHADER,y),E=rm(s,s.FRAGMENT_SHADER,b);s.attachShader(h,M),s.attachShader(h,E),t.index0AttributeName!==void 0?s.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function T(w){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(h)||"",A=s.getShaderInfoLog(M)||"",S=s.getShaderInfoLog(E)||"",I=L.trim(),F=A.trim(),z=S.trim(),O=!0,B=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,h,M,E);else{let D=om(s,M,"vertex"),J=om(s,E,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+D+`
`+J)}else I!==""?lt("WebGLProgram: Program Info Log:",I):(F===""||z==="")&&(B=!1);B&&(w.diagnostics={runnable:O,programLog:I,vertexShader:{log:F,prefix:x},fragmentShader:{log:z,prefix:d}})}s.deleteShader(M),s.deleteShader(E),v=new _a(s,h),_=cM(s,h)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(h,Q_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eM++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=M,this.fragmentShader=E,this}var MM=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gf(e),t.set(e,n)),n}},gf=class{constructor(e){this.id=MM++,this.code=e,this.usedTimes=0}};function bM(i){return i===Hn||i===Ro||i===Co}function wM(i,e,t,n,s,r){let a=new Qa,o=new mf,l=new Set,c=[],u=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function h(v,_,R,w,L,A){let S=w.fog,I=L.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||F,z),B=f[v.type],D=n.precision;v.precision!==null&&(D=n.getMaxPrecision(v.precision),D!==v.precision&&lt("WebGLProgram.getParameters:",v.precision,"not supported, using",D,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,N=J!==void 0?J.length:0,ne=0;I.morphAttributes.position!==void 0&&(ne=1),I.morphAttributes.normal!==void 0&&(ne=2),I.morphAttributes.color!==void 0&&(ne=3);let $,X,re,G;if(B){let ze=es[B];$=ze.vertexShader,X=ze.fragmentShader}else{$=v.vertexShader,X=v.fragmentShader;let ze=o.getVertexShaderStage(v),Qe=o.getFragmentShaderStage(v);o.update(v,ze,Qe),re=ze.id,G=Qe.id}let ee=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),le=L.isInstancedMesh===!0,ye=L.isBatchedMesh===!0,de=!!v.map,U=!!v.matcap,K=!!O,V=K&&O.isPMREMTexture===!0,H=!!v.aoMap,Y=!!v.lightMap,j=!!v.bumpMap&&v.wireframe===!1,te=!!v.normalMap,fe=!!v.displacementMap,Me=!!v.emissiveMap,_e=!!v.metalnessMap,Se=!!v.roughnessMap,Be=v.anisotropy>0,q=v.clearcoat>0,Xe=v.diffuseRoughness>0,Te=v.dispersion>0,qe=v.retroreflectivity>0,Ae=v.iridescence>0,at=v.sheen>0,Oe=v.transmission>0,He=Be&&!!v.anisotropyMap,k=q&&!!v.clearcoatMap,C=q&&!!v.clearcoatNormalMap,ie=q&&!!v.clearcoatRoughnessMap,pe=Xe&&!!v.diffuseRoughnessMap,ge=Ae&&!!v.iridescenceMap,Le=Ae&&!!v.iridescenceThicknessMap,Pe=at&&!!v.sheenColorMap,ve=at&&!!v.sheenRoughnessMap,xe=!!v.specularMap,ke=!!v.specularColorMap,Ke=!!v.specularIntensityMap,W=Oe&&!!v.transmissionMap,ae=Oe&&!!v.thicknessMap,me=!!v.gradientMap,Re=!!v.alphaMap,Fe=v.alphaTest>0,Ee=!!v.alphaHash,Ne=!!v.extensions,be=gi;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(be=i.toneMapping);let it=V?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,De={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:$,fragmentShader:X,defines:v.defines,customVertexShaderID:re,customFragmentShaderID:G,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:D,batching:ye,batchingColor:ye&&L._colorsTexture!==null,instancing:le,instancingColor:le&&L.instanceColor!==null,instancingMorph:le&&L.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:de,matcap:U,envMap:K,envMapMode:K&&O.mapping,envMapPMREM:V,envMapMaxLod:V?it.length-1:null,envMapSize:V?it[0].width:null,aoMap:H,lightMap:Y,bumpMap:j,normalMap:te,displacementMap:fe,emissiveMap:Me,normalMapObjectSpace:te&&v.normalMapType===Cp,normalMapTangentSpace:te&&v.normalMapType===Jh,packedNormalMap:te&&v.normalMapType===Jh&&bM(v.normalMap.format),metalnessMap:_e,roughnessMap:Se,anisotropy:Be,anisotropyMap:He,clearcoat:q,clearcoatMap:k,clearcoatNormalMap:C,clearcoatRoughnessMap:ie,diffuseRoughness:Xe,diffuseRoughnessMap:pe,dispersion:Te,retroreflection:qe,iridescence:Ae,iridescenceMap:ge,iridescenceThicknessMap:Le,sheen:at,sheenColorMap:Pe,sheenRoughnessMap:ve,specularMap:xe,specularColorMap:ke,specularIntensityMap:Ke,transmission:Oe,transmissionMap:W,thicknessMap:ae,gradientMap:me,opaque:v.transparent===!1&&v.blending===ma&&v.alphaToCoverage===!1,alphaMap:Re,alphaTest:Fe,alphaHash:Ee,combine:v.combine,mapUv:de&&p(v.map.channel),aoMapUv:H&&p(v.aoMap.channel),lightMapUv:Y&&p(v.lightMap.channel),bumpMapUv:j&&p(v.bumpMap.channel),normalMapUv:te&&p(v.normalMap.channel),displacementMapUv:fe&&p(v.displacementMap.channel),emissiveMapUv:Me&&p(v.emissiveMap.channel),metalnessMapUv:_e&&p(v.metalnessMap.channel),roughnessMapUv:Se&&p(v.roughnessMap.channel),anisotropyMapUv:He&&p(v.anisotropyMap.channel),clearcoatMapUv:k&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ve&&p(v.sheenRoughnessMap.channel),specularMapUv:xe&&p(v.specularMap.channel),specularColorMapUv:ke&&p(v.specularColorMap.channel),specularIntensityMapUv:Ke&&p(v.specularIntensityMap.channel),transmissionMapUv:W&&p(v.transmissionMap.channel),thicknessMapUv:ae&&p(v.thicknessMap.channel),alphaMapUv:Re&&p(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(te||Be),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(de||Re),fog:!!S,useFog:v.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:ne,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:A.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:de&&v.map.isVideoTexture===!0&&Tt.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:Me&&v.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Vt,flipSided:v.side===Zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ne&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&v.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function x(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)_.push(R),_.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(d(_,v),m(_,v)),_.push(v.customProgramCacheKey),_.join()}function d(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function m(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let _=f[v.type],R;if(_){let w=es[_];R=Xp.clone(w.uniforms)}else R=v.uniforms;return R}function b(v,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new _M(i,_,v,s),c.push(R),u.set(_,R)),R}function M(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function T(){o.dispose()}return{getParameters:h,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:T}}function SM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function EM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,h,x,d,m){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:p,material:h,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:m},i[e]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=h,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=d,y.group=m),e++,y}function l(f,p,h,x,d,m,y){y.reversedDepth===!0&&(d=-d);let b=o(f,p,h,x,d,m);h.transmission>0?n.push(b):h.transparent===!0?s.push(b):t.push(b)}function c(f,p,h,x,d,m){let y=o(f,p,h,x,d,m);h.transmission>0?n.unshift(y):h.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,p){t.length>1&&t.sort(f||EM),n.length>1&&n.sort(p||fm),s.length>1&&s.sort(p||fm)}function g(){for(let f=e,p=i.length;f<p;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:u}}function TM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new dm,i.set(n,[a])):s>=r.length?(a=new dm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function AM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new Pt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":t={color:new Pt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function RM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var CM=0;function LM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function PM(i){let e=new AM,t=RM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new $e,a=new $e;function o(c){let u=0,g=0,f=0,p=0,h=0,x=0,d=0,m=0,y=0,b=0,M=0,E=0,T=0,v=0,_=0,R=0;c.sort(LM);for(let L=0,A=c.length;L<A;L++){let S=c[L],I=S.color,F=S.intensity,z=S.distance,O=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===Hn?O=S.shadow.map.texture:O=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)u+=I.r*F,g+=I.g*F,f+=I.b*F;else if(S.isSunLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let D=S.shadow,J=t.get(S);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[h]=J,n.sunShadowMap[h]=O;let N=D.getViewportCount();for(let ne=0;ne<N;ne++)n.sunShadowMatrix[x+ne]=D.getMatrix(ne),n.sunShadowCascade[x+ne]=D._cascadeData[ne];x+=N,h++}n.sun[p]=B,p++}else if(S.isDirectionalLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let D=S.shadow,J=t.get(S);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=S.shadow.matrix,E++}n.directional[d]=B,d++}else if(S.isSpotLight){let B=e.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(I).multiplyScalar(F),B.distance=z,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,n.spot[y]=B;let D=S.shadow;if(S.map&&(n.spotLightMap[_]=S.map,_++,D.updateMatrices(S),S.castShadow&&R++),n.spotLightMatrix[y]=D.matrix,S.castShadow){let J=t.get(S);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=O,v++}y++}else if(S.isRectAreaLight){let B=e.get(S);B.color.copy(I).multiplyScalar(F),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),n.rectArea[b]=B,b++}else if(S.isPointLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){let D=S.shadow,J=t.get(S);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,J.shadowCameraNear=D.camera.near,J.shadowCameraFar=D.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=S.shadow.matrix,T++}n.point[m]=B,m++}else if(S.isHemisphereLight){let B=e.get(S);B.skyColor.copy(S.color).multiplyScalar(F),B.groundColor.copy(S.groundColor).multiplyScalar(F),n.hemi[M]=B,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=f;let w=n.hash;(w.sunLength!==p||w.directionalLength!==d||w.pointLength!==m||w.spotLength!==y||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==h||w.numDirectionalShadows!==E||w.numPointShadows!==T||w.numSpotShadows!==v||w.numSpotMaps!==_)&&(n.sun.length=p,n.directional.length=d,n.spot.length=y,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=h,n.sunShadowMap.length=h,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,w.sunLength=p,w.directionalLength=d,w.pointLength=m,w.spotLength=y,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=h,w.numDirectionalShadows=E,w.numPointShadows=T,w.numSpotShadows=v,w.numSpotMaps=_,n.version=CM++)}function l(c,u){let g=0,f=0,p=0,h=0,x=0,d=0,m=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let M=c[y];if(M.isSunLight){let E=n.sun[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}else if(M.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(M.isSpotLight){let E=n.spot[h];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),h++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:n}}function pm(i){let e=new PM(i),t=[],n=[],s=[];function r(g){u.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function l(){e.setup(t),s.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function c(g){e.setupView(t,g)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function IM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pm(i),e.set(s,[o])):r>=a.length?(o=new pm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var FM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DM=`uniform sampler2D shadow_pass;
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
}`,NM=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],UM=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],mm=new $e,Po=new Z,cf=new Z;function kM(i,e,t){let n=new _r,s=new Ce,r=new Ce,a=new je,o=new ac,l=new oc,c={},u=t.maxTextureSize,g={[Ji]:Zn,[Zn]:Ji,[Vt]:Vt},f=new ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:FM,fragmentShader:DM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new xt;h.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(h,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let m=this.type;this.render=function(T,v,_){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===lp&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yo);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),A=i.state;A.setBlending(wr),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let S=m!==this.type;S&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=T.length;I<F;I++){let z=T[I],O=z.shadow;if(O===void 0){lt("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let B=O.getFrameExtents();s.multiply(B),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,O.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=D,O.map===null||S===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===pa){if(z.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ht(s.x,s.y,{format:Hn,type:sn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new ai(s.x,s.y,nn),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=qi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=At,O.map.depthTexture.magFilter=At}else z.isPointLight?(O.map=new Fo(s.x),O.map.depthTexture=new oo(s.x,Di)):(O.map=new Ht(s.x,s.y),O.map.depthTexture=new ai(s.x,s.y,Di)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=qi,this.type===yo?(O.map.depthTexture.compareFunction=D?jh:$h,O.map.depthTexture.minFilter=Ct,O.map.depthTexture.magFilter=Ct):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=At,O.map.depthTexture.magFilter=At);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,_);let N=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:_.layers;for(let ne=0;ne<J;ne++){let $=O.getCamera(ne);if(z.isPointLight){let X=O.camera,re=O.matrix,G=z.distance||X.far;G!==X.far&&(X.far=G,X.updateProjectionMatrix()),Po.setFromMatrixPosition(z.matrixWorld),X.position.copy(Po),cf.copy(X.position),cf.add(NM[ne]),X.up.copy(UM[ne]),X.lookAt(cf),X.updateMatrixWorld(),re.makeTranslation(-Po.x,-Po.y,-Po.z),mm.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(mm,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(O.map),i.clear());let X=O.getViewport(ne);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),A.viewport(a)}n=O.getFrustum(ne),M(v,_,$,z,N,this.type)}O.isPointLightShadow!==!0&&this.type===pa&&y(O,_),O.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(R,w,L)};function y(T,v){let _=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ht(s.x,s.y,{format:Hn,type:sn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,_,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,_,p,x,null)}function b(T,v,_,R){let w=null,L=_.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)w=L;else if(w=_.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let A=w.uuid,S=v.uuid,I=c[A];I===void 0&&(I={},c[A]=I);let F=I[S];F===void 0&&(F=w.clone(),I[S]=F,v.addEventListener("dispose",E)),w=F}if(w.visible=v.visible,w.wireframe=v.wireframe,R===pa?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:g[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,_.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let A=i.properties.get(w);A.light=_}return w}function M(T,v,_,R,w,L){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===pa)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let I=e.update(T),F=T.material;if(Array.isArray(F)){let z=I.groups;for(let O=0,B=z.length;O<B;O++){let D=z[O],J=F[D.materialIndex];if(J&&J.visible){let N=b(T,J,R,L);T.onBeforeShadow(i,T,v,_,I,N,D),i.renderBufferDirect(_,null,I,N,T,D),T.onAfterShadow(i,T,v,_,I,N,D)}}}else if(F.visible){let z=b(T,F,R,L);T.onBeforeShadow(i,T,v,_,I,z,null),i.renderBufferDirect(_,null,I,z,T,null),T.onAfterShadow(i,T,v,_,I,z,null)}}let S=T.children;for(let I=0,F=S.length;I<F;I++)M(S[I],v,_,R,w,L)}function E(T){T.target.removeEventListener("dispose",E);for(let _ in c){let R=c[_],w=T.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function OM(i,e){function t(){let W=!1,ae=new je,me=null,Re=new je(0,0,0,0);return{setMask:function(Fe){me!==Fe&&!W&&(i.colorMask(Fe,Fe,Fe,Fe),me=Fe)},setLocked:function(Fe){W=Fe},setClear:function(Fe,Ee,Ne,be,it){it===!0&&(Fe*=be,Ee*=be,Ne*=be),ae.set(Fe,Ee,Ne,be),Re.equals(ae)===!1&&(i.clearColor(Fe,Ee,Ne,be),Re.copy(ae))},reset:function(){W=!1,me=null,Re.set(-1,0,0,0)}}}function n(){let W=!1,ae=!1,me=null,Re=null,Fe=null;return{setReversed:function(Ee){if(ae!==Ee){let Ne=e.get("EXT_clip_control");Ee?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ae=Ee;let be=Fe;Fe=null,this.setClear(be)}},getReversed:function(){return ae},setTest:function(Ee){Ee?se(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Ee){me!==Ee&&!W&&(i.depthMask(Ee),me=Ee)},setFunc:function(Ee){if(ae&&(Ee=zp[Ee]),Re!==Ee){switch(Ee){case Dl:i.depthFunc(i.NEVER);break;case ra:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Ol:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ee}},setLocked:function(Ee){W=Ee},setClear:function(Ee){Fe!==Ee&&(Fe=Ee,ae&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){W=!1,me=null,Re=null,Fe=null,ae=!1}}}function s(){let W=!1,ae=null,me=null,Re=null,Fe=null,Ee=null,Ne=null,be=null,it=null;return{setTest:function(De){W||(De?se(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(De){ae!==De&&!W&&(i.stencilMask(De),ae=De)},setFunc:function(De,ze,Qe){(me!==De||Re!==ze||Fe!==Qe)&&(i.stencilFunc(De,ze,Qe),me=De,Re=ze,Fe=Qe)},setOp:function(De,ze,Qe){(Ee!==De||Ne!==ze||be!==Qe)&&(i.stencilOp(De,ze,Qe),Ee=De,Ne=ze,be=Qe)},setLocked:function(De){W=De},setClear:function(De){it!==De&&(i.clearStencil(De),it=De)},reset:function(){W=!1,ae=null,me=null,Re=null,Fe=null,Ee=null,Ne=null,be=null,it=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},g={},f={},p=new WeakMap,h=[],x=null,d=!1,m=null,y=null,b=null,M=null,E=null,T=null,v=null,_=new Pt(0,0,0),R=0,w=!1,L=null,A=null,S=null,I=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,B=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(D)[1]),O=B>=1):D.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),O=B>=2);let J=null,N={},ne=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),X=new je().fromArray(ne),re=new je().fromArray($);function G(W,ae,me,Re){let Fe=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(W,Ee),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<me;Ne++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(ae+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ee}let ee={};ee[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(zs),te(!1),fe(Ih),se(i.CULL_FACE),Y(wr);function se(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function le(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function ye(W,ae){return W===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ae&&f[i.READ_FRAMEBUFFER]===ae?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ae),f[i.DRAW_FRAMEBUFFER]=ae,f[i.READ_FRAMEBUFFER]=ae,!0):f[W]===ae?!1:(i.bindFramebuffer(W,ae),f[W]=ae,!0)}function de(W){return W===i.FRAMEBUFFER&&(W=i.DRAW_FRAMEBUFFER),f[W]||null}function U(W,ae){let me=h,Re=!1;if(W){me=p.get(ae),me===void 0&&(me=[],p.set(ae,me));let Fe=W.textures;if(me.length!==Fe.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,Ne=Fe.length;Ee<Ne;Ee++)me[Ee]=i.COLOR_ATTACHMENT0+Ee;me.length=Fe.length,Re=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Re=!0);Re&&i.drawBuffers(me)}function K(W){return x!==W?(i.useProgram(W),x=W,!0):!1}let V={[Sr]:i.FUNC_ADD,[cp]:i.FUNC_SUBTRACT,[up]:i.FUNC_REVERSE_SUBTRACT};V[hp]=i.MIN,V[fp]=i.MAX;let H={[dp]:i.ZERO,[ga]:i.ONE,[pp]:i.SRC_COLOR,[va]:i.SRC_ALPHA,[_p]:i.SRC_ALPHA_SATURATE,[xp]:i.DST_COLOR,[gp]:i.DST_ALPHA,[mp]:i.ONE_MINUS_SRC_COLOR,[$i]:i.ONE_MINUS_SRC_ALPHA,[yp]:i.ONE_MINUS_DST_COLOR,[vp]:i.ONE_MINUS_DST_ALPHA,[Mp]:i.CONSTANT_COLOR,[bp]:i.ONE_MINUS_CONSTANT_COLOR,[wp]:i.CONSTANT_ALPHA,[Sp]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(W,ae,me,Re,Fe,Ee,Ne,be,it,De){if(W===wr){d===!0&&(le(i.BLEND),d=!1);return}if(d===!1&&(se(i.BLEND),d=!0),W!==ys){if(W!==m||De!==w){if((y!==Sr||E!==Sr)&&(i.blendEquation(i.FUNC_ADD),y=Sr,E=Sr),De)switch(W){case ma:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fh:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",W);break}else switch(W){case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dh:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",W);break}b=null,M=null,T=null,v=null,_.set(0,0,0),R=0,m=W,w=De}return}Fe=Fe||ae,Ee=Ee||me,Ne=Ne||Re,(ae!==y||Fe!==E)&&(i.blendEquationSeparate(V[ae],V[Fe]),y=ae,E=Fe),(me!==b||Re!==M||Ee!==T||Ne!==v)&&(i.blendFuncSeparate(H[me],H[Re],H[Ee],H[Ne]),b=me,M=Re,T=Ee,v=Ne),(be.equals(_)===!1||it!==R)&&(i.blendColor(be.r,be.g,be.b,it),_.copy(be),R=it),m=W,w=!1}function j(W,ae){W.side===Vt?le(i.CULL_FACE):se(i.CULL_FACE);let me=W.side===Zn;ae&&(me=!me),te(me),W.blending===ma&&W.transparent===!1?Y(wr):Y(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Re=W.stencilWrite;o.setTest(Re),Re&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),_e(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(W){L!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),L=W)}function fe(W){W!==ap?(se(i.CULL_FACE),W!==A&&(W===Ih?i.cullFace(i.BACK):W===op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),A=W}function Me(W){W!==S&&(O&&i.lineWidth(W),S=W)}function _e(W,ae,me){W?(se(i.POLYGON_OFFSET_FILL),(I!==ae||F!==me)&&(I=ae,F=me,a.getReversed()&&(ae=-ae,me=-me),i.polygonOffset(ae,me))):le(i.POLYGON_OFFSET_FILL)}function Se(W){W?se(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function Be(W){W===void 0&&(W=i.TEXTURE0+z-1),J!==W&&(i.activeTexture(W),J=W)}function q(W,ae,me){me===void 0&&(J===null?me=i.TEXTURE0+z-1:me=J);let Re=N[me];Re===void 0&&(Re={type:void 0,texture:void 0},N[me]=Re),(Re.type!==W||Re.texture!==ae)&&(J!==me&&(i.activeTexture(me),J=me),i.bindTexture(W,ae||ee[W]),Re.type=W,Re.texture=ae)}function Xe(){let W=N[J];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(W){ut("WebGLState:",W)}}function qe(){try{i.compressedTexImage3D(...arguments)}catch(W){ut("WebGLState:",W)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(W){ut("WebGLState:",W)}}function at(){try{i.texSubImage3D(...arguments)}catch(W){ut("WebGLState:",W)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(W){ut("WebGLState:",W)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(W){ut("WebGLState:",W)}}function k(){try{i.texStorage2D(...arguments)}catch(W){ut("WebGLState:",W)}}function C(){try{i.texStorage3D(...arguments)}catch(W){ut("WebGLState:",W)}}function ie(){try{i.texImage2D(...arguments)}catch(W){ut("WebGLState:",W)}}function pe(){try{i.texImage3D(...arguments)}catch(W){ut("WebGLState:",W)}}function ge(W){return g[W]!==void 0?g[W]:i.getParameter(W)}function Le(W,ae){g[W]!==ae&&(i.pixelStorei(W,ae),g[W]=ae)}function Pe(W){X.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),X.copy(W))}function ve(W){re.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),re.copy(W))}function xe(W,ae){let me=c.get(ae);me===void 0&&(me=new WeakMap,c.set(ae,me));let Re=me.get(W);Re===void 0&&(Re=i.getUniformBlockIndex(ae,W.name),i.uniformBlockBinding(ae,Re,Re),me.set(W,Re))}function ke(W,ae,me){let Fe=c.get(ae).get(W);l[Fe]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,me),l[Fe]=me)}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},g={},J=null,N={},f={},l={},p=new WeakMap,h=[],x=null,d=!1,m=null,y=null,b=null,M=null,E=null,T=null,v=null,_=new Pt(0,0,0),R=0,w=!1,L=null,A=null,S=null,I=null,F=null,X.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:le,bindFramebuffer:ye,getBoundFramebuffer:de,drawBuffers:U,useProgram:K,setBlending:Y,setMaterial:j,setFlipSided:te,setCullFace:fe,setLineWidth:Me,setPolygonOffset:_e,setScissorTest:Se,activeTexture:Be,bindTexture:q,unbindTexture:Xe,compressedTexImage2D:Te,compressedTexImage3D:qe,texImage2D:ie,texImage3D:pe,pixelStorei:Le,getParameter:ge,updateUBOMapping:xe,uniformBlockBinding:ke,texStorage2D:k,texStorage3D:C,texSubImage2D:Ae,texSubImage3D:at,compressedTexSubImage2D:Oe,compressedTexSubImage3D:He,scissor:Pe,viewport:ve,reset:Ke}}function BM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,u=new WeakMap,g=new Set,f,p=new WeakMap,h=new Set,x=new FinalizationRegistry(k=>h.delete(k)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,C){return d?new OffscreenCanvas(k,C):ja("canvas")}function y(k,C,ie){let pe=1,ge=He(k);if((ge.width>ie||ge.height>ie)&&(pe=ie/Math.max(ge.width,ge.height)),pe<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Le=Math.floor(pe*ge.width),Pe=Math.floor(pe*ge.height);f===void 0&&(f=m(Le,Pe));let ve=C?m(Le,Pe):f;return ve.width=Le,ve.height=Pe,ve.getContext("2d").drawImage(k,0,0,Le,Pe),lt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Le+"x"+Pe+")."),ve}else return"data"in k&&lt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),k;return k}function b(k){return k.type===nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function M(k){i.generateMipmap(k)}function E(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(k,C,ie,pe,ge,Le=!1){if(k!==null){if(i[k]!==void 0)return i[k];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Pe;pe&&(Pe=e.get("EXT_texture_norm16"),Pe||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=C;if(C===i.RED&&(ie===i.FLOAT&&(ve=i.R32F),ie===i.HALF_FLOAT&&(ve=i.R16F),ie===i.UNSIGNED_BYTE&&(ve=i.R8),ie===i.UNSIGNED_SHORT&&Pe&&(ve=Pe.R16_EXT),ie===i.SHORT&&Pe&&(ve=Pe.R16_SNORM_EXT)),C===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.R8UI),ie===i.UNSIGNED_SHORT&&(ve=i.R16UI),ie===i.UNSIGNED_INT&&(ve=i.R32UI),ie===i.BYTE&&(ve=i.R8I),ie===i.SHORT&&(ve=i.R16I),ie===i.INT&&(ve=i.R32I)),C===i.RG&&(ie===i.FLOAT&&(ve=i.RG32F),ie===i.HALF_FLOAT&&(ve=i.RG16F),ie===i.UNSIGNED_BYTE&&(ve=i.RG8),ie===i.UNSIGNED_SHORT&&Pe&&(ve=Pe.RG16_EXT),ie===i.SHORT&&Pe&&(ve=Pe.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.RG8UI),ie===i.UNSIGNED_SHORT&&(ve=i.RG16UI),ie===i.UNSIGNED_INT&&(ve=i.RG32UI),ie===i.BYTE&&(ve=i.RG8I),ie===i.SHORT&&(ve=i.RG16I),ie===i.INT&&(ve=i.RG32I)),C===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),ie===i.UNSIGNED_INT&&(ve=i.RGB32UI),ie===i.BYTE&&(ve=i.RGB8I),ie===i.SHORT&&(ve=i.RGB16I),ie===i.INT&&(ve=i.RGB32I)),C===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),ie===i.UNSIGNED_INT&&(ve=i.RGBA32UI),ie===i.BYTE&&(ve=i.RGBA8I),ie===i.SHORT&&(ve=i.RGBA16I),ie===i.INT&&(ve=i.RGBA32I)),C===i.RGB&&(ie===i.UNSIGNED_SHORT&&Pe&&(ve=Pe.RGB16_EXT),ie===i.SHORT&&Pe&&(ve=Pe.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),C===i.RGBA){let xe=Le?Ja:Tt.getTransfer(ge);ie===i.FLOAT&&(ve=i.RGBA32F),ie===i.HALF_FLOAT&&(ve=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(ve=xe===zt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&Pe&&(ve=Pe.RGBA16_EXT),ie===i.SHORT&&Pe&&(ve=Pe.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function v(k,C){let ie;return k?C===null||C===Di||C===Er?ie=i.DEPTH24_STENCIL8:C===nn?ie=i.DEPTH32F_STENCIL8:C===xa&&(ie=i.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Di||C===Er?ie=i.DEPTH_COMPONENT24:C===nn?ie=i.DEPTH_COMPONENT32F:C===xa&&(ie=i.DEPTH_COMPONENT16),ie}function _(k,C){return b(k)===!0||k.isFramebufferTexture&&k.minFilter!==At&&k.minFilter!==Ct?Math.log2(Math.max(C.width,C.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?C.mipmaps.length:1}function R(k){let C=new WeakRef(k);n.get(k).__ref=C,h.add(C),x.register(k,C,C)}function w(k){let C=n.get(k).__ref;C!==void 0&&(h.delete(C),x.unregister(C))}function L(k){S(k.target)}function A(k){I(k.target)}function S(k){k.removeEventListener("dispose",L),w(k),z(k),k.isVideoTexture&&u.delete(k),k.isHTMLTexture&&g.delete(k)}function I(k){k.removeEventListener("dispose",A),w(k),B(k)}function F(){for(let k of h){let C=k.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):S(C))}h.clear(),g.clear()}function z(k){let C=n.get(k);if(C.__webglInit===void 0)return;let ie=k.source,pe=p.get(ie);if(pe){let ge=pe[C.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&O(k),Object.keys(pe).length===0&&p.delete(ie)}n.remove(k)}function O(k){let C=n.get(k);i.deleteTexture(C.__webglTexture);let ie=k.source,pe=p.get(ie);delete pe[C.__cacheKey],a.memory.textures--}function B(k){let C=n.get(k);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ie=k.depthTexture;if(ie&&ie.renderTarget===k&&S(ie),k.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(C.__webglFramebuffer[ge]))for(let Le=0;Le<C.__webglFramebuffer[ge].length;Le++)i.deleteFramebuffer(C.__webglFramebuffer[ge][Le]);else i.deleteFramebuffer(C.__webglFramebuffer[ge]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ge])}else{if(Array.isArray(C.__webglFramebuffer))for(let ge=0;ge<C.__webglFramebuffer.length;ge++)i.deleteFramebuffer(C.__webglFramebuffer[ge]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ge=0;ge<C.__webglColorRenderbuffer.length;ge++)C.__webglColorRenderbuffer[ge]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ge]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let pe=k.textures;for(let ge=0,Le=pe.length;ge<Le;ge++){let Pe=n.get(pe[ge]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(pe[ge])}n.remove(k)}let D=0;function J(){D=0}function N(){return D}function ne(k){D=k}function $(){let k=D;return k>=s.maxTextures&&lt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,k}function X(k){let C=[];return C.push(k.wrapS),C.push(k.wrapT),C.push(k.wrapR||0),C.push(k.magFilter),C.push(k.minFilter),C.push(k.anisotropy),C.push(k.internalFormat),C.push(k.format),C.push(k.type),C.push(k.generateMipmaps),C.push(k.mipmapsAutoUpdate),C.push(k.premultiplyAlpha),C.push(k.flipY),C.push(k.unpackAlignment),C.push(k.colorSpace),C.join()}function re(k,C){let ie=n.get(k);if(k.isVideoTexture&&at(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&ie.__version!==k.version){let pe=k.image;if(pe===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(ie,k,C);return}}else k.isExternalTexture&&(ie.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+C)}function G(k,C){let ie=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ie.__version!==k.version){Y(ie,k,C);return}else k.isExternalTexture&&(ie.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+C)}function ee(k,C){let ie=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ie.__version!==k.version){Y(ie,k,C);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+C)}function se(k,C){let ie=n.get(k);if(k.version>0&&ie.__version!==k.version){j(ie,k,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+C)}let le={[Yn]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[zl]:i.MIRRORED_REPEAT},ye={[At]:i.NEAREST,[yc]:i.NEAREST_MIPMAP_NEAREST,[qh]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Ap]:i.LINEAR_MIPMAP_NEAREST,[Rn]:i.LINEAR_MIPMAP_LINEAR},de={[Pp]:i.NEVER,[Qh]:i.ALWAYS,[Ip]:i.LESS,[$h]:i.LEQUAL,[Fp]:i.EQUAL,[jh]:i.GEQUAL,[Dp]:i.GREATER,[Np]:i.NOTEQUAL};function U(k,C){let ie=C.magFilter,pe=C.minFilter;if(C.type===nn&&C.format!==qi&&C.format!==ji&&e.has("OES_texture_float_linear")===!1&&((ie!==At||pe!==At&&pe!==yc)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=At,pe=pe!==At&&pe!==Ct&&C.mipmaps.length>0?yc:At),i.texParameteri(k,i.TEXTURE_WRAP_S,le[C.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,le[C.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,le[C.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,ye[ie]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,ye[pe]),C.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,de[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===At||C.minFilter!==qh&&C.minFilter!==Rn||C.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function K(k,C){let ie=!1;k.__webglInit===void 0&&(k.__webglInit=!0,C.addEventListener("dispose",L),R(C));let pe=C.source,ge=p.get(pe);ge===void 0&&(ge={},p.set(pe,ge));let Le=X(C);if(Le!==k.__cacheKey){ge[Le]===void 0&&(ge[Le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),ge[Le].usedTimes++;let Pe=ge[k.__cacheKey];Pe!==void 0&&(ge[k.__cacheKey].usedTimes--,Pe.usedTimes===0&&O(C)),k.__cacheKey=Le,k.__webglTexture=ge[Le].texture}return ie}function V(k,C,ie){return Math.floor(Math.floor(k/ie)/C)}function H(k,C,ie,pe){let Le=k.updateRanges;if(Le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ie,pe,C.data);else{Le.sort((Ke,W)=>Ke.start-W.start);let Pe=0;for(let Ke=1;Ke<Le.length;Ke++){let W=Le[Pe],ae=Le[Ke],me=W.start+W.count,Re=V(ae.start,C.width,4),Fe=V(W.start,C.width,4);ae.start<=me+1&&Re===Fe&&V(ae.start+ae.count-1,C.width,4)===Re?W.count=Math.max(W.count,ae.start+ae.count-W.start):(++Pe,Le[Pe]=ae)}Le.length=Pe+1;let ve=t.getParameter(i.UNPACK_ROW_LENGTH),xe=t.getParameter(i.UNPACK_SKIP_PIXELS),ke=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ke=0,W=Le.length;Ke<W;Ke++){let ae=Le[Ke],me=Math.floor(ae.start/4),Re=Math.ceil(ae.count/4),Fe=me%C.width,Ee=Math.floor(me/C.width),Ne=Re,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,Fe,Ee,Ne,be,ie,pe,C.data)}k.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ve),t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function Y(k,C,ie){let pe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(pe=i.TEXTURE_3D);let ge=K(k,C),Le=C.source;t.bindTexture(pe,k.__webglTexture,i.TEXTURE0+ie);let Pe=n.get(Le);if(Le.version!==Pe.__version||ge===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let be=Tt.getPrimaries(Tt.workingColorSpace),it=C.colorSpace===Ms?null:Tt.getPrimaries(C.colorSpace),De=C.colorSpace===Ms||be===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let xe=y(C.image,!1,s.maxTextureSize);xe=Oe(C,xe);let ke=r.convert(C.format,C.colorSpace),Ke=r.convert(C.type),W=T(C.internalFormat,ke,Ke,C.normalized,C.colorSpace,C.isVideoTexture);U(pe,C);let ae,me=C.mipmaps,Re=C.isVideoTexture!==!0,Fe=Pe.__version===void 0||ge===!0,Ee=Le.dataReady,Ne=_(C,xe);if(C.isDepthTexture)W=v(C.format===ji,C.type),Fe&&(Re?t.texStorage2D(i.TEXTURE_2D,1,W,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,W,xe.width,xe.height,0,ke,Ke,null));else if(C.isDataTexture)if(me.length>0){Re&&Fe&&t.texStorage2D(i.TEXTURE_2D,Ne,W,me[0].width,me[0].height);for(let be=0,it=me.length;be<it;be++)ae=me[be],Re?Ee&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ae.width,ae.height,ke,Ke,ae.data):t.texImage2D(i.TEXTURE_2D,be,W,ae.width,ae.height,0,ke,Ke,ae.data);C.generateMipmaps=!1}else Re?(Fe&&t.texStorage2D(i.TEXTURE_2D,Ne,W,xe.width,xe.height),Ee&&H(C,xe,ke,Ke)):t.texImage2D(i.TEXTURE_2D,0,W,xe.width,xe.height,0,ke,Ke,xe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Re&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,W,me[0].width,me[0].height,xe.depth);for(let be=0,it=me.length;be<it;be++)if(ae=me[be],C.format!==In)if(ke!==null)if(Re){if(Ee)if(C.layerUpdates.size>0){let De=of(ae.width,ae.height,C.format,C.type);for(let ze of C.layerUpdates){let Qe=ae.data.subarray(ze*De/ae.data.BYTES_PER_ELEMENT,(ze+1)*De/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,ze,ae.width,ae.height,1,ke,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ae.width,ae.height,xe.depth,ke,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,W,ae.width,ae.height,xe.depth,0,ae.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ae.width,ae.height,xe.depth,ke,Ke,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,W,ae.width,ae.height,xe.depth,0,ke,Ke,ae.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Re&&Fe&&t.texStorage2D(i.TEXTURE_2D,Ne,W,me[0].width,me[0].height);for(let be=0,it=me.length;be<it;be++)ae=me[be],C.format!==In?ke!==null?Re?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,ae.width,ae.height,ke,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,be,W,ae.width,ae.height,0,ae.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Ee&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ae.width,ae.height,ke,Ke,ae.data):t.texImage2D(i.TEXTURE_2D,be,W,ae.width,ae.height,0,ke,Ke,ae.data)}else if(C.isDataArrayTexture)if(Re){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,W,xe.width,xe.height,xe.depth),Ee)if(C.layerUpdates.size>0){let be=of(xe.width,xe.height,C.format,C.type);for(let it of C.layerUpdates){let De=xe.data.subarray(it*be/xe.data.BYTES_PER_ELEMENT,(it+1)*be/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,xe.width,xe.height,1,ke,Ke,De)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,ke,Ke,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,W,xe.width,xe.height,xe.depth,0,ke,Ke,xe.data);else if(C.isData3DTexture)Re?(Fe&&t.texStorage3D(i.TEXTURE_3D,Ne,W,xe.width,xe.height,xe.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,ke,Ke,xe.data)):t.texImage3D(i.TEXTURE_3D,0,W,xe.width,xe.height,xe.depth,0,ke,Ke,xe.data);else if(C.isFramebufferTexture){if(Fe)if(Re)t.texStorage2D(i.TEXTURE_2D,Ne,W,xe.width,xe.height);else{let be=xe.width,it=xe.height;for(let De=0;De<Ne;De++)t.texImage2D(i.TEXTURE_2D,De,W,be,it,0,ke,Ke,null),be>>=1,it>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let be=i.canvas;if(be.getAttribute("content")!=="drawable"&&be.setAttribute("content","drawable"),xe.hasAttribute("drawable")||xe.setAttribute("drawable",""),xe.parentNode!==be){be.appendChild(xe),g.add(C),be.onpaint=Qe=>{let Lt=Qe.changedElements;for(let Nn of g)Lt.includes(Nn.image)&&(Nn.needsUpdate=!0)},be.requestPaint();return}let it;try{it=be.getElementImageDefaultSize(xe)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;be.requestPaint();return}let De=Math.ceil(it.width),ze=Math.ceil(it.height);if(De===0||ze===0)return;(Fe||k.__width!==De||k.__height!==ze)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,ze,0,i.RGBA,i.UNSIGNED_BYTE,null),k.__width=De,k.__height=ze),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,xe,{width:De,height:ze}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(Re&&Fe){let be=He(me[0]);t.texStorage2D(i.TEXTURE_2D,Ne,W,be.width,be.height)}for(let be=0,it=me.length;be<it;be++)ae=me[be],Re?Ee&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ke,Ke,ae):t.texImage2D(i.TEXTURE_2D,be,W,ke,Ke,ae);C.generateMipmaps=!1}else if(Re){if(Fe){let be=He(xe);t.texStorage2D(i.TEXTURE_2D,Ne,W,be.width,be.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,Ke,xe)}else t.texImage2D(i.TEXTURE_2D,0,W,ke,Ke,xe);b(C)&&C.mipmapsAutoUpdate===!0&&M(pe),Pe.__version=Le.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function j(k,C,ie){if(C.image.length!==6)return;let pe=K(k,C),ge=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+ie);let Le=n.get(ge);if(ge.version!==Le.__version||pe===!0){t.activeTexture(i.TEXTURE0+ie);let Pe=Tt.getPrimaries(Tt.workingColorSpace),ve=C.colorSpace===Ms?null:Tt.getPrimaries(C.colorSpace),xe=C.colorSpace===Ms||Pe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let ke=C.isCompressedTexture||C.image[0].isCompressedTexture,Ke=C.image[0]&&C.image[0].isDataTexture,W=[];for(let ze=0;ze<6;ze++)!ke&&!Ke?W[ze]=y(C.image[ze],!0,s.maxCubemapSize):W[ze]=Ke?C.image[ze].image:C.image[ze],W[ze]=Oe(C,W[ze]);let ae=W[0],me=r.convert(C.format,C.colorSpace),Re=r.convert(C.type),Fe=T(C.internalFormat,me,Re,C.normalized,C.colorSpace),Ee=C.isVideoTexture!==!0,Ne=Le.__version===void 0||pe===!0,be=ge.dataReady,it=_(C,ae);U(i.TEXTURE_CUBE_MAP,C);let De;if(C.isDepthTexture){if(Fe=v(C.format===ji,C.type),Ne)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,ae.width,ae.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Fe,ae.width,ae.height,0,me,Re,null)}else if(ke){Ee&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Fe,ae.width,ae.height);for(let ze=0;ze<6;ze++){De=W[ze].mipmaps;for(let Qe=0;Qe<De.length;Qe++){let Lt=De[Qe];C.format!==In?me!==null?Ee?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Qe,0,0,Lt.width,Lt.height,me,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Qe,Fe,Lt.width,Lt.height,0,Lt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Qe,0,0,Lt.width,Lt.height,me,Re,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Qe,Fe,Lt.width,Lt.height,0,me,Re,Lt.data)}}}else{if(De=C.mipmaps,Ee&&Ne){De.length>0&&it++;let ze=He(W[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Fe,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Ke){Ee?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,W[ze].width,W[ze].height,me,Re,W[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Fe,W[ze].width,W[ze].height,0,me,Re,W[ze].data);for(let Qe=0;Qe<De.length;Qe++){let Nn=De[Qe].image[ze].image;Ee?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Qe+1,0,0,Nn.width,Nn.height,me,Re,Nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Qe+1,Fe,Nn.width,Nn.height,0,me,Re,Nn.data)}}else{Ee?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,me,Re,W[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Fe,me,Re,W[ze]);for(let Qe=0;Qe<De.length;Qe++){let Lt=De[Qe];Ee?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Qe+1,0,0,me,Re,Lt.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Qe+1,Fe,me,Re,Lt.image[ze])}}}b(C)&&C.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Le.__version=ge.version,C.onUpdate&&C.onUpdate(C)}k.__version=C.version}function te(k,C,ie,pe,ge,Le){let Pe=r.convert(ie.format,ie.colorSpace),ve=r.convert(ie.type),xe=T(ie.internalFormat,Pe,ve,ie.normalized,ie.colorSpace),ke=n.get(C),Ke=n.get(ie);if(Ke.__renderTarget=C,!ke.__hasExternalTextures){let W=Math.max(1,C.width>>Le),ae=Math.max(1,C.height>>Le);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,Le,xe,W,ae,C.depth,0,Pe,ve,null):t.texImage2D(ge,Le,xe,W,ae,0,Pe,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Ae(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ge,Ke.__webglTexture,0,qe(C)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ge,Ke.__webglTexture,Le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(k,C,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,k),C.depthBuffer){let pe=C.depthTexture,ge=pe&&pe.isDepthTexture?pe.type:null,Le=v(C.stencilBuffer,ge),Pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(C),Le,C.width,C.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(C),Le,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Le,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,k)}else{let pe=C.textures;for(let ge=0;ge<pe.length;ge++){let Le=pe[ge],Pe=r.convert(Le.format,Le.colorSpace),ve=r.convert(Le.type),xe=T(Le.internalFormat,Pe,ve,Le.normalized,Le.colorSpace);Ae(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(C),xe,C.width,C.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(C),xe,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,xe,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(k,C,ie){let pe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=n.get(C.depthTexture);ge.__renderTarget=C;let Le=pe?C.depthTexture.image[0]:C.depthTexture.image;(!ge.__webglTexture||Le.width!==C.width||Le.height!==C.height)&&(Le.width=C.width,Le.height=C.height,C.depthTexture.needsUpdate=!0),pe?se(C.depthTexture,0):re(C.depthTexture,0);let Pe=ge.__webglTexture,ve=qe(C),xe=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,ke=C.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===qi)Ae(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,xe,Pe,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,ke,xe,Pe,0);else if(C.depthTexture.format===ji)Ae(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,xe,Pe,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,ke,xe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(k){let C=n.get(k),ie=k.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==k.depthTexture){let pe=k.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),pe){let ge=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,pe.removeEventListener("dispose",ge)};pe.addEventListener("dispose",ge),C.__depthDisposeCallback=ge}C.__boundDepthTexture=pe}if(k.depthTexture&&!C.__autoAllocateDepthBuffer)if(ie)for(let pe=0;pe<6;pe++)Me(C.__webglFramebuffer[pe],k,pe);else k.texture.mipmaps.length>0?Me(C.__webglFramebuffer[0],k,0):Me(C.__webglFramebuffer,k,0);else if(ie){C.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[pe]),C.__webglDepthbuffer[pe]===void 0)C.__webglDepthbuffer[pe]=i.createRenderbuffer(),fe(C.__webglDepthbuffer[pe],k,!1);else{let ge=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=C.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Le)}}else if(k.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),fe(C.__webglDepthbuffer,k,!1);else{let ge=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,Le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(k,C,ie){let pe=n.get(k);C!==void 0&&te(pe.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&_e(k)}function Be(k){let C=k.texture,ie=n.get(k),pe=n.get(C);k.addEventListener("dispose",A),R(k);let ge=k.textures,Le=k.isWebGLCubeRenderTarget===!0,Pe=ge.length>1;if(Pe||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=C.version,a.memory.textures++),Le){ie.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(C.mipmaps.length>0){ie.__webglFramebuffer[ve]=[];for(let xe=0;xe<C.mipmaps.length;xe++)ie.__webglFramebuffer[ve][xe]=i.createFramebuffer()}else ie.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(C.mipmaps.length>0){ie.__webglFramebuffer=[];for(let ve=0;ve<C.mipmaps.length;ve++)ie.__webglFramebuffer[ve]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ve=0,xe=ge.length;ve<xe;ve++){let ke=n.get(ge[ve]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(k.samples>0&&Ae(k)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let ve=0;ve<ge.length;ve++){let xe=ge[ve];ie.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[ve]);let ke=r.convert(xe.format,xe.colorSpace),Ke=r.convert(xe.type),W=T(xe.internalFormat,ke,Ke,xe.normalized,xe.colorSpace,k.isXRRenderTarget===!0),ae=qe(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,W,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(ie.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Le){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),U(i.TEXTURE_CUBE_MAP,C);for(let ve=0;ve<6;ve++)if(C.mipmaps.length>0)for(let xe=0;xe<C.mipmaps.length;xe++)te(ie.__webglFramebuffer[ve][xe],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xe);else te(ie.__webglFramebuffer[ve],k,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);b(C)?M(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ve=0,xe=ge.length;ve<xe;ve++){let ke=ge[ve],Ke=n.get(ke),W=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(W=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,Ke.__webglTexture),U(W,ke),te(ie.__webglFramebuffer,k,ke,i.COLOR_ATTACHMENT0+ve,W,0),b(ke)&&M(W)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ve=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,pe.__webglTexture),U(ve,C),C.mipmaps.length>0)for(let xe=0;xe<C.mipmaps.length;xe++)te(ie.__webglFramebuffer[xe],k,C,i.COLOR_ATTACHMENT0,ve,xe);else te(ie.__webglFramebuffer,k,C,i.COLOR_ATTACHMENT0,ve,0);b(C)?M(ve):C.mipmaps.length>0&&i.texParameteri(ve,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}k.depthBuffer&&_e(k)}function q(k){let C=k.textures;for(let ie=0,pe=C.length;ie<pe;ie++){let ge=C[ie];if(b(ge)&&ge.mipmapsAutoUpdate===!0){let Le=E(k),Pe=n.get(ge).__webglTexture;t.bindTexture(Le,Pe),M(Le),t.unbindTexture()}}}let Xe=[];function Te(k){if(k.samples>0){if(Ae(k)===!1){let C=k.textures,ie=k.width,pe=k.height,ge=i.COLOR_BUFFER_BIT,Le=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(k),ve=C.length>1;if(ve)for(let ke=0;ke<C.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let ke=0;ke<C.length;ke++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[ke]);let Ke=n.get(C[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,ie,pe,0,0,ie,pe,ge,i.NEAREST),l===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+ke),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Xe.push(Le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let ke=0;ke<C.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[ke]);let Ke=n.get(C[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let C=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function qe(k){return Math.min(s.maxSamples,k.samples)}function Ae(k){let C=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function at(k){let C=a.render.frame;u.get(k)!==C&&(u.set(k,C),k.update())}function Oe(k,C){let ie=k.colorSpace,pe=k.format,ge=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ie!==xr&&ie!==Ms&&(Tt.getTransfer(ie)===zt?(pe!==In||ge!==xn)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",ie)),C}function He(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.getTextureUnits=N,this.setTextureUnits=ne,this.setTexture2D=re,this.setTexture2DArray=G,this.setTexture3D=ee,this.setTextureCube=se,this.rebindTextures=Se,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ae,this.dispose=F}function zM(i,e){function t(n,s=Ms){let r,a=Tt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bo)return i.BYTE;if(n===wo)return i.SHORT;if(n===xa)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===sn)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Kh)return i.RGB;if(n===In)return i.RGBA;if(n===qi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===$n)return i.RED;if(n===wc)return i.RED_INTEGER;if(n===Hn)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===Tr)return i.RGBA_INTEGER;if(n===So||n===Eo||n===To||n===Ao)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Lc||n===Pc||n===Ic||n===Fc||n===Ro||n===Dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Lc)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ic)return r.COMPRESSED_R11_EAC;if(n===Fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ro)return r.COMPRESSED_RG11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nc||n===Uc||n===kc||n===Oc||n===Bc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Jc||n===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kc)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Qc||n===Co||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var HM=`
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

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ki(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ot({vertexShader:HM,fragmentShader:VM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends Xi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,g=null,f=null,p=null,h=null,x=typeof XRWebGLBinding<"u",d=new vf,m={},y=t.getContextAttributes(),b=null,M=null,E=[],T=[],v=new Ce,_=null,R=null,w=new Xn;w.viewport=new je;let L=new Xn;L.viewport=new je;let A=[w,L],S=new xc,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let re=E[X];return re===void 0&&(re=new la,E[X]=re),re.getTargetRaySpace()},this.getControllerGrip=function(X){let re=E[X];return re===void 0&&(re=new la,E[X]=re),re.getGripSpace()},this.getHand=function(X){let re=E[X];return re===void 0&&(re=new la,E[X]=re),re.getHandSpace()};function z(X){let re=T.indexOf(X.inputSource);if(re===-1)return;let G=E[re];G!==void 0&&(G.update(X.inputSource,X.frame,c||a),G.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",B);for(let X=0;X<E.length;X++){let re=T[X];re!==null&&(T[X]=null,E[X].disconnect(re))}I=null,F=null,d.reset();for(let X in m)delete m[X];if(e.setRenderTarget(b),p=null,f=null,g=null,s=null,M=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return g===null&&x&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,ee=null,se=null;y.depth&&(se=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=y.stencil?ji:qi,ee=y.stencil?Er:Di);let le={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};g=this.getBinding(),f=g.createProjectionLayer(le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Ht(f.textureWidth,f.textureHeight,{format:In,type:xn,depthTexture:new ai(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let G={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ht(p.framebufferWidth,p.framebufferHeight,{format:In,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function B(X){for(let re=0;re<X.removed.length;re++){let G=X.removed[re],ee=T.indexOf(G);ee>=0&&(T[ee]=null,E[ee].disconnect(G))}for(let re=0;re<X.added.length;re++){let G=X.added[re],ee=T.indexOf(G);if(ee===-1){for(let le=0;le<E.length;le++)if(le>=T.length){T.push(G),ee=le;break}else if(T[le]===null){T[le]=G,ee=le;break}if(ee===-1)break}let se=E[ee];se&&se.connect(G)}}function D(X,re){re===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(re.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let re=X.near,G=X.far;d.texture!==null&&(d.depthNear>0&&(re=d.depthNear),d.depthFar>0&&(G=d.depthFar)),S.near=L.near=w.near=re,S.far=L.far=w.far=G,(I!==S.near||F!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,F=S.far),S.layers.mask=X.layers.mask|6,w.layers.mask=S.layers.mask&-5,L.layers.mask=S.layers.mask&-3;let ee=X.parent,se=S.cameras;D(S,ee);for(let le=0;le<se.length;le++)D(se[le],ee);S.projectionMatrix.copy(w.projectionMatrix),S.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),J(X,S,ee)};function J(X,re,G){G===null?X.matrix.copy(re.matrixWorld):(X.matrix.copy(G.matrixWorld),X.matrix.invert(),X.matrix.multiply(re.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Vl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(S)},this.getCameraTexture=function(X){return m[X]};let N=null;function ne(X,re){if(u=re.getViewerPose(c||a),h=re,u!==null){let G=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ee=!1;G.length!==S.cameras.length&&(S.cameras.length=0,ee=!0);for(let de=0;de<G.length;de++){let U=G[de],K=null;if(p!==null)K=p.getViewport(U);else{let H=g.getViewSubImage(f,U);K=H.viewport,de===0&&(e.setRenderTargetTextures(M,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(M))}let V=A[de];V===void 0&&(V=new Xn,V.layers.enable(de),V.viewport=new je,A[de]=V),V.matrix.fromArray(U.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(U.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(K.x,K.y,K.width,K.height),de===0&&(S.matrix.copy(V.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ee===!0&&S.cameras.push(V)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){g=n.getBinding();let de=g.getDepthInformation(G[0]);de&&de.isValid&&de.texture&&d.init(de,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),g=n.getBinding();for(let de=0;de<G.length;de++){let U=G[de].camera;if(U){let K=m[U];K||(K=new Ki,m[U]=K);let V=g.getCameraImage(U);K.sourceTexture=V}}}}for(let G=0;G<E.length;G++){let ee=T[G],se=E[G];ee!==null&&se!==void 0&&se.update(ee,re,c||a)}N&&N(X,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),h=null}let $=new gm;$.setAnimationLoop(ne),this.setAnimationLoop=function(X){N=X},this.dispose=function(){}}},GM=new $e,Tm=new mt;Tm.set(-1,0,0,0,1,0,0,0,1);function WM(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,sf(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,y,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),g(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),h(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),x(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,y,b):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Zn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Zn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let y=e.get(m),b=y.envMap,M=y.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Tm),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,y,b){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*y,d.scale.value=b*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function g(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,y){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function h(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){let y=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qM(i,e,t,n){let s={},r={};function a(y,b){let M=b.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,b){let M=s[y.id];M===void 0&&(h(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",d));let E=b.program;n.updateUBOMapping(y,E);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let b=i.createBuffer(),M=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],M=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,v=M.length;T<v;T++){let _=M[T];if(Array.isArray(_))for(let R=0,w=_.length;R<w;R++)u(_[R],T,R,E);else u(_,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,b,M,E){if(f(y,b,M,E)===!0){let T=y.__offset,v=y.value;if(Array.isArray(v)){let _=0;for(let R=0;R<v.length;R++){let w=v[R],L=x(w,!0);g(w,y.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else g(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function g(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function f(y,b,M,E){let T=y.value,v=b+"_"+M;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);let _=E[v],R=!1;for(let w=0;w<T.length;w++)p(T[w],_,w)===!0&&(R=!0);return R}return p(T,E,v)}function p(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let E=b[M];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function h(y){let b=y.uniforms,M=0,E=16;for(let v=0,_=b.length;v<_;v++){let R=Array.isArray(b[v])?b[v]:[b[v]];for(let w=0,L=R.length;w<L;w++){let A=R[w],S=Array.isArray(A.value)?A.value:[A.value],I=Array.isArray(b[v])||Array.isArray(A.value),F=M;for(let O=0,B=S.length;O<B;O++){let D=S[O],J=x(D,I),N=M%E,ne=N%J.boundary,$=N+ne;M+=ne,$!==0&&E-$<J.storage&&(M+=E-$),O===0&&(F=M),M+=J.storage}let z=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new z((M-F)/Float32Array.BYTES_PER_ELEMENT),A.__offset=F}}let T=M%E;return T>0&&(M+=E-T),y.__size=M,y.__cache={},this}function x(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(y){let b=y.target;b.removeEventListener("dispose",d),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var XM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function YM(){return Qi===null&&(Qi=new mn(XM,16,16,Hn,sn),Qi.name="DFG_LUT",Qi.minFilter=Ct,Qi.magFilter=Ct,Qi.wrapS=Gi,Qi.wrapT=Gi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var ou=class{constructor(e={}){let{canvas:t=kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:p=xn}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let x=p,d=new Set([Tr,Sc,wc]),m=new Set([xn,Di,xa,Er,Mc,bc]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,v=[],_=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,A=null,S=null,I=null,F=null;this._outputColorSpace=ri;let z=0,O=0,B=null,D=-1,J=null,N=new je,ne=new je,$=null,X=new Pt(0),re=0,G=t.width,ee=t.height,se=1,le=null,ye=null,de=new je(0,0,G,ee),U=new je(0,0,G,ee),K=!1,V=new _r,H=new Yl,Y=!1,j=!1,te=new $e,fe=new Z,Me=new je,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Be(){return B===null?se:1}let q=n;function Xe(P,Q){return t.getContext(P,Q)}let Te,qe,Ae,at,Oe,He,k,C,ie,pe,ge,Le,Pe,ve,xe,ke,Ke,W,ae,me,Re,Fe,Ee;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ze,!1),q===null){let Q="webgl2";if(q=Xe(Q,P),q===null)throw Xe(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(P){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),ut("WebGLRenderer: "+P.message),P}function Ne(){Te=new s_(q),Te.init(),Re=new zM(q,Te),qe=new Yy(q,Te,e,Re),Ae=new OM(q,Te),qe.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),S=q.createFramebuffer(),I=q.createFramebuffer(),F=q.createFramebuffer(),at=new o_(q),Oe=new SM,He=new BM(q,Te,Ae,Oe,qe,Re,at),k=new i_(w),C=new ax(q),Fe=new qy(q,C),ie=new r_(q,C,at,Fe),pe=new c_(q,ie,C,Fe,at),W=new l_(q,qe,He),xe=new Zy(Oe),ge=new wM(w,k,Te,qe,Fe,xe),Le=new WM(w,Oe),Pe=new TM,ve=new IM(Te),Ke=new Wy(w,k,Ae,pe,h,l),ke=new kM(w,pe,qe),Ee=new qM(q,at,qe,Ae),ae=new Xy(q,Te,at),me=new a_(q,Te,at),at.programs=ge.programs,w.capabilities=qe,w.extensions=Te,w.properties=Oe,w.renderLists=Pe,w.shadowMap=ke,w.state=Ae,w.info=at}x!==xn&&(R=new h_(x,t.width,t.height,o,s,r));let be=new xf(w,q);this.xr=be,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let P=Te.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Te.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(P){P===void 0||P===se||(se=P,this.setSize(G,ee,!1))},this.getSize=function(P){return P.set(G,ee)},this.setSize=function(P,Q,he=!0){if(be.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}G=P,ee=Q,t.width=Math.floor(P*se),t.height=Math.floor(Q*se),he===!0&&(t.style.width=P+"px",t.style.height=Q+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(G*se,ee*se).floor()},this.setDrawingBufferSize=function(P,Q,he){G=P,ee=Q,se=he,t.width=Math.floor(P*he),t.height=Math.floor(Q*he),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,P,Q)},this.setEffects=function(P){if(x===xn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Q=0;Q<P.length;Q++)if(P[Q].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(N)},this.getViewport=function(P){return P.copy(de)},this.setViewport=function(P,Q,he,oe){P.isVector4?de.set(P.x,P.y,P.z,P.w):de.set(P,Q,he,oe),Ae.viewport(N.copy(de).multiplyScalar(Be()).round())},this.getScissor=function(P){return P.copy(U)},this.setScissor=function(P,Q,he,oe){P.isVector4?U.set(P.x,P.y,P.z,P.w):U.set(P,Q,he,oe),Ae.scissor(ne.copy(U).multiplyScalar(Be()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(P){Ae.setScissorTest(K=P)},this.setOpaqueSort=function(P){le=P},this.setTransparentSort=function(P){ye=P},this.getClearColor=function(P){return P.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(P=!0,Q=!0,he=!0){let oe=0;if(P){let ce=!1;if(B!==null){let Ge=B.texture.format;ce=d.has(Ge)}if(ce){let Ge=B.texture.type,et=m.has(Ge),We=Ke.getClearColor(),Ze=Ke.getClearAlpha(),st=We.r,ft=We.g,Rt=We.b;et?(y[0]=st,y[1]=ft,y[2]=Rt,y[3]=Ze,q.clearBufferuiv(q.COLOR,0,y)):(b[0]=st,b[1]=ft,b[2]=Rt,b[3]=Ze,q.clearBufferiv(q.COLOR,0,b))}else oe|=q.COLOR_BUFFER_BIT}Q&&(oe|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(oe|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&q.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),A=P},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),R!==null&&R.dispose(),Ke.dispose(),Pe.dispose(),ve.dispose(),He.dispose(),Oe.dispose(),k.dispose(),pe.dispose(),ie.dispose(),Fe.dispose(),Ee.dispose(),ge.dispose(),be.dispose(),be.removeEventListener("sessionstart",Pn),be.removeEventListener("sessionend",lr),Bi.stop()};function it(P){P.preventDefault(),ef("WebGLRenderer: Context Lost."),L=!0}function De(){ef("WebGLRenderer: Context Restored."),L=!1;let P=at.autoReset,Q=ke.enabled,he=ke.autoUpdate,oe=ke.needsUpdate,ce=ke.type;Ne(),at.autoReset=P,ke.enabled=Q,ke.autoUpdate=he,ke.needsUpdate=oe,ke.type=ce}function ze(P){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Qe(P){let Q=P.target;Q.removeEventListener("dispose",Qe),Lt(Q)}function Lt(P){Nn(P),Oe.remove(P)}function Nn(P){let Q=Oe.get(P).programs;Q!==void 0&&(Q.forEach(function(he){ge.releaseProgram(he)}),(P.isShaderMaterial||P.isNodeMaterial)&&ge.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,he,oe,ce,Ge){Q===null&&(Q=_e);let et=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,We=Ve(P,Q,he,oe,ce);Ae.setMaterial(oe,et);let Ze=he.index,st=1;if(oe.wireframe===!0){if(Ze=ie.getWireframeAttribute(he),Ze===void 0)return;st=2}let ft=he.drawRange,Rt=he.attributes.position,nt=ft.start*st,Et=(ft.start+ft.count)*st;Ge!==null&&(nt=Math.max(nt,Ge.start*st),Et=Math.min(Et,(Ge.start+Ge.count)*st)),Ze!==null?(nt=Math.max(nt,0),Et=Math.min(Et,Ze.count)):Rt!=null&&(nt=Math.max(nt,0),Et=Math.min(Et,Rt.count));let fn=Et-nt;if(fn<0||fn===1/0)return;Fe.setup(ce,oe,We,he,Ze);let Jt,Yt=ae;if(Ze!==null&&(Jt=C.get(Ze),Yt=me,Yt.setIndex(Jt)),ce.isMesh)oe.wireframe===!0?(Ae.setLineWidth(oe.wireframeLinewidth*Be()),Yt.setMode(q.LINES)):Yt.setMode(q.TRIANGLES);else if(ce.isLine){let Un=oe.linewidth;Un===void 0&&(Un=1),Ae.setLineWidth(Un*Be()),ce.isLineSegments?Yt.setMode(q.LINES):ce.isLineLoop?Yt.setMode(q.LINE_LOOP):Yt.setMode(q.LINE_STRIP)}else ce.isPoints?Yt.setMode(q.POINTS):ce.isSprite&&Yt.setMode(q.TRIANGLES);if(ce.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Yt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Un=ce._multiDrawStarts,tt=ce._multiDrawCounts,qn=ce._multiDrawCount,Ot=Ze?C.get(Ze).bytesPerElement:1,ur=Oe.get(oe).currentProgram.getUniforms();for(let kn=0;kn<qn;kn++)ur.setValue(q,"_gl_DrawID",kn),Yt.render(Un[kn]/Ot,tt[kn])}else if(ce.isInstancedMesh)Yt.renderInstances(nt,fn,ce.count);else if(he.isInstancedBufferGeometry){let Un=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,tt=Math.min(he.instanceCount,Un);Yt.renderInstances(nt,fn,tt)}else Yt.render(nt,fn)};function Fs(P,Q,he,oe){A!==null&&P.isNodeMaterial&&A.setObject(oe,P),Y===!0&&xe.setState(P,he,!1),P.transparent===!0&&P.side===Vt&&P.forceSinglePass===!1?(P.side=Zn,P.needsUpdate=!0,Ds(P,Q,oe),P.side=Ji,P.needsUpdate=!0,Ds(P,Q,oe),P.side=Vt):Ds(P,Q,oe)}this.compile=function(P,Q,he=null){he===null&&(he=P),A!==null&&A.renderStart(P,Q,he),T=ve.get(he),T.init(Q),_.push(T),he.traverseVisible(function(ce){ce.isLight&&ce.layers.test(Q.layers)&&(T.pushLight(ce),ce.castShadow&&T.pushShadow(ce))}),P!==he&&P.traverseVisible(function(ce){ce.isLight&&ce.layers.test(Q.layers)&&(T.pushLight(ce),ce.castShadow&&T.pushShadow(ce))}),T.setupLights(),A!==null&&A.updateLights(T.state.lightsArray),j=this.localClippingEnabled,Y=xe.init(this.clippingPlanes,j),Y===!0&&xe.setGlobalState(this.clippingPlanes,Q),A!==null&&ke.render(T.state.shadowsArray,he,Q);let oe=new Set;return P.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Ge=ce.material;if(Ge)if(Array.isArray(Ge))for(let et=0;et<Ge.length;et++){let We=Ge[et];Fs(We,he,Q,ce),oe.add(We)}else Fs(Ge,he,Q,ce),oe.add(Ge)}),T=_.pop(),A!==null&&A.renderEnd(),oe},this.compileAsync=function(P,Q,he=null){let oe=this.compile(P,Q,he);return new Promise(ce=>{function Ge(){if(oe.forEach(function(et){let Ze=Oe.get(et).currentProgram;(Ze===void 0||Ze.isReady())&&oe.delete(et)}),oe.size===0){ce(P);return}setTimeout(Ge,10)}Te.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let Hr=null;function Wn(P){Hr&&Hr(P)}function Pn(){Bi.stop()}function lr(){Bi.start()}let Bi=new gm;Bi.setAnimationLoop(Wn),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(P){Hr=P,be.setAnimationLoop(P),P===null?Bi.stop():Bi.start()},be.addEventListener("sessionstart",Pn),be.addEventListener("sessionend",lr),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;A!==null&&A.renderStart(P,Q);let he=be.enabled===!0&&be.isPresenting===!0,oe=R!==null&&(B===null||he)&&R.begin(w,B);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(Q),Q=be.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,Q,B),T=ve.get(P,_.length),T.init(Q),T.state.textureUnits=He.getTextureUnits(),_.push(T),te.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?H.setFromArrayCamera(Q):V.setFromProjectionMatrix(te,mi,Q.reversedDepth),j=this.localClippingEnabled,Y=xe.init(this.clippingPlanes,j),E=Pe.get(P,v.length),E.init(),v.push(E),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let et=w.xr.getDepthSensingMesh();et!==null&&Vr(et,Q,-1/0,w.sortObjects)}Vr(P,Q,0,w.sortObjects),E.finish(),A!==null&&A.updateLights(T.state.lightsArray),w.sortObjects===!0&&E.sort(le,ye),Se=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Se&&Ke.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),Y===!0&&xe.beginShadows();let ce=T.state.shadowsArray;if(ke.render(ce,P,Q),Y===!0&&xe.endShadows(),(oe&&R.hasRenderPass())===!1){let et=E.opaque,We=E.transmissive;if(T.setupLights(),Q.isArrayCamera){let Ze=Q.cameras;if(We.length>0)for(let st=0,ft=Ze.length;st<ft;st++){let Rt=Ze[st];Na(et,We,P,Rt)}Se&&Ke.render(P);for(let st=0,ft=Ze.length;st<ft;st++){let Rt=Ze[st];Da(E,P,Rt,Rt.viewport)}}else We.length>0&&Na(et,We,P,Q),Se&&Ke.render(P),Da(E,P,Q)}B!==null&&O===0&&(He.updateMultisampleRenderTarget(B),He.updateRenderTargetMipmap(B)),oe&&R.end(w),P.isScene===!0&&P.onAfterRender(w,P,Q),Fe.resetDefaultState(),D=-1,J=null,_.pop(),_.length>0?(T=_[_.length-1],He.setTextureUnits(T.state.textureUnits),Y===!0&&xe.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,A!==null&&A.renderEnd()};function Vr(P,Q,he,oe){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)he=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){let et=Q.isArrayCamera?H:V;if(!P.frustumCulled||P.intersectsFrustum(et)){oe&&Me.setFromMatrixPosition(P.matrixWorld).applyMatrix4(te);let We=pe.update(P),Ze=P.material;Ze.visible&&E.push(P,We,Ze,he,Me.z,null,Q)}}else if(P.isMesh||P.isLine||P.isPoints){let et=Q.isArrayCamera?H:V;if(!P.frustumCulled||P.intersectsFrustum(et)){let We=pe.update(P),Ze=P.material;if(oe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Me.copy(P.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Me.copy(We.boundingSphere.center)),Me.applyMatrix4(P.matrixWorld).applyMatrix4(te)),Array.isArray(Ze)){let st=We.groups;for(let ft=0,Rt=st.length;ft<Rt;ft++){let nt=st[ft],Et=Ze[nt.materialIndex];Et&&Et.visible&&E.push(P,We,Et,he,Me.z,nt,Q)}}else Ze.visible&&E.push(P,We,Ze,he,Me.z,null,Q)}}}let Ge=P.children;for(let et=0,We=Ge.length;et<We;et++)Vr(Ge[et],Q,he,oe)}function Da(P,Q,he,oe){let{opaque:ce,transmissive:Ge,transparent:et}=P;T.setupLightsView(he),Y===!0&&xe.setGlobalState(w.clippingPlanes,he),oe&&Ae.viewport(N.copy(oe)),ce.length>0&&cr(ce,Q,he),Ge.length>0&&cr(Ge,Q,he),et.length>0&&cr(et,Q,he),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Na(P,Q,he,oe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[oe.id]===void 0){let nt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[oe.id]=new Ht(1,1,{generateMipmaps:!0,type:nt?sn:xn,minFilter:Rn,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let Ge=T.state.transmissionRenderTarget[oe.id],et=oe.viewport||N;Ge.setSize(et.z*w.transmissionResolutionScale,et.w*w.transmissionResolutionScale);let We=w.getRenderTarget(),Ze=w.getActiveCubeFace(),st=w.getActiveMipmapLevel();w.setRenderTarget(Ge),w.getClearColor(X),re=w.getClearAlpha(),re<1&&w.setClearColor(16777215,.5),w.clear(),Se&&Ke.render(he);let ft=w.toneMapping;w.toneMapping=gi;let Rt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),T.setupLightsView(oe),Y===!0&&xe.setGlobalState(w.clippingPlanes,oe),cr(P,he,oe),He.updateMultisampleRenderTarget(Ge),He.updateRenderTargetMipmap(Ge),Te.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Et=0,fn=Q.length;Et<fn;Et++){let Jt=Q[Et],{object:Yt,geometry:Un,material:tt,group:qn}=Jt;if(tt.side===Vt&&Yt.layers.test(oe.layers)){let Ot=tt.side;tt.side=Zn,tt.needsUpdate=!0,Ua(Yt,he,oe,Un,tt,qn),tt.side=Ot,tt.needsUpdate=!0,nt=!0}}nt===!0&&(He.updateMultisampleRenderTarget(Ge),He.updateRenderTargetMipmap(Ge))}w.setRenderTarget(We,Ze,st),w.setClearColor(X,re),Rt!==void 0&&(oe.viewport=Rt),w.toneMapping=ft}function cr(P,Q,he){let oe=Q.isScene===!0?Q.overrideMaterial:null;for(let ce=0,Ge=P.length;ce<Ge;ce++){let et=P[ce],{object:We,geometry:Ze,group:st}=et,ft=et.material;ft.allowOverride===!0&&oe!==null&&(ft=oe),We.layers.test(he.layers)&&Ua(We,Q,he,Ze,ft,st)}}function Ua(P,Q,he,oe,ce,Ge){A!==null&&ce.isNodeMaterial&&A.setObject(P,ce),P.onBeforeRender(w,Q,he,oe,ce,Ge),P.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ce.onBeforeRender(w,Q,he,oe,P,Ge),ce.transparent===!0&&ce.side===Vt&&ce.forceSinglePass===!1?(ce.side=Zn,ce.needsUpdate=!0,w.renderBufferDirect(he,Q,oe,ce,P,Ge),ce.side=Ji,ce.needsUpdate=!0,w.renderBufferDirect(he,Q,oe,ce,P,Ge),ce.side=Vt):w.renderBufferDirect(he,Q,oe,ce,P,Ge),P.onAfterRender(w,Q,he,oe,ce,Ge)}function Gr(P){let Q=0;for(let he of P)he.texture!==null&&Q++;return Q}function Ds(P,Q,he){Q.isScene!==!0&&(Q=_e);let oe=Oe.get(P),ce=T.state.lights,Ge=T.state.shadowsArray,et=ce.state.version,We=ge.getParameters(P,ce.state,Ge,Q,he,T.state.lightProbeGridArray),Ze=ge.getProgramCacheKey(We),st=oe.programs;oe.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Q.environment:null,oe.fog=Q.fog;let ft=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;oe.envMap=k.get(P.envMap||oe.environment,ft),oe.envMapRotation=oe.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,st===void 0&&(P.addEventListener("dispose",Qe),st=new Map,oe.programs=st,oe.programVariants=new Map);let Rt=st.get(Ze);if(Rt!==void 0){if(oe.currentProgram===Rt&&oe.lightsStateVersion===et)return Oa(P,We),Rt}else We.uniforms=ge.getUniforms(P),A!==null&&P.isNodeMaterial&&A.build(P,he,We),P.onBeforeCompile(We,w),Rt=ge.acquireProgram(We,Ze),st.set(Ze,Rt),oe.uniforms=We.uniforms;let nt=oe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(nt.clippingPlanes=xe.uniform),Oa(P,We),oe.needsLights=Xt(P),oe.lightsStateVersion=et,oe.needsLights&&(nt.ambientLightColor.value=ce.state.ambient,nt.sunLights.value=ce.state.sun,nt.sunLightShadows.value=ce.state.sunShadow,nt.directionalLights.value=ce.state.directional,nt.directionalLightShadows.value=ce.state.directionalShadow,nt.spotLights.value=ce.state.spot,nt.spotLightShadows.value=ce.state.spotShadow,nt.rectAreaLights.value=ce.state.rectArea,nt.ltc_1.value=ce.state.rectAreaLTC1,nt.ltc_2.value=ce.state.rectAreaLTC2,nt.pointLights.value=ce.state.point,nt.pointLightShadows.value=ce.state.pointShadow,nt.hemisphereLights.value=ce.state.hemi,nt.sunShadowMatrix.value=ce.state.sunShadowMatrix,nt.sunShadowCascade.value=ce.state.sunShadowCascade,nt.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,nt.spotLightMatrix.value=ce.state.spotLightMatrix,nt.spotLightMap.value=ce.state.spotLightMap,nt.pointShadowMatrix.value=ce.state.pointShadowMatrix),oe.numLightProbeGrids=Gr(T.state.lightProbeGridArray),oe.currentProgram=Rt,oe.uniformsList=null,Rt}function Zu(P,Q,he,oe,ce){let Ge=Oe.get(P),et=Ge.currentProgram.id+","+oe+","+ce,We=Ge.programVariants.get(et);return We===void 0?(We=Ds(P,Q,he),Ge.programVariants.set(et,We)):(Ge.currentProgram=We,Ge.uniformsList=null,Ge.outputColorSpace=oe,Ge.toneMapping=ce),We}function ka(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=_a.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function Oa(P,Q){let he=Oe.get(P);he.outputColorSpace=Q.outputColorSpace,he.batching=Q.batching,he.batchingColor=Q.batchingColor,he.instancing=Q.instancing,he.instancingColor=Q.instancingColor,he.instancingMorph=Q.instancingMorph,he.skinning=Q.skinning,he.morphTargets=Q.morphTargets,he.morphNormals=Q.morphNormals,he.morphColors=Q.morphColors,he.morphTargetsCount=Q.morphTargetsCount,he.numClippingPlanes=Q.numClippingPlanes,he.numIntersection=Q.numClipIntersection,he.vertexAlphas=Q.vertexAlphas,he.vertexTangents=Q.vertexTangents,he.toneMapping=Q.toneMapping}function Ve(P,Q,he,oe,ce){Q.isScene!==!0&&(Q=_e),He.resetTextureUnits();let Ge=Q.fog,et=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?Q.environment:null,We=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Tt.workingColorSpace,Ze=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,st=k.get(oe.envMap||et,Ze),ft=oe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,Rt=!!he.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),nt=!!he.morphAttributes.position,Et=!!he.morphAttributes.normal,fn=!!he.morphAttributes.color,Jt=gi;oe.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Jt=w.toneMapping);let Yt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Un=Yt!==void 0?Yt.length:0,tt=Oe.get(oe),qn=T.state.lights;if(Y===!0&&(j===!0||P!==J)){let en=P===J&&oe.id===D;xe.setState(oe,P,en)}let Ot=!1,ur=!1;oe.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==qn.state.version||ce.isBatchedMesh&&tt.batching===!1||!ce.isBatchedMesh&&tt.batching===!0||ce.isBatchedMesh&&tt.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&tt.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&tt.instancing===!1||!ce.isInstancedMesh&&tt.instancing===!0||ce.isSkinnedMesh&&tt.skinning===!1||!ce.isSkinnedMesh&&tt.skinning===!0||ce.isInstancedMesh&&tt.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&tt.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&tt.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&tt.instancingMorph===!1&&ce.morphTexture!==null||tt.envMap!==st||oe.fog===!0&&tt.fog!==Ge||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==xe.numPlanes||tt.numIntersection!==xe.numIntersection)||tt.vertexAlphas!==ft||tt.vertexTangents!==Rt||tt.morphTargets!==nt||tt.morphNormals!==Et||tt.morphColors!==fn||tt.morphTargetsCount!==Un||tt.numLightProbeGrids!==Gr(T.state.lightProbeGridArray)?Ot=!0:(tt.outputColorSpace!==We||tt.toneMapping!==Jt)&&(ur=!0):(Ot=!0,tt.__version=oe.version);let kn=tt.currentProgram;(Ot===!0||ur===!0)&&(kn=ur===!0?Zu(oe,Q,ce,We,Jt):Ds(oe,Q,ce),A&&oe.isNodeMaterial&&A.onUpdateProgram(oe,kn,tt));let tl=!1,Ns=!1,hr=!1,Dt=kn.getUniforms(),An=tt.uniforms;if(Ae.useProgram(kn.program)&&(tl=!0,Ns=!0,hr=!0),oe.id!==D&&(D=oe.id,Ns=!0),tl||J!==P){Ae.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Dt.setValue(q,"projectionMatrix",P.projectionMatrix),Dt.setValue(q,"viewMatrix",P.matrixWorldInverse);let Mn=Dt.map.cameraPosition;Mn!==void 0&&Mn.setValue(q,fe.setFromMatrixPosition(P.matrixWorld)),qe.logarithmicDepthBuffer&&Dt.setValue(q,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Dt.setValue(q,"isOrthographic",P.isOrthographicCamera===!0),J!==P&&(J=P,Ns=!0,hr=!0)}if(tt.needsLights&&(qn.state.sunShadowMap.length>0&&Dt.setValue(q,"sunShadowMap",qn.state.sunShadowMap,He),qn.state.directionalShadowMap.length>0&&Dt.setValue(q,"directionalShadowMap",qn.state.directionalShadowMap,He),qn.state.spotShadowMap.length>0&&Dt.setValue(q,"spotShadowMap",qn.state.spotShadowMap,He),qn.state.pointShadowMap.length>0&&Dt.setValue(q,"pointShadowMap",qn.state.pointShadowMap,He)),ce.isSkinnedMesh){Dt.setOptional(q,ce,"bindMatrix"),Dt.setOptional(q,ce,"bindMatrixInverse");let en=ce.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Dt.setValue(q,"boneTexture",en.boneTexture,He))}ce.isBatchedMesh&&(Dt.setOptional(q,ce,"batchingTexture"),Dt.setValue(q,"batchingTexture",ce._matricesTexture,He),Dt.setOptional(q,ce,"batchingIdTexture"),Dt.setValue(q,"batchingIdTexture",ce._indirectTexture,He),Dt.setOptional(q,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Dt.setValue(q,"batchingColorTexture",ce._colorsTexture,He));let Ei=he.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&W.update(ce,he,kn),(Ns||tt.receiveShadow!==ce.receiveShadow)&&(tt.receiveShadow=ce.receiveShadow,Dt.setValue(q,"receiveShadow",ce.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&Q.environment!==null&&(An.envMapIntensity.value=Q.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=YM()),Ns){if(Dt.setValue(q,"toneMappingExposure",w.toneMappingExposure),tt.needsLights&&gt(An,hr),Ge&&oe.fog===!0&&Le.refreshFogUniforms(An,Ge),Le.refreshMaterialUniforms(An,oe,se,ee,T.state.transmissionRenderTarget[P.id]),tt.needsLights&&tt.numLightProbeGrids>0){let en=M,Mn=0;for(let zi of T.state.lightProbeGridArray)zi.texture!==null&&(en.textures[Mn]=zi.texture,en.min[Mn]=zi.boundingBox.min,en.max[Mn]=zi.boundingBox.max,en.resolution[Mn]=zi.resolution,en.intensity[Mn]=zi.intensity,Mn++);for(let zi in en)en[zi].length=Mn;An.probesSH.value=en.textures,An.probesMin.value=en.min,An.probesMax.value=en.max,An.probesResolution.value=en.resolution,An.probesIntensity.value=en.intensity}_a.upload(q,ka(tt),An,He)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(_a.upload(q,ka(tt),An,He),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Dt.setValue(q,"center",ce.center),Dt.setValue(q,"modelViewMatrix",ce.modelViewMatrix),Dt.setValue(q,"normalMatrix",ce.normalMatrix),Dt.setValue(q,"modelMatrix",ce.matrixWorld),oe.uniformsGroups!==void 0){let en=oe.uniformsGroups;for(let Mn=0,zi=en.length;Mn<zi;Mn++){let wd=en[Mn];Ee.update(wd,kn),Ee.bind(wd,kn)}}return kn}function gt(P,Q){P.ambientLightColor.needsUpdate=Q,P.sunLights.needsUpdate=Q,P.sunLightShadows.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function Xt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(P,Q,he){let oe=Oe.get(P);oe.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Oe.get(P.texture).__webglTexture=Q,Oe.get(P.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:he,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Q){let he=Oe.get(P);he.__webglFramebuffer=Q,he.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(P,Q=0,he=0){B=P,z=Q,O=he;let oe=null,ce=!1,Ge=!1;if(P){let We=Oe.get(P);if(We.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(q.FRAMEBUFFER,We.__webglFramebuffer),N.copy(P.viewport),ne.copy(P.scissor),$=P.scissorTest,Ae.viewport(N),Ae.scissor(ne),Ae.setScissorTest($),D=-1;return}else if(We.__webglFramebuffer===void 0)He.setupRenderTarget(P);else if(We.__hasExternalTextures)He.rebindTextures(P,Oe.get(P.texture).__webglTexture,Oe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ft=P.depthTexture;if(We.__boundDepthTexture!==ft){if(ft!==null&&Oe.has(ft)&&(P.width!==ft.image.width||P.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(P)}}let Ze=P.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ge=!0);let st=Oe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(st[Q])?oe=st[Q][he]:oe=st[Q],ce=!0):P.samples>0&&He.useMultisampledRTT(P)===!1?oe=Oe.get(P).__webglMultisampledFramebuffer:Array.isArray(st)?oe=st[he]:oe=st,N.copy(P.viewport),ne.copy(P.scissor),$=P.scissorTest}else N.copy(de).multiplyScalar(se).round(),ne.copy(U).multiplyScalar(se).round(),$=K;if(he!==0&&(oe=S),Ae.bindFramebuffer(q.FRAMEBUFFER,oe)&&Ae.drawBuffers(P,oe),Ae.viewport(N),Ae.scissor(ne),Ae.setScissorTest($),ce){let We=Oe.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Q,We.__webglTexture,he)}else if(Ge){let We=Q;for(let Ze=0;Ze<P.textures.length;Ze++){let st=Oe.get(P.textures[Ze]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ze,st.__webglTexture,he,We)}}else if(P!==null&&he!==0){let We=Oe.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,We.__webglTexture,he)}D=-1};function St(P){let Q=Oe.get(P);return(Q.__readFormat!==P.format||Q.__readType!==P.type)&&(Q.__readFormat=P.format,Q.__readType=P.type,Q.__formatReadable=qe.textureFormatReadable(P.format),Q.__typeReadable=qe.textureTypeReadable(P.type)),Q}this.readRenderTargetPixels=function(P,Q,he,oe,ce,Ge,et,We=0){if(!(P&&P.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=Oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&et!==void 0&&(Ze=Ze[et]),Array.isArray(Ze)&&(Ze=Ze[0]),Ze){let st=Ae.getBoundFramebuffer(q.READ_FRAMEBUFFER);Ae.bindFramebuffer(q.READ_FRAMEBUFFER,Ze);try{let ft=P.textures[We],Rt=ft.format,nt=ft.type;P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+We);let Et=St(ft);if(Et.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-oe&&he>=0&&he<=P.height-ce&&q.readPixels(Q,he,oe,ce,Re.convert(Rt),Re.convert(nt),Ge)}finally{Ae.bindFramebuffer(q.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(P,Q,he,oe,ce,Ge,et,We=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=Oe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&et!==void 0&&(Ze=Ze[et]),Array.isArray(Ze)&&(Ze=Ze[0]),Ze)if(Q>=0&&Q<=P.width-oe&&he>=0&&he<=P.height-ce){let st=Ae.getBoundFramebuffer(q.READ_FRAMEBUFFER);Ae.bindFramebuffer(q.READ_FRAMEBUFFER,Ze);let ft=P.textures[We],Rt=ft.format,nt=ft.type;P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+We);let Et=St(ft);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fn=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,fn),q.bufferData(q.PIXEL_PACK_BUFFER,Ge.byteLength,q.STREAM_READ),q.readPixels(Q,he,oe,ce,Re.convert(Rt),Re.convert(nt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(q.READ_FRAMEBUFFER,st);let Jt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Bp(q,Jt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,fn),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ge),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(fn),q.deleteSync(Jt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Q=null,he=0){let oe=Math.pow(2,-he),ce=Math.floor(P.image.width*oe),Ge=Math.floor(P.image.height*oe),et=Q!==null?Q.x:0,We=Q!==null?Q.y:0;He.setTexture2D(P,0),Ae.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,he,0,0,et,We,ce,Ge),Ae.unbindTexture()},this.copyTextureToTexture=function(P,Q,he=null,oe=null,ce=0,Ge=0){let et,We,Ze,st,ft,Rt,nt,Et,fn,Jt=P.isCompressedTexture?P.mipmaps[Ge]:P.image;if(he!==null)et=he.max.x-he.min.x,We=he.max.y-he.min.y,Ze=he.isBox3?he.max.z-he.min.z:1,st=he.min.x,ft=he.min.y,Rt=he.isBox3?he.min.z:0;else{let Dt=Math.pow(2,-ce);et=Math.floor(P.width*Dt),We=Math.floor(P.height*Dt),P.isDataArrayTexture?Ze=Jt.depth:P.isData3DTexture?Ze=Math.floor(Jt.depth*Dt):Ze=1,st=0,ft=0,Rt=0}oe!==null?(nt=oe.x,Et=oe.y,fn=oe.z):(nt=0,Et=0,fn=0);let Yt=Re.convert(Q.format),Un=Re.convert(Q.type),tt;Q.isData3DTexture?(He.setTexture3D(Q,0),tt=q.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(He.setTexture2DArray(Q,0),tt=q.TEXTURE_2D_ARRAY):(He.setTexture2D(Q,0),tt=q.TEXTURE_2D),Ae.activeTexture(q.TEXTURE0),Ae.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Q.flipY),Ae.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),Ae.pixelStorei(q.UNPACK_ALIGNMENT,Q.unpackAlignment);let qn=Ae.getParameter(q.UNPACK_ROW_LENGTH),Ot=Ae.getParameter(q.UNPACK_IMAGE_HEIGHT),ur=Ae.getParameter(q.UNPACK_SKIP_PIXELS),kn=Ae.getParameter(q.UNPACK_SKIP_ROWS),tl=Ae.getParameter(q.UNPACK_SKIP_IMAGES);Ae.pixelStorei(q.UNPACK_ROW_LENGTH,Jt.width),Ae.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Jt.height),Ae.pixelStorei(q.UNPACK_SKIP_PIXELS,st),Ae.pixelStorei(q.UNPACK_SKIP_ROWS,ft),Ae.pixelStorei(q.UNPACK_SKIP_IMAGES,Rt);let Ns=P.isDataArrayTexture||P.isData3DTexture,hr=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isDepthTexture){let Dt=Oe.get(P),An=Oe.get(Q),Ei=Oe.get(Dt.__renderTarget),en=Oe.get(An.__renderTarget);Ae.bindFramebuffer(q.READ_FRAMEBUFFER,Ei.__webglFramebuffer),Ae.bindFramebuffer(q.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let Mn=0;Mn<Ze;Mn++)Ns&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Oe.get(P).__webglTexture,ce,Rt+Mn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Oe.get(Q).__webglTexture,Ge,fn+Mn)),q.blitFramebuffer(st,ft,st+et,ft+We,nt,Et,nt+et,Et+We,q.DEPTH_BUFFER_BIT,q.NEAREST);Ae.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ce!==0||P.isRenderTargetTexture||Oe.has(P)){let Dt=Oe.get(P),An=Oe.get(Q);Ae.bindFramebuffer(q.READ_FRAMEBUFFER,I),Ae.bindFramebuffer(q.DRAW_FRAMEBUFFER,F);for(let Ei=0;Ei<Ze;Ei++)Ns?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Dt.__webglTexture,ce,Rt+Ei):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Dt.__webglTexture,ce),hr?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,An.__webglTexture,Ge,fn+Ei):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,An.__webglTexture,Ge),ce!==0?q.blitFramebuffer(st,ft,st+et,ft+We,nt,Et,nt+et,Et+We,q.COLOR_BUFFER_BIT,q.NEAREST):hr?q.copyTexSubImage3D(tt,Ge,nt,Et,fn+Ei,st,ft,et,We):q.copyTexSubImage2D(tt,Ge,nt,Et,st,ft,et,We);Ae.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else hr?P.isDataTexture||P.isData3DTexture?q.texSubImage3D(tt,Ge,nt,Et,fn,et,We,Ze,Yt,Un,Jt.data):Q.isCompressedArrayTexture?q.compressedTexSubImage3D(tt,Ge,nt,Et,fn,Jt.width,Jt.height,Ze,Yt,Jt.data):q.texSubImage3D(tt,Ge,nt,Et,fn,et,We,Ze,Yt,Un,Jt):P.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ge,nt,Et,et,We,Yt,Un,Jt.data):P.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ge,nt,Et,Jt.width,Jt.height,Yt,Jt.data):q.texSubImage2D(q.TEXTURE_2D,Ge,nt,Et,et,We,Yt,Un,Jt);Ae.pixelStorei(q.UNPACK_ROW_LENGTH,qn),Ae.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ot),Ae.pixelStorei(q.UNPACK_SKIP_PIXELS,ur),Ae.pixelStorei(q.UNPACK_SKIP_ROWS,kn),Ae.pixelStorei(q.UNPACK_SKIP_IMAGES,tl),Ge===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&q.generateMipmap(tt),Ae.unbindTexture()},this.initRenderTarget=function(P){Oe.get(P).__webglFramebuffer===void 0&&He.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?He.setTextureCube(P,0):P.isData3DTexture?He.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?He.setTexture2DArray(P,0):He.setTexture2D(P,0),Ae.unbindTexture()},this.resetState=function(){z=0,O=0,B=null,Ae.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var yt=(i,e,t)=>new Z(i/255,e/255,t/255),Am={id:"no",dir:"no/",LIMIT:150,START:14,FINISH:1056,JOINS:[466.6,846.3],menu:[118,.9],view:[1100,1100,1e3],exposure:1,bloom:.035,knee:.86,grade:[1.07,.16,.2],PAL:[{top:yt(150,189,228),mid:yt(141,181,220),low:yt(182,204,228),cloud:yt(184,206,230),lit:yt(214,226,240),shade:yt(172,191,214),near:yt(168,191,219),sun:new Z(.45,.72,.28),cl:[.165,.035,.05,170],fog:1/11e3,drift:.16,hide:1,flakes:160,wind:3},{top:yt(163,185,214),mid:yt(172,193,220),low:yt(182,201,225),cloud:yt(178,198,224),lit:yt(217,230,244),shade:yt(168,187,213),near:yt(160,181,208),sun:new Z(-.25,.8,.3),cl:[.9,.3,.15,150],fog:1/13e3,drift:.42,hide:0,flakes:420,wind:6},{top:yt(127,153,178),mid:yt(130,157,182),low:yt(134,161,186),cloud:yt(130,157,182),lit:yt(168,190,211),shade:yt(144,169,194),near:yt(138,164,190),sun:new Z(-.15,.85,.35),cl:[.9,.3,.05,190],fog:1/11e3,drift:1,hide:0,flakes:1500,wind:12}],ASP:[[.315,.372,.437],[.33,.388,.452],[.325,.4,.462]],photos:["photo_1680_500.jpg","photo_1685_1180.jpg","photo_1692_250.jpg"],photoLimit:[1851,1330,1538],HOUSES:[[[190,52,-.5,.5,11,6,2.7,1],[206,60,-.5,.5,7,5,2.4,0],[430,-50,1.1,-.2,14,5,2.3,0],[560,-26,0,.15,11,6,2.6,1],[585,-36,0,.1,8,5,2.4,0],[640,24,0,-.2,10,6,2.6,0]],[[720,-120,0,.4,9,6,2.5,0]],[]],tongues:[[150,9,1,1.9],[214,10,-1,2.3],[286,9,1,2.2],[352,11,-1,2.7],[418,10,1,2.4],[520,12,-1,3],[572,11,1,2.6],[628,12,-1,2.6],[684,12,1,3],[738,11,-1,3.1],[790,12,1,2.8],[874,12,-1,3.3],[909,11,1,2.7],[944,12,-1,2.9],[978,11,1,3.2],[1010,11,-1,3],[1038,9,1,2.4],[1085,12,-1,2.6]],WARP:[null,null,{u0:260,c:2.9,w:45}],LIFT:[{net:.066,from:14,to:466.6,r0:200,r1:1700},{net:.076,from:466.6,to:846.3,r0:200,r1:1700},{net:.07,from:846.3,to:1056,r0:200,r1:1700}],wind:(i,e)=>{let t=e(800,880,i);return t+e(480,540,i)*(1-t)*.32},windPush:[.35,1.9],windDir:[.987,.159],snow:[.5,.11,.03,9],gustHud:i=>i>800,snowy:(i,e)=>.35+.6*e(500,1e3,i),ghost:[.12,.42,1.9,1],cam:[.17,.13,55]},ZM={id:"iz",lit:!0,dir:"iz/",LIMIT:240,START:14,FINISH:1886,JOINS:[],menu:[64,.9],roadFile:"webp",view:[1700],exposure:.576,bloom:.05,knee:.9,grade:[1,0,.07],ootf:-.143,PAL:[{top:yt(96,142,196),mid:yt(150,178,206),low:yt(214,208,190),cloud:yt(205,200,186),lit:yt(226,220,204),shade:yt(120,150,190),near:yt(188,196,206),sun:new Z(.159,.082,-.984),cl:[.2,.05,.05,170],fog:1/28e4,drift:1,hide:0,flakes:260,wind:11}],ASP:[[.36,.37,.39]],sunC:[4.5,3.75,1.9],skyC:[.109,.2235,.362],photos:[],HOUSES:[[]],tongues:[],WARP:[null],LIFT:[{net:[[14,.068],[520,.06],[950,.082],[1400,.07],[1886,.084]],r0:240,r1:2600}],wind:(i,e)=>.55+.25*e(250,420,i)-.3*e(1180,1300,i)+.5*e(1480,1640,i),windPush:[.5,2.1],windDir:[.375,.927],snow:[.62,.13,.012,10],gustHud:()=>!0,snowy:()=>.25,ghost:[.12,.42,1.9,1],cam:[.45,.36,60]},KM={id:"h3",lit:!0,dir:"h3/",LIMIT:240,START:14,FINISH:1824,JOINS:[],menu:[1330,.9],roadFile:"webp",view:[1e3],far:24e3,exposure:.576,bloom:.03,knee:.9,grade:[1,0,.07],ootf:-.143,PAL:[{top:yt(120,160,205),mid:yt(160,182,206),low:yt(178,194,208),cloud:yt(200,206,212),lit:yt(236,236,226),shade:yt(140,160,185),near:yt(208,212,212),sun:new Z(.94,.215,.266),cl:[.2,.05,.05,170],fog:1/6e4,drift:.3,hide:0,flakes:40,wind:5}],ASP:[[.36,.37,.39]],sunC:[3,2.9,2.05],skyC:[.36,.42,.42],photos:[],HOUSES:[[]],tongues:[[120,10,1,3.3],[196,11,-1,3.2],[262,10,1,3.6],[345,12,-1,3.6],[398,10,1,3.2],[470,12,1,3.9],[540,11,-1,3.7],[596,10,1,3.4],[668,13,-1,4.2],[742,11,1,3.8],[800,11,-1,3.5],[866,12,1,4.1],[938,12,-1,4],[1e3,10,1,3.5],[1066,12,-1,4.1],[1130,11,1,3.9],[1205,12,-1,4.2],[1262,10,1,3.7],[1338,12,-1,4],[1404,11,1,4],[1476,12,1,3.7],[1540,12,-1,4.2],[1612,11,1,4],[1680,12,-1,4],[1746,11,1,3.9],[1786,9,-1,3.2]],WARP:[null],LIFT:[{net:[[14,.072],[600,.062],[1150,.082],[1824,.07]],r0:330,r1:2400,sea:[2.5,15]}],wind:(i,e)=>.12+.3*e(420,620,i)-.15*e(1250,1500,i),windPush:[.3,1.3],windDir:[.45,.893],snow:[.5,.08,.01,7],gustHud:()=>!1,snowy:()=>.06,ghost:[.12,.42,1.9,1],cam:[.45,.36,60]},uu={id:"fv",key:"h4",dir:"fv/",LIMIT:600,START:2132,FINISH:7040,JOINS:[],menu:[4640,.6],view:[1],far:3e4,exposure:1,bloom:.045,knee:.82,grade:[1.04,.14,.22],PAL:[{top:yt(132,170,214),mid:yt(186,205,228),low:yt(226,231,236),cloud:yt(238,240,242),lit:yt(236,238,240),shade:yt(176,188,204),near:yt(196,202,210),sun:new Z(.35,.8,-.3),cl:[.74,.3,.16,150],fog:1/26e3,drift:0,hide:0,flakes:0,wind:2}],ASP:[[.31,.315,.325]],photos:[],HOUSES:[[]],tongues:[],WARP:[null],wind:()=>0,windPush:[0,0],windDir:[.987,.159],snow:[0,.1,0,5],gustHud:()=>!1,snowy:()=>0,ghost:[.12,.42,1.9,1],cam:[.45,.36,58],shutter:1/240,ghostRate:5,hold:[8.4,3],placeAt:[0,105,2369,2625,3226,4564,4662,4926,5170,5574,6319,7001],placeName:"fvA fv0 fvB fv1 fvC fv1 fvD fv1 fvB fv2 fvE fv3".split(" "),place:i=>{let e=0;for(;e<uu.placeAt.length-1&&i>=uu.placeAt[e+1];)e++;return uu.placeName[e]}},Ks={no:Am,iz:ZM,h3:KM,fv:uu},Do=new URLSearchParams(location.search).get("h"),we=Ks[Do]||Am,Fn=!!we.lit,Rr=we.id==="iz",ln=we.id==="h3",xi=we.id==="fv",Ni=we.key||we.id;var Ie=(i,e,t)=>Math.min(Math.max(i,e),t),Nt=(i,e,t)=>i+(e-i)*t,Je=(i,e,t)=>(t=Ie((t-i)/(e-i),0,1),t*t*(3-2*t));var bt={get(i){try{return localStorage.getItem("karliyol."+i)}catch{return null}},set(i,e){try{localStorage.setItem("karliyol."+i,String(e))}catch{}}};var Rm=new URLSearchParams(location.search).get("tel"),ts=document.documentElement,qt=Rm?Rm==="1":matchMedia("(hover:none) and (pointer:coarse)").matches,En=qt?{dpr:2.2,px:24e5,aniso:4,fog:5,grid:1.6,shadow:512,stone:1024,crust:2048}:{dpr:99,px:3840*2400,aniso:16,fog:12,grid:1,shadow:1024,stone:2048,crust:2048},hu=i=>ts.classList.toggle("touch",i),No=()=>ts.classList.contains("touch");hu(qt);qt&&document.querySelector("meta[name=theme-color]")?.setAttribute("content","#16222e");var fu=()=>ts.classList.contains("flip");function Cm(i=!fu()){ts.classList.toggle("flip",i),bt.set("ters",i?1:0)}ts.classList.toggle("flip",bt.get("ters")==="1");var yf=matchMedia("(orientation:portrait)"),du=()=>yf.matches&&No(),Lm=(()=>{try{return new URLSearchParams(location.search).has("olc")&&sessionStorage.setItem("karliyol.olc","1"),sessionStorage.getItem("karliyol.olc")==="1"}catch{return!1}})(),Pm=matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches||navigator.standalone===!0,bs={can:!!(ts.requestFullscreen||ts.webkitRequestFullscreen),get on(){return!!(document.fullscreenElement||document.webkitFullscreenElement)},async set(i){try{i&&!this.on?(await(ts.requestFullscreen?ts.requestFullscreen({navigationUI:"hide"}):ts.webkitRequestFullscreen()),await screen.orientation?.lock?.("landscape")):!i&&this.on&&await(document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen())}catch{}}};var JM=/^(sk\.json|sk\.gz|A_(alb|nor)\.jpg|(no|h3)\/bitki\.webp|h3\/(yol|yan|rnk)\d\d\.webp|fv\/(uz|yer)\/\d+\.avif)$/,$M=/^(tel\/)?fv\/(uz|yer)\//,Fm=i=>qt&&JM.test(i),jM=i=>Fm(i)?"tel/"+i:i,Im=()=>window.__A,pu=new Map;function QM(i){let e=i.startsWith("tel/"),t=e?i.slice(4):i;return t.includes("/")&&!t.startsWith("ses/")&&!t.startsWith(we.dir)||e!==Fm(t)}var eb=i=>({jpg:"image/jpeg",webp:"image/webp",avif:"image/avif"})[i.split(".").pop()]||"application/octet-stream";function tb(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n}async function Dm(i,e){let t=window.__F?.[i],n=await fetch("assets/"+(t?`${t.file}?v=${t.v}`:i));if(!n.ok)throw new Error(i+" "+n.status);if(!e||!n.body)return n.arrayBuffer();let s=n.body.getReader(),r=[],a=0;for(;;){let{done:c,value:u}=await s.read();if(c)break;r.push(u),a+=u.length,e(u.length)}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o.buffer}async function Nm(i){let e=window.__F;if(!e)return;let t=Object.keys(e).filter(o=>!QM(o)&&!$M.test(o)),n=t.reduce((o,l)=>o+e[l].size,0),s=0,r=t.sort((o,l)=>e[l].size-e[o].size),a=async()=>{for(let o;o=r.shift();)for(let l=0;;l++){let c=0;try{pu.set(o,await Dm(o,u=>{c+=u,s+=u,i(Math.min(1,s/n))}));break}catch(u){if(s-=c,l>1)throw u;await new Promise(g=>setTimeout(g,800*(l+1)))}}};return await Promise.all([1,2,3,4,5,6].map(a)),!0}async function yi(i){if(Im())return tb(Im()[i]).buffer;let e=jM(i);if(pu.has(e)){let t=pu.get(e);return pu.delete(e),t}return Dm(e)}async function Ui(i){return JSON.parse(new TextDecoder().decode(await yi(i)))}async function Js(i){let e=new Blob([await yi(i)],{type:eb(i)});return createImageBitmap(e,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})}var nb={load:["Yol haz\u0131rlan\u0131yor\u2026 %{}","Getting the road ready\u2026 {}%"],fail:["Oyun a\xE7\u0131lamad\u0131. Bu sayfay\u0131 g\xFCncel Chrome, Edge ya da Safari ile a\xE7.","The game could not open. Try a current Chrome, Edge or Safari."],fail_net:["Oyunun dosyalar\u0131 indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.","The game\u2019s files could not be downloaded. Check your connection and reload the page."],fail_lost:["Ekran kart\u0131 g\xF6r\xFCnt\xFCy\xFC b\u0131rakt\u0131. S\xFCrmeye devam etmek i\xE7in sayfay\u0131 yenile.","The graphics card dropped the picture. Reload the page to ride on."],reload:["Sayfay\u0131 yenile","Reload the page"],back:["\u2190 Projeler","\u2190 Projects"],title:["Karl\u0131 Yol 2","Snow Road 2"],pick:["Haritan\u0131 se\xE7","Choose your map"],maps:["Harita se\xE7","Choose map"],bestm:["En iyi s\xFCren {} sn","Your best {} s"],nobest:["Hen\xFCz s\xFCre yok","No time yet"],no_name:["Norve\xE7 \xB7 Hemsedal","Norway \xB7 Hemsedal"],no_info:["Rv52 \xB7 1,0 km \xB7 kapal\u0131 hava, sonunda tipi","Rv52 \xB7 1.0 km \xB7 overcast, a blizzard at the end"],iz_name:["\u0130zlanda \xB7 Vatnalei\xF0","Iceland \xB7 Vatnalei\xF0"],iz_info:["56 numaral\u0131 yol \xB7 1,9 km \xB7 al\xE7ak g\xFCne\u015F, yerden esen kar","Road 56 \xB7 1.9 km \xB7 low sun, drifting snow"],h3_name:["\u0130zlanda \xB7 Bat\u0131 Fiyortlar\u0131","Iceland \xB7 Westfjords"],h3_info:["60 numaral\u0131 yol \xB7 1,8 km \xB7 alt\u0131n otlar, deniz k\u0131y\u0131s\u0131","Road 60 \xB7 1.8 km \xB7 golden grass beside the sea"],fv_name:["Norve\xE7 \xB7 Aurland, Fv50","Norway \xB7 Aurland, Fv50"],fv_info:["Vassbygdevatnet ini\u015Fi \xB7 4,9 km \xB7 d\xF6rt firkete, be\u015F t\xFCnel","The descent to Vassbygdevatnet \xB7 4.9 km \xB7 four hairpins, five tunnels"],no_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Gri asfalt tutar ve h\u0131zland\u0131r\u0131r, beyaz kar kayd\u0131r\u0131r.","Reach the finish as fast as you can. Grey asphalt grips and is fast, white snow slides."],iz_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Islak asfalt tutar, kar kayd\u0131r\u0131r; soldan esen r\xFCzg\xE2r seni sa\u011Fa iter.","Reach the finish as fast as you can. Wet asphalt grips, snow slides; the wind from the left pushes you to the right."],h3_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Kuru asfalt tutar, beyaz \u015Feritler ve yolun kenar\u0131 kayd\u0131r\u0131r, otlar tekerle\u011Fi yakalar.","Reach the finish as fast as you can. Dry asphalt grips, white streaks and the road\u2019s edge slide, grass catches the wheels."],play:["Ba\u015Fla","Start"],lang:["English","T\xFCrk\xE7e"],turn:["Telefonu yan \xE7evir","Turn your phone sideways"],turn2:["D\xF6nm\xFCyorsa telefonun y\xF6n kilidini kapat.","If nothing happens, switch off the phone\u2019s orientation lock."],drag:["kayd\u0131r","slide"],b_push:["\u0130T","PUSH"],b_tuck:["\xC7\xD6MEL","TUCK"],b_brake:["FREN","BRAKE"],how1:["Sol ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Left thumb: slide to steer"],how1r:["Sa\u011F ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Right thumb: slide to steer"],how2:["B\xFCy\xFCk d\xFC\u011Fme: yava\u015Fken it, h\u0131zlan\u0131nca \xE7\xF6mel","Large button: push when slow, tuck when fast"],how3:["K\xFC\xE7\xFCk d\xFC\u011Fme: fren","Small button: brake"],side0:["Y\xF6n: solda","Steering: left"],side1:["Y\xF6n: sa\u011Fda","Steering: right"],full:["Tam ekran","Full screen"],full1:["Tam ekrandan \xE7\u0131k","Leave full screen"],inst0:["iPhone\u2019da taray\u0131c\u0131, sitelere tam ekran izni vermiyor. Oyunu ana ekrana eklersen adres \xE7ubu\u011Fu olmadan a\xE7\u0131l\u0131r:","On an iPhone the browser does not let a page fill the screen. Added to the home screen, the game opens without the address bar:"],inst1:["Safari\u2019de sa\u011F \xFCstteki Payla\u015F d\xFC\u011Fmesine dokun (kare ve yukar\u0131 ok).","In Safari tap Share at the top right (a square with an arrow up)."],inst2:["\u201CAna Ekrana Ekle\u201Dyi se\xE7.","Choose \u201CAdd to Home Screen\u201D."],inst3:["Ana ekrandaki Karl\u0131 Yol 2 simgesinden a\xE7.","Open it from the Snow Road 2 icon on your home screen."],ok:["Tamam","OK"],restart:["Ba\u015Ftan","Restart"],k1:["Y\xF6n ver","Steer"],k2:["Yava\u015Fken it, h\u0131zl\u0131yken \xE7\xF6mel","Push when slow, tuck when fast"],k3:["Kayarak fren","Slide to brake"],k4:["Ba\u015Ftan, duraklat, ses","Restart, pause, sound"],fv_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Kuru asfalt tutar, buz ve kenardaki m\u0131c\u0131r kayd\u0131r\u0131r. Firketeden \xF6nce fren yap: tekerlekler ancak belli bir h\u0131z\u0131 kald\u0131r\u0131r.","Reach the finish in the shortest time. Dry tar grips, ice and the grit along the edge slide. Brake before a hairpin: the wheels hold only so much."],no_credit:["Yol, da\u011Flar ve renkler Rv52 Hemsedal videolar\u0131ndan. Arazi: Kartverket (CC BY 4.0). Yol \xE7izgisi: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, mountains and colours come from videos of Rv52, Hemsedal. Terrain: Kartverket (CC BY 4.0). Road line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],iz_credit:["Yol, g\xF6ky\xFCz\xFC ve \u0131\u015F\u0131k Sn\xE6fellsnes\u2019teki 56 numaral\u0131 yolun videosundan. Arazi: ArcticDEM (Polar Geospatial Center), Mapzen arazi karolar\u0131. Yol ve elektrik hatt\u0131: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, sky and light come from a video of road 56 on Sn\xE6fellsnes. Terrain: ArcticDEM (Polar Geospatial Center), Mapzen terrain tiles. Road and power line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],fv_credit:["Yol, t\xFCneller ve b\xFCt\xFCn manzara: Statens vegvesen\u2019in 26 Mart 2025 tarihli 360 derece yol foto\u011Fraflar\u0131ndan i\u015Flendi (NLOD 2.0); korkuluklar ve lambalar: NVDB (NLOD 2.0). Arazi: Kartverket lazer y\xFCkseklik modeli (CC BY 4.0). \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, tunnels and the whole landscape: made from Statens vegvesen\u2019s 360-degree road pictures of 26 March 2025, modified (NLOD 2.0); guard rails and lamps: NVDB (NLOD 2.0). Terrain: Kartverket laser height model (CC BY 4.0). Human model: Microsoft Rocketbox (MIT)."],h3_credit:["Yol, yama\xE7, deniz ve g\xF6ky\xFCz\xFC, 60 numaral\u0131 yolda Foss\xE1 \xE7iftli\u011Finin \xF6n\xFCnden ge\xE7en bir videodan. Arazi: ArcticDEM (Polar Geospatial Center). Yol ve binalar: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, hillside, sea and sky come from a video driving past the farm Foss\xE1 on road 60. Terrain: ArcticDEM (Polar Geospatial Center). Road and buildings: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],lic:["Lisanslar","Licences"],tleft:["saniye","seconds"],kmh:["km/sa","km/h"],no0:["A\xE7\u0131k vadi","Open valley"],no1:["Plato","Plateau"],no2:["Tipi","Blizzard"],iz0:["Vatnalei\xF0","Vatnalei\xF0"],h30:["Foss\xE1 k\u0131y\u0131s\u0131","The Foss\xE1 shore"],fv0:["Stondalen","Stondalen"],fv1:["Vassbygdi yamac\u0131","Above Vassbygdi"],fv2:["Son firkete","The last hairpin"],fv3:["Vassbygdevatnet","Vassbygdevatnet"],fvA:["Stondal t\xFCneli","Stondal tunnel"],fvB:["L\xE5visberget t\xFCneli","L\xE5visberget tunnel"],fvC:["Lange t\xFCneli","Lange tunnel"],fvD:["Krok t\xFCneli","Krok tunnel"],fvE:["Haga t\xFCneli","Haga tunnel"],gust:["Yan r\xFCzg\xE2r","Crosswind"],gust2:["Sert yan r\xFCzg\xE2r","Strong crosswind"],bend:["Keskin viraj","Sharp bend"],wide:["\xC7ok h\u0131zl\u0131, tahta kay\u0131yor","Too fast, the board slides"],grip:["Asfalt tutuyor","Asphalt grips"],ice:["Kar kayd\u0131r\u0131yor","Snow slides"],deep:["Derin kar","Deep snow"],h3deep:["Yoldan \xE7\u0131kt\u0131n","Off the road"],fvice:["Buz kayd\u0131r\u0131yor","Ice slides"],go:["BA\u015ELA","GO"],start:["BA\u015ELANGI\xC7","START"],finish:["B\u0130T\u0130\u015E","FINISH"],paused:["Duraklat\u0131ld\u0131","Paused"],pause:["Duraklat","Pause"],resume:["Devam et","Resume"],s_on:["Ses a\xE7\u0131k","Sound on"],s_low:["Ses az","Sound low"],s_off:["Ses kapal\u0131","Sound off"],rec:["Yeni en iyi s\xFCre","New best time"],done:["Biti\u015Fe ula\u015Ft\u0131n","You reached the finish"],late:["S\xFCre doldu","Time is up"],sec:["{} sn","{} s"],left:["{} m kald\u0131","{} m to go"],pc:["%{}","{}%"],fps:["{} kare/sn","{} fps"],best:["En iyi s\xFCren {} sn","Your best {} s"],e1:["Ortalama h\u0131z","Average speed"],e2:["D\xFC\u015F\xFC\u015F","Falls"],e3:["En y\xFCksek h\u0131z","Top speed"],e4:["En iyi s\xFCre","Best time"],again:["Tekrar s\xFCr","Ride again"],ekeys:["Enter: tekrar s\xFCr \xB7 Esc: harita se\xE7","Enter: ride again \xB7 Esc: choose map"],board:["S\xFCre tablosu","Leaderboard"],b_wait:["Y\xFCkleniyor\u2026","Loading\u2026"],b_none:["Hen\xFCz kimse yok. \u0130lk s\xFCreyi sen yaz.","Nobody here yet. Set the first time."],b_off:["Tabloya ula\u015F\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","The leaderboard can\u2019t be reached. Check your connection."],b_falls:["{} d\xFC\u015F\xFC\u015F","{} falls"],b_fall1:["1 d\xFC\u015F\xFC\u015F","1 fall"],b_fall0:["d\xFC\u015Fmeden","no falls"],b_phone:["telefon","phone"],b_you:["{} (sen)","{} (you)"],b_race:["Yar\u0131\u015F","Race"],close:["Kapat","Close"],r_send:["Tabloya yaz\u0131l\u0131yor\u2026","Sending to the leaderboard\u2026"],r_place:["Tabloda {}. s\u0131radas\u0131n","You are number {} on the board"],r_fail:["Tabloya yaz\u0131lamad\u0131. Ba\u011Flant\u0131 gelince yeniden denenecek.","Could not reach the board. It will be sent when you are back online."],r_name:["S\xFCreni tabloya yaz","Put your time on the board"],share:["Arkada\u015F\u0131na g\xF6nder","Challenge a friend"],shared:["Ba\u011Flant\u0131 kopyaland\u0131","Link copied"],sharet:["Karl\u0131 Yol 2, {}: {} sn. Hayaletimi ge\xE7ebilir misin?","Snow Road 2, {}: {} s. Can you beat my ghost?"],n_title:["Tabloda g\xF6r\xFCnecek ad\u0131n","Your name on the board"],n_note:["Ad\u0131n\u0131, s\xFCreni ve s\xFCr\xFC\u015F\xFCn\xFC herkes g\xF6r\xFCr. Ger\xE7ek ad\u0131n\u0131 yazman gerekmez.","Everyone can see your name, your time and your ride. It need not be your real name."],n_short:["En az 2 harf yaz.","Use at least 2 letters."],n_bad:["Bu ad olmaz. Ba\u015Fka bir ad yaz.","This name won\u2019t do. Choose another one."],n_edit:["Ad\u0131n\u0131 de\u011Fi\u015Ftir","Change your name"],n_new:["Ad\u0131n\u0131 yaz","Enter your name"],n_del:["Kayd\u0131m\u0131 sil","Delete my record"],n_del2:["Silinsin mi? Bir daha dokun","Delete it? Tap again"],n_gone:["Kayd\u0131n silindi","Your record is deleted"],save:["Kaydet","Save"],cancel:["Vazge\xE7","Cancel"],g_vs:["Rakip: {}","Opponent: {}"],g_up:["bir \xFCst s\u0131radaki","next one up"],g_top:["birinci","first place"],g_me:["kendi en iyin","your own best"],g_off:["yok","none"],g_wait:["aran\u0131yor\u2026","looking\u2026"],g_you:["En iyi s\xFCren","Your best"],g_call:["{} seni yar\u0131\u015Fa \xE7a\u011F\u0131rd\u0131","{} challenges you"],live:["Canl\u0131 yar\u0131\u015F","Live race"],l_lead:["En \xE7ok d\xF6rt ki\u015Fi, herkes kendi cihaz\u0131nda, ayn\u0131 anda ba\u015Flar. Oda kur, kodu arkada\u015F\u0131na g\xF6nder.","Up to four riders, each on their own device, all starting together. Open a room and send the code to a friend."],l_make:["Oda kur","Open a room"],l_or:["ya da kodla kat\u0131l:","or join with a code:"],l_join:["Kat\u0131l","Join"],l_code:["Oda kodu","Room code"],l_go:["Yar\u0131\u015F\u0131 ba\u015Flat","Start the race"],l_again:["Yeni yar\u0131\u015F","New race"],l_back:["Yar\u0131\u015Fa d\xF6n","Back to the race"],l_leave:["Odadan \xE7\u0131k","Leave the room"],l_host:["oday\u0131 kuran","host"],l_ready:["haz\u0131r","ready"],l_riding:["yar\u0131\u015F\u0131yor","riding"],l_late:["bitiremedi","not finished"],l_left:["ayr\u0131ld\u0131","has left"],l_alone:["En az bir arkada\u015F\u0131n kat\u0131l\u0131nca ba\u015Flatabilirsin.","You can start as soon as a friend has joined."],l_host2:["{} ba\u015Flat\u0131nca yar\u0131\u015F ba\u015Flar.","The race starts when {} starts it."],l_wait:["Yar\u0131\u015F s\xFCr\xFCyor.","The race is on."],l_set:["HAZIR OL","GET READY"],l_none:["B\xF6yle bir oda yok. Kodu kontrol et.","There is no such room. Check the code."],l_full:["Oda dolu: en \xE7ok d\xF6rt ki\u015Fi.","The room is full: four riders at most."],l_bad:["Kod d\xF6rt harf olmal\u0131.","The code has four letters."],l_off:["Odaya ba\u011Flan\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","Could not connect to the room. Check your connection."],l_text:["Karl\u0131 Yol 2\u2019de yar\u0131\u015Fal\u0131m: {}. Oda kodu: {}","Race me in Snow Road 2: {}. Room code: {}"],g_gone:["Bu s\xFCr\xFC\u015F art\u0131k yok","This ride no longer exists"]},$s=new URLSearchParams(location.search).get("lang");try{$s||=localStorage.getItem("karliyol.dil")}catch{}$s!=="tr"&&$s!=="en"&&($s=(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en");var Uo=()=>$s,Ue=(i,...e)=>e.reduce((t,n)=>t.replace("{}",()=>n),(nb[i]||[i,i])[$s==="tr"?0:1]),jn=(i,e=1)=>{let t=i.toFixed(e);return $s==="tr"?t.replace(".",","):t};function Um(i){$s=i;try{localStorage.setItem("karliyol.dil",i)}catch{}}var rt=`
`+(Fn?`#define LIT 1
`:"")+(Rr?`#define IZ 1
`:"")+(ln?`#define H3 1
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
`,ko=Fn?`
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
`,mu=`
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
`,js=`
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`,_f=`
vec3 enc(vec3 c) { c = max(c, 0.); return pow(c / (1. + max(c.r, max(c.g, c.b)) * .25), vec3(1. / 2.2)); }
vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
`;var ci=(i,e)=>{let t=Math.min(Math.max(Math.floor(e),0),i.length-2),n=Math.min(Math.max(e-t,0),1);return i[t]+(i[t+1]-i[t])*n},cn=i=>({value:i}),Qn=Z,ib=3.6,km=[.35,.9],sb=".045",Om=1.7,Bm=qt?[38,58]:[52,80];async function Vm(){let i=await Ui(we.dir+"yol.json"),e=await new Response(new Blob([await yi(we.dir+"yol.bin")]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=w=>{let[L,A,S]=i.a[w];return new{f4:Float32Array,u1:Uint8Array,u2:Uint16Array,i2:Int16Array}[S](e,L,A)},[n,s,r,a,o,l,c]=["px","pz","th","yr","eL","eR","bank"].map(t),u=i.n,g=u-1,[f,p,h,x]=i.grip,d=t("grip"),m=t("lamps"),y=t("lampH"),b=new Uint8Array(u),M=new Float32Array(u);for(let[w,L]of i.tun)for(let A=Math.ceil(w);A<=Math.min(g,Math.floor(L));A++)b[A]=1,M[A]=Math.min(A-w,L-A);let E=w=>[ci(o,w),ci(l,w)],T=(w,L)=>{let A=Ie(w/h,0,f-1.001),S=(L+x)/(2*x)*p-.5;if(S<-.5||S>p-.5)return 0;let I=A|0,F=Ie(Math.floor(S),0,p-2),z=A-I,O=Ie(S-F,0,1),B=(D,J)=>d[D*p+J];return((B(I,F)*(1-O)+B(I,F+1)*O)*(1-z)+(B(I+1,F)*(1-O)+B(I+1,F+1)*O)*z)/255},v={k:0,meta:i,m:0,s0:0,step:1,n:u,px:n,pz:s,th:r,yr:a,cam:null,warp:null,liftU:{on:0,zf:0,sc:1,zr:[0,1],a:[0,0,0,0],b:[0,0,0,0],x:[0,0,0,0],w:[0,1,0,0],h:0},lift:()=>0,warpZ:w=>w,sunAt:()=>1,relAt:()=>0,bank:()=>0};return v.path=w=>{let L=Ie(w,0,g);return{x:ci(n,L),z:ci(s,L),th:ci(r,L),y:ci(a,L)}},v.kappa=w=>(ci(r,w+3)-ci(r,w-3))/6,v.at=(w,L=0,A=0,S=new Qn)=>{let I=v.path(w),F=Ie(w,0,g);return S.set(I.x+L*Math.cos(I.th),I.y+ci(c,F)*Ie(L,ci(o,F)-.6,ci(l,F)+.6)+A,I.z+L*Math.sin(I.th))},v.fall=w=>(ci(a,Ie(w-2,0,g))-ci(a,Ie(w+2,0,g)))/4,{meta:i,scenes:[v],edges:E,edge:null,tongueField:null,snowAt:T,half:3,extra:null,fv:{m:i,arr:t,raw:e,inT:b,depth:M,lamps:m,lampH:y,L:g,dayAt:w=>{let L=Ie(Math.round(w),0,g);return b[L]?.8*Math.exp(-M[L]/ib)+.05*Math.exp(-M[L]/22)+.15*Math.exp(-M[L]*2):1},lampAt:w=>{let L=0;for(let A=0;A<m.length;A++){let S=m[A]-w;if(S<-40)continue;if(S>40)break;let I=y[A]-1,F=S*S+I*I+.6;L+=(I/Math.sqrt(F)*.85+.15)/F}return L}}}}function zm(i,e,t,n,s,r){let a=i.getContext(),o=a.TEXTURE_2D,l=s?Math.floor(Math.log2(Math.max(e,t)))+1:1,c=qt?2:4,u=a.getExtension("EXT_texture_filter_anisotropic"),g=Array.from({length:n},()=>{let x=a.createTexture();return i.state.bindTexture(o,x),a.texStorage2D(o,l,a.RGBA8,e,t),a.texParameteri(o,a.TEXTURE_MIN_FILTER,s?a.LINEAR_MIPMAP_LINEAR:a.LINEAR),a.texParameteri(o,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(o,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(o,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),s&&u&&a.texParameterf(o,u.TEXTURE_MAX_ANISOTROPY_EXT,r),{id:x,tex:new Ki(x),name:null,ready:!1,todo:[],since:0}}),f=0,p=0;async function h(x,d){x.name=d,x.ready=!1,x.todo=[],f++;try{let m=await Js(d),y=[];for(let b=0;b<c;b++){let M=Math.round(m.height*b/c),E=Math.round(m.height*(b+1)/c);y.push([M,await createImageBitmap(m,0,M,m.width,E-M)])}m.close(),x.name===d&&(x.todo=y)}catch{x.name===d&&(x.name=null)}f--}return{slots:g,want(x){p++;for(let d of x){let m=g.find(y=>y.name===d);m&&(m.since=p)}for(let d of x){if(f>=2)break;if(g.some(y=>y.name===d))continue;let m=g.filter(y=>y.since!==p).sort((y,b)=>y.since-b.since)[0];if(!m)break;m.since=p,h(m,d)}},get:x=>g.find(d=>d.name===x&&d.ready)||null,tick(x){do{let d=g.find(b=>b.todo.length);if(!d)return;let[m,y]=d.todo.shift();i.state.bindTexture(o,d.id),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texSubImage2D(o,0,0,m,a.RGBA,a.UNSIGNED_BYTE,y),y.close(),d.todo.length||(s&&a.generateMipmap(o),d.ready=!0)}while(x)},async wait(x){for(;;){if(this.want(x),this.tick(!0),x.every(d=>this.get(d)))return;await new Promise(d=>setTimeout(d,30))}}}}async function Gm(i,e){let s=i.getContext(),r=s.TEXTURE_2D_ARRAY,a=await Js(we.dir+"kucuk.avif"),o=s.createTexture(),l=await Promise.all(Array.from({length:e},(c,u)=>createImageBitmap(a,u%8*128,Math.floor(u/8)*256,128,256)));a.close(),i.state.bindTexture(r,o),s.texStorage3D(r,9,s.RGBA8,128,256,e),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),l.forEach((c,u)=>{s.texSubImage3D(r,0,0,0,u,128,256,1,s.RGBA,s.UNSIGNED_BYTE,c),c.close()}),s.generateMipmap(r);for(let[c,u]of[[s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR],[s.TEXTURE_MAG_FILTER,s.LINEAR],[s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE],[s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE]])s.texParameteri(r,c,u);return new Ki(o)}var rb=rt+`
attribute vec2 aUv, aIj; uniform sampler2D tDist, tFlow; uniform vec3 uAt; uniform vec2 uTurn, uCell; uniform vec4 uLead; varying vec2 vUv; varying vec3 vW;
// how the pictures are laid out: finest straight ahead, coarser to the sides and up (workshop: demir.py)
vec3 dirOf(vec2 p) {
  float t = 2. * p.x - 1., g = abs(t) * 67.022, az = radians(sign(t) * (g < 35. ? g : 35. + 25. * (exp((g - 35.) / 25.) - 1.))), h = (1. - p.y) * 63.3528 - 23.5551,
    el = radians(h > 24. ? 24. + 15. * (exp((h - 24.) / 15.) - 1.) : h < -14. ? -14. - 10. * (exp((-14. - h) / 10.) - 1.) : h);
  return vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el)); }
void main() {
  vUv = aUv; float r = exp2(texelFetch(tDist, ivec2(aIj + uCell + .5), 0).r);
  vec2 q = aUv; if (uLead.z > 0.) q += (texture(tFlow, (uLead.xy + clamp(aUv * vec2(FW, FH), vec2(.5), vec2(FW, FH) - .5)) / vec2(textureSize(tFlow, 0))).rg * 255. - 128.) / 127. * ${sb} * uLead.z;   // trees and poles, led towards where the other picture has them
  vec3 a = dirOf(q), d = vec3(a.x * uTurn.x + a.z * uTurn.y, a.y, a.x * uTurn.y - a.z * uTurn.x);
  vW = uAt + d * r; if (aIj.y > GHF - 1.5) vW.y -= 3.;   // the lowest edge hangs down like a skirt: no gap at the foot of a wall close by
  vec4 e = viewMatrix * vec4(vW, 1.); gl_Position = projectionMatrix * vec4(e.xyz * 1.09 + normalize(e.xyz) * 2.2, 1.);   // farther than it is: whatever can be stood on wins
}`,ab=rt+`
uniform sampler2D tFar; uniform vec3 uGain; uniform float uMix, uRing[64]; uniform mat4 uHole; uniform float uHoleOn; varying vec2 vUv; varying vec3 vW;
void main() {
  if (uHoleOn > .5) { // the way into the mountain: an opening of the tunnel's own shape
    vec3 a = (uHole * vec4(uCam, 1.)).xyz, b = (uHole * vec4(vW, 1.)).xyz;
    if (a.z < 0. && b.z > a.z * .4) { vec2 p = a.xy + (b.xy - a.xy) * (-a.z / (b.z - a.z)); float f = (atan(p.x, p.y) / (2. * PI) + .5) * 64. - .5; int i = int(floor(f)); float r = mix(uRing[(i + 64) & 63], uRing[(i + 1) & 63], fract(f)); if (length(p) < r - .05) discard; }
  }
  gl_FragColor = vec4(lin(texture(tFar, vUv).rgb * uGain), uMix);
}`,ob=rt+`
attribute vec2 aUv; attribute float aFade; varying vec2 vUv; varying vec3 vW; varying float vFade;
void main() { vUv = aUv; vFade = aFade; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,lb=rt+`
uniform sampler2D tSheet, tGrain; uniform vec2 uSee; uniform vec3 uGain; varying vec2 vUv; varying vec3 vW; varying float vFade;
void main() {
  float D = distance(vW, uCam), a = vFade * smoothstep(uSee.y, uSee.x, D); if (a < .004) discard;
  vec3 c = texture(tSheet, vUv).rgb;
  float k = smoothstep(16., 3., D); if (k > 0.) c *= 1. + (texture(tGrain, vW.xz * .25).r - .5) * k * 1.1;   // the grit of the tar, finer than the pictures show it
  gl_FragColor = vec4(lin(c * uGain), a);
}`,cb=rt+`
attribute vec2 aUv; attribute vec3 aSide, aL0, aL1; varying vec2 vUv; varying vec3 vW, vN, vS; flat varying vec3 vL0, vL1;   // the lamps before and behind: the same for a whole strip of wall
void main() { vUv = aUv; vS = aSide; vL0 = aL0; vL1 = aL1; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * w; }`,ub=rt+js+`
uniform sampler2D tSheet, tGrain; uniform highp sampler2DArray tSmall; uniform float uK, uFull; uniform vec3 uLampC; varying vec2 vUv; varying vec3 vW, vN, vS; flat varying vec3 vL0, vL1;   // vS: daylight here, how rough (0 tar .. 1 rock), -
vec3 sheet(vec2 p) { vec3 lo = texture(tSmall, vec3(p, uK)).rgb; return uFull > 0. ? mix(lo, texture(tSheet, p).rgb, uFull) : lo; }
vec3 lamp(vec3 p, vec3 n, vec3 l) { vec3 L = l - p; float r2 = dot(L, L) + .5; return uLampC * ((max(dot(n, L) * inversesqrt(r2) * .8 + .2, 0.) * .85 + .15) / r2); }
void main() {
  vec3 n = normalize(vN), v = vW - uCam; float D = length(v); vec3 c = sheet(vUv);
  // the stone's relief out of its own light and dark
  vec3 dx = dFdx(vW), dy = dFdy(vW); vec2 ux = dFdx(vUv), uy = dFdy(vUv); float h = dot(c, vec3(.33)), hx = dot(sheet(vUv + ux * 1.5), vec3(.33)) - h, hy = dot(sheet(vUv + uy * 1.5), vec3(.33)) - h;
  vec3 r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1); vec3 g = sign(det) * (hx * r1 + hy * r2) / max(abs(det), 1e-6); float gl = length(g) * .10 * vS.y; if (gl > 0.) n = normalize(n - g * (.10 * vS.y) / (1. + gl * .8));
  float k = smoothstep(16., 3., D); if (k > 0. && vS.y < .5) c *= 1. + (texture(tGrain, vW.xz * .25).r - .5) * k * 1.1;
  vec3 l = lamp(vW, n, vL0) + lamp(vW, n, vL1); float day = vS.x;
  gl_FragColor = vec4(lin(c) * (l + uLampC * .0035 + vec3(.96, .99, 1.03) * (day * mix(.5, 1.02, n.y * .5 + .5))), 1.);
}`,hb=rt+`
attribute vec3 aSd; varying vec3 vW, vN, vS; void main() { vS = aSd; vN = normal; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fb=rt+`
varying vec3 vW, vN, vS; // vS: metres along, metres above the ground, kind
void main() {
  vec3 v = normalize(vW - uCam), n = normalize(vN); if (dot(n, v) > 0.) n = -n;
  float up = n.y * .5 + .5, g = fbm(vec2(vS.x * .31, vS.y * 2.3)), f = fbm(vec2(vS.x * .021 + .4, vS.y * .4)), D = distance(vW, uCam);
  vec3 r = reflect(v, n); float sky = smoothstep(-.12, .30, r.y);   // it mirrors the sky softly: a bright line along the top of each fold
  vec3 c = vS.z < .5 ? vec3(.355, .385, .400) * (.42 + .72 * up) + vec3(.40, .43, .45) * (sky * (.22 + .5 * pow(1. - abs(dot(n, v)), 3.))) : vec3(.205, .190, .170) * (.5 + .7 * up);
  c *= .80 + .24 * g + .16 * f; if (vS.z < .5) c = mix(c, c * vec3(.80, .74, .66), smoothstep(.56, .80, g * .6 + f * .4) * .5);
  float seam = abs(fract(vS.x / 4.) - .5) * 4.; if (vS.z < .5) c *= 1. - .35 * smoothstep(.022, .006, abs(seam - .06)) * smoothstep(40., 12., D);   // four-metre lengths, lapped and bolted
  gl_FragColor = vec4(lin(c), 1.);
}`,Hm=[[0,.44],[.045,.462],[.08,.495],[.08,.53],[.028,.565],[.008,.595],[.028,.625],[.08,.66],[.08,.695],[.045,.728],[0,.75]];function db(i,e,t){let{m:n,arr:s}=i.fv,r=s("rails"),a=[],o=[],l=[],c=new Qn,u=Hm.length;for(let[x,d,m]of n.rails){let y=r[(x+d-1)*2]-r[x*2],b=0,M=E=>{let T=Ie(E-r[x*2],0,y),v=Math.min(Math.floor(T),d-2);return r[(x+v)*2+1]+(r[(x+v+1)*2+1]-r[(x+v)*2+1])*Math.min(T-v,1)};for(let E=0;E<=y;E++){let T=r[x*2]+E,v=M(T),_=Math.min(E,y-E),R=-.62*(1-Je(0,3.2,_)),w=a.length/3;for(let[L,A]of Hm)e.at(T,v-m*L,A+R,c),a.push(c.x,c.y,c.z),o.push(T,A,0);if(E)for(let L=0;L<u-1;L++)l.push(b+L,w+L,b+L+1,b+L+1,w+L,w+L+1);if(b=w,E%4===2&&_>1.5){let S=v+m*.012,I=v+m*(.012+2*.05),F=(z,O,B)=>(e.at(T+z,O,B,c),a.push(c.x,c.y,c.z),o.push(T,B,1),a.length/3-1);for(let[z,O]of[[[-.045,S],[.045,S]],[[.045,S],[.045,I]],[[.045,I],[-.045,I]],[[-.045,I],[-.045,S]]]){let B=[F(...z,-.5),F(...O,-.5),F(...O,.72+R),F(...z,.72+R)];l.push(B[0],B[1],B[2],B[0],B[2],B[3])}}}}let g=[e.px[Math.round(n.near[0].s0)],e.yr[Math.round(n.near[0].s0)],e.pz[Math.round(n.near[0].s0)]],f=new Float32Array(a.length);for(let x=0;x<f.length;x++)f[x]=a[x]-g[x%3];let p=new xt;p.setAttribute("position",new ht(f,3)),p.setAttribute("aSd",new ht(new Float32Array(o),3)),p.setIndex(l),p.computeVertexNormals();let h=new pt(p,new ot({vertexShader:hb,fragmentShader:fb,side:Vt,uniforms:{...t}}));return h.position.set(...g),h.frustumCulled=!1,h.renderOrder=-4,h}var pb=rt+`
attribute vec2 aUv; attribute vec3 aGain; varying vec2 vUv; varying vec3 vG; void main() { vUv = aUv; vG = aGain; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.); }`,mb=rt+`
uniform sampler2D tThings; varying vec2 vUv; varying vec3 vG; void main() { gl_FragColor = vec4(lin(texture(tThings, vUv).rgb * vG), 1.); }`;function gb(i,e,t){let{m:n,arr:s}=i.fv,r=new xt,a=Float32Array.from(s("thU"),l=>l/65535);r.setAttribute("position",new ht(s("thV"),3)),r.setAttribute("aUv",new ht(a,2)),r.setAttribute("aGain",new ht(s("thG"),3)),r.setIndex(new ht(s("thI"),1));let o=new pt(r,new ot({vertexShader:pb,fragmentShader:mb,side:Vt,uniforms:{...e,tThings:cn(t)}}));return o.position.set(...n.thO),o.frustumCulled=!1,o.renderOrder=-4,o}var vb=rt+`
attribute vec3 aSd, aL0, aL1; attribute float aDay; varying vec3 vW, vN, vS; flat varying vec3 vL0, vL1; varying float vD;
void main() { vS = aSd; vN = normal; vL0 = aL0; vL1 = aL1; vD = aDay; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vL0 += modelMatrix[3].xyz; vL1 += modelMatrix[3].xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,xb=rt+`
uniform vec3 uLampC; varying vec3 vW, vN, vS; flat varying vec3 vL0, vL1; varying float vD;
vec3 lamp(vec3 p, vec3 n, vec3 l) { vec3 L = l - p; float r2 = dot(L, L) + .25; return uLampC * (max(dot(n, L) * inversesqrt(r2), 0.) * .7 + .3) / r2; }
void main() {
  if (vS.z > .5 && vS.z < 1.5) { gl_FragColor = vec4(uLampC * 1.5, 1.); return; }
  vec3 v = normalize(vW - uCam), n = normalize(vN), c = vec3(.30, .31, .31); if (dot(n, v) > 0.) n = -n;
  if (vS.z > 1.5 && vS.z < 2.5) { float r = abs(fract(vS.x * 4.) - .5); if (abs(vS.y) < .125 && r > .09 && abs(vS.y + .05) > .035) discard; if (abs(vS.y + .05) <= .035 && r > .09) c = vec3(.05); }
  else if (vS.z > 2.5 && vS.z < 3.5) { float b = step(.5, fract(vS.y * 3.1 + vS.x * 4. + .1)); c = mix(vec3(.05), vec3(.86), b); }
  else if (vS.z > 3.5) c = vec3(.04);
  vec3 l = lamp(vW, n, vL0) + lamp(vW, n, vL1) + uLampC * .004; gl_FragColor = vec4(lin(c) * (l + vec3(.95, .98, 1.03) * vD * .8), 1.);
}`;function yb(i,e,t,n,s){let{m:r,lamps:a,lampH:o}=i.fv,l=[],c=[],u=[],g=[],f=[],p=[],h=new Qn,x=e.at((r.tun[0][0]+r.tun[4][1])/2,0,0,new Qn),d=(E,T,v,_,R,w)=>{e.at(E,T,v,h);let[L,A]=s(E);return l.push(h.x-x.x,h.y-x.y,h.z-x.z),c.push(_,R,w),u.push(L.x-x.x,L.y-x.y,L.z-x.z),g.push(A.x-x.x,A.y-x.y,A.z-x.z),f.push(i.fv.dayAt(E)),l.length/3-1},m=(E,T,v,_)=>p.push(E,T,v,E,v,_),y=(E,T,v,_,R,w,L,A=L)=>{let S=(I,F,z,O)=>d(E+I*_,T+F*R,v+z*w,I*_,z*w,O);for(let[I,F]of[[[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]],A],[[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],L],[[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],L],[[[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]],L],[[[-1,-1,-1],[-1,1,-1],[-1,1,1],[-1,-1,1]],L],[[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],L]])m(...I.map(z=>S(...z,F)))};for(let E=0;E<a.length;E++)y(a[E],0,o[E]+.07,.3,.13,.06,0,1);r.tun.forEach(([E,T],v)=>{let _=A=>{let S=0;for(;S<a.length-1&&a[S+1]<=A;)S++;let I=Math.min(S+1,a.length-1),F=Ie((A-a[S])/Math.max(1,a[I]-a[S]),0,1);return o[S]+(o[I]-o[S])*F+.16},R=v===0||v===2||v===3,w=R?.16:.018,L=null;for(let A=E+1.5;A<T-1;A+=2){let S=_(A)+(R?.05:.03*Math.cos(A*1.57)),I=R?.2:.16,F=[d(A,I-w,S,A,-w,R?2:4),d(A,I+w,S,A,w,R?2:4)];L&&m(L[0],F[0],F[1],L[1]),L=F}for(let A=E+6,S=0;A<T-3;A+=12.5,S++){let[I,F]=i.edges(A),z=S&1?F+.42:I-.42;m(d(A,z-.06,0,-.06,0,3),d(A,z+.06,0,.06,0,3),d(A,z+.06,.98,.06,.98,3),d(A,z-.06,.98,-.06,.98,3))}});let b=new xt;for(let[E,T,v]of[["position",l,3],["aSd",c,3],["aL0",u,3],["aL1",g,3],["aDay",f,1]])b.setAttribute(E,new ht(new Float32Array(T),v));b.setIndex(p),b.computeVertexNormals();let M=new pt(b,new ot({vertexShader:vb,fragmentShader:xb,side:Vt,uniforms:{...t,uLampC:n}}));return M.position.copy(x),M.frustumCulled=!1,M.renderOrder=-4,M}function Wm(i,e,t,{grain:n,small:s,signs:r,aniso:a}){let{m:o,arr:l,lamps:c,lampH:u}=e.fv,g=e.scenes[0],f=new dn,p=new Qn(1,.97,.88).multiplyScalar(.95),h=new Qn(0,-9999,0),x=o.far.map((U,K)=>({...U,k:K})).sort((U,K)=>U.s-K.s),[d,m]=o.farGrid,y=(()=>{let U=l("dist"),K=Math.ceil(x.length/10),V=new Float32Array(d*10*m*K);o.far.forEach((Y,j)=>{for(let te=0;te<m;te++)for(let fe=0;fe<d;fe++)V[(Math.floor(j/10)*m+te)*d*10+j%10*d+fe]=U[(j*m+te)*d+fe]/256});let H=new mn(V,d*10,m*K,$n,nn);return H.internalFormat="R32F",H.needsUpdate=!0,H})(),[b,M]=o.flowGrid,E=(()=>{let U=l("flow"),K=Math.ceil(x.length/10),V=new Uint8Array(b*10*M*K*2*2);o.far.forEach((Y,j)=>{for(let te=0;te<2;te++)for(let fe=0;fe<M;fe++)V.set(U.subarray(((j*2+te)*M+fe)*b*2,((j*2+te)*M+fe+1)*b*2),((te*K*M+Math.floor(j/10)*M+fe)*b*10+j%10*b)*2)});let H=new mn(V,b*10,M*K*2,Hn,xn);return H.minFilter=H.magFilter=Ct,H.needsUpdate=!0,H})(),T=qt?4:5,v=qt?6:9,_=zm(i,o.farSize[qt?1:0][0],o.farSize[qt?1:0][1],T+2,!1,1),R=zm(i,o.nearSize[qt?1:0][0],o.nearSize[qt?1:0][1],v+2,!0,a),w=U=>`${we.dir}uz/${String(x[U].k).padStart(3,"0")}.avif`,L=U=>`${we.dir}yer/${String(U).padStart(3,"0")}.avif`,A=new xt;{let U=new Float32Array(d*m*3),K=new Float32Array(d*m*2),V=new Float32Array(d*m*2),H=[];for(let Y=0;Y<m;Y++)for(let j=0;j<d;j++){let te=Y*d+j;K.set([(j+.5)/d,(Y+.5)/m],te*2),V.set([j,Y],te*2),j<d-1&&Y<m-1&&H.push(te,te+d,te+1,te+1,te+d,te+d+1)}A.setAttribute("position",new ht(U,3)),A.setAttribute("aUv",new ht(K,2)),A.setAttribute("aIj",new ht(V,2)),A.setIndex(H)}let S={uHole:cn(new $e),uHoleOn:cn(0),uRing:cn(new Array(64).fill(3))},I=[0,1].map(U=>{let K=new ot({vertexShader:rb.replaceAll("GHF",m+".").replaceAll("FW",b+".").replaceAll("FH",M+"."),fragmentShader:ab,side:Vt,uniforms:{...t,...S,tDist:cn(y),tFlow:cn(E),uLead:cn(new je),tFar:cn(null),uAt:cn(new Qn),uTurn:cn(new Ce),uCell:cn(new Ce),uMix:cn(1),uGain:cn(new Qn(1,1,1))}});U&&Object.assign(K,{blending:ys,blendSrc:va,blendDst:$i,depthFunc:ra,depthWrite:!1});let V=new pt(A,K);return V.frustumCulled=!1,V.renderOrder=-10+U,V.visible=!1,f.add(V),V}),F=Array.from(c,(U,K)=>g.at(U,0,u[K]-.06,new Qn)),z=U=>{let K=0;for(;K<c.length&&c[K]<=U;)K++;return[K>0&&U-c[K-1]<60?F[K-1]:h,K<c.length&&c[K]-U<60?F[K]:h]},O=l("xyz"),B=l("uv"),D=l("fade"),J={uLampC:cn(p),tSmall:cn(s),tGrain:cn(n)},N=o.near.map((U,K)=>{let V=U.rows*U.cols,H=new xt,Y=new Float32Array(V*3),j=new Float32Array(V*2),te=[];for(let _e=0;_e<V;_e++){for(let Se=0;Se<3;Se++)Y[_e*3+Se]=O[(U.at+_e)*3+Se]/200;for(let Se=0;Se<2;Se++)j[_e*2+Se]=B[(U.at+_e)*2+Se]/65535}for(let _e=0;_e<U.rows-1;_e++)for(let Se=0;Se<U.cols-1;Se++){let Be=_e*U.cols+Se;U.tube?te.push(Be,Be+1,Be+U.cols,Be+1,Be+U.cols+1,Be+U.cols):te.push(Be,Be+U.cols,Be+1,Be+1,Be+U.cols,Be+U.cols+1)}H.setAttribute("position",new ht(Y,3)),H.setAttribute("aUv",new ht(j,2)),H.setIndex(te);let fe;if(U.tube){H.computeVertexNormals();let _e=new Float32Array(V*3),Se=new Float32Array(V*3),Be=new Float32Array(V*3);for(let q=0;q<U.rows;q++){let Xe=U.s0+(U.s1-U.s0)*q/(U.rows-1),[Te,qe]=z(Xe),Ae=e.fv.dayAt(Xe),[at,Oe,He,k]=o.tun.find(ie=>Xe>=ie[0]-.1&&Xe<=ie[1]+.1),C=1+(He-1)*Math.exp((at-Xe)/2.5)+(k-1)*Math.exp((Xe-Oe)/2.5);for(let ie=0;ie<U.cols;ie++){let pe=(q*U.cols+ie)*3,ge=D[U.at+q*U.cols+ie]/255;_e.set([Ae*(C+(1-C)*ge),ge,0],pe),Se.set([Te.x-U.o[0],Te.y-U.o[1],Te.z-U.o[2]],pe),Be.set([qe.x-U.o[0],qe.y-U.o[1],qe.z-U.o[2]],pe)}}for(let[q,Xe]of[["aSide",_e],["aL0",Se],["aL1",Be]])H.setAttribute(q,new ht(Xe,3));fe=new ot({vertexShader:cb.replace("vL0 = aL0; vL1 = aL1;","vL0 = aL0 + modelMatrix[3].xyz; vL1 = aL1 + modelMatrix[3].xyz;"),fragmentShader:ub,side:Ji,uniforms:{...t,...J,tSheet:cn(null),uK:cn(U.small),uFull:cn(0)}})}else{let _e=new Float32Array(V);for(let Se=0;Se<V;Se++)_e[Se]=D[U.at+Se]/255;H.setAttribute("aFade",new ht(_e,1)),fe=new ot({vertexShader:ob,fragmentShader:lb,side:Vt,blending:ys,blendSrc:va,blendDst:$i,uniforms:{...t,tSheet:cn(null),tGrain:cn(n),uSee:cn(new Ce(...Bm)),uGain:cn(new Qn(1,1,1))}})}let Me=new pt(H,fe);return Me.position.set(...U.o),Me.frustumCulled=!1,Me.renderOrder=U.tube?-5:-6,Me.visible=!1,f.add(Me),{...U,no:K,mesh:Me,full:0}}),ne=new pt(new Ii(2,2),new ot({vertexShader:"void main() { gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:rt+"void main() { gl_FragColor = vec4(lin(vec3(.25, .22, .19)), 1.); }",depthTest:!1,depthWrite:!1,uniforms:{...t}}));ne.frustumCulled=!1,ne.renderOrder=-20,f.add(ne),f.add(db(e,g,t),gb(e,t,r),yb(e,g,t,J.uLampC,z));let $=o.mouths.map(U=>{let K=g.at(U.s,0,Om,new Qn),V=g.at(U.s-.5,0,Om,new Qn),H=K.clone().sub(V).normalize(),Y=new Qn(Math.cos(g.path(U.s).th),0,Math.sin(g.path(U.s).th)),j=Y.clone().cross(H).normalize(),te=new $e().makeBasis(Y,j,H).setPosition(K).invert();return{s:U.s,ring:U.ring,mat:te}}),X=U=>{let K=0;for(;K<x.length-1&&x[K+1].s<=U;)K++;if(U<=x[0].s||K===x.length-1)return[K,K,0];let V=x[K+1].s-x[K].s;return V>45?U-x[K].s>12||e.fv.inT[Math.round(U)]?[K+1,K+1,0]:[K,K,0]:[K,K+1,Je(km[0],km[1],(U-x[K].s)/V)]},re=U=>{let[K,V]=X(U),H=[...new Set([K,V,K+1,K+2,K+3])].filter(j=>j<x.length).slice(0,T),Y=N.filter(j=>j.s1>U-12&&j.s0<U+(qt?110:190)).slice(0,v);return[H.map(w),Y.map(j=>L(j.no))]},G=re(we.START-5).map(U=>U.slice(0,2)),ee=U=>{let K=o.tun.find(([V,H])=>U>V&&U<H);return K?16/((K[1]-U)**2+60):0},se=1,le=null,ye=new Qn(1,1,1);return{scenes:[{group:f,mats:[],update(){}}],late:(U,K,V,H,Y=K)=>{_.tick(),R.tick();let[j,te]=re(Y);_.want([...j,...G[0]]),R.want([...te,...G[1]]);let[fe,Me,_e]=X(Y);_.get(w(fe))?_.get(w(Me))||(_e=0):[fe,_e]=_.get(w(Me))?[Me,0]:[le??fe,0],_e>.995&&([fe,_e]=[Me,0]),le=fe,[[fe,1],[Me,_e]].forEach(([qe,Ae],at)=>{let Oe=_.get(w(qe)),He=I[at],k=He.material.uniforms,C=x[qe];He.visible=!!Oe&&Ae>.004,He.visible&&(k.tFar.value=Oe.tex,k.uAt.value.set(C.x,C.y,C.z),k.uTurn.value.set(Math.cos(C.th),Math.sin(C.th)),k.uCell.value.set(C.k%10*d,Math.floor(C.k/10)*m),k.uMix.value=Ae,k.uLead.value.set(C.k%10*b,(at*Math.ceil(x.length/10)+Math.floor(C.k/10))*M,fe===Me?0:at?1-_e:_e,0),k.uGain.value.fromArray(C.g))});let Se=$.find(qe=>qe.s>Y-1&&qe.s<Y+420);S.uHoleOn.value=Se?1:0,Se&&(S.uHole.value.copy(Se.mat),S.uRing.value=Se.ring);for(let qe of N){let Ae=qe.s1>Y-14&&qe.s0<Y+(qe.tube?700:Bm[1]+6);if(qe.mesh.visible=Ae,!Ae)continue;let at=R.get(L(qe.no)),Oe=qe.mesh.material.uniforms;qe.full=at?Math.min(1,qe.full+H*3+(H?0:1)):0,qe.tube?Oe.uFull.value=qe.full:qe.mesh.visible=!!at,Oe.tSheet.value=at?.tex||null}let Be=e.fv.dayAt(K-3+V*.35),q=1/Ie(Be+.042+ee(K),.042,1);se+=(q-se)*Math.min(1,H*(q>se?1.1:2.6));let Xe=e.fv.dayAt(K),Te=e.fv.lampAt(K);return ye.set(Xe+p.x*Te*1.6,Xe+p.y*Te*1.6,Xe+p.z*Te*1.6),{expo:se,dim:ye}},async ready(U){let[K,V]=re(U);await _.wait(K.slice(0,2)),await R.wait(V.slice(0,2))},shelves:[_,R],sheets:N,farMesh:I}}var Mf=`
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
`,gu=(i,e)=>{let t=s=>({value:new je(...s)}),n=i.yan;return{tSide:{value:e.light},tSideC:{value:e.colour},uSG:t(n.g),uSCG:t(i.rnk.g),uSide:t([n.left,n.w,n.d0,0]),uSideR:{value:new Ce(n.dl,n.dr)},uLast:t([i.yol.n-1,i.yrn.n-1,n.n-1,i.rnk.n-1])}},qm=(i,e,t)=>i+e+Mf+`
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
}`,_b=rt+`uniform vec3 uEye; uniform vec4 uWin; varying vec2 vF; varying vec3 vW, vN, vO; void main() { vO = position; vec3 v = position - uEye; float az = degrees(atan(v.x, -v.z)), el = degrees(atan(v.y, length(v.xz)));
  vF = vec2((az - uWin.x) / (uWin.y - uWin.x), (uWin.w - el) / (uWin.w - uWin.z)); vW = warpP(position); vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,Mb=rt+`uniform sampler2D tFar, tCliff; uniform vec4 uCl0[3]; varying vec2 vF; varying vec3 vW, vN, vO;
void main() {
  vec3 R = texture(tFar, clamp(vF, vec2(.001, .004), vec2(.999, .996))).rgb, c = R * R * 1.7; float o = max(max(-vF.x, vF.x - 1.) * 30., 0.);
  if (o > 0.) { // land the strip does not hold: dark rock in layers, snow on its ledges, grass lower down
    vec3 n = normalize(vN); float g = fbm(vO.xz * .004), r = fbm(vO.xz * .031), e = N2(vec2(vO.y * .021, g * .6)).g, k = .55 + 1.1 * max(dot(n, uSun), 0.);
    vec3 l = mix(vec3(.13, .115, .10) * (.5 + e), vec3(.80, .84, .82), smoothstep(.45, .68, e * .55 + r * .35 + n.y * .18)); l = mix(vec3(.52, .37, .17) * (.7 + .6 * r), l, smoothstep(60., 130., vO.y + (g - .5) * 90.)); c = mix(c, l * k, min(o, 1.)); }
  // the cliffs above the road's end: a frame of the film, thrown back from where it was taken
  vec4 w = vec4(vO, 1.); vec3 q = vec3(dot(uCl0[0], w), dot(uCl0[1], w), dot(uCl0[2], w));
  if (q.z > 250.) { vec2 u = q.xy / q.z; float f = smoothstep(-.02, .03, u.x) * smoothstep(1., .90, u.x) * smoothstep(-.03, .01, u.y) * smoothstep(1., .93, u.y); if (f > 0.) { vec3 K = texture(tCliff, clamp(u, vec2(.002), vec2(.998))).rgb; c = mix(c, K * K * 1.7, f); } }
  gl_FragColor = vec4(c, 1.); }`,bb=rt+`uniform sampler2D tFar, tShore; uniform vec4 uWin, uShoreBox; uniform vec2 uWindW; varying vec3 vW;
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
  c = mix(c, film * (1. + dot(sl, vec2(1.)) * 1.6), smoothstep(-2.6, -.7, el)); gl_FragColor = vec4(c, 1.); }`,Qs=160;function Xm(i,e){let t=e.cols,n=t.length,s=[];for(let d=0;d<i.n;d+=2){let m=i.s0+d*i.step,y=i.path(m);for(let b=1;b<n;b++){if(t[b]<12)continue;let M=i.yr[d]+i.rel[d*n+b-1]-e.sea-.25,E=i.yr[d]+i.rel[d*n+b]-e.sea-.25;if(E<0){let T=M>0?t[b-1]+(t[b]-t[b-1])*M/(M-E):t[b];s.push(y.x+T*Math.cos(y.th),y.z+T*Math.sin(y.th));break}}}if(s.length<4)return{tex:new mn(new Uint16Array([Ys.toHalfFloat(Qs)]),1,1,$n,sn),box:new je(0,0,0,0)};let r=1e9,a=-1e9,o=1e9,l=-1e9;for(let d=0;d<s.length;d+=2)r=Math.min(r,s[d]),a=Math.max(a,s[d]),o=Math.min(o,s[d+1]),l=Math.max(l,s[d+1]);r-=Qs+12,o-=Qs+12;let c=3,u=Math.ceil((a+Qs+12-r)/c),g=Math.ceil((l+Qs+12-o)/c),f=new Float32Array(u*g).fill(Qs*Qs),p=Math.ceil(Qs/c);for(let d=0;d+3<s.length;d+=2){let m=s[d],y=s[d+1],b=s[d+2]-m,M=s[d+3]-y,E=b*b+M*M;if(E>3600)continue;let T=Math.round((m+b/2-r)/c),v=Math.round((y+M/2-o)/c);for(let _=Math.max(v-p,0);_<=Math.min(v+p,g-1);_++)for(let R=Math.max(T-p,0);R<=Math.min(T+p,u-1);R++){let w=r+(R+.5)*c-m,L=o+(_+.5)*c-y,A=Math.min(Math.max((w*b+L*M)/(E||1),0),1),S=w-b*A,I=L-M*A,F=S*S+I*I;F<f[_*u+R]&&(f[_*u+R]=F)}}let h=new Uint16Array(u*g);for(let d=0;d<h.length;d++)h[d]=Ys.toHalfFloat(Math.sqrt(f[d]));let x=new mn(h,u,g,$n,sn);return x.minFilter=x.magFilter=Ct,x.needsUpdate=!0,{tex:x,box:new je(r,o,1/(u*c),1/(g*c))}}function Ym(i,e,t,n,s,r){return new pt(e,new ot({vertexShader:_b,fragmentShader:Mb,side:Vt,uniforms:{...i,tFar:{value:t},tCliff:{value:n},uCl0:{value:[0,4,8].map(o=>new je(...r.slice(o,o+4)))},uEye:{value:new Z(...s.eye)},uWin:{value:new je(...s.win)}}}))}function Zm(i,e,t,n,[s,r],a,o){let l=[],u=[],g=[];for(let p=40;p<23e3;p*=1.12)l.push(p);l.forEach(p=>{for(let h=0;h<=180;h++){let x=h/180*Math.PI*2;u.push(s+p*Math.sin(x),n-p*p/2/74e5,r-p*Math.cos(x))}});for(let p=0;p<l.length-1;p++)for(let h=0;h<180;h++){let x=p*181+h,d=x+180+1;g.push(x,x+1,d,x+1,d+1,d)}let f=new xt;return f.setAttribute("position",new _t(u,3)),f.setIndex(g),new pt(f,new ot({vertexShader:rt+"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:bb,side:Vt,uniforms:{...i,tFar:{value:e},uWin:{value:new je(...t.win)},tShore:{value:a.tex},uShoreBox:{value:a.box},uWindW:{value:o}}}))}var{LIMIT:Oo,START:Dn,FINISH:ei,JOINS:ws}=we,Ss=3,ki=1.75,bf=9.5,Jm=.075,vu=1.6,wa=we.hold,xu=i=>wa?Math.sqrt(wa[0]*.9/(.88*Math.max(Math.abs(i),1e-4))):99,Bo=i=>"best."+(Ss>2?Ss+".":"")+i,er=i=>{let e=0;for(;e<ws.length&&i>=ws[e];)e++;return e},Km={s:Dn,d:.55,v:0,psi:0,phi:0,steer:0,time:Oo,tuck:0,push:0,ph:0,brake:0,fall:0,slip:0,vib:0,inv:0,falls:0,snow:0,wasSnow:0,deep:0,gust:0,gustSoon:0,grade:Jm,windV:0,wob:0,over:0,bend:0,bendV:0,shake:0,snowT:0,runT:0,vmax:0};function $m(i,e){let t={...Km,mode:"load",t:0,roll:0,fdir:1,stand:1,count:0},n={l:0,r:0,u:0,d:0},s=4.9;function r(p){t.inv>0||t.fall>0||(t.fall=1e-4,t.fdir=p||1,t.falls++,t.shake=.35,e.thud(),e.spray(46,2.6))}function a(p,h,x){if(t.fall+=p/ki,t.v=Math.max(0,t.v-8.5*p),t.s+=t.v*p,t.d=Nt(t.d,Ie(t.d,h+.5,x-.5),Math.min(1,p*2.2)),t.phi*=1-p*3,t.psi*=1-p*3,Math.random()<t.v*p*5&&e.spray(2,1.2),t.fall<1)return;t.fall=0,t.inv=1.4,t.v=3.2,t.psi=t.phi=t.slip=0;let d=0,m=9;for(let y=h+.5;y<x-.4;y+=.15){let b=i.snowAt(t.s+3,y)+i.snowAt(t.s+8,y)+Math.abs(y-t.d)*.25;b<m&&(m=b,d=y)}t.d=Nt(t.d,d,.8)}let o=(p,h)=>Ie(we.wind(h,Je),0,1.2)*Je(.25,.85,.5+.5*Math.sin(p*.95+1.2)*Math.sin(p*.37+.4));function l(p){let h=i.scenes[er(t.s-s)],x=t.mode==="run";t.t+=p,x&&(t.time-=p,t.runT+=p),t.inv>0&&(t.inv-=p);let[d,m]=i.edges(t.s),y=Math.max(d-t.d,t.d-m),b=t.deep=Ie((y-.12)/.75,0,1);t.snow+=((y>0?1:i.snowAt(t.s,t.d))-t.snow)*Math.min(1,p*14);let M=t.snow;if(t.fall>0){a(p,d,m),x&&c();return}let E=x?n.r-n.l:0;t.steer+=Ie(E-t.steer,-p*5.5,p*5.5);let T=x&&n.u,v=x&&n.d,_=T&&!v&&t.v<bf;t.brake+=((v&&t.v>.4?1:0)-t.brake)*Math.min(1,p*7),t.push+=((_?1:0)-t.push)*Math.min(1,p*6),t.tuck+=((T&&!_&&!v?1:0)-t.tuck)*Math.min(1,p*4.5),t.push>.05?t.ph+=p*1.28:t.ph=.7;let R=Nt(.42,.185,Ie(t.v/14,0,1))*Math.min(1,19/Math.max(t.v,1))**.7*Nt(1,2.1,M)*(1-.25*t.tuck),w=t.wob>0?Math.sin(t.t*38)*.05*t.wob:0;if(t.wob=Math.max(0,t.wob-p*1.4),t.phi+=(t.steer*R+w-t.phi)*Math.min(1,p*Nt(5.2,3,M)),t.psi+=(t.phi-t.psi)*Math.min(1,p*Nt(7.5,1.05,M)*(.35+.65*Math.min(1,9/Math.max(3,t.v)))),t.psi-=h.kappa(t.s)*t.v*p*Nt(.12,.85,M),wa){let F=h.kappa(t.s),z=t.v*t.v*Math.abs(F)*(1-Nt(.12,.85,M)),O=Nt(wa[0],wa[1],M),B=t.over=z/O-1;B>0&&(t.psi-=Math.sign(F)*((z-O)/Math.max(t.v,4))*p,t.v=Math.max(0,t.v-p*(1.5+5*Math.min(B,1.5))),t.shake=Math.max(t.shake,.06*Math.min(1,B)),x&&Math.random()<p*30*Math.min(1,B)&&e.spray(1,0),B>1.1&&t.v>9&&r(-Math.sign(F))),t.bend=0;for(let D=6;D<Math.max(70,t.v*4.5);D+=4){let J=h.kappa(t.s+D),N=xu(J);if(N<26&&t.v*t.v>N*N+2*4.2*Math.max(0,D-t.v*.6)){t.bend=Math.sign(J),t.bendV=Math.min(N,xu(h.kappa(t.s+D+6)),xu(h.kappa(t.s+D+12)));break}}}let L=t.slip;t.slip=t.phi-t.psi,Math.abs(L)>.2&&M<.35&&t.wasSnow>.6&&t.v>9&&(t.wob=Math.min(1.4,Math.abs(L)*4),t.shake=Math.max(t.shake,.12),t.v*=.95,Math.abs(L)>.37&&r(Math.sign(L))),t.wasSnow=Nt(t.wasSnow,M,Math.min(1,p*6)),t.gust=o(t.t,t.s),t.gustSoon=Math.max(o(t.t+vu/2,t.s+t.v*vu/2),o(t.t+vu,t.s+t.v*vu)),t.windV+=((x?t.gust*Nt(we.windPush[0],we.windPush[1],M)*Je(.4,3.5,t.v):0)-t.windV)*Math.min(1,p*3),t.grade+=(h.fall(t.s)-t.grade)*Math.min(1,p*2.5);let A=Math.sqrt(Ie((t.grade-.012)/(Jm-.012),.12,1.25)),S=(Nt(21.5,13,M)+Nt(7.5,3,M)*t.tuck)*A*(1-.7*b),I=(S-t.v)*(t.v<S?.075+.05*t.tuck:.42);if(x||(I=t.mode==="end"?-t.v*.55:0),t.push>.3){let F=t.ph%1;F>.06&&F<.56&&(I+=Nt(5.6,3,M)*t.push)}if(I-=t.brake*Nt(6.8,3,M)*(t.v>.2?1:0)+b*(2.5*Je(.3,2.5,t.v)+t.v*.75),t.v=Math.max(0,t.v+I*p),x&&t.v<.6&&!T&&!v&&(t.v+=.5*p),t.s+=t.v*Math.cos(t.psi)*p,t.d+=(t.v*Math.sin(t.psi)+t.windV)*p,t.roll+=t.v*p/.037,t.vib=Ie(t.v/18,0,1)*Nt(1,.35,M),x&&t.v>t.vmax&&(t.vmax=t.v),b>.62&&t.v>6.5&&r(Math.sign(t.d)),y>1.05&&(t.d+=(t.d>0?-1:1)*(y-1.05),t.psi*=.6,t.v>4&&(t.v*=1-p*3)),x&&(M>.5&&(t.snowT+=p),c()),M>.45&&t.v>4||b>.1||t.brake>.5&&t.v>2){let F=t.v*p*(M*3.2+b*8+t.brake*3+Math.abs(t.slip)*14);e.spray(Math.floor(F)+(Math.random()<F%1?1:0),0)}}function c(){t.s>=ei?u(!0):t.time<=0&&u(!1)}function u(p){t.mode="end";let h=p?(t.s-ei)/Math.max(1,t.v*Math.cos(t.psi)):0,x=Math.min(Oo,t.runT-h);e.end({ok:p,t:x,falls:t.falls,snow:t.runT?t.snowT/t.runT:0,avg:(Math.min(t.s,ei)-Dn)/Math.max(1,x)*3.6,top:t.vmax*3.6,left:Math.max(0,ei-t.s)})}let g={aim:.4,next:0};function f(){if(n.u=1,n.d=0,wa){let h=i.scenes[0],x=99;for(let d=0;d<150;d+=3)x=Math.min(x,Math.sqrt(xu(h.kappa(t.s+d))**2*.86+2*4.6*Math.max(0,d-6)));t.v>x?(n.u=0,n.d=1):t.v>x-1.2&&(n.u=0)}if(t.t>g.next){g.next=t.t+.25;let[h,x]=i.edges(t.s+t.v*.8),d=1e9;for(let m=h+.35;m<x-.35;m+=.12){let y=Math.abs(m-t.d)*.35+Math.max(0,.7-(m-h))*2+Math.max(0,.7-(x-m))*2;for(let b of[.35,.7,1.1,1.6])y+=i.snowAt(t.s+t.v*b,m);y<d&&(d=y,g.aim=m)}}let p=g.aim-t.d-Math.sin(t.psi)*t.v*.4;n.r=p>.1?1:0,n.l=p<-.1?1:0}return{G:t,K:n,step:l,demo:f,restart(){Object.assign(t,Km,{count:3.2,mode:"count"}),g.next=0},release(){n.l=n.r=n.u=n.d=0},setBack(p){s=p}}}var wf=we.HOUSES,wb=new Z,Sb=new Z;function jm(i,e,t,n=1){let s=Array.from({length:t},()=>new Float64Array(t+1));i.forEach((r,a)=>{let o=r/n,l=[1];for(let c=1;c<t;c++)l.push(l[c-1]*o);for(let c=0;c<t;c++){for(let u=0;u<t;u++)s[c][u]+=l[c]*l[u];s[c][t]+=l[c]*e[a]}});for(let r=0;r<t;r++){let a=r;for(let o=r+1;o<t;o++)Math.abs(s[o][r])>Math.abs(s[a][r])&&(a=o);[s[r],s[a]]=[s[a],s[r]];for(let o=0;o<t;o++)if(o!==r&&s[r][r]){let l=s[o][r]/s[r][r];for(let c=r;c<=t;c++)s[o][c]-=l*s[r][c]}}return s.map((r,a)=>(r[a]?r[t]/r[a]:0)/n**a)}async function Qm(){let i=await Ui(we.dir+"world.json"),e=await yi(we.dir+"world.bin"),t=([w,L])=>new Float32Array(e,w,L),n=([w,L])=>new Int16Array(e,w,L),s=([w,L])=>new Int8Array(e,w,L),r=t(i.edge),a=new Uint8Array(e,i.snowData[0],i.snowData[1]),o=i.L,l=w=>(w=Math.abs(w),w>o&&(w=2*o-w),Math.min(Math.max(w,0),o-.3)),c=(w,L)=>{let A=Math.min(Math.max(Math.floor(L),0),w.length-2),S=Math.min(Math.max(L-A,0),1);return w[A]+(w[A+1]-w[A])*S},u=w=>{let L=l(w)/i.edgeStep,A=Math.min(Math.floor(L),r.length/2-2),S=L-A;return[r[A*2]*(1-S)+r[A*2+2]*S,r[A*2+1]*(1-S)+r[A*2+3]*S]},[g,f,p]=i.snow,h=(w,L)=>{let A=Math.min(Math.max(l(w)/p,0),f-1.01),S=Math.min(Math.max((L/i.half*.5+.5)*g-.5,0),g-1.01),I=A|0,F=S|0,z=S-F,O=A-I,B=(D,J)=>a[D*g+J];return((B(I,F)*(1-z)+B(I,F+1)*z)*(1-O)+(B(I+1,F)*(1-z)+B(I+1,F+1)*z)*O)/255},x=we.tongues,d=(w,L)=>{let A=-1,S=0;for(let[I,F,z,O]of x){let B=(w-I)/(F*1.3);if(Math.abs(B)>=1)continue;let D=u(w)[z<0?0:1],J=O*(1-B*B)**1.7*(1-.35*B),N=J-(L-D)*-z;N>A&&(A=N,S=J)}return[Math.min(A,3),S]},m=(w,L)=>Math.min(1,Math.max(0,d(w,L)[0]/.45)),[y,b]=i.grip||[.14,.42],M=(w,L)=>{let A=(h(w,L)-y)/b;return A=Math.min(Math.max(A,0),1),Math.max(A*A*(3-2*A),m(w,L))},E=we.WARP,T=new URLSearchParams(location.search).get("egim"),v=i.scenes.map((w,L)=>{let A={k:L,meta:w,m:w.m,s0:w.s0,step:w.step,n:w.n,px:t(w.px),pz:t(w.pz),th:t(w.th),yr:t(w.yr),rel:w.rel16?Float32Array.from(n(w.rel16),O=>O/50):t(w.rel),hf:n(w.hf),nxf:s(w.nxf),nzf:s(w.nzf),lap:s(w.lap),sv:w.sv?new Uint8Array(e,w.sv[0],w.sv[1]):null,svf:w.svf?new Uint8Array(e,w.svf[0],w.svf[1]):null,cam:w.cam,warp:E[L]},S=we.LIFT?.[L],I=O=>Math.min(Math.max(Math.round((O-w.s0)/w.step),0),w.n-1);if(A.liftU={on:0,zf:0,sc:1,zr:[0,1],a:[0,0,0,0],b:[0,0,0,0],x:[0,0,0,0],w:[0,1,0,0],h:0},S&&T!=="0"){let O=I(S.from??we.START),B=I(S.to??we.FINISH),D=Math.max(O-Math.round((S.back??200)/w.step),0),J=Math.min(B+Math.round((S.on??160)/w.step),w.n-1),N=U=>{if(T!==null)return+T;let K=S.net;if(!Array.isArray(K))return K;let V=0;for(;V<K.length-2&&U>K[V+1][0];)V++;let H=Math.min(Math.max((U-K[V][0])/(K[V+1][0]-K[V][0]),0),1);return K[V][1]+(K[V+1][1]-K[V][1])*H},ne=U=>{let K=0,V=0;for(let H=Math.max(U-22,0);H<=Math.min(U+22,w.n-1);H++,V++)K+=A.yr[H]+w.m*A.pz[H];return K/V},$=[],X=[],re=[],G=ne(B),ee=0,se=new Float64Array(w.n);for(let U=B+1;U<=J;U++)se[U]=ee-=N(w.s0+U*w.step)*w.step;ee=0;for(let U=B-1;U>=D;U--)se[U]=ee+=N(w.s0+U*w.step)*w.step;for(let U=D;U<=J;U+=2)$.push(A.pz[U]),X.push(A.px[U]),re.push(se[U]+G-ne(U));let le=A.pz[B],ye=A.pz[O]-le||1,de=jm($.map(U=>(U-le)/ye),re,7);A.liftU={on:1,zf:le,sc:ye,zr:[Math.min(A.pz[D],A.pz[J]),Math.max(A.pz[D],A.pz[J])],a:de.slice(0,4),b:[...de.slice(4),0],x:jm($,X,4,Math.max(...$.map(Math.abs),1)),w:[S.r0??260,S.r1??2400,i.sea??0,S.sea?.[0]??0],h:i.sea!==void 0&&S.sea?S.sea[1]:0}}let F=O=>O>30?O:Math.log(1+Math.exp(O)),z=(O,B,D)=>(D=Math.min(Math.max((D-O)/(B-O),0),1),D*D*(3-2*D));return A.lift=(O,B,D)=>{let{on:J,zf:N,sc:ne,zr:$,a:X,b:re,x:G,w:ee,h:se}=A.liftU;if(!J)return 0;let le=$[1]-55*F(($[1]-D)/55);le=$[0]+55*F((le-$[0])/55);let ye=(le-N)/ne,de=X[0]+ye*(X[1]+ye*(X[2]+ye*(X[3]+ye*(re[0]+ye*(re[1]+ye*re[2]))))),U=1-z(ee[0],ee[1],Math.abs(O-(((G[3]*D+G[2])*D+G[1])*D+G[0])));return se>0&&(U*=Math.min(Math.max((B-ee[2]-ee[3])/(se-ee[3]),0),1)),de*U},A.warpZ=O=>{if(!A.warp)return O;let{u0:B,c:D,w:J}=A.warp,N=(-O-B)/J,ne=N>30?N:Math.log(1+Math.exp(N));return O+(1-1/D)*ne*J},A.path=O=>{let B=(O-A.s0)/A.step;return{x:c(A.px,B),z:c(A.pz,B),th:c(A.th,B),y:c(A.yr,B)}},A.sunAt=O=>A.sv?A.sv[Math.min(Math.max(Math.round((O-A.s0)/A.step),0),A.n-1)*i.cols.length+30]/255:1,A.kappa=O=>{let B=(O-A.s0)/A.step;return(c(A.th,B+3)-c(A.th,B-3))/(6*A.step)},A.relAt=(O,B)=>{let D=i.cols,J=Math.min(Math.max((O-A.s0)/A.step,0),A.n-1.01),N=J|0,ne=J-N,$=0;for(;$<D.length-2&&D[$+1]<B;)$++;let X=Math.min(Math.max((B-D[$])/(D[$+1]-D[$]),0),1),re=D.length,G=(ee,se)=>A.rel[ee*re+se];return(G(N,$)*(1-X)+G(N,$+1)*X)*(1-ne)+(G(N+1,$)*(1-X)+G(N+1,$+1)*X)*ne},A.bank=(O,B)=>{if(we.id==="h3")return 0;let[D,J]=u(O),N=Math.max(D-B,B-J,0),ne=($,X,re)=>(re=Math.min(Math.max((re-$)/(X-$),0),1),re*re*(3-2*re));return ne(0,.8,N)*.13+ne(.7,3.2,N)*.12*(1-ne(5,14,N))+ne(.1,1.5,N)*.05*Math.sin(O*.9+B)*Math.sin(O*.37-B*1.3)},A.at=(O,B=0,D=0,J=new Z)=>{let N=A.path(O),ne=N.x+B*Math.cos(N.th),$=N.z+B*Math.sin(N.th),X=N.y+A.relAt(O,B)+A.bank(O,B);return J.set(ne,X+D+A.m*$+A.lift(ne,X,$),A.warpZ($))},A.fall=O=>(A.at(O-2,0,0,wb).y-A.at(O+2,0,0,Sb).y)/4,_(A,wf[L]),A});function _(w,L){let A=i.cols,S=(z,O)=>{let B=w.path(z),D=B.y+w.relAt(z,O),J=B.z+O*Math.sin(B.th);return D+w.m*J+w.lift(B.x+O*Math.cos(B.th),D,J)},I=L.map(([z,O,B])=>[z,O,S(z,O)+B]),F=[];for(let z=0;z<w.n;z++)A.forEach((O,B)=>{let D=w.s0+z*w.step,J=0,N=0;for(let[ne,$,X]of I){let re=1-Je(6.5,16,Math.hypot(D-ne,O-$));re>0&&(J+=re,N+=re*(X-S(D,O)))}J&&F.push([z*A.length+B,N/Math.max(1,J)])});for(let[z,O]of F)w.rel[z]+=O}let R=we.lit?await Ui(we.dir+"esya.json"):null;return i.ot&&(i.grass={ot:i.ot,otData:new Uint8Array(e,i.ot.data[0],i.ot.data[1])}),{meta:i,scenes:v,edges:u,edge:r,tongueField:d,snowAt:M,half:i.half,extra:R}}function Sf(i){let[e,t]=i.meta.fr,n=new Float32Array(e*t*3),s=new Float32Array(e*t*3),r=new Float32Array(e*t),a=i.svf?new Float32Array(e*t):null,[o,l,c,u=0,g=0]=i.meta.far||[90,6800,64],f=new Uint32Array((e-1)*(t-1)*6);for(let x=0;x<e;x++){let d=Math.exp(Math.log(o)+(Math.log(l)-Math.log(o))*x/(e-1));for(let m=0;m<t;m++){let y=(-c+2*c*m/(t-1))*Math.PI/180,b=x*t+m;n[b*3]=u+d*Math.sin(y),n[b*3+1]=i.hf[b]/20,n[b*3+2]=g-d*Math.cos(y);let M=i.nxf[b]/127,E=i.nzf[b]/127;s[b*3]=M,s[b*3+2]=E,s[b*3+1]=Math.sqrt(Math.max(.02,1-M*M-E*E)),r[b]=i.lap[b]/60,a&&(a[b]=i.svf[b]/255)}}let p=0;for(let x=0;x<e-1;x++)for(let d=0;d<t-1;d++){let m=x*t+d;f[p++]=m,f[p++]=m+1,f[p++]=m+t,f[p++]=m+1,f[p++]=m+t+1,f[p++]=m+t}let h=new xt;return h.setAttribute("position",new ht(n,3)),h.setAttribute("normal",new ht(s,3)),h.setAttribute("aLap",new ht(r,1)),a&&h.setAttribute("aSv",new ht(a,1)),h.setIndex(new ht(f,1)),h}var zo=`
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
`,Eb=zo+`
void main() { vec2 u = vUv; float n1 = fb(u, 24, 4, 11), n2 = vn(u, 900, 5), n3 = vn(u, 420, 6);
  float h = .16 + .12 * n3 + .06 * n2, al = .115 + .05 * n3 + .05 * n2; vec3 id; vec2 w = u + (vec2(vn(u, 300, 1), vn(u, 300, 2)) - .5) * .0016;
  for (int L = 0; L < 3; L++) { int per = L == 0 ? 430 : L == 1 ? 215 : 128; float den = L == 0 ? .85 : L == 1 ? .80 : .66; float m = chip(w, per, 100 + L * 9, den, L == 2 ? vec2(.36, .62) : vec2(.34, .60), id); float k = smoothstep(1.04, .86, m); if (k <= 0.) continue;
    float tone = .20 + .15 * id.z + .035 * (n1 - .5); if (id.x > .90) tone = .46 + .18 * id.y; if (id.y < .12) tone = .11; tone *= .90 + .20 * n2; float top = (L == 0 ? .40 : L == 1 ? .58 : .78) + .16 * (id.y - .5) - .10 * pow(min(m, 1.), 4.) + .05 * (n2 - .5);
    h = mix(h, top, k); al = mix(al, tone, k); al *= 1. - .45 * smoothstep(.10, .0, abs(m - 1.03)) * step(1., float(L) + .5); }
  oC = vec4(h, al, 0., 1.); }`,Tb=zo+`
float ridge(vec2 u, int px, int py, int seed) { float a = 0., t = 0., w = .55; for (int i = 0; i < 4; i++) { vec2 q = u; int per = px; vec2 p = q * vec2(float(px), float(py)), I = floor(p), f = p - I; f = f * f * (3. - 2. * f); ivec2 c = ivec2(I);
    #define H(o) h3(ivec2((c.x + o.x) - px * ((c.x + o.x) / px), (c.y + o.y) - py * ((c.y + o.y) / py)), 4096, seed + i).x
    float v = mix(mix(H(ivec2(0)), H(ivec2(1, 0)), f.x), mix(H(ivec2(0, 1)), H(ivec2(1)), f.x), f.y); v = 1. - abs(2. * v - 1.); a += w * v * v; t += w; w *= .5; px *= 2; py *= 2; } return a / t; }
void main() { vec2 u = vUv; vec2 wv = (vec2(fb(u, 5, 3, 3), fb(u, 5, 3, 4)) - .5); float big = fb(u, 4, 4, 21); vec2 q = fract(u + wv * .045);
  float sas = ridge(q, 5, 14, 40), rip = ridge(fract(q + .37), 12, 46, 60); float soft = fb(u + wv * .02, 22, 4, 30), rough = fb(u, 150, 4, 33), patchy = smoothstep(.42, .62, fb(u, 6, 3, 50));
  float h = .30 * big + .30 * sas * (.35 + .65 * (1. - patchy)) + .10 * rip * (1. - .5 * patchy) + .16 * soft + .075 * rough * (.35 + patchy) ; vec3 id; float c = chip(u, 46, 300, .10 + .10 * patchy, vec2(.10, .34), id); h += .10 * sqrt(max(0., 1. - min(c, 1.) * min(c, 1.))) * (.5 + .5 * id.z);
  oC = vec4(h, 1., 0., 1.); }`,Ab=zo+`
void main() { vec2 u = vUv; float h = 0.; vec2 w = u + (vec2(fb(u, 40, 3, 1), fb(u, 40, 3, 2)) - .5) * .020; vec3 id; float gate = smoothstep(.40, .60, fb(u, 5, 3, 9));
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 13 : L == 1 ? 29 : L == 2 ? 62 : 130; float sz = L == 0 ? 1. : L == 1 ? .52 : L == 2 ? .27 : .13; float den = (L == 0 ? .30 : L == 1 ? .42 : L == 2 ? .52 : .60) * (.25 + .75 * gate);
    float m = chip(w + float(L) * .137, per, 400 + L * 17, den, vec2(.16, .52), id); float b = sqrt(max(0., 1. - min(m, 1.) * min(m, 1.))); float n = fb(u, per * 5, 3, 500 + L); b *= .72 + .5 * n; h = max(h, h * .45 + sz * b * (.45 + .55 * id.z)); }
  h += .05 * fb(u, 160, 3, 77); oC = vec4(h, 1., 0., 1.); }`,Rb=zo+`
void main() { vec2 u = vUv; vec3 id; float c = chip(u, 96, 5, .9, vec2(.35, .62), id); float c2 = chip(u, 190, 8, .9, vec2(.35, .62), id); float h = .42 * fb(u, 34, 4, 3) + .30 * (1. - min(c, 1.)) + .22 * (1. - min(c2, 1.)) + .06 * vn(u, 256, 2); oC = vec4(h, 1., 0., 1.); }`,Cb=zo+`
void main() { vec2 u = vUv, w = u + (vec2(fb(u, 60, 4, 1), fb(u, 60, 4, 2)) - .5) * .030; float h = 0., fine = fb(u, 170, 3, 40), fib = vn(u, 420, 41); vec3 id;
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 9 : L == 1 ? 17 : L == 2 ? 33 : 61; float m = chip(w + float(L) * .211, per, 600 + L * 13, L == 0 ? .55 : .62, vec2(.30, .72), id); float b = max(0., 1. - m * m) * (.35 + .65 * id.z) * (L == 0 ? 1. : L == 1 ? .92 : L == 2 ? .80 : .66); h = max(h, b); }
  h = clamp(h * (.72 + .56 * fine) + (fib - .5) * .16 * smoothstep(.02, .2, h), 0., 1.); oC = vec4(h, clamp(.10 + .55 * fine * fine + .55 * fib * fib, 0., 1.), 0., 1.); }`,Lb=`
precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tH; uniform float uStr, uMode; uniform vec2 uCav;
void main() { ivec2 s = textureSize(tH, 0), p = ivec2(gl_FragCoord.xy); 
  #define T(x, y) texelFetch(tH, (p + ivec2(x, y) + s) % s, 0).r
  float l = T(-1, 0), r = T(1, 0), d = T(0, -1), u = T(0, 1), a = T(-1, -1), b = T(1, -1), c = T(-1, 1), e = T(1, 1); vec2 g = vec2((r - l) * 2. + (b + e - a - c), (u - d) * 2. + (c + e - a - b)) / 8. * uStr; vec3 n = normalize(vec3(-g, 1.));
  vec2 ha = texelFetch(tH, p, 0).rg; float cav = 0.; for (int i = 0; i < 4; i++) { float L = uCav.x + float(i) * uCav.y; cav += textureLod(tH, vUv, L).r - ha.x; } cav *= .25; oC = vec4(n.xy * .5 + .5, ha.x, uMode > .5 ? ha.y : clamp(1. - max(cav, 0.) * 4.5 + min(cav, 0.) * -.6 - .12, 0., 1.)); }`,e0="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }";function Ef(i){let e=new pt(new xt().setAttribute("position",new _t([-1,-1,0,3,-1,0,-1,3,0],3))),t=new zn,n=new Fi;e.frustumCulled=!1,t.add(e);let s=(c,u)=>{e.material=c,i.setRenderTarget(u),i.render(t,n)},r=new ot({glslVersion:vi,vertexShader:e0,fragmentShader:Lb,uniforms:{tH:{value:null},uStr:{value:1},uMode:{value:0},uCav:{value:new Ce(3,1)}},depthTest:!1,depthWrite:!1}),a=(c,u,g,f,p,h)=>{let x={wrapS:Yn,wrapT:Yn,depthBuffer:!1},d=new Ht(u,u,{...x,type:sn,minFilter:Rn,generateMipmaps:!0}),m=new Ht(u,u,{...x,minFilter:Rn,generateMipmaps:!0,anisotropy:h}),y=new ot({glslVersion:vi,vertexShader:e0,fragmentShader:c,depthTest:!1,depthWrite:!1});return s(y,d),r.uniforms.tH.value=d.texture,r.uniforms.uStr.value=g,r.uniforms.uMode.value=f,r.uniforms.uCav.value.set(...p),s(r,m),y.dispose(),d.dispose(),m.texture},o=c=>Math.min(c,En.aniso,i.capabilities.getMaxAnisotropy()),l={asphalt:a(Eb,En.stone,.0035*En.stone/1.6,1,[2,1],o(8)),crust:a(Tb,En.crust,.085*En.crust/6,0,[4,1.2],o(6)),clods:a(Ab,1024,.11*1024/3,0,[3,1],o(4)),grain:a(Rb,512,.0045*512/.4,0,[2,1],o(4)),scrub:a(Cb,1024,.25*1024/12,1,[2,1],o(4))};return i.setRenderTarget(null),r.dispose(),e.geometry.dispose(),l}var Gt=512,Tf=null;function t0(){let i=Tf=new Uint8Array(Gt*Gt*4),e=1234567,t=()=>(e=e*48271%2147483647)/2147483647;[[4,5],[8,5],[16,5]].forEach(([s,r],a)=>{let o=new Float32Array(Gt*Gt),l=1,c=9,u=-9;for(let g=0,f=s;g<r;g++,f*=2,l*=.55){let p=Float32Array.from({length:f*f},t);for(let h=0;h<Gt;h++){let x=h/Gt*f,d=x|0,m=x-d,y=m*m*(3-2*m),b=(d+1)%f;for(let M=0;M<Gt;M++){let E=M/Gt*f,T=E|0,v=E-T,_=v*v*(3-2*v),R=(T+1)%f;o[h*Gt+M]+=l*((p[d*f+T]*(1-_)+p[d*f+R]*_)*(1-y)+(p[b*f+T]*(1-_)+p[b*f+R]*_)*y)}}}for(let g of o)g<c&&(c=g),g>u&&(u=g);for(let g=0;g<Gt*Gt;g++)i[g*4+a]=(o[g]-c)/(u-c)*255});for(let s=0;s<Gt;s++)for(let r=0;r<Gt;r++){let a=(o,l)=>i[((s*o+l)%Gt*Gt+(r*o+l)%Gt)*4];i[(s*Gt+r)*4+3]=a(1,0)*.55+a(2,87)*.27+a(4,210)*.18}let n=new mn(i,Gt,Gt);return n.wrapS=n.wrapT=Yn,n.minFilter=Rn,n.magFilter=Ct,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Af(i,e,t){i=i*Gt-.5,e=e*Gt-.5;let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=(l,c)=>Tf[((c%Gt+Gt)%Gt*Gt+(l%Gt+Gt)%Gt)*4+t];return((o(n,s)*(1-r)+o(n+1,s)*r)*(1-a)+(o(n,s+1)*(1-r)+o(n+1,s+1)*r)*a)/255}var n0=(i,e)=>Af(i,e,3),Rf=(i,e)=>Tf.subarray((e*Gt+i)*4,(e*Gt+i)*4+4);var i0=`
// x: dense patches (scrub belt, straw), y: scattered growth. 0..1
vec2 growth(int k, vec2 sd) {
  float d = sd.y, a = abs(d), m = fbm(sd * vec2(.0085, .026) + .6), n = N2(sd * vec2(.021, .034) + .13).g, belt = 0., loose = 0.;
  if (k == 0) { belt = d > 0. ? smoothstep(8., 12., d) * smoothstep(50., 26., d) * smoothstep(.50, .62, m) : smoothstep(11., 17., a) * smoothstep(80., 34., a) * smoothstep(.555, .64, m); loose = smoothstep(13., 34., a) * smoothstep(.40, .72, n * .7 + m * .3) * .62; }
  else if (k == 1) { belt = smoothstep(8.5, 11.5, d) * smoothstep(48., 28., d) * smoothstep(.43, .53, m); loose = smoothstep(9., 26., a) * smoothstep(.36, .70, n * .7 + m * .3) * (d > 0. ? .74 : .60); }
  else loose = smoothstep(9., 24., a) * smoothstep(.38, .74, n * .65 + m * .35) * .66;
  return vec2(belt, loose);
}
`;function s0(i,e,t){let n=Math.abs(t),s=n0(e*.0085+.6,t*.026+.6),r=Af(e*.021+.13,t*.034+.13,1),a=0,o=0,l=(c,u,g)=>c<u?Je(c,u,g):1-Je(u,c,g);return i===0?(a=t>0?l(8,12,t)*l(50,26,t)*l(.5,.62,s):l(11,17,n)*l(80,34,n)*l(.555,.64,s),o=l(13,34,n)*l(.4,.72,r*.7+s*.3)*.62):i===1?(a=l(8.5,11.5,t)*l(48,28,t)*l(.43,.53,s),o=l(9,26,n)*l(.36,.7,r*.7+s*.3)*(t>0?.74:.6)):o=l(9,24,n)*l(.38,.74,r*.65+s*.35)*.66,[a,o]}var Ho=4.4,Vo=1.5,Cf=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),yu=(i,e)=>(i%e+e)%e;function Pb(i,e){let[t,n,s]=Rf(yu(i*37+11,512),yu(e*59+23,512)),r=[(31*t+17*n+7*s)%97/97,(13*t+29*n+53*s)%89/89,(7*t+3*n+41*s)%83/83,(19*t+47*n+5*s)%79/79];return{u:r,a:Ho-.3-.55*r[1],b:.3+(Vo-.6)*r[2],r:.05+.14*r[3]*r[3]}}var Ib=(i,e,t,n,s)=>(.035+.4*Cf(.56,.74,Rf(yu(Math.floor(i*.11),512),yu(Math.floor(e*.11),512))[1]/255)+.3*Cf(520,300,t)*(n<0?1:.4))*Cf(1.1,2.4,s)*(Math.abs(n)<75?1:0),r0=`
  if (o > .2 && D < 170.) {
    const vec2 RC = vec2(${Ho.toFixed(1)}, ${Vo.toFixed(1)}); vec2 sg = normalize(uSun.xz), tg = vec2(-sg.y, sg.x), P = vec2(dot(vW.xz, sg), dot(vW.xz, tg)), ci = floor(P / RC);
    vec3 b = floor(texelFetch(uNoise, ivec2(mod(ci * vec2(37., 59.) + vec2(11., 23.), 512.)), 0).rgb * 255. + .5);
    vec4 u = fract(vec4(dot(b, vec3(31., 17., 7.)) / 97., dot(b, vec3(13., 29., 53.)) / 89., dot(b, vec3(7., 3., 41.)) / 83., dot(b, vec3(19., 47., 5.)) / 79.));
    vec2 c0 = vec2(RC.x - .30 - .55 * u.y, .30 + (RC.y - .60) * u.z), q = P - ci * RC - c0, wo = sg * q.x + tg * q.y, sw = sg * (ci.x * RC.x + c0.x) + tg * (ci.y * RC.y + c0.y);
    float ds = d - dot(wo, lat.xz), s_ = s - dot(wo, fwd.xz), os = max(vR.z - ds, ds - vR.w);   // the stone's own place along and across the road
    float p = (.035 + .40 * smoothstep(.56, .74, texelFetch(uNoise, ivec2(mod(floor(sw * .11), 512.)), 0).g) + .30 * smoothstep(520., 300., s_) * (ds < 0. ? 1. : .4)) * smoothstep(1.1, 2.4, os) * step(abs(ds), 75.);
    if (u.x < p) { float r = .05 + .14 * u.w * u.w, t = -q.x / (r * 10.5), wd = r * mix(1.05, .3, sat(t));
      gSun *= 1. - .92 * smoothstep(wd, wd * .4, abs(q.y)) * step(q.x, r * .5) * smoothstep(1., .7, t) * mix(1., .6, sat(t)) * smoothstep(170., 90., D); } }
`;function a0(i,e,t){let n=Math.hypot(t.x,t.z),s=[t.x/n,t.z/n],r=[-s[1],s[0]],a=e.s0+(e.n-4)*e.step,o=[],l=[1e9,1e9],c=[-1e9,-1e9];for(let g=0;g<e.n;g++){let f=[e.px[g]*s[0]+e.pz[g]*s[1],e.px[g]*r[0]+e.pz[g]*r[1]];for(let p of[0,1])l[p]=Math.min(l[p],f[p]-80),c[p]=Math.max(c[p],f[p]+80)}let u={x:0,y:0,z:0,set(g,f,p){return this.x=g,this.y=f,this.z=p,this}};for(let g=Math.floor(l[1]/Vo);g<=c[1]/Vo;g++)for(let f=Math.floor(l[0]/Ho);f<=c[0]/Ho;f++){let p=Pb(f,g);if(p.u[0]>=.735)continue;let h=f*Ho+p.a,x=g*Vo+p.b,d=s[0]*h+r[0]*x,m=s[1]*h+r[1]*x,y=0,b=1e18;for(let L=0;L<e.n;L+=8){let A=(d-e.px[L])**2+(m-e.pz[L])**2;A<b&&([b,y]=[A,L])}if(b>8100)continue;for(let L=Math.max(0,y-8),A=Math.min(e.n-1,y+8);L<=A;L++){let S=(d-e.px[L])**2+(m-e.pz[L])**2;S<b&&([b,y]=[S,L])}let M=e.s0+y*e.step,E=e.path(M);for(let L=0;L<3;L++)M+=(d-E.x)*Math.sin(E.th)-(m-E.z)*Math.cos(E.th),E=e.path(M);let T=(d-E.x)*Math.cos(E.th)+(m-E.z)*Math.sin(E.th);if(M<e.s0+6||M>a)continue;let[v,_]=i.edges(M);if(p.u[0]>=Ib(d,m,M,T,Math.max(v-T,T-_)))continue;let R=e.at(M,T,0,u).y,w=p.u;o.push([d,R,m,p.r,w[1]*6.283,1+.5*w[2],.6+.3*w[1],.85+.45*w[0]*1.36,M])}return o}var Cr=16.5,Lf=.3,Sa=64,_u=8,Pf=`
uniform sampler2D tDrift; uniform float uL; varying vec4 vR; // s, d, left edge, right edge
float mapS(float s) { s = abs(s); return s > uL ? 2. * uL - s : s; }
vec2 tongue(vec2 sd) { return textureLod(tDrift, vec2((sd.y + ${_u}.) / ${_u*2}., (sd.x / ${Lf} + .5) / float(textureSize(tDrift, 0).y)), 0.).rg; } // metres inside the drift, drift length there
// where the plough left its clods: a broken band beside the asphalt
float clodBand(float s, float o, float side) {
#ifdef H3
  return 0.;
#endif
  float g = N2(vec2(s * .0061, side * .21 + .4)).r * .6 + N2(vec2(s * .023, side * .37 + .1)).g * .4; return smoothstep(.12, .45, o) * smoothstep(3.0, 1.0, o) * smoothstep(.40, .62, g) + smoothstep(1.5, 4., o) * smoothstep(.62, .74, g) * .35; }
`,Fb=rt+Pf+`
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
  float edge = 1. - smoothstep(${(Cr-3).toFixed(1)}, ${Cr.toFixed(1)}, abs(d)), off = smoothstep(.05, .7, o);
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
}`,Db=rt+`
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
`,Nb=rt+Pf+i0+`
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
}`;function If(i,e,t,n,s){let r=i.meta,a=r.cols,o=At,l=($,X,re,G,ee)=>{let se=new mn($,X,re,G,ee);return se.minFilter=se.magFilter=o,se.needsUpdate=!0,se},c=Math.ceil((r.L+40)/Lf),u=new Uint16Array(c*Sa*2),g=Ys.toHalfFloat;for(let $=0;$<c;$++)for(let X=0;X<Sa;X++){let[re,G]=i.tongueField($*Lf,-_u+(X+.5)*_u*2/Sa);u[($*Sa+X)*2]=g(re),u[($*Sa+X)*2+1]=g(G)}let f=new mn(u,Sa,c,Hn,sn);f.minFilter=f.magFilter=Ct,f.needsUpdate=!0;let p=i.edge.length/2,h=1024,x=Math.ceil(p/h),d=new Float32Array(h*x*2);d.set(i.edge);let m=l(d,h,x,Hn,nn),y=(i.extra||{}).posts||[],b=new Float32Array(2048*2);for(let $=0,X=0;$<2048;$++){let re=$-47.5;for(;X<y.length&&y[X]<=re;)X++;b[$*2]=X?y[X-1]:-1e4,b[$*2+1]=X<y.length?y[X]:1e4}let M=l(b,2048,1,Hn,nn),E=[];{let $=0,X=[];for(;$<Cr;){let G=$<2.2?.275:($<5?.07:$<8.5?.125:.25)*(En.grid>1?1.4:1);X.push(G),$+=G}for(;X.length%8;)X.push(.25);$=0,E.push(0);for(let G of X)$+=G,E.push($);let re=Cr/$;for(let G=0;G<E.length;G++)E[G]*=re}let T=[...E.slice(1).reverse().map($=>-$),...E],v=$=>{let X=0;for(;X<a.length-2&&a[X+1]<$;)X++;return X+Math.min(1,Math.max(0,($-a[X])/(a[X+1]-a[X])))},_=.8*En.grid,R=[[1.6,12.8,_/16,1],[12.8,32,_/8,2],[32,64,_/4,4],[64,128,_/2,8],[128,256,_,8]],w=[],L=[];R.forEach(([$,X,re,G],ee)=>{let se=Math.round((X-$)/re),le=ee+1<R.length?R[ee+1][3]:G,ye=w.length/3,de=[];for(let K=0;K<T.length;K+=G)de.push(K);let U=de.length;for(let K=0;K<=se;K++)for(let V of de){let H=K===se&&V%le?V-V%le:V;w.push($+K*re,T[H],v(T[H]))}for(let K=0;K<se;K++)for(let V=0;V<U-1;V++){let H=ye+K*U+V;L.push(H,H+1,H+U,H+1,H+U+1,H+U)}});let A=new xt;A.setAttribute("aG",new ht(new Float32Array(w),3)),A.setAttribute("position",A.getAttribute("aG")),A.setIndex(new ht(new Uint32Array(L),1));let S=256,I=new Z(.6,.42,.28),F=we.ASP,[z,O]=we.windDir,B=$=>$.replaceAll(".98723",z.toFixed(4)).replaceAll(".15932",O.toFixed(4)),[D,J,N]=[Fb,Db,ln?qm(rt,Pf,o0):Nb].map(B);return{scenes:i.scenes.map(($,X)=>{let re=new Float32Array($.n*4);for(let H=0;H<$.n;H++)re.set([$.px[H],$.pz[H],$.th[H],$.yr[H]],H*4);let G={...e,tDrift:{value:f},uL:{value:r.L},uHalf:{value:i.half},uScene:{value:X},tRoad:{value:n},tAs:{value:t.asphalt},tCr:{value:t.crust},tCl:{value:t.clods},tGr:{value:t.grain},tSc:{value:t.scrub},uAsp:{value:new Z(...F[X])},uPaint:{value:I}};if(Fn&&Object.assign(G,{tShadow:e.tShadow,uShM:e.uShM,uSh:e.uSh}),ln){let H=Y=>({value:new je(...Y)});Object.assign(G,gu(r,s),{tRoad:{value:n.light},tRoadC:{value:n.colour},tFine:{value:n.fine},uRG:H(r.yol.g),uRCG:H(r.yrn.g),uHalf:{value:r.yol.half},uSeaY:{value:r.sea}})}if(Rr){let H=new mn($.sv,a.length,$.n,$n,xn);H.minFilter=H.magFilter=Ct,H.unpackAlignment=1,H.needsUpdate=!0,Object.assign(G,{tSun:{value:H},tPost:{value:M}})}let ee={value:0},se=new ot({vertexShader:D,fragmentShader:N,uniforms:{...G,uS0:ee,uPT:{value:new Z($.s0,$.step,$.n)},tPath:{value:l(re,$.n,1,In,nn)},tRel:{value:l($.rel,a.length,$.n,$n,nn)},tEdge:{value:m}}}),le=new ot({vertexShader:J,fragmentShader:N,uniforms:G}),ye=new dn,de=new pt(A,se);de.frustumCulled=!1,ye.add(de);let U=[a.map((H,Y)=>[H,Y]).filter(H=>Math.abs(H[0])<=Cr),a.map((H,Y)=>[H,Y]).filter(H=>H[0]<=-Cr),a.map((H,Y)=>[H,Y]).filter(H=>H[0]>=Cr)].map((H,Y)=>{let j=H.length,te=new Float32Array($.n*j*3),fe=new Float32Array($.n*j*4),Me=new Float32Array($.n*j*2),_e=Rr?new Float32Array($.n*j):null,Se=[];for(let Xe=0;Xe<$.n;Xe++){let Te=$.s0+Xe*$.step,qe=$.th[Xe],[Ae,at]=i.edges(Te);H.forEach(([Oe,He],k)=>{let C=Xe*j+k;te.set([$.px[Xe]+Oe*Math.cos(qe),$.yr[Xe]+$.rel[Xe*a.length+He]+$.bank(Te,Oe)-(Y===0?.012:0),$.pz[Xe]+Oe*Math.sin(qe)],C*3),fe.set([Te,Oe,Ae,at],C*4),Me.set([Math.cos(qe),Math.sin(qe)],C*2),_e&&(_e[C]=$.sv[Xe*a.length+He]/255),Xe<$.n-1&&k<j-1&&Se.push(C,C+1,C+j,C+1,C+j+1,C+j)})}let Be=new xt;Be.setAttribute("position",new ht(te,3)),Be.setAttribute("aR",new ht(fe,4)),Be.setAttribute("aT",new ht(Me,2)),_e&&Be.setAttribute("aSv",new ht(_e,1)),Be.setIndex(Se),Be.computeVertexNormals();let q=new pt(Be,le);return q.frustumCulled=!1,ye.add(q),{me:q,row:(j-1)*6}}),K=(H,Y,j)=>{Y=Math.min(Math.max(Math.floor(Y),0),$.n-1),j=Math.min(Math.max(Math.ceil(j),Y),$.n-1),H.me.geometry.setDrawRange(Y*H.row,(j-Y)*H.row)};return{group:ye,update:(H,Y)=>{ee.value=Math.floor(H/_)*_;let j=te=>(te-$.s0)/$.step;K(U[0],j(ee.value+S-.1),j(H+Y)),K(U[1],j(H-6),j(H+Y)),K(U[2],j(H-6),j(H+Y))},mats:[se,le]}}),verts:w.length/3,tris:L.length/3}}var Ub=rt+ko+`varying vec2 vNdc; uniform mat4 uInv;
void main() { vec4 a = uInv * vec4(vNdc, 1., 1.); vec3 d = normalize(a.xyz / a.w - uCam);
#ifdef LIT
  gl_FragColor = vec4(skyCol(d), 0.);
#else
  float sq = 1. - exp(-uAtm.y * 4.); gl_FragColor = vec4(OUT(mix(skyCol(d), uSkyLow * 1.02, sat(sq))), 0.);
#endif
}`,kb=`#define PANO 1
`+rt.replace("uNoise, uPano","uNoise").replace(/vec3 atmos\([\s\S]*?\n}\n/g,"").replace(/vec3 FIN\(.*\n/g,"")+ko+`varying vec2 vNdc;
void main() { float az = vNdc.x * PI, w = vNdc.y, el = sign(w) * w * w * PI * .5; vec3 d = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)); vec3 h = normalize(vec3(d.x, max(d.y, .03), d.z));
  gl_FragColor = vec4(skyCol(h), fbm(vec2(az * 1.4 - uTime * .35, d.y * 3. + uTime * .05))); }`,Ob=`precision highp float; uniform sampler2D tP; uniform float uK; varying vec2 vNdc; const float PI = 3.14159265;
vec3 sky(vec3 d) { float el = asin(clamp(d.y, -1., 1.)), w = sign(el) * sqrt(abs(el) / (PI * .5)); vec3 c = texture2D(tP, vec2(atan(d.x, -d.z) / (2. * PI) + .5, w * .5 + .5)).rgb; ${Fn?"return c;":"return pow(max(c, 0.), vec3(2.2));"} }
void main() { float az = vNdc.x * PI, el = vNdc.y * PI * .5; vec3 n = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)), t = normalize(cross(vec3(0., 1., 0.), abs(n.y) > .999 ? vec3(1., 0., 0.) : n)), b = cross(n, t), s = vec3(0.); float w = 0.;
  for (int i = 0; i < 128; i++) { float u = (float(i) + .5) / 128., ph = float(i) * 2.3999632, c = pow(1. - u, 1. / (uK + 1.)), r = sqrt(max(0., 1. - c * c)); vec3 d = t * (r * cos(ph)) + b * (r * sin(ph)) + n * c; if (d.y > 0.) { s += sky(normalize(d)); w += 1.; } }
  gl_FragColor = w > 0. ? vec4(s / w, w / 128.) : vec4(sky(normalize(vec3(n.x, .02, n.z + 1e-4))), 0.); }`,Ff=i=>`varying vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, ${i}, 1.); }`;async function Bb(i,e){let t=await Ui(we.dir+"gok.json"),n=new Uint16Array(await yi(we.dir+"gok.bin")),[s,r]=t.lo,[a,o]=t.dome,l=(p,h,x,d)=>{let m=new Uint16Array(x*d*4);for(let b=0;b<x*d;b++)m[b*4]=p[h+b*3],m[b*4+1]=p[h+b*3+1],m[b*4+2]=p[h+b*3+2],m[b*4+3]=15360;let y=new mn(m,x,d,In,sn);return y.minFilter=y.magFilter=Ct,y.needsUpdate=!0,y},c=l(n,0,s,r),u=l(n,s*r*3,a,o),g=new bn(await Js(we.dir+"gok.jpg"));u.wrapS=Yn,g.flipY=!1,g.generateMipmaps=!0,g.minFilter=Rn,g.anisotropy=e,g.needsUpdate=!0;let f=Math.PI/180;Object.assign(i,{tSkyD:{value:g},tSkyLo:{value:c},tDome:{value:u},uSkyWin:{value:new je(t.win[2]*f,t.win[3]*f,t.win[4]*f,42)}})}async function l0(i,e){Fn&&await Bb(i,e);let t=new xt().setAttribute("position",new _t([-1,-1,0,3,-1,0,-1,3,0],3)),n={value:new $e},s=new pt(t,new ot({vertexShader:Ff(".99999"),fragmentShader:Ub,uniforms:{...i,uInv:n},depthWrite:!1,depthFunc:zs}));s.frustumCulled=!1,s.renderOrder=4,s.onBeforeRender=(f,p,h)=>n.value.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse).invert();let{uPano:r,...a}=i,o=new Ht(512,192,{type:sn,minFilter:Ct,magFilter:Ct,wrapS:Yn,depthBuffer:!1});r.value=o.texture;let l=new pt(t,new ot({vertexShader:Ff("0."),fragmentShader:kb,uniforms:a,depthTest:!1,depthWrite:!1})),c=new zn,u=new Fi;l.frustumCulled=!1,c.add(l);let g=[[32,17,1,i.uIrr],[64,33,16,i.uGls]].map(([f,p,h,x])=>{let d=new Ht(f,p,{type:sn,minFilter:Ct,magFilter:Ct,wrapS:Yn,depthBuffer:!1});return x.value=d.texture,{t:d,m:new ot({vertexShader:Ff("0."),fragmentShader:Ob,uniforms:{tP:{value:o.texture},uK:{value:h}},depthTest:!1,depthWrite:!1})}});return{mesh:s,update(f){let p=l.material;f.setRenderTarget(o),f.render(c,u);for(let{t:h,m:x}of g)l.material=x,f.setRenderTarget(h),f.render(c,u);l.material=p}}}var Lr=3,zb="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",Hb=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tC, tH, tD; uniform mat4 uM; uniform vec2 uIn, uOut, uJ; uniform float uReset;`+_f+`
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
}`,Vb=rt+js+mu+`
in vec2 vUv; out vec4 oC; uniform sampler2D tC, tD; uniform mat4 uIVP; uniform float uFr;
void main() {
  float z = textureLod(tD, vUv, 0.).r, a = textureLod(tC, vUv, 0.).a; vec4 q = uIVP * vec4(vec3(vUv, z) * 2. - 1., 1.); vec3 v = q.xyz / q.w - uCam; float D = length(v); v /= D; if (z >= 1.) D = 4000.;
  float hc = max(dot(uPlane.xyz, uCam) + uPlane.w, .05), he = (dot(uPlane.xyz, uCam + v * D) + uPlane.w) * (1. - a * smoothstep(420., 110., D)); // near ground follows the road's plane exactly; far land is wherever it is. Heights above the ground: of the camera, and where the ray ends (0 on the ground itself)
  hc += max(-he, 0.); he = max(he, 0.); // land that lies below the road (the lake plain) has its own layer hugging it: seen from higher above, through less of it
  float H = uFog.y, top = H * 9., t0 = 0., t1 = 1.; if (he > hc) t1 = min(1., (top - hc) / (he - hc)); else if (hc > top) t0 = min(1., (hc - top) / max(hc - he, 1e-4));
  float tau = 0.;
  if (t1 > t0) {
    float ha = mix(hc, he, t0), hb = mix(hc, he, t1), L = D * (t1 - t0), j = ign(gl_FragCoord.xy + uFr * 5.588), wa = exp(-ha / H), wb = exp(-hb / H), sum = 0.; bool slope = abs(hb - ha) > .02;
    const int N = ${En.fog};
    for (int i = 0; i < N; i++) { // more steps where the snow is densest
      float u = (float(i) + j) / float(N), h = slope ? -H * log(max(mix(wa, wb, u), 1e-5)) : ha, t = slope ? mix(t0, t1, (h - ha) / (hb - ha)) : mix(t0, t1, u);
      sum += streamers((uCam + v * (D * t)).xz, h, D * t); }
    float dense = sum / float(N) * (slope ? H * L / abs(hb - ha) * abs(wb - wa) : wa * L); tau = uFog.x * (dense + uFog.z * L * slab(ha, hb, H * 6.));
#ifdef LIT
    tau *= exp(-max(D * t1 - 40., 0.) / 90.); // on clear days the far plains lie still, and in the shade of the mountains: the films show no veil over them
#endif
  }
  float T = exp(-tau); oC = vec4(snowLight(v) * (1. - T), T);
}`,Gb=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tC, tD, tF; uniform vec2 uLens;
float far(vec2 p) { return uLens.y / (textureLod(tD, p, 0.).r * 2. - 1. + uLens.x); }
void main() {
  vec2 n = vec2(textureSize(tF, 0)), p = vUv * n - .5, f = fract(p); ivec2 i = ivec2(floor(p)), hi = ivec2(n) - 1; vec4 c = textureLod(tC, vUv, 0.), s = vec4(0.); float z = far(vUv), w = 0.;
  for (int k = 0; k < 4; k++) { ivec2 o = ivec2(k & 1, k >> 1), t = clamp(i + o, ivec2(0), hi); float e = far((vec2(t) + .5) / n), g = (o.x == 1 ? f.x : 1. - f.x) * (o.y == 1 ? f.y : 1. - f.y) / (.04 + abs(e - z) / min(abs(e), abs(z))) + 1e-5; s += texelFetch(tF, t, 0) * g; w += g; }
  s /= w; oC = vec4(c.rgb * s.a + s.rgb, c.a);
}`,Wb=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tT; uniform vec2 uPx; uniform float uFirst;

vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
vec3 tap(vec2 o) { vec3 c = texture(tT, vUv + o * uPx).rgb; if (uFirst > .5) { c = min(dec(c), vec3(40.)); c /= 1. + max(c.r, max(c.g, c.b)) * .04; } return c; }
void main() { oC = vec4((tap(vec2(-1., -1.)) + tap(vec2(1., -1.)) + tap(vec2(-1., 1.)) + tap(vec2(1., 1.))) * .25, 1.); } // 4 x 4 pixels into one`,c0=`
  vec3 bl = vec3(0.); vec2 gp = 1. / vec2(textureSize(tBl, 0)), gr = vec2(cos(ga), sin(ga));
  for (int i = 0; i < 5; i++) { float lv = float(i) + .6, r = exp2(lv) * .55; vec2 o = gr * r * gp;
    bl += (textureLod(tBl, vUv + o, lv).rgb + textureLod(tBl, vUv - o, lv).rgb + textureLod(tBl, vUv + vec2(-o.y, o.x), lv).rgb + textureLod(tBl, vUv - vec2(-o.y, o.x), lv).rgb) * (.035 + .0075 * float(i)); }`,qb="precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tBl; void main() { float ga = .6;"+c0+" oC = vec4(bl, 1.); }",Xb=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tT, tD, tS, tS2, tBl; uniform mat4 uM; uniform vec2 uOut, uSkFit, uSkFit2; uniform vec4 uBox, uBox2, uTone, uGhost; uniform vec3 uGrade; uniform float uShut, uFr, uSharp;
uniform sampler2D tO; uniform vec4 uBoxO[${Lr}], uFitO[${Lr}]; uniform vec2 uO[${Lr}], uLens; uniform ivec2 uNO;   // the other riders: how solid and how far away; how many of them stand behind the skater, and how many there are
${js}`+_f+`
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
${qt?"  vec3 bl = texture(tBl, vUv).rgb;":"  float ga = ign(gl_FragCoord.xy + uFr * 3.31) * 1.5708;"+c0}
  c = mix(c, bl, uTone.z); float far = uLens.y / (z * 2. - 1. + uLens.x);
  for (int i = 0; i < uNO.x; i++) rider(i, c, bl, far);
  // the skater stands in front of most of that glow; after a fall his board is a picture of its own, in front of him or behind
  vec2 s = gl_FragCoord.xy - uBox.xy; if (s.x > 0. && s.y > 0. && s.x < uBox.z && s.y < uBox.w) { vec4 k = texture(tS, s * uSkFit); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  s = gl_FragCoord.xy - uBox2.xy; if (s.x > 0. && s.y > 0. && s.x < uBox2.z && s.y < uBox2.w) { vec4 k = texture(tS2, s * uSkFit2); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  for (int i = uNO.x; i < uNO.y; i++) rider(i, c, bl, far);

  if (uGhost.z > 0.) { vec2 g = (vUv - uGhost.xy) * vec2(uOut.x / uOut.y, 1.); float r = length(g); c += vec3(.10, .95, .50) * uGhost.z * (smoothstep(.0105, .0085, r) * .55 + .45 * exp(-r * r * 9000.)); } // the lens's own reflection of the sun
${we.ootf?`  c *= pow(max(dot(c, vec3(.27, .67, .06)), 1e-4) / .45, ${we.ootf.toFixed(2)}); // the film's own system gamma: what makes the phone's picture look crisp
`:""}  c *= uTone.x; vec3 over = max(c - uTone.y, 0.) / (1. - uTone.y); c = min(c, vec3(uTone.y)) + (1. - uTone.y) * (1. - exp(-over));   // exposure, and a soft shoulder instead of clipping
  c = pow(c, vec3(1. / 2.2));
  vec2 w = vUv - .5; c *= 1. - dot(w, w) * uGrade.z; float L = dot(c, vec3(.3, .59, .11)); c = mix(vec3(L), c, uGrade.x); c = mix(c, c * c * (3. - 2. * c), uGrade.y);
  c += (h1(gl_FragCoord.xy + fract(uFr * .137) * 91.) - .5) * .014; oC = vec4(c, 1.);
}`;function u0(i,e){let t=new xt().setAttribute("position",new _t([-1,-1,0,3,-1,0,-1,3,0],3)),n=new pt(t),s=new zn,r=new Fi;n.frustumCulled=!1,s.add(n);let a=()=>new Ce,o=G=>({value:G}),l=(G,ee)=>new ot({glslVersion:vi,vertexShader:zb,fragmentShader:G,uniforms:ee,depthTest:!1,depthWrite:!1}),c=l(Hb,{tC:o(null),tH:o(null),tD:o(null),uM:o(new $e),uIn:o(a()),uOut:o(a()),uJ:o(a()),uReset:o(1)}),u=l(Xb,{tT:o(null),tD:o(null),tS:o(null),tS2:o(null),tBl:o(null),uM:o(new $e),uOut:o(a()),uSkFit:o(a()),uSkFit2:o(a()),uBox:o(new je),uBox2:o(new je),uTone:o(new je(we.exposure,we.knee,we.bloom,0)),uGhost:o(new je),uGrade:o(new Z(...we.grade)),uShut:o(.5),uFr:o(0),uSharp:o(.22),tO:o(null),uBoxO:o(Array.from({length:Lr},()=>new je)),uFitO:o(Array.from({length:Lr},()=>new je)),uO:o(Array.from({length:Lr},a)),uLens:o(a()),uNO:o(a())}),g={tC:o(null),tD:o(null),uIVP:o(new $e),uFr:o(0)},f=l(Vb,{...e,...g}),p=l(Gb,{tC:g.tC,tD:g.tD,tF:o(null),uLens:o(a())}),h=qt?l(qb,{tBl:o(null)}):null,x=l(Wb,{tT:o(null),uPx:o(a()),uFirst:o(1)}),d={minFilter:Ct,magFilter:Ct,type:sn,generateMipmaps:!1},m=1,y=1,b=1,M,E,T,v=[],_=null,R=null,w=[],L=null,A=0,S=0,I=0,F=!0,z=new $e,O=new $e,B=new $e,D=new je,J=(G,ee)=>{let se=1,le=0;for(;G>0;)se/=ee,le+=se*(G%ee),G=Math.floor(G/ee);return le},N=(G,ee)=>{n.material=G,i.setRenderTarget(ee),ee&&i.clear(!0,!1,!1),i.render(s,r)};function ne(G,ee,se){let le=9,ye=9,de=-9,U=-9,K=0;for(let V of G){if(D.set(V.x,V.y,V.z,1).applyMatrix4(z),K+=D.w/G.length,D.w<.15)continue;let H=D.w,Y=V.w*se[0]/H,j=V.w*se[5]/H;le=Math.min(le,D.x/H-Y),de=Math.max(de,D.x/H+Y),ye=Math.min(ye,D.y/H-j),U=Math.max(U,D.y/H+j)}return{x0:Math.max(0,Math.floor((le*.5+.5)*m)-8),y0:Math.max(0,Math.floor((ye*.5+.5)*y)-8),x1:Math.min(m,Math.ceil((de*.5+.5)*m)+8),y1:Math.min(y,Math.ceil((U*.5+.5)*y)+8),w:K}}function $(G,ee,{x0:se,y0:le,x1:ye,y1:de},U,K,V,H=0,Y=U.width){let j=ye-se,te=de-le;if(j<=0||te<=0)return K.set(0,0,0,0);let fe=Math.min(1,Y/j,U.height/te),Me=Math.min(Y,Math.ceil(j*fe)),_e=Math.min(U.height,Math.ceil(te*fe));ee.setViewOffset(m*fe,y*fe,se*fe,y*fe-le*fe-_e,Me,_e),U.viewport.set(H,0,Me,_e),U.scissor.set(H,0,Me,_e),U.scissorTest=!0,i.setRenderTarget(U),i.setClearColor(0,0),i.clear(),i.render(G,ee),ee.clearViewOffset(),K.set(se,le,j,te),V.set(fe/U.width,fe/U.height,H/U.width,0)}function X(G){A=G,L?.dispose(),S=Math.min(m,Math.ceil(y*.46)),L=G?new Ht(S*G,Math.ceil(y*.46),{...d,samples:4}):null}let re={get scale(){return b},get width(){return m},get height(){return y},get inner(){return[M.width,M.height]},final:u,gather:c,snow:f,off:{fog:!1,glow:!1},resize(G,ee,se){m=G,y=ee;for(let le of v)le.dispose();_?.dispose(),R?.dispose();for(let le of w)le.dispose();v=[0,1].map(()=>new Ht(m,y,{...d,depthBuffer:!1})),_=new Ht(Math.ceil(m/4),Math.ceil(y/4),{...d,depthBuffer:!1,generateMipmaps:!0,minFilter:Rn}),R=h?new Ht(_.width,_.height,{...d,depthBuffer:!1}):null,w=[[.64,.7],[.3,.2]].map(([le,ye])=>new Ht(Math.min(m,Math.ceil(y*le)),Math.ceil(y*ye),{...d,samples:4})),X(A),F=!0,re.setScale(se??b)},riders(G){G!==A&&X(Math.min(G,Lr))},setScale(G){b=G,M?.dispose(),T?.dispose(),E?.dispose();let ee=Math.max(16,Math.round(m*b)),se=Math.max(16,Math.round(y*b));M=new Ht(ee,se,d),M.depthTexture=new ai(ee,se,nn),T=new Ht(ee,se,{...d,minFilter:At,magFilter:At,depthBuffer:!1}),E=new Ht(Math.ceil(ee/2),Math.ceil(se/2),{...d,minFilter:At,magFilter:At,depthBuffer:!1})},cut(){F=!0},expose(G){u.uniforms.uTone.value.x=we.exposure*G},render({cam:G,dt:ee,shutter:se,worldScene:le,skater:ye,others:de=[],overlay:U,sunAt:K,rehearse:V}){G.updateMatrixWorld(),z.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),O.copy(z).invert(),F&&B.copy(z),I++;let H=M.width,Y=M.height,j=Math.max(8,Math.min(32,Math.round(8/(b*b)))),te=I%j+1,fe=J(te,2)-.5,Me=J(te,3)-.5,_e=G.projectionMatrix.elements,Se=_e[8],Be=_e[9];_e[8]=Se-2*fe/H,_e[9]=Be-2*Me/Y,i.setRenderTarget(M),i.setClearColor(0,0),i.clear(),i.render(le,G);let q=!re.off.fog&&e.uFog.value.x>.002;q&&(g.uIVP.value.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse).invert(),g.tC.value=M.texture,g.tD.value=M.depthTexture,g.uFr.value=I%1024,e.uPix.value=2/_e[5]/E.height,N(f,E),p.uniforms.tF.value=E.texture,p.uniforms.uLens.value.set(_e[10],_e[14]),N(p,T)),_e[8]=Se,_e[9]=Be;let Xe=c.uniforms,Te=u.uniforms,qe=v[I&1],Ae=v[1-(I&1)];Xe.tC.value=(q?T:M).texture,Xe.tD.value=M.depthTexture,Xe.tH.value=Ae.texture,Xe.uM.value.multiplyMatrices(B,O),Xe.uIn.value.set(H,Y),Xe.uOut.value.set(m,y),Xe.uJ.value.set(fe,Me),Xe.uReset.value=F?1:0,N(c,qe),re.off.glow||(x.uniforms.tT.value=qe.texture,x.uniforms.uPx.value.set(1/m,1/y),N(x,_),h&&(h.uniforms.tBl.value=_.texture,N(h,R)));let[at,Oe]=ye.parts.map(pe=>ne(pe.balls,G,_e)),He={x0:Math.min(at.x0,Oe.x0),y0:Math.min(at.y0,Oe.y0),x1:Math.max(at.x1,Oe.x1),y1:Math.max(at.y1,Oe.y1)},k=V||ye.loose&&Math.min(w[0].width/(He.x1-He.x0),w[0].height/(He.y1-He.y0))<.85,C=ye.mesh.geometry;if(Te.uBox2.value.set(0,0,0,0),Te.tS.value=Te.tS2.value=w[0].texture,!k)$(ye.scene,G,He,w[0],Te.uBox.value,Te.uSkFit.value);else{let pe=Oe.w<at.w;ye.parts.forEach((ge,Le)=>{let Pe=pe===(Le===1);C.setDrawRange(ge.from,ge.count),$(ye.scene,G,Le?Oe:at,w[Le],(Pe?Te.uBox2:Te.uBox).value,(Pe?Te.uSkFit2:Te.uSkFit).value),(Pe?Te.tS2:Te.tS).value=w[Le].texture}),C.setDrawRange(0,1/0)}let ie=L?de.filter(pe=>pe.alpha>.01).slice(0,A).map(pe=>({q:pe,b:ne(pe.balls,G,_e)})).filter(({b:pe})=>pe.w>.5&&pe.x1>pe.x0&&pe.y1>pe.y0).sort((pe,ge)=>ge.b.w-pe.b.w):[];ie.forEach(({q:pe,b:ge},Le)=>{$(pe.scene,G,ge,L,Te.uBoxO.value[Le],Te.uFitO.value[Le],Le*S,S),Te.uO.value[Le].set(pe.alpha,ge.w)}),Te.uNO.value.set(ie.filter(({b:pe})=>pe.w>=at.w).length,ie.length),Te.uLens.value.set(_e[10],_e[14]),Te.tO.value=L?.texture||w[0].texture,Te.tT.value=qe.texture,Te.tD.value=M.depthTexture,Te.tBl.value=(R||_).texture,Te.uM.value.copy(Xe.uM.value),Te.uOut.value.set(m,y),Te.uShut.value=ee>0&&!F?Math.min(1,se/ee):0,Te.uFr.value=I%1024,K?Te.uGhost.value.set(1-K.x,1-K.y,K.z,0):Te.uGhost.value.z=0,N(u,null),U&&i.render(U,G),B.copy(z),F=!1}};return re}var _i=qt?[[.45,.6],[.55,.6],[.65,.6],[.75,.62],[.87,.65],[1,.68],[1,.8]]:[[.5,.6],[.6,.6],[.75,.6],[1,.5],[1,.6],[1,.7],[1,.78],[1,.88],[1,1]],h0=3,f0=qt?3:6,Yb=864e5,d0=i=>_i[i][0]**2*(4.5+3.9*_i[i][1]**2);function p0(i,e,t){let n=i.getContext(),s=n.getExtension("EXT_disjoint_timer_query_webgl2"),r=[],a=[],o=[],l=null,c=f0,u=0,g=60,f=0,p=0,h=0,x=!1,d=!1,m=0,y=_i.length,b=0,M=0,E=0,T=_=>{M=_>c?360:0,c=_,g=40,f=p=m=0,a.length=0,e(..._i[_])},v=()=>{y=c,E=M>0?E+1:1,c>(h<13&&!x?h0:0)?T(c-1):!x&&(h<13||qt)&&(x=!0,y=_i.length,b=E=0,T(f0+1))};return{get info(){return{level:c,scale:_i[c],gpu:+f.toFixed(2),refresh:+h.toFixed(2),half:x,timer:!!s}},get now(){return _i[c]},measure(_){o.length=0,u=_},measuring(_){if(!u)return!1;if(o.push(_)<=u)return!0;let R=o.slice(1).sort((w,L)=>w-L)[u/3|0];return u=0,g=Math.max(g,20),R>45||Math.abs(R-h)<h*.15||(h=Math.max(4,R),x=qt&&R<13,y=_i.length,b=E=a.length=0,t?.()),!1},skip(){return x&&(d=!d)},begin(){s&&!l&&r.length<4&&(l=n.createQuery(),n.beginQuery(s.TIME_ELAPSED_EXT,l))},end(){l&&(n.endQuery(s.TIME_ELAPSED_EXT),r.push(l),l=null)},update(_,R){if(s)for(;r.length&&n.getQueryParameter(r[0],n.QUERY_RESULT_AVAILABLE);){let z=r.shift();if(!n.getParameter(s.GPU_DISJOINT_EXT)){let O=n.getQueryParameter(z,n.QUERY_RESULT)/1e6;f=p?f+(O-f)*.06:O,p++}n.deleteQuery(z)}if(x&&!d)return;if(g>0){g--;return}if(!h||_<3||_>120)return;let w=h*(x?2:1);a.push(_>w*1.45),a.length>300&&a.shift();let L=a.length,A=0,S=0;for(let z=0;z<L;z++)a[z]&&(S++,z>=L-60&&A++);if(m=A<2?m+1:0,M>0&&--M===0&&(b=E=0,y=_i.length),L>40&&A>7||L>=300&&S>5||M>0&&L>24&&A>3){v();return}if(c>=_i.length-1||m<90)return;let I=s&&p>20&&f*d0(c+1)/d0(c)<w*.7,F=R&&m>150&&b<5||m>360&&b<9;(I||F)&&(c+1<y||m>1500*Math.min(4,E))&&(I||b++,T(c+1))},get state(){return{level:c,half:x,hz:h?Math.round(1e3/h):0,at:Date.now()}},restore(_){return!h||!_||!(_.level>=0&&_.level<_i.length)||Math.abs(_.hz-1e3/h)>6||(x=h<13?!!_.half||qt:!!_.half&&qt&&Date.now()-_.at<Yb,!x&&h<13&&_.level<h0)?!1:(y=_i.length,b=E=0,T(_.level),M=360,!0)},pause(){a.length=0,g=Math.max(g,40),m=0}}}var Pr=Z,m0=()=>{let i=new br;return i.setAttribute("position",new _t([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i},Zb=()=>new xt().setAttribute("position",new _t([-1,-1,0,3,-1,0,-1,3,0],3)),Mu={transparent:!0,depthWrite:!1,depthTest:!1,blending:ys,blendSrc:ga,blendDst:$i,side:Vt},Kb=rt+`
attribute vec4 aB; uniform vec3 uRel, uBox, uFlow; uniform float uShut, uAsp, uCount; varying float vA, vS; varying vec2 vQ;
void main() {
  vec3 p = mod(aB.xyz * uBox + uFlow - uCam, uBox) - uBox * .5; p.z -= uBox.z * .36; p.y += 1.2;
  vec3 w0 = uCam + p; w0.xy += vec2(sin(uTime * 1.7 + aB.w * 40.), cos(uTime * 1.3 + aB.w * 23.)) * .12; vec3 w1 = w0 - uRel * uShut;
  vec4 a = projectionMatrix * viewMatrix * vec4(w0, 1.), b = projectionMatrix * viewMatrix * vec4(w1, 1.);
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), dir = B - A; float L = length(dir); dir = L > 1e-5 ? dir / L : vec2(1., 0.); vec2 nn = vec2(-dir.y, dir.x);
  float D = length(p), r = (.0036 + .0034 * aB.w) * 1.7 / max(D, 1.2) * 2.2; r = max(r, .0010); vec2 q = position.xy, o = (q.x > 0. ? B : A) + dir * q.x * r + nn * q.y * r; vQ = q; vS = L / r;
  vA = smoothstep(uBox.z * .8, uBox.z * .3, D) * smoothstep(1.4, 3.2, D) * (.35 + .65 * aB.w) * clamp(r * 2.4 / (L + r * 2.), .10, 1.);
  if (a.w < .3 || b.w < .3 || float(gl_InstanceID) > uCount) vA = 0.; gl_Position = vec4(vA > 0. ? o / vec2(uAsp, 1.) : vec2(9.), 0., 1.); }`,Jb=`precision highp float; varying float vA, vS; varying vec2 vQ; uniform vec3 uSkyLow;
void main() { float a = vA * smoothstep(1., .15, abs(vQ.y)) * smoothstep(1., .55, abs(vQ.x)); gl_FragColor = vec4(mix(uSkyLow, vec3(1.), .72) * a, a); }`,$b=rt+`
attribute vec4 aP, aV, aS; uniform vec3 uCamV; uniform float uShut, uAsp; varying vec2 vQ; varying float vA, vK, vR, vH;
void main() {
  vQ = position.xy; vA = aV.w; vK = aS.x; vR = aS.y; vH = aS.z; float D = length(aP.xyz - uCam);
  vec4 a = projectionMatrix * viewMatrix * vec4(aP.xyz, 1.), b = projectionMatrix * viewMatrix * vec4(aP.xyz - (aV.xyz - uCamV) * uShut, 1.);
  if (vA <= 0. || a.w < .35 || b.w < .35) { gl_Position = vec4(9., 9., 0., 1.); return; }
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), m = (A + B) * .5, d = B - A; float L = length(d); d = L > 1e-5 ? d / L : vec2(1., 0.);
  float r = aP.w * projectionMatrix[1][1] / a.w; vA *= smoothstep(.5, 1.7, D) * r / (r + L * mix(.35, .8, vK));
  vec2 o = m + d * position.x * (r + L * .5) + vec2(-d.y, d.x) * position.y * r; gl_Position = vec4(o / vec2(uAsp, 1.), 0., 1.); }`,jb=rt+`
varying vec2 vQ; varying float vA, vK, vR, vH; uniform vec3 uCol;
void main() {
  float r = dot(vQ, vQ); if (r > 1.) discard; float a;
  if (vK > .5) a = smoothstep(1., .35, r);
  else { float c = cos(vR * 6.28), s = sin(vR * 6.28); vec2 q = mat2(c, -s, s, c) * vQ; float n = N2(q * .11 + vR).r * .55 + N2(q * .27 + vR * 1.7).g * .30 + N2(q * .7 + vR * 2.3).b * .15; a = (1. - r) * (1. - r) * smoothstep(.22, .72, n + (1. - r) * .22); }
  a *= vA; vec3 col = uCol * mix(.90, 1.06, smoothstep(-.7, .8, vQ.y * .5 + vH)); gl_FragColor = vec4(min(col, 1.) * a, a); }`,Qb="varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",ew=rt+`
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
  gl_FragColor = vec4(min(c, 1.) * a, a); }`,tw=rt+"attribute vec2 aE; varying vec2 vE; varying vec3 vW; void main() { vE = aE; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",nw=rt+`varying vec2 vE; varying vec3 vW;
void main() { float x = abs(vE.x), n = N2(vW.xz * vec2(1.9, 1.7)).b, m = N2(vW.xz * .43 + .3).g, deep = smoothstep(.75, .25, x + (n - .5) * .5) * smoothstep(.15, .65, m + n * .4), rim = smoothstep(.55, .80, x) * smoothstep(1., .85, x) * n * .55; float a = vE.y * max(deep * .52, rim);
  
#ifdef LIT
  gl_FragColor = vec4(mix((uSkyC + uSunC * uSun.y * uSunK) * 1.12, uSkyC * .85, step(rim, deep)) * a, a);
#else
  gl_FragColor = vec4(OUT(mix(uNearSnow * 1.12, uNearSnow * vec3(.66, .73, .82), step(rim, deep))) * a, a);
#endif
}`,bu=4,Ea=80,iw=.07;function g0(i,e){let t=new zn,n=2600,s=m0();s.setAttribute("aB",new Zi(new Float32Array(n*4).map(()=>Math.random()),4)),s.instanceCount=n;let r=new ot({vertexShader:Kb,fragmentShader:Jb,uniforms:{...e,uRel:{value:new Pr},uFlow:{value:new Pr},uBox:{value:new Pr(26,11,30)},uShut:{value:1/60},uAsp:{value:1},uCount:{value:300}},...Mu}),a=new pt(s,r);a.frustumCulled=!1,a.renderOrder=2,t.add(a);let o=900,l=m0(),c=I=>{let F=new Zi(new Float32Array(o*4),4);return F.setUsage(Lo),l.setAttribute(I,F),F},u=c("aP"),g=c("aV"),f=c("aS");l.instanceCount=0;let p=new ot({vertexShader:$b,fragmentShader:jb,uniforms:{...e,uCamV:{value:new Pr},uShut:{value:1/90},uAsp:{value:1},uCol:{value:new Pr}},...Mu}),h=new pt(l,p);h.frustumCulled=!1,h.renderOrder=1,t.add(h);let x=new ot({vertexShader:Qb,fragmentShader:ew,uniforms:{...e,uK:{value:0},uAsp:{value:1},uCol:p.uniforms.uCol},...Mu}),d=new pt(Zb(),x);d.frustumCulled=!1,d.renderOrder=3,d.visible=!1,t.add(d);let m=Array.from({length:o},()=>({x:new Pr,v:new Pr,l:0,m:1,r:.1,g:1,a:0,k:0,q:0,h:0})),y=0;function b(I,F,z,O){let B=O.path(z.s).th+z.phi,D=Math.sin(B),J=Math.cos(B),N=Math.min(1,Math.abs(z.slip)*2.2+z.brake*.9+z.deep*.7+F*.3);for(let ne=0;ne<I*2;ne++){let $=m[y=(y+1)%o],X=Math.random()<.34,re=Math.random()<.4?.36:-.38,G=Math.random()<.5?-.1:.1;O.at(z.s,z.d,.02,$.x),$.x.x+=D*re+J*G,$.x.z+=-J*re+D*G;let ee=(Math.sign(G)*(.5+Math.random()*1.1)-z.slip*6.5)*(.5+N)+(Math.random()-.5)*F*2.4,se=z.v*(.3+Math.random()*.42),le=(.35+Math.random()*(X?2.2:1.3))*(.5+N*.9);$.v.set(D*se+J*ee,le,-J*se+D*ee),$.k=X?1:0,$.q=Math.random(),$.h=Math.random()-.3,$.m=$.l=X?.3+Math.random()*.35:.45+Math.random()*.75+F*.1,$.r=X?.003+Math.random()*Math.random()*.011:.05+Math.random()*.09,$.g=X?0:.22+N*.55,$.a=X?.95:(.13+Math.random()*.2)*(.45+.75*N)*(F?.62:1)}}function M(I,F,z,O,B){if(!F.length)return;let D=Math.hypot(z.x,z.z);for(let J=0;J<I;J++){let N=m[y=(y+1)%o],ne=F[Math.floor(Math.random()*F.length)],$=Math.random()<.6,X=Math.random()*6.283,re=(.3+Math.random())*(.5+D*.07+O*1.3),G=.25+Math.random()*.5;N.x.set(ne.x+(Math.random()-.5)*.3,ne.y+.03,ne.z+(Math.random()-.5)*.3),N.v.set(z.x*G+Math.cos(X)*re,(.4+Math.random()*($?2:1.2))*(.45+D*.045+O*.8),z.z*G+Math.sin(X)*re),N.k=$?1:0,N.q=Math.random(),N.h=Math.random()-.3,N.m=N.l=$?.3+Math.random()*.45:.5+Math.random()*.8+O*.25,N.r=$?.003+Math.random()*Math.random()*.014:.06+Math.random()*.12,N.g=$?0:.28+O*.3+D*.015,N.a=$?.95:(.07+Math.random()*.15)*(.45+.6*B)}}function E(I,F){d.visible=I>.004,x.uniforms.uK.value=F?I:-I}function T(I,F,z,O,B){let D=F.aspect;r.uniforms.uAsp.value=p.uniforms.uAsp.value=x.uniforms.uAsp.value=D,r.uniforms.uCount.value=Math.min(n,B),I>0&&r.uniforms.uFlow.value.addScaledVector(O,I),r.uniforms.uRel.value.copy(O).sub(z),p.uniforms.uCamV.value.copy(z),p.uniforms.uCol.value.copy(e.uNearSnow.value).multiplyScalar(1.15);let J=0;for(let N of m){if(N.l<=0||(N.l-=I,N.l<=0))continue;let ne=1-N.l/N.m;if(N.k)N.v.y-=9.8*I,N.v.multiplyScalar(1-.9*I);else{let $=Math.min(1,3.4*I);N.v.x+=(O.x*.35-N.v.x)*$,N.v.z-=N.v.z*$*.8,N.v.y+=(.1-N.v.y)*$*.7}N.x.addScaledVector(N.v,I),u.array.set([N.x.x,N.x.y,N.x.z,N.r+N.g*Math.sqrt(ne)],J*4),g.array.set([N.v.x,N.v.y,N.v.z,N.a*(N.k?1-ne*ne:(1-ne)*(1-ne)*Math.min(1,ne*14))],J*4),f.array.set([N.k,N.q,N.h,0],J*4),J++}l.instanceCount=J,h.visible=J>0,u.needsUpdate=g.needsUpdate=f.needsUpdate=!0}let v=new xt,_=new ht(new Float32Array(bu*Ea*6),3),R=new ht(new Float32Array(bu*Ea*4),2),w=[];_.setUsage(Lo),R.setUsage(Lo);for(let I=0;I<bu;I++)for(let F=0;F<Ea-1;F++){let z=(I*Ea+F)*2;w.push(z,z+1,z+2,z+1,z+3,z+2)}v.setAttribute("position",_),v.setAttribute("aE",R),v.setIndex(w);let L=new pt(v,new ot({vertexShader:tw,fragmentShader:nw,uniforms:e,...Mu}));L.frustumCulled=!1,L.renderOrder=4.3;let A=Array.from({length:bu},()=>[]);function S(I,F){let z=0;I.forEach((O,B)=>{let D=A[B],J=D[1];(!J||Math.hypot(O.x-J.x,O.z-J.z)>iw)&&(J&&Math.hypot(O.x-J.x,O.z-J.z)>2.5&&(D.length=0),D.unshift({x:O.x,y:O.y,z:O.z,a:0}),D.length>Ea&&D.pop()),D[0].x=O.x,D[0].y=O.y,D[0].z=O.z,D[0].a=F[B];for(let N=0;N<Ea;N++,z++){let ne=D[Math.min(N,D.length-1)],$=D[Math.min(N+1,D.length-1)],X=D[Math.max(0,Math.min(N,D.length-1)-1)],re=X.x-$.x,G=X.z-$.z,ee=Math.hypot(re,G)||1,se=.03;re*=se/ee,G*=se/ee;let le=N<D.length?ne.a*Math.min(1,(D.length-1-N)/12):0;_.array.set([ne.x-G,ne.y+.012,ne.z+re,ne.x+G,ne.y+.012,ne.z-re],z*6),R.array.set([-1,le,1,le],z*4)}}),_.needsUpdate=R.needsUpdate=!0}return{overlay:t,tracks:L,roll:S,emit:b,scrape:M,veil:E,update:T,clear(){for(let I of m)I.l=0;for(let I of A)I.length=0}}}var rn=(i,e,t)=>new Z(i,e,t),hi=Math.PI/180;var x0=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),Uf=(i,e=0,t=0)=>new vt().setFromEuler(new vn(e*hi,i*hi,t*hi,"YXZ")),Df=(i,e=0,t=0)=>new vt().setFromAxisAngle(rn(0,0,1),-t*hi).multiply(Uf(i,e,0)),It=21.8,wu=(i,e,t,n)=>{let s=Math.cos(i*hi),r=Math.sin(i*hi);return[e*s-t*r,It,e*r+t*s,n-i,0]},Su={ride:{hip:[-6,75,10],P:[126,36,0],C:[156,57,0],H:[175,12,0],fL:[-3,It,-25,130,0],fR:[-5,It,23,98,0],k:[-26,18],hL:[-32,-42,-24],hR:[32,-44,-4],e:[22,-34],c:.4},cross:{hip:[-4,82,6],P:[128,26,0],C:[158,42,0],H:[176,8,0],fL:[-3,It,-25,129,0],fR:[-5,It,23,97,0],k:[-26,20],hL:[-47,-30,-24],hR:[45,-33,6],e:[8,-22],c:.32},stand:{hip:[7,86,6],P:[150,6,-3],C:[163,10,3],H:[181,4,-2],fL:[-3,It,-20,150,0],fR:[22,10.2,14,146,0],k:[-24,-6],hL:[-26,-42,-15],hR:[25,-45,-7],e:[10,-20],c:.6},tuck:{hip:[-2,80,21],P:[158,72,0],C:[172,92,0],H:[180,40,0],fL:[-1,It,-20,151,0],fR:[1,It+6,14,158,34],k:[-12,-8],hL:[-7,7,33],hR:[8,10,35],e:[84,-86],c:.5},carveR:{hip:[30,71,5],P:[120,26,26],C:[156,44,33],H:[170,10,12],fL:[-3,It,-25,128,0],fR:[-5,It,23,97,0],k:[-24,-20],hL:[-55,-3,-16],hR:[34,-48,-10],e:[-14,-34],c:.25},carveL:{hip:[-37,60,10],P:[128,34,-22],C:[160,50,-30],H:[186,10,-10],fL:[-3,It,-25,128,0],fR:[-5,It,23,98,0],k:[-34,24],hL:[-42,-40,12],hR:[52,-10,-26],e:[14,-8],c:.25},lowR:{hip:[36,46,4],P:[118,16,33],C:[162,40,44],H:[162,2,12],fL:[-3,It,-26,124,0],fR:[-5,It,24,94,0],k:[-45,-32],hL:[-50,12,-14],hR:[92,6,-3,"w"],e:[-22,-46],c:.14,gR:[.55,0,.8]},lowL:{hip:[-52,36,11],P:[126,34,-35],C:[166,40,-47],H:[194,4,-10],fL:[-3,It,-26,124,0],fR:[-5,It,24,94,0],k:[-18,40],hL:[-92,6,-2,"w"],hR:[53,8,-20],e:[-10,-8],c:.14,gL:[-.5,0,.85]},driftR:{hip:[39,45,4],P:[112,16,34],C:[164,40,44],H:[171,2,12],fL:wu(38,-3,-26,126),fR:wu(38,-5,24,96),k:[-45,-20],hL:[-48,16,-16],hR:[96,6,-1,"w"],e:[-22,-46],c:.14,board:[38,0],gR:[.45,0,.9]},driftL:{hip:[-52,37,9],P:[134,34,-34],C:[170,40,-47],H:[189,4,-10],fL:wu(-38,-3,-26,126),fR:wu(-38,-5,24,96),k:[-18,40],hL:[-93,6,0,"w"],hR:[53,9,-20],e:[-10,-8],c:.14,board:[-38,0],gL:[-.4,0,.9]},slide:{hip:[-40,37,14],P:[148,34,-30],C:[174,42,-50],H:[184,2,-8],fL:[27,It,-8,168,0],fR:[-18,It,4,176,0],k:[33,-45],hL:[-88,6,6,"w"],hR:[56,14,-14],e:[18,-30],c:.08,board:[62,6],gL:[-.35,0,.9]},push0:{hip:[1,78,-6],P:[172,20,2],C:[176,26,0],H:[180,6,0],fL:[-2,It,-20,172,0],fR:[21,12,-30,176,-8],k:[-8,1],hL:[-26,-34,-26],hR:[30,-34,16],e:[17,-40],c:.5},push1:{hip:[3,74,-4],P:[174,24,3],C:[174,28,0],H:[180,6,0],fL:[-2,It,-20,172,0],fR:[22,10.2,6,176,4],k:[-7,6],hL:[-28,-38,-8],hR:[30,-38,-8],e:[20,-30],c:.5},push2:{hip:[1,75,-8],P:[178,32,2],C:[170,36,0],H:[180,8,0],fL:[-2,It,-20,172,0],fR:[21,20,52,176,48],k:[-1,15],hL:[-28,-30,20],hR:[26,-30,-30],e:[32,-21],c:.5},push3:{hip:[0,77,-8],P:[178,28,0],C:[173,32,0],H:[180,8,0],fL:[-2,It,-20,172,0],fR:[19,38,40,176,62],k:[-2,27],hL:[-28,-34,4],hR:[27,-34,-16],e:[23,-26],c:.5},half:{hip:[-4,78,14],P:[142,50,0],C:[162,70,0],H:[177,24,0],fL:[-2,It,-22,141,0],fR:[-2,It+2.4,19,128,13],k:[-20,6],hL:[-36,-16,22],hR:[36,-14,28],e:[46,-52],c:.42},halfR:{hip:[17,72,13],P:[138,44,17],C:[160,62,23],H:[170,18,9],fL:[-2,It,-22,141,0],fR:[-2,It+2.4,19,128,13],k:[-22,-8],hL:[-50,-8,6],hR:[38,-36,14],e:[18,-44],c:.36},halfL:{hip:[-23,70,14],P:[144,46,-16],C:[164,64,-20],H:[186,18,-8],fL:[-2,It,-22,141,0],fR:[-2,It+2.4,19,128,13],k:[-25,8],hL:[-42,-30,16],hR:[50,-20,2],e:[32,-42],c:.36},tuckR:{hip:[17,75,20],P:[152,70,15],C:[165,89,20],H:[173,40,8],fL:[-1,It,-20,151,0],fR:[1,It+6,14,158,34],k:[-14,-9],hL:[-5,8,33],hR:[10,8,35],e:[84,-80],c:.5},tuckL:{hip:[-22,74,20],P:[166,70,-15],C:[183,89,-19],H:[189,40,-8],fL:[-1,It,-20,151,0],fR:[1,It+6,14,158,34],k:[-16,-12],hL:[-12,5,33],hR:[5,9,35],e:[78,-82],c:.5}},fi=Object.keys(Su);var Mi=fi.map(i=>{let e=Su[i],t=e.board||[0,0];return{hip:rn(...e.hip),P:Df(...e.P),C:Df(...e.C),H:Df(...e.H),fL:rn(...e.fL),fR:rn(...e.fR),qL:Uf(e.fL[3],e.fL[4]),qR:Uf(e.fR[3],e.fR[4]),k:e.k,e:e.e,r:e.r||[0,0],hL:rn(...e.hL),hR:rn(...e.hR),gL:e.gL&&rn(...e.gL).normalize(),gR:e.gR&&rn(...e.gR).normalize(),wL:e.hL[3]==="w"?1:0,wR:e.hR[3]==="w"?1:0,c:e.c,by:t[0],br:t[1],on:[e.fL,e.fR].map(n=>n[1]>=It-1&&n[1]<=It+7?1:0)}});function Nf(i,e){let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=new Z().crossVectors(n,t);return new $e().makeBasis(t,s,n)}function y0(i){let e=i.map(N=>rn(N.w[12],N.w[13],N.w[14])),t=i.map(N=>N.p),n=Object.fromEntries(i.map((N,ne)=>[N.n.replace("Bip01_",""),ne])),s=i.length,r=i.map(()=>new vt),a=i.map(()=>rn(0,0,0)),o=new Array(s).fill(!1),l=N=>n[N],c=new $e,u=[];{let N=new Set,ne=$=>{N.has($)||(t[$]>=0&&ne(t[$]),N.add($),u.push($))};for(let $=0;$<s;$++)ne($)}let g=N=>{let ne=t[N];a[N].copy(e[N]).sub(e[ne]).applyQuaternion(r[ne]).add(a[ne])},f=["L","R"].map((N,ne)=>{let $=G=>e[l(N+"_Finger"+G)].clone(),X=$(2).sub(e[l(N+"_Hand")]).normalize(),re=$(4).sub($(1)).normalize();return Nf(X,re.cross(X).multiplyScalar(ne?-1:1)).transpose()});function p(N,ne,$,X,re,G,ee,se){let le=l(N),ye=l(ne),de=l($),U=r[l(X)];g(le);let K=e[ye].clone().sub(e[le]),V=e[de].clone().sub(e[ye]),H=K.length(),Y=V.length(),j=re.clone().sub(a[le]),te=Math.max(Math.min(se||j.length(),(H+Y)*.996),Math.abs(H-Y)+1);j.normalize();let fe=(H*H+te*te-Y*Y)/(2*H*te),Me=H*Math.sqrt(Math.max(0,1-fe*fe)),_e=e[de].clone().sub(e[le]).normalize(),Se=G.clone().addScaledVector(_e,-G.dot(_e)).normalize().applyQuaternion(h.setFromUnitVectors(_e,d.copy(j).applyQuaternion(x.copy(U).invert()))).applyQuaternion(U).applyAxisAngle(j,ee*hi),Be=Se.clone().cross(j),q=a[le].clone().addScaledVector(j,fe*H).addScaledVector(Se,Me),Xe=a[le].clone().addScaledVector(j,te),Te=(qe,Ae,at)=>{let Oe=Ae.normalize();c.makeBasis(Oe,Be,new Z().crossVectors(Oe,Be)).multiply(Nf(at,G).transpose()),r[qe].setFromRotationMatrix(c),o[qe]=!0};Te(le,q.clone().sub(a[le]),K),g(ye),Te(ye,Xe.sub(q),V),g(de)}let h=new vt,x=new vt,d=rn(0,0,0),m=rn(0,0,0),y=[0,0],b=[0,0],M=[0,0],E=[0,0],T=rn(0,6.5,0),v=new vt,_=new vt,R=rn(0,0,1),w=rn(0,-.25,-1),L=rn(0,-1,0),A={by:0,br:0},S={hip:rn(),hL:rn(),hR:rn(),fL:rn(),fR:rn(),P:new vt,C:new vt,H:new vt,qL:new vt,qR:new vt};function I(N,ne,$=N){let X=0,re=0;for(let V of["hip","hL","hR","fL","fR"])S[V].set(0,0,0);y.fill(0),b.fill(0),M.fill(0),E.fill(0);let G=0,ee=0,se=0,le=0,ye=0,de=(V,H,Y,j)=>{j===0?V.copy(H):V.slerp(H,Y/(j+Y))};for(let V=0;V<Mi.length;V++){let H=N[V],Y=$[V],j=Mi[V];if(H>1e-4){for(let te of["hip","fL","fR"])S[te].addScaledVector(j[te],H);for(let te=0;te<2;te++)y[te]+=j.k[te]*H,E[te]+=j.on[te]*H;de(S.P,j.P,H,X),de(S.qL,j.qL,H,X),de(S.qR,j.qR,H,X),X+=H,le+=j.by*H,ye+=j.br*H}if(Y>1e-4){for(let te=0;te<2;te++)b[te]+=j.e[te]*Y,M[te]+=j.r[te]*Y;de(S.C,j.C,Y,re),de(S.H,j.H,Y,re),re+=Y,G+=j.c*Y,ee+=j.wL*Y,se+=j.wR*Y}}if(o.fill(!1),A.by=le,A.br=ye,v.copy(S.H),ne){if(ne.k&&(y[0]+=ne.k[0],y[1]+=ne.k[1]),S.hip.add(ne.hip),S.P.premultiply(ne.P),S.C.premultiply(ne.C),S.H.premultiply(ne.H),v.premultiply(ne.C),ne.yaw){h.setFromAxisAngle(d.set(0,1,0),-ne.yaw*hi);for(let[V,H,Y]of[[S.fL,S.qL,0],[S.fR,S.qR,1]])E[Y]<.5||(V.applyQuaternion(h),H.premultiply(h))}if(ne.deck){let V=(le+(ne.yaw||0))*hi;for(let[H,Y,j]of[[S.fL,S.qL,0],[S.fR,S.qR,1]])h.setFromAxisAngle(d.set(Math.sin(V),0,-Math.cos(V)),ne.deck*E[j]*hi),H.sub(T).applyQuaternion(h).add(T),Y.premultiply(h)}}let U=l("Pelvis");a[U].copy(S.hip),r[U].copy(S.P),o[U]=!0,["Spine","Spine1","Spine2"].forEach((V,H)=>{let Y=l(V);g(Y),r[Y].copy(S.P).slerp(S.C,[.3,.7,1][H]),o[Y]=!0});{let V=l("Neck");g(V),r[V].copy(S.C).slerp(S.H,.5),o[V]=!0;let H=l("Head");g(H),r[H].copy(S.H),o[H]=!0}p("L_Thigh","L_Calf","L_Foot","Pelvis",S.fL,R,y[0]),p("R_Thigh","R_Calf","R_Foot","Pelvis",S.fR,R,y[1]);for(let[V,H]of[["L_Foot",S.qL],["R_Foot",S.qR]]){let Y=l(V);g(Y),r[Y].copy(H),o[Y]=!0}let K=a[l("Spine2")];for(let V=0;V<Mi.length;V++){let H=$[V];if(H<1e-4)continue;let Y=Mi[V];for(let[j,te,fe]of[[S.hL,Y.hL,Y.wL],[S.hR,Y.hR,Y.wR]])m.copy(te),fe||(ne&&m.applyQuaternion(ne.C),m.add(K)),j.addScaledVector(m,H)}for(let[V,H,Y,j,te]of[["L",S.hL,b[0],1,M[0]],["R",S.hR,b[1],-1,M[1]]]){let fe=l(V+"_UpperArm"),Me=l(V+"_Clavicle"),_e=Te=>{let qe=a[l("Spine2")].clone().add(e[fe].clone().sub(e[l("Spine2")]).applyQuaternion(S.C)),Ae=Te.clone().sub(qe).normalize(),at=rn(j,0,0).applyQuaternion(S.C),Oe=new Z().crossVectors(at,rn(0,1,0).applyQuaternion(S.C)).normalize();r[Me].copy(S.C).premultiply(new vt().setFromAxisAngle(Oe,(Ae.y*14+4)*hi)),g(fe)};a[Me].copy(e[Me]).sub(e[t[Me]]).applyQuaternion(_.copy(S.C).slerp(v,.5)).add(a[t[Me]]),o[Me]=!0,_e(H);let Se=0;for(let Te=0;Te<Mi.length;Te++){let qe=$[Te];if(qe<1e-4)continue;let Ae=j>0?Mi[Te].hL:Mi[Te].hR;m.copy(Ae),(j>0?Mi[Te].wL:Mi[Te].wR)||(ne&&m.applyQuaternion(ne.C),m.add(K)),Se+=qe*m.distanceTo(a[fe])}Se/=re,ne&&_e(H.add(j>0?ne.hL:ne.hR)),p(V+"_UpperArm",V+"_Forearm",V+"_Hand",V+"_Clavicle",H,w,Y,Se);let Be=l(V+"_Forearm"),q=l(V+"_Hand");g(q),r[q].copy(r[Be]).multiply(h.setFromAxisAngle(d.copy(e[q]).sub(e[Be]).normalize(),te*hi));let Xe=0;d.set(0,0,0);for(let Te=0;Te<Mi.length;Te++){let qe=j>0?Mi[Te].gL:Mi[Te].gR;!qe||$[Te]<1e-4||(d.addScaledVector(qe,$[Te]),Xe+=$[Te])}Xe&&r[q].slerp(h.setFromRotationMatrix(c.multiplyMatrices(Nf(d,L),f[j>0?0:1])),x0(.35,1,Xe)),o[q]=!0}return F(G),A.wl=ee,A.wr=se,A}function F(N){for(let ne of u){if(o[ne]||t[ne]<0)continue;g(ne);let $=/^Bip01_([LR])_Finger(\d)(\d?)$/.exec(i[ne].n);if(r[ne].copy(r[t[ne]]),$){let X=$[1]==="L",re=+$[2],G=$[3]===""?0:+$[3];if(re>0){let ee=e[l($[1]+"_Finger"+re+"1")].clone().sub(e[l($[1]+"_Finger"+re)]).normalize(),se=e[l($[1]+"_Finger4")].clone().sub(e[l($[1]+"_Finger1")]).normalize(),le=se.addScaledVector(ee,-se.dot(ee)).normalize(),ye=(N*(G===0?62:G===1?78:48)+(re-2.5)*3*N)*hi*(X?1:-1);r[ne].multiply(new vt().setFromAxisAngle(le,ye))}}}}function z(N,ne,$){o.fill(!1);let X=(re,G)=>{let ee=l(re);re==="Pelvis"?a[ee].copy(N):g(ee),r[ee].copy(G),o[ee]=!0};X("Pelvis",ne.Pelvis),["Spine","Spine1","Spine2"].forEach((re,G)=>X(re,h.copy(ne.Pelvis).slerp(ne.Spine2,[.3,.7,1][G]))),X("Neck",h.copy(ne.Spine2).slerp(ne.Head,.5)),X("Head",ne.Head);for(let re of["L_","R_"]){X(re+"Clavicle",ne.Spine2);for(let G of["UpperArm","Forearm","Hand","Thigh","Calf","Foot"])X(re+G,ne[re+G])}F($)}let O=rn(1,1,1),B=new $e,D=new $e;return{solve:I,play:z,mats:N=>{for(let ne=0;ne<s;ne++)B.makeTranslation(-e[ne].x,-e[ne].y,-e[ne].z),D.compose(a[ne],r[ne],O).multiply(B),D.toArray(N,ne*16);return N},X:a,Q:r,rest:e,id:n,par:t,N:s,out:A}}var ui=Object.fromEntries(fi.map((i,e)=>[i,e])),v0=[.4,1.3,.6,.95];function _0(i,e){e.fill(0);let t=1,n=i.brake;e[ui.slide]=t*n,t*=1-n;let s=i.push;if(s>0){let h=(i.ph%1+1)%1,x=[.05,.3,.56,.8,1.05],d=0,m=h<.05?h+1:h;for(;d<3&&m>=x[d+1];)d++;let y=(m-x[d])/(x[d+1]-x[d]),b=v0[d],M=v0[(d+1)%4],E=Math.min(1,Math.max(0,(y*y*y-2*y*y+y)*b+(3-2*y)*y*y+(y*y*y-y*y)*M));e[ui["push"+d]]+=t*s*(1-E),e[ui["push"+(d+1)%4]]+=t*s*E,t*=1-s}e[ui.stand]=t*i.stand,t*=1-i.stand;let r=h=>{let x=Math.min(1,.5*(h+Math.sqrt(h*h+.012))/1.12);return .62*x+.38*x0(0,1,x)},a=r(i.lean),o=r(-i.lean),l=Math.max(0,1-a-o),c=i.tuck,u=1-Math.abs(2*c-1),g=Math.max(0,2*c-1),f=Math.max(0,1-2*c),p=i.deep||0;e[ui.ride]=t*f*l*(1-i.busy),e[ui.cross]=t*f*l*i.busy,e[ui.half]=t*u*l,e[ui.tuck]=t*g*l;for(let[h,x,d]of[["R",a,Math.min(1,Math.max(0,i.drift||0))],["L",o,Math.min(1,Math.max(0,-(i.drift||0)))]])e[ui["half"+h]]=t*u*x,e[ui["tuck"+h]]=t*g*x,e[ui["carve"+h]]=t*f*x*(1-p),e[ui["low"+h]]=t*f*x*p*(1-d),e[ui["drift"+h]]=t*f*x*p*d;return e}var sw=.13,Ta=20,Eu=32767,rw=1e4;function M0(i,e){let{cols:t,parts:n,list:s,shapes:r}=e,a={name:"",no:-1,hit:0,w:0,side:0,ahead:0,up:0,turn:Object.fromEntries(n.map(u=>[u,new vt])),board:{side:0,ahead:0,up:0,turn:new vt},shape:new Float32Array(r)},o=null;function l(u){let g=Math.abs(u.slip)>.3&&u.snow<.6,f=g?-u.fdir:u.fdir,p=(g?"H":"")+(f>0?"R":"L"),h=u.v+(Math.random()-.5)*3;return o=s[u.which]||s.filter(x=>x.kind===p).reduce((x,d)=>Math.abs(d.v-h)<Math.abs(x.v-h)?d:x),a.name=o.name,a.no=s.indexOf(o),a.hit=o.hit,c(0)}function c(u){let g=Ie(u*60,0,o.n-1.001),f=Math.floor(g),p=g-f,h=(o.row+f)*t,x=h+t,d=(b,M)=>(i[h+b]*(1-p)+i[x+b]*p)/M,m=(b,M)=>b.set(d(M,Eu),d(M+1,Eu),d(M+2,Eu),d(M+3,Eu)).normalize();a.w=Je(0,sw,u),a.side=d(0,Ta*100),a.up=d(1,Ta),a.ahead=d(2,Ta*100);let y=3;for(let b of n)m(a.turn[b],y),y+=4;a.board.side=d(y,Ta*100),a.board.up=d(y+1,Ta),a.board.ahead=d(y+2,Ta*100),m(a.board.turn,y+3),y+=7;for(let b=0;b<r;b++)a.shape[b]=d(y+b,rw);return a}return{begin:l,read:c,now:a}}var aw=[.0712,.0493,.0745,.0639,.0631,.0792,.077,.0835,.0739],ow=Uint8Array.from(atob("Md0ayf3vTVggL98eyffyTF0qLd4cx/ftSWIrKtcLwvjlQ2gnJs7zvvfjOW4nI8viv/ftK3MpIs/aw/X9HXUpIdPXxfUJDnYiH9fVxPcRAnccGdvYw/sV+3cVFOLdwwIY83cJE+zjwQkb53X1EvjlvQ8b13LeCA/ZtxIayWzL9jXHsBEcwmG95VjAqQchwjy43mfEpPgiyfO33lHNp+0Z2LW93Q3SteYO8JnE2sTV1OIADo7M3KXb9ODyJIjT5KHnCt7iLIbc76b2H9rXKYbl+r8GMNneFYPnAOcOPd75+oLhAQAKRecQ5YHVAQgKTe4d14HMARUWVPIszILD/yweW/I6w4W9/TgNXvNBvoi+ADLtXfU/vovEBxPjVvcxwpDPDNz7Svocy5vgDa8jPAEF1K3wCaQ8Mgr51bzzBrpGMRQKzLzgA9xNNBsnxLPK//BLNho7wqfB+PhAORZGxZ297gAsPxJKypq75AwUSBFLzpm73xX9UBBJ0pm+3Q70UAtF15vD4fMBRv8/253J59oROvI53J/N6tcXNus3257M6d0MMuk82p7H5OPzJ+xH2KK+4erjF/NO16m15PLhC/xL2q+z6vji/QY75Le67/jk4xAf9cPL8PXnyRkCBc3b7/Lpth7yC9Pg7fLrrB7sDN/h7fftqxvsDPjk7QLvrRjtDRTp7Q3xsw/uESjy7BbzuP/xGTj/6Rf1vvP2I0UP5xP3xfH5KE0b5w34zvT6J1Il6Qn50vj5JFYx7wr70fvxIlk99wr80PvmH1hC/QL91PrcG1NBAfT+3fjaFUw9A+b+6PrfEEc7Bd3/8APlDkQ7Btb/7xHlEEM8C9D/6h7cE0Q7FdD/6CLNFUQ4Itv/6CHAF0EyKfX/6hy7GDgpKRb+7Ba7GCwZKDH+8RDBFhsDJkH9+QTNFArtI0b7/fXcEv/dIEf6+uztEPvQHEr48e34Df7IFk726/D9CQLFCk306/L9AwjI/Ejx7fT7/RHQ80Du9fH7+hze7jjrBuP9+CLv7TDoGNAE+ib+7yfkG8UR/C0J8xzgFcMg/jYT9hHcFsQq/j0d9QrXH8Ms/0El8QjSIb8uAkQr6wjNFbouBkgx5AjIB7UuB0s23gfD/bErA0442ga++q0n/VE71wW5/qkm9FQ91QK1AqUm7FZA2fuwAqEk5FhC4fCs+58f21lC6+Oo8J0a0VhA8dml6ZoWx1g98tWi65UTwVg6+NOh8ZIQv1U4CNOl+pEJwE05H9S0BZL/xEI9MtTMC5PzyTc7Q9DjDJnk0DAuVs33BKrN4CkQaNMP+cm08iPsc+Eq8fyiAxvHeuhH7jmVEwulfd9g8WKMKPOQf8xw+HOGPtuHf7x48nmCSc6Ffrd73XyBSMqGd8J8xn6CPcuMZ9Z8uX+GLcuZTux8t36TG8CwO/p7unytDK3TLvp6wXjUC54JIvN3zHP2GZQ+GfJ2420RO41gDwN3CWQoXYl1/ix2O1c5aol86lByXkxKbI57311maEpSZZZy3GFPakhRWJ5m3F4xaD1HQqNZ21ggZSU/K6dO2FMdYws8Has+1EwVYPg9GLEp1D0EXOpAF7oY2R38UtlDF8YM4+gHNrdHFc0J7cMWDplIEc0L9ron+5ZEEMsP/7o1/qc8E9AQBrxAB8UzFtsLD8ZACdAtFeQBHecrCdEmEOX1KxATDN8fCODuNSYNC/YX/9juNycOBAMQ9dXwKRII/PsN6ePzDvX79OkR4f3z9OHh7tUb4BHw6dnD7MMg5xHr7N+6870V8v3f8/jHAMEH/ejQ/hvpD8n/BtnICzIQHtX5A9DEGTcXJuT389C5JzEAIvn74tapMybrGAsA1dmZOwndDwsC1eWRP+DPB/3+3QCdQsHB//T26RXIR6629fLr9yT7T5+t6vPmCDswV5Gm3vDmGVhbW4mkzeTpLWdwWYmkuNTrO2t5S5CmpMXmPGJ3Mpiml7fhMUhwE5+mk7LdGytk86iqkrvaBCRUz7i6lNbV9y1GrsndmfHO8S1Im9sPoP/P7xxfk/Y7pgLa7wxwkCdZqADy8A1zkFdrqv0J9RNvlGpxsPgW/xJcnHBzvPAdCw04pXByzOsiEAQLqnBw2esoEfrwrm9t3ekzEvDmsm1q3eE9E+nitGln2dVBEOXhtWFl1sxADOPjslZl1cg+BefvrEpn1sw+APQDqTVq2tY++goaqBdt2+A89RopqQJw1OU68Rotqv9yx+o16xAqqvxzuvYv3wYhqexysQUt1f8do85xrg0v0v0lmrRwsQox0gM4k6dwxAQ30hZRkaBv4wZBzi1kj5ps+hdOyD5sj5ZqADBXwUVvj5RlA0xctzJpkpReCGBerQZOmpRTEmlep+cDqpdIHWtYo+S41aM0ImpIofOWFMMUH2syov+INgTxDW4YpgSEPz/a9HH6rAaEQlrS4HPdtgaFRWTP1HTIwgaHRmfF03O3zACJQGmz3XKp0/aNMmWe93Ce3e6SIVmTGm6Z7OaYEkSRPWuW/uCjBjCQWGiVCduxAB2RZWKSD9zD+gqTaVOQGeDV8P2XaTGSKunn6e2gavWWPvX/9NGvaLmeVAAcD7XKZJuraAkxLarvXZK6cg47SLAJVo/HeA9DXr4QTY/PewxIac4SQ5DSfQdLbeYVOpLQfgFNcQgaOJfNfv1QdR8hQaDGffpSeiYqU6q9ffdQfSQ3Y7azfPRMfiFHbMeqe/NIfR5Rbt6id/RHfBpVavOdbvVGehRRYQOiXfZCcw5GURC4Qfg3ZQsyLhLuGfglVA0eBgYn9PIXQw4R9PA33OYTMgsN9+Aw09gWJAcRBN4e1socGwceCtcH3r0mGQouCMHx6rQyHQ46/ane+7A5IxU875rQDbE7KR4025TJHbc8LCYoyJDEKsBALy0fvo6/M8dHMTQVvIy6NspOMj0Kwou2NMlRM0QAy4q0LMhQMUD91oq1GslKLS0A6Iu7/co+KwUHApDJ3csoLdkOFZnZw8kOM78OIKTlssX2N7IFJrXupcHdO6z5Kdb6oMHDQaXwLP8CocauSJ7kNiIAqtCjTJnUTT32vtueTJrJZlfp3eGcSp/HdGne/eWbSKzNeXDWI+WdQsnYfHLRSeKjPPnhfnXLXduvOCbff3fHZtO7NULafnfFZcnEMFndfXfGW73MK2noe3fOR7bTJXDseXjbMrbaG3PheHjpJLzgDHXXdnjzGMXl+3bScHf8DNLq7XfQY3UIA93s5HXPVHMZ/Obq3nDNQHEq9/Pm3mPLHm419AXi4UrI92c49BPo5x7F3Vo2+xf27+3CzE43AhQC9s2/vkg6AxIE+7y7tEg8/BAA/7m4skg69Q/9A7+0tEI47wz8CMmwuDY25Qn+D9GtvS412wX+GNOpwzE42gD8Ic2myEE83vr4KcKjzlo/5vbwL7mg1GpB7PTlMLef3G0+8PLdLryk4mw69O7bKMXD3mg2+OvgIMoA0mYz/uvoGsUpwmcxBO/sFLs6s2otC/bvC7VGq2spEgDz/rJTqWslGgv68a9ermkjIRcE5qxjuGUiJCYO2rNfyGIgHjQS0sRY3GEcED8Q0N1O7l8T/kQH0PpF/FcF7Eb70BlDCiry2kLw0jRIF9vfyDzo1kRSHq7QujXj3ExaHp7Ery3d3kZgE5y9qybY2TdkAp65qiDVziZi8aC9rxrTwhxa4J7FtxTRvRhO0pfTwgvTvhFCyJDkzwTZxP80wI3x3gPly+Qot4377Qb11MsirJEC8gwH3b4hppYH7RAU7L8nrZ0D4g4aA8Mxu6b42QIgIsQ+zLrq1O4pPsFE2t7e098wUbU+5AXc2NoxXqg07x7g39otYKA0/B3q59wlWpxEDA72698bRZtYIPwB7OYSJJtjNPQM6/QG/qBkP/EY5gj54axfRu4i3hvs0sBRSuwq1S3dxtY4Te8v0EHNvvsfTv8u0lDCvCsSTxQp2Vi+vkoITiMj5F3Av1f4TSoi7GHBwVvnTDEs7GS8xV7ZSjs55mazzl/ORURD3Waq3WG/Q0FH12Sm7mWtRyZI1V2oAmmeTANK2FWuHWqZS/JJ4E64OmibQvRF60TFTmGlLQA/9zbUWFGzDQo5AybbWT3B7QYqDAnaWTTT3vgSGN7dWjPt3+r4J8TuWi4N5uTnMsYJXCQu6ujfNtYdYCFK5vPaOeojZyde3QDZOf4kbjFt2AbcNg4ocjtz3ATiMRgvbj5v5P/kKhw3ZUBl6v3mIhs9V0ZV7P/wFRZFRk1C7QH/BwtQOU838wENAP5aMkw7/QgU/fVhL0NJBh0b++9jKz1NDC8h9ehgGD8nDysm8OJZ+EfeDRIo8d1U4FCzAOsm+dtU21Oj9MkgA9xW5E6d7rwZC+ZT7ESZ7b4YD/pJ7j2Z9s8bDxI27DmaBeYcChsk6jObGPkbAQQa6CedKP8b+egX4w+fLvIf+OIX3+ygLuIk+vMX38iiKN0o/BkX4LWjIeIp+zQR3bOlGuYp8TD71rSmE+Mn5h3fza2nDdYl4wbNyKKoCMUk5/LCyZypAbol7OW6zZup9Lcr7du0z52p5b407tevzaKp3sY97terwqup19NG6tuosbqox/JP3+SopNartSdTyvCrnvu7q0xVt/i0nxb7p1lTsvvDpSVNpV9NufzWry5up2RBxP3ouzV4qWYwzv31x0N6sl8d2Pf8zU96zU4G5/P/xVZ1Ay7v9+8BuVhiOQ3hA+UEslEeV/DcEOIJrkjQZtfaHO0Rq0GsbcvWJAkcqDudc8bTLSEkqDCYeMbQNyclqSGWfMnLPh4iqwuWfs7DQBEVsPiXf9O8Pg7/uv+ef9q3OBfmyB+0fuG0LRfT30bied+zHPvQ+l0ScNe0BsrVGWQ7X86276bhOmVUTca53ZfuV2VTNbu81pj2aWdIHLHA1pz6b2tIDKrE15z+c29S/aPK15wFeG9Y6ZrQ3KkNe2dZ1pLZ5M4QfFRWy43l6AMKez9SyYrx5Sz+ejdN0or020PkdzVD5Y3wzFO8cTUwBJbou1yZbDgcJKLfrF+IazgQPq/WoGCDbi8LUMXPmV+BchELWfTJl16CdegLXjDEll2EdcsJX1O8lVeIc78KWmevlUyRbbgTTnKhljWiZqkcQXiYmRa+W5QcOHuUov3lSogVMHyVtOkSMYgIJHyn3dcyGo37GH3LE8hFBZTxDX36RLtW8pzw+HwmZq9m66MB1nhHdahz7KsguWxafad877Aypldif6t/77Mwm09of7F+6rMdl1Nofbh75LEImFJje7524LT9nUpaeMJx2b//pkBOdMdp0dYMtzdAatNfzPMb0SwyWulSygUm6hItSgFCygwu/egwQQ8xzAYwC8g2OBYa0fovE7o6LhsD2vgpFLw5JBP64QgjEcwyGwAC4SEeCuUnFesT3SwVAvMbD94a2iQJ+PASCtwN1xoE7eoMBt8B1BcP5+gHCegH1RQe6OkGEu4V3Aon7OMJHO8b5AIs79YLIvAa5wcv8s4NJfEW5RQw9dMOJfMW3h4v9uYNJPUW1Rwo9QQMIPwR0gwe9B8JGgYJ1Poa9SYFFQwE2+gf+Bj+Fg0H5tQh+AX5GQ4L9M4X8ff4HQsO/9UH5vP3IAUQB9/52vz0IvcQDt/tzgvuIuUKFdbcxR/qIdb5GsfIwjjqHc3lIba5x1HtEsbYK6evzmX2BcTNMp2k1HEE/cbCMJqa2XUY/My5K5qW6HMn+dOxMpmYA3As8NSsRZieHWwo59GqW5q2M2Uf5cmyZqTqSVkQ58LFXcI+XjwD6b7qRvl0bBQA674XKTN9b/AF7MUyEFt/b9gK7tU6+HJ/bcsI8OU25n5+bcYC9Oou3n97bsIBAeQl3Hl5bL4DE+Ec4Gx2Y7kEGekT6FpxV7YHEfwO70FmUr4KBg8P9StYVc8L/xsQ/SZHV+QC7iILBC47Uu7x1CYBBT02QuPkvyn0/0U3K9XntC7k9z8+EN/2tzTY8y9O9v4IwTjU7hxf6hwUzDXe5Apm5y4Y0i3v3Ptl5TUZ1SYC2u1Y5jUb2CMN3uEd9zIZ3SAP4NTOFzYU6BsN38SuLEMR9BQJ4LylMU4Q/RAG3cemNEgMBgcE1uisOzYFFvkAzxG3QhX4KOz8yi2/SebrMuH5yT/BTLrfNNf7yErFS6nSNM3+ykXQRLXMM8L8zzXtNdPRML334B0XEP/kKcf1+Qsw3yn+H9v+Ag42yD0PFu4L+SA1yjgOE/gP8ywq2w4EGQEV/SQZ4+P/HBwiEwYO2uUCEzotIeQN1AIB/k41HNIL2CH441U9CND/3yfvz1dE7d/q5iLqx1lJ3PrP6Rvpwl5J1xS86RTmvmVG1yC36xbgwmg91By36Brcz2YxyAaz2BrZ4WMiu/CuyhPX8WAVtOmsyQvT914Usuyu0QTR9lwbsO+x3fzV71kmruu15/Hf51QwreG46OTt5U00rNm84tj65UczqtG/1tL+50Mtqc7CytP960ElqtvFxtX/80EZrPfIyNIEAD8NsAvLy8oDCzoEtgrNy8f5DDT3w//PydDqAS3r2/jUyuTh9SXt9vrZz/nk7B37CAHS0wXw5hkEDQbK1Qn25B8BDf3F1Ajk5inxCum+0APV8jTe/NyzyvnaAz/U4tSqx+jmEk3Qxdekx9jtIVvPseSfys/sMWbQqP2dx8rmRGnRpBmeub7eWWjVoCyfqbbTaWbenDafo7XJcmTvmT2gobfAdmAJmUegm7O6eVgnnFKglKS2e0VKolqfkJexfCNmsF6fkZWwfPtyxV2elJ+we9543ladmbWveMh39FGcoc2rdLF0/1KbreCoa51rAlaawe6oW45bAFWb4vqvRIpE/0yfAAi9KIwwATCyDxbTBZUhA/nYHiXz46ISAMEEODkawbP1+KYbTko8pcPN8aIdWlBMmMuy66EbX0hTk8+n4ZodYjRXktmm2ZUiYx9Xlvin2JskXhBRoCGr3K4fVQNGsDOz5MkSSgE1xSW/7OkHPRIb4P/N7w4GLiX9/c3d7ykHICjwFrfw8TMBFBz2J7wA+yz+AA4KLMkHDRz74vUeJ9YBIAf7wccqGeDyK/EEraAtA+bfKOsRqJEm6O7OGvgdrJEc1frHBwYdvKUU0AzR+QIX1M0Q0h3i+NsO4vcL1iLu/rYF4hAH3R71Aa/93BsH5Bn2/7Ty3ScK5hf1+bnk5jAO5Bbx8rrY8DIT4Rju6bvM8i4Y4x/u4sS+6y8Z6ifw4de05zoQ8C304+mt7UUG6C705Pin/k0E1yzu5g+iElQGzSjl7S+gGlsE0CPZ9kOiFlz+2B3QAT+wDlP74x7SDi3NCD358CPcGxcEAhD0/yXuIgMp/OHnECX8JvAu+tbUIycBK9wr9uPJNCr6MM0k6/nIPi/uNcsZ3QvPQzfsN9AQ0Q/YSUL1NdcTywfkTE4L"),i=>i.charCodeAt(0)),kf=new Int8Array(ow.buffer),Tu=kf.length/9;function b0(i,e){let t=(i*20%Tu+Tu)%Tu,n=Math.floor(t),s=t-n,r=s*s*(3-2*s)*.5+s*.5;for(let a=0;a<9;a++)e[a]=(kf[n*9+a]*(1-r)+kf[(n+1)%Tu*9+a]*r)*aw[a];return e}var w0=rt+`
attribute float aLap; varying vec3 vW,vP,vN; varying float vLap;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main(){ vP=position; vN=normal; vLap=aLap;
#ifdef IZ
 vSv=aSv;
#endif
 vec3 p=warpP(position); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,S0=rt+ko+`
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
`,Of="precision highp isampler2DArray;"+rt+`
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
 vSG=max(sg,0.); vN=mat3(modelMatrix)*n; vec4 w=modelMatrix*vec4(P,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,E0=rt+mu+`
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
}`,T0=rt+"uniform float uHalf; out vec2 vP; void main(){ vP=position.xz*uHalf; vec4 w=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }",A0=`precision highp float; precision highp sampler2DArray; in vec2 vP; out vec4 oC;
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
  float e = max(abs(vP.x), abs(vP.y)) / uHalf, a = (1. - pow(g, .85)) * smoothstep(1., .72, e) * uA; oC = vec4(vec3(.0001, .0002, .0003) * a, a); }`,Go=rt+"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Wo=rt+`varying vec3 vW; void main(){ float D=length(vW-uCam); float a=.45*exp(-D*uAtm.y*.09)*smoothstep(420.,120.,D); 
#ifdef LIT
#ifdef H3
 a*=.62*smoothstep(330.,60.,D);
#endif
 gl_FragColor=vec4(.10,.11,.13,min(1.,a*1.3));
#else
 gl_FragColor=vec4(OUT(vec3(.50,.56,.63)),a);
#endif
 }`,R0=rt+"varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uTime*5.+uv.x*9.)*.07*(1.-abs(uv.x*2.-1.)); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",C0=rt+`varying vec2 vUv; varying vec3 vW; uniform sampler2D uFl; void main(){ vec3 c=texture(uFl,vUv).rgb*(.86+.10*sin(uTime*5.+vUv.x*9.+.8)); 
#ifdef LIT
 gl_FragColor=vec4(atmos(lin(c)*(uSkyC*2.6+uSunC*uSunK*.30),vW,length(vW-uCam)),0.);   // the low sun shines through the cloth
#else
 gl_FragColor=vec4(OUT(atmos(c*mix(vec3(1.),uCloud*1.1,.4),vW,length(vW-uCam))),1.);
#endif
 }`;var ns=(i=0,e=0,t=0)=>new Z(i,e,t),bi=Math.PI/180,Au=12,cw={int8:Int8Array,uint8:Uint8Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array};async function uw(i){let e=new Uint8Array(await new Response(new Blob([await yi("sk.gz")]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t={},n=0;for(let[s,[r,a]]of Object.entries(i)){let o=cw[r],l=o.BYTES_PER_ELEMENT,c=a[0],u=a.slice(1).reduce((f,p)=>f*p,1),g=new o(c*u);for(let f=0;f<u;f++,n+=c*l){let p=n+c,h=p+c,x=h+c,d=0;if(l===1)for(let m=0,y=f;m<c;m++,y+=u)g[y]=d=d+e[n+m]|0;else if(l===2)for(let m=0,y=f;m<c;m++,y+=u)g[y]=d=d+(e[n+m]|e[p+m]<<8)|0;else for(let m=0,y=f;m<c;m++,y+=u)g[y]=d=d+(e[n+m]|e[p+m]<<8|e[h+m]<<16|e[x+m]<<24)|0}t[s]=g}return t}function Bf(i,e,{order:t,from:n}){let s=t.length;for(let r of t){let[a,o=a]=n[r];if(a!==void 0)for(let l=0;l<i.length;l+=s*e)for(let c=0;c<e;c++)i[l+r*e+c]+=i[l+a*e+c]+i[l+o*e+c]>>1}}function hw(i,e){let t=new Float32Array(e*3);for(let n=0;n<e;n++){let s=i[n*2]/127,r=i[n*2+1]/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let l=(1-Math.abs(r))*(s>=0?1:-1),c=(1-Math.abs(s))*(r>=0?1:-1);s=l,r=c}let o=Math.hypot(s,r,a);t.set([s/o,r/o,a/o],n*3)}return t}function Ru(i,e,t,n,s){let r=new yr(i,e,t,n);return Object.assign(r,{minFilter:At,magFilter:At,generateMipmaps:!1,unpackAlignment:1},s),r.needsUpdate=!0,r.onUpdate=()=>r.image.data=null,r}async function L0(i,e){let t=await Ui("sk.json"),n=await uw(t.parts),s=t.n,r=t.ng,a=t.keys.length,o=a-t.falls.shapes;Bf(n.d,3,t),Bf(n.dn,2,t),Bf(n.sg,2,t);let l=new xt,c=(B,D,J,N)=>l.setAttribute(B,new ht(D,J,N));c("position",Float32Array.from(n.pos,B=>B/150),3),c("normal",hw(n.nor,s),3),c("uv",n.uv,2,!0),c("aMat",Float32Array.from(n.mat),1),c("aSI",Float32Array.from(n.si),4),c("aSW",n.sw,4,!0),l.setIndex(new ht(n.idx,1));let u=1024,g=Math.ceil(r/u),f=Math.ceil(s/u),p=new Int16Array(u*g*a*4),h=new Uint8Array(u*f*a*2),x=new Int8Array(u*g*4*4);for(let B=0;B<a;B++){for(let D=0,J=B*u*g*4;D<r;D++,J+=4){let N=D*a+B;p[J]=n.d[N*3],p[J+1]=n.d[N*3+1],p[J+2]=n.d[N*3+2],p[J+3]=n.dn[N*2]*2+128|n.dn[N*2+1]*2+128<<8}for(let D=0,J=B*u*f*2;D<s;D++,J+=2){let N=D*a+B;h[J]=n.sg[N*2]*5.1,h[J+1]=n.sg[N*2+1]*5.1}}for(let B=0;B<4;B++)for(let D=0;D<r;D++)for(let J=0;J<3;J++)x[(B*u*g+D)*4+J]=n.fl[D*12+B*3+J];let d=Ru(p,u,g,a,{format:Tr,type:wo,internalFormat:"RGBA16I"}),m=Ru(h,u,f,a,{format:Hn,type:xn}),y=Ru(x,u,g,4,{format:Tr,type:bo,internalFormat:"RGBA8I"}),b=Ru(n.ga,t.gn,t.gn,o,{format:$n,type:xn,minFilter:Ct,magFilter:Ct}),[M,E,T,v]=await Promise.all(["A_alb.jpg","A_nor.jpg","B_alb.jpg","B_nor.jpg"].map(B=>i(B))),_=B=>({value:B}),R=t.bones,w=_(o),L=[["Pelvis","Spine2",.17],["Spine2","Neck",.18],["Head","Head",.11],["L_UpperArm","L_Forearm",.075],["R_UpperArm","R_Forearm",.075],["L_Forearm","L_Hand",.065],["R_Forearm","R_Hand",.065],["L_Thigh","L_Calf",.1],["R_Thigh","R_Calf",.1],["L_Calf","L_Foot",.08],["R_Calf","R_Foot",.08]],A=fi.map(B=>t.keys.indexOf(B)),S=["tuck","tuckL","tuckR"].map(B=>fi.indexOf(B)),I=["ride","cross"].map(B=>fi.indexOf(B)),F=["hL","hR"].map(B=>fi.map(D=>Su[D][B][3]==="w"?1:0)),z=t.keys.flatMap((B,D)=>B.includes("+")?[[...B.split("+").map(J=>fi.indexOf(J)),D]]:[]);function O(B={}){let D=new Float32Array(R*4*4),J=new mn(D,R,4,In,nn),N=_(new Int32Array(Au)),ne=_(new Float32Array(Au*2)),$=_(new Ce),X=_(1),re=new ot({glslVersion:vi,vertexShader:Of,fragmentShader:E0,side:Vt,uniforms:{...e,tD:_(d),tS:_(m),tF:_(y),tB:_(J),uK:N,uWk:ne,uFl:$,uFF:w,uNG:_(r),uDS:_(t.ds),aA:_(M),aN:_(E),bA:_(T),bN:_(v),uGc:_(ns(.3,.33,.38)),uSnowy:_(.5),uCaked:_(0),uTint:_(new je(...B.tint||[0,0,0,0])),uAir:_(B.away?1:0),uRip:_(0)}}),G=new ot({glslVersion:vi,vertexShader:Of,fragmentShader:"precision highp float; out vec4 oC; void main() { oC = vec4(1.); }",side:Vt,uniforms:re.uniforms}),ee=new pt(l,re),se=new dn;ee.frustumCulled=!1,ee.matrixAutoUpdate=se.matrixAutoUpdate=!1,se.add(ee);let le=new pt(new Ii(2,2).rotateX(-Math.PI/2),new ot({glslVersion:vi,vertexShader:T0,fragmentShader:A0,uniforms:{...e,tG:_(b),uK:N,uWk:ne,uA:X},transparent:!0,depthWrite:!1,depthTest:!1,blending:ys,blendSrc:ga,blendDst:$i})),ye=_(Array.from({length:L.length+1},()=>new je)),de=_(Array.from({length:L.length+1},()=>new je)),U=_(t.gr/100);Object.assign(re.uniforms,{uCa:ye,uCb:de}),Object.assign(le.material.uniforms,{uCa:ye,uCb:de,uHalf:U,uFF:w,uGR:_(t.gr/100)}),le.matrixAutoUpdate=!1,le.renderOrder=4.5,le.frustumCulled=!1;let K=y0(t.names.map((W,ae)=>({n:W,p:t.parent[ae],w:[1,0,0,0,0,1,0,0,0,0,1,0,...t.rest[ae],1]}))),V=M0(n.fm,t.falls),H=Object.fromEntries(t.falls.parts.map(W=>[W,new vt])),Y=ns(),j=new Float32Array(fi.length),te=[new Float32Array(fi.length),new Float32Array(fi.length)],fe=[new Float32Array(a),new Float32Array(a)],Me=!0,_e=0,Se={hip:ns(),P:new vt,C:new vt,H:new vt,hL:ns(),hR:ns(),k:[0,0],deck:0,yaw:0},Be=new vn(0,0,0,"YXZ"),q=new $e,Xe=new $e,Te=new $e,qe=new $e,Ae=new $e,at=[new $e,new $e],Oe=new vt,He=ns(),k=ns(1,1,1),C=ns(),ie=[["Pelvis",.36],["Spine2",.38],["Head",.38],["L_Hand",.26],["R_Hand",.26],["L_Forearm",.2],["R_Forearm",.2],["L_Calf",.22],["R_Calf",.22],["L_Foot",.28],["R_Foot",.28]].map(([W,ae])=>[K.id[W],ae]),pe=Array.from({length:ie.length+4},()=>new je),ge=t.wheels.map(()=>ns()),Le=new Array(9).fill(0),Pe=(W,ae,me,Re)=>Math.sin(W*ae+Re)*.6+Math.sin(W*me+Re*1.7)*.4;function ve(W,ae,me){let Re=ae.elements;for(let Fe=0;Fe<3;Fe++)D.set([Re[Fe],Re[4+Fe],Re[8+Fe],Re[12+Fe]],(Fe*R+W)*4);D.set([me.x,me.y,me.z,me.w],(3*R+W)*4)}let xe=12,ke=10;function Ke(W,ae,me){let Re=Math.min(.05,Math.max(0,ae.t-_e)),Fe=Me||ae.snap,Ee=ae.t,Ne=ae.m,be=Math.min(1,ae.speed/17),it=ae.fall,De=1-(it?it.w:0);_e=ae.t;for(let Ve=0;Ve<2;Ve++){let gt=te[Ve];if(_0({...ae,lean:Ve?Ne.up:Ne.low,tuck:Ve?Ne.tuckU:Ne.tuckL,brake:Ve?Ne.brakeU:Ne.brakeL,push:Ne.push,stand:Ne.stand,deep:Ne.deep,drift:Ne.drift,busy:Ne.busy},j),ae.force){j.fill(0);for(let[St,P]of Object.entries(ae.force))j[fi.indexOf(St)]=P}let Xt=0;for(let St=0;St<j.length;St++)gt[St]=Fe?j[St]:gt[St]+(j[St]-gt[St])*Math.min(1,Re*30),gt[St]<.002&&(gt[St]=0),Xt+=gt[St];for(let St=0;St<gt.length;St++)gt[St]/=Xt}Me=!1;let ze=ae.vib*(Math.sin(Ee*58)*.22+Math.sin(Ee*31+1)*.3+Math.sin(Ee*11.3)*.5)+ae.brake*be*(Math.sin(Ee*47)*.35+Math.sin(Ee*29+1)*.5),Qe=Math.max(-.6,Math.min(.6,Ne.up-Ne.low))*De,Lt=Math.min(1,S.reduce((Ve,gt)=>Ve+te[1][gt],0)),Nn=I.reduce((Ve,gt)=>Ve+te[0][gt],0),Fs=Je(9,29,ae.speed)*(1-Lt)*(1-.8*Ne.sail)*De,Hr=Math.min(1.5,1-Je(3.5,12,ae.speed)+1.3*Ne.sail)*(1-Lt)*(1-(ae.stand||0))*(1-(ae.push||0))*De,Wn=(.3+.85*Math.min(1,ae.speed/14))*(1-.62*Lt)*(1-.35*Math.min(1,Math.abs(Ne.low)))*(1-.8*(ae.stand||0))*(1-.7*(ae.push||0))*De,Pn=b0(Ee+(B.beat||0),Le),lr=Math.sin(Ee*1.9+.6*Math.sin(Ee*.23))*De,Bi=(ae.stand||0)*De,[Vr,Da]=F.map(Ve=>Math.min(1,Ve.reduce((gt,Xt,St)=>gt+Xt*te[1][St],0)));Se.hip.set(Pn[3]*Wn*.8+Ne.sway*De,Pn[4]*Wn*.8+(Pe(Ee,1.35,2.9,2)*.5+ze+Ne.rise+Ne.bob+lr*.35)*De-(6*Fs-4.5*Hr)*Nn,Pe(Ee,1.1,2.3,4)*1.2*be+2*Fs+Ne.fore*De),Se.P.setFromEuler(Be.set((Pe(Ee,1.5,3.3,1)-Pn[2]*Wn*.3-Ne.pitch*.3*De)*bi,-Ne.twist*.3*De*bi,(-Pn[0]*Wn*.55+Ne.sway*.45*De)*bi)),Se.C.setFromEuler(Be.set((Pe(Ee,1.4,3.1,5)+ze*.5-Pn[2]*Wn*.6-(8*Fs-7*Hr)*Nn-(Ne.pitch+lr*.7*(1-Lt))*De)*bi,(Pe(Ee,.9,2.1,1)*2.2-Qe*16-Ne.twist*De)*bi,(-(Pn[0]+Pn[1]*.6)*Wn-Ne.roll*De)*bi)),Se.H.setFromEuler(Be.set((Pe(Ee,.8,1.9,2)*1.2-Pn[2]*Wn*.15-Ne.nod*De)*bi,Math.max(-.66,Math.min(.66,(Pe(Ee,.5,1.3,8)*3-Ne.look*20)*bi-Ne.gaze))*De,(-Pn[0]*Wn*.25+Ne.roll*.4*De)*bi)),Se.deck=Ne.deck*xe*De+Pn[3]*Wn*.22,Se.yaw=Ne.yaw*De,Se.k[0]=Ne.kL*De,Se.k[1]=Ne.kR*De;let Na=(1-.8*Lt)*De;Se.hL.set(Pn[5]*Wn*.85+Ne.hL[0],(Pn[6]*Wn*.85+ze+Ne.hL[1])*(1-Vr),Pe(Ee,1.3,3.8,3)*2.2+Ne.hL[2]+Bi*lr*.6).multiplyScalar(Na*(1-.7*Vr)),Se.hR.set(Pn[7]*Wn*.85+Ne.hR[0],(Pn[8]*Wn*.85+ze+Ne.hR[1])*(1-Da),Pe(Ee,1.5,3.4,9)*2.2+Ne.hR[2]-Bi*lr*.6).multiplyScalar(Na*(1-.7*Da));let cr=De>0?K.solve(te[0],Se,te[1]):K.out;if(it){if(Y.set(0,it.up,0),De>0){Y.lerp(K.X[K.id.Pelvis],De);for(let Ve in H)H[Ve].copy(K.Q[K.id[Ve]]).slerp(it.turn[Ve],it.w)}K.play(Y,De>0?H:it.turn,.25)}for(let Ve=0;Ve<K.N;Ve++)q.makeTranslation(-K.rest[Ve].x,-K.rest[Ve].y,-K.rest[Ve].z),Xe.compose(K.X[Ve],K.Q[Ve],k).multiply(q),ve(Ve,Xe,K.Q[Ve]);let Ua=Ae.copy(W).invert().multiply(me).multiply(q.makeRotationY(-(cr.by*De+Se.yaw)*bi));q.makeTranslation(0,6.5,0).multiply(Xe.makeRotationZ(-(cr.br*De+Se.deck)*bi)).multiply(Te.makeTranslation(0,-6.5,0)),qe.multiplyMatrices(Ua,q),qe.decompose(He,Oe,C),ve(K.N,qe,Oe);for(let Ve=0;Ve<2;Ve++){let gt=Ve?37:-37;q.makeTranslation(0,0,gt).multiply(Xe.makeRotationY((Ve?1:-1)*Se.deck*ke*bi/xe)).multiply(Te.makeTranslation(0,0,-gt)),at[Ve].multiplyMatrices(Ua,q),at[Ve].decompose(He,Oe,C),ve(K.N+5+Ve,at[Ve],Oe)}t.wheels.forEach((Ve,gt)=>{q.makeTranslation(Ve[0],Ve[1],Ve[2]).multiply(Xe.makeRotationX(ae.roll)).multiply(Te.makeTranslation(-Ve[0],-Ve[1],-Ve[2])),Xe.multiplyMatrices(at[Ve[2]>0?1:0],q),Xe.decompose(He,Oe,C),ve(K.N+1+gt,Xe,Oe)}),J.needsUpdate=!0;for(let Ve=0;Ve<2;Ve++){let gt=te[Ve],Xt=fe[Ve];Xt.fill(0);for(let St=0;St<gt.length;St++)Xt[A[St]]+=gt[St];for(let[St,P,Q]of z){let he=4*gt[St]*gt[P];he&&(Xt[Q]+=he,Xt[A[St]]-=he/2,Xt[A[P]]-=he/2)}if(it){for(let St=0;St<o;St++)Xt[St]*=De;it.shape.forEach((St,P)=>Xt[o+P]=St*it.w)}}let Gr=Ve=>Math.abs(fe[0][Ve])+Math.abs(fe[1][Ve]),Ds=Array.from(fe[0],(Ve,gt)=>gt).filter(Ve=>Gr(Ve)>.006).sort((Ve,gt)=>Gr(gt)-Gr(Ve)).slice(0,Au),Zu=[0,1].map(Ve=>Ds.reduce((gt,Xt)=>gt+fe[Ve][Xt],0));for(let Ve=0;Ve<Au;Ve++){let gt=Ds[Ve];N.value[Ve]=gt??0;for(let Xt=0;Xt<2;Xt++)ne.value[Ve*2+Xt]=gt===void 0?0:fe[Xt][gt]/Zu[Xt]}let ka=(.1+.62*be*be)*De+(ae.gust||0)*.3,Oa=.45*Pe(Ee,6.1,9.7,2);$.value.set(ka*(Pe(Ee,23,37,0)*.6+Oa),ka*(Pe(Ee,27,33,3)*.6-Oa)),se.matrix.copy(W),se.matrixWorldNeedsUpdate=!0,ie.forEach(([Ve,gt],Xt)=>{He.copy(K.X[Ve]).applyMatrix4(W),pe[Xt].set(He.x,He.y,He.z,gt)}),U.value=it?2.4:t.gr/100,re.uniforms.uRip.value=(.05+.4*Je(6,29,ae.speed)+.14*(ae.gust||0))*De,it&&L.forEach(([Ve,gt,Xt],St)=>{let P=K.X[K.id[Ve]],Q=K.X[K.id[gt]];ye.value[St].set(P.x/100,P.y/100,P.z/100,Xt),de.value[St].set(Q.x/100,Q.y/100+.001,Q.z/100,Xt)});for(let[Ve,gt]of[[ye,44],[de,-44]])He.set(0,10.8,gt).applyMatrix4(Ae).multiplyScalar(.01),Ve.value[L.length].set(He.x,He.y,He.z,.1);q.copy(W).multiply(Ae),t.wheels.forEach((Ve,gt)=>ge[gt].set(Ve[0],0,Ve[2]).applyMatrix4(q));for(let Ve=0;Ve<4;Ve++)He.set(Ve&1?14:-14,8,Ve&2?52:-52).applyMatrix4(q),pe[ie.length+Ve].set(He.x,He.y,He.z,.16)}return{group:se,mesh:ee,shadow:le,update:Ke,falls:V,parts:[{balls:pe.slice(0,ie.length),from:0,count:t.ni},{balls:pe.slice(ie.length),from:t.ni,count:t.nt*3-t.ni}],half:()=>U.value,touching:()=>ye.value.slice(0,L.length).flatMap((W,ae)=>[W,de.value[ae]].filter(me=>me.y-me.w<.09).map(me=>ns(me.x*100,0,me.z*100).applyMatrix4(se.matrix))),wheels:ge,depthMat:G,weights:()=>Object.fromEntries(fi.map((W,ae)=>[W,+te[0][ae].toFixed(2),+te[1][ae].toFixed(2)]).filter(W=>W[1]||W[2]).map(W=>[W[0],[W[1],W[2]]])),meta:t,another:O,dark:X}}return O()}var fw=.61,Wt=()=>({x:0,v:0});function $t(i,e,t,n,s){return i.v+=((e-i.x)*t*t-2*n*t*i.v)*s,i.x+=i.v*s,i.x}var tr=i=>{let e=Math.sin(i*12.9898+4.1414)*43758.5453;return 2*(e-Math.floor(e))-1},dw=i=>i*i*i*(i*(i*6-15)+10),P0=(i,e)=>{let t=Math.floor(i),n=i-t,s=dw(n),r=e*71.7;return 2*((1-s)*tr(t+r)*n+s*tr(t+1+r)*(n-1))},Gn=(i,e)=>P0(i,e)+.5*P0(i*2.17+3.1,e+.37);function I0(){let i=Wt(),e=Wt(),t=Wt(),n=Wt(),s=Wt(),r=Wt(),a=Wt(),o=Wt(),l=Wt(),c=Wt(),u=Wt(),g=Wt(),f=Wt(),p=Wt(),h=Wt(),x=Wt(),d=Wt(),m=Wt(),y=Wt(),b=Wt(),M=Wt(),E=Wt(),T=Wt(),v=Wt(),_=[Wt(),Wt(),Wt()],R=[Wt(),Wt(),Wt()],w=[i,e,t,n,s,r,a,o,l,c,u,g,f,p,h,x,d,m,y,b,M,E,T,v,..._,...R];x.x=1;let L=0,A=0,S=0,I=0,F=0,z=0,O=-1,B=-1,D={look:0,up:0,low:0,deck:0,rise:0,tuck:0,tuckL:0,tuckU:0,brakeL:0,brakeU:0,push:0,stand:1,deep:0,drift:0,busy:0,gaze:0,sail:0,sway:0,fore:0,bob:0,roll:0,pitch:0,twist:0,nod:0,hL:[0,0,0],hR:[0,0,0],kL:0,kR:0,yaw:0};function J(N,ne,$,X,re=0){if(!(X>0))return D;let G=N.fall>0,ee=N.t,se=Ie((N.psi-L)/Math.max(X,1e-4)+$*N.v,-2,2);L=N.psi,A+=(Math.atan(N.v*se/9.81)/fw-A)*Math.min(1,X*15),S=Math.abs(N.steer)>.7?S+X:0;let le=N.v-I;F+=((Math.abs(le)>3?0:Ie(le/Math.max(X,1e-4),-12,12))-F)*Math.min(1,X*10),I=N.v;let ye=Math.max(1,Math.ceil(X*120)),de=X/ye,U=Math.abs(N.slip),K=N.snow||0,V=N.vib||0,H=N.gust||0,Y=N.stand??0,j=Je(1.5,7,N.v),te=Je(.6,4,ee),fe=Ie(.3+.45*V+1.3*K*j+3*U+.5*H*j+(N.wob||0)+.7*N.brake*j,0,2.4),Me=G?0:te*(1-.62*N.tuck)*(1-.45*Y)*(1-.4*N.push),_e=Me*(.55+.45*j)*(.75+.5*fe),Se=G?0:Ie(N.steer*.6*Ie(N.v/9,.2,1)+A*.58+Ie(N.slip*1.7,-.75,.75),-1.25,1.25)*(1-.6*N.brake),Be=G?0:Math.max(Je(.5,1,S)*Je(9,13,N.v),Je(.1,.26,U)*Je(4,8,N.v))*(1-N.brake),q=G?0:Je(.08,.26,U)*Je(.3,.7,K)*Je(4,8,N.v)*(1-N.brake),Xe=Math.max(Je(.5,1,Math.abs(e.x)),Be);z=Math.abs(Se)>.4?z+X:Math.max(0,z-X*3);let Te=Je(.1,1,z),qe=Je(.3,.8,Math.abs(Se)),Ae=_e*(1-.6*qe)*.11*Gn(ee*.29,1),at=_e*(1-.5*qe)*(.15*Gn(ee*.29+.35,1)+.06*Gn(ee*.71,2)),Oe=.04*qe*Math.sin(ee*4.4+1.3*Gn(ee*.4,3)),He=Se*(.9+.1*Te)+Ae+Oe,k=Se*(.9+.13*Te)+ne*.22*Ie(N.v/9,.3,1)*(1-.6*N.brake)+at+Oe*1.6-H*.07*j*(1-qe),C=t.x>=0?1:-1,ie=Math.floor(ee/.31);if(ie!==O){O=ie;let me=tr(ie*3+1),Re=tr(ie*3+2),Fe=tr(ie*3+3);if(Math.abs(me)<.07+.17*Math.min(fe,1.6)){let Ee=Math.sign(Re)*(.55+.45*Math.abs(Fe))*(.5+.9*fe)*Me*(.4+.6*j);y.v+=17*Ee,M.v+=30*Ee*Fe,_[0].v-=62*Ee*(Fe>0?1:.5),R[0].v-=62*Ee*(Fe>0?.5:1),_[1].v+=48*Math.abs(Ee)*(Ee<0?1:.35),R[1].v+=48*Math.abs(Ee)*(Ee>0?1:.35)}}let pe=Math.floor(ee/.17);if(pe!==B&&(B=pe,!G&&Math.abs(tr(pe*5+.5))<.26*V)){let me=(.5+Math.abs(tr(pe*5+1.5)))*te;m.v-=22*me,_[1].v-=9*me,R[1].v-=11*me,b.v+=5*tr(pe*5+2.5)*me}let ge=G?0:Je(.5,1.8,-F)*(1-N.brake)*(1-N.tuck)*Je(9,14,N.v)*(1-qe),Le=[0,1].map(me=>[_e*(4.2*Gn(ee*.27,21+me)+1.6*Gn(ee*.9,23+me)),_e*3.4*Gn(ee*.33,25+me),_e*3.8*Gn(ee*.25,27+me)]),Pe=_e*2.3*Gn(ee*.37,11),ve=_e*1.7*Gn(ee*.31,12),xe=_e*4.5*Gn(ee*.33,13),ke=G?0:Ie(re*.6,-.6,.6)+Me*(.08+.2*Y)*Gn(ee*.23,14),Ke=G?0:Te*Je(.3,.9,Math.abs(t.x))*(1-Ie(o.x,0,1))*(1-N.tuck);for(let me=0;me<ye;me++){let Re=Math.abs(He)<Math.abs(t.x)&&He*t.x>=0?.74:1,Fe=e.v;$t(i,Ie(ne*.75+Se*.45,-1,1),12,1,de),$t(e,Ie(k,-1.25,1.25),7.2*Re,.72,de),$t(t,Ie(He,-1.25,1.25),5.4*Re,.8,de),$t(n,Se,10.5*Re,.8,de),$t(s,Ie(n.x*.6+A*.55,-1,1),15,.9,de),$t(r,5.5*Ie(Math.abs(t.v)/2.6,0,1)*(1-Math.min(1,Math.abs(t.x)))**2-4.5*Math.min(1,Math.abs(A)),13,.8,de),$t(a,Xe,Xe>a.x?9:3.6,1,de),$t(o,Be,Be>o.x?5:3.5,1,de),$t(l,q*Math.sign(N.slip||1),8,1,de);let Ee=Math.max(Je(.25,.7,Math.abs(t.x)),G?0:Je(.95,1.7,fe)*j*(1-N.tuck));$t(c,Ee,Ee>c.x?9:2.2,1,de),$t(u,N.tuck,N.tuck>u.x?11:6.5,1,de),$t(g,N.tuck,N.tuck>g.x?6.5:12,1,de),$t(p,N.brake,N.brake>p.x?9.5:6,1,de),$t(f,N.brake,N.brake>f.x?6.8:10,1,de),$t(h,N.push,11,1,de),$t(x,Y,7,1,de),$t(d,G?0:Ie(F/7,-1,1),7.5,.5,de),$t(m,0,14,.33,de),$t(y,Pe,5.5,.5,de),$t(b,ve,5,.55,de),$t(M,xe,6,.5,de),$t(E,ke,6,1,de),$t(T,Ke,Ke>T.x?4.5:5,.75,de),$t(v,ge,ge>v.x?4.5:2.2,.9,de);let Ne=Ie((e.v-Fe)/de,-60,60),be=T.x,it=Qe=>Le[Qe][0]-(Qe?-1:1)*(2.5*Math.max(0,-m.x)+6*v.x)+(C>0?Qe?0:-8:Qe?8:0)*be,De=Qe=>Le[Qe][1]+(C>0==!Qe?21:-7)*be+.5*m.x+(Qe?8:10)*v.x,ze=Qe=>Le[Qe][2]+d.x*7*(Qe?1:.8);[_,R].forEach((Qe,Lt)=>{let Nn=Lt?74:56,Fs=Lt?8:6.6;Qe[0].v+=(Ne*-13+(it(Lt)-Qe[0].x)*Nn-Qe[0].v*Fs)*de,Qe[0].x+=Qe[0].v*de,$t(Qe[1],De(Lt)+Math.abs(Qe[0].x)*.3,Lt?7.4:8.1,.5,de),$t(Qe[2],ze(Lt),Lt?6.9:6.2,.52,de)})}let W=1-Ie(a.x,0,1),ae=.35+.65*Je(1,6,N.v);D.look=i.x,D.up=e.x,D.low=t.x,D.deck=Ie(s.x,-1.05,1.05)*(1-N.push),D.rise=r.x,D.tuckL=D.tuck=Ie(u.x,0,1)*W,D.tuckU=Ie(g.x,0,1)*W,D.brakeL=Ie(f.x,0,1)*ae,D.brakeU=Ie(p.x,0,1)*ae,D.push=Ie(h.x,0,1),D.stand=Ie(x.x,0,1),D.deep=Ie(o.x,0,1),D.drift=Ie(l.x,-1,1),D.sail=Ie(v.x,0,1),D.busy=Ie(Math.max(c.x,D.sail)+_e*.32*Math.max(0,Gn(ee*.19,15))*(1-qe)+.45*Me*(1-Je(6,15,N.v))*(1-Y),0,1),D.gaze=E.x,D.sway=Ie(y.x,-6,6),D.fore=Ie(b.x+d.x*2.2,-6,6),D.bob=Ie(m.x,-4,3),D.roll=Ie(-y.x*1.25,-8,8),D.pitch=Ie(d.x*-6.5-b.x*1.1,-9,9),D.twist=Ie(M.x,-10,10),D.nod=Ie(d.x*3-m.x*.8,-6,6);for(let me=0;me<3;me++)D.hL[me]=Ie(_[me].x,-22,22),D.hR[me]=Ie(R[me].x,-22,22);return D.kL=Ie(y.x*1.3+_e*2.2*Gn(ee*.41,31),-7,7),D.kR=Ie(y.x*1.3+_e*2.2*Gn(ee*.36,32),-7,7),D.yaw=G?0:N.brake*j*3.2*Gn(ee*2.1,33),D}return{m:D,step:J,reset(N){for(let ne of w)ne.x=ne.v=0;x.x=N.stand??0,h.x=N.push||0,L=N.psi,I=N.v,A=S=F=z=0}}}var F0=(i,e,t,n)=>i<e?e-n*(1-Math.exp((i-e)/n)):i>t?t+n*(1-Math.exp((t-i)/n)):i;function Cu(){let i={back:4.9,d:.4,yaw:0,roll:0,fov:36,low:0,head:null,s:0,side:1,round:0,dist:4.75,la:30,near:0,still:1},e=I0(),t=new $e,n=new $e,s=new Z,r=new Z,a=new Z,o=new Z,l=new Z(.01,.01,.01),c=new vt,u=new vt,g=new vn(0,0,0,"YXZ"),f={d:0,ahead:0,tilt:0,struck:!1,d0:0,s0:0,yaw:0,off:0},p={},h=null,x=null,d=null,m=!1;function y(_,R,w,L,A,S){return R.at(w,L,0,a),R.at(w+.5,L,0,r),_.setFromEuler(g.set(Math.asin(Ie(r.sub(a).normalize().y,-1,1)),-A,S))}function b(_){return!d||_.fall>0?!1:(d=null,f.ahead=f.tilt=0,i.back=4.85,i.d=_.d*.72+.06,i.yaw=i.roll=i.low=i.round=0,e.reset(_),m=!0,!0)}function M(_,R,w,L,A,S){let I=(te,fe,Me)=>te+(fe-te)*Math.min(1,L*Me),F=!!d,z=F?f.d:R.d,O=R.s+(F?f.ahead*.92:0),B=R.mode==="end",D=Je(5,29,R.v),[J,N,ne]=we.cam,$=w.kappa(R.s),X=w.path(R.s).th+R.psi;(i.head===null||Math.abs(R.s-i.s)>25||m)&&(i.head=X),i.s=R.s,R.mode!=="pause"&&(i.still=R.mode==="menu"||R.mode==="load"?1:R.mode==="count"?Je(0,1,R.count/3.2):I(i.still,0,4));let re=i.still,G=(te,fe)=>te+(fe-te)*re;i.head=I(i.head,X,2.4);let ee=Ie(X-i.head,-J,J),se=Ie(Math.max(R.brake,Je(.12,.3,Math.abs(R.slip))*Je(4,9,R.v))+(F?.75:0)+(B?.6:0),0,1);Math.abs(ee)>.05&&(i.side=Math.sign(ee)),i.round=I(i.round,se*N*i.side*(1-re),1.9);let le=Ie(ee+i.round,-J,J)-R.psi,ye=G(4.45+.45*D*R.tuck-1.35*se*(B?0:1)+(B?1.6:0),4.75);i.dist=I(i.dist,ye,B?1:1.9),i.back=i.dist*Math.cos(le);let de=O-i.back,[U,K]=x?x(de):[-9,9];i.d=I(i.d,F0(z*G(.8,.72)+.06*re+i.dist*Math.sin(le),U+.45,K-.45,.5),G(5,3.6)),i.yaw=I(i.yaw,R.psi*.55,3),i.roll=I(i.roll,-R.phi*.16*(F?.7:1)-e.m.low*.03-Ie($*R.v*R.v/9.81,-.7,.7)*.11-ee*.1,3),i.fov=I(i.fov,G(Math.min(ne,40+20*D*(.55+.45*R.tuck)-6*se),37),2),i.low=I(i.low,F?1:0,2.4),i.la=I(i.la,Ie(.9/Math.max(Math.abs(w.kappa(R.s+5)),Math.abs($),1e-4),8,30)*(1-.45*se),2.5),i.near=I(i.near,G(.22+.3*se,0),3),R.shake=Math.max(0,R.shake-L*.5);let V=R.t,H=.0015*(R.v/17)**1.5+R.shake*.035,Y=7e-4*D*R.vib,j=S?.h??G(1.24-.2*D-.2*se*(1-.5*i.low)-.3*i.low*(1-.45*D),1.56);if(w.at(de,i.d,0,a),a.y=Math.max(a.y,w.at(de,0,0,r).y)+j,_.position.copy(a),w.at(de+i.la,i.d*.55+z*.2,0,r),r.y+=j-1.08*(i.la/30)**.5,r.sub(a).normalize(),w.at(O,z,0,o),o.y+=.95-.35*i.low,o.sub(a).normalize(),r.lerp(o,i.near).add(a),_.up.set(0,1,0),_.lookAt(r),_.rotateY(-i.yaw*.3+(Math.sin(V*7.3)+Math.sin(V*12.7+1))*H),_.rotateX((Math.sin(V*8.9+2)+Math.sin(V*15.1))*H+Math.sin(V*61)*Math.sin(V*7.7)*Y-.04*i.low),_.rotateZ(i.roll),_.aspect=A,_.fov=S?.fov??(A<1.2?i.fov*1.25:i.fov),S?.free){let te=S.free;w.at(R.s+(F?f.ahead:0),z,0,a),_.position.set(a.x+te[0],a.y+te[1],a.z+te[2]),_.lookAt(a.x+te[3],a.y+te[4],a.z+te[5]),te[6]&&_.rotateZ(te[6])}_.updateProjectionMatrix(),_.updateMatrixWorld(!0)}function E(_,R,w,L,A){let S=Ie(_.v*1.1,8,26);e.step(_,w,R.kappa(_.s),L,(R.kappa(_.s+S*.33)+R.kappa(_.s+S*.66)+R.kappa(_.s+S))/3*S),_.fall>0&&h&&(d||(d=h.begin(_),Object.assign(f,{struck:!1,d0:_.d,s0:_.s,yaw:_.phi,off:Math.sin(_.psi)})),h.read(_.fall*ki));let I=d?d.w:0,[F,z]=d?x(_.s):[0,0],O=f.d0+f.off*(_.s-f.s0),B=J=>F0(J,Math.min(f.d0,F-.5),Math.max(f.d0,z+.5),.9);if(d){f.ahead=I*d.ahead,f.d=B(O+I*d.side);let J=_.s+f.ahead,[N,ne]=[-.5,.5].map($=>R.at(J,f.d+$,0,r).y);f.tilt+=(I*Math.atan(ne-N)-f.tilt)*Math.min(1,L*9),R.at(J,f.d,0,s),y(c,R,J,f.d,R.path(J).th+f.yaw,f.tilt)}else R.at(_.s,_.d,0,s),y(c,R,_.s,_.d,R.path(_.s).th+_.phi,0);if(t.compose(s,c,l),n.copy(t),d){let J=d.board,N=_.s+J.ahead,ne=B(O+J.side);y(u,R,N,ne,R.path(N).th+f.yaw,0).multiply(J.turn),R.at(N,ne,J.up/100,o).add(r.set(0,-.108,0).applyQuaternion(u)),R.at(_.s,O,0,a),n.compose(a.lerp(o,I),c.clone().slerp(u,I),l)}let D=m||A?.snap;return m=!1,Object.assign(p,{push:_.push,ph:_.ph,brake:_.brake,m:e.m,t:_.t,fall:d,vib:_.vib,roll:-_.roll,speed:_.v,stand:_.stand,gust:_.gust,snap:D,force:A?.force})}function T(_){return!d||f.struck||_.fall*ki<d.hit?!1:f.struck=!0}function v(_,R){a.copy(s).y+=.012,_.compose(a,c,r.set(R,1,R))}return{view:i,motion:e,root:t,board:n,at:s,body:f,camera:M,place:E,under:v,back:b,struck:T,get falling(){return d},use(_,R){h=_,x=R}}}var Lu=.55,D0={near:.68,far:.92,shadow:.5,fade:[.45,2.1],least:0,back:[-.9,.5]},pw={near:1,far:1,shadow:.9,fade:[.15,.85],least:.3,back:[-2.6,-1.4]};function N0(i,e){let t=i.another({away:!0}),n=Cu(),s=new zn,r=t.mesh.material.uniforms,a={s:Dn,d:Lu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,snow:0,fall:0,which:-1,t:0,ph:.7,vib:0,roll:0,stand:1,gust:0},o={R:a,scene:s,who:t,shadow:t.shadow,balls:t.parts.flatMap(g=>g.balls),head:t.parts[0].balls[2],ahead:0,alpha:0,player:null,name:""},l=0,c=!0,u=D0;return n.use(t.falls,e.edges),s.add(t.group),t.shadow.visible=!1,o.be=(g,f="",p=we.ghost,h=!1)=>{o.player=g,o.name=f,u=h?pw:D0,r.uTint.value.set(...p),o.reset()},o.reset=()=>{a.fall=0,Object.assign(a,{s:Dn,d:Lu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,which:-1,ph:.7,stand:1}),n.back(a),n.motion.reset(a),l=0,c=!0},o.step=(g,f,p,h,x)=>{if(o.alpha=0,t.shadow.visible=!1,!o.player)return;let d=a.fall>0;o.player.read(g,a),d&&!(a.fall>0)&&(n.back(a),n.motion.reset(a),l=0,c=!0);let[m,y]=e.edges(a.s),b=a.s>p.s0+1&&a.s<p.s0+(p.n-3)*p.step,M=a.s-f.s,E=a.d-f.d;a.snow+=((a.d<m||a.d>y?1:e.snowAt(a.s,a.d))-a.snow)*Math.min(1,h*14),a.t=f.t+3.7,a.ph=a.push>.05?a.ph+h*1.28:.7,a.vib=Ie(a.v/18,0,1)*Nt(1,.35,a.snow),a.roll+=a.v*h/.037,a.gust=f.gust,a.stand+=((a.v<.5&&a.push<.2&&!(a.fall>0)?1:0)-a.stand)*Math.min(1,h*5);let T=Nt(u.least,1,Je(...u.fade,Math.hypot(M*.7,E)))*Je(...u.back,M),v=1-Je(o.player.total+.4,o.player.total+1.8,g),_=1-Je(.86,.99,a.fall);l+=((b?1:0)-l)*Math.min(1,h*4);let R=l*T*v*_*(1-Je(210,260,M));o.ahead=M,!(!b||M<u.back[0])&&(t.update(n.root,n.place(a,p,a.steer,h,c?{snap:!0}:null),n.board),c=!1,n.under(t.shadow.matrix,t.half()),t.shadow.matrixWorldNeedsUpdate=!0,x(r,a,p),r.uSnowy.value=we.snowy(a.s,Je),o.alpha=R*Nt(u.near,u.far,Je(12,60,M)),t.dark.value=R*u.shadow*(1-Je(30,55,M)),t.shadow.visible=t.dark.value>.01)},o}var Ir=we.ghostRate||10,Fr=[["s",100],["d",100],["phi",250],["psi",250],["steer",50],["push",15],["tuck",15],["brake",15]],ti=Fr.length,U0=1;function k0(){let i=[],e=[],t=null,n=0,s=r=>Fr.map(([a])=>r[a]);return{start(r){i.length=e.length=0,n=0,t=s(r),t.forEach((a,o)=>i.push(Math.round(a*Fr[o][1])))},note(r,a){let o=s(r);for(let l=i.length/ti;l/Ir<=a;l++){let c=a>n?(l/Ir-n)/(a-n):1;o.forEach((u,g)=>i.push(Math.round(Nt(t[g],u,c)*Fr[g][1])))}t=o,n=a},fell(r,a){e.push([Math.max(0,r),a])},ride:r=>({t:r,rows:Int32Array.from(i),falls:e.map(a=>[...a])})}}async function O0(i,e){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new e("deflate"))).arrayBuffer())}async function Pu({t:i,rows:e,falls:t}){let n=[U0],s=e.length/ti,r=o=>{for(o=o<0?-2*o-1:2*o;o>127;o=Math.floor(o/128))n.push(o%128+128);n.push(o)};r(Math.round(i*1e3)),r(s),r(t.length);for(let[o,l]of t)r(Math.round(o*100)),r(l);for(let o=0;o<ti;o++)for(let l=0,c=0;l<s;l++)r(e[l*ti+o]-c),c=e[l*ti+o];let a="";for(let o of await O0(Uint8Array.from(n),CompressionStream))a+=String.fromCharCode(o);return btoa(a).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}async function B0(i){try{let e=await O0(Uint8Array.from(atob(i.replaceAll("-","+").replaceAll("_","/")),l=>l.charCodeAt(0)),DecompressionStream),t=0,n=()=>{let l=0,c=1;for(;;){let u=e[t++];if(u===void 0)throw 0;if(l+=u%128*c,u<128)break;c*=128}return l%2?-(l+1)/2:l/2};if(e[t++]!==U0)return null;let s=n()/1e3,r=n(),a=Array.from({length:Math.min(99,n())},()=>[n()/100,n()]);if(!(r>10&&r<6100)||Math.abs(r/Ir-s)>.25)return null;let o=new Int32Array(r*ti);for(let l=0;l<ti;l++)for(let c=0,u=0;c<r;c++)o[c*ti+l]=u+=n();for(let l=1;l<r;l++)if(o[l*ti]<o[l*ti-ti])return null;return o[(r-1)*ti]/Fr[0][1]>ei-5?{t:s,rows:o,falls:a}:null}catch{return null}}function z0({t:i,rows:e,falls:t},n){let s=e.length/ti,r=(a,o)=>e[Math.min(s-1,Math.max(0,a))*ti+o]/Fr[o][1];return{total:i,read(a,o){let l=Math.max(0,a*Ir),c=Math.min(Math.floor(l),s-2),u=Math.min(l-c,1);Fr.forEach(([g],f)=>{let p=r(c,f),h=r(c+1,f);if(f>1)o[g]=Nt(p,h,u);else{let x=h-p,d=c>0?(h-r(c-1,f))/2:x,m=c+2<s?(r(c+2,f)-p)/2:x;o[g]=p+u*(d+u*(3*x-2*d-m+u*(d+m-2*x))),f||(o.v=Math.max(0,(d+u*(2*(3*x-2*d-m)+3*u*(d+m-2*x)))*Ir/Math.cos(o.psi||0)))}}),l>s-1&&(o.s+=o.v*(l-s+1)/Ir),o.slip=o.phi-o.psi,o.fall=0,o.which=-1;for(let[g,f]of t)a>g&&a<g+n&&(o.fall=(a-g)/n,o.which=f);return o},when(a){let o=0,l=s-1;if(a>=r(l,0))return i;for(;l-o>1;){let u=o+l>>1;r(u,0)<=a?o=u:l=u}let c=r(l,0)-r(o,0);return(o+(c>0?Math.min(1,Math.max(0,(a-r(o,0))/c)):0))/Ir}}}var Iu={apiKey:"AIzaSyC51hZj2Tz34ta0u2X6G4ji5ea_694EFwY",authDomain:"bogaz-taksi-bda1d.firebaseapp.com",projectId:"bogaz-taksi-bda1d",appId:"1:875844678581:web:04a8db0c0e332f1c82dffc",databaseURL:"https://bogaz-taksi-bda1d-default-rtdb.europe-west1.firebasedatabase.app"},qo=new URLSearchParams(location.search).get("net")==="local",Aa=`${Ss}/${Ni}`,mw=9e3,H0=50,di=qo||!!window.__N;async function Dr(i,e="",t){if(qo)return vw(i,e,t);let n=await fetch(`${Iu.databaseURL}/ky/${i}.json${e}`,{signal:AbortSignal.timeout(mw),cache:"no-store",...t});if(!n.ok)throw new Error("board "+n.status);return n.json()}var V0=null,Hf=()=>V0??=import(new URL(window.__N,document.baseURI).href).catch(i=>{throw V0=null,i});async function zf(){return qo?(bt.get("sahte.ben")||bt.set("sahte.ben","u"+Math.random().toString(36).slice(2,9)),{uid:bt.get("sahte.ben"),token:async()=>""}):(await Hf()).signIn(Iu)}var W0=([i,e])=>e&&typeof e.n=="string"&&e.t>0?[{id:i,n:e.n,t:+e.t,falls:+e.d||0,phone:e.c==="t",at:+e.z||0}]:[],gw=i=>Object.entries(i||{}).flatMap(W0).sort((e,t)=>e.t-t.t||e.at-t.at),Nr=null,G0=0,yn={get id(){return bt.get("no")},async top(i=!1){return Nr&&!i&&Date.now()-G0<2e4||(Nr=gw(await Dr(Aa+"/t",`?orderBy=${encodeURIComponent('"t"')}&limitToFirst=${H0}`)),G0=Date.now()),Nr},async place(i){let e=await yn.top();return e.length<H0||i<=e.at(-1).t?e.filter(t=>t.t<i).length+1:Object.keys(await Dr(Aa+"/t",`?orderBy=${encodeURIComponent('"t"')}&endAt=${i-1}&limitToFirst=3000`)||{}).length+1},async one(i){return W0([i,await Dr(`${Aa}/t/${encodeURIComponent(i)}`)])[0]||null},async ghost(i,e){let t=await Dr(`${Aa}/g/${encodeURIComponent(i)}`);return t&&t.t===e&&typeof t.k=="string"?t.k:null},async send({n:i,t:e,falls:t,k:n}){let s=await zf();await Dr(Aa,"?auth="+await s.token(),{method:"PATCH",body:JSON.stringify({["t/"+s.uid]:{n:i,t:e,d:Math.min(99,t),c:qt?"t":"b",z:{".sv":"timestamp"}},["g/"+s.uid]:{t:e,k:n}})}),bt.set("no",s.uid),Nr=null},async rename(i,e){let t=await zf(),n="?auth="+await t.token();for(let s of e)await Dr(`${Ss}/${s}/t/${t.uid}`,n,{method:"PATCH",body:JSON.stringify({n:i})});Nr=null},async erase(){let i=await zf();await Dr(Aa,"?auth="+await i.token(),{method:"PATCH",body:JSON.stringify({["t/"+i.uid]:null,["g/"+i.uid]:null})}),Nr=null}};async function vw(i,e,t){if(await new Promise(f=>setTimeout(f,120)),bt.get("sahte.kopuk")==="1")throw new Error("board offline");let n=JSON.parse(bt.get("sahte")||"{}"),s=f=>f.split("/").reduce((p,h)=>p?.[h],n);if(!t){let f=new URLSearchParams(e),p=s(i)??null;if(!f.has("orderBy")||!p)return p;let h=f.has("endAt")?+f.get("endAt"):1/0;return Object.fromEntries(Object.entries(p).filter(([,x])=>x.t<=h).sort((x,d)=>x[1].t-d[1].t).slice(0,+f.get("limitToFirst")))}let r=bt.get("sahte.ben"),a=JSON.parse(JSON.stringify(n));for(let[f,p]of Object.entries(JSON.parse(t.body))){let h=`${i}/${f}`.split("/"),x=h.pop(),d=h.reduce((m,y)=>m[y]??={},n);p===null?delete d[x]:d[x]=p?.z?{...p,z:Date.now()}:p}let[o,l]=i.split("/"),c=n[o]?.[l]?.t?.[r],u=n[o]?.[l]?.g?.[r],g=a[o]?.[l]?.t?.[r];if(c&&(c.t!==u?.t||c.t>(g?.t??6e5)||c.t<2e4||u.k.length>3e4||u.k.length<200))throw new Error("board 401");return bt.set("sahte",JSON.stringify(n)),{}}var q0=i=>i.replace(/[a-z]/g,e=>String.fromCharCode((e.charCodeAt(0)-97+13)%26+97)).split(" "),X0=i=>i.replace(/(.)\1+/gu,"$1"),xw=q0("bebfch lneenx lnenx fvxgve fvxrlvz fvxvf fvxvx nzpvx nzvanx tning crmrirax xnucr voar fheghx tbgirera frersfvm trevmrxnyv xnygnx shpx avttre avttn snttbg ovgpu juber cravf intvan uvgyre encvfg cbea crqbsvy").map(X0),yw=q0("fvx nzx nzd nd bp cvp tbg qvpx pbpx nffubyr fuvg phag fyhg anmv"),_w=i=>i.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu,"").replaceAll("\u0131","i").replace(/[013457]/g,e=>({0:"o",1:"i",3:"e",4:"a",5:"s",7:"t"})[e]),Vf=i=>[...String(i).normalize("NFC").replace(/[^\p{L}\p{M}\p{N} ._-]/gu,"").replace(/\s+/g," ").trim()].slice(0,16).join("").trim();function Xo(i){let e=Vf(i),t=_w(e);if([...e].length<2||!/[\p{L}\p{N}]/u.test(e))return"n_short";let n=X0(t.replace(/[^\p{L}]/gu,""));return xw.some(s=>n.includes(s))||t.split(/[^\p{L}]+/u).some(s=>yw.includes(s))?"n_bad":""}var Ft=i=>document.getElementById(i),Yo=["up","top","me","off"],Fu=i=>jn(i/1e3,2),Gf=new URLSearchParams(location.search).get("hayalet");function Y0({ui:i,against:e,begin:t}){let n=di?bt.get("rakip")||"up":"me",s=null,r=0,a=!1,o=null;Yo.includes(n)||(n="up"),Gf&&di&&(n="#"+Gf);let l=()=>{try{let S=JSON.parse(bt.get("kayit."+Ni)||"null");return S&&S.v===Ss&&S.t>0&&S.k?S:null}catch{return null}},c=S=>bt.set("kayit."+Ni,JSON.stringify({v:Ss,...S})),u=()=>bt.get("ad")||"",g=new Map;async function f(S){let I=S.id+S.t;if(!g.has(I)){let F=await B0(S.k||await yn.ghost(S.id,S.t)||"");g.set(I,F&&Math.abs(F.t*1e3-S.t)<2?F:null)}return g.get(I)}async function p(){let S=l(),I=S&&{id:"me",n:Ue("g_you"),t:S.t,k:S.k,me:!0};if(n==="off")return null;if(n==="me"||!di)return I;try{if(n[0]==="#"){let O=n.slice(1);return O===yn.id?I:(await yn.top()).find(B=>B.id===O)||await yn.one(O)||I}let F=(await yn.top()).filter(O=>O.id!==yn.id),z=S?F.filter(O=>O.t<S.t):F;return(n==="top"?z[0]:z.at(-1))||I}catch{return I}}async function h(){let S=++r;x(!0);let I=await p(),F=null;try{F=I&&await f(I)}catch{}if(S!==r)return!1;if(I&&!F&&!I.me){let z=l();if(I=z&&{id:"me",n:Ue("g_you"),t:z.t,k:z.k,me:!0},F=I&&await f(I),S!==r)return!1}return s=F?I:null,e(F,s&&(s.me?Ue("g_you"):s.n)),x(),!!F}function x(S){let I=n[0]==="#"?"":Ue("g_"+n);Ft("riv").hidden=!di&&!l(),Ft("riv").textContent=Ue("g_vs",S?Ue("g_wait"):s?s.me?`${Ue("g_me")} \xB7 ${Ue("sec",Fu(s.t))}`:`${s.n} \xB7 ${Ue("sec",Fu(s.t))}${I?` (${I})`:""}`:Ue("g_off"))}Ft("riv").addEventListener("click",async S=>{S.currentTarget.blur();let I=s?.id;for(let F=0;F<Yo.length&&(n=Yo[(Yo.indexOf(n)+1)%Yo.length],(await p())?.id===I);F++);bt.set("rakip",n),h()});let d=S=>Ft("erank").textContent=S;function m(){let S=l();Ft("esave").hidden=!di||!S||!!S.s||!!u(),Ft("share").hidden=!di||!S?.s}async function y(S){let I=l();if(!di||!I||!u()||a)return;a=!0,S||d(Ue("r_send"));let F=u();try{await yn.send({n:F,t:I.t,falls:I.d,k:I.k}),c({...l(),s:F}),d(Ue("r_place",await yn.place(I.t)))}catch{d(S?"":Ue("r_fail"))}a=!1,m(),h()}async function b(S,I){d(""),m();let F=l();if(S.ok&&I){let z=Math.round(S.t*1e3);if(!F||z<F.t)return c(F={t:z,d:S.falls,k:await Pu(I),s:""}),g.delete("me"+z),m(),u()?y():h()}if(!(!di||!F)){if(!F.s)return y();yn.place(F.t).then(z=>d(Ue("r_place",z)),()=>{})}}let M="menu",E=(S,I,F)=>{let z=document.createElement(S);return I&&(z.className=I),F!==void 0&&(z.textContent=F),z},T=S=>S?new Date(S).toLocaleDateString(Uo(),{day:"numeric",month:"short"}):"";function v(S,I){let F=S.id===yn.id,z=E("li",F?"me":""),O=E("button","quiet",Ue("b_race")),B=Xo(S.n)==="n_bad";return z.append(E("b","",String(I)),E("span","nm",F?Ue("b_you",S.n):B?"\u2022\u2022\u2022":S.n),E("span","tm",Fu(S.t)),E("span","x",S.falls?S.falls===1?Ue("b_fall1"):Ue("b_falls",S.falls):Ue("b_fall0")),E("span","x",T(S.at)),O),O.addEventListener("click",async()=>{O.textContent="\u2026",n=F?"me":"#"+S.id,await h()?t():(i.toast(Ue("g_gone")),O.textContent=Ue("b_race"))}),z}async function _(){let S=Ft("rows"),I=Ft("bnote"),F=l();Ft("bname").textContent=Ue(u()?"n_edit":"n_new"),Ft("bname").hidden=!u()&&!F,Ft("bdel").hidden=!F?.s,Ft("bdel").textContent=Ue("n_del"),S.children.length||(I.textContent=Ue("b_wait"));try{let z=await yn.top(!0),O=z.map((B,D)=>v(B,D+1));if(F?.s&&!z.some(B=>B.id===yn.id)){let B=await yn.one(yn.id);B&&O.push(v(B,await yn.place(B.t)))}I.textContent=z.length?"":Ue("b_none"),S.replaceChildren(...O),S.querySelector(".me")?.scrollIntoView({block:"center"})}catch{I.textContent=Ue("b_off"),S.replaceChildren()}}let R={open(){M=document.documentElement.dataset.scr,Ft("rows").replaceChildren(),i.show("board"),_()},close(){if(w())return A();i.show(M)},get busy(){return w()||document.documentElement.dataset.scr==="board"},done:b,pick:h,named:S=>u()?S():L(S),async start(){let S=l();S&&!S.s&&u()?await y(!0):await h()&&Gf&&s&&!s.me&&i.toast(Ue("g_call",s.n)),m()},paint(){x(),d("")}};Ft("tab1").hidden=Ft("tab2").hidden=!di,Ft("tab1").addEventListener("click",R.open),Ft("tab2").addEventListener("click",R.open),Ft("bclose").addEventListener("click",R.close),Ft("bdel").addEventListener("click",async S=>{let I=S.currentTarget;if(I.textContent!==Ue("n_del2"))return I.textContent=Ue("n_del2");try{await yn.erase(),c({...l(),s:""}),bt.set("ad",""),i.toast(Ue("n_gone"))}catch{i.toast(Ue("b_off"))}m(),_(),h()});let w=()=>Ft("name").classList.contains("on");function L(S){o=S,Ft("nin").value=u(),Ft("nin").placeholder=No()?Ue("n_title"):"",Ft("nerr").textContent="",Ft("name").classList.add("on"),Ft("nin").focus()}function A(){Ft("nin").blur(),Ft("name").classList.remove("on"),setTimeout(()=>scrollTo(0,0),80)}return Ft("name").addEventListener("submit",async S=>{S.preventDefault();let I=Vf(Ft("nin").value),F=Xo(I);if(F)return Ft("nerr").textContent=Ue(F);let z=u();if(bt.set("ad",I),A(),z&&z!==I){let O=Object.keys(Ks).filter(B=>{try{let D=JSON.parse(bt.get("kayit."+B)||"null");return D?.s&&D.v===Ss}catch{return!1}});try{O.length&&await yn.rename(I,O)}catch{i.toast(Ue("b_off")),bt.set("ad",z)}}o?.()}),Ft("ncancel").addEventListener("click",A),Ft("esave").addEventListener("click",()=>L(()=>y())),Ft("bname").addEventListener("click",()=>L(async()=>{l()&&!l().s&&await y(),_()})),Ft("share").addEventListener("click",S=>{S.currentTarget.blur();let I=l(),F=`${location.origin}${location.pathname}?h=${we.id}&hayalet=${yn.id}`;i.share(Ue("sharet",Ue(we.id+"_name"),Fu(I.t)),F)}),m(),R}var Mw="ky/oda";async function Z0(){return qo?ww():(await Hf()).rooms(Iu,Mw)}var bw="s"+Math.random().toString(36).slice(2,9);async function ww(){let i=new BroadcastChannel("karliyol.oda"),e=new Set,t={},n=[],s=!1,r=f=>f.split("/").filter(Boolean),a=f=>r(f).reduce((p,h)=>p?.[h],t)??null,o=f=>f==null?null:JSON.parse(JSON.stringify(f),(p,h)=>h?.[".sv"]?Date.now():h);function l(f,p){let h=r(f),x=h.pop(),d=t,m=[];for(let y of h)m.push([d,y]),d=d[y]??={};p===null?delete d[x]:d[x]=p;for(let[y,b]of m.reverse())Object.keys(y[b]).length||delete y[b]}function c(f,p=!0){p&&(f=Object.fromEntries(Object.entries(f).map(([x,d])=>[x,o(d)])));let h=Object.keys(f);for(let x of h)l(x,o(f[x]));p&&i.postMessage({o:f});for(let x of[...n])h.some(d=>`${d}/`.startsWith(`${x.p}/`)||`${x.p}/`.startsWith(`${d}/`))&&x.run()}i.onmessage=({data:f})=>{f.ask?i.postMessage({tree:t}):f.tree?(s||(t=f.tree),s=!0):c(f.o,!1)},i.postMessage({ask:1});for(let f=0;f<20&&!s;f++)await new Promise(p=>setTimeout(p,120));s=!0;let u=()=>{e.size&&c(Object.fromEntries([...e].map(f=>[f,null]))),e.clear()};addEventListener("pagehide",u);let g=(f,p)=>{let h={p:f,run:p};return n.push(h),()=>n=n.filter(x=>x!==h)};return{uid:bw,now:()=>Date.now(),get:async f=>o(a(f)),set:async(f,p)=>c({[f]:p}),update:async(f,p)=>c(Object.fromEntries(Object.entries(p).map(([h,x])=>[`${f}/${h}`,x]))),remove:async f=>c({[f]:null}),on(f,p){return p(o(a(f))),g(f,()=>p(o(a(f))))},each(f,p){let h=new Map,x=()=>{for(let[d,m]of Object.entries(a(f)||{})){let y=JSON.stringify(m);h.get(d)!==y&&(h.set(d,y),p(d,o(m)))}};return x(),g(f,x)},connected(f){return f(!0),()=>{}},whenGone:async f=>e.add(f),stay:async f=>e.delete(f),stamp:{".sv":"timestamp"},close:u,open(){}}}var Wf=i=>Math.round(Ie(i,0,1)*15),K0=(i,e,t,n)=>[i*1e3,e.s*100,e.d*100,e.v*50,e.phi*250,e.psi*250,e.steer*50,Wf(e.push)+16*Wf(e.tuck)+256*Wf(e.brake),t,n*100].map(Math.round).join();function J0(i){let e=null,t=0,n=0,s=-1,r=[],a={phi:0,psi:0,steer:0,push:0,tuck:0,brake:0},o=(l,c)=>{let u=Ie(c-l.t,0,.9);return[l.s+l.v*Math.cos(l.psi)*u,l.d+l.v*Math.sin(l.psi)*Math.min(u,.4)]};return{get total(){return e?e.t+2.6:1e9},get heard(){return e?e.t:-1},gone:l=>!!e&&l-e.t>3&&e.s<ei,push(l){let c=String(l).split(",").map(Number);if(c.length!==10||!c.every(Number.isFinite))return;let u={t:c[0]/1e3,s:Ie(c[1]/100,0,1e4),d:Ie(c[2]/100,-12,12),v:Ie(c[3]/50,0,40),phi:Ie(c[4]/250,-1.5,1.5),psi:Ie(c[5]/250,-1.5,1.5),steer:Ie(c[6]/50,-1,1),push:(c[7]&15)/15,tuck:(c[7]>>4&15)/15,brake:(c[7]>>8&15)/15,which:c[8],fell:c[9]/100};if(!(e&&u.t<=e.t)){if(e&&s>=0){let[g,f]=o(e,s),[p,h]=o(u,s);t+=g-p,n+=f-h,Math.hypot(t,n)>9&&(t=n=0)}e=u,r.push([u.t,u.s])}},read(l,c){let u=s<0?1:Ie(l-s,0,.25);if(s=l,!e)return Object.assign(c,{s:Dn,d:i,v:0,phi:0,psi:0,slip:0,steer:0,push:0,tuck:0,brake:0,fall:0,which:-1});let g=Math.exp(-u/.16),f=1-Math.exp(-u*15),[p,h]=o(e,l);t*=g,n*=g,c.s=p+t,c.d=h+n,c.v=l-e.t>1?0:e.v;for(let d in a)c[d]=a[d]+=(e[d]-a[d])*f;c.slip=c.phi-c.psi;let x=e.which>=0?(l-e.fell)/ki:0;return c.fall=x>0&&x<1?x:0,c.which=e.which,c},when(l){if(!e)return 0;if(l>e.s)return e.t+(l-e.s)/Math.max(e.v,4);let c=r.length-1;for(;c>0&&r[c][1]>l;)c--;let[u,g]=r[c],[f,p]=r[c+1]||r[c];return p>g?u+(Ie((l-g)/(p-g),0,1)||0)*(f-u):u}}}var pn=i=>document.getElementById(i),$0="ABCDEFGHJKLMNPRSTUVYZ",Sw=4600,Ew=.1,Ra=[[[0,0,0,0],"#e0404a"],[[.12,.42,1.9,1],"#5b8cff"],[[1.7,.85,.05,1],"#f5b02e"],[[.25,1.3,.35,1],"#3ecb74"]],Du=Ra.length;function j0({ui:i,askName:e,race:t,back:n}){let s=null,r="",a=null,o={},l=[],c=0,u=0,g=0,f=new Map,p=-1,h=[-1,0],x=0,d=0,m=0,y=new Map,b="",M=()=>Object.entries(o).map(([U,K])=>({id:U,...K,me:U===s?.uid})).sort((U,K)=>U.z-K.z||(U.id<K.id?-1:1)),E=()=>bt.get("ad")||"",T=U=>Math.min(Du-1,Math.max(0,U.r|0)),v=(U,K)=>{let[V,H,Y]=String(U.b||"").split(":").map(Number);return V===K?{ms:H,falls:Y}:null},_=U=>Xo(U.n)==="n_bad"?"\u2022\u2022\u2022":U.n,R=()=>!!a&&a.s===s?.uid,w=()=>!!a?.y&&!!a.t&&s.now()<a.t+(Oo+6)*1e3&&M().some(U=>U.h===a.y&&!v(U,a.y)),L=()=>(s.now()-g)/1e3,A=U=>Promise.race([U,new Promise((K,V)=>setTimeout(()=>V(new Error("no answer")),12e3))]);async function S(U){if(d||r)return;let K=d=++m,V=()=>{if(K!==d)throw"gone"};b="",ye();let H="";try{s??=await A(Z0()),V();let Y=s.uid,j={n:E(),z:s.stamp};if(U){let te=await A(s.get(U)),fe=Object.entries(te?.k||{}).filter(([Me])=>Me!==Y);if(V(),!fe.length||!te.b)throw"l_none";if(te.b.h!==Ni){if(!Ks[te.b.h])throw"l_none";s.close(),location.search=`?h=${te.b.h}&oda=${U}${/[?&]net=local\b/.test(location.search)?"&net=local":""}`;return}if(fe.length>=Du)throw"l_full";j.r=I(fe.map(([,Me])=>Me.r)),c=te.b.y,H=U,await A(F(H)),await A(s.set(`${H}/k/${Y}`,j))}else{for(let te=0;te<9&&!H;te++){let fe=Array.from({length:4},()=>$0[Math.floor(Math.random()*$0.length)]).join("");await A(s.get(fe+"/k"))||(H=fe)}if(V(),!H)throw"l_off";c=0,await A(F(H)),await A(s.update(H,{b:{h:Ni,s:Y,y:0,t:0,z:s.stamp},["k/"+Y]:{...j,r:0}}))}V(),r=H,y.clear(),B()}catch(Y){if(K!==d)return d||r||z();b=typeof Y=="string"?Y:"l_off",typeof Y!="string"&&console.warn(Y),z()}d=0,ye()}let I=U=>[0,1,2,3].find(K=>!U.includes(K))??Du-1,F=U=>Promise.all([s.whenGone(`${U}/k/${s.uid}`),s.whenGone(`${U}/p/${s.uid}`)]);function z(){for(let U of l)U();l=[],s?.close(),s=null,a=null,o={},f.clear(),u=0}async function O(){let U=s,K=r,V=s?.uid,H=R()&&M().length<2;if(r="",d=0,U&&K)try{for(let Y of l)Y();l=[],await Promise.race([Promise.all([U.update(K,{["k/"+V]:null,["p/"+V]:null,...H&&{b:null}}),U.stay(`${K}/k/${V}`),U.stay(`${K}/p/${V}`)]),new Promise(Y=>setTimeout(Y,1500))])}catch{}s===U&&z(),ye()}function B(){let U=s.uid,K=()=>{b="l_off",r="",z(),ye()},V=!0;l=[s.on(`${r}/k`,H=>{for(let[te,fe]of Object.entries(o))!H?.[te]&&a?.y&&v(fe,a.y)&&y.set(te,fe);o=H||{};let Y=M();if(!o[U])return ye();let j=o[U];Y.some(te=>!te.me&&te.r===j.r&&(te.z<j.z||te.z===j.z&&te.id<U))&&s.update(`${r}/k/${U}`,{r:I(Y.filter(te=>!te.me).map(te=>te.r))}),a&&!o[a.s]&&Y[0]?.me&&s.update(`${r}/b`,{s:U,z:s.stamp}),J(),ye()},K),s.on(`${r}/b`,H=>{a=H,J(),ye()},K),s.each(`${r}/p`,(H,Y)=>H!==U&&f.get(H)?.push(Y),K),s.connected(async H=>{if(H&&!V&&r){let Y=o[U]||{n:E(),r:I(M().map(j=>j.r))};await F(r),await s.set(`${r}/k/${U}`,{...Y,n:E(),z:s.stamp})}V=H})]}let D=U=>U.z<=a.z;function J(){let U=o[s?.uid];!a||!U||a.y<=c||(c=a.y,D(U)&&a.t>s.now()-Oo*1e3&&ne())}async function N(){!R()||w()||await s.update(`${r}/b`,{y:a.y+1,t:Math.round(s.now())+Sw,z:s.stamp})}function ne(){let U=M().filter(D).sort((Y,j)=>Y.r-j.r);y.clear(),u=a.y,g=a.t,p=-1,x=0,h=[-1,0],f=new Map;let K=Y=>Lu+(Y-(U.length-1)/2)*1.5,V=U.flatMap((Y,j)=>{if(Y.me)return[];let te=J0(K(j));return f.set(Y.id,te),[{name:_(Y),tint:Ra[T(Y)][0],css:Ra[T(Y)][1],player:te}]}),H=Math.max(0,U.findIndex(Y=>Y.me));s.update(`${r}/k/${s.uid}`,{h:u,b:null}),t({d:K(H),tint:Ra[T(U[H]||{r:0})][0],css:Ra[T(U[H]||{r:0})][1],others:V.slice(0,Du-1)})}function $(U,K){if(!u||!s)return;let V=L();K&&h[0]<0&&(h=[K.no,V-U.fall*ki]),K||(h=[-1,0]),!(V<p+Ew||x&&V>x+3)&&(p=V,s.set(`${r}/p/${s.uid}`,K0(V,U,...h)))}function X(U){!u||!s||(x=L(),s.update(`${r}/k/${s.uid}`,{b:`${u}:${U.ok?Math.round(U.t*1e3):-1}:${Math.min(99,U.falls)}`}))}let re=(U,K,V)=>{let H=document.createElement(U);return K&&(H.className=K),V!==void 0&&(H.textContent=V),H},G=()=>[...y].filter(([U,K])=>!o[U]&&v(K,a?.y)).map(([U,K])=>({id:U,...K,left:!0}));function ee(){let U=a?.y||0;return[...M(),...G()].map(K=>({...K,res:U?v(K,U):null,on:U>0&&K.h===U})).sort((K,V)=>se(K)-se(V)||K.z-V.z)}let se=U=>U.res?U.res.ms>0?U.res.ms:2e9:U.on?1e9:3e9,le="";function ye(){let U=!!r,K=U&&w(),V=U&&ee().find(fe=>fe.me);if(pn("lout").hidden=U,pn("lin").hidden=!U,pn("lerr").textContent=d?Ue("b_wait"):b?Ue(b):"",pn("lmake").disabled=!!d,pn("lclose").textContent=Ue(U?"l_leave":"close"),pn("lback").hidden=!(U&&u&&!x&&K),!U)return;pn("lkod").textContent=r;let H=ee().map((fe,Me)=>{let _e=re("li",fe.me?"me":""),Se=re("i");return Se.style.background=Ra[T(fe)][1],_e.append(re("b","",fe.res?.ms>0?String(Me+1):""),Se,re("span","nm",fe.me?Ue("b_you",fe.n):_(fe)),re("span","x",fe.left?Ue("l_left"):fe.id===a?.s?Ue("l_host"):""),re("span","tm",fe.res?fe.res.ms>0?jn(fe.res.ms/1e3,2):Ue("l_late"):fe.on?Ue("l_riding"):Ue("l_ready"))),_e}),Y=H.map(fe=>fe.outerHTML).join("");Y!==le&&pn("lmen").replaceChildren(...H),le=Y;let j=M().length<2,te=M().find(fe=>fe.id===a?.s);pn("lgo").hidden=!R()||K,pn("lgo").disabled=j,pn("lgo").textContent=Ue(a?.y?"l_again":"l_go"),pn("lnote").textContent=K?V?.on&&!V.res?"":Ue("l_wait"):j?Ue("l_alone"):R()?"":Ue("l_host2",te?_(te):"\u2026")}setInterval(()=>r&&document.documentElement.dataset.scr==="room"&&ye(),1e3);let de={open(){b="",i.show("room"),ye()},async close(){(r||d)&&await O(),i.show("menu"),n()},get busy(){return document.documentElement.dataset.scr==="room"},get racing(){return u>0&&!!r},get inRoom(){return!!r},time:L,step:$,finish:X,paint:ye,rank(U){let K=[...M().filter(Y=>Y.h===u||Y.me),...G()],V=L(),H=1;for(let Y of K){if(Y.me)continue;let j=v(Y,u);(j?j.ms>0&&j.ms<V*1e3:(f.get(Y.id)?.heard??-1)>=0&&f.get(Y.id).when(U.s)<V)&&H++}return[H,K.length]},show(){i.show("room"),ye()},renamed(){r&&s.update(`${r}/k/${s.uid}`,{n:E()})},async start(){let U=new URLSearchParams(location.search).get("oda");!di||!/^[A-Za-z]{4}$/.test(U||"")||(de.open(),e(()=>S(U.toUpperCase())))}};return pn("live1").hidden=!di,pn("live1").addEventListener("click",de.open),pn("lclose").addEventListener("click",de.close),pn("lback").addEventListener("click",()=>i.show("hud")),pn("lmake").addEventListener("click",()=>e(()=>S())),pn("lgo").addEventListener("click",U=>{U.currentTarget.blur(),N()}),pn("lform").addEventListener("submit",U=>{U.preventDefault();let K=pn("lcode").value.trim().toUpperCase();pn("lcode").blur(),/^[A-Z]{4}$/.test(K)?e(()=>S(K)):(b="l_bad",ye())}),pn("lshare").addEventListener("click",U=>{U.currentTarget.blur(),i.share(Ue("l_text",Ue(we.id+"_name"),r),`${location.origin}${location.pathname}?h=${we.id}&oda=${r}`)}),addEventListener("pagehide",()=>r&&s?.close()),addEventListener("pageshow",U=>U.persisted&&r&&s?.open()),de}var Q0=[.98,.69,.06,6],eg=[.9,.87,.79,6],qf=[.62,.66,.68,0],Xf=[.45,.52,.55,0],tg=[.73,.71,.68,2],Nu=[.42,.38,.35,2],Yf=[.12,.3,.26,0],ng=[.5,.55,.57,1],Tw=[.5,.53,.56,1],Zf=[.13,.17,.15,0],Ca=[.9,.92,.93,0],Aw=[.86,.84,.77,5],Rw=[.5,.6,.7,0],ig=[.8,.84,.87,0],Cw=[.24,.3,.36,0],Kf=[.14,.19,.24,0],Lw=[.6,.56,.5,2];function sg({W:i,S:e,U:t,at:n,put:s,group:r,random:a,tools:{tube:o,box:l,merge:c,paint:u,roundStone:g}}){let f=i.extra,p=a(907),h=(G=0,ee=0,se=0)=>new Z(G,ee,se),x=e.s0+(e.n-4)*e.step,d=(G,ee,se)=>u(new Gs(new xs(G.map(([le,ye])=>new Ce(le,ye))),{depth:ee,bevelEnabled:!1}).translate(0,0,-ee/2),se),m=.052,y=(G,ee,se)=>{let le=[d([[-m,-.35],[m,-.35],[m,.99],[-m,.93]],.022,G),d([[-m,.93],[m,.99],[m,1.12],[-m,1.05]],.024,ee),d([[-m,1.05],[m,1.12],[m,1.135],[-m,1.065]],.026,G)];return se&&le.push(d([[-m-.001,.76],[m+.001,.79],[m+.001,.86],[-m-.001,.83]],.026,Xf)),c(le)},b=(G,ee,se)=>G.filter(([le,,ye])=>!!ye===ee&&le>e.s0+6&&le<x).map(([le,ye])=>n(le,ye,-.02,se+(p()-.5)*.22,(p()-.5)*.09));s(y(Q0,qf,!1),b(f.right,!1,0)),s(y(eg,qf,!1),b(f.right,!0,0)),s(y(Q0,Xf,!0),b(f.left,!1,Math.PI)),s(y(eg,Xf,!0),b(f.left,!0,Math.PI));let M=[],E=(G,ee,se,le=14)=>{for(let ye=0;ye<le;ye++)for(let de of[ye,ye+1]){let U=de/le;M.push(G.x+(ee.x-G.x)*U,G.y+(ee.y-G.y)*U-4*U*(1-U)*se,G.z+(ee.z-G.z)*U)}},T=c([o(.15,.105,10.1,-.5,tg,10),l(2.1,.11,.1,0,9.05,.12,Nu),...[-.95,.95].map(G=>o(.045,.05,.2,9.1,Yf,7).translate(G,0,.12)),o(.045,.05,.2,9.6,Yf,7)]),v=f.line.map(([G,ee])=>e.at(G,ee,0,h())),_=v.map((G,ee)=>{let se=v[Math.max(0,ee-1)],le=v[Math.min(v.length-1,ee+1)];return Math.atan2(le.x-se.x,le.z-se.z)}),R=(G,ee)=>(ee?h(ee*.95*Math.cos(_[G]),9.3,-ee*.95*Math.sin(_[G])):h(0,9.8,0)).add(v[G]),w=new vt;s(T,v.map((G,ee)=>new $e().compose(G,w.setFromEuler(new vn(0,_[ee],0)).clone(),h(1,1,1))));for(let G=0;G<v.length-1;G++)for(let ee of[-1,0,1])E(R(G,ee),R(G+1,ee),R(G,ee).distanceTo(R(G+1,ee))*.013);let[L,A]=f.trafo,S=f.line.reduce((G,ee,se)=>Math.abs(ee[0]-L)<Math.abs(f.line[G][0]-L)?se:G,0),I=(G,ee)=>o(.14,.11,9.2,-.5,tg,10).applyMatrix4(new $e().makeRotationZ(ee)).translate(G,0,0);s(c([I(-.95,-.02),I(.95,.02),l(2.5,.2,.2,0,8.6,0,Nu),l(.62,.95,.5,.28,5.95,0,ng),l(1.9,.09,.09,0,5.45,.18,Nu),l(1.9,.09,.09,0,6.05,.18,Nu),...[.1,.28,.46].map(G=>o(.035,.05,.32,6.42,qf,7).translate(G,0,0)),...[-.9,0,.9].map(G=>o(.05,.06,.2,8.7,Yf,7).translate(G,0,0))]),[n(L,A,0,.35,0)]);let F=e.at(L,A,8.85,h());E(R(S,1),F,.5);let z=[],O=h();for(let G=196;G<436;G+=1.7){e.at(G-80,0,1.6,O);let ee=-20,se=-9;for(let le=-14;le>-150;le-=2){let ye=e.at(G,le,0,h()),de=(ye.y-O.y)/Math.hypot(ye.x-O.x,ye.z-O.z);de>se&&(se=de,ee=le)}for(let le=0;le<2;le++){if(p()<.38)continue;let ye=.22+p()**2.2*.85,de=e.at(G+p()*1.7,ee+(p()-.6)*5,ye*.18,h());z.push(new $e().compose(de,w.setFromEuler(new vn((p()-.5)*.6,p()*6.3,(p()-.5)*.6)).clone(),h(ye*(.9+p()*.8),ye*(.45+p()*.45),ye*(.8+p()*.6))))}}s(u(g(1),[.33,.31,.3,7]),z);let B=[];for(let[G,ee]of f.fence){let se=Math.hypot(ee[0]-G[0],ee[1]-G[1]),le=Math.atan2(ee[0]-G[0],ee[1]-G[1]);for(let ye=0;ye<se;ye+=.185)B.push(n(G[0]+(ee[0]-G[0])*ye/se,G[1]+(ee[1]-G[1])*ye/se,-.03+(p()-.5)*.05,le,(p()-.5)*.05))}s(c([l(.095,1.5,.02,0,.75,0,Zf),l(.19,.08,.04,0,.42,-.03,Zf),l(.19,.08,.04,0,1.12,-.03,Zf)]),B);let D=({w:G,d:ee,h:se,rise:le,wall:ye,roof:de,over:U=.3,wins:K=[],ends:V=[],door:H})=>{let Y=[l(G,se+1.2,ee,0,(se-1.2)/2,0,ye)],j=-U*(le/(ee/2)),te=(Me,_e,Se,Be=0)=>{let q=new xs(Me.map(([Xe,Te])=>new Ce(Xe,Te)));Y.push(u(new Gs(q,{depth:_e,bevelEnabled:!1}).translate(0,se,-_e/2).rotateY(Math.PI/2).translate(Be,0,0),Se))};te([[-ee/2,0],[0,le],[ee/2,0]],G,ye);let fe=ee/2+U;te([[-fe,j],[0,le],[fe,j],[fe,j+.09],[0,le+.1],[-fe,j+.09]],G+U*2,de);for(let Me of[-1,1])te([[-fe,j-.1],[0,le-.08],[fe,j-.1],[fe,j+.1],[0,le+.11],[-fe,j+.1]],.06,Cw,Me*(G/2+U));for(let[Me,_e,Se,Be,q]of K)Y.push(l(Se+.18,Be+.18,.14,Me,q,_e*(ee/2),Ca),l(Se,Be,.26,Me,q,_e*(ee/2),Kf),l(.07,Be,.38,Me+Se*.12,q,_e*(ee/2),Ca));for(let[Me,_e,Se,Be,q]of V)Y.push(l(.2,Be,Se,_e*(G/2),q,Me,Kf),l(.32,Be,.07,_e*(G/2),q,Me,Ca));return H&&Y.push(l(.12,1.85,1.1,H*(G/2),.95,0,Ca),l(.24,.95,.72,H*(G/2),1.25,0,Kf)),c(Y)},J=Math.PI/2;s(D({w:3.4,d:2.7,h:1.95,rise:.62,wall:Aw,roof:Rw,over:.28,door:1}),[n(f.hut[0],f.hut[1],.05,J-.12,0)]);let[N,ne,$]=f.house;s(D({w:15.5,d:8.4,h:2.65,rise:1.35,wall:Ca,roof:ig,over:.45,wins:[[-4.6,1,1.5,1.15,1.6],[-.4,1,1.5,1.15,1.6],[4.2,1,.9,.8,1.7],[-4,-1,1.5,1.1,1.6],[3,-1,1.5,1.1,1.6]],ends:[[-1.7,1,1.5,1.15,1.6],[1.9,1,1.5,1.15,1.6],[0,-1,1.4,1.1,1.6]]}),[n(N,ne,.1,$,0)]),s(D({w:9,d:5.6,h:2.5,rise:.8,wall:Ca,roof:ig,over:.35,wins:[[-2.4,1,.8,.7,1.7],[1.6,1,.8,.7,1.7]]}),[n(N+4.8,ne-10.5,.1,$,0)]);for(let[G,ee,se,le,ye,de]of f.barn)s(D({w:se,d:le,h:ye,rise:le*.16,wall:[.72,.75,.76,0],roof:[.56,.58,.58,0],over:.4,ends:[[0,1,2.6,2.4,1.3]]}),[n(G,ee,0,J+de,0)]);s(o(.045,.04,1.35,-.3,Lw,7),f.stakes.map(([G,ee])=>n(G,ee,0,0,(p()-.5)*.12))),s(c([o(.034,.034,2.9,-.4,Tw,9),l(.02,.42,.62,.05,2.2,0,ng)]),f.sign.map(([G,ee],se)=>n(G,ee,0,.12-se*.3,.015)));let X=new xt;X.setAttribute("position",new _t(M,3));let re=new Vs(X,new ot({vertexShader:Go,fragmentShader:Wo,uniforms:{...t},transparent:!0,depthWrite:!1}));return re.frustumCulled=!1,r.add(re),r}var La=[.66,.69,.72,1],Es=[.6,.635,.665,1],rg=[.4,.43,.46,1],Zo=[.93,.17,.15,0],is=[.98,.98,.98,0],Jf=[.43,.39,.37,2],Pw=[.4,.4,.41,5],$f=[.29,.32,.35,0],Uu=[.09,.1,.12,0],ag=[.2,.185,.17,7],Iw=rt+`
attribute vec4 color; varying vec4 vC; varying vec3 vW, vN, vO;
void main() {
  vC = color; vO = position; vec4 w = vec4(position, 1.); mat3 m = mat3(modelMatrix);
  vec3 n = normal;
  #ifdef USE_INSTANCING
    mat3 im = mat3(instanceMatrix); w = instanceMatrix * w; n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));   // right for stretched things too
  #endif
  vN = m * n; w = modelMatrix * w; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,Fw=rt+`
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
  gl_FragColor = vec4(FIN(c, vW, D), 0.); }`,ni=(i=0,e=0,t=0)=>new Z(i,e,t),jf=i=>()=>(i=i*16807%2147483647)/2147483647,Ur=(i,e)=>{let t=i.attributes.position.count,n=new Float32Array(t*4);for(let s=0;s<t;s++)n.set(e,s*4);return i.setAttribute("color",new ht(n,4)),i},jt=(i,e,t,n,s,r=10)=>{let a=new ca(e,i,t,r,1);return a.translate(0,n+t/2,0),Ur(a,s)},Bt=(i,e,t,n,s,r,a)=>{let o=new vs(i,e,t);return o.translate(n,s,r),Ur(o,a)},ku=(i,e,t,n)=>{let s=new ca(i,i,.012,18);return s.rotateX(Math.PI/2),s.translate(0,e,t),Ur(s,n)};function ss(i){let e=0,t=0;for(let l of i)e+=l.attributes.position.count,t+=l.index?l.index.count:l.attributes.position.count;let n={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*4)},s=new Uint32Array(t),r=0,a=0;for(let l of i){let c=l.attributes.position.count;for(let u in n)n[u].set(l.attributes[u].array,r*(u==="color"?4:3));if(l.index)for(let u of l.index.array)s[a++]=u+r;else for(let u=0;u<c;u++)s[a++]=u+r;r+=c}let o=new xt;for(let l in n)o.setAttribute(l,new ht(n[l],l==="color"?4:3));return o.setIndex(new ht(s,1)),o}var ug=i=>new ot({vertexShader:Iw,fragmentShader:Fw,uniforms:{...i}}),Dw=i=>ss([jt(.112,.105,.06,-.02,Es,16),jt(.092,.082,4.62,-.4,La,16),jt(.082,.064,.1,4.22,Es,16),jt(.064,.048,3.9,4.3,Es,14),Bt(.1,.36,.05,i*.02,.98,.075,Es),Bt(.62,.045,.05,i*.3,8.15,0,Es),Bt(.5,.055,.21,i*.66,8.145,0,rg),Bt(.34,.05,.15,i*.6,8.19,0,rg),Bt(.4,.012,.16,i*.68,8.112,0,[.8,.82,.8,0]),jt(.095,.095,.1,.55,is,16)]),Nw=()=>ss([jt(.021,.021,.78,-.1,Zo,8),jt(.0225,.0225,.07,.68,is,8),jt(.02,.02,.62,.75,Zo,8),jt(.0215,.0215,.07,1.37,is,8),jt(.018,.016,.36,1.44,Zo,8)]),og=i=>ss([jt(.032,.03,2.75,-.3,$f),jt(.036,.036,.1,.46,is),...i?[Bt(.17,.46,.03,0,2.6,.045,Uu),ku(.052,2.71,.064,is),ku(.052,2.49,.064,is)]:[Bt(.17,.5,.03,0,2.62,.045,Uu),Bt(.082,.36,.012,0,2.62,.064,is)]]);function Uw(i,e,t,n){let s=[.23,.195,.19,5],r=[.78,.78,.76,0],a=[.4,.46,.53,0],o=[1.02,.76,.44,4],l=e*.24,c=[Bt(i,t+.15,e,0,t/2-.075,0,s),Bt(i-.3,6,e-.3,0,-3.1,0,Pw),Bt(.5,1.2,.5,i*.2,t+l+.1,0,[.3,.28,.29,0])],u=(h,x,d)=>{let m=new xs(h.map(([y,b])=>new Ce(y,b)));c.push(Ur(new Gs(m,{depth:x,bevelEnabled:!1}).translate(0,t,-x/2).rotateY(Math.PI/2),d))},g=e/2+.45,f=-.45*(l/(e/2));u([[-e/2,0],[0,l],[e/2,0]],i,s),u([[-g,f],[0,l],[g,f],[g,f+.12],[0,l+.12],[-g,f+.12]],i+.9,s),u([[-g-.06,f+.1],[0,l+.1],[g+.06,f+.1],[g,f+.4],[0,l+.46],[-g,f+.4]],i+1,[.85,.9,.95,3]);let p=(h,x,d,m)=>{for(let y of[Bt(1.16,1.12,.05,0,0,0,r),Bt(.96,.92,.07,0,0,0,m?o:a),Bt(.06,.92,.09,0,0,0,r)])c.push(y.rotateY(d).translate(h,t*.55,x))};for(let h=-i/2+1.4;h<i/2-1;h+=2.6)for(let x of[-e/2,e/2])p(h,x,0,n&&h<-i/2+3);return p(-i/2,0,Math.PI/2,n),ss(c)}var kw=[.93,.74,.12,0],lg=[.3,.26,.24,2],Ow=()=>{let i=(e,t,n,s,r,a)=>{let o=new vs(e,1,t,1,6,1),l=o.attributes.position,c=new Float32Array(l.count*4);for(let u=0;u<l.count;u++){let g=l.getY(u)+.5,f=Math.min(.999,g)*(a.length-1),p=Math.floor(f);l.setY(u,n+(s-n)*g+l.getX(u)/e*.055*(r+(1-r)*g));for(let h=0;h<3;h++)c[u*4+h]=a[p][h]+(a[p+1][h]-a[p][h])*(f-p);c[u*4+3]=6}return o.setAttribute("color",new ht(c,4)),o};return ss([i(.118,.022,-.12,.8,0,[[.56,.4,.29],[.54,.4,.29],[.49,.41,.32],[.52,.47,.39]]),i(.121,.026,.655,.803,1,[[.49,.52,.56],[.52,.55,.59]])])},Bw=()=>{let i=[Bt(4.6,.16,.16,0,8.3,0,lg)];for(let e of[-1.75,1.75])i.push(jt(.15,.11,9.6,-.6,lg,9).translate(e,0,0));for(let e of[-2.15,0,2.15])i.push(jt(.05,.06,.5,7.72,[.42,.33,.3,0],8).translate(e,0,0));return ss(i)},cg=i=>{let e=[jt(.03,.03,2.85,-.4,La,10)];if(i==="limit")e.push(ku(.36,2.05,.04,Zo),ku(.275,2.05,.052,is),Bt(.22,.045,.012,0,2.05,.058,Uu)),e.push(Bt(.4,.4,.02,0,0,0,is).rotateZ(Math.PI/4).translate(0,1.32,.04),Bt(.3,.3,.02,0,0,0,kw).rotateZ(Math.PI/4).translate(0,1.32,.052));else{let t=[.2,.21,.23,0],n=[.05,.055,.06,0],s=[.42,.43,.4,0];e.length=0;for(let r of[-.85,.85])e.push(jt(.06,.06,2.2,-.4,La,10).translate(r,0,0));e.push(Bt(3,1.25,.14,0,2.38,0,t),Bt(2.76,.2,.02,0,2.82,.075,s),Bt(1.98,.46,.02,-.38,2.38,.075,n),Bt(.56,.46,.02,1.02,2.38,.075,n),Bt(2.76,.22,.02,0,1.94,.075,[.24,.25,.27,0])),e.push(Bt(.34,.46,.26,.85,.42,.02,Es),jt(.012,.012,.28,3,La,6).translate(-.82,0,0),jt(.016,.016,.16,3,La,6).translate(.72,0,0),Bt(.09,.09,.09,.72,3.2,0,Es))}return ss(e)},Qf=i=>{let e=new vo(1,i),t=e.attributes.position,n=ni();for(let r=0;r<t.count;r++){n.fromBufferAttribute(t,r);let a=1+.16*Math.sin(n.x*3.1+1.3)*Math.sin(n.y*2.3+.4)+.12*Math.sin(n.z*4.3+n.x*1.7);t.setXYZ(r,n.x*a,n.y*a,n.z*a)}let s=e.attributes.normal;for(let r=0;r<t.count;r++)n.fromBufferAttribute(t,r).normalize(),s.setXYZ(r,n.x,n.y,n.z);return e},zw=()=>ss([jt(.055,.04,10.2,-.3,La,8),Bt(1.2,.04,.04,0,9.4,0,Es),jt(.06,.06,.16,9.42,Uu,8).translate(-.58,0,0),Bt(.05,.26,.3,.58,9.55,0,is),Bt(.62,.5,.05,0,2.5,.12,[.1,.12,.2,0]),Bt(.4,.5,.24,0,1.6,.14,Es)]);function Hw(i,e,t,n,s,r){let a=jf(4711),o=[],l=e.s0+(e.n-4)*e.step;for(let A of(i.extra||{}).posts||[])if(A>e.s0+6&&A<l)for(let S of[-1,1])o.push(n(A,S*3.41,-.02,S>0?0:Math.PI,(a()-.5)*.07));s(Ow(),o),s(cg("limit"),[n(372,5.4,0,0,.02)]),s(cg("board"),[n(228,9.5,0,0,0)]);let c=[Ur(Qf(0),ag),Ur(Qf(1),ag)],u=new vt,g=ni(0,1,0),f=new Map,p=r.children.length;for(let[A,S,I,F,z,O,B,D,J]of a0(i,e,we.PAL[0].sun.clone().normalize())){let N=Math.floor(J/80)*2+(F>.085?1:0);f.has(N)||f.set(N,[]),f.get(N).push(new $e().compose(ni(A,S+F*(.86-B),I),u.setFromAxisAngle(g,z),ni(F*O,F*B,F*D)))}for(let[A,S]of f)s(c[A&1],S),r.children[r.children.length-1].userData.from=Math.floor(A/2)*80;let h=r.children.slice(p);r.userData.tick=A=>{for(let S of h)S.visible=S.userData.from>A-110&&S.userData.from<A+300};let x=i.extra||{};for(let A of x.mast||[])s(zw(),[n(A.s,A.d,0,.6,0)]);let d=[],m=[],y=A=>15+2.5*Math.sin(A*.011),b=[];for(let A=938;A<1570;A+=4)d.push(n(A,y(A),0,0,(a()-.5)*.08)),b.push([A,y(A)]);s(jt(.045,.04,1.35,-.3,Jf,7),d);for(let A=0;A<b.length-1;A++)for(let S of[.34,.66,.98]){let I=e.at(b[A][0],b[A][1],S,ni()),F=e.at(b[A+1][0],b[A+1][1],S,ni());m.push(I.x,I.y,I.z,F.x,F.y,F.z)}let M=(x.towers||[]).map(A=>{let S=Math.abs(A.d)<11?A.d<0?-11.5:11.5:A.d;return Math.abs(S)<168&&A.s>e.s0+6&&A.s<l?e.at(A.s,S,0,ni()):ni(A.x,A.y+e.m*A.z+e.lift(A.x,A.y,A.z),A.z)}),E=[],T=new vt,v=1.17,_=1.6,R=ni(v,_,v);M.forEach((A,S)=>{let I=M[Math.max(0,S-1)],F=M[Math.min(M.length-1,S+1)];A.yaw=Math.atan2(F.x-I.x,F.z-I.z),E.push(new $e().compose(A,T.setFromEuler(new vn(0,A.yaw,0)),R))}),s(Bw(),E);for(let A=0;A<M.length-1;A++)for(let S of[-2.15,0,2.15]){let I=B=>ni(B.x+S*v*Math.cos(B.yaw),B.y+7.72*_,B.z-S*v*Math.sin(B.yaw)),F=I(M[A]),z=I(M[A+1]),O=F.distanceTo(z)*.022;for(let B=0;B<12;B++)for(let D of[B,B+1]){let J=D/12,N=F.clone().lerp(z,J);m.push(N.x,N.y-4*J*(1-J)*O,N.z)}}let w=new xt;w.setAttribute("position",new _t(m,3));let L=new Vs(w,new ot({vertexShader:Go,fragmentShader:Wo,uniforms:{...t},transparent:!0,depthWrite:!1}));return L.frustumCulled=!1,r.add(L),r}function hg(i,e,t){let n=new dn,s=jf(77+e.k*991),r=ug(t),a=ni(),o=e.s0+4,l=e.s0+(e.n-4)*e.step,c=(d,m,y=0,b=0,M=0)=>(e.at(d,m,y,a),new $e().compose(a,new vt().setFromEuler(new vn(0,b-e.path(d).th,0)).multiply(new vt().setFromAxisAngle(ni(0,0,1),M)),ni(1,1,1))),u=(d,m)=>{if(!m.length)return;let y=new so(d,r,m.length);m.forEach((b,M)=>y.setMatrixAt(M,b)),y.frustumCulled=!1,n.add(y)},g=(d,m,y)=>{for(let b=Math.ceil(o/d)*d+m;b<l;b+=d)y(b,i.edges(b))};if(Rr)return Hw(i,e,t,c,u,n);if(ln)return sg({W:i,S:e,U:t,at:c,put:u,group:n,random:jf,tools:{tube:jt,box:Bt,merge:ss,paint:Ur,roundStone:Qf}});let f=[],p=[],h=[],x=[];if(e.k<2?(g(43,12,(d,m)=>f.push(c(d,e.k===0?Math.max(m[1],2.6)+2.15:Math.min(m[0],-2.9)-1.7))),g(20.5,0,(d,m)=>{let y=(s()-.5)*2;p.push(c(d+y,Math.max(m[1],2.5)+.85+s()*.25,0,0,-.1-s()*.1),c(d+6+y,Math.min(m[0],-2.6)-.95-s()*.3,0,0,.13+s()*.13))})):(g(25,0,(d,m)=>{s()>.55&&p.push(c(d+s()*6,Math.min(i.edges(d)[0],-2.6)-1.5,0,0,.05+s()*.16))}),g(12.5,0,(d,m)=>{h.push(c(d,Math.max(m[1],2.8)+.95,0,0,(s()-.5)*.02)),x.push(c(d+4,Math.min(m[0],-2.8)-1.05,0,0,(s()-.5)*.03))})),u(Dw(e.k===0?-1:1),f),u(Nw(),p),u(og(!1),h),u(og(!0),x),e.k===0){let d=[],m=[],y=[];for(let M=-40;M<l;M+=46){let E=33+3*Math.sin(M*.02);d.push(c(M,E)),m.push(e.at(M,E,6.75,ni()))}u(ss([jt(.11,.08,7.4,-.4,Jf,9),Bt(1.5,.1,.1,0,6.7,0,Jf),jt(.03,.03,.16,6.75,$f,6).translate(-.65,0,0),jt(.03,.03,.16,6.75,$f,6).translate(.65,0,0)]),d);for(let M=0;M<m.length-1;M++)for(let E of[-.65,.65])for(let T=0;T<8;T++)for(let v of[T,T+1]){let _=v/8,R=m[M].clone().lerp(m[M+1],_);y.push(R.x+E,R.y+.12-4*_*(1-_)*.9,R.z)}let b=new xt;b.setAttribute("position",new _t(y,3)),n.add(new Vs(b,new ot({vertexShader:Go,fragmentShader:Wo,uniforms:{...t},transparent:!0,depthWrite:!1})))}for(let[d,m,y,b,M,E,T,v]of wf[e.k])u(Uw(M,E,T,v),[c(d,m,-.12,b)]);return n}function fg(i,e,t,n,s){let r=new dn,a=i.edges(n),o=a[0]-1.3,l=a[1]+1.3,c=l-o,u=ug(t),g=jt(.06,.06,4.6,-.3,Zo,12);for(let m of[o,l]){let y=new pt(g,u);e.at(n,m,0,y.position),r.add(y)}let f=document.createElement("canvas");f.width=1024,f.height=160;let p=f.getContext("2d"),h=new ao(f);h.anisotropy=8;let x=()=>{p.fillStyle="#b3202a",p.fillRect(0,0,1024,160),p.fillStyle="#f3f6fa",p.font='700 118px "Barlow Condensed","Arial Narrow",Arial,sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillText(Ue(s),512,86);for(let m=0;m<6;m++)for(let y=0;y<4;y++)(m+y)%2&&(p.fillRect(m*27,y*40,27,40),p.fillRect(1024-(m+1)*27,y*40,27,40));h.needsUpdate=!0};x();let d=new pt(new Ii(c,c*.155,40,1),new ot({vertexShader:R0,fragmentShader:C0,uniforms:{...t,uFl:{value:h}},side:Vt}));return e.at(n,(o+l)/2,3.85,d.position),d.rotation.y=-e.path(n).th,r.add(d),r.userData.relabel=x,r}var Vw=rt+`
attribute vec4 aI, aJ, aK; // foot + size | picture (x, y, w, h) | ground slope x, z, phase, width
varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.1 + aK.z * 40.) * .6 + sin(uTime * 5.3 + aK.z * 90.) * .4; q.x += sway * (.006 + .010 * uAtm.z) * q.y * q.y;
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .12; // a little towards the viewer, so snow bumps do not cut it
  vW = w; float u = fract(aK.z * 7.3) < .5 ? position.x + .5 : .5 - position.x; vUv = aJ.xy + vec2(u, position.y) * aJ.zw; vFade = smoothstep(260., 170., D) * smoothstep(1.2, 2.6, D); vTone = .84 + .32 * fract(aK.z * 13.1);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,Gw=rt+js+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard;
  vec3 raw = lin(t.rgb); float straw = smoothstep(.10, .30, t.g - t.b); // dry grass: under this grey sky the film shows it pale, dusted with frost, never yellow
  raw = mix(raw, mix(vec3(dot(raw, vec3(.3, .6, .1))), raw, .42) * 1.12 + .035, straw);
  vec3 c = raw * lin(uNearSnow) * 1.12 * vTone; gl_FragColor = vec4(FIN(c, vW, length(vW - uCam)), 1.); }`,Ww=rt+Mf+`
attribute vec4 aI, aJ, aK, aL; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.3 + aK.z * 40. + aI.x * .35) * .6 + sin(uTime * 5.9 + aK.z * 90.) * .4; q.x += (sway * (.010 + .025 * uAtm.z)) * q.y * (aL.w > .5 ? 1. : q.y * .06);
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .10;
  vW = w; vUv = aJ.xy + vec2(position.x + .5, position.y) * aJ.zw; vFade = smoothstep(aL.z, aL.z * .72, D) * smoothstep(1., 2.2, D);
  vec3 F = sideAt(aL.x, aL.y); vC = (aL.w < 0. ? vec3(.92, 1., 1.06) * -aL.w : mix(vec3(1.), clamp(F / vec3(.57, .35, .155), .25, 1.7), aL.w)) * (.86 + .28 * fract(aK.z * 13.1)) * 1.4;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,qw=rt+js+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard; gl_FragColor = vec4(lin(t.rgb) * vC, 0.); }`,Xw=i=>()=>(i=i*16807%2147483647)/2147483647,ed=(i,e)=>[i*512,e*256,512,256],Yw={scrub:[[0,0],[1,0],[2,0],[3,0]].map(i=>[...ed(...i),1.7,.85]),heather:[[0,1],[1,1],[2,1],[3,1]].map(i=>[...ed(...i),1.4,.7]),straw:[[0,2],[1,2],[2,2],[3,2]].map(i=>[...ed(...i),1.2,.6]),belt:[[0,768,1024,256,3.4,.85],[1024,768,1024,256,3.4,.85]],birch:[0,1,2,3].map(i=>[i*512,1024,512,512,2.4,2.4])},Zw={tuft:[0,1,2,3].map(i=>[i*512,0,512,256,1.3,.65]),sward:[0,1].map(i=>[i*1024,256,1024,256,3.4,.85]),poplar:[0,1,2,3].map(i=>[i*512,512,512,512,9,9]),bush:[0,1,2].map(i=>[i*512,1024,512,512,2.4,2.4]),scrub:[0,1].map(i=>[1536,1024+i*256,512,256,1.7,.85])},Kw={tuft:110,sward:230,scrub:700,bush:700,poplar:1200},Jw={scrub:.62,bush:.6,poplar:.5},$w=({ot:i,otData:e})=>(t,n)=>{let s=Math.min(Math.max(Math.round((t-i.t0)/i.dt),0),i.n-1),r=Math.round((n-i.d0)/i.dd);return r<0||r>=i.m?0:e[s*i.m+r]/255};function dg(i,e,t,n,s){let r=Xw(131+e.k*77),a=[],o=new Z,l=new Z,c=new Z,u=2048,g=1536,f=e.s0+2,p=e.s0+(e.n-4)*e.step,h=(E,T,v,_,R=.02)=>{let w=(ln?Zw:Yw)[E],L=w[r()*w.length|0];e.at(T,v,-R*_,o),e.at(T,v-.6,0,l),e.at(T,v+.6,0,c);let A=e.path(T).th,S=(c.y-l.y)/1.2;e.at(T-.6,v,0,l),e.at(T+.6,v,0,c);let I=(c.y-l.y)/1.2,F=Math.cos(A),z=Math.sin(A);a.push([T,o.x,o.y,o.z,L[5]*_,L[0]/u,(L[1]+L[3])/g,L[2]/u,-L[3]/g,S*F+I*z,S*z-I*F,r(),L[4]*_,T,v,Kw[E],E==="tuft"||E==="sward"?.8:-Jw[E]])},x=(E,T,v,_)=>{for(let R=f;R<p;R+=E)for(let w=T;w<v;w+=E){let L=R+r()*E,A=w+r()*E;_(L,A,s0(e.k,L,A),r())}};if(ln){let E=$w(i.meta.grass),T=qt?.6:1,v=(_,R,w,L)=>{for(let A of[-1,1])for(let S=f;S<p;S+=_)for(let I=R;I<w;I+=_){let F=S+r()*_,z=A*(I+r()*_);L(F,z,E(F,z)*T,r())}};v(.8,4.75,9,(_,R,w,L)=>L<w*.62&&h("tuft",_,R,.42+r()*.45,.05)),v(1.2,9,22,(_,R,w,L)=>L<w*.55&&h(r()<.45?"sward":"tuft",_,R,.5+r()*.45,.06)),v(2.3,22,58,(_,R,w,L)=>L<w*.5&&h("sward",_,R,.75+r()*.5,.07));for(let[_,R,w,L]of(i.extra||{}).plants||[])h(_,R,w,L,.03)}else if(e.k===0){x(1.25,8,52,(E,T,[v,_],R)=>{R<v*.78?h(r()<.8?"straw":"heather",E,T,.62+r()*.75):R<_*.16&&h("heather",E,T,.6+r()*.5,.06)}),x(1.5,-84,-11,(E,T,[v,_],R)=>{R<v*.8?h(r()<.3?"scrub":"heather",E,T,.7+r()*.6):R<_*.14&&h("heather",E,T,.55+r()*.5,.06)});for(let E=f;E<p;E+=9)r()<.16&&h("birch",E,-(9+r()*34),.55+r()*.45),r()<.1&&h("birch",E,14+r()*30,.5+r()*.4)}else if(e.k===1){x(1.55,8,50,(E,T,[v,_],R)=>{R<v*.95?h(r()<.55?"belt":"scrub",E,T,.72+r()*.5):R<_*.3&&h(r()<.4?"scrub":"heather",E,T,.5+r()*.5,.07)}),x(1.7,-72,-8.5,(E,T,[,v],_)=>{_<v*.26&&h(r()<.25?"scrub":"heather",E,T,.55+r()*.6,.07)});for(let E=f;E<p;E+=8)r()<.34&&h("birch",E,15+r()*46,.6+r()*.6),r()<.12&&h("birch",E,-(12+r()*40),.5+r()*.4)}else{x(1.7,-70,70,(E,T,[,v],_)=>{Math.abs(T)>8&&_<v*.24&&h(r()<.4?"scrub":"heather",E,T,.55+r()*.65,.05)});for(let E=f;E<p;E+=8)r()<.24&&h("birch",E,(r()<.55?1:-1)*(8+r()*34),.5+r()*.5)}let d=40,m=[],y=new dn,b={value:0},M=new ot({vertexShader:ln?Ww:Vw,fragmentShader:ln?qw:Gw,uniforms:{...t,uPl:{value:n},uFrame:b,...ln?gu(i.meta,s):null},side:Vt});for(let E of a)(m[Math.floor((E[0]-e.s0)/d)]??=[]).push(E);return m.forEach((E,T)=>{E.sort((w,L)=>w[0]-L[0]);let v=E.length,_=new br;_.setAttribute("position",new _t([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),_.setIndex([0,1,2,0,2,3]),_.instanceCount=v,[["aI",1],["aJ",5],["aK",9],...ln?[["aL",13]]:[]].forEach(([w,L])=>_.setAttribute(w,new Zi(Float32Array.from({length:v*4},(A,S)=>E[S>>2][L+(S&3)]),4)));let R=new pt(_,M);R.frustumCulled=!1,R.renderOrder=1+T*.01,R.userData.s=e.s0+T*d,y.add(R)}),{group:y,count:a.length,update(E){b.value=(b.value+1)%1024;for(let T of y.children)T.visible=T.userData.s+d>E+1&&T.userData.s<E+(ln?900:262)}}}var od=["ruzgar","hava","asfalt","kar","kayma","savrulma","mont"].map(i=>["ses/"+i,i]);we.id==="h3"&&od.push(["h3/deniz","deniz"]);var Ou=24e3,ld={on:.5,low:.17,off:0},jw={on:"low",low:"off",off:"on"},As=ld[bt.get("ses")]===void 0?"on":bt.get("ses"),kt=null,Or,Rs=null,zu=null,ir=null,xg,cd,yg=0,td=!1,nr=0,nd=0,id=!1,pg=0,mg=0,sd=0,gg=-1,Bu=1,rd=0;function _g(){let i=window.OfflineAudioContext||window.webkitOfflineAudioContext,e=async t=>new i(2,1,Ou).decodeAudioData(await yi(t+".mp3"));zu=(async()=>{let t=await Ui("ses/liste.json"),[n,...s]=await Promise.all([e("ses/tek"),...od.map(([o])=>e(o))]);xg=n,cd=t.ones;let r=n.getChannelData(0),a=0;for(;a<Ou&&Math.abs(r[a])<.35;)a++;return yg=a<Ou?a/Ou:0,od.map(([,o],l)=>[o,s[l],t.loops[o].P])})(),zu.catch(()=>{})}var Br=(i,e)=>(i.connect(e),i);function Qw(i,e,t,n,s=0){let r=Br(kt.createBiquadFilter(),n);return r.type=i,r.frequency.value=e,r.Q.value=t,r.gain.value=s,r}function Mg(i,e){if(!i||!kt.createStereoPanner)return e;let t=Br(kt.createStereoPanner(),e);return t.pan.value=i,t}function eS(i){ir={};for(let[e,t,n]of i){let s=Br(kt.createGain(),e==="deniz"?Mg(.45,Or):Or),r=kt.createBufferSource(),a=s,o=null;(e==="ruzgar"||e==="hava"||e==="deniz")&&(a=o=Qw("lowpass",800,.4,s)),s.gain.value=0,r.buffer=t,r.loop=!0,r.loopStart=.12,r.loopEnd=.12+n,r.connect(a),r.start(0,.12+Math.random()*n),Rs&&(e==="asfalt"||e==="kayma"||e==="kar"||e==="hava")&&s.connect(Rs),ir[e]={gain:s.gain,rate:r.playbackRate,cut:o?.frequency}}}function Ts(i,e,t=1,n=0,s=0){if(!kt||!cd||As==="off")return;let[r,a]=cd[i],o=kt.createBufferSource(),l=Br(kt.createGain(),Mg(s,Or));o.buffer=xg,o.playbackRate.value=t,l.gain.value=e,o.connect(l),Rs&&l.connect(Rs),o.start(kt.currentTime+n,yg+r,a+.02)}var kr=i=>Math.floor(Math.random()*i),rs=(i,e)=>i*(1+(Math.random()*2-1)*e),Tn=(i,e,t)=>i&&i.setTargetAtTime(e,kt.currentTime,t),ad=i=>Math.sin(i*127.1+311.7)*43758.5453%1,vg=i=>{let e=Math.floor(i),t=i-e;return Math.abs(ad(e))+(Math.abs(ad(e+1))-Math.abs(ad(e)))*t*t*(3-2*t)},tS=i=>.6*vg(i/62)+.4*vg(i/15+40),_n={get level(){return As},start(){if(kt){kt.resume();return}try{kt=new(window.AudioContext||window.webkitAudioContext);let i=Br(kt.createDynamicsCompressor(),kt.destination);if(i.threshold.value=-10,i.knee.value=10,i.ratio.value=10,i.attack.value=.004,i.release.value=.22,Or=Br(kt.createGain(),i),Or.gain.value=ld[As],we.id==="fv"){let e=Math.floor(kt.sampleRate*1.6),t=kt.createBuffer(2,e,kt.sampleRate);for(let s=0;s<2;s++){let r=t.getChannelData(s),a=0;for(let o=0;o<e;o++){let l=o/kt.sampleRate;a+=(Math.random()*2-1-a)*(.55-.4*Math.min(1,l/.8)),r[o]=a*Math.exp(-l/.42)*(l<.012?l/.012:1)}for(let o=0;o<3;o++)r[Math.floor(([.017,.039,.071][o]+.004*s*(o+1))*kt.sampleRate)]+=[.5,.35,.23][o]}Rs=kt.createGain(),Rs.gain.value=0;let n=Br(kt.createConvolver(),Or);n.buffer=t,Rs.connect(n)}zu?.then(eS).catch(()=>{})}catch{kt=null}},ready:()=>zu?.then(()=>new Promise(i=>setTimeout(i))),get state(){return{ctx:kt?.state,level:As,lanes:ir&&Object.fromEntries(Object.entries(ir).map(([i,e])=>[i,+e.gain.value.toFixed(3)]))}},wake(){kt?.state==="suspended"&&!document.hidden&&kt.resume()},toggle(){return As=jw[As],bt.set("ses",As),kt&&Tn(Or.gain,ld[As],.05),As},quiet(){if(td=!1,ir)for(let i of Object.values(ir))Tn(i.gain,0,.12)},sleep(i){kt&&(i?(_n.quiet(),setTimeout(()=>document.hidden&&kt.suspend(),250)):kt.resume())},update({on:i,over:e,v:t,snow:n,deep:s,wind:r,gust:a,brake:o,fall:l,push:c,ph:u,tuck:g,steer:f,slip:p,s:h,inside:x=0}){if(!ir)return;if(!i){td&&_n.quiet();return}td=!0;let d=kt.currentTime,m=l>0,y=Ie(Math.max(n,s),0,1),b=Ie(t/22,0,1.35),M=e&&t<1?.45:1,E=Ie(.3*r+.7*a,0,1),T=Ie(t/26,0,1.15)**2,v=Je(.8,12,t),_=Math.min(1,Math.abs(nr)),R=ir,w=t*.12+y*1.2+nr*.7;if(Bu+=(Ie(Math.abs(w-rd)*30,0,1)-Bu)*(Math.abs(w-rd)*30>Bu?.12:.0035),rd=w,Tn(R.ruzgar.gain,(.2+.95*E)*M*(1-.8*x),.35),Rs&&Tn(Rs.gain,x*.5,.3),Tn(R.ruzgar.cut,600+2600*E,.35),Tn(R.hava.gain,T*(1-.4*g),.18),Tn(R.hava.cut,380+2e3*T*(1-.45*g),.18),Tn(R.mont.gain,Je(7,26,t)*.5*(1-.6*g)+(t>.5?.2:.08)*a,.25),Tn(R.mont.rate,.75+.3*b,.3),Tn(R.asfalt.gain,m?0:(1-y)**1.2*b**1.1*(.5+.75*tS(h))*(.72+.28*Bu)*(1-.6*o)*(1+.1*g+.2*_),.06),Tn(R.asfalt.rate,.4+.6*b,.08),Tn(R.kar.gain,m?0:y*b**.9*.8*(1-.4*o),.07),Tn(R.kar.rate,.6+.5*b,.1),Tn(R.kayma.gain,m?0:(o*Je(1.5,10,t)*.75+.16*_**2*Je(11,24,t))*(1-y),.05),Tn(R.kayma.rate,.78+.25*b,.1),Tn(R.savrulma.gain,v*(m?.3+.45*y:y*Math.max(o*.8,Je(.06,.24,Math.abs(p))*.75,s*.6)),.06),Tn(R.savrulma.rate,.85+.2*b,.1),R.deniz){let S=Je(200,1500,h);Tn(R.deniz.gain,(.5+.5*S)*(1-.35*Ie(b,0,1))*M,.5),Tn(R.deniz.cut,900+2600*S,.5)}let L=u%1;c>.3&&!m&&mg<.06&&L>=.06&&L<.5&&Ts((y>.45?"kadim":"adim")+kr(3),rs(.55,.25),rs(1,.1),0,.12),mg=L,nr+=(f-nr)*.12;let A=id?g>.35:g>.65;if(!m&&t>4&&d>pg&&(Math.abs(nr-nd)>.75||A!==id)?(Ts("hisirti"+kr(3),rs(.35+.45*b,.2),rs(1,.1),0,Ie(nr,-1,1)*.3),pg=d+.5,nd=nr,id=A):Math.abs(nr)<.15&&(nd*=.95),Math.abs(h-gg)>30&&(sd=h+8),gg=h,h>sd&&(sd=h+18+60*Math.random()**1.6,y<.5&&!m&&t>2.5)){let S=rs(.45,.35)*Ie(t/16,.3,1.1),I=rs(1,.08),F=(Math.random()-.5)*.4;Ts("ek"+kr(3),S,I,0,F),Ts("ek"+kr(3),S*.8,I*.97,.62/t,F)}},beep(i){Ts(i?"basla":"say",1)},knock(){let i=.02,e=.9;for(let t=0,n=kr(3);t<5;t++)Ts("tahta"+(n+t)%3,e,rs(1,.09),i,(Math.random()-.5)*.7),i+=rs(.1+.05*t,.3),e*=rs(.55,.15)},thud(){Ts("govde"+kr(2),.8,rs(1,.07)),Ts("hisirti"+kr(3),1.1,.85,.09)},finish(i){Ts(i?"bitis":"sure",1,1,.12)}};var dt=i=>document.getElementById(i),nS=["load","menu","pause","end","maps","board","room"],bg=i=>No()||dt(i).focus({preventScroll:!0});function wg(){let i={},e=[0,0,0],t="",n=!1,s=1,r=null,a="on",o=null,l=0,c=0,u=0;for(let[h,x]of[["go","start"],["resume","resume"],["again","again"],["snd","mute"],["maps1","maps"],["maps2","maps"],["bp","pause"],["again2","again"],["maps3","maps"]])dt(h).addEventListener("click",d=>{i[x]?.(),d.currentTarget.blur()});dt("retry").addEventListener("click",()=>location.reload());let g={on(h,x){i[h]=x},progress(h){h=Math.min(1,h),dt("bar").style.width=Math.round(h*100)+"%",dt("pct").textContent=Ue("load",Math.round(h*100))},fail(h=""){dt("pct").textContent=Ue(h?"fail_"+h:"fail"),dt("retry").hidden=!h},show(h){clearTimeout(l),clearTimeout(c);let x=dt("load"),d=h==="menu"&&!x.hidden;for(let m of nS)dt(m).hidden=m!==h;document.documentElement.dataset.scr=h,x.classList.toggle("out",d),d&&(x.hidden=!1,c=setTimeout(()=>x.hidden=!0,700)),dt("hud").hidden=["load","menu","maps","board","room"].includes(h),dt("bl").hidden=h==="end"||h==="pause",h==="menu"&&bg("go")},choose(){for(let h of Object.keys(Ks)){let x=parseFloat(bt.get(Bo(Ks[h].key||h)))||h==="no"&&parseFloat(bt.get("best"))||null,d=dt("b-"+h);d&&(d.dataset.best=x?jn(x):"")}f(),g.show("maps")},best(h){o=h,dt("best").textContent=h?Ue("best",jn(h)):""},sound(h){a=h,dt("snd").textContent=Ue("s_"+h)},toast(h){let x=dt("toast");x.textContent=h,x.classList.add("on"),clearTimeout(u),u=setTimeout(()=>x.classList.remove("on"),1300)},count(h){if(h===t)return;t=h;let x=dt("count");x.textContent=h,x.classList.remove("pop"),x.offsetWidth,h&&x.classList.add("pop")},hud(h){let x=Math.max(0,h.time),d=h.deep>.1?"deep":h.snow>.5?"ice":"grip",m=(v,_)=>{let R=dt(v);R.textContent!==_&&(R.textContent=_)};m("time",jn(x)),m("spd",String(Math.round(h.v))),m("grip",Ue(d==="deep"&&(ln||xi)?"h3deep":d==="ice"&&xi?"fvice":d)),m("bu",Ue(h.push?"b_push":"b_tuck")),dt("grip").className=d,m("where",Ue(h.scene));let y=Math.max(h.gust,h.gustSoon),b=dt("wind");if(n=n?y>.3:y>.5,b.hidden===n&&(b.hidden=!n),n){let v=h.gust>.42?"now":"soon";b.className!==v&&(b.className=v),m("windt",Ue(y>.8?"gust2":"gust")),r!==h.windAng&&b.style.setProperty("--wa",(r=h.windAng)+"deg")}let M=dt("bend"),E=h.over>.04,T=!!h.bend||E;if(M.hidden===T&&(M.hidden=!T),T){h.bend&&(s=h.bend);let v=(E?"now":"soon")+(s<0?" l":"");M.className!==v&&(M.className=v),m("bendt",E?Ue("wide"):Ue("bend")+" \xB7 "+Math.max(20,Math.round(h.bendV/5)*5)+" "+Ue("kmh"))}dt("fill").style.width=Math.min(100,Math.max(0,h.s*100)).toFixed(1)+"%";for(let v=0;v<3;v++){let _=dt("gm"+v),R=h.others[v];_.hidden=!R,R&&(_.style.left=Math.min(100,Math.max(0,R.s*100)).toFixed(1)+"%")}if(dt("gap").hidden=!h.gap,h.gap){let v=Math.round(h.gap.by*10)/10;m("gap",`${h.gap.rank?h.gap.rank.join("/")+"  ":""}${h.gap.name} ${v>0?"+":v<0?"\u2212":""}${jn(Math.abs(v))}`),dt("gap").className=v>0?"late":""}["j1","j2"].forEach((v,_)=>{dt(v).hidden=h.joins[_]===void 0,h.joins[_]!==void 0&&(dt(v).style.left=h.joins[_]*100+"%")})},tags(h){let x=[];for(let d of h){let m=dt("tag"+d.i);if(m.style.opacity=d.on.toFixed(2),!(d.on>0))continue;let y=d.x*innerWidth,b=(e[d.i]||=m.firstChild.offsetWidth)/2+3,M=d.y*innerHeight;for(let E of x)Math.abs(E.x-y)<E.w+b&&Math.abs(E.y-M)<19&&(M=E.y-19);x.push({x:y,y:M,w:b}),m.style.transform=`translate(${y.toFixed(1)}px,${M.toFixed(1)}px)`}},along(h){for(let x=0;x<3;x++){let d=dt("tag"+x);d.firstChild.textContent=h[x]?.name||"",e[x]=0,d.style.opacity=0;for(let m of[d,dt("gm"+x)])m.style.setProperty("--c",h[x]?.css||"#8fcaff")}},async share(h,x){try{navigator.share&&matchMedia("(pointer:coarse)").matches?await navigator.share({title:Ue("title"),text:h,url:x}):(await navigator.clipboard.writeText(`${h} ${x}`),g.toast(Ue("shared")))}catch{}},meter(h){dt("olc").textContent=h},end(h,x){dt("etitle").textContent=Ue(h.ok?h.rec?"rec":"done":"late"),dt("ebig").textContent=h.ok?Ue("sec",jn(h.t,2)):Ue("left",Math.round(h.left)),dt("e1").textContent=Math.round(h.avg)+" "+Ue("kmh"),dt("e2").textContent=String(h.falls),dt("e3").textContent=Math.round(h.top)+" "+Ue("kmh"),dt("e4").textContent=h.best?Ue("sec",jn(h.best,2)):"\u2013",l=setTimeout(()=>{if(x)return x();g.show("end"),bg("again")},h.ok?1100:300)}},f=()=>{document.documentElement.lang=Uo(),document.title=Ue("title")+(Do?" \xB7 "+Ue(we.id+"_name"):"");for(let h of document.querySelectorAll("[data-t]"))h.textContent=Ue(h.dataset.t.replace("@",we.id+"_"));for(let h of document.querySelectorAll("[data-best]"))h.textContent=h.dataset.best?Ue("bestm",h.dataset.best):Ue("nobest");dt("bp").ariaLabel=Ue("pause"),dt("bu").textContent=Ue("b_push"),dt("how1").textContent=Ue(fu()?"how1r":"how1");for(let h of["side","side2"])dt(h).textContent=Ue("side"+ +fu());for(let h of["full","full2"])dt(h).textContent=Ue(bs.on?"full1":"full"),dt(h).hidden=Pm;g.sound(a),g.best(o)};f();for(let h of["side","side2"])dt(h).addEventListener("click",()=>{Cm(),f()});let p=h=>dt("inst").classList.toggle("on",h);for(let h of["full","full2"])dt(h).addEventListener("click",()=>{if(!bs.can)return p(!0);bt.set("tam",bs.on?0:1),bs.set(!bs.on)});dt("instok").addEventListener("click",()=>p(!1));for(let h of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(h,f);for(let h of["lang","lang2"])dt(h).addEventListener("click",x=>{Um(Uo()==="tr"?"en":"tr"),f(),i.lang?.(),x.currentTarget.blur()});return dt("time").textContent=jn(0),g}var Ko=i=>document.getElementById(i);function Sg(i){let e=Ko("pad"),t=Ko("knob"),n=Ko("hold"),s=Ko("bu"),r=Ko("bd"),a=null,o=0,l=0,c=null,u=()=>Ie(innerWidth*.075,46,74);function g(m){let y=u(),b=m-o;Math.abs(b)>y*1.35&&(o=m-Math.sign(b)*y*1.35,b=m-o);let M=Ie(b/y,-1,1),E=Math.max(0,Math.abs(M)-.06)/.94,T=E**1.25;i.r=M>0?T:0,i.l=M<0?T:0,t.style.setProperty("--x",(M*y*.8).toFixed(1)+"px")}function f(){a=null,i.l=i.r=0,t.classList.remove("on")}e.addEventListener("pointerdown",m=>{m.preventDefault(),a=m.pointerId,o=m.clientX;let y=e.getBoundingClientRect();t.style.left=m.clientX-y.left+"px",t.style.top=m.clientY-y.top+"px",t.classList.add("on"),d(e,m),g(m.clientX),++l>6&&e.classList.add("known")}),e.addEventListener("pointermove",m=>m.pointerId===a&&g(m.clientX));let p=(m,y)=>{let b=m.getBoundingClientRect();return Math.hypot(y.clientX-b.left-b.width/2,y.clientY-b.top-b.height/2)/(b.width/2)};function h(m){i.u=m===s?1:0,i.d=m===r?1:0,s.classList.toggle("on",m===s),r.classList.toggle("on",m===r)}let x=m=>h(p(r,m)<1.9&&p(r,m)<p(s,m)?r:s);n.addEventListener("pointerdown",m=>{m.preventDefault(),c=m.pointerId,d(n,m),x(m)}),n.addEventListener("pointermove",m=>m.pointerId===c&&x(m));function d(m,y){try{m.setPointerCapture(y.pointerId)}catch{}}for(let[m,y,b]of[[e,()=>a,f],[n,()=>c,()=>{c=null,h(null)}]]){for(let M of["pointerup","pointercancel","lostpointercapture"])m.addEventListener(M,E=>E.pointerId===y()&&b());m.addEventListener("touchstart",M=>M.cancelable&&M.preventDefault(),{passive:!1}),m.addEventListener("contextmenu",M=>M.preventDefault())}return{release(){f(),c=null,h(null)}}}var an=Z,gd=window.__dbgMode|0,iS=1/180,Vu=we.PAL,Ng=document.getElementById("c"),Ut=wg(),wi=new Xn(36,1,.12,we.far||9e3),Gu=new zn,yd=new zn,un,ct,Zt,Ps,ue,zr,hn,ls,Wu,Cs,Cn,Ln,$o=[],Ug=[],Jn=null,Oi,or,Qt;async function sS(){let i=await Nm(y=>Ut.progress(y*.9))?.9:0,e=0,t=25,n=0,s=()=>Ut.progress(n=Math.max(n,i+(1-i)*++e/Math.max(t,e)));un=new ou({canvas:Ng,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1});{let y=un.getContext();if(!y.getExtension("EXT_color_buffer_float")&&!y.getExtension("EXT_color_buffer_half_float"))throw new Error("no float render targets")}un.autoClear=!1,un.toneMapping=gi,Tt.enabled=!1,un.outputColorSpace=xr;let r=Math.min(En.aniso,un.capabilities.getMaxAnisotropy()),a=y=>({value:y});ct={uCam:a(new an),uTime:a(0),uNoise:a(t0()),uPano:a(null),uSkyTop:a(new an),uSkyMid:a(new an),uSkyLow:a(new an),uCloud:a(new an),uLit:a(new an),uShade:a(new an),uNearSnow:a(new an),uSun:a(new an(0,1,0)),uAtm:a(new je),uCl:a(new je),uShear:a(0),uLift:a(new je),uLiftZ:a(new Ce(0,1)),uLiftA:a(new je),uLiftB:a(new je),uLiftX:a(new je),uLiftW:a(new je(0,1,0,0)),uLiftH:a(0),uWarp:a(new an),uBias:a(-.5),uIrr:a(null),uGls:a(null),uPlane:a(new je(0,1,0,0)),uFog:a(new je(0,.12,.03,10)),uWind:a(new Ce(1,0)),uPix:a(.001),uDim:a(new an(1,1,1))},Fn&&(Jn={rt:new Ht(En.shadow,En.shadow,{minFilter:At,magFilter:At}),cam:new fa(-1.75,1.75,1.75,-1.75,.2,26)},Jn.rt.depthTexture=new ai(En.shadow,En.shadow),Jn.rt.depthTexture.minFilter=Jn.rt.depthTexture.magFilter=At,Object.assign(ct,{uSunC:a(new an(...we.sunC)),uSkyC:a(new an(...we.skyC)),uSunK:a(1),tShadow:a(Jn.rt.depthTexture),uShM:a(new $e),uSh:a(new je(25.8,3.5,.8,0))}));let o=async(y,b)=>{let M=new bn(await Js(y));return M.flipY=!1,M.generateMipmaps=!0,M.minFilter=Rn,M.anisotropy=r,b&&(M.wrapS=M.wrapT=Yn),M.needsUpdate=!0,s(),M};Zt=xi?await Vm():await Qm(),ln&&(t=16+["yol","yrn","yan","rnk"].reduce((y,b)=>y+Zt.meta[b].n,4)),Ps=$m(Zt,{spray:(y,b)=>Kt.falling||ls.emit(b?y*Nt(.25,.8,Math.max(ue.snow,ue.deep)):y,b,ue,Zt.scenes[er(ue.s-Is.back)]),thud:()=>_n.knock(),end:dS}),{G:ue,K:zr}=Ps,s(),Wu=await l0(ct,r),Gu.add(Wu.mesh),Wu.mesh.visible=!xi,ls=g0(Zt,ct),Cn=u0(un,ct),Ln=p0(un,Xu,()=>{try{let y=JSON.parse(bt.get("kalite."+we.id)||"null");y&&Math.abs(y.px/Hg()-1)<.12&&Ln.restore(y)}catch{}});let l=async(y,b)=>Eg(y,b.n,s,r),{meta:c}=Zt,u=null;if(ln){let[y,b,M,E,T]=[await l("yol",c.yol),await l("yrn",c.yrn),await l("ince",{n:4}),await l("yan",c.yan),await l("rnk",c.rnk)];u={light:E,colour:T},Cs=If(Zt,ct,Ef(un),{light:y,colour:b,fine:M},u)}else xi||(Cs=If(Zt,ct,Ef(un),await Eg("yol",c.tiles,s,r)));s();let g=await o("rock.jpg",!0),f=await Promise.all(we.photos.map(y=>o(we.dir+y))),p=we.photoLimit,h=ln?await o(we.dir+"uzak.webp"):null,x=ln?await o(we.dir+"ucurum.webp"):null,d=Fn&&!ln||xi?null:await o(we.dir+"bitki.webp"),m=Zt.scenes.length-1;xi&&(Cs=Wm(un,Zt,ct,{grain:await o(we.dir+"tane.avif",!0),small:await Gm(un,Zt.meta.near.length),signs:await o(we.dir+"nesne.avif"),aniso:r}),await Cs.ready(+new URLSearchParams(location.search).get("bas")||Dn)),Zt.scenes.forEach((y,b)=>{let M=Cs.scenes[b].group;if(xi)$o[b]={group:new dn,update(){}},y.props=new dn;else{let E=y.cam||{x:0,y:0,z:0,yaw:0,hy:0,f:1,roll:0},T=h?Ym(ct,Sf(y),h,x,Zt.meta.uzak,Zt.meta.ucurum):new pt(Sf(y),new ot({vertexShader:w0,fragmentShader:S0,side:Vt,uniforms:{...ct,uRock:a(g),uPhoto:a(f[b]||null),uPC:a(new je(E.x,E.y,E.z,E.yaw)),uPQ:a(new je(E.hy,E.f,E.roll,(p?.[b]||0)/2048)),uScene:a(b)}}));if(T.frustumCulled=!1,T.renderOrder=3,$o[b]=d?dg(Zt,y,ct,d,u):{group:new dn,update(){}},y.props=hg(Zt,y,ct),M.add(T,y.props,$o[b].group),h){let v=y.path((Dn+ei)/2),[_,R]=we.windDir;M.add(Zm(ct,h,Zt.meta.uzak,Zt.meta.sea,y.meta.far.slice(3),Xm(y,Zt.meta),new Ce(Math.cos(v.th)*_+Math.sin(v.th)*R,Math.sin(v.th)*_-Math.cos(v.th)*R).normalize()))}}for(let[E,T,v]of[[Dn+9,"start",b===0],[ei,"finish",b===m]])if(v){let _=fg(Zt,y,ct,E,T);Ug.push(_),M.add(_)}M.visible=!1,Gu.add(M)}),hn=await L0(y=>o(y),ct),Kt.use(hn.falls,Zt.edges),yd.add(hn.group),Oi=[0,1,2].map(()=>N0(hn,Zt)),Gu.add(hn.shadow,...Oi.map(y=>y.shadow),ls.tracks),_g();for(let y of[...f,g])un.initTexture(y)}var rS=new Set(["yrn","rnk"]);async function Eg(i,e,t,n){let s=we.roadFile||"jpg",r=un.getContext(),a=r.TEXTURE_2D_ARRAY,[o,l]=s==="webp"&&!rS.has(i)?[r.R8,r.RED]:[r.RGBA8,r.RGBA],c=r.createTexture(),u=()=>un.state.bindTexture(a,c);for(let f=0;f<e;f++){let p=await Js(`${we.dir}${i}${String(f).padStart(2,"0")}.${s}`);u(),f||r.texStorage3D(a,Math.floor(Math.log2(Math.max(p.width,p.height)))+1,o,p.width,p.height,e),r.texSubImage3D(a,0,0,0,f,p.width,p.height,1,l,r.UNSIGNED_BYTE,p),p.close(),t()}r.generateMipmap(a);for(let[f,p]of[[r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR],[r.TEXTURE_MAG_FILTER,r.LINEAR],[r.TEXTURE_WRAP_S,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE],[r.TEXTURE_WRAP_T,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE]])r.texParameteri(a,f,p);let g=r.getExtension("EXT_texture_filter_anisotropic");return g&&r.texParameterf(a,g.TEXTURE_MAX_ANISOTROPY_EXT,n),new Ki(c)}function aS(i){let e=ws.map(c=>Je(c-45,c+45,i)),t=ws.length>1&&e[1]>0?1:0,n=ws.length?e[t]:0,s=Vu[t],r=Vu[Math.min(t+1,Vu.length-1)],a=c=>Nt(s[c],r[c],n);for(let[c,u]of[["uSkyTop","top"],["uSkyMid","mid"],["uSkyLow","low"],["uCloud","cloud"],["uLit","lit"],["uShade","shade"],["uNearSnow","near"],["uSun","sun"]])ct[c].value.copy(s[u]).lerp(r[u],n);ct.uSun.value.normalize();let o=Math.max(0,...ws.map(c=>Math.exp(-(((i-c+2)/34)**4)))),l=Math.max(0,...ws.map(c=>Math.exp(-(((i-c)/80)**2))));return ct.uAtm.value.set(a("fog"),o*1.45+l*.022,Math.min(1.15,(a("drift")+l*.6)*(Fn?.42+.8*ue.gust:1)),a("hide")),ct.uCl.value.set(...s.cl.map((c,u)=>Nt(c,r.cl[u],n))),{flakes:a("flakes")+l*1300,wind:a("wind")+l*7}}function oS(i,e){let t=i.path(e),n=Math.cos(t.th),s=Math.sin(t.th),[r,a,o,l]=we.snow;i.at(e,Is.d,0,hd),i.at(e+8,Is.d,0,fd),fd.sub(hd).normalize(),sr.set(n,0,s).cross(fd).normalize(),sr.y<0&&sr.negate(),ct.uPlane.value.set(sr.x,sr.y,sr.z,-sr.dot(hd)),ct.uWind.value.set(n*we.windDir[0]+s*we.windDir[1],s*we.windDir[0]-n*we.windDir[1]),ct.uFog.value.set(r*ct.uAtm.value.z*(.4+.75*ue.gust),a*(.85+.5*ue.gust),o,l)}var Tg=new an,as=new an;function lS(i,e,t){let n=e.sunAt(ue.s);ct.uSunK.value+=(n-ct.uSunK.value)*Math.min(1,i>0?i*2:1);let s=ct.uSunK.value;ct.uNearSnow.value.set(Nt(.5,.8,s),Nt(.6,.79,s),Nt(.74,.76,s));let r=Kt.falling?Kt.falling.w:0,a=1.75+.85*r;ud.copy(Kt.at).y+=.9-.4*r,Jn.cam.right!==a&&(Object.assign(Jn.cam,{left:-a,right:a,top:a,bottom:-a}).updateProjectionMatrix(),ct.uSh.value.y=2*a),Jn.cam.position.copy(ud).addScaledVector(ct.uSun.value,12),Jn.cam.up.set(0,1,0),Jn.cam.lookAt(ud),Jn.cam.updateMatrixWorld(!0),ct.uShM.value.multiplyMatrices(Jn.cam.projectionMatrix,Jn.cam.matrixWorldInverse),ct.uSh.value.z=.55+.3*s;let o=hn.mesh.material;hn.mesh.material=hn.depthMat,un.setRenderTarget(Jn.rt),un.clear(),un.render(yd,Jn.cam),hn.mesh.material=o,Tg.copy(wi.position).addScaledVector(ct.uSun.value,1e3),as.copy(Tg).project(wi);let l=as.z<1&&Math.abs(as.x)<1.15&&Math.abs(as.y)<1.15,c=Math.hypot(as.x,as.y*.6);as.set(as.x*.5+.5,as.y*.5+.5,l?.55*s*Je(.16,.34,c):0)}var Kt=Cu(),{view:Is}=Kt,ud=new an,hd=new an,fd=new an,sr=new an,dd=new an,Jo=new an,pd=new an,Ag=new an,Pa=new an,el=k0(),Rg=!1,Ls=0,Yu=0,Si=null,Ia=null;function Cg(i,e){Ia={ride:i,name:e},!Qt?.racing&&(ue.mode==="menu"||ue.mode==="count")&&_d()}function _d(){Ia&&(Si=Ia.ride&&{name:Ia.name,player:z0(Ia.ride,ki)}),Ia=null,Oi.forEach((i,e)=>i.be(!e&&Si?.player||null,Si?.name)),kg(Si?[Si]:[],[0,0,0,0])}function kg(i,e){Cn.riders(i.length),Ut.along(i),hn.mesh.material.uniforms.uTint.value.set(...e)}var cS=0,rr=0,Fa=0,Lg=-1,Md=null;function uS(i){let e=Kt.falling;if(e&&i>0){Pa.copy(Kt.at).sub(Ag).divideScalar(i),Pa.length()>40&&Pa.set(0,0,0);let t=Math.hypot(Pa.x,Pa.z),n=Math.max(ue.snow,ue.deep,.12),s=Kt.struck(ue),r=t*i*(2+13*n)+(s?10+44*n:0),a=hn.touching();ls.scrape(Math.floor(r)+(Math.random()<r%1?1:0),a,Pa,s?1.1:0,n),a.length&&(Fa=Math.min(1,Fa+i*2.4*n*Math.min(1,.3+t/4)+(s?.22*n:0))),s&&(_n.thud(),ue.shake=Math.max(ue.shake,.3))}e||(Fa=Math.max(0,Fa-i*(.03+.0026*ue.v))),hn.mesh.material.uniforms.uCaked.value=Fa,Ag.copy(Kt.at),rr=e?Je(.85,.995,ue.fall):Math.max(0,rr-i/.8),ls.veil(e?rr:rr*rr,!!e)}function Og(i,e){if(Fn){let t=ct.uSkyC.value,n=ct.uSunC.value,s=ct.uSun.value.y*ct.uSunK.value,r=Nt(.42,1,e.snow);i.uGc.value.set((t.x+n.x*s)*r,(t.y+n.y*s)*r,(t.z+n.z*s)*r)}else{let t=ct.uNearSnow.value,n=Nt(.8,.98,e.snow);i.uGc.value.set((t.x*n)**2.2,(t.y*n)**2.2,(t.z*n)**2.2)}}function hS(i,e){hn.update(Kt.root,Kt.place(ue,i,ue.mode==="run"?zr.r-zr.l:0,e,Md),Kt.board);let t=!!Kt.falling;t&&!Rg&&el.fell(ue.runT-ue.fall*ki,Kt.falling.no),Rg=t,Og(hn.mesh.material.uniforms,ue);{let n=i.path(ue.s).th,s=Math.sin(n),r=Math.cos(n),[a,o]=Zt.edges(ue.s);ls.roll(hn.wheels,hn.wheels.map(l=>{let c=l.x-Kt.at.x,u=l.z-Kt.at.z,g=ue.s+s*c-r*u,f=ue.d+r*c+s*u;return t||ue.mode==="menu"?0:f<a||f>o?1:Zt.snowAt(g,f)}))}hn.mesh.material.uniforms.uSnowy.value=we.snowy(ue.s,Je),Kt.under(hn.shadow.matrix,hn.half()),hn.shadow.matrixWorldNeedsUpdate=!0,uS(e)}function Qo(i,e=!1){let t=Kt.back(ue),n=ue.s-Is.back,s=er(n),r=Zt.scenes[s],a=aS(n);if(Cs.scenes.forEach((o,l)=>{o.group.visible=l===s}),Cs.scenes[s].update(n,we.view[s]),$o[s].update(n),r.props.userData.tick?.(ue.s),ct.uShear.value=r.m,ct.uLift.value.set(r.liftU.on,r.liftU.zf,1/r.liftU.sc,0),ct.uLiftZ.value.fromArray(r.liftU.zr),ct.uLiftA.value.fromArray(r.liftU.a),ct.uLiftB.value.fromArray(r.liftU.b),ct.uLiftX.value.fromArray(r.liftU.x),ct.uLiftW.value.fromArray(r.liftU.w),ct.uLiftH.value=r.liftU.h,r.warp?ct.uWarp.value.set(r.warp.u0,r.warp.c,r.warp.w):ct.uWarp.value.set(0,0,1),Ps.setBack(Is.back),Kt.camera(wi,ue,r,i,Cn.width/Cn.height,Md),hS(r,i),xi){let o=Cs.late(wi,ue.s,ue.v,i,n);Cn.expose(o.expo),ct.uDim.value.copy(o.dim)}for(let o of Oi)o.step(Ls,ue,r,i,Og);if(Ut.tags(Oi.map((o,l)=>{let c=o.player&&o.alpha>.05?Je(6,13,o.ahead)*Math.min(1,o.alpha*1.6):0,u=sr.set(o.head.x,o.head.y+.42,o.head.z).project(wi);return{i:l,on:c,x:u.x*.5+.5,y:.5-u.y*.5,far:o.ahead}}).sort((o,l)=>o.far-l.far)),ct.uCam.value.copy(wi.position),ct.uTime.value=ue.t,ct.uBias.value=Math.log2(Cn.scale)-.35,(s!==Lg||t)&&(Cn.cut(),dd.copy(wi.position),Lg=s),Fn){let o=r.path(n).th,l=a.wind*(.8+.6*ue.gust),[c,u]=we.windDir;pd.set(l*(Math.cos(o)*c+Math.sin(o)*u),-.25,l*(Math.sin(o)*c-Math.cos(o)*u))}else pd.set(a.wind*(.8+.5*ue.gust),-.9,1.2);i>0?Jo.copy(wi.position).sub(dd).divideScalar(i):Jo.set(0,0,0),Jo.length()>40&&Jo.set(0,0,0),dd.copy(wi.position),ls.update(i,wi,Jo,pd,a.flakes),(!Fn||cS++<3)&&Wu.update(un),Fn&&lS(i,r,n),oS(r,n),Cn.render({cam:wi,dt:i,shutter:we.shutter||iS,worldScene:Gu,skater:{scene:yd,mesh:hn.mesh,parts:hn.parts,loose:!!Kt.falling},others:Oi.filter(o=>o.player),overlay:ls.overlay,sunAt:Fn?as:null,rehearse:e})}function Xu(i=Ln.now[0],e=Ln.now[1]){let t=Math.min(En.dpr,devicePixelRatio||1),n=Math.max(320,innerWidth)*t,s=Math.max(240,innerHeight)*t,r=i*Math.min(1,Math.sqrt(En.px/(n*s)),un.capabilities.maxTextureSize/Math.max(n,s));n=Math.round(n*r),s=Math.round(s*r),n!==Cn.width||s!==Cn.height?(un.setPixelRatio(1),un.setSize(n,s,!1),Cn.resize(n,s,e),Ln.pause()):e!==Cn.scale&&Cn.setScale(e)}var Pg=0;function vd(){Xu();let i=()=>ue.mode==="pause"&&!du();i()&&(Qo(0),clearTimeout(Pg),Pg=setTimeout(()=>{for(let e=0;e<12&&i();e++)Qo(0)},150))}var bd=null,Bg=0,jo=null;function ar(i){!i&&Qt.inRoom||(_n.start(),bs.can&&bt.get("tam")==="1"&&bs.set(!0),clearTimeout(Bg),Ps.restart(),Kt.back(ue),Kt.motion.reset(ue),i?(ue.d=i.d,Oi.forEach((e,t)=>e.be(i.others[t]?.player||null,i.others[t]?.name,i.others[t]?.tint,!0)),kg(i.others,i.tint)):_d(),Ls=Yu=0,el.start(ue),Object.assign(os,{n:0,ms:0,slow:0,worst:0}),ls.clear(),rr=Fa=0,Is.d=.4,bd=null,Ut.show("hud"),Cn.cut(),Ln.measure(9))}function Hu(){if(!(ue.mode!=="run"&&ue.mode!=="count")){if(Qt.racing)return jo.release(),Qt.show();bd=ue.mode,ue.mode="pause",jo.release(),Ut.show("pause"),_n.quiet()}}function fS(){Ut.sound(_n.toggle()),Ut.toast(Ue("s_"+_n.level))}function md(){ue.mode==="pause"&&(_n.start(),ue.mode=bd,Ln.pause(),Ln.measure(9),Ut.show("hud"))}var zg=()=>parseFloat(bt.get(Bo(Ni)))||we.id==="no"&&parseFloat(bt.get("best"))||null,Hg=()=>Math.round(innerWidth*innerHeight*(devicePixelRatio||1)**2);function dS(i){bt.set("kalite."+we.id,JSON.stringify({...Ln.state,px:Hg()}));let e=zg(),t=i.ok&&(!e||i.t<e);t&&bt.set(Bo(Ni),i.t),_n.finish(i.ok),Lm&&Ut.meter(pS()),Ut.end({...i,rec:t,best:t?i.t:e},Qt.racing&&Qt.show),Qt.racing?Qt.finish(i):Si&&(Yu=(i.ok?i.t:ue.runT)-(i.ok?Si.player.total:Si.player.when(ue.s))),or.done(i,i.ok&&yS?el.ride(i.t):null)}var os={n:0,ms:0,slow:0,worst:0};function pS(){let i=Ln.info,e=1e3/i.refresh;return`${Ue("fps",jn(1e3*os.n/Math.max(1,os.ms)))} \xB7 >34 ms: ${os.slow} \xB7 max ${Math.round(os.worst)} ms \xB7 ${Cn.width}\xD7${Cn.height} (${i.level}${i.half?"\xBD":""}) \xB7 ${[30,60,90,120].find(t=>Math.abs(t-e)<t*.12)||Math.round(e)} Hz`}var mS=Math.round(Math.atan2(...we.windDir??[.98723,.15932])*180/Math.PI),Ig=()=>location.assign(location.pathname),Fg={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d"};function gS(){jo=Sg(zr),addEventListener("pointerdown",e=>e.pointerType==="touch"&&hu(!0),!0),yf.addEventListener("change",()=>du()?Qt.racing?jo.release():Hu():vd());for(let e of["pointerup","touchend","keydown"])addEventListener(e,_n.wake,!0);addEventListener("keydown",e=>{if(or.busy){e.code==="Escape"&&or.close();return}if(Qt.busy){e.code==="Escape"&&!Qt.inRoom?Qt.close():(e.code==="Escape"||e.code==="KeyP")&&Qt.racing&&(ue.mode==="run"||ue.mode==="count")&&Ut.show("hud");return}if(e.metaKey||e.ctrlKey||e.altKey||ue.mode==="load")return;let t=Fg[e.code],n=e.code==="Enter"||e.code==="Space";if(!(n&&e.target.closest?.("a, button"))){if(t){zr[t]=1,hu(!1),e.preventDefault(),ue.mode==="menu"&&t==="u"&&!e.repeat&&ar();return}e.repeat||(n?(e.preventDefault(),ue.mode==="menu"||ue.mode==="end"?ar():ue.mode==="pause"&&md()):e.code==="KeyR"?ar():e.code==="KeyM"?fS():e.code==="Escape"&&(ue.mode==="end"||ue.mode==="menu")?Ig():(e.code==="Escape"||e.code==="KeyP")&&(ue.mode==="pause"?md():Hu()))}}),addEventListener("keyup",e=>{let t=Fg[e.code];t&&(zr[t]=0)});let i=()=>{Ps.release(),Qt.racing?jo.release():gd!==1&&Hu()};addEventListener("blur",i),document.addEventListener("visibilitychange",()=>{document.hidden&&i(),_n.sleep(document.hidden)}),Ut.on("lang",()=>{Ug.forEach(e=>e.userData.relabel()),or.paint(),Qt.paint()}),Ut.on("maps",Ig),Ut.on("start",()=>ar()),Ut.on("again",()=>ar()),Ut.on("resume",md),Ut.on("pause",Hu),Ut.sound(_n.level),Ut.on("mute",()=>Ut.sound(_n.toggle())),addEventListener("resize",vd),Ng.addEventListener("webglcontextlost",e=>{e.preventDefault(),ue.mode="load",Ps.release(),_n.sleep(!0),Ut.show("load"),Ut.fail("lost")})}function vS(){if(!Qt.racing)return Si&&{name:Si.name,by:Yu};let i=Oi.filter(e=>e.player&&!e.player.gone(Ls)).map(e=>({name:e.name,by:Ls-e.player.when(ue.s)})).sort((e,t)=>Math.abs(e.by)-Math.abs(t.by))[0];return i&&ue.mode==="run"?{...i,rank:Qt.rank(ue)}:null}function xS(){Object.assign(ue,{mode:"menu",count:0,s:we.menu[0],d:we.menu[1],v:0,fall:0,psi:0,phi:0,slip:0,tuck:0,push:0,brake:0,steer:0,stand:1}),Kt.back(ue),Kt.motion.reset(ue),Object.assign(Is,{back:4.75,d:ue.d*.72+.06,yaw:0,roll:0,low:0,fov:37}),_d(),Ls=0,_n.quiet(),Cn.cut()}var Vg=location.hash==="#demo",yS=!Vg||/[?&]net=local\b/.test(location.search),xd=()=>`${screen.width},${screen.height},${screen.availLeft},${screen.availTop},${devicePixelRatio}`,qu=0,Dg=xd();function Gg(i){requestAnimationFrame(Gg);let e=i-qu;if(xd()!==Dg&&(Dg=xd(),vd(),Ln.measure(9)),ue.mode==="pause"||ue.mode==="load"||du()||Ln.measuring(e)){qu=i;return}if(Ln.update(e,ue.mode!=="run"),Ln.skip())return;ue.mode==="run"&&e<1e3&&(os.n++,os.ms+=e,e>34.5&&os.slow++,os.worst=Math.max(os.worst,e)),qu=i;let t=Ie(e/1e3,.001,.05);if(ue.mode==="count"){let n=Math.ceil(ue.count);ue.count=Qt.racing?-Qt.time():ue.count-t;let s=Math.ceil(ue.count);s!==n&&(s<=0&&(ue.mode="run"),_n.beep(s<=0)),Ut.count(ue.mode==="run"?Ue("go"):s>3&&Qt.racing?Ue("l_set"):String(Ie(s,1,3))),ue.mode==="run"&&(Bg=setTimeout(()=>Ut.count(""),700)),ue.t+=t}else ue.mode==="menu"&&(ue.t+=t,ue.s=we.menu[0],ue.d=we.menu[1],ue.v=0);if(ue.stand+=((ue.v<.5&&ue.push<.2&&!(ue.fall>0)?1:0)-ue.stand)*Math.min(1,t*5),Vg&&ue.mode==="run"&&Ps.demo(),ue.mode==="run"||ue.mode==="end"){let n=Math.ceil(t*90-1e-6);for(let s=0;s<n;s++)Ps.step(t/n),ue.mode==="run"&&el.note(ue,ue.runT);if(Ls+=t,Qt.racing){Ls=Qt.time();let s=Ls-ue.runT;ue.mode==="run"&&s>.12&&(ue.runT+=s,ue.time-=s),Qt.step(ue,Kt.falling)}else Si&&ue.mode==="run"&&(Yu=ue.runT-Si.player.when(ue.s))}Ln.begin(),Qo(t),Ln.end(),ue.mode!=="menu"&&Ut.hud({time:ue.runT,v:ue.v*3.6,s:(ue.s-Dn)/(ei-Dn),joins:ws.map(n=>(n-Dn)/(ei-Dn)),push:ue.v<bf,snow:ue.snow,deep:ue.deep,gust:ue.mode==="run"&&we.gustHud(ue.s)?ue.gust:0,gustSoon:ue.mode==="run"&&we.gustHud(ue.s+ue.v*1.6)?ue.gustSoon:0,windAng:mS,scene:we.place?we.place(ue.s):we.id+er(ue.s),bend:ue.mode==="run"&&!(ue.fall>0)?ue.bend:0,bendV:ue.bendV*3.6,over:ue.over,others:Oi.filter(n=>n.player).map(n=>({s:(n.R.s-Dn)/(ei-Dn)})),gap:vS()}),_n.update({on:ue.mode==="run"||ue.mode==="count"||ue.mode==="end",over:ue.mode==="end",v:ue.v,snow:ue.snow,deep:ue.deep,wind:Vu[er(ue.s)].wind/12,inside:xi?1-Zt.fv.dayAt(ue.s):0,gust:ue.gust,brake:ue.brake,fall:ue.fall,push:ue.push,ph:ue.ph,tuck:ue.tuck,steer:ue.steer,slip:ue.slip,s:ue.s})}(async()=>{if(!Do)return Ut.choose();let i=!1;try{await sS(),Xu(),ue.mode="menu",ue.s=we.menu[0],ue.d=we.menu[1],Object.assign(Is,{back:4.75,d:ue.d*.72+.06,fov:37});for(let e=0;e<12;e++)ue.t+=1/60,e<3&&(rr=.5),e===3&&(rr=0),Qo(1/60,e<3);Ut.best(zg()),or=Y0({ui:Ut,against:Cg,begin:ar}),Qt=j0({ui:Ut,askName:or.named,race:ar,back:xS}),gS(),Ut.show("menu"),or.start(),Qt.start(),i=!0}catch(e){console.error(e),Ut.fail(/^\S+ \d{3}$|fetch|network|load failed/i.test(String(e?.message))?"net":"")}i&&(gd&&(window.__g={G:ue,K:zr,W:Zt,M:we,sceneAt:er,U:ct,view:Is,plants:$o,frame:Qo,game:Ps,begin:ar,resize:Xu,ui:Ut,pipe:Cn,quality:Ln,cam:wi,gl:un,SK:hn,Sound:_n,get ghost(){return Oi[0]},crew:Oi,board:or,live:Qt,against:Cg,pack:Pu,foeAt:e=>{Ls=e},notes:el,fx:ls,ground:Cs,ride:Kt,set:e=>{Md=e},sceneIdx:er},window.__ready=!0),gd!==1&&(Ln.measure(26),requestAnimationFrame(e=>{qu=e,Gg(e)})))})();})();
