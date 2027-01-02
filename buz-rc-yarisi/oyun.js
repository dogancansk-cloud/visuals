(()=>{var Zv=Object.defineProperty;var zp=(i,t)=>{for(var e in t)Zv(i,e,{get:t[e],enumerable:!0})};var xm=0,If=1,ym=2;var fl=1,_m=2,Wa=3,os=0,_n=1,Ae=2,zr=0,qa=1,Pf=2,Lf=3,Df=4,rr=5;var Br=100,Mm=101,bm=102,Sm=103,Em=104,Xa=200,Or=201,Tm=202,wm=203,Nf=204,Hr=205,Am=206,Rm=207,hh=208,Cm=209,Im=210,Pm=211,Lm=212,Dm=213,Nm=214,Rc=0,Cc=1,Ic=2,Na=3,Pc=4,Lc=5,Dc=6,Nc=7,Uf=0,Um=1,km=2,Si=0,kf=1,Ff=2,zf=3,Bf=4,Of=5,Hf=6,Gf=7;var Vf=300,Us=301,ar=302,dl=303,pl=304,es=1e3,ii=1001,Uc=1002,He=1003,uh=1004;var Wf=1005;var Te=1006,Fm=1007;var cn=1008;var an=1009,qf=1010,Xf=1011,Ya=1012,fh=1013,Ln=1014,Xn=1015,Mn=1016,dh=1017,ph=1018,Gr=1020,Yf=35902,Kf=35899,Zf=1021,$f=1022,Yn=1023,ns=1026,ls=1027,Ei=1028,mh=1029,cs=1030,gh=1031;var vh=1033,ml=33776,gl=33777,vl=33778,xl=33779,xh=35840,yh=35841,_h=35842,Mh=35843,bh=36196,Sh=37492,Eh=37496,Th=37488,wh=37489,yl=37490,Ah=37491,Rh=37808,Ch=37809,Ih=37810,Ph=37811,Lh=37812,Dh=37813,Nh=37814,Uh=37815,kh=37816,Fh=37817,zh=37818,Bh=37819,Oh=37820,Hh=37821,Gh=36492,Vh=36494,Wh=36495,qh=36283,Xh=36284,_l=36285,Yh=36286;var Go=2300,kc=2301,wc=2302,Mf=2303,bf=2400,Sf=2401,Ef=2402;var zm=3200;var Jf=0,Bm=1,Ti="",Vn="srgb",Cr="srgb-linear",Vo="linear",Fe="srgb";var Ac=7680;var Om=519,Hm=512,Gm=513,Vm=514,Ml=515,Wm=516,qm=517,jf=518,Qf=519,Xm=35044,Oi=35048;var td="300 es",_i=2e3,Wo=2001;function $v(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Jv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jv.Float16Array=Float16Array);function jv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ym(){let i=qo("canvas");return i.style.display="block",i}var Bp={},Ua=null;function ed(...i){let t="THREE."+i.shift();Ua?Ua("log",t,...i):console.log(t,...i)}function Km(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=Km(i);let t="THREE."+i.shift();if(Ua)Ua("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=Km(i);let t="THREE."+i.shift();if(Ua)Ua("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ts(...i){let t=i.join(" ");t in Bp||(Bp[t]=!0,te(...i))}function Zm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $m={[Rc]:Rc,[Ic]:Dc,[Pc]:Pc,[Na]:Lc,[Cc]:Cc,[Dc]:Ic,[Nc]:Nc,[Lc]:Na},is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ku=Math.PI/180,Fc=180/Math.PI;function Ka(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Qv(i,t){return(i%t+t)%t}function Zu(i,t,e){return(1-e)*i+e*t}function Kh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function nd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=nd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ex(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=nd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ld=class ld{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ld.prototype.isVector2=!0;var Tt=ld,Wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cd=class cd{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Op.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Op.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $u.copy(this).projectOnVector(t),this.sub($u)}reflect(t){return this.sub($u.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cd.prototype.isVector3=!0;var V=cd,$u=new V,Op=new Wn,hd=class hd{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],M=s[4],y=s[7],b=s[2],S=s[5],x=s[8];return r[0]=a*v+o*_+l*b,r[3]=a*m+o*M+l*S,r[6]=a*g+o*y+l*x,r[1]=c*v+h*_+u*b,r[4]=c*m+h*M+u*S,r[7]=c*g+h*y+u*x,r[2]=d*v+f*_+p*b,r[5]=d*m+f*M+p*S,r[8]=d*g+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ju.makeScale(t,e)),this}rotate(t){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ju.makeRotation(-t)),this}translate(t,e){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ju.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hd.prototype.isMatrix3=!0;var re=hd,Ju=new re,Hp=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nx(){let i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=La(s.r),s.g=La(s.g),s.b=La(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:t,whitePoint:n,transfer:Vo,toXYZ:Hp,fromXYZ:Gp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:Hp,fromXYZ:Gp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),i}var be=nx();function Ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function La(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xa,zc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xa===void 0&&(xa=qo("canvas")),xa.width=t.width,xa.height=t.height;let s=xa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xa}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ns(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ns(e[n]/255)*255):e[n]=Ns(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ix=0,ka=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Ka(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ju(s[a].image)):r.push(ju(s[a]))}else r=ju(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ju(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var sx=0,Qu=new V,In=class i extends is{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=Te,a=cn,o=Yn,l=an,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Ka(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qu).x}get height(){return this.source.getSize(Qu).y}get depth(){return this.source.getSize(Qu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Vf;In.DEFAULT_ANISOTROPY=1;var ud=class ud{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,b=(g+1)/2,S=(h+d)/4,x=(u+v)/4,E=(p+m)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ud.prototype.isVector4=!0;var ae=ud,Bc=class extends is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ka(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ch=class ch{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ch().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ya.setFromMatrixColumn(t,0).length(),r=1/ya.setFromMatrixColumn(t,1).length(),a=1/ya.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rx,t,ax)}lookAt(t,e,n){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),$s.crossVectors(n,li),$s.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),$s.crossVectors(n,li)),$s.normalize(),jl.crossVectors(li,$s),s[0]=$s.x,s[4]=jl.x,s[8]=li.x,s[1]=$s.y,s[5]=jl.y,s[9]=li.y,s[2]=$s.z,s[6]=jl.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],M=n[7],y=n[11],b=n[15],S=s[0],x=s[4],E=s[8],R=s[12],T=s[1],I=s[5],P=s[9],A=s[13],D=s[2],O=s[6],U=s[10],L=s[14],k=s[3],z=s[7],H=s[11],Y=s[15];return r[0]=a*S+o*T+l*D+c*k,r[4]=a*x+o*I+l*O+c*z,r[8]=a*E+o*P+l*U+c*H,r[12]=a*R+o*A+l*L+c*Y,r[1]=h*S+u*T+d*D+f*k,r[5]=h*x+u*I+d*O+f*z,r[9]=h*E+u*P+d*U+f*H,r[13]=h*R+u*A+d*L+f*Y,r[2]=p*S+v*T+m*D+g*k,r[6]=p*x+v*I+m*O+g*z,r[10]=p*E+v*P+m*U+g*H,r[14]=p*R+v*A+m*L+g*Y,r[3]=_*S+M*T+y*D+b*k,r[7]=_*x+M*I+y*O+b*z,r[11]=_*E+M*P+y*U+b*H,r[15]=_*R+M*A+y*L+b*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*f-c*d,M=o*f-c*u,y=o*d-l*u,b=a*f-c*h,S=a*d-l*h,x=a*u-o*h;return e*(v*_-m*M+g*y)-n*(p*_-m*b+g*S)+s*(p*M-v*b+g*x)-r*(p*y-v*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,M=e*l-s*a,y=e*c-r*a,b=n*l-s*o,S=n*c-r*o,x=s*c-r*l,E=h*v-u*p,R=h*m-d*p,T=h*g-f*p,I=u*m-d*v,P=u*g-f*v,A=d*g-f*m,D=_*A-M*P+y*I+b*T-S*R+x*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/D;return t[0]=(o*A-l*P+c*I)*O,t[1]=(s*P-n*A-r*I)*O,t[2]=(v*x-m*S+g*b)*O,t[3]=(d*S-u*x-f*b)*O,t[4]=(l*T-a*A-c*R)*O,t[5]=(e*A-s*T+r*R)*O,t[6]=(m*y-p*x-g*M)*O,t[7]=(h*x-d*y+f*M)*O,t[8]=(a*P-o*T+c*E)*O,t[9]=(n*T-e*P-r*E)*O,t[10]=(p*S-v*y+g*_)*O,t[11]=(u*y-h*S-f*_)*O,t[12]=(o*R-a*I-l*E)*O,t[13]=(e*I-n*R+s*E)*O,t[14]=(v*M-p*b-m*_)*O,t[15]=(h*b-u*M+d*_)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,v=a*h,m=a*u,g=o*u,_=l*c,M=l*h,y=l*u,b=n.x,S=n.y,x=n.z;return s[0]=(1-(v+g))*b,s[1]=(f+y)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(p+M)*x,s[9]=(m-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ya.set(s[0],s[1],s[2]).length(),o=ya.set(s[4],s[5],s[6]).length(),l=ya.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let c=1/a,h=1/o,u=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=_i,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===_i)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Wo)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_i,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===_i)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Wo)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ch.prototype.isMatrix4=!0;var de=ch,ya=new V,Ni=new de,rx=new V(0,0,0),ax=new V(1,1,1),$s=new V,jl=new V,li=new V,Vp=new de,Wp=new Wn,Mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wp.setFromEuler(this),this.setFromQuaternion(Wp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ox=0,qp=new V,_a=new Wn,Rs=new de,Ql=new V,Do=new V,lx=new V,cx=new Wn,Xp=new V(1,0,0),Yp=new V(0,1,0),Kp=new V(0,0,1),Zp={type:"added"},hx={type:"removed"},Ma={type:"childadded",child:null},tf={type:"childremoved",child:null},ef=!0,nf=!0,ss=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Mi,n=new Wn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new re}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=ef,this.matrixWorldAutoUpdate=nf,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _a.setFromAxisAngle(t,e),this.quaternion.multiply(_a),this}rotateOnWorldAxis(t,e){return _a.setFromAxisAngle(t,e),this.quaternion.premultiply(_a),this}rotateX(t){return this.rotateOnAxis(Xp,t)}rotateY(t){return this.rotateOnAxis(Yp,t)}rotateZ(t){return this.rotateOnAxis(Kp,t)}translateOnAxis(t,e){return qp.copy(t).applyQuaternion(this.quaternion),this.position.add(qp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xp,t)}translateY(t){return this.translateOnAxis(Yp,t)}translateZ(t){return this.translateOnAxis(Kp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ql.copy(t):Ql.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rs.lookAt(Do,Ql,this.up):Rs.lookAt(Ql,Do,this.up),this.quaternion.setFromRotationMatrix(Rs),s&&(Rs.extractRotation(s.matrixWorld),_a.setFromRotationMatrix(Rs),this.quaternion.premultiply(_a.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zp),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hx),tf.child=t,this.dispatchEvent(tf),tf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zp),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,t,lx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,cx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ef}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ts('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ef=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ts('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nf=t}};ss.DEFAULT_UP=new V(0,1,0);var rn=class extends ss{constructor(){super(),this.isGroup=!0,this.type="Group"}},ux={type:"move"},za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Er={h:0,s:0,l:0};function sf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var we=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Qv(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sf(a,r,t+1/3),this.g=sf(a,r,t),this.b=sf(a,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vn){let n=Jm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}copyLinearToSRGB(t){return this.r=La(t.r),this.g=La(t.g),this.b=La(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vn){return be.workingToColorSpace(Fn.copy(this),t),Math.round(ge(Fn.r*255,0,255))*65536+Math.round(ge(Fn.g*255,0,255))*256+Math.round(ge(Fn.b*255,0,255))}getHexString(t=Vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=Vn){be.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==Vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Er),Ui.s===0&&(Ui.h=Er.h),Er.s===0&&(Er.h=Ui.h);let n=Zu(Ui.h,Er.h,e),s=Zu(Ui.s,Er.s,e),r=Zu(Ui.l,Er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new we;we.NAMES=Jm;var hi=class extends ss{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ki=new V,Cs=new V,rf=new V,Is=new V,ba=new V,Sa=new V,$p=new V,af=new V,of=new V,lf=new V,cf=new ae,hf=new ae,uf=new ae,Yo=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ki.subVectors(s,e),Cs.subVectors(n,e),rf.subVectors(t,e);let a=ki.dot(ki),o=ki.dot(Cs),l=ki.dot(rf),c=Cs.dot(Cs),h=Cs.dot(rf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Is)===null?!1:Is.x>=0&&Is.y>=0&&Is.x+Is.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Is.x),l.addScaledVector(a,Is.y),l.addScaledVector(o,Is.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return cf.setScalar(0),hf.setScalar(0),uf.setScalar(0),cf.fromBufferAttribute(t,e),hf.fromBufferAttribute(t,n),uf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cf,r.x),a.addScaledVector(hf,r.y),a.addScaledVector(uf,r.z),a}static isFrontFacing(t,e,n,s){return ki.subVectors(n,e),Cs.subVectors(t,e),ki.cross(Cs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),ki.cross(Cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ba.subVectors(s,n),Sa.subVectors(r,n),af.subVectors(t,n);let l=ba.dot(af),c=Sa.dot(af);if(l<=0&&c<=0)return e.copy(n);of.subVectors(t,s);let h=ba.dot(of),u=Sa.dot(of);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ba,a);lf.subVectors(t,r);let f=ba.dot(lf),p=Sa.dot(lf);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Sa,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return $p.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector($p,o);let g=1/(m+v+d);return a=v*g,o=d*g,e.copy(n).addScaledVector(ba,a).addScaledVector(Sa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rs=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tc.copy(n.boundingBox)),tc.applyMatrix4(t.matrixWorld),this.union(tc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(No),ec.subVectors(this.max,No),Ea.subVectors(t.a,No),Ta.subVectors(t.b,No),wa.subVectors(t.c,No),!ff(fx,Ea,Ta,wa,ec)))return!1;Js.subVectors(Ta,Ea),js.subVectors(wa,Ta),Tr.subVectors(Ea,wa);let e=[0,-Js.z,Js.y,0,-js.z,js.y,0,-Tr.z,Tr.y,Js.z,0,-Js.x,js.z,0,-js.x,Tr.z,0,-Tr.x,-Js.y,Js.x,0,-js.y,js.x,0,-Tr.y,Tr.x,0];return ff(e,Ea,Ta,wa,ec)?(nc.crossVectors(Js,js),e=[nc.x,nc.y,nc.z],ff(e,Ea,Ta,wa,ec)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ps=[new V,new V,new V,new V,new V,new V,new V,new V],Fi=new V,tc=new rs,Ea=new V,Ta=new V,wa=new V,Js=new V,js=new V,Tr=new V,No=new V,ec=new V,nc=new V,wr=new V,fx=[1,0,0,0,1,0,0,0,1];function ff(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wr.fromArray(i,r);let o=s.x*Math.abs(wr.x)+s.y*Math.abs(wr.y)+s.z*Math.abs(wr.z),l=t.dot(wr),c=e.dot(wr),h=n.dot(wr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mn=new V,ic=new Tt,dx=0,zt=class extends is{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xm,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?nd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ic.fromBufferAttribute(this,e),ic.applyMatrix3(t),this.setXY(e,ic.x,ic.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ex(t,this.array)}};var Ko=class extends zt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zo=class extends zt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends zt{constructor(t,e,n){super(new Float32Array(t),e,n)}},px=new rs,Uo=new V,df=new V,tr=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):px.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Uo.subVectors(t,this.center);let e=Uo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(df.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Uo.copy(t.center).add(df)),this.expandByPoint(Uo.copy(t.center).sub(df))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mx=0,yi=new de,pf=new ss,Aa=new V,ci=new rs,ko=new rs,ji=new V,sc=new V,rc=new V,ye=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($v(t)?Zo:Ko)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,n){return yi.makeTranslation(t,e,n),this.applyMatrix4(yi),this}scale(t,e,n){return yi.makeScale(t,e,n),this.applyMatrix4(yi),this}lookAt(t){return pf.lookAt(t),pf.updateMatrix(),this.applyMatrix4(pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(sc.addVectors(this.boundingBox.min,ci.min),rc.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(sc),this.boundingBox.expandByPoint(rc)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ko.setFromBufferAttribute(o),this.morphTargetsRelative?(sc.addVectors(ci.min,ko.min),rc.addVectors(ci.max,ko.max),ci.expandByPoint(sc),ci.expandByPoint(rc)):(ci.expandByPoint(ko.min),ci.expandByPoint(ko.max))}ci.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ji.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ji));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ji.fromBufferAttribute(o,c),l&&(Aa.fromBufferAttribute(t,c),ji.add(Aa)),s=Math.max(s,n.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new V,l[R]=new V;let h=new V,u=new V,d=new V,f=new Tt,p=new Tt,v=new Tt,m=new V,g=new V;function _(R,T,I){c[R]=c[T]=c[I]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(P),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(P),o[R].add(m),o[T].add(m),o[I].add(m),l[R].add(g),l[T].add(g),l[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,T=M.length;R<T;++R){let I=M[R],P=I.start,A=I.count;for(let D=P,O=Math.min(t.count,P+A);D<O;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new V,b=new V,S=new V,x=new V;function E(R){S.fromBufferAttribute(s,R),x.copy(S);let T=o[R];y.copy(T),y.sub(S.multiplyScalar(S.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),b.crossVectors(x,T);let P=b.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,T=n.count;R<T;++R)c[R]&&E(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new zt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ji.fromBufferAttribute(t,e),ji.normalize(),t.setXYZ(e,ji.x,ji.y,ji.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new zt(d,h,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mf=new V,gx=new V,vx=new re,zi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=mf.subVectors(n,e).cross(gx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(mf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vx.getNormalMatrix(t),s=this.coplanarPoint(mf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xx=0,Pr=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Ka(),this.name="",this.type="Material",this.blending=qa,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nf,this.blendDst=Hr,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ac,this.stencilZFail=Ac,this.stencilZPass=Ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new we().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ls=new V,gf=new V,ac=new V,oc=new V,Oc=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ls.copy(this.origin).addScaledVector(this.direction,e),Ls.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gf.copy(t).add(e).multiplyScalar(.5),ac.copy(e).sub(t).normalize(),oc.copy(this.origin).sub(gf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ac),o=oc.dot(this.direction),l=-oc.dot(ac),c=oc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gf).addScaledVector(ac,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ls.subVectors(t.center,this.origin);let n=Ls.dot(this.direction),s=Ls.dot(Ls)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ls)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(h),x,E,R,T,I,P,A,D,O,U,L,k;if(y>=b&&y>=S?(R=l,P=u,O=p,k=g,l>=0?(x=c,E=h,T=d,I=f,A=v,D=m,U=_,L=M):(x=h,E=c,T=f,I=d,A=m,D=v,U=M,L=_)):b>=S?(R=c,P=d,O=v,k=_,c>=0?(x=h,E=l,T=f,I=u,A=m,D=p,U=M,L=g):(x=l,E=h,T=u,I=f,A=p,D=m,U=g,L=M)):(R=h,P=f,O=m,k=M,h>=0?(x=l,E=c,T=u,I=d,A=p,D=v,U=g,L=_):(x=c,E=l,T=d,I=u,A=v,D=p,U=_,L=g)),R===0)return null;let z=x/R,H=E/R,Y=1/R,X=T-z*P,st=I-H*P,q=A-z*O,B=D-H*O,Z=U-z*k,rt=L-H*k,nt=Z*B-rt*q,ut=X*rt-st*Z,Bt=q*st-B*X;if(s){if(nt<0||ut<0||Bt<0)return null}else if((nt<0||ut<0||Bt<0)&&(nt>0||ut>0||Bt>0))return null;let vt=nt+ut+Bt;if(vt===0)return null;let mt=Y*(nt*P+ut*O+Bt*k);return(vt>0?mt<0:mt>0)?null:this.at(mt/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ba=class extends Pr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jp=new de,Ar=new Oc,lc=new tr,jp=new V,cc=new V,hc=new V,uc=new V,Qp=new V,tm=new V,em=new V,fc=new Tt,dc=new Tt,pc=new Tt,vf=new ae,mc=new ae,nm=new V,gc=new V,ee=class extends ss{constructor(t=new ye,e=new Ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){mc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(vf.fromBufferAttribute(a[c],e),o?mc.addScaledVector(vf,u):mc.addScaledVector(vf.sub(n),u))}n.add(mc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),Ar.copy(t.ray).recast(t.near),!(lc.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(lc,jp)===null||Ar.origin.distanceToSquared(jp)>(t.far-t.near)**2))&&(Jp.copy(r).invert(),Ar.copy(t.ray).applyMatrix4(Jp),!(n.boundingBox!==null&&Ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ar)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,b=M;y<b;y+=3){let S=o.getX(y),x=o.getX(y+1),E=o.getX(y+2);s=vc(this,g,t,n,c,h,u,S,x,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=vc(this,a,t,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,b=M;y<b;y+=3){let S=y,x=y+1,E=y+2;s=vc(this,g,t,n,c,h,u,S,x,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,M=m+1,y=m+2;s=vc(this,a,t,n,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function yx(i,t,e,n,s,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===os,o),l===null)return null;gc.copy(o),gc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gc);return c<e.near||c>e.far?null:{distance:c,point:gc.clone(),object:i}}function vc(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,cc),i.getVertexAttribute("position",l,hc),i.getVertexAttribute("position",c,uc);let h=yx(i,t,e,n,cc,hc,uc,nm);if(h){let u=new V;Yo.getBarycoord(nm,cc,hc,uc,u),s&&(i.getVertexAttribute("uv",o,fc),i.getVertexAttribute("uv",l,dc),i.getVertexAttribute("uv",c,pc),h.uv=new Tt().addScaledVector(fc,u.x).addScaledVector(dc,u.y).addScaledVector(pc,u.z)),r&&(i.getVertexAttribute("uv1",o,fc),i.getVertexAttribute("uv1",l,dc),i.getVertexAttribute("uv1",c,pc),h.uv1=new Tt().addScaledVector(fc,u.x).addScaledVector(dc,u.y).addScaledVector(pc,u.z)),a&&(i.getVertexAttribute("normal",o,Qp),i.getVertexAttribute("normal",l,tm),i.getVertexAttribute("normal",c,em),h.normal=new V().addScaledVector(Qp,u.x).addScaledVector(tm,u.y).addScaledVector(em,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};Yo.getNormal(cc,hc,uc,d.normal),h.face=d,h.barycoord=u}return h}var Pn=class extends In{constructor(t=null,e=1,n=1,s,r,a,o,l,c=He,h=He,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class extends zt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ra=new de,im=new de,xc=[],sm=new rs,_x=new de,Fo=new ee,zo=new tr,er=class extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ln(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_x)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ra),sm.copy(t.boundingBox).applyMatrix4(Ra),this.boundingBox.union(sm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ra),zo.copy(t.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(n),t.ray.intersectsSphere(zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ra),im.multiplyMatrices(n,Ra),Fo.matrixWorld=im,Fo.raycast(t,xc);for(let a=0,o=xc.length;a<o;a++){let l=xc[a];l.instanceId=r,l.object=this,e.push(l)}xc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pn(new Float32Array(s*this.count),s,this.count,Ei,Xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rr=new tr,Mx=new Tt(.5,.5),yc=new V,Lr=class{constructor(t=new zi,e=new zi,n=new zi,s=new zi,r=new zi,a=new zi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,g-p,b-_).normalize(),s[1].setComponents(c+a,f+h,g+p,b+_).normalize(),s[2].setComponents(c+o,f+u,g+v,b+M).normalize(),s[3].setComponents(c-o,f-u,g-v,b-M).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,b-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,b-y).normalize(),e===_i)s[5].setComponents(c+l,f+d,g+m,b+y).normalize();else if(e===Wo)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let e=Mx.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yc.x=s.normal.x>0?t.max.x:t.min.x,yc.y=s.normal.y>0?t.max.y:t.min.y,yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rm=new de,Hc=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Lr),n[s].setFromProjectionMatrix(rm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Lr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $o=class extends In{constructor(t=[],e=Us,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jo=class extends In{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qn=class extends In{constructor(t,e,n=Ln,s,r,a,o=He,l=He,c,h=ns,u=1){if(h!==ns&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ka(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jo=class extends qn{constructor(t,e=Ln,n=Us,s,r,a=He,o=He,l,c=ns){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qo=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Oa=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2));function p(v,m,g,_,M,y,b,S,x,E,R){let T=y/x,I=b/E,P=y/2,A=b/2,D=S/2,O=x+1,U=E+1,L=0,k=0,z=new V;for(let H=0;H<U;H++){let Y=H*I-A;for(let X=0;X<O;X++){let st=X*T-P;z[v]=st*_,z[m]=Y*M,z[g]=D,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[g]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(X/x),u.push(1-H/E),L+=1}}for(let H=0;H<E;H++)for(let Y=0;Y<x;Y++){let X=d+Y+O*H,st=d+Y+O*(H+1),q=d+(Y+1)+O*(H+1),B=d+(Y+1)+O*H;l.push(X,st,B),l.push(st,q,B),k+=6}o.addGroup(f,k,R),f+=k,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var tl=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dr=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],m=n/2,g=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(f,2));function _(){let y=new V,b=new V,S=0,x=(e-t)/n;for(let E=0;E<=r;E++){let R=[],T=E/r,I=T*(e-t)+t;for(let P=0;P<=s;P++){let A=P/s,D=A*l+o,O=Math.sin(D),U=Math.cos(D);b.x=I*O,b.y=-T*n+m,b.z=I*U,u.push(b.x,b.y,b.z),y.set(O,x,U).normalize(),d.push(y.x,y.y,y.z),f.push(A,1-T),R.push(p++)}v.push(R)}for(let E=0;E<s;E++)for(let R=0;R<r;R++){let T=v[R][E],I=v[R+1][E],P=v[R+1][E+1],A=v[R][E+1];(t>0||R!==0)&&(h.push(T,I,A),S+=3),(e>0||R!==r-1)&&(h.push(I,P,A),S+=3)}c.addGroup(g,S,0),g+=S}function M(y){let b=p,S=new Tt,x=new V,E=0,R=y===!0?t:e,T=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),p++;let I=p;for(let P=0;P<=s;P++){let D=P/s*l+o,O=Math.cos(D),U=Math.sin(D);x.x=R*U,x.y=m*T,x.z=R*O,u.push(x.x,x.y,x.z),d.push(0,T,0),S.x=O*.5+.5,S.y=U*.5*T+.5,f.push(S.x,S.y),p++}for(let P=0;P<s;P++){let A=b+P,D=I+P;y===!0?h.push(D,D+1,A):h.push(D+1,D,A),E+=3}c.addGroup(g,E,y===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gc=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new V,y=new V,b=new V;for(let S=0;S<e.length;S+=3)f(e[S+0],M),f(e[S+1],y),f(e[S+2],b),l(M,y,b,_)}function l(_,M,y,b){let S=b+1,x=[];for(let E=0;E<=S;E++){x[E]=[];let R=_.clone().lerp(y,E/S),T=M.clone().lerp(y,E/S),I=S-E;for(let P=0;P<=I;P++)P===0&&E===S?x[E][P]=R:x[E][P]=R.clone().lerp(T,P/I)}for(let E=0;E<S;E++)for(let R=0;R<2*(S-E)-1;R++){let T=Math.floor(R/2);R%2===0?(d(x[E][T+1]),d(x[E+1][T]),d(x[E][T])):(d(x[E][T+1]),d(x[E+1][T+1]),d(x[E+1][T]))}}function c(_){let M=new V;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new V;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=m(_)/2/Math.PI+.5,b=g(_)/Math.PI+.5;a.push(y,1-b)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],b=a[_+4],S=Math.max(M,y,b),x=Math.min(M,y,b);S>.9&&x<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let _=new V,M=new V,y=new V,b=new V,S=new Tt,x=new Tt,E=new Tt;for(let R=0,T=0;R<r.length;R+=9,T+=6){_.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),S.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),E.set(a[T+4],a[T+5]),b.copy(_).add(M).add(y).divideScalar(3);let I=m(b);v(S,T+0,_,I),v(x,T+2,M,I),v(E,T+4,y,I)}}function v(_,M,y,b){b<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new de;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ge(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ge(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ha=class extends ui{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vc=class extends Ha{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function id(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var am=new V,om=new V,xf=new id,yf=new id,_f=new id,Wc=class extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(om.subVectors(s[0],s[1]).add(s[0]),c=om);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(am.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=am),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),xf.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,m),yf.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,m),_f.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(xf.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yf.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_f.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(xf.calc(l),yf.calc(l),_f.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lm(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function bx(i,t){let e=1-i;return e*e*t}function Sx(i,t){return 2*(1-i)*i*t}function Ex(i,t){return i*i*t}function Oo(i,t,e,n){return bx(i,t)+Sx(i,e)+Ex(i,n)}function Tx(i,t){let e=1-i;return e*e*e*t}function wx(i,t){let e=1-i;return 3*e*e*i*t}function Ax(i,t){return 3*(1-i)*i*i*t}function Rx(i,t){return i*i*i*t}function Ho(i,t,e,n,s){return Tx(i,t)+wx(i,e)+Ax(i,n)+Rx(i,s)}var el=class extends ui{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ho(t,s.x,r.x,a.x,o.x),Ho(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qc=class extends ui{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ho(t,s.x,r.x,a.x,o.x),Ho(t,s.y,r.y,a.y,o.y),Ho(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends ui{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xc=class extends ui{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends ui{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Oo(t,s.x,r.x,a.x),Oo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends ui{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Oo(t,s.x,r.x,a.x),Oo(t,s.y,r.y,a.y),Oo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(lm(o,l.x,c.x,h.x,u.x),lm(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},cm=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:Wc,CubicBezierCurve:el,CubicBezierCurve3:qc,EllipseCurve:Ha,LineCurve:nl,LineCurve3:Xc,QuadraticBezierCurve:il,QuadraticBezierCurve3:Yc,SplineCurve:sl}),Kc=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cm[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new cm[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Nr=class extends Kc{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new nl(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new il(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new el(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ha(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ga=class extends Nr{constructor(t){super(t),this.uuid=Ka(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Nr().fromJSON(s))}return this}};function Cx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Nx(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return rl(r,a,e,o,l,c,0),a}function jm(i,t,e,n,s){let r;if(s===qx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hm(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hm(a/n|0,i[a],i[a+1],r);return r&&Va(r,r.next)&&(ol(r),r=r.next),r}function Ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Va(e,e.next)||sn(e.prev,e,e.next)===0)){if(ol(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function rl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Bx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Px(i,n,s,r):Ix(i)){t.push(l.i,i.i,c.i),ol(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lx(Ur(i),t),rl(i,t,e,n,s,r,2)):a===2&&Dx(i,t,e,n,s,r):rl(Ur(i),t,e,n,s,r,1);break}}}function Ix(i){let t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Bo(s,o,r,l,a,c,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Px(i,t,e,n){let s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),g=Tf(f,p,t,e,n),_=Tf(v,m,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Bo(o,h,l,u,c,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Bo(o,h,l,u,c,d,y.x,y.y)&&sn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Bo(o,h,l,u,c,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Bo(o,h,l,u,c,d,y.x,y.y)&&sn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Lx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Va(n,s)&&t0(n,e,e.next,s)&&al(n,s)&&al(s,n)&&(t.push(n.i,e.i,s.i),ol(e),ol(e.next),e=i=s),e=e.next}while(e!==i);return Ur(e)}function Dx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gx(a,o)){let l=e0(a,o);a=Ur(a,a.next),l=Ur(l,l.next),rl(a,t,e,n,s,r,0),rl(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Nx(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=jm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hx(c))}s.sort(Ux);for(let r=0;r<s.length;r++)e=kx(s[r],e);return e}function Ux(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function kx(i,t){let e=Fx(i,t);if(!e)return t;let n=e0(e,i);return Ur(n,n.next),Ur(e,e.next)}function Fx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Va(i,e))return e;do{if(Va(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);al(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&zx(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function zx(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function Bx(i,t,e,n){let s=i;do s.z===0&&(s.z=Tf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ox(s)}function Ox(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Tf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qm(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Bo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Qm(i,t,e,n,s,r,a,o)}function Gx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vx(i,t)&&(al(i,t)&&al(t,i)&&Wx(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||Va(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Va(i,t){return i.x===t.x&&i.y===t.y}function t0(i,t,e,n){let s=Mc(sn(i,t,e)),r=Mc(sn(i,t,n)),a=Mc(sn(e,n,i)),o=Mc(sn(e,n,t));return!!(s!==r&&a!==o||s===0&&_c(i,e,t)||r===0&&_c(i,n,t)||a===0&&_c(e,i,n)||o===0&&_c(e,t,n))}function _c(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mc(i){return i>0?1:i<0?-1:0}function Vx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&t0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function al(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function Wx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function e0(i,t){let e=wf(i.i,i.x,i.y),n=wf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hm(i,t,e,n){let s=wf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ol(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Af=class{static triangulate(t,e,n=2){return Cx(t,e,n)}},Da=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];um(t),fm(n,t);let a=t.length;e.forEach(um);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,fm(n,e[l]);let o=Af.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function um(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ll=class i extends Gc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Bi=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-_,0),v.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,y=_+c*(g+1),b=_+1+c*(g+1),S=_+1+c*g;f.push(M,y,S),f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var cl=class i extends ye{constructor(t=new Ga([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;Da.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Da.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=Da.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],M=_[0]+u,y=_[1]+u,b=_[2]+u;n.push(M,y,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Xx(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Xx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var kr=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new V,d=new V,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=a+M*o,b=t*Math.cos(y),S=Math.sqrt(t*t-b*b),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let R=E/e,T=s+R*r;u.x=-S*Math.cos(T),u.y=b,u.z=S*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(R+x,1-M),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=h[g][_+1],y=h[g][_],b=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&f.push(M,y,S),(g!==n-1||l<Math.PI)&&f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Vr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dm(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=Vr(i[e]);for(let s in n)t[s]=n[s]}return t}function dm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var n0={clone:Vr,merge:Bn},Kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ie=class extends Pr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kx,this.fragmentShader=Zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=Yx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zc=class extends ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $c=class extends Pr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends Pr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ca(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var nr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jc=class extends nr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bf,endingEnd:bf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sf:r=t,o=2*e-n;break;case Ef:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sf:a=t,l=2*n-e;break;case Ef:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*v+.5*p,y=f*m-f*v;for(let b=0;b!==o;++b)r[b]=g*a[h+b]+_*a[c+b]+M*a[l+b]+y*a[u+b];return r}},Qc=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},th=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eh=class extends nr{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*d+p*2,_=u[g],M=u[g+1],y=t*d+p*2,b=h[y],S=h[y+1],x=Jx(n,e,_,b,s);r[p]=i0(x,v,M,S,m)}return r}};function i0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $x(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Jx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=i0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$x(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ca(e,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ca(t.times,Array),values:Ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bc(t.settings)&&(n.settings={inTangents:Ca(t.settings.inTangents,Array),outTangents:Ca(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case kc:e=this.InterpolantFactoryMethodLinear;break;case wc:e=this.InterpolantFactoryMethodSmooth;break;case Mf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return wc;case this.InterpolantFactoryMethodBezier:return Mf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bc(this.settings)&&(pm(this.settings.inTangents,t),pm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bc(this.settings)&&(mm(this.settings.inTangents,t),mm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ne("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&jv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=kc;var ir=class extends fi{constructor(t,e,n){super(t,e,n)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Go;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};nh.prototype.ValueTypeName="color";var ih=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};ih.prototype.ValueTypeName="number";var sh=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},hl=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}};hl.prototype.ValueTypeName="quaternion";hl.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends fi{constructor(t,e,n){super(t,e,n)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Go;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}};rh.prototype.ValueTypeName="vector";var ah=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},s0=new ah,oh=class{constructor(t){this.manager=t!==void 0?t:s0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sc=new V,Ec=new Wn,Qi=new V,ul=class extends ss{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sc,Ec,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sc,Ec,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sc,Ec,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sc,Ec,Qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qs=new V,gm=new Tt,vm=new Tt,zn=class extends ul{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ku*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fc*2*Math.atan(Math.tan(Ku*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z)}getViewSize(t,e){return this.getViewBounds(t,gm,vm),e.subVectors(vm,gm)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ku*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bi=class extends ul{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var si=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ia=-90,Pa=1,as=class extends ss{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(Ia,Pa,t,e);s.layers=this.layers,this.add(s);let r=new zn(Ia,Pa,t,e);r.layers=this.layers,this.add(r);let a=new zn(Ia,Pa,t,e);a.layers=this.layers,this.add(a);let o=new zn(Ia,Pa,t,e);o.layers=this.layers,this.add(o);let l=new zn(Ia,Pa,t,e);l.layers=this.layers,this.add(l);let c=new zn(Ia,Pa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lh=class extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var rd="\\[\\]\\.:\\/",jx=new RegExp("["+rd+"]","g"),ad="[^"+rd+"]",Qx="[^"+rd.replace("\\.","")+"]",t1=/((?:WC+[\/:])*)/.source.replace("WC",ad),e1=/(WCOD+)?/.source.replace("WCOD",Qx),n1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),i1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),s1=new RegExp("^"+t1+e1+n1+i1+"$"),r1=["material","materials","bones","map"],Tc=["__proto__","constructor","prototype"],Rf=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jx,"")}static parseTrackName(t){let e=s1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);r1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Tc.includes(n)||Tc.includes(e.objectIndex)||Tc.includes(s)||Tc.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Rf;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $2=new Float32Array(1);var fd=class fd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};fd.prototype.isMatrix2=!0;var Cf=fd;var Ds=a1();function a1(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function o1(i){Math.abs(i)>65504&&te("DataUtils.toHalfFloat(): Value out of range."),i=ge(i,-65504,65504),Ds.floatView[0]=i;let t=Ds.uint32View[0],e=t>>23&511;return Ds.baseTable[e]+((t&8388607)>>Ds.shiftTable[e])}function l1(i){let t=i>>10;return Ds.uint32View[0]=Ds.mantissaTable[Ds.offsetTable[t]+(i&1023)]+Ds.exponentTable[t],Ds.floatView[0]}var Fr=class{static toHalfFloat(t){return o1(t)}static fromHalfFloat(t){return l1(t)}};function od(i,t,e,n){let s=c1(n);switch(e){case Zf:return i*t;case Ei:return i*t/s.components*s.byteLength;case mh:return i*t/s.components*s.byteLength;case cs:return i*t*2/s.components*s.byteLength;case gh:return i*t*2/s.components*s.byteLength;case $f:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case vh:return i*t*4/s.components*s.byteLength;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yh:case Mh:return Math.max(i,16)*Math.max(t,8)/4;case xh:case _h:return Math.max(i,8)*Math.max(t,8)/2;case bh:case Sh:case Th:case wh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eh:case yl:case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gh:case Vh:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qh:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _l:case Yh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c1(i){switch(i){case an:case qf:return{byteLength:1,components:1};case Ya:case Xf:case Mn:return{byteLength:2,components:1};case dh:case ph:return{byteLength:2,components:4};case Ln:case fh:case Xn:return{byteLength:4,components:1};case Yf:case Kf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function w0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function u1(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let v=d[f],m=d[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var f1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d1=`#ifdef USE_ALPHAHASH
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
#endif`,p1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x1=`#ifdef USE_AOMAP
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
#endif`,y1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_1=`#ifdef USE_BATCHING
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
#endif`,M1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T1=`#ifdef USE_IRIDESCENCE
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
#endif`,w1=`#ifdef USE_BUMPMAP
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U1=`#define PI 3.141592653589793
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
} // validated`,k1=`vec3 transformedNormal = objectNormal;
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
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H1="gl_FragColor = linearToOutputTexel( gl_FragColor );",G1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j1=`#ifdef USE_GRADIENTMAP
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
}`,Q1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ny=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iy=`#ifdef USE_ANISOTROPY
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
#endif`,sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ly=`PhysicalMaterial material;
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
#endif`,cy=`uniform sampler2D dfgLUT;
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
}`,hy=`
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
#endif`,uy=`#if defined( RE_IndirectDiffuse )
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,My=`#if defined( USE_POINTS_UV )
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
#endif`,by=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ty=`#if defined( USE_MORPHCOLORS )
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
#endif`,wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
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
#endif`,Ry=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ny=`#ifdef USE_NORMALMAP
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
#endif`,Uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,By=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$y=`float getShadowMask() {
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
}`,Jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jy=`#ifdef USE_SKINNING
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
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`varying vec2 vUv;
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform float backgroundBlurriness;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`#include <common>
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
}`,x_=`#if DEPTH_PACKING == 3200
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
}`,__=`#define DISTANCE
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
}`,M_=`varying vec3 vWorldDirection;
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
}`,S_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,A_=`#define LAMBERT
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,I_=`#define MATCAP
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
}`,P_=`#define NORMAL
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
}`,L_=`#define NORMAL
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
}`,D_=`#define PHONG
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
}`,N_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,F_=`#define TOON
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
}`,z_=`#define TOON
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
}`,B_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,V_=`uniform float rotation;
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
}`,W_=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:f1,alphahash_pars_fragment:d1,alphamap_fragment:p1,alphamap_pars_fragment:m1,alphatest_fragment:g1,alphatest_pars_fragment:v1,aomap_fragment:x1,aomap_pars_fragment:y1,batching_pars_vertex:_1,batching_vertex:M1,begin_vertex:b1,beginnormal_vertex:S1,bsdfs:E1,iridescence_fragment:T1,bumpmap_pars_fragment:w1,clipping_planes_fragment:A1,clipping_planes_pars_fragment:R1,clipping_planes_pars_vertex:C1,clipping_planes_vertex:I1,color_fragment:P1,color_pars_fragment:L1,color_pars_vertex:D1,color_vertex:N1,common:U1,defaultnormal_vertex:k1,displacementmap_pars_vertex:F1,displacementmap_vertex:z1,emissivemap_fragment:B1,emissivemap_pars_fragment:O1,colorspace_fragment:H1,colorspace_pars_fragment:G1,envmap_fragment:V1,envmap_common_pars_fragment:W1,envmap_pars_fragment:q1,envmap_pars_vertex:X1,envmap_physical_pars_fragment:iy,envmap_vertex:Y1,fog_vertex:K1,fog_pars_vertex:Z1,fog_fragment:$1,fog_pars_fragment:J1,gradientmap_pars_fragment:j1,lightmap_pars_fragment:Q1,lights_lambert_fragment:ty,lights_lambert_pars_fragment:ey,lights_pars_begin:ny,lights_toon_fragment:sy,lights_toon_pars_fragment:ry,lights_phong_fragment:ay,lights_phong_pars_fragment:oy,lights_physical_fragment:ly,lights_physical_pars_fragment:cy,lights_fragment_begin:hy,lights_fragment_maps:uy,lights_fragment_end:fy,lightprobes_pars_fragment:dy,logdepthbuf_fragment:py,logdepthbuf_pars_fragment:my,logdepthbuf_pars_vertex:gy,logdepthbuf_vertex:vy,map_fragment:xy,map_pars_fragment:yy,map_particle_fragment:_y,map_particle_pars_fragment:My,metalnessmap_fragment:by,metalnessmap_pars_fragment:Sy,morphinstance_vertex:Ey,morphcolor_vertex:Ty,morphnormal_vertex:wy,morphtarget_pars_vertex:Ay,morphtarget_vertex:Ry,normal_fragment_begin:Cy,normal_fragment_maps:Iy,normal_pars_fragment:Py,normal_pars_vertex:Ly,normal_vertex:Dy,normalmap_pars_fragment:Ny,clearcoat_normal_fragment_begin:Uy,clearcoat_normal_fragment_maps:ky,clearcoat_pars_fragment:Fy,iridescence_pars_fragment:zy,opaque_fragment:By,packing:Oy,premultiplied_alpha_fragment:Hy,project_vertex:Gy,dithering_fragment:Vy,dithering_pars_fragment:Wy,roughnessmap_fragment:qy,roughnessmap_pars_fragment:Xy,shadowmap_pars_fragment:Yy,shadowmap_pars_vertex:Ky,shadowmap_vertex:Zy,shadowmask_pars_fragment:$y,skinbase_vertex:Jy,skinning_pars_vertex:jy,skinning_vertex:Qy,skinnormal_vertex:t_,specularmap_fragment:e_,specularmap_pars_fragment:n_,tonemapping_fragment:i_,tonemapping_pars_fragment:s_,transmission_fragment:r_,transmission_pars_fragment:a_,uv_pars_fragment:o_,uv_pars_vertex:l_,uv_vertex:c_,worldpos_vertex:h_,background_vert:u_,background_frag:f_,backgroundCube_vert:d_,backgroundCube_frag:p_,cube_vert:m_,cube_frag:g_,depth_vert:v_,depth_frag:x_,distance_vert:y_,distance_frag:__,equirect_vert:M_,equirect_frag:b_,linedashed_vert:S_,linedashed_frag:E_,meshbasic_vert:T_,meshbasic_frag:w_,meshlambert_vert:A_,meshlambert_frag:R_,meshmatcap_vert:C_,meshmatcap_frag:I_,meshnormal_vert:P_,meshnormal_frag:L_,meshphong_vert:D_,meshphong_frag:N_,meshphysical_vert:U_,meshphysical_frag:k_,meshtoon_vert:F_,meshtoon_frag:z_,points_vert:B_,points_frag:O_,shadow_vert:H_,shadow_frag:G_,sprite_vert:V_,sprite_frag:W_},ks=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oa(5,5,5),r=new ie({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:zr});r.uniforms.tEquirect.value=e;let a=new ee(s,r),o=e.minFilter;return e.minFilter===cn&&(e.minFilter=Te),new as(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new as(1,10,null),this._boxMesh=new ee(new Oa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Us||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jh(i,t,e){return new ks(i,{minFilter:cn,generateMipmaps:t,type:Mn,colorSpace:Cr,depthBuffer:e})}function $a(i,t,e){return new ie({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:_n,blending:zr,depthTest:!1,depthWrite:!1})}function r0(i){return $a(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function a0(i){return $a(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var q_=256,o0=256,X_=512,md=class{constructor(t){this._cubeMapGenerator=new Jh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Kh(6/r),16),q_),o=Math.min(2*a,o0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jh(a,!1,!1),n.texture.minFilter=Te);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Y_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Us||t.mapping===ar?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Kh(s),o0),X_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Y_(){return $a("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},us={basic:{uniforms:Bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Bn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Bn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new we(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Bn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Bn([It.points,It.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Bn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Bn([It.common,It.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Bn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Bn([It.sprite,It.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Bn([It.common,It.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Bn([It.lights,It.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};us.physical={uniforms:Bn([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Zh={r:0,b:0,g:0},K_=new de,A0=new re;A0.set(-1,0,0,0,1,0,0,0,1);function Z_(i,t,e,n,s,r){let a=new we(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Us||x===ar||x===dl||x===pl)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=t.get(S)}return S}function m(b){let S=b.background,x=f.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(b,x));let E=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==E){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new md(i)),x.renderTarget=p.fromTexture(S,E,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(b){let S=!1,x=v(b);x===null?M(a,o):x&&x.isColor&&(M(x,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new ee(new Oa(1,1,1),new ie({name:"BackgroundCubeMaterial",uniforms:Vr(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(K_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(A0),c.material.toneMapped=be.getTransfer(x.colorSpace)!==Fe,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ee(new Bi(2,2),new ie({name:"BackgroundMaterial",uniforms:Vr(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=be.getTransfer(x.colorSpace)!==Fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function M(b,S){b.getRGB(Zh,sd(i)),e.buffers.color.setClear(Zh.r,Zh.g,Zh.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,M(a,o)},render:g,addToRenderList:_,dispose:y}}function $_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,P,A,D,O){let U=!1,L=u(I,D,A,P);r!==L&&(r=L,c(r.object)),U=f(I,D,A,O),U&&p(I,D,A,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(I,P,A,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,P,A,D){let O=D.wireframe===!0,U=n[P.id];U===void 0&&(U={},n[P.id]=U);let L=I.isInstancedMesh===!0?I.id:0,k=U[L];k===void 0&&(k={},U[L]=k);let z=k[A.id];z===void 0&&(z={},k[A.id]=z);let H=z[O];return H===void 0&&(H=d(l()),z[O]=H),H}function d(I){let P=[],A=[],D=[];for(let O=0;O<e;O++)P[O]=0,A[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:A,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,P,A,D){let O=r.attributes,U=P.attributes,L=0,k=A.getAttributes();for(let z in k)if(k[z].location>=0){let Y=O[z],X=U[z];if(X===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),Y===void 0||Y.attribute!==X||X&&Y.data!==X.data)return!0;L++}return r.attributesNum!==L||r.index!==D}function p(I,P,A,D){let O={},U=P.attributes,L=0,k=A.getAttributes();for(let z in k)if(k[z].location>=0){let Y=U[z];Y===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor));let X={};X.attribute=Y,Y&&Y.data&&(X.data=Y.data),O[z]=X,L++}r.attributes=O,r.attributesNum=L,r.index=D}function v(){let I=r.newAttributes;for(let P=0,A=I.length;P<A;P++)I[P]=0}function m(I){g(I,0)}function g(I,P){let A=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;A[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),O[I]!==P&&(i.vertexAttribDivisor(I,P),O[I]=P)}function _(){let I=r.newAttributes,P=r.enabledAttributes;for(let A=0,D=P.length;A<D;A++)P[A]!==I[A]&&(i.disableVertexAttribArray(A),P[A]=0)}function M(I,P,A,D,O,U,L){L===!0?i.vertexAttribIPointer(I,P,A,O,U):i.vertexAttribPointer(I,P,A,D,O,U)}function y(I,P,A,D){v();let O=D.attributes,U=A.getAttributes(),L=P.defaultAttributeValues;for(let k in U){let z=U[k];if(z.location>=0){let H=O[k];if(H===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(H=I.instanceColor)),H!==void 0){let Y=H.normalized,X=H.itemSize,st=t.get(H);if(st===void 0)continue;let q=st.buffer,B=st.type,Z=st.bytesPerElement,rt=B===i.INT||B===i.UNSIGNED_INT||H.gpuType===fh;if(H.isInterleavedBufferAttribute){let nt=H.data,ut=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,Bt=H.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let vt=0;vt<z.locationSize;vt++)g(z.location+vt,nt.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let vt=0;vt<z.locationSize;vt++)m(z.location+vt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let vt=0;vt<z.locationSize;vt++)M(z.location+vt,X/z.locationSize,B,Y,ut*Z,(Bt+X/z.locationSize*vt)*Z,rt)}else{if(H.isInstancedBufferAttribute){for(let nt=0;nt<z.locationSize;nt++)g(z.location+nt,H.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let nt=0;nt<z.locationSize;nt++)m(z.location+nt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let nt=0;nt<z.locationSize;nt++)M(z.location+nt,X/z.locationSize,B,Y,X*Z,X/z.locationSize*nt*Z,rt)}}else if(L!==void 0){let Y=L[k];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(z.location,Y);break;case 3:i.vertexAttrib3fv(z.location,Y);break;case 4:i.vertexAttrib4fv(z.location,Y);break;default:i.vertexAttrib1fv(z.location,Y)}}}}_()}function b(){R();for(let I in n){let P=n[I];for(let A in P){let D=P[A];for(let O in D){let U=D[O];for(let L in U)h(U[L].object),delete U[L];delete D[O]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let P=n[I.id];for(let A in P){let D=P[A];for(let O in D){let U=D[O];for(let L in U)h(U[L].object),delete U[L];delete D[O]}}delete n[I.id]}function x(I){for(let P in n){let A=n[P];for(let D in A){let O=A[D];if(O[I.id]===void 0)continue;let U=O[I.id];for(let L in U)h(U[L].object),delete U[L];delete O[I.id]}}}function E(I){for(let P in n){let A=n[P],D=I.isInstancedMesh===!0?I.id:0,O=A[D];if(O!==void 0){for(let U in O){let L=O[U];for(let k in L)h(L[k].object),delete L[k];delete O[U]}delete A[D],Object.keys(A).length===0&&delete n[P]}}}function R(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function J_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function j_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Yn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==an&&x!==Xn&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:S}}function Q_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new zi,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,y=g.clippingState||null;l.value=y,y=h(p,d,M,f);for(let b=0;b!==M;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==v;++M,y+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var l0=256,tM=3,eM=20,R0=256,C0=16,nM=3,iM=new V,sM=new we,Qh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=iM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(sM));let m=new as(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(l0,Kh(t))}_fromTexture(t,e){t.mapping===Us||t.mapping===ar?this._setSize(t.image.length===0?l0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jh(t,!1,!1),n=Math.log2(t)-tM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rM(),this._integrationMaterial=aM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/C0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-nM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(R0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=oM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function rM(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${R0}u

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
	`)}function aM(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:C0}},`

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
	`)}function oM(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eM}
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
	`)}function lM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===dl||f===pl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new ks(p.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===dl||f===pl,v=f===Us||f===ar;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Qh(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Qh(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===dl?d.mapping=Us:f===pl&&(d.mapping=ar),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function cM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ts("WebGLRenderer: "+n+" extension not supported."),s}}}function hM(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,M=m.count>=65535?Zo:Ko,y=new M(Math.ceil(_/3)*6,1),b=y.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,R=0;E<_;E+=3){let T=x[E+0],I=x[E+1],P=x[E+2];b[R++]=T,b[R++]=I,b[R++]=I,b[R++]=P,b[R++]=P,b[R++]=T}}else{g=m.version;for(let x=0,E=0;x<_;x+=3){let R=x+0,T=x+1,I=x+2;b[E++]=R,b[E++]=T,b[E++]=T,b[E++]=I,b[E++]=I,b[E++]=R}}y.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function uM(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dM(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*u),x=new Ir(S,y,b,u);x.type=Xn,x.needsUpdate=!0;let E=M*4;for(let T=0;T<u;T++){let I=m[T],P=g[T],A=_[T],D=y*b*4*T;for(let O=0;O<I.count;O++){let U=O*E;f===!0&&(s.fromBufferAttribute(I,O),S[D+U+0]=s.x,S[D+U+1]=s.y,S[D+U+2]=s.z,S[D+U+3]=0),p===!0&&(s.fromBufferAttribute(P,O),S[D+U+4]=s.x,S[D+U+5]=s.y,S[D+U+6]=s.z,S[D+U+7]=0),v===!0&&(s.fromBufferAttribute(A,O),S[D+U+8]=s.x,S[D+U+9]=s.y,S[D+U+10]=s.z,S[D+U+11]=A.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Tt(y,b)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function pM(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var mM={[kf]:"LINEAR_TONE_MAPPING",[Ff]:"REINHARD_TONE_MAPPING",[zf]:"CINEON_TONE_MAPPING",[Bf]:"ACES_FILMIC_TONE_MAPPING",[Hf]:"AGX_TONE_MAPPING",[Gf]:"NEUTRAL_TONE_MAPPING",[Of]:"CUSTOM_TONE_MAPPING"};function gM(i,t,e,n,s,r){let a=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let u=new Zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ee(h,u),f=new bi(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,M=[],y=!1,b=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let E=0;E<M.length;E++){let R=M[E];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,E=a.height;M.length>0&&o===null&&(o=new qe(x,E,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new qe(x,E,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&M.some(T=>T.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new qn(x,E),r===!0&&(c.format=ls,c.type=Gr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let T=0;T<M.length;T++){let I=M[T];I.setSize&&I.setSize(x,E),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Si&&M.length===0)return!1;if(_=x,x!==null){let E=x.width,R=x.height;(a.width!==E||a.height!==R)&&this.setSize(E,R)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Si,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),E=(x-b)/1e3;b=x;let R=a,T=o;for(let I=0;I<M.length;I++){let P=M[I];P.enabled!==!1&&(P.render(S,T,R,E),P.needsSwap!==!1&&(R=T,T=T===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,u.defines={},be.getTransfer(p)===Fe&&(u.defines.SRGB_TRANSFER="");let I=mM[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(_),S.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var I0=new In,P0=new qn(1,1),L0=new jo(1),D0=new Ir,N0=new Fa,U0=new $o,c0=[],h0=[],u0=new Float32Array(16),f0=new Float32Array(9),d0=new Float32Array(4);function Ja(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=c0[s];if(r===void 0&&(r=new Float32Array(s),c0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eu(i,t){let e=h0[t];e===void 0&&(e=new Int32Array(t),h0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),Sn(e,t)}}function yM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),Sn(e,t)}}function _M(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),Sn(e,t)}}function MM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;d0.set(n),i.uniformMatrix2fv(this.addr,!1,d0),Sn(e,n)}}function bM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;f0.set(n),i.uniformMatrix3fv(this.addr,!1,f0),Sn(e,n)}}function SM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,n))return;u0.set(n),i.uniformMatrix4fv(this.addr,!1,u0),Sn(e,n)}}function EM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function TM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),Sn(e,t)}}function wM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),Sn(e,t)}}function AM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),Sn(e,t)}}function RM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function CM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),Sn(e,t)}}function IM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),Sn(e,t)}}function PM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),Sn(e,t)}}function nu(i){return i.version===0&&(i.compareFunction=Qf,i.needsUpdate=!0),i}function LM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nu(P0):r=I0,e.setTexture2D(t||r,s)}function DM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||N0,s)}function NM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nu(L0):r=U0,e.setTextureCube(t||r,s)}function UM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||D0,s)}function kM(i){switch(i){case 5126:return vM;case 35664:return xM;case 35665:return yM;case 35666:return _M;case 35674:return MM;case 35675:return bM;case 35676:return SM;case 5124:case 35670:return EM;case 35667:case 35671:return TM;case 35668:case 35672:return wM;case 35669:case 35673:return AM;case 5125:return RM;case 36294:return CM;case 36295:return IM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return DM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return UM}}function FM(i,t){i.uniform1fv(this.addr,t)}function zM(i,t){let e=Ja(t,this.size,2);i.uniform2fv(this.addr,e)}function BM(i,t){let e=Ja(t,this.size,3);i.uniform3fv(this.addr,e)}function OM(i,t){let e=Ja(t,this.size,4);i.uniform4fv(this.addr,e)}function HM(i,t){let e=Ja(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function GM(i,t){let e=Ja(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function VM(i,t){let e=Ja(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function WM(i,t){i.uniform1iv(this.addr,t)}function qM(i,t){i.uniform2iv(this.addr,t)}function XM(i,t){i.uniform3iv(this.addr,t)}function YM(i,t){i.uniform4iv(this.addr,t)}function KM(i,t){i.uniform1uiv(this.addr,t)}function ZM(i,t){i.uniform2uiv(this.addr,t)}function $M(i,t){i.uniform3uiv(this.addr,t)}function JM(i,t){i.uniform4uiv(this.addr,t)}function jM(i,t,e){let n=this.cache,s=t.length,r=eu(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nu(P0):a=I0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function QM(i,t,e){let n=this.cache,s=t.length,r=eu(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||N0,r[a])}function tb(i,t,e){let n=this.cache,s=t.length,r=eu(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nu(L0):a=U0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function eb(i,t,e){let n=this.cache,s=t.length,r=eu(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||D0,r[a])}function nb(i){switch(i){case 5126:return FM;case 35664:return zM;case 35665:return BM;case 35666:return OM;case 35674:return HM;case 35675:return GM;case 35676:return VM;case 5124:case 35670:return WM;case 35667:case 35671:return qM;case 35668:case 35672:return XM;case 35669:case 35673:return YM;case 5125:return KM;case 36294:return ZM;case 36295:return $M;case 36296:return JM;case 35678:case 36198:case 36298:case 36306:case 35682:return jM;case 35679:case 36299:case 36307:return QM;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return eb}}var gd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kM(e.type)}},vd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nb(e.type)}},xd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},dd=/(\w+)(\])?(\[|\.)?/g;function p0(i,t){i.seq.push(t),i.map[t.id]=t}function ib(i,t,e){let n=i.name,s=n.length;for(dd.lastIndex=0;;){let r=dd.exec(n),a=dd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){p0(e,c===void 0?new gd(o,i,t):new vd(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new xd(o),p0(e,u)),e=u}}}var Za=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ib(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function m0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sb=37297,rb=0;function ab(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var g0=new re;function ob(i){be._getMatrix(g0,be.workingColorSpace,i);let t=`mat3( ${g0.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Vo:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function v0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ab(i.getShaderSource(t),o)}else return r}function lb(i,t){let e=ob(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cb={[kf]:"Linear",[Ff]:"Reinhard",[zf]:"Cineon",[Bf]:"ACESFilmic",[Hf]:"AgX",[Gf]:"Neutral",[Of]:"Custom"};function hb(i,t){let e=cb[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $h=new V;function ub(){be.getLuminanceCoefficients($h);let i=$h.x.toFixed(4),t=$h.y.toFixed(4),e=$h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function db(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Sl(i){return i!==""}function x0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mb=/^[ \t]*#include +<([\w\d./]+)>/gm;function yd(i){return i.replace(mb,gb)}function gb(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yd(e)}var vb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(i){return i.replace(vb,xb)}function xb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function M0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var yb={[fl]:"SHADOWMAP_TYPE_PCF",[Wa]:"SHADOWMAP_TYPE_VSM"};function _b(i){return yb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mb={[ar]:"ENVMAP_MODE_REFRACTION"};function bb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sb={[Uf]:"ENVMAP_BLENDING_MULTIPLY",[Um]:"ENVMAP_BLENDING_MIX",[km]:"ENVMAP_BLENDING_ADD"};function Eb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sb[i.combine]||"ENVMAP_BLENDING_NONE"}function Tb(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_b(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bb(e),u=Eb(e),d=fb(e),f=db(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Sl).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Sl).join(`
`),m.length>0&&(m+=`
`)):(v=[M0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),m=[M0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?me.tonemapping_pars_fragment:"",e.toneMapping!==Si?hb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,lb("linearToOutputTexel",e.outputColorSpace),ub(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sl).join(`
`)),a=yd(a),a=x0(a,e),a=y0(a,e),o=yd(o),o=x0(o,e),o=y0(o,e),a=_0(a),o=_0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,M=g+m+o,y=m0(s,s.VERTEX_SHADER,_),b=m0(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(T){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(y)||"",A=s.getShaderInfoLog(b)||"",D=I.trim(),O=P.trim(),U=A.trim(),L=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,b);else{let z=v0(s,y,"vertex"),H=v0(s,b,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+z+`
`+H)}else D!==""?te("WebGLProgram: Program Info Log:",D):(O===""||U==="")&&(k=!1);k&&(T.diagnostics={runnable:L,programLog:D,vertexShader:{log:O,prefix:v},fragmentShader:{log:U,prefix:m}})}s.deleteShader(y),s.deleteShader(b),x=new Za(s,p),E=pb(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,sb)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}var wb=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Md(t),e.set(t,n)),n}},Md=class{constructor(t){this.id=wb++,this.code=t,this.usedTimes=0}};function Ab(i){return i===cs||i===yl||i===_l}function Rb(i,t,e,n,s,r){let a=new Xo,o=new _d,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,R,T,I,P){let A=T.fog,D=I.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=t.get(x.envMap||O,U),k=d[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&te("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Y=H!==void 0?H.length:0,X=0;D.morphAttributes.position!==void 0&&(X=1),D.morphAttributes.normal!==void 0&&(X=2),D.morphAttributes.color!==void 0&&(X=3);let st,q,B,Z;if(k){let St=us[k];st=St.vertexShader,q=St.fragmentShader}else{st=x.vertexShader,q=x.fragmentShader;let St=o.getVertexShaderStage(x),ue=o.getFragmentShaderStage(x);o.update(x,St,ue),B=St.id,Z=ue.id}let rt=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),ut=I.isInstancedMesh===!0,Bt=I.isBatchedMesh===!0,vt=!!x.map,mt=!!x.matcap,Lt=!!L,wt=Lt&&L.isPMREMTexture===!0,Rt=!!x.aoMap,Vt=!!x.lightMap,$t=!!x.bumpMap&&x.wireframe===!1,Pt=!!x.normalMap,Jt=!!x.displacementMap,Gt=!!x.emissiveMap,xe=!!x.metalnessMap,Be=!!x.roughnessMap,Wt=x.anisotropy>0,G=x.clearcoat>0,fe=x.diffuseRoughness>0,jt=x.dispersion>0,Yt=x.retroreflectivity>0,dt=x.iridescence>0,he=x.sheen>0,kt=x.transmission>0,Ft=Wt&&!!x.anisotropyMap,N=G&&!!x.clearcoatMap,w=G&&!!x.clearcoatNormalMap,K=G&&!!x.clearcoatRoughnessMap,ct=fe&&!!x.diffuseRoughnessMap,at=dt&&!!x.iridescenceMap,ot=dt&&!!x.iridescenceThicknessMap,J=he&&!!x.sheenColorMap,tt=he&&!!x.sheenRoughnessMap,j=!!x.specularMap,pt=!!x.specularColorMap,gt=!!x.specularIntensityMap,F=kt&&!!x.transmissionMap,et=kt&&!!x.thicknessMap,ht=!!x.gradientMap,ft=!!x.alphaMap,xt=x.alphaTest>0,yt=!!x.alphaHash,Ot=!!x.extensions,lt=Si;x.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Zt=wt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,At={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:st,fragmentShader:q,defines:x.defines,customVertexShaderID:B,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Bt,batchingColor:Bt&&I._colorsTexture!==null,instancing:ut,instancingColor:ut&&I.instanceColor!==null,instancingMorph:ut&&I.morphTexture!==null,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:vt,matcap:mt,envMap:Lt,envMapMode:Lt&&L.mapping,envMapPMREM:wt,envMapMaxLod:wt?Zt.length-1:null,envMapSize:wt?Zt[0].width:null,aoMap:Rt,lightMap:Vt,bumpMap:$t,normalMap:Pt,displacementMap:Jt,emissiveMap:Gt,normalMapObjectSpace:Pt&&x.normalMapType===Bm,normalMapTangentSpace:Pt&&x.normalMapType===Jf,packedNormalMap:Pt&&x.normalMapType===Jf&&Ab(x.normalMap.format),metalnessMap:xe,roughnessMap:Be,anisotropy:Wt,anisotropyMap:Ft,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:K,diffuseRoughness:fe,diffuseRoughnessMap:ct,dispersion:jt,retroreflection:Yt,iridescence:dt,iridescenceMap:at,iridescenceThicknessMap:ot,sheen:he,sheenColorMap:J,sheenRoughnessMap:tt,specularMap:j,specularColorMap:pt,specularIntensityMap:gt,transmission:kt,transmissionMap:F,thicknessMap:et,gradientMap:ht,opaque:x.transparent===!1&&x.blending===qa&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:xt,alphaHash:yt,combine:x.combine,mapUv:vt&&f(x.map.channel),aoMapUv:Rt&&f(x.aoMap.channel),lightMapUv:Vt&&f(x.lightMap.channel),bumpMapUv:$t&&f(x.bumpMap.channel),normalMapUv:Pt&&f(x.normalMap.channel),displacementMapUv:Jt&&f(x.displacementMap.channel),emissiveMapUv:Gt&&f(x.emissiveMap.channel),metalnessMapUv:xe&&f(x.metalnessMap.channel),roughnessMapUv:Be&&f(x.roughnessMap.channel),anisotropyMapUv:Ft&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:J&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(x.sheenRoughnessMap.channel),specularMapUv:j&&f(x.specularMap.channel),specularColorMapUv:pt&&f(x.specularColorMap.channel),specularIntensityMapUv:gt&&f(x.specularIntensityMap.channel),transmissionMapUv:F&&f(x.transmissionMap.channel),thicknessMapUv:et&&f(x.thicknessMap.channel),alphaMapUv:ft&&f(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Pt||Wt),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(vt||ft),fog:!!A,useFog:x.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&Pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:X,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:vt&&x.map.isVideoTexture===!0&&be.getTransfer(x.map.colorSpace)===Fe,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&be.getTransfer(x.emissiveMap.colorSpace)===Fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ae,flipSided:x.side===_n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ot&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&x.extensions.multiDraw===!0||Bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)E.push(R),E.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let E=d[x.type],R;if(E){let T=us[E];R=n0.clone(T.uniforms)}else R=x.uniforms;return R}function M(x,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new Tb(i,E,x,s),c.push(R),h.set(E,R)),R}function y(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:S}}function Cb(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ib(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function b0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function S0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let M=o(d,f,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(d,f,p,v,m,g){let _=o(d,f,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||Ib),n.length>1&&n.sort(f||b0),s.length>1&&s.sort(f||b0)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Pb(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new S0,i.set(n,[a])):s>=r.length?(a=new S0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new we};break;case"SpotLight":e={position:new V,direction:new V,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new we,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new we,groundColor:new we};break;case"RectAreaLight":e={color:new we,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Db(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nb=0;function Ub(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kb(i){let t=new Lb,e=Db(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new de,a=new de;function o(c){let h=0,u=0,d=0,f=0,p=0,v=0,m=0,g=0,_=0,M=0,y=0,b=0,S=0,x=0,E=0,R=0;c.sort(Ub);for(let I=0,P=c.length;I<P;I++){let A=c[I],D=A.color,O=A.intensity,U=A.distance,L=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===cs?L=A.shadow.map.texture:L=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=D.r*O,u+=D.g*O,d+=D.b*O;else if(A.isSunLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,H=e.get(A);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[p]=H,n.sunShadowMap[p]=L;let Y=z.getViewportCount();for(let X=0;X<Y;X++)n.sunShadowMatrix[v+X]=z.getMatrix(X),n.sunShadowCascade[v+X]=z._cascadeData[X];v+=Y,p++}n.sun[f]=k,f++}else if(A.isDirectionalLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,H=e.get(A);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=A.shadow.matrix,b++}n.directional[m]=k,m++}else if(A.isSpotLight){let k=t.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(D).multiplyScalar(O),k.distance=U,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,n.spot[_]=k;let z=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,z.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[_]=z.matrix,A.castShadow){let H=e.get(A);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=L,x++}_++}else if(A.isRectAreaLight){let k=t.get(A);k.color.copy(D).multiplyScalar(O),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),n.rectArea[M]=k,M++}else if(A.isPointLight){let k=t.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity),k.distance=A.distance,k.decay=A.decay,A.castShadow){let z=A.shadow,H=e.get(A);H.shadowIntensity=z.intensity,H.shadowBias=z.bias,H.shadowNormalBias=z.normalBias,H.shadowRadius=z.radius,H.shadowMapSize=z.mapSize,H.shadowCameraNear=z.camera.near,H.shadowCameraFar=z.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=A.shadow.matrix,S++}n.point[g]=k,g++}else if(A.isHemisphereLight){let k=t.get(A);k.skyColor.copy(A.color).multiplyScalar(O),k.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[y]=k,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==M||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==b||T.numPointShadows!==S||T.numSpotShadows!==x||T.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-R,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=R,T.sunLength=f,T.directionalLength=m,T.pointLength=g,T.spotLength=_,T.rectAreaLength=M,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=b,T.numPointShadows=S,T.numSpotShadows=x,T.numSpotMaps=E,n.version=Nb++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(y.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function E0(i){let t=new kb(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Fb(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new E0(i),t.set(s,[o])):r>=a.length?(o=new E0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
}`,Ob=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Hb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],T0=new de,bl=new V,pd=new V;function Gb(i,t,e){let n=new Lr,s=new Tt,r=new Tt,a=new ae,o=new $c,l=new Jc,c={},h=e.maxTextureSize,u={[os]:_n,[_n]:os,[Ae]:Ae},d=new ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:zb,fragmentShader:Bb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ye;p.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ee(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let g=this.type;this.render=function(S,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===_m&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fl);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),P=i.state;P.setBlending(zr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let A=g!==this.type;A&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(O=>O.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,O=S.length;D<O;D++){let U=S[D],L=U.shadow;if(L===void 0){te("WebGLShadowMap:",U,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let k=L.getFrameExtents();s.multiply(k),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,L.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=z,L.map===null||A===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Wa){if(U.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new qe(s.x,s.y,{format:cs,type:Mn,minFilter:Te,magFilter:Te,generateMipmaps:!1}),L.map.texture.name=U.name+".shadowMap",L.map.depthTexture=new qn(s.x,s.y,Xn),L.map.depthTexture.name=U.name+".shadowMapDepth",L.map.depthTexture.format=ns,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=He,L.map.depthTexture.magFilter=He}else U.isPointLight?(L.map=new ks(s.x),L.map.depthTexture=new jo(s.x,Ln)):(L.map=new qe(s.x,s.y),L.map.depthTexture=new qn(s.x,s.y,Ln)),L.map.depthTexture.name=U.name+".shadowMap",L.map.depthTexture.format=ns,this.type===fl?(L.map.depthTexture.compareFunction=z?jf:Ml,L.map.depthTexture.minFilter=Te,L.map.depthTexture.magFilter=Te):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=He,L.map.depthTexture.magFilter=He);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let H=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();U.isPointLight!==!0&&L.updateMatrices(U,E);let Y=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:E.layers;for(let X=0;X<H;X++){let st=L.getCamera(X);if(U.isPointLight){let q=L.camera,B=L.matrix,Z=U.distance||q.far;Z!==q.far&&(q.far=Z,q.updateProjectionMatrix()),bl.setFromMatrixPosition(U.matrixWorld),q.position.copy(bl),pd.copy(q.position),pd.add(Ob[X]),q.up.copy(Hb[X]),q.lookAt(pd),q.updateMatrixWorld(),B.makeTranslation(-bl.x,-bl.y,-bl.z),T0.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),L._frustum.setFromProjectionMatrix(T0,q.coordinateSystem,q.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,X),i.clear();else{X===0&&(i.setRenderTarget(L.map),i.clear());let q=L.getViewport(X);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),P.viewport(a)}n=L.getFrustum(X),y(x,E,st,U,Y,this.type)}L.isPointLightShadow!==!0&&this.type===Wa&&_(L,E),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,T,I)};function _(S,x){let E=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new qe(s.x,s.y,{format:cs,type:Mn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,E,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,E,f,v,null)}function M(S,x,E,R){let T=null,I=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)T=I;else if(T=E.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=T.uuid,A=x.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let O=D[A];O===void 0&&(O=T.clone(),D[A]=O,x.addEventListener("dispose",b)),T=O}if(T.visible=x.visible,T.wireframe=x.wireframe,R===Wa?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=E}return T}function y(S,x,E,R,T,I){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Wa)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let D=t.update(S),O=S.material;if(Array.isArray(O)){let U=D.groups;for(let L=0,k=U.length;L<k;L++){let z=U[L],H=O[z.materialIndex];if(H&&H.visible){let Y=M(S,H,R,I);S.onBeforeShadow(i,S,x,E,D,Y,z),i.renderBufferDirect(E,null,D,Y,S,z),S.onAfterShadow(i,S,x,E,D,Y,z)}}}else if(O.visible){let U=M(S,O,R,I);S.onBeforeShadow(i,S,x,E,D,U,null),i.renderBufferDirect(E,null,D,U,S,null),S.onAfterShadow(i,S,x,E,D,U,null)}}let A=S.children;for(let D=0,O=A.length;D<O;D++)y(A[D],x,E,R,T,I)}function b(S){S.target.removeEventListener("dispose",b);for(let E in c){let R=c[E],T=S.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function Vb(i,t){function e(){let F=!1,et=new ae,ht=null,ft=new ae(0,0,0,0);return{setMask:function(xt){ht!==xt&&!F&&(i.colorMask(xt,xt,xt,xt),ht=xt)},setLocked:function(xt){F=xt},setClear:function(xt,yt,Ot,lt,Zt){Zt===!0&&(xt*=lt,yt*=lt,Ot*=lt),et.set(xt,yt,Ot,lt),ft.equals(et)===!1&&(i.clearColor(xt,yt,Ot,lt),ft.copy(et))},reset:function(){F=!1,ht=null,ft.set(-1,0,0,0)}}}function n(){let F=!1,et=!1,ht=null,ft=null,xt=null;return{setReversed:function(yt){if(et!==yt){let Ot=t.get("EXT_clip_control");yt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),et=yt;let lt=xt;xt=null,this.setClear(lt)}},getReversed:function(){return et},setTest:function(yt){yt?nt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(yt){ht!==yt&&!F&&(i.depthMask(yt),ht=yt)},setFunc:function(yt){if(et&&(yt=$m[yt]),ft!==yt){switch(yt){case Rc:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Ic:i.depthFunc(i.LESS);break;case Na:i.depthFunc(i.LEQUAL);break;case Pc:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=yt}},setLocked:function(yt){F=yt},setClear:function(yt){xt!==yt&&(xt=yt,et&&(yt=1-yt),i.clearDepth(yt))},reset:function(){F=!1,ht=null,ft=null,xt=null,et=!1}}}function s(){let F=!1,et=null,ht=null,ft=null,xt=null,yt=null,Ot=null,lt=null,Zt=null;return{setTest:function(At){F||(At?nt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(At){et!==At&&!F&&(i.stencilMask(At),et=At)},setFunc:function(At,St,ue){(ht!==At||ft!==St||xt!==ue)&&(i.stencilFunc(At,St,ue),ht=At,ft=St,xt=ue)},setOp:function(At,St,ue){(yt!==At||Ot!==St||lt!==ue)&&(i.stencilOp(At,St,ue),yt=At,Ot=St,lt=ue)},setLocked:function(At){F=At},setClear:function(At){Zt!==At&&(i.clearStencil(At),Zt=At)},reset:function(){F=!1,et=null,ht=null,ft=null,xt=null,yt=null,Ot=null,lt=null,Zt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,M=null,y=null,b=null,S=null,x=null,E=new we(0,0,0),R=0,T=!1,I=null,P=null,A=null,D=null,O=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,k=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),L=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),L=k>=2);let H=null,Y={},X=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),q=new ae().fromArray(X),B=new ae().fromArray(st);function Z(F,et,ht,ft){let xt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(F,yt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<ht;Ot++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(et+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return yt}let rt={};rt[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(i.DEPTH_TEST),a.setFunc(Na),Pt(!1),Jt(If),nt(i.CULL_FACE),Vt(zr);function nt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ut(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Bt(F,et){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===et&&d[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),d[i.DRAW_FRAMEBUFFER]=et,d[i.READ_FRAMEBUFFER]=et,!0):d[F]===et?!1:(i.bindFramebuffer(F,et),d[F]=et,!0)}function vt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function mt(F,et){let ht=p,ft=!1;if(F){ht=f.get(et),ht===void 0&&(ht=[],f.set(et,ht));let xt=F.textures;if(ht.length!==xt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ot=xt.length;yt<Ot;yt++)ht[yt]=i.COLOR_ATTACHMENT0+yt;ht.length=xt.length,ft=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ht)}function Lt(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let wt={[Br]:i.FUNC_ADD,[Mm]:i.FUNC_SUBTRACT,[bm]:i.FUNC_REVERSE_SUBTRACT};wt[Sm]=i.MIN,wt[Em]=i.MAX;let Rt={[Xa]:i.ZERO,[Or]:i.ONE,[Tm]:i.SRC_COLOR,[Nf]:i.SRC_ALPHA,[Im]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[Am]:i.DST_ALPHA,[wm]:i.ONE_MINUS_SRC_COLOR,[Hr]:i.ONE_MINUS_SRC_ALPHA,[Cm]:i.ONE_MINUS_DST_COLOR,[Rm]:i.ONE_MINUS_DST_ALPHA,[Pm]:i.CONSTANT_COLOR,[Lm]:i.ONE_MINUS_CONSTANT_COLOR,[Dm]:i.CONSTANT_ALPHA,[Nm]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(F,et,ht,ft,xt,yt,Ot,lt,Zt,At){if(F===zr){m===!0&&(ut(i.BLEND),m=!1);return}if(m===!1&&(nt(i.BLEND),m=!0),F!==rr){if(F!==g||At!==T){if((_!==Br||b!==Br)&&(i.blendEquation(i.FUNC_ADD),_=Br,b=Br),At)switch(F){case qa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pf:i.blendFunc(i.ONE,i.ONE);break;case Lf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Df:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",F);break}else switch(F){case qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lf:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Df:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",F);break}M=null,y=null,S=null,x=null,E.set(0,0,0),R=0,g=F,T=At}return}xt=xt||et,yt=yt||ht,Ot=Ot||ft,(et!==_||xt!==b)&&(i.blendEquationSeparate(wt[et],wt[xt]),_=et,b=xt),(ht!==M||ft!==y||yt!==S||Ot!==x)&&(i.blendFuncSeparate(Rt[ht],Rt[ft],Rt[yt],Rt[Ot]),M=ht,y=ft,S=yt,x=Ot),(lt.equals(E)===!1||Zt!==R)&&(i.blendColor(lt.r,lt.g,lt.b,Zt),E.copy(lt),R=Zt),g=F,T=!1}function $t(F,et){F.side===Ae?ut(i.CULL_FACE):nt(i.CULL_FACE);let ht=F.side===_n;et&&(ht=!ht),Pt(ht),F.blending===qa&&F.transparent===!1?Vt(zr):Vt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ft=F.stencilWrite;o.setTest(ft),ft&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Jt(F){F!==xm?(nt(i.CULL_FACE),F!==P&&(F===If?i.cullFace(i.BACK):F===ym?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),P=F}function Gt(F){F!==A&&(L&&i.lineWidth(F),A=F)}function xe(F,et,ht){F?(nt(i.POLYGON_OFFSET_FILL),(D!==et||O!==ht)&&(D=et,O=ht,a.getReversed()&&(et=-et,ht=-ht),i.polygonOffset(et,ht))):ut(i.POLYGON_OFFSET_FILL)}function Be(F){F?nt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function Wt(F){F===void 0&&(F=i.TEXTURE0+U-1),H!==F&&(i.activeTexture(F),H=F)}function G(F,et,ht){ht===void 0&&(H===null?ht=i.TEXTURE0+U-1:ht=H);let ft=Y[ht];ft===void 0&&(ft={type:void 0,texture:void 0},Y[ht]=ft),(ft.type!==F||ft.texture!==et)&&(H!==ht&&(i.activeTexture(ht),H=ht),i.bindTexture(F,et||rt[F]),ft.type=F,ft.texture=et)}function fe(){let F=Y[H];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function dt(){try{i.texSubImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function he(){try{i.texSubImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function N(){try{i.texStorage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function K(){try{i.texImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function ct(){try{i.texImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function at(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function ot(F,et){u[F]!==et&&(i.pixelStorei(F,et),u[F]=et)}function J(F){q.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),q.copy(F))}function tt(F){B.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),B.copy(F))}function j(F,et){let ht=c.get(et);ht===void 0&&(ht=new WeakMap,c.set(et,ht));let ft=ht.get(F);ft===void 0&&(ft=i.getUniformBlockIndex(et,F.name),i.uniformBlockBinding(et,ft,ft),ht.set(F,ft))}function pt(F,et,ht){let xt=c.get(et).get(F);l[xt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,ht),l[xt]=ht)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,Y={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,M=null,y=null,b=null,S=null,x=null,E=new we(0,0,0),R=0,T=!1,I=null,P=null,A=null,D=null,O=null,q.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:ut,bindFramebuffer:Bt,getBoundFramebuffer:vt,drawBuffers:mt,useProgram:Lt,setBlending:Vt,setMaterial:$t,setFlipSided:Pt,setCullFace:Jt,setLineWidth:Gt,setPolygonOffset:xe,setScissorTest:Be,activeTexture:Wt,bindTexture:G,unbindTexture:fe,compressedTexImage2D:jt,compressedTexImage3D:Yt,texImage2D:K,texImage3D:ct,pixelStorei:ot,getParameter:at,updateUBOMapping:j,uniformBlockBinding:pt,texStorage2D:N,texStorage3D:w,texSubImage2D:dt,texSubImage3D:he,compressedTexSubImage2D:kt,compressedTexSubImage3D:Ft,scissor:J,viewport:tt,reset:gt}}function Wb(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,w){return m?new OffscreenCanvas(N,w):qo("canvas")}function _(N,w,K){let ct=1,at=Ft(N);if((at.width>K||at.height>K)&&(ct=K/Math.max(at.width,at.height)),ct<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ot=Math.floor(ct*at.width),J=Math.floor(ct*at.height);d===void 0&&(d=g(ot,J));let tt=w?g(ot,J):d;return tt.width=ot,tt.height=J,tt.getContext("2d").drawImage(N,0,0,ot,J),te("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+ot+"x"+J+")."),tt}else return"data"in N&&te("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),N;return N}function M(N){return N.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,w,K,ct,at,ot=!1){if(N!==null){if(i[N]!==void 0)return i[N];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let J;ct&&(J=t.get("EXT_texture_norm16"),J||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===i.RED&&(K===i.FLOAT&&(tt=i.R32F),K===i.HALF_FLOAT&&(tt=i.R16F),K===i.UNSIGNED_BYTE&&(tt=i.R8),K===i.UNSIGNED_SHORT&&J&&(tt=J.R16_EXT),K===i.SHORT&&J&&(tt=J.R16_SNORM_EXT)),w===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(tt=i.R8UI),K===i.UNSIGNED_SHORT&&(tt=i.R16UI),K===i.UNSIGNED_INT&&(tt=i.R32UI),K===i.BYTE&&(tt=i.R8I),K===i.SHORT&&(tt=i.R16I),K===i.INT&&(tt=i.R32I)),w===i.RG&&(K===i.FLOAT&&(tt=i.RG32F),K===i.HALF_FLOAT&&(tt=i.RG16F),K===i.UNSIGNED_BYTE&&(tt=i.RG8),K===i.UNSIGNED_SHORT&&J&&(tt=J.RG16_EXT),K===i.SHORT&&J&&(tt=J.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(tt=i.RG8UI),K===i.UNSIGNED_SHORT&&(tt=i.RG16UI),K===i.UNSIGNED_INT&&(tt=i.RG32UI),K===i.BYTE&&(tt=i.RG8I),K===i.SHORT&&(tt=i.RG16I),K===i.INT&&(tt=i.RG32I)),w===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),K===i.UNSIGNED_INT&&(tt=i.RGB32UI),K===i.BYTE&&(tt=i.RGB8I),K===i.SHORT&&(tt=i.RGB16I),K===i.INT&&(tt=i.RGB32I)),w===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),K===i.UNSIGNED_INT&&(tt=i.RGBA32UI),K===i.BYTE&&(tt=i.RGBA8I),K===i.SHORT&&(tt=i.RGBA16I),K===i.INT&&(tt=i.RGBA32I)),w===i.RGB&&(K===i.UNSIGNED_SHORT&&J&&(tt=J.RGB16_EXT),K===i.SHORT&&J&&(tt=J.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),w===i.RGBA){let j=ot?Vo:be.getTransfer(at);K===i.FLOAT&&(tt=i.RGBA32F),K===i.HALF_FLOAT&&(tt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(tt=j===Fe?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&J&&(tt=J.RGBA16_EXT),K===i.SHORT&&J&&(tt=J.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(N,w){let K;return N?w===null||w===Ln||w===Gr?K=i.DEPTH24_STENCIL8:w===Xn?K=i.DEPTH32F_STENCIL8:w===Ya&&(K=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ln||w===Gr?K=i.DEPTH_COMPONENT24:w===Xn?K=i.DEPTH_COMPONENT32F:w===Ya&&(K=i.DEPTH_COMPONENT16),K}function E(N,w){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==He&&N.minFilter!==Te?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function R(N){let w=new WeakRef(N);n.get(N).__ref=w,p.add(w),v.register(N,w,w)}function T(N){let w=n.get(N).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function I(N){A(N.target)}function P(N){D(N.target)}function A(N){N.removeEventListener("dispose",I),T(N),U(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function D(N){N.removeEventListener("dispose",P),T(N),k(N)}function O(){for(let N of p){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):A(w))}p.clear(),u.clear()}function U(N){let w=n.get(N);if(w.__webglInit===void 0)return;let K=N.source,ct=f.get(K);if(ct){let at=ct[w.__cacheKey];at.usedTimes--,at.usedTimes===0&&L(N),Object.keys(ct).length===0&&f.delete(K)}n.remove(N)}function L(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let K=N.source,ct=f.get(K);delete ct[w.__cacheKey],a.memory.textures--}function k(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let K=N.depthTexture;if(K&&K.renderTarget===N&&A(K),N.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(w.__webglFramebuffer[at]))for(let ot=0;ot<w.__webglFramebuffer[at].length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[at][ot]);else i.deleteFramebuffer(w.__webglFramebuffer[at]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[at])}else{if(Array.isArray(w.__webglFramebuffer))for(let at=0;at<w.__webglFramebuffer.length;at++)i.deleteFramebuffer(w.__webglFramebuffer[at]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let at=0;at<w.__webglColorRenderbuffer.length;at++)w.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[at]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ct=N.textures;for(let at=0,ot=ct.length;at<ot;at++){let J=n.get(ct[at]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(ct[at])}n.remove(N)}let z=0;function H(){z=0}function Y(){return z}function X(N){z=N}function st(){let N=z;return N>=s.maxTextures&&te("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,N}function q(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function B(N,w){let K=n.get(N);if(N.isVideoTexture&&he(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let ct=N.image;if(ct===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(K,N,w);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+w)}function Z(N,w){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Vt(K,N,w);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+w)}function rt(N,w){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Vt(K,N,w);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+w)}function nt(N,w){let K=n.get(N);if(N.version>0&&K.__version!==N.version){$t(K,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+w)}let ut={[es]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},Bt={[He]:i.NEAREST,[uh]:i.NEAREST_MIPMAP_NEAREST,[Wf]:i.NEAREST_MIPMAP_LINEAR,[Te]:i.LINEAR,[Fm]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},vt={[Hm]:i.NEVER,[Qf]:i.ALWAYS,[Gm]:i.LESS,[Ml]:i.LEQUAL,[Vm]:i.EQUAL,[jf]:i.GEQUAL,[Wm]:i.GREATER,[qm]:i.NOTEQUAL};function mt(N,w){let K=w.magFilter,ct=w.minFilter;if(w.type===Xn&&w.format!==ns&&w.format!==ls&&t.has("OES_texture_float_linear")===!1&&((K!==He||ct!==He&&ct!==uh)&&ts("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=He,ct=ct!==He&&ct!==Te&&w.mipmaps.length>0?uh:He),i.texParameteri(N,i.TEXTURE_WRAP_S,ut[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ut[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ut[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Bt[K]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Bt[ct]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===He||w.minFilter!==Wf&&w.minFilter!==cn||w.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Lt(N,w){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",I),R(w));let ct=w.source,at=f.get(ct);at===void 0&&(at={},f.set(ct,at));let ot=q(w);if(ot!==N.__cacheKey){at[ot]===void 0&&(at[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),at[ot].usedTimes++;let J=at[N.__cacheKey];J!==void 0&&(at[N.__cacheKey].usedTimes--,J.usedTimes===0&&L(w)),N.__cacheKey=ot,N.__webglTexture=at[ot].texture}return K}function wt(N,w,K){return Math.floor(Math.floor(N/K)/w)}function Rt(N,w,K,ct){let ot=N.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,K,ct,w.data);else{ot.sort((gt,F)=>gt.start-F.start);let J=0;for(let gt=1;gt<ot.length;gt++){let F=ot[J],et=ot[gt],ht=F.start+F.count,ft=wt(et.start,w.width,4),xt=wt(F.start,w.width,4);et.start<=ht+1&&ft===xt&&wt(et.start+et.count-1,w.width,4)===ft?F.count=Math.max(F.count,et.start+et.count-F.start):(++J,ot[J]=et)}ot.length=J+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let gt=0,F=ot.length;gt<F;gt++){let et=ot[gt],ht=Math.floor(et.start/4),ft=Math.ceil(et.count/4),xt=ht%w.width,yt=Math.floor(ht/w.width),Ot=ft,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,xt,yt,Ot,lt,K,ct,w.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function Vt(N,w,K){let ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=i.TEXTURE_3D);let at=Lt(N,w),ot=w.source;e.bindTexture(ct,N.__webglTexture,i.TEXTURE0+K);let J=n.get(ot);if(ot.version!==J.__version||at===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let lt=be.getPrimaries(be.workingColorSpace),Zt=w.colorSpace===Ti?null:be.getPrimaries(w.colorSpace),At=w.colorSpace===Ti||lt===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=_(w.image,!1,s.maxTextureSize);j=kt(w,j);let pt=r.convert(w.format,w.colorSpace),gt=r.convert(w.type),F=S(w.internalFormat,pt,gt,w.normalized,w.colorSpace,w.isVideoTexture);mt(ct,w);let et,ht=w.mipmaps,ft=w.isVideoTexture!==!0,xt=J.__version===void 0||at===!0,yt=ot.dataReady,Ot=E(w,j);if(w.isDepthTexture)F=x(w.format===ls,w.type),xt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,F,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,F,j.width,j.height,0,pt,gt,null));else if(w.isDataTexture)if(ht.length>0){ft&&xt&&e.texStorage2D(i.TEXTURE_2D,Ot,F,ht[0].width,ht[0].height);for(let lt=0,Zt=ht.length;lt<Zt;lt++)et=ht[lt],ft?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,et.width,et.height,pt,gt,et.data):e.texImage2D(i.TEXTURE_2D,lt,F,et.width,et.height,0,pt,gt,et.data);w.generateMipmaps=!1}else ft?(xt&&e.texStorage2D(i.TEXTURE_2D,Ot,F,j.width,j.height),yt&&Rt(w,j,pt,gt)):e.texImage2D(i.TEXTURE_2D,0,F,j.width,j.height,0,pt,gt,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,F,ht[0].width,ht[0].height,j.depth);for(let lt=0,Zt=ht.length;lt<Zt;lt++)if(et=ht[lt],w.format!==Yn)if(pt!==null)if(ft){if(yt)if(w.layerUpdates.size>0){let At=od(et.width,et.height,w.format,w.type);for(let St of w.layerUpdates){let ue=et.data.subarray(St*At/et.data.BYTES_PER_ELEMENT,(St+1)*At/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,St,et.width,et.height,1,pt,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,j.depth,pt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,F,et.width,et.height,j.depth,0,et.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,j.depth,pt,gt,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,F,et.width,et.height,j.depth,0,pt,gt,et.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&xt&&e.texStorage2D(i.TEXTURE_2D,Ot,F,ht[0].width,ht[0].height);for(let lt=0,Zt=ht.length;lt<Zt;lt++)et=ht[lt],w.format!==Yn?pt!==null?ft?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,et.width,et.height,pt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,F,et.width,et.height,0,et.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,et.width,et.height,pt,gt,et.data):e.texImage2D(i.TEXTURE_2D,lt,F,et.width,et.height,0,pt,gt,et.data)}else if(w.isDataArrayTexture)if(ft){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,F,j.width,j.height,j.depth),yt)if(w.layerUpdates.size>0){let lt=od(j.width,j.height,w.format,w.type);for(let Zt of w.layerUpdates){let At=j.data.subarray(Zt*lt/j.data.BYTES_PER_ELEMENT,(Zt+1)*lt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,j.width,j.height,1,pt,gt,At)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pt,gt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,j.width,j.height,j.depth,0,pt,gt,j.data);else if(w.isData3DTexture)ft?(xt&&e.texStorage3D(i.TEXTURE_3D,Ot,F,j.width,j.height,j.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pt,gt,j.data)):e.texImage3D(i.TEXTURE_3D,0,F,j.width,j.height,j.depth,0,pt,gt,j.data);else if(w.isFramebufferTexture){if(xt)if(ft)e.texStorage2D(i.TEXTURE_2D,Ot,F,j.width,j.height);else{let lt=j.width,Zt=j.height;for(let At=0;At<Ot;At++)e.texImage2D(i.TEXTURE_2D,At,F,lt,Zt,0,pt,gt,null),lt>>=1,Zt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==lt){lt.appendChild(j),u.add(w),lt.onpaint=ue=>{let Ue=ue.changedElements;for(let Nn of u)Ue.includes(Nn.image)&&(Nn.needsUpdate=!0)},lt.requestPaint();return}let Zt;try{Zt=lt.getElementImageDefaultSize(j)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;lt.requestPaint();return}let At=Math.ceil(Zt.width),St=Math.ceil(Zt.height);if(At===0||St===0)return;(xt||N.__width!==At||N.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,St,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=At,N.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:At,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ft&&xt){let lt=Ft(ht[0]);e.texStorage2D(i.TEXTURE_2D,Ot,F,lt.width,lt.height)}for(let lt=0,Zt=ht.length;lt<Zt;lt++)et=ht[lt],ft?yt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,pt,gt,et):e.texImage2D(i.TEXTURE_2D,lt,F,pt,gt,et);w.generateMipmaps=!1}else if(ft){if(xt){let lt=Ft(j);e.texStorage2D(i.TEXTURE_2D,Ot,F,lt.width,lt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,gt,j)}else e.texImage2D(i.TEXTURE_2D,0,F,pt,gt,j);M(w)&&w.mipmapsAutoUpdate===!0&&y(ct),J.__version=ot.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function $t(N,w,K){if(w.image.length!==6)return;let ct=Lt(N,w),at=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+K);let ot=n.get(at);if(at.version!==ot.__version||ct===!0){e.activeTexture(i.TEXTURE0+K);let J=be.getPrimaries(be.workingColorSpace),tt=w.colorSpace===Ti?null:be.getPrimaries(w.colorSpace),j=w.colorSpace===Ti||J===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pt=w.isCompressedTexture||w.image[0].isCompressedTexture,gt=w.image[0]&&w.image[0].isDataTexture,F=[];for(let St=0;St<6;St++)!pt&&!gt?F[St]=_(w.image[St],!0,s.maxCubemapSize):F[St]=gt?w.image[St].image:w.image[St],F[St]=kt(w,F[St]);let et=F[0],ht=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),xt=S(w.internalFormat,ht,ft,w.normalized,w.colorSpace),yt=w.isVideoTexture!==!0,Ot=ot.__version===void 0||ct===!0,lt=at.dataReady,Zt=E(w,et);mt(i.TEXTURE_CUBE_MAP,w);let At;if(w.isDepthTexture){if(xt=x(w.format===ls,w.type),Ot)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,et.width,et.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,et.width,et.height,0,ht,ft,null)}else if(pt){yt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,xt,et.width,et.height);for(let St=0;St<6;St++){At=F[St].mipmaps;for(let ue=0;ue<At.length;ue++){let Ue=At[ue];w.format!==Yn?ht!==null?yt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue,0,0,Ue.width,Ue.height,ht,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue,xt,Ue.width,Ue.height,0,Ue.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue,0,0,Ue.width,Ue.height,ht,ft,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue,xt,Ue.width,Ue.height,0,ht,ft,Ue.data)}}}else{if(At=w.mipmaps,yt&&Ot){At.length>0&&Zt++;let St=Ft(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,xt,St.width,St.height)}for(let St=0;St<6;St++)if(gt){yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,F[St].width,F[St].height,ht,ft,F[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,F[St].width,F[St].height,0,ht,ft,F[St].data);for(let ue=0;ue<At.length;ue++){let Nn=At[ue].image[St].image;yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue+1,0,0,Nn.width,Nn.height,ht,ft,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue+1,xt,Nn.width,Nn.height,0,ht,ft,Nn.data)}}else{yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ht,ft,F[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,ht,ft,F[St]);for(let ue=0;ue<At.length;ue++){let Ue=At[ue];yt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue+1,0,0,ht,ft,Ue.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue+1,xt,ht,ft,Ue.image[St])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ot.__version=at.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Pt(N,w,K,ct,at,ot){let J=r.convert(K.format,K.colorSpace),tt=r.convert(K.type),j=S(K.internalFormat,J,tt,K.normalized,K.colorSpace),pt=n.get(w),gt=n.get(K);if(gt.__renderTarget=w,!pt.__hasExternalTextures){let F=Math.max(1,w.width>>ot),et=Math.max(1,w.height>>ot);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,ot,j,F,et,w.depth,0,J,tt,null):e.texImage2D(at,ot,j,F,et,0,J,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,at,gt.__webglTexture,0,Yt(w)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,at,gt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(N,w,K){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let ct=w.depthTexture,at=ct&&ct.isDepthTexture?ct.type:null,ot=x(w.stencilBuffer,at),J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(w),ot,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(w),ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ot,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,N)}else{let ct=w.textures;for(let at=0;at<ct.length;at++){let ot=ct[at],J=r.convert(ot.format,ot.colorSpace),tt=r.convert(ot.type),j=S(ot.internalFormat,J,tt,ot.normalized,ot.colorSpace);dt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(w),j,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(N,w,K){let ct=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(w.depthTexture);at.__renderTarget=w;let ot=ct?w.depthTexture.image[0]:w.depthTexture.image;(!at.__webglTexture||ot.width!==w.width||ot.height!==w.height)&&(ot.width=w.width,ot.height=w.height,w.depthTexture.needsUpdate=!0),ct?nt(w.depthTexture,0):B(w.depthTexture,0);let J=at.__webglTexture,tt=Yt(w),j=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,pt=w.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ns)dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,j,J,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,j,J,0);else if(w.depthTexture.format===ls)dt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,j,J,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,j,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(N){let w=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ct=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){let at=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",at)};ct.addEventListener("dispose",at),w.__depthDisposeCallback=at}w.__boundDepthTexture=ct}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(K)for(let ct=0;ct<6;ct++)Gt(w.__webglFramebuffer[ct],N,ct);else N.texture.mipmaps.length>0?Gt(w.__webglFramebuffer[0],N,0):Gt(w.__webglFramebuffer,N,0);else if(K){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=i.createRenderbuffer(),Jt(w.__webglDepthbuffer[ct],N,!1);else{let at=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ot)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Jt(w.__webglDepthbuffer,N,!1);else{let at=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(N,w,K){let ct=n.get(N);w!==void 0&&Pt(ct.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&xe(N)}function Wt(N){let w=N.texture,K=n.get(N),ct=n.get(w);N.addEventListener("dispose",P),R(N);let at=N.textures,ot=N.isWebGLCubeRenderTarget===!0,J=at.length>1;if(J||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=w.version,a.memory.textures++),ot){K.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){K.__webglFramebuffer[tt]=[];for(let j=0;j<w.mipmaps.length;j++)K.__webglFramebuffer[tt][j]=i.createFramebuffer()}else K.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){K.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)K.__webglFramebuffer[tt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(J)for(let tt=0,j=at.length;tt<j;tt++){let pt=n.get(at[tt]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&dt(N)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let tt=0;tt<at.length;tt++){let j=at[tt];K.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[tt]);let pt=r.convert(j.format,j.colorSpace),gt=r.convert(j.type),F=S(j.internalFormat,pt,gt,j.normalized,j.colorSpace,N.isXRRenderTarget===!0),et=Yt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,F,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,K.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(K.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),mt(i.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Pt(K.__webglFramebuffer[tt][j],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,j);else Pt(K.__webglFramebuffer[tt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(J){for(let tt=0,j=at.length;tt<j;tt++){let pt=at[tt],gt=n.get(pt),F=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(F=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,gt.__webglTexture),mt(F,pt),Pt(K.__webglFramebuffer,N,pt,i.COLOR_ATTACHMENT0+tt,F,0),M(pt)&&y(F)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(tt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ct.__webglTexture),mt(tt,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)Pt(K.__webglFramebuffer[j],N,w,i.COLOR_ATTACHMENT0,tt,j);else Pt(K.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,tt,0);M(w)?y(tt):w.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&xe(N)}function G(N){let w=N.textures;for(let K=0,ct=w.length;K<ct;K++){let at=w[K];if(M(at)&&at.mipmapsAutoUpdate===!0){let ot=b(N),J=n.get(at).__webglTexture;e.bindTexture(ot,J),y(ot),e.unbindTexture()}}}let fe=[];function jt(N){if(N.samples>0){if(dt(N)===!1){let w=N.textures,K=N.width,ct=N.height,at=i.COLOR_BUFFER_BIT,ot=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(N),tt=w.length>1;if(tt)for(let pt=0;pt<w.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let pt=0;pt<w.length;pt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[pt]);let gt=n.get(w[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,K,ct,0,0,K,ct,at,i.NEAREST),l===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+pt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&fe.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let pt=0;pt<w.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,J.__webglColorRenderbuffer[pt]);let gt=n.get(w[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Yt(N){return Math.min(s.maxSamples,N.samples)}function dt(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function he(N){let w=a.render.frame;h.get(N)!==w&&(h.set(N,w),N.update())}function kt(N,w){let K=N.colorSpace,ct=N.format,at=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==Cr&&K!==Ti&&(be.getTransfer(K)===Fe?(ct!==Yn||at!==an)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",K)),w}function Ft(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=H,this.getTextureUnits=Y,this.setTextureUnits=X,this.setTexture2D=B,this.setTexture2DArray=Z,this.setTexture3D=rt,this.setTextureCube=nt,this.rebindTextures=Be,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=dt,this.dispose=O}function qb(i,t){function e(n,s=Ti){let r,a=be.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qf)return i.BYTE;if(n===Xf)return i.SHORT;if(n===Ya)return i.UNSIGNED_SHORT;if(n===fh)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Zf)return i.ALPHA;if(n===$f)return i.RGB;if(n===Yn)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Ei)return i.RED;if(n===mh)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===gh)return i.RG_INTEGER;if(n===vh)return i.RGBA_INTEGER;if(n===ml||n===gl||n===vl||n===xl)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xh||n===yh||n===_h||n===Mh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bh||n===Sh||n===Eh||n===Th||n===wh||n===yl||n===Ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bh||n===Sh)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Th)return r.COMPRESSED_R11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===yl)return r.COMPRESSED_RG11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rh||n===Ch||n===Ih||n===Ph||n===Lh||n===Dh||n===Nh||n===Uh||n===kh||n===Fh||n===zh||n===Bh||n===Oh||n===Hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ch)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ih)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ph)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gh||n===Vh||n===Wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gh)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===Xh||n===_l||n===Yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yb=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ie({vertexShader:Xb,fragmentShader:Yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sd=class extends is{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new bd,g={},_=e.getContextAttributes(),M=null,y=null,b=[],S=[],x=new Tt,E=null,R=null,T=new zn;T.viewport=new ae;let I=new zn;I.viewport=new ae;let P=[T,I],A=new lh,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let B=b[q];return B===void 0&&(B=new za,b[q]=B),B.getTargetRaySpace()},this.getControllerGrip=function(q){let B=b[q];return B===void 0&&(B=new za,b[q]=B),B.getGripSpace()},this.getHand=function(q){let B=b[q];return B===void 0&&(B=new za,b[q]=B),B.getHandSpace()};function U(q){let B=S.indexOf(q.inputSource);if(B===-1)return;let Z=b[B];Z!==void 0&&(Z.update(q.inputSource,q.frame,c||a),Z.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",k);for(let q=0;q<b.length;q++){let B=S[q];B!==null&&(S[q]=null,b[q].disconnect(B))}D=null,O=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",L),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,rt=null,nt=null;_.depth&&(nt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=_.stencil?ls:ns,rt=_.stencil?Gr:Ln);let ut={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new qe(d.textureWidth,d.textureHeight,{format:Yn,type:an,depthTexture:new qn(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new qe(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(q){for(let B=0;B<q.removed.length;B++){let Z=q.removed[B],rt=S.indexOf(Z);rt>=0&&(S[rt]=null,b[rt].disconnect(Z))}for(let B=0;B<q.added.length;B++){let Z=q.added[B],rt=S.indexOf(Z);if(rt===-1){for(let ut=0;ut<b.length;ut++)if(ut>=S.length){S.push(Z),rt=ut;break}else if(S[ut]===null){S[ut]=Z,rt=ut;break}if(rt===-1)break}let nt=b[rt];nt&&nt.connect(Z)}}function z(q,B){B===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(B.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let B=q.near,Z=q.far;m.texture!==null&&(m.depthNear>0&&(B=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),A.near=I.near=T.near=B,A.far=I.far=T.far=Z,(D!==A.near||O!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),D=A.near,O=A.far),A.layers.mask=q.layers.mask|6,T.layers.mask=A.layers.mask&-5,I.layers.mask=A.layers.mask&-3;let rt=q.parent,nt=A.cameras;z(A,rt);for(let ut=0;ut<nt.length;ut++)z(nt[ut],rt);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),H(q,A,rt)};function H(q,B,Z){Z===null?q.matrix.copy(B.matrixWorld):(q.matrix.copy(Z.matrixWorld),q.matrix.invert(),q.matrix.multiply(B.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(B.projectionMatrix),q.projectionMatrixInverse.copy(B.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Fc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(q){return g[q]};let Y=null;function X(q,B){if(h=B.getViewerPose(c||a),p=B,h!==null){let Z=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let rt=!1;Z.length!==A.cameras.length&&(A.cameras.length=0,rt=!0);for(let vt=0;vt<Z.length;vt++){let mt=Z[vt],Lt=null;if(f!==null)Lt=f.getViewport(mt);else{let Rt=u.getViewSubImage(d,mt);Lt=Rt.viewport,vt===0&&(t.setRenderTargetTextures(y,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(y))}let wt=P[vt];wt===void 0&&(wt=new zn,wt.layers.enable(vt),wt.viewport=new ae,P[vt]=wt),wt.matrix.fromArray(mt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(mt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),vt===0&&(A.matrix.copy(wt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),rt===!0&&A.cameras.push(wt)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let vt=u.getDepthInformation(Z[0]);vt&&vt.isValid&&vt.texture&&m.init(vt,s.renderState)}if(nt&&nt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let vt=0;vt<Z.length;vt++){let mt=Z[vt].camera;if(mt){let Lt=g[mt];Lt||(Lt=new Qo,g[mt]=Lt);let wt=u.getCameraImage(mt);Lt.sourceTexture=wt}}}}for(let Z=0;Z<b.length;Z++){let rt=S[Z],nt=b[Z];rt!==null&&nt!==void 0&&nt.update(rt,B,c||a)}Y&&Y(q,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),p=null}let st=new w0;st.setAnimationLoop(X),this.setAnimationLoop=function(q){Y=q},this.dispose=function(){}}},Kb=new de,k0=new re;k0.set(-1,0,0,0,1,0,0,0,1);function Zb(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,sd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Kb.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(k0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $b(i,t,e,n){let s={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(_,b);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let M=i.createBuffer(),y=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=y.length;S<x;S++){let E=y[S];if(Array.isArray(E))for(let R=0,T=E.length;R<T;R++)h(E[R],S,R,b);else h(E,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,b){if(d(_,M,y,b)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let E=0;for(let R=0;R<x.length;R++){let T=x[R],I=v(T,!0);u(T,_.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function d(_,M,y,b){let S=_.value,x=M+"_"+y;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let E=b[x],R=!1;for(let T=0;T<S.length;T++)f(S[T],E,T)===!0&&(R=!0);return R}return f(S,b,x)}function f(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let b=M[y];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,b=16;for(let x=0,E=M.length;x<E;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,I=R.length;T<I;T++){let P=R[T],A=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(M[x])||Array.isArray(P.value),O=y;for(let L=0,k=A.length;L<k;L++){let z=A[L],H=v(z,D),Y=y%b,X=Y%H.boundary,st=Y+X;y+=X,st!==0&&b-st<H.storage&&(y+=b-st),L===0&&(O=y),y+=H.storage}let U=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new U((y-O)/Float32Array.BYTES_PER_ELEMENT),P.__offset=O}}let S=y%b;return S>0&&(y+=b-S),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):te("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Jb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function jb(){return hs===null&&(hs=new Pn(Jb,16,16,cs,Mn),hs.name="DFG_LUT",hs.minFilter=Te,hs.magFilter=Te,hs.wrapS=ii,hs.wrapT=ii,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var tu=class{constructor(t={}){let{canvas:e=Ym(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=an}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([vh,gh,mh]),g=new Set([an,Ln,Ya,Gr,dh,ph]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,x=[],E=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,P=null,A=null,D=null,O=null;this._outputColorSpace=Vn;let U=0,L=0,k=null,z=-1,H=null,Y=new ae,X=new ae,st=null,q=new we(0),B=0,Z=e.width,rt=e.height,nt=1,ut=null,Bt=null,vt=new ae(0,0,Z,rt),mt=new ae(0,0,Z,rt),Lt=!1,wt=new Lr,Rt=new Hc,Vt=!1,$t=!1,Pt=new de,Jt=new V,Gt=new ae,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function Wt(){return k===null?nt:1}let G=n;function fe(C,W){return e.getContext(C,W)}let jt,Yt,dt,he,kt,Ft,N,w,K,ct,at,ot,J,tt,j,pt,gt,F,et,ht,ft,xt,yt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",St,!1),G===null){let W="webgl2";if(G=fe(W,C),G===null)throw fe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(C){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",St,!1),ne("WebGLRenderer: "+C.message),C}function Ot(){jt=new cM(G),jt.init(),ft=new qb(G,jt),Yt=new j_(G,jt,t,ft),dt=new Vb(G,jt),Yt.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),A=G.createFramebuffer(),D=G.createFramebuffer(),O=G.createFramebuffer(),he=new fM(G),kt=new Cb,Ft=new Wb(G,jt,dt,kt,Yt,ft,he),N=new lM(T),w=new u1(G),xt=new $_(G,w),K=new hM(G,w,he,xt),ct=new pM(G,K,w,xt,he),F=new dM(G,Yt,Ft),j=new Q_(kt),at=new Rb(T,N,jt,Yt,xt,j),ot=new Zb(T,kt),J=new Pb,tt=new Fb(jt),gt=new Z_(T,N,dt,ct,p,l),pt=new Gb(T,ct,Yt),yt=new $b(G,he,Yt,dt),et=new J_(G,jt,he),ht=new uM(G,jt,he),he.programs=at.programs,T.capabilities=Yt,T.extensions=jt,T.properties=kt,T.renderLists=J,T.shadowMap=pt,T.state=dt,T.info=he}v!==an&&(R=new gM(v,e.width,e.height,o,s,r));let lt=new Sd(T,G);this.xr=lt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=jt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=jt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(C){C===void 0||C===nt||(nt=C,this.setSize(Z,rt,!1))},this.getSize=function(C){return C.set(Z,rt)},this.setSize=function(C,W,it=!0){if(lt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=C,rt=W,e.width=Math.floor(C*nt),e.height=Math.floor(W*nt),it===!0&&(e.style.width=C+"px",e.style.height=W+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(Z*nt,rt*nt).floor()},this.setDrawingBufferSize=function(C,W,it){Z=C,rt=W,nt=it,e.width=Math.floor(C*it),e.height=Math.floor(W*it),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(v===an){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Y)},this.getViewport=function(C){return C.copy(vt)},this.setViewport=function(C,W,it,$){C.isVector4?vt.set(C.x,C.y,C.z,C.w):vt.set(C,W,it,$),dt.viewport(Y.copy(vt).multiplyScalar(Wt()).round())},this.getScissor=function(C){return C.copy(mt)},this.setScissor=function(C,W,it,$){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,W,it,$),dt.scissor(X.copy(mt).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(C){dt.setScissorTest(Lt=C)},this.setOpaqueSort=function(C){ut=C},this.setTransparentSort=function(C){Bt=C},this.getClearColor=function(C){return C.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,it=!0){let $=0;if(C){let Q=!1;if(k!==null){let Mt=k.texture.format;Q=m.has(Mt)}if(Q){let Mt=k.texture.type,Nt=g.has(Mt),bt=gt.getClearColor(),Ct=gt.getClearAlpha(),Xt=bt.r,Qt=bt.g,le=bt.b;Nt?(_[0]=Xt,_[1]=Qt,_[2]=le,_[3]=Ct,G.clearBufferuiv(G.COLOR,0,_)):(M[0]=Xt,M[1]=Qt,M[2]=le,M[3]=Ct,G.clearBufferiv(G.COLOR,0,M))}else $|=G.COLOR_BUFFER_BIT}W&&($|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",St,!1),R!==null&&R.dispose(),gt.dispose(),J.dispose(),tt.dispose(),Ft.dispose(),kt.dispose(),N.dispose(),ct.dispose(),K.dispose(),xt.dispose(),yt.dispose(),at.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Jl),lt.removeEventListener("sessionend",Un),nn.stop()};function Zt(C){C.preventDefault(),ed("WebGLRenderer: Context Lost."),I=!0}function At(){ed("WebGLRenderer: Context Restored."),I=!1;let C=he.autoReset,W=pt.enabled,it=pt.autoUpdate,$=pt.needsUpdate,Q=pt.type;Ot(),he.autoReset=C,pt.enabled=W,pt.autoUpdate=it,pt.needsUpdate=$,pt.type=Q}function St(C){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){let W=C.target;W.removeEventListener("dispose",ue),Ue(W)}function Ue(C){Nn(C),kt.remove(C)}function Nn(C){let W=kt.get(C).programs;W!==void 0&&(W.forEach(function(it){at.releaseProgram(it)}),(C.isShaderMaterial||C.isNodeMaterial)&&at.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,it,$,Q,Mt){W===null&&(W=xe);let Nt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,bt=Xs(C,W,it,$,Q);dt.setMaterial($,Nt);let Ct=it.index,Xt=1;if($.wireframe===!0){if(Ct=K.getWireframeAttribute(it),Ct===void 0)return;Xt=2}let Qt=it.drawRange,le=it.attributes.position,Ht=Qt.start*Xt,pe=(Qt.start+Qt.count)*Xt;Mt!==null&&(Ht=Math.max(Ht,Mt.start*Xt),pe=Math.min(pe,(Mt.start+Mt.count)*Xt)),Ct!==null?(Ht=Math.max(Ht,0),pe=Math.min(pe,Ct.count)):le!=null&&(Ht=Math.max(Ht,0),pe=Math.min(pe,le.count));let Ke=pe-Ht;if(Ke<0||Ke===1/0)return;xt.setup(Q,$,bt,it,Ct);let De,Ne=et;if(Ct!==null&&(De=w.get(Ct),Ne=ht,Ne.setIndex(De)),Q.isMesh)$.wireframe===!0?(dt.setLineWidth($.wireframeLinewidth*Wt()),Ne.setMode(G.LINES)):Ne.setMode(G.TRIANGLES);else if(Q.isLine){let fn=$.linewidth;fn===void 0&&(fn=1),dt.setLineWidth(fn*Wt()),Q.isLineSegments?Ne.setMode(G.LINES):Q.isLineLoop?Ne.setMode(G.LINE_LOOP):Ne.setMode(G.LINE_STRIP)}else Q.isPoints?Ne.setMode(G.POINTS):Q.isSprite&&Ne.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let fn=Q._multiDrawStarts,Dt=Q._multiDrawCounts,pn=Q._multiDrawCount,se=Ct?w.get(Ct).bytesPerElement:1,ni=kt.get($).currentProgram.getUniforms();for(let An=0;An<pn;An++)ni.setValue(G,"_gl_DrawID",An),Ne.render(fn[An]/se,Dt[An])}else if(Q.isInstancedMesh)Ne.renderInstances(Ht,Ke,Q.count);else if(it.isInstancedBufferGeometry){let fn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Dt=Math.min(it.instanceCount,fn);Ne.renderInstances(Ht,Ke,Dt)}else Ne.render(Ht,Ke)};function Po(C,W,it,$){P!==null&&C.isNodeMaterial&&P.setObject($,C),Vt===!0&&j.setState(C,it,!1),C.transparent===!0&&C.side===Ae&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,qs(C,W,$),C.side=os,C.needsUpdate=!0,qs(C,W,$),C.side=Ae):qs(C,W,$)}this.compile=function(C,W,it=null){it===null&&(it=C),P!==null&&P.renderStart(C,W,it),S=tt.get(it),S.init(W),E.push(S),it.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),C!==it&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),$t=this.localClippingEnabled,Vt=j.init(this.clippingPlanes,$t),Vt===!0&&j.setGlobalState(this.clippingPlanes,W),P!==null&&pt.render(S.state.shadowsArray,it,W);let $=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Mt=Q.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){let bt=Mt[Nt];Po(bt,it,W,Q),$.add(bt)}else Po(Mt,it,W,Q),$.add(Mt)}),S=E.pop(),P!==null&&P.renderEnd(),$},this.compileAsync=function(C,W,it=null){let $=this.compile(C,W,it);return new Promise(Q=>{function Mt(){if($.forEach(function(Nt){let Ct=kt.get(Nt).currentProgram;(Ct===void 0||Ct.isReady())&&$.delete(Nt)}),$.size===0){Q(C);return}setTimeout(Mt,10)}jt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let fa=null;function ei(C){fa&&fa(C)}function Jl(){nn.stop()}function Un(){nn.start()}let nn=new w0;nn.setAnimationLoop(ei),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(C){fa=C,lt.setAnimationLoop(C),C===null?nn.stop():nn.start()},lt.addEventListener("sessionstart",Jl),lt.addEventListener("sessionend",Un),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(C,W);let it=lt.enabled===!0&&lt.isPresenting===!0,$=R!==null&&(k===null||it)&&R.begin(T,k);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(W),W=lt.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,W,k),S=tt.get(C,E.length),S.init(W),S.state.textureUnits=Ft.getTextureUnits(),E.push(S),Pt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Rt.setFromArrayCamera(W):wt.setFromProjectionMatrix(Pt,_i,W.reversedDepth),$t=this.localClippingEnabled,Vt=j.init(this.clippingPlanes,$t),b=J.get(C,x.length),b.init(),x.push(b),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Nt=T.xr.getDepthSensingMesh();Nt!==null&&Ye(Nt,W,-1/0,T.sortObjects)}Ye(C,W,0,T.sortObjects),b.finish(),P!==null&&P.updateLights(S.state.lightsArray),T.sortObjects===!0&&b.sort(ut,Bt),Be=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Be&&gt.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&j.beginShadows();let Q=S.state.shadowsArray;if(pt.render(Q,C,W),Vt===!0&&j.endShadows(),($&&R.hasRenderPass())===!1){let Nt=b.opaque,bt=b.transmissive;if(S.setupLights(),W.isArrayCamera){let Ct=W.cameras;if(bt.length>0)for(let Xt=0,Qt=Ct.length;Xt<Qt;Xt++){let le=Ct[Xt];Zi(Nt,bt,C,le)}Be&&gt.render(C);for(let Xt=0,Qt=Ct.length;Xt<Qt;Xt++){let le=Ct[Xt];da(b,C,le,le.viewport)}}else bt.length>0&&Zi(Nt,bt,C,W),Be&&gt.render(C),da(b,C,W)}k!==null&&L===0&&(Ft.updateMultisampleRenderTarget(k),Ft.updateRenderTargetMipmap(k)),$&&R.end(T),C.isScene===!0&&C.onAfterRender(T,C,W),xt.resetDefaultState(),z=-1,H=null,E.pop(),E.length>0?(S=E[E.length-1],Ft.setTextureUnits(S.state.textureUnits),Vt===!0&&j.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,P!==null&&P.renderEnd()};function Ye(C,W,it,$){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)it=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Nt=W.isArrayCamera?Rt:wt;if(!C.frustumCulled||C.intersectsFrustum(Nt)){$&&Gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pt);let bt=ct.update(C),Ct=C.material;Ct.visible&&b.push(C,bt,Ct,it,Gt.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){let Nt=W.isArrayCamera?Rt:wt;if(!C.frustumCulled||C.intersectsFrustum(Nt)){let bt=ct.update(C),Ct=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Gt.copy(C.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Gt.copy(bt.boundingSphere.center)),Gt.applyMatrix4(C.matrixWorld).applyMatrix4(Pt)),Array.isArray(Ct)){let Xt=bt.groups;for(let Qt=0,le=Xt.length;Qt<le;Qt++){let Ht=Xt[Qt],pe=Ct[Ht.materialIndex];pe&&pe.visible&&b.push(C,bt,pe,it,Gt.z,Ht,W)}}else Ct.visible&&b.push(C,bt,Ct,it,Gt.z,null,W)}}}let Mt=C.children;for(let Nt=0,bt=Mt.length;Nt<bt;Nt++)Ye(Mt[Nt],W,it,$)}function da(C,W,it,$){let{opaque:Q,transmissive:Mt,transparent:Nt}=C;S.setupLightsView(it),Vt===!0&&j.setGlobalState(T.clippingPlanes,it),$&&dt.viewport(Y.copy($)),Q.length>0&&As(Q,W,it),Mt.length>0&&As(Mt,W,it),Nt.length>0&&As(Nt,W,it),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Zi(C,W,it,$){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Ht=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new qe(1,1,{generateMipmaps:!0,type:Ht?Mn:an,minFilter:cn,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Mt=S.state.transmissionRenderTarget[$.id],Nt=$.viewport||Y;Mt.setSize(Nt.z*T.transmissionResolutionScale,Nt.w*T.transmissionResolutionScale);let bt=T.getRenderTarget(),Ct=T.getActiveCubeFace(),Xt=T.getActiveMipmapLevel();T.setRenderTarget(Mt),T.getClearColor(q),B=T.getClearAlpha(),B<1&&T.setClearColor(16777215,.5),T.clear(),Be&&gt.render(it);let Qt=T.toneMapping;T.toneMapping=Si;let le=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),Vt===!0&&j.setGlobalState(T.clippingPlanes,$),As(C,it,$),Ft.updateMultisampleRenderTarget(Mt),Ft.updateRenderTargetMipmap(Mt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let pe=0,Ke=W.length;pe<Ke;pe++){let De=W[pe],{object:Ne,geometry:fn,material:Dt,group:pn}=De;if(Dt.side===Ae&&Ne.layers.test($.layers)){let se=Dt.side;Dt.side=_n,Dt.needsUpdate=!0,br(Ne,it,$,fn,Dt,pn),Dt.side=se,Dt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Ft.updateMultisampleRenderTarget(Mt),Ft.updateRenderTargetMipmap(Mt))}T.setRenderTarget(bt,Ct,Xt),T.setClearColor(q,B),le!==void 0&&($.viewport=le),T.toneMapping=Qt}function As(C,W,it){let $=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,Mt=C.length;Q<Mt;Q++){let Nt=C[Q],{object:bt,geometry:Ct,group:Xt}=Nt,Qt=Nt.material;Qt.allowOverride===!0&&$!==null&&(Qt=$),bt.layers.test(it.layers)&&br(bt,W,it,Ct,Qt,Xt)}}function br(C,W,it,$,Q,Mt){P!==null&&Q.isNodeMaterial&&P.setObject(C,Q),C.onBeforeRender(T,W,it,$,Q,Mt),C.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(T,W,it,$,C,Mt),Q.transparent===!0&&Q.side===Ae&&Q.forceSinglePass===!1?(Q.side=_n,Q.needsUpdate=!0,T.renderBufferDirect(it,W,$,Q,C,Mt),Q.side=os,Q.needsUpdate=!0,T.renderBufferDirect(it,W,$,Q,C,Mt),Q.side=Ae):T.renderBufferDirect(it,W,$,Q,C,Mt),C.onAfterRender(T,W,it,$,Q,Mt)}function pa(C){let W=0;for(let it of C)it.texture!==null&&W++;return W}function qs(C,W,it){W.isScene!==!0&&(W=xe);let $=kt.get(C),Q=S.state.lights,Mt=S.state.shadowsArray,Nt=Q.state.version,bt=at.getParameters(C,Q.state,Mt,W,it,S.state.lightProbeGridArray),Ct=at.getProgramCacheKey(bt),Xt=$.programs;$.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,$.fog=W.fog;let Qt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;$.envMap=N.get(C.envMap||$.environment,Qt),$.envMapRotation=$.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",ue),Xt=new Map,$.programs=Xt,$.programVariants=new Map);let le=Xt.get(Ct);if(le!==void 0){if($.currentProgram===le&&$.lightsStateVersion===Nt)return ma(C,bt),le}else bt.uniforms=at.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,it,bt),C.onBeforeCompile(bt,T),le=at.acquireProgram(bt,Ct),Xt.set(Ct,le),$.uniforms=bt.uniforms;let Ht=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ht.clippingPlanes=j.uniform),ma(C,bt),$.needsLights=Ks(C),$.lightsStateVersion=Nt,$.needsLights&&(Ht.ambientLightColor.value=Q.state.ambient,Ht.sunLights.value=Q.state.sun,Ht.sunLightShadows.value=Q.state.sunShadow,Ht.directionalLights.value=Q.state.directional,Ht.directionalLightShadows.value=Q.state.directionalShadow,Ht.spotLights.value=Q.state.spot,Ht.spotLightShadows.value=Q.state.spotShadow,Ht.rectAreaLights.value=Q.state.rectArea,Ht.ltc_1.value=Q.state.rectAreaLTC1,Ht.ltc_2.value=Q.state.rectAreaLTC2,Ht.pointLights.value=Q.state.point,Ht.pointLightShadows.value=Q.state.pointShadow,Ht.hemisphereLights.value=Q.state.hemi,Ht.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ht.sunShadowCascade.value=Q.state.sunShadowCascade,Ht.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ht.spotLightMatrix.value=Q.state.spotLightMatrix,Ht.spotLightMap.value=Q.state.spotLightMap,Ht.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=pa(S.state.lightProbeGridArray),$.currentProgram=le,$.uniformsList=null,le}function Lo(C,W,it,$,Q){let Mt=kt.get(C),Nt=Mt.currentProgram.id+","+$+","+Q,bt=Mt.programVariants.get(Nt);return bt===void 0?(bt=qs(C,W,it),Mt.programVariants.set(Nt,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=$,Mt.toneMapping=Q),bt}function $i(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=Za.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function ma(C,W){let it=kt.get(C);it.outputColorSpace=W.outputColorSpace,it.batching=W.batching,it.batchingColor=W.batchingColor,it.instancing=W.instancing,it.instancingColor=W.instancingColor,it.instancingMorph=W.instancingMorph,it.skinning=W.skinning,it.morphTargets=W.morphTargets,it.morphNormals=W.morphNormals,it.morphColors=W.morphColors,it.morphTargetsCount=W.morphTargetsCount,it.numClippingPlanes=W.numClippingPlanes,it.numIntersection=W.numClipIntersection,it.vertexAlphas=W.vertexAlphas,it.vertexTangents=W.vertexTangents,it.toneMapping=W.toneMapping}function Xs(C,W,it,$,Q){W.isScene!==!0&&(W=xe),Ft.resetTextureUnits();let Mt=W.fog,Nt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?W.environment:null,bt=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:be.workingColorSpace,Ct=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Xt=N.get($.envMap||Nt,Ct),Qt=$.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,le=!!it.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ht=!!it.morphAttributes.position,pe=!!it.morphAttributes.normal,Ke=!!it.morphAttributes.color,De=Si;$.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(De=T.toneMapping);let Ne=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,fn=Ne!==void 0?Ne.length:0,Dt=kt.get($),pn=S.state.lights;if(Vt===!0&&($t===!0||C!==H)){let Ze=C===H&&$.id===z;j.setState($,C,Ze)}let se=!1,ni=!1;$.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==pn.state.version||Q.isBatchedMesh&&Dt.batching===!1||!Q.isBatchedMesh&&Dt.batching===!0||Q.isBatchedMesh&&Dt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Dt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Dt.instancing===!1||!Q.isInstancedMesh&&Dt.instancing===!0||Q.isSkinnedMesh&&Dt.skinning===!1||!Q.isSkinnedMesh&&Dt.skinning===!0||Q.isInstancedMesh&&Dt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Dt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Dt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Dt.instancingMorph===!1&&Q.morphTexture!==null||Dt.envMap!==Xt||$.fog===!0&&Dt.fog!==Mt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==j.numPlanes||Dt.numIntersection!==j.numIntersection)||Dt.vertexAlphas!==Qt||Dt.vertexTangents!==le||Dt.morphTargets!==Ht||Dt.morphNormals!==pe||Dt.morphColors!==Ke||Dt.morphTargetsCount!==fn||Dt.numLightProbeGrids!==pa(S.state.lightProbeGridArray)?se=!0:(Dt.outputColorSpace!==bt||Dt.toneMapping!==De)&&(ni=!0):(se=!0,Dt.__version=$.version);let An=Dt.currentProgram;(se===!0||ni===!0)&&(An=ni===!0?Lo($,W,Q,bt,De):qs($,W,Q),P&&$.isNodeMaterial&&P.onUpdateProgram($,An,Dt));let va=!1,Zs=!1,Sr=!1,Pe=An.getUniforms(),Rn=Dt.uniforms;if(dt.useProgram(An.program)&&(va=!0,Zs=!0,Sr=!0),$.id!==z&&(z=$.id,Zs=!0),va||H!==C){dt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pe.setValue(G,"projectionMatrix",C.projectionMatrix),Pe.setValue(G,"viewMatrix",C.matrixWorldInverse);let yn=Pe.map.cameraPosition;yn!==void 0&&yn.setValue(G,Jt.setFromMatrixPosition(C.matrixWorld)),Yt.logarithmicDepthBuffer&&Pe.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Pe.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),H!==C&&(H=C,Zs=!0,Sr=!0)}if(Dt.needsLights&&(pn.state.sunShadowMap.length>0&&Pe.setValue(G,"sunShadowMap",pn.state.sunShadowMap,Ft),pn.state.directionalShadowMap.length>0&&Pe.setValue(G,"directionalShadowMap",pn.state.directionalShadowMap,Ft),pn.state.spotShadowMap.length>0&&Pe.setValue(G,"spotShadowMap",pn.state.spotShadowMap,Ft),pn.state.pointShadowMap.length>0&&Pe.setValue(G,"pointShadowMap",pn.state.pointShadowMap,Ft)),Q.isSkinnedMesh){Pe.setOptional(G,Q,"bindMatrix"),Pe.setOptional(G,Q,"bindMatrixInverse");let Ze=Q.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Pe.setValue(G,"boneTexture",Ze.boneTexture,Ft))}Q.isBatchedMesh&&(Pe.setOptional(G,Q,"batchingTexture"),Pe.setValue(G,"batchingTexture",Q._matricesTexture,Ft),Pe.setOptional(G,Q,"batchingIdTexture"),Pe.setValue(G,"batchingIdTexture",Q._indirectTexture,Ft),Pe.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Pe.setValue(G,"batchingColorTexture",Q._colorsTexture,Ft));let Di=it.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&F.update(Q,it,An),(Zs||Dt.receiveShadow!==Q.receiveShadow)&&(Dt.receiveShadow=Q.receiveShadow,Pe.setValue(G,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&W.environment!==null&&(Rn.envMapIntensity.value=W.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=jb()),Zs){if(Pe.setValue(G,"toneMappingExposure",T.toneMappingExposure),Dt.needsLights&&Ys(Rn,Sr),Mt&&$.fog===!0&&ot.refreshFogUniforms(Rn,Mt),ot.refreshMaterialUniforms(Rn,$,nt,rt,S.state.transmissionRenderTarget[C.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ze=y,yn=0;for(let Ji of S.state.lightProbeGridArray)Ji.texture!==null&&(Ze.textures[yn]=Ji.texture,Ze.min[yn]=Ji.boundingBox.min,Ze.max[yn]=Ji.boundingBox.max,Ze.resolution[yn]=Ji.resolution,Ze.intensity[yn]=Ji.intensity,yn++);for(let Ji in Ze)Ze[Ji].length=yn;Rn.probesSH.value=Ze.textures,Rn.probesMin.value=Ze.min,Rn.probesMax.value=Ze.max,Rn.probesResolution.value=Ze.resolution,Rn.probesIntensity.value=Ze.intensity}Za.upload(G,$i(Dt),Rn,Ft)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Za.upload(G,$i(Dt),Rn,Ft),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Pe.setValue(G,"center",Q.center),Pe.setValue(G,"modelViewMatrix",Q.modelViewMatrix),Pe.setValue(G,"normalMatrix",Q.normalMatrix),Pe.setValue(G,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let Ze=$.uniformsGroups;for(let yn=0,Ji=Ze.length;yn<Ji;yn++){let Fp=Ze[yn];yt.update(Fp,An),yt.bind(Fp,An)}}return An}function Ys(C,W){C.ambientLightColor.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Ks(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(C,W,it){let $=kt.get(C);$.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),kt.get(C.texture).__webglTexture=W,kt.get(C.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:it,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let it=kt.get(C);it.__webglFramebuffer=W,it.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,it=0){k=C,U=W,L=it;let $=null,Q=!1,Mt=!1;if(C){let bt=kt.get(C);if(bt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(G.FRAMEBUFFER,bt.__webglFramebuffer),Y.copy(C.viewport),X.copy(C.scissor),st=C.scissorTest,dt.viewport(Y),dt.scissor(X),dt.setScissorTest(st),z=-1;return}else if(bt.__webglFramebuffer===void 0)Ft.setupRenderTarget(C);else if(bt.__hasExternalTextures)Ft.rebindTextures(C,kt.get(C.texture).__webglTexture,kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Qt=C.depthTexture;if(bt.__boundDepthTexture!==Qt){if(Qt!==null&&kt.has(Qt)&&(C.width!==Qt.image.width||C.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(C)}}let Ct=C.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Mt=!0);let Xt=kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?$=Xt[W][it]:$=Xt[W],Q=!0):C.samples>0&&Ft.useMultisampledRTT(C)===!1?$=kt.get(C).__webglMultisampledFramebuffer:Array.isArray(Xt)?$=Xt[it]:$=Xt,Y.copy(C.viewport),X.copy(C.scissor),st=C.scissorTest}else Y.copy(vt).multiplyScalar(nt).round(),X.copy(mt).multiplyScalar(nt).round(),st=Lt;if(it!==0&&($=A),dt.bindFramebuffer(G.FRAMEBUFFER,$)&&dt.drawBuffers(C,$),dt.viewport(Y),dt.scissor(X),dt.setScissorTest(st),Q){let bt=kt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,bt.__webglTexture,it)}else if(Mt){let bt=W;for(let Ct=0;Ct<C.textures.length;Ct++){let Xt=kt.get(C.textures[Ct]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ct,Xt.__webglTexture,it,bt)}}else if(C!==null&&it!==0){let bt=kt.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bt.__webglTexture,it)}z=-1};function ga(C){let W=kt.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=Yt.textureFormatReadable(C.format),W.__typeReadable=Yt.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,it,$,Q,Mt,Nt,bt=0){if(!(C&&C.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Xt=dt.getBoundFramebuffer(G.READ_FRAMEBUFFER);dt.bindFramebuffer(G.READ_FRAMEBUFFER,Ct);try{let Qt=C.textures[bt],le=Qt.format,Ht=Qt.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+bt);let pe=ga(Qt);if(pe.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-$&&it>=0&&it<=C.height-Q&&G.readPixels(W,it,$,Q,ft.convert(le),ft.convert(Ht),Mt)}finally{dt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(C,W,it,$,Q,Mt,Nt,bt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(W>=0&&W<=C.width-$&&it>=0&&it<=C.height-Q){let Xt=dt.getBoundFramebuffer(G.READ_FRAMEBUFFER);dt.bindFramebuffer(G.READ_FRAMEBUFFER,Ct);let Qt=C.textures[bt],le=Qt.format,Ht=Qt.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+bt);let pe=ga(Qt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ke),G.bufferData(G.PIXEL_PACK_BUFFER,Mt.byteLength,G.STREAM_READ),G.readPixels(W,it,$,Q,ft.convert(le),ft.convert(Ht),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);let De=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Zm(G,De,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ke),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Mt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ke),G.deleteSync(De),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,it=0){let $=Math.pow(2,-it),Q=Math.floor(C.image.width*$),Mt=Math.floor(C.image.height*$),Nt=W!==null?W.x:0,bt=W!==null?W.y:0;Ft.setTexture2D(C,0),dt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,it,0,0,Nt,bt,Q,Mt),dt.unbindTexture()},this.copyTextureToTexture=function(C,W,it=null,$=null,Q=0,Mt=0){let Nt,bt,Ct,Xt,Qt,le,Ht,pe,Ke,De=C.isCompressedTexture?C.mipmaps[Mt]:C.image;if(it!==null)Nt=it.max.x-it.min.x,bt=it.max.y-it.min.y,Ct=it.isBox3?it.max.z-it.min.z:1,Xt=it.min.x,Qt=it.min.y,le=it.isBox3?it.min.z:0;else{let Pe=Math.pow(2,-Q);Nt=Math.floor(C.width*Pe),bt=Math.floor(C.height*Pe),C.isDataArrayTexture?Ct=De.depth:C.isData3DTexture?Ct=Math.floor(De.depth*Pe):Ct=1,Xt=0,Qt=0,le=0}$!==null?(Ht=$.x,pe=$.y,Ke=$.z):(Ht=0,pe=0,Ke=0);let Ne=ft.convert(W.format),fn=ft.convert(W.type),Dt;W.isData3DTexture?(Ft.setTexture3D(W,0),Dt=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ft.setTexture2DArray(W,0),Dt=G.TEXTURE_2D_ARRAY):(Ft.setTexture2D(W,0),Dt=G.TEXTURE_2D),dt.activeTexture(G.TEXTURE0),dt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),dt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),dt.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let pn=dt.getParameter(G.UNPACK_ROW_LENGTH),se=dt.getParameter(G.UNPACK_IMAGE_HEIGHT),ni=dt.getParameter(G.UNPACK_SKIP_PIXELS),An=dt.getParameter(G.UNPACK_SKIP_ROWS),va=dt.getParameter(G.UNPACK_SKIP_IMAGES);dt.pixelStorei(G.UNPACK_ROW_LENGTH,De.width),dt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,De.height),dt.pixelStorei(G.UNPACK_SKIP_PIXELS,Xt),dt.pixelStorei(G.UNPACK_SKIP_ROWS,Qt),dt.pixelStorei(G.UNPACK_SKIP_IMAGES,le);let Zs=C.isDataArrayTexture||C.isData3DTexture,Sr=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let Pe=kt.get(C),Rn=kt.get(W),Di=kt.get(Pe.__renderTarget),Ze=kt.get(Rn.__renderTarget);dt.bindFramebuffer(G.READ_FRAMEBUFFER,Di.__webglFramebuffer),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let yn=0;yn<Ct;yn++)Zs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,kt.get(C).__webglTexture,Q,le+yn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,kt.get(W).__webglTexture,Mt,Ke+yn)),G.blitFramebuffer(Xt,Qt,Xt+Nt,Qt+bt,Ht,pe,Ht+Nt,pe+bt,G.DEPTH_BUFFER_BIT,G.NEAREST);dt.bindFramebuffer(G.READ_FRAMEBUFFER,null),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||C.isRenderTargetTexture||kt.has(C)){let Pe=kt.get(C),Rn=kt.get(W);dt.bindFramebuffer(G.READ_FRAMEBUFFER,D),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let Di=0;Di<Ct;Di++)Zs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pe.__webglTexture,Q,le+Di):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pe.__webglTexture,Q),Sr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Rn.__webglTexture,Mt,Ke+Di):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Rn.__webglTexture,Mt),Q!==0?G.blitFramebuffer(Xt,Qt,Xt+Nt,Qt+bt,Ht,pe,Ht+Nt,pe+bt,G.COLOR_BUFFER_BIT,G.NEAREST):Sr?G.copyTexSubImage3D(Dt,Mt,Ht,pe,Ke+Di,Xt,Qt,Nt,bt):G.copyTexSubImage2D(Dt,Mt,Ht,pe,Xt,Qt,Nt,bt);dt.bindFramebuffer(G.READ_FRAMEBUFFER,null),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Sr?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Dt,Mt,Ht,pe,Ke,Nt,bt,Ct,Ne,fn,De.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(Dt,Mt,Ht,pe,Ke,De.width,De.height,Ct,Ne,De.data):G.texSubImage3D(Dt,Mt,Ht,pe,Ke,Nt,bt,Ct,Ne,fn,De):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Mt,Ht,pe,Nt,bt,Ne,fn,De.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Mt,Ht,pe,De.width,De.height,Ne,De.data):G.texSubImage2D(G.TEXTURE_2D,Mt,Ht,pe,Nt,bt,Ne,fn,De);dt.pixelStorei(G.UNPACK_ROW_LENGTH,pn),dt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,se),dt.pixelStorei(G.UNPACK_SKIP_PIXELS,ni),dt.pixelStorei(G.UNPACK_SKIP_ROWS,An),dt.pixelStorei(G.UNPACK_SKIP_IMAGES,va),Mt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(Dt),dt.unbindTexture()},this.initRenderTarget=function(C){kt.get(C).__webglFramebuffer===void 0&&Ft.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ft.setTextureCube(C,0):C.isData3DTexture?Ft.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ft.setTexture2DArray(C,0):Ft.setTexture2D(C,0),dt.unbindTexture()},this.resetState=function(){U=0,L=0,k=null,dt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Tn={};zp(Tn,{BROKEN:()=>Se,FREE:()=>O0,HALF:()=>gn,HOLE:()=>Fs,HOLE_BOX:()=>au,KICK:()=>hn,LEN:()=>on,MU:()=>cr,RETRY:()=>Al,RIDGE:()=>Ge,RULES:()=>ru,SERIT:()=>Bs,START:()=>vn,THICK:()=>wd,TUTUS:()=>qr,WATER:()=>On,at:()=>ve,bank:()=>eo,berm:()=>Rl,clamp:()=>ja,fbm:()=>B0,feature:()=>Qa,floeAt:()=>to,floes:()=>pi,hash:()=>di,inHole:()=>wi,line:()=>En,names:()=>oS,noise:()=>Wr,project:()=>zs,rng:()=>lr,sDiff:()=>ze,setShore:()=>Rd,smooth:()=>or});var iu=Math.PI/180,su={buz:{id:"buz",ad:"Buz g\xF6l\xFC",kural:2,tutus:1,pist:{half:4.6,start:[-153.5,-26],cp:[[-161,-62],[-156,-36],[-149,-6],[-140,23],[-125,46],[-104,56],[-85,50],[-75,34],[-73,12],[-74,-12],[-73,-36],[-66,-57],[-65,-76],[-77,-90],[-95,-87],[-112,-82],[-131,-91],[-149,-86]],ridge:{yer:[-142,18],ramp:3.4,len:2.7,ang:9.2*iu,d:.2},kick:{sonra:21,len:2,ang:6.8*iu,w:3.2,d:-.9},zor:{bas:[-73.2,17],son:[-73.6,-8],out:3.2,geri:24,serit:[-1,1.38,-3.45]}},gunes:[265,10]},col:{id:"col",ad:"\xC7\xF6l",deneme:!0,kural:1,tutus:1.5,pist:{half:4.2,start:[-15,12],cp:[[-13.5,30],[-14.5,16],[-15.5,2],[-16.5,-12],[-14.5,-25.5],[-7,-35],[4,-37.5],[13,-32],[15,-21.5],[11.5,-10.5],[12.5,1],[18,12],[18.5,24],[12,34],[1,38.5],[-8.5,37.5]],ridge:{yer:[-16,-5],ramp:8.4,len:3.6,ang:7*iu,d:0},kick:{yer:[6,37],len:2.6,ang:6*iu,w:8.4,d:0},zor:{bas:[11.6,-7],son:[16.2,9],out:2.2,geri:19,serit:[-1.75,1.95]}},gunes:[221.16,32.74],yazi:{baslik:"\xC7\xF6lde RC yar\u0131\u015F\u0131",yuk:"Kum, kayalar ve da\u011Flar y\xFCkleniyor.",giris:"3 tur. Teker izlerinin i\xE7i tutar, gev\u015Fek kum yava\u015Flat\u0131r. Yumu\u015Fak kumda ta\u015F \u015Feritlerden birinden ge\xE7, yoksa g\xF6m\xFCl\xFCrs\xFCn.",ridge:"Kumul",zor:"Yumu\u015Fak kum",kick:"K\xFC\xE7\xFCk kumul",dustu:"Kuma g\xF6m\xFCld\xFCn",hic:"Kuma hi\xE7 g\xF6m\xFClmedin"},haritaRenk:[242,214,176],kapi:[40,78,122,158],gun:[1.62,1.5,1.3],ortam:[[.215,.195,.2],[.3,.235,.205],[.46,.262,.146]],kir:[.66,.4,.24],toz:[.8,.49,.29],pus:9e3,pusRenk:[.62,.68,.8]}},Qb=()=>{let i=globalThis;if(i.BUZ_HARITA)return i.BUZ_HARITA;if(i.process&&i.process.env&&i.process.env.HARITA)return i.process.env.HARITA;try{let t=new URLSearchParams(i.location.search).get("h")||(/[#&]h=(\w+)/.exec(i.location.hash)||[])[1];if(t)return t}catch{}try{return i.localStorage.getItem("buzrc.harita")}catch{return null}},Ie=su[Qb()]||su.buz,Kt=Ie.id==="buz";var ri=Ie.pist,ru=Ie.kural,gn=ri.half,qr=Ie.tutus,El=ri.cp;function di(i,t=0){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var F0=i=>i*i*(3-2*i);function Wr(i,t){let e=Math.floor(i),n=Math.floor(t),s=F0(i-e),r=F0(t-n),a=di(e,n),o=di(e+1,n),l=di(e,n+1),c=di(e+1,n+1);return a+(o-a)*s+(l-a)*r+(a-o-l+c)*s*r}var B0=(i,t,e=4)=>{let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=s*Wr(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r},ja=(i,t,e)=>i<t?t:i>e?e:i,or=(i,t,e)=>{let n=ja((e-i)/(t-i),0,1);return n*n*(3-2*n)};function lr(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var tS=.5;function eS(){let i=El.length,t=[];for(let u=0;u<i;u++){let d=El[(u+i-1)%i],f=El[u],p=El[(u+1)%i],v=El[(u+2)%i];for(let m=0;m<60;m++){let g=m/60,_=g*g,M=_*g;t.push([0,1].map(y=>.5*(2*f[y]+(p[y]-d[y])*g+(2*d[y]-5*f[y]+4*p[y]-v[y])*_+(3*f[y]-d[y]-3*p[y]+v[y])*M)))}}let e=[0];for(let u=0;u<t.length;u++){let d=t[u],f=t[(u+1)%t.length];e.push(e[u]+Math.hypot(f[0]-d[0],f[1]-d[1]))}let n=e[t.length],s=Math.round(n/tS),r=new Float32Array(s),a=new Float32Array(s),o=0;for(let u=0;u<s;u++){let d=u*n/s;for(;e[o+1]<d;)o++;let f=(d-e[o])/(e[o+1]-e[o]),p=t[o],v=t[(o+1)%t.length];r[u]=p[0]+(v[0]-p[0])*f,a[u]=p[1]+(v[1]-p[1])*f}for(let u=0;u<30;u++)for(let d of[r,a]){let f=d.slice();for(let p=0;p<s;p++)d[p]=f[p]*.5+.25*(f[(p+s-1)%s]+f[(p+1)%s])}let l=new Float32Array(s),c=new Float32Array(s),h=new Float32Array(s);for(let u=0;u<s;u++){let d=(u+s-1)%s,f=(u+1)%s,p=r[f]-r[d],v=a[f]-a[d],m=Math.hypot(p,v);l[u]=p/m,c[u]=v/m}for(let u=0;u<s;u++){let d=(u+s-2)%s,f=(u+2)%s;h[u]=(l[d]*c[f]-c[d]*l[f])/(4*n/s)}return{X:r,Z:a,TX:l,TZ:c,K:h,N:s,L:n,ds:n/s}}var En=eS(),on=En.L;function zs(i,t,e=-1){let{X:n,Z:s,TX:r,TZ:a,N:o,ds:l}=En,c=0,h=1e18;if(e>=0)for(let p=-14;p<=14;p++){let v=(e+p+o)%o,m=(n[v]-i)**2+(s[v]-t)**2;m<h&&(h=m,c=v)}if(e<0||h>900){h=1e18;for(let p=0;p<o;p++){let v=(n[p]-i)**2+(s[p]-t)**2;v<h&&(h=v,c=p)}}let u=i-n[c],d=t-s[c],f=u*r[c]+d*a[c];return{i:c,s:c*l+f,d:u*-a[c]+d*r[c]}}function ve(i,t=0){let{X:e,Z:n,TX:s,TZ:r,N:a,ds:o}=En,l=(i/o%a+a)%a,c=Math.floor(l),h=(c+1)%a,u=l-c,d=s[c]+(s[h]-s[c])*u,f=r[c]+(r[h]-r[c])*u;return{x:e[c]+(e[h]-e[c])*u-f*t,z:n[c]+(n[h]-n[c])*u+d*t,tx:d,tz:f}}var Tl=(i,t)=>zs(i,t).s,vn=Tl(...ri.start),Ge={...ri.ridge,s:Tl(...ri.ridge.yer)},Se={s0:Tl(...ri.zor.bas),s1:Tl(...ri.zor.son),out:ri.zor.out},hn={...ri.kick,s:ri.kick.yer?Tl(...ri.kick.yer):Se.s1+ri.kick.sonra},Al=Se.s0-ri.zor.geri,Bs=ri.zor.serit,nS=(i,t)=>(i%t+t)%t,ze=(i,t)=>{let e=nS(i-t,on);return e>on/2?e-on:e};function Rl(i,t){if(!Kt)return 0;let e=Math.abs(t)-gn-.45,n=t>0?7:3;if(e<-.7||e>1.1)return 0;let s=.55+.9*Wr(i*.55,n)*(.55+.9*Wr(i*1.9,n+5)),r=Math.min(ze(i,Se.s0-1.5),ze(Se.s1+1.5,i)),a=r>-2?1-or(-2,0,r):1;return .155*s*a*Math.exp(-((e/(e<0?.2:.34))**2))}function z0(i,t,e,n,s,r){if(i<0||i>e+.55||Math.abs(t)>s/2+r)return 0;let a=.55,o=h=>n*(h-a*(1-Math.exp(-h/a))),l=i<=e?o(i):o(e)*(1-(i-e)/.55),c=Math.abs(t)-s/2;return c>0&&(l*=1-c/r),Math.max(0,l)}var iS=Math.tan(Ge.ang),sS=Math.tan(hn.ang);function Qa(i,t){if(!Kt)return null;let e=ze(i,Ge.s);if(e>-4&&e<2.4){let n=z0(e+Ge.len,t-Ge.d+.22*Math.sin(e*1.3),Ge.len,iS,Ge.ramp,.34),s=Math.abs(t-Ge.d),r=e+.35+.3*Math.sin(t*1.7)+.16*Math.sin(t*4.1),o=.2*(or(Ge.ramp/2+.05,Ge.ramp/2+.5,s)*(1-or(4,4.5,Math.abs(t)-0))*(.75+.6*Wr(t*2.3+31,4)))*Math.exp(-((r/.42)**2));if(n>o)return{h:n,k:1};if(o>.004)return{h:o,k:2}}if(e=ze(i,hn.s),e>-3&&e<1.2){let n=z0(e+hn.len,t-hn.d,hn.len,sS,hn.w,.3);if(n>0)return{h:n,k:1}}return null}function rS(){let i=[],t=Se.s0,e=ze(Se.s1,t),n=gn+Se.out,s=lr(41),r=(a,o)=>(di(a,o)-.5)*.8;for(let a=0;a<=26;a++){let o=a/26;i.push([t+r(a,1)*.5+.12*Math.sin(o*9),-n+2*n*o])}for(let a=1;a<46;a++){let o=a/46;i.push([t+e*o,n+r(a,2)*1.5])}for(let a=0;a<=26;a++){let o=a/26;i.push([t+e+r(a,3)*.5+.12*Math.sin(o*8),n-2*n*o])}for(let a=1;a<46;a++){let o=a/46;i.push([t+e*(1-o),-n+r(a,4)*1.5])}return i.map(([a,o])=>{let l=ve(a,o);return[l.x,l.z]})}var Fs=Kt?rS():[],Kn=Fs.reduce((i,t)=>[Math.min(i[0],t[0]),Math.min(i[1],t[1]),Math.max(i[2],t[0]),Math.max(i[3],t[1])],[1e9,1e9,-1e9,-1e9]),au=Kn;function wi(i,t){if(i<Kn[0]||t<Kn[1]||i>Kn[2]||t>Kn[3])return!1;let e=!1;for(let n=0,s=Fs.length-1;n<Fs.length;s=n++){let r=Fs[n],a=Fs[s];r[1]>t!=a[1]>t&&i<(a[0]-r[0])*(t-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}function Ed(i,t,e,n){let s=[];for(let r=0;r<i.length;r++){let a=i[r],o=i[(r+1)%i.length],l=t*a[0]+e*a[1]-n,c=t*o[0]+e*o[1]-n;if(l<=0&&s.push(a),l<0&&c>0||l>0&&c<0){let h=l/(l-c);s.push([a[0]+(o[0]-a[0])*h,a[1]+(o[1]-a[1])*h])}}return s}var O0=.024,wd=.085,On=-.03;function aS(){let i=lr(77),t=Se.s0,e=ze(Se.s1,t),n=gn+Se.out,s=[],r=(c,h)=>{let u=Math.min(c,e-c)/(e/2);return .92+.62*(1-or(0,.55,u))+.25*or(2.5,5,Math.abs(h))};for(let c=0;c<6e3;c++){let h=i()*e,u=(i()*2-1)*(n+.3),d=r(h,u)*(.8+.55*di(c,9)),f=!0;for(let p of s)if(Math.hypot(p[0]-h,p[1]-u)<(d+p[2])*.5){f=!1;break}f&&s.push([h,u,d])}let a=s.map(([c,h,u])=>{let d=ve(t+c,h);return{x:d.x,z:d.z,s:c,d:h,k:u}}),o=[],l=new Set;return a.forEach((c,h)=>{let u=Math.abs(c.d)<gn-.4;if(!(di(h,21)>(u?.42:.26)||u&&c.k>.92||c.s<3||c.s>e-3)){for(let d of l)if(Math.hypot(a[d].s-c.s,a[d].d-c.d)<(u?2.3:1.7))return;l.add(h)}}),a.forEach((c,h)=>{if(l.has(h))return;let u=[[c.x-3,c.z-3],[c.x+3,c.z-3],[c.x+3,c.z+3],[c.x-3,c.z+3]];a.forEach((g,_)=>{if(h===_)return;let M=g.x-c.x,y=g.z-c.z,b=Math.hypot(M,y);if(b>5)return;M/=b,y/=b;let S=.045+.1*di(Math.min(h,_),Math.max(h,_));u=Ed(u,M,y,M*(c.x+g.x)/2+y*(c.z+g.z)/2-S)});for(let[g,_,M]of[[.1,0,-1],[e-.1,0,1],[e/2,n-.15,2],[e/2,-n+.15,-2]]){let y=ve(t+g,_),b=Math.abs(M)===1?y.tx*M:-y.tz*Math.sign(M),S=Math.abs(M)===1?y.tz*M:y.tx*Math.sign(M);u=Ed(u,b,S,b*y.x+S*y.z)}if(!wi(c.x,c.z)||u.length<3)return;for(let g=0;g<16;g++){let _=!0;for(let M=0;M<u.length&&_;M++){let y=u[M],b=u[(M+1)%u.length];for(let S of[0,.33,.66])if(!wi(y[0]+(b[0]-y[0])*S,y[1]+(b[1]-y[1])*S)){_=!1;break}}if(_)break;if(g===15)return;u=u.map(M=>[c.x+(M[0]-c.x)*.955,c.z+(M[1]-c.z)*.955])}for(let g=0;g<3;g++){let _=i()*6.283,M=Math.cos(_),y=Math.sin(_),b=-1e9;for(let S of u)b=Math.max(b,M*S[0]+y*S[1]);u=Ed(u,M,y,b-.05-.12*i())}if(u.length<3)return;let d=0,f=0,p=0;if(u.forEach((g,_)=>{let M=u[(_+1)%u.length],y=g[0]*M[1]-M[0]*g[1];d+=y,f+=(g[0]+M[0])*y,p+=(g[1]+M[1])*y}),d/=2,Math.abs(d)<.16)return;f/=6*d,p/=6*d;let v=0,m=0;u.forEach(g=>{let _=Math.hypot(g[0]-f,g[1]-p);v+=_*_,m=Math.max(m,_)}),o.push({x:f,z:p,P:u.map(g=>[g[0]-f,g[1]-p]),A:Math.abs(d),R:m,r2:v/u.length*.5,y0:On+O0*(.8+.5*di(h,5)),t:[(di(h,6)-.5)*.03,(di(h,7)-.5)*.03],seed:di(h,8)})}),o}var pi=Kt?aS():[],wl=Kt?Math.ceil(Kn[2]-Kn[0])+2:0,Ad=Kt?Math.ceil(Kn[3]-Kn[1])+2:0,H0=Array.from({length:wl*Ad},()=>[]);pi.forEach((i,t)=>{for(let e=Math.floor(i.z-i.R-Kn[1]-.3);e<=i.z+i.R-Kn[1]+.3;e++)for(let n=Math.floor(i.x-i.R-Kn[0]-.3);n<=i.x+i.R-Kn[0]+.3;n++)n>=0&&e>=0&&n<wl&&e<Ad&&H0[e*wl+n].push(t)});function to(i,t,e){let n=Math.floor(i-Kn[0]),s=Math.floor(t-Kn[1]);if(n<0||s<0||n>=wl||s>=Ad)return-1;for(let r of H0[s*wl+n]){let a=pi[r],o=e&&e[r],l=i-a.x-(o?o.dx:0),c=t-a.z-(o?o.dz:0);if(l*l+c*c>a.R*a.R)continue;let h=!0,u=a.P,d=0;for(let f=0;f<u.length;f++){let p=u[f],v=u[(f+1)%u.length],m=(v[0]-p[0])*(c-p[1])-(v[1]-p[1])*(l-p[0]);if(m!==0){if(d===0)d=Math.sign(m);else if(Math.sign(m)!==d){h=!1;break}}}if(h)return r}return-1}var Td=null;function Rd(i){Td=i}function eo(i,t){if(!Kt)return 0;let e=Td?Td(i,t):-99;return e<-1.2?0:.1*or(-1.2,.4,e)+Math.max(0,e)*.32+.16*B0(i*.9,t*.9,2)*or(-.6,1.5,e)}var cr=[.36,.5,.56,.54,.62],oS=["saydam","beyaz","kar","par\xE7a","plaka"];var Cd=(i,t,e,n,s,r,a,o,l)=>[[0,n+.03,t],[i,n+.035,t-.022],[-i,n+.035,t-.022],[i*.9,n+.045,-e],[-i*.9,n+.045,-e],[r,s,o],[-r,s,o],[r,s,a],[-r,s,a],[0,n,0],[0,n+.005,t*.55],[0,n+.005,-e*.55],[l+.02,n+.07,0],[-l-.02,n+.07,0]],xn=[{id:"buggy",ad:"Buggy",kisa:"Buggy",kmh:47,tur:"Hafif ve dengeli",guc:[4,4,3,3],fiz:{m:3.4,I:[.085,.115,.05],r:.078,wb:.172,tw:.152,drop:-.0475,travel:.062,k:430,c:20,creb:34,bump:4200,fmax:33,vmax:17.2,iw:.0013,split:.42,steer0:.56,steer1:.235,counter:.8,drag:.026,mu:1,cap:[80,36],body:[[0,-.015,.285],[.115,-.01,.262],[-.115,-.01,.262],[.09,0,-.272],[-.09,0,-.272],[.125,.15,-.255],[-.125,.15,-.255],[.075,.135,.02],[-.075,.135,.02],[0,-.05,0],[0,-.045,.15],[0,-.045,-.15],[.17,.02,0],[-.17,.02,0]]},gor:{golge:[.115,.235],iz:.062},kam:{uzak:1,yuk:1},ses:{perde:1,motor:1,disli:.8,aktar:1,tok:1,alt:.35}},{id:"arazi",ad:"Arazi 4x4",kisa:"Arazi 4x4",kmh:43,tur:"Kutu g\xF6vde, iri teker",guc:[3,3.5,4,4],fiz:{m:4.3,I:[.12,.15,.075],r:.089,wb:.158,tw:.15,drop:-.064,travel:.072,k:540,c:25,creb:42,bump:5200,fmax:41,vmax:14.8,iw:.0022,split:.5,steer0:.54,steer1:.25,counter:.8,drag:.031,mu:1.06,cap:[100,45],body:Cd(.105,.262,.264,-.052,.15,.084,-.222,.044,.15)},gor:{golge:[.118,.255],iz:.068},kam:{uzak:1.1,yuk:1.16},ses:{perde:.8,motor:1,disli:1.3,aktar:1.2,tok:1.15,alt:.55}},{id:"canavar",ad:"Canavar kamyonet",kisa:"Canavar",kmh:41,tur:"Dev teker, yumu\u015Fak s\xFCspansiyon",guc:[2.5,3,4.5,5],fiz:{m:5.6,I:[.2,.245,.13],r:.108,wb:.178,tw:.182,drop:-.082,travel:.092,k:520,c:27,creb:46,bump:6e3,fmax:52,vmax:13.8,iw:.0048,split:.5,steer0:.5,steer1:.26,counter:.8,drag:.036,mu:1.1,cap:[130,58],body:Cd(.112,.285,.29,-.048,.206,.086,-.058,.066,.182)},gor:{golge:[.13,.285],iz:.094},kam:{uzak:1.26,yuk:1.34},ses:{perde:.66,motor:1.1,disli:1.5,aktar:1.3,tok:1.35,alt:.75}},{id:"ralli",ad:"Ralli",kisa:"Ralli",kmh:53,tur:"Al\xE7ak ve h\u0131zl\u0131, k\u0131r\u0131k buzda zor",guc:[5,4.5,2.5,1.5],fiz:{m:3,I:[.068,.096,.038],r:.06,wb:.166,tw:.146,drop:-.036,travel:.044,k:560,c:23,creb:36,bump:4200,fmax:34,vmax:19.6,iw:7e-4,split:.48,steer0:.54,steer1:.215,counter:.82,drag:.0215,mu:.97,cap:[72,32],body:Cd(.128,.266,.262,-.032,.128,.09,-.15,.02,.146)},gor:{golge:[.132,.262],iz:.052},kam:{uzak:.96,yuk:.92},ses:{perde:1.16,motor:.95,disli:.7,aktar:.85,tok:.9,alt:.25}}],G0=["H\u0131z","\u0130vme","Tutu\u015F","Engebe"],Hi=[["Turuncu",[.8,.085,.022],[.86,.85,.8]],["Mavi",[.02,.16,.62],[.9,.9,.88]],["Sar\u0131",[.86,.52,.02],[.03,.03,.035]],["Ye\u015Fil",[.03,.42,.11],[.9,.88,.8]],["Beyaz",[.8,.81,.82],[.72,.05,.03]],["Mor",[.3,.04,.52],[.88,.8,.3]]];for(let i of xn){let t=i.fiz,e=t.m*9.81/4,n=e/t.k;for(let a=0;a<20;a++){let o=t.k*n*(1+.9*(n/t.travel)**2)-e,l=t.k*(1+2.7*(n/t.travel)**2);n-=o/l}t.e0=n,t.h0=t.r-t.drop-n,i.ses.top=t.vmax;let s=t.tw+i.gor.iz/2,r=Math.max(...t.body.map(a=>Math.abs(a[2])));t.kutu=[s,r,Math.max(...t.body.map(a=>a[1])),Math.hypot(s,r)]}var Id=i=>xn.find(t=>t.id===i)||xn[0];var{clamp:_e,smooth:Cl}=Tn,Xr=1/240,V0=9.81,Dd=xn[0].fiz,lS=[-.82,-.45,0,.45,.82],Ld=null;function K0(i){Ld=i}var Gi=null,Il=null;function Z0(i,t){Gi=i,Il=t}var Le={h:0,t:0,f:-1,mu:.4,rr:.012,nx:0,ny:1,nz:0};function no(i,t,e){let n=zs(i,t,e),s=0,r=-1,a=Qa(n.s,n.d);a&&(s=a.h,r=a.k===1?4:2);let o=Rl(n.s,n.d);o>s&&(s=o,o>.012&&(r=2));let l=eo(i,t);return l>s&&(s=l,r=2),Le.h=s,Le.t=r,s}function W0(i,t,e,n){if(Gi)return Gi(i,t,e,Le);Le.f=-1,Le.nx=0,Le.nz=0,Le.ny=1;let s=no(i,t,e);if(s<.02&&wi(i,t)){let a=to(i,t,n);if(a<0)return Le.h=-9,Le.t=-2,Le;let o=n[a],l=pi[a];Le.h=o.y+o.sx*(i-l.x-o.dx)+o.sz*(t-l.z-o.dz),Le.t=3,Le.f=a;let c=1/Math.hypot(o.sx,1,o.sz);return Le.nx=-o.sx*c,Le.ny=c,Le.nz=-o.sz*c,Le.mu=cr[3],Le.rr=.03,Le}let r=Le.t;if(s>.004){let o=no(i+.035,t,e)-no(i-.035,t,e),l=no(i,t+.035,e)-no(i,t-.035,e),c=_e(o/(2*.035),-1.2,1.2),h=_e(l/(2*.035),-1.2,1.2),u=1/Math.hypot(c,1,h);Le.nx=-c*u,Le.ny=u,Le.nz=-h*u,Le.h=s}if(r>=0)Le.t=r,Le.mu=cr[r],Le.rr=r===2?.16:.02;else{let a=Ld?Ld(i,t):[.5,0],o=a[0],l=a[1];Le.t=l>.5?2:o>.5?1:0,Le.mu=cr[0]+(cr[1]-cr[0])*o,Le.mu+=(cr[2]-Le.mu)*l,Le.rr=.012+.055*l}return Le}function Zn(i,t){if(Il)return Il(i,t);let e=no(i,t,-1);return e<.02&&wi(i,t)?On:e}function q0(){return pi.map(i=>({y:i.y0,vy:0,sx:i.t[0],sz:i.t[1],wx:0,wz:0,dx:0,dz:0,vx:0,vz:0,sink:0,load:0,F:0,Mx:0,Mz:0,Hx:0,Hz:0,low:0}))}function cS(i,t,e){for(let n=0;n<i.length;n++){let s=i[n],r=pi[n],a=r.A,o=30*a+5,l=o*r.r2*.62+.25,c=1-s.sink,h=.0022*Math.sin(e*1.3+r.seed*40)+.0016*Math.sin(e*2.1+r.seed*91),u=960*a*(.06+.94*c),d=u*r.r2*1.05,f=r.y0+h-.19*s.sink,p=(u*(f-s.y)-s.F)/o-s.vy*3.4;s.vy+=p*t,s.y+=s.vy*t,s.wx+=((-d*(s.sx-r.t[0])-s.Mx)/l-s.wx*3.6)*t,s.wz+=((-d*(s.sz-r.t[1])-s.Mz)/l-s.wz*3.6)*t,s.sx=_e(s.sx+s.wx*t,-.55,.55),s.sz=_e(s.sz+s.wz*t,-.55,.55),s.vx+=(s.Hx/(o*1.6)-s.vx*1.2-s.dx*1.1)*t,s.vz+=(s.Hz/(o*1.6)-s.vz*1.2-s.dz*1.1)*t,s.dx=_e(s.dx+s.vx*t,-.1,.1),s.dz=_e(s.dz+s.vz*t,-.1,.1),s.F>1?s.load=Math.min(1,s.load+t*6):s.load=Math.max(0,s.load-t*3),s.F>4&&s.low<On+.006?s.sink=Math.min(1,s.sink+t/(.5+.34*Math.min(2.4,a))):s.sink=Math.max(0,s.sink-t/(s.load>.2?9:1.7)),s.F=s.Mx=s.Mz=s.Hx=s.Hz=0,s.low=9}}var Pl=class{constructor(t,e=Dd){this.sim=t,this.C=e,this.kM=e.m/3.4,this.kI=[e.I[0]/.085,e.I[1]/.115,e.I[2]/.05],this.kW=e.iw/.0013,this.kB=e.m*e.r/(3.4*.078),this.p=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.R=new Float64Array(9),this.wh=[0,1,2,3].map(n=>({lx:n%2?-e.tw:e.tw,lz:n<2?e.wb:-e.wb,front:n<2,e:0,om:0,ang:0,on:!1,t:-1,N:0,slip:0,sx:0,sy:0,x:0,y:0,z:0,f:-1,air:0})),this.steer=0,this.sin=0,this.thr=0,this.brk=0,this.hb=0,this.hint=-1,this.s=0,this.d=0,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.land=0,this.hit=0,this.speed=0,this.beta=0,this.rpm=0,this.off=0}place(t,e=0,n=0){let s=this.C,r=ve(t,e),a=Math.atan2(r.tx,r.tz);this.p=[r.x,Il?s.h0+Il(r.x,r.z)+.015:s.h0,r.z],this.gom=0,this.kaz=0,this.q=[0,Math.sin(a/2),0,Math.cos(a/2)],this.v=[r.tx*n,0,r.tz*n],this.w=[0,0,0];for(let l of this.wh)l.e=s.e0,l.om=n/s.r,l.on=!0,l.air=0;this.steer=0,this.hint=-1,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.off=0,this.land=0,this.hit=0,this.lastAir=0,this.sin=0,this.thr=0,this.rot();let o=zs(r.x,r.z);this.hint=o.i,this.s=o.s,this.d=o.d}rot(){let[t,e,n,s]=this.q,r=this.R;r[0]=1-2*(e*e+n*n),r[1]=2*(t*e-n*s),r[2]=2*(t*n+e*s),r[3]=2*(t*e+n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n-t*s),r[6]=2*(t*n-e*s),r[7]=2*(e*n+t*s),r[8]=1-2*(t*t+e*e)}step(t,e){let n=this.C,s=this.kM,r=this.kI,a=this.kW,o=this.kB,l=this.R,c=this.p,h=this.v,u=this.w,d=this.sim.fl,f=l[2],p=l[5],v=l[8],m=l[1],g=l[4],_=l[7],M=l[0],y=l[3],b=l[6],S=h[0]*f+h[1]*p+h[2]*v,x=h[0]*M+h[1]*y+h[2]*b,E=Math.hypot(h[0],h[2]);this.speed=E,this.vf=S;let R=1/Math.max(.2,Math.hypot(f,v)),T=(h[0]*f+h[2]*v)*R,I=(h[0]*v-h[2]*f)*R;this.beta=E>1.2?Math.atan2(I,Math.abs(T)):0;let P=_e(t.steer,-1,1),A=Math.abs(P)>Math.abs(this.sin)||P*this.sin<0?7.5:10;this.sin+=_e(P-this.sin,-A*e,A*e);let D=n.steer0+(n.steer1-n.steer0)*Cl(1.5,13,Math.abs(S)),O=S>1.5&&this.on>1?_e(this.beta*n.counter,-.42,.42)*Cl(1.5,4,S):0,U=_e(this.sin*D+O,-.66,.66);this.steer+=_e(U-this.steer,-9*e,9*e);let L=_e(t.throttle,0,1),k=_e(t.brake,0,1),z=!1;this.wet&&(L=k=0);let H=!!t.hold;H?(L=0,k=1):k>0&&L===0&&S<.6&&(z=!0),this.thr+=_e(L-this.thr,-9*e,6.5*e),this.brk=k,this.hb=t.hand?1:0;let Y=0,X=-n.m*V0,st=0,q=0,B=0,Z=0,rt=0,nt=Math.cos(this.steer),ut=Math.sin(this.steer),Bt=n.drag*Math.hypot(h[0],h[1],h[2]);Y-=Bt*h[0],X-=Bt*h[1],st-=Bt*h[2];for(let ot=0;ot<4;ot++){let J=this.wh[ot],tt=n.drop,j=l[0]*J.lx+l[1]*tt+l[2]*J.lz,pt=l[3]*J.lx+l[4]*tt+l[5]*J.lz,gt=l[6]*J.lx+l[7]*tt+l[8]*J.lz,F=c[0]+j,et=c[1]+pt,ht=c[2]+gt,ft=f,xt=p,yt=v;J.front&&(ft=f*nt+M*ut,xt=p*nt+y*ut,yt=v*nt+b*ut);let Ot=-9,lt=0,Zt=null,At=null,St=0;for(let Un=0;Un<5;Un++){let nn=lS[Un]*n.r,Ye=W0(F+ft*nn,ht+yt*nn,this.hint,d),da=et+xt*nn-Math.sqrt(n.r*n.r-nn*nn),Zi=Ye.h-da-(Un===2?0:Ye.t===3?.013:.007)-(Gi&&Ye.yum?.045*this.kaz:0);Zi>Ot&&(Ot=Zi,lt=nn,At=[Ye.nx,Ye.ny,Ye.nz,Ye.mu,Ye.rr,Ye.t,Ye.f,Ye.h],Gi&&(St=Ye.yum))}let ue=J.e,Ue=_e(Ot/Math.max(.45,g),0,n.travel),Nn=Math.max(0,Ot/Math.max(.45,g)-n.travel);(Ot<=0||!At||At[7]<-5)&&(Ue=0,Nn=0);let Po=Ot>n.r*1.75;Po&&(Nn=Math.min(Nn,.01)),J.yum=Ue>0?St:0,J.e=Ue;let fa=_e((Ue-ue)/e,-2.2,2.6),ei=0;Ue>0&&(ei=Math.max(0,n.k*Ue*(1+.9*(Ue/n.travel)**2)+(fa<0?n.creb:n.c)*fa+n.bump*Math.min(Nn,.03))),J.N=ei,J.x=F+m*Ue,J.y=et+g*Ue,J.z=ht+_*Ue;let Jl=J.on;if(J.on=ei>0,J.f=-1,J.slip=0,ei>0){rt++;let Un=At[0],nn=At[1],Ye=At[2],da=lt/n.r;if(lt!==0){let se=da*.42;Un-=ft*se,nn-=xt*se,Ye-=yt*se;let ni=1/Math.hypot(Un,nn,Ye);Un*=ni,nn*=ni,Ye*=ni}ei=Math.min(ei,At[5]===3?n.cap[1]:n.cap[0]);let Zi=J.x+ft*lt-m*n.r*.97-c[0],As=J.y+xt*lt-g*n.r*.97-c[1],br=J.z+yt*lt-_*n.r*.97-c[2],pa=h[0]+u[1]*br-u[2]*As,qs=h[1]+u[2]*Zi-u[0]*br,Lo=h[2]+u[0]*As-u[1]*Zi,$i=At[6];$i>=0&&(pa-=d[$i].vx,Lo-=d[$i].vz);let ma=ft*Un+xt*nn+yt*Ye,Xs=ft-Un*ma,Ys=xt-nn*ma,Ks=yt-Ye*ma,ga=1/Math.max(1e-6,Math.hypot(Xs,Ys,Ks));Xs*=ga,Ys*=ga,Ks*=ga;let C=nn*Ks-Ye*Ys,W=Ye*Xs-Un*Ks,it=Un*Ys-nn*Xs,$=pa*Xs+qs*Ys+Lo*Ks,Q=pa*C+qs*W+Lo*it,Mt=J.om*n.r-$,Nt=-Q,bt=.5+.09*Math.abs($),Ct=.42+.15*Math.abs($),Xt=Mt/bt,Qt=Nt/Ct,le=Math.hypot(Xt,Qt)+1e-6,Ht=le<1?1.5*le-.5*le*le*le:1-.24*(1-1/(1+(le-1)*.45)),pe=At[3]*n.mu,Ke=pe*ei*Ht/le,De=Ke*Xt,Ne=Ke*Qt;De-=At[4]*(J.yum?1.3-.5*Math.min(1,Math.abs($)/8):1)*ei*_e($*3,-1,1),At[5]===2&&(Ne-=.1*ei*_e(Q,-1,1)),J.fx=De,J.slip=Math.hypot(Mt,Nt),J.sx=Mt,J.sy=Nt,J.t=At[5],J.f=$i,J.gx=J.x+ft*lt-m*n.r,J.gy=At[7],J.gz=J.z+yt*lt-_*n.r;let fn=Un*ei+Xs*De+C*Ne,Dt=nn*ei+Ys*De+W*Ne,pn=Ye*ei+Ks*De+it*Ne;if(Y+=fn,X+=Dt,st+=pn,q+=As*pn-br*Dt,B+=br*fn-Zi*pn,Z+=Zi*Dt-As*fn,Po){let se=Math.min(1,30*e);Y-=n.m*S*f*se/e*.35,st-=n.m*S*v*se/e*.35,this.hit=Math.max(this.hit,Math.abs(S)*.2)}if($i>=0){let se=d[$i],ni=pi[$i],An=J.gx-ni.x-se.dx,va=J.gz-ni.z-se.dz;se.F+=Dt,se.Mx+=Dt*An,se.Mz+=Dt*va,se.Hx-=fn,se.Hz-=pn,se.low=Math.min(se.low,At[7])}!Jl&&J.air>.16&&(this.land=Math.max(this.land,_e(-h[1]*.4,.1,1))),J.air=0}else J.air+=e,J.fx=0,J.t=-1}let vt=this.wh,mt=new Float64Array(4),Lt=0;for(let ot of vt)Lt+=ot.om;Lt*=.25,this.rpm=Math.abs(Lt)*n.r;for(let ot=0;ot<4;ot++){let J=vt[ot],tt=(J.front?n.split:1-n.split)*.5,j=J.om*n.r,pt=0;if(z)pt=-n.fmax*.55*k*tt*n.r*_e(1+j/4.5,0,1);else if(this.thr>0){let et=1-Cl(2.6+.1*Math.max(0,S),6.2+.1*Math.max(0,S),j-Math.max(0,S));pt=n.fmax*this.thr*tt*n.r*_e(1-j/n.vmax,-.3,1)*et}pt-=(22e-5*J.om+(this.thr===0&&!z?9e-4*_e(J.om,-40,40):0))*a,pt+=(vt[ot^1].om-J.om)*.0016*a;let gt=J.om+(pt-J.fx*n.r)/n.iw*e;mt[ot]=pt;let F=0;if(k>0&&!z&&(F=k*(J.front?.62:.48)),this.hb&&!J.front&&(F=Math.max(F,1.1)),H&&(F=1.3),this.wet&&(F=.02),F>0){let et=F*o/n.iw*e;gt=Math.abs(gt)<=et?0:gt-Math.sign(gt)*et}J.dom=(gt-J.om)/e,J.om=_e(gt,-140,320),J.ang=(J.ang+J.om*e)%6.283185307}if(rt===0){let ot=0;for(let J of vt)ot+=J.dom*n.iw;ot=_e(-ot*1.5,-.9*r[0],.9*r[0]),q+=M*ot,B+=y*ot,Z+=b*ot,this.airT+=e}else this.airT>.15&&!this.wet&&(this.lastAir=this.airT),this.airT=0;if(rt<3&&!this.wet&&g>.25){let ot=-y,J=p-_e(h[1]/Math.max(3,E),-.35,.35)*.55,tt=rt===0?1:.8,j=_e(ot*62*n.I[2],-3,3)*tt*(Gi?1:-1),pt=_e(J*30*n.I[0],-2.4,2.4)*(rt===0?1:.3),gt=u[0]*f+u[1]*p+u[2]*v,F=u[0]*M+u[1]*y+u[2]*b,et=gt*.46*tt*r[2],ht=F*.42*(rt===0?1:.35)*r[0];q+=f*(j-et)+M*(pt-ht),B+=p*(j-et)+y*(pt-ht)-(rt===0?u[1]*.16*r[1]:0),Z+=v*(j-et)+b*(pt-ht)}if(Gi&&rt&&!this.wet&&g>.05){let ot=Math.abs(y)-.24;if(ot>0){let J=u[0]*f+u[1]*p+u[2]*v,tt=-Math.sign(y)*Math.min(ot*260,60)*n.I[2]-J*6*n.I[2];q+=f*tt,B+=p*tt,Z+=v*tt}}let wt=0;for(let ot of n.body){let J=l[0]*ot[0]+l[1]*ot[1]+l[2]*ot[2],tt=l[3]*ot[0]+l[4]*ot[1]+l[5]*ot[2],j=l[6]*ot[0]+l[7]*ot[1]+l[8]*ot[2],pt=c[1]+tt;if(pt>.75)continue;let gt=W0(c[0]+J,c[2]+j,this.hint,d),F=gt.h-pt;if(F<=0)continue;let et=h[0]+u[1]*j-u[2]*tt,ht=h[1]+u[2]*J-u[0]*j,ft=h[2]+u[0]*tt-u[1]*J,xt,yt,Ot;if(F>.075&&(gt.t===3||gt.t<2||Gi&&F>.16)){let lt=Math.hypot(et,ft)+1e-4,Zt=Math.min(260,900*F+24*lt)*s;xt=-et/lt*Zt,Ot=-ft/lt*Zt,yt=0,this.hit=Math.max(this.hit,lt*.22)}else{let lt=et*gt.nx+ht*gt.ny+ft*gt.nz,Zt=_e(2e3*F-40*lt,0,gt.t===3?70:170)*s,At=Math.hypot(et,ft)+.05,St=(gt.t===2?.45:.16)*Zt;xt=gt.nx*Zt-et/At*St,yt=gt.ny*Zt,Ot=gt.nz*Zt-ft/At*St,Zt>25*s&&(this.hit=Math.max(this.hit,Zt/(260*s)))}if(wt++,Y+=xt,X+=yt,st+=Ot,q+=tt*Ot-j*yt,B+=j*xt-J*Ot,Z+=J*yt-tt*xt,gt.f>=0){let lt=d[gt.f],Zt=pi[gt.f];lt.F+=yt,lt.Mx+=yt*(c[0]+J-Zt.x),lt.Mz+=yt*(c[2]+j-Zt.z),lt.Hx-=xt,lt.Hz-=Ot,lt.low=Math.min(lt.low,gt.h)}}if(this.on=rt,this.rub=wt,Gi){let ot=0,J=0;for(let tt of vt)tt.yum&&(ot++,J=Math.max(J,tt.slip));this.kaz=ot>=2?_e(this.kaz+(J>1.2?.55:-.25-E*.25)*e,0,1):Math.max(0,this.kaz-3*e),this.gom=ot>=3&&E<.75?this.gom+e:Math.max(0,this.gom-e*2)}if(Kt&&!this.wet&&c[1]<On+.012&&wi(c[0],c[2])&&(this.wet=!0,this.wetT=0,this.sim.event("splash",this)),this.wet){this.wetT+=e;let ot=On-.02-.42*Cl(.9,2.8,this.wetT),J=ot-c[1];X+=n.m*V0+(_e(J*420,-50,75)-h[1]*16)*s,Y-=h[0]*9*s,st-=h[2]*9*s;let tt=.55*Cl(.3,1.6,this.wetT)*r[0];q+=M*tt*.3,Z+=b*tt*.3,q-=u[0]*.16*r[0],B-=u[1]*.1*r[1],Z-=u[2]*.16*r[0],q+=-_*.22*r[0],Z+=m*.22*r[0]}let Rt=rt>1?1:.15;B-=u[1]*.055*r[1]*Rt*(1+.1*E);let Vt=u[0]*f+u[1]*p+u[2]*v,$t=u[0]*M+u[1]*y+u[2]*b,Pt=.03*r[2],Jt=.05*r[0]*Rt;q-=f*Vt*Pt+M*$t*Jt,B-=p*Vt*Pt+y*$t*Jt,Z-=v*Vt*Pt+b*$t*Jt,h[0]+=Y/n.m*e,h[1]+=X/n.m*e,h[2]+=st/n.m*e,c[0]+=h[0]*e,c[1]+=h[1]*e,c[2]+=h[2]*e;let Gt=n.I,xe=q*M+B*y+Z*b,Be=q*m+B*g+Z*_,Wt=q*f+B*p+Z*v,G=u[0]*M+u[1]*y+u[2]*b,fe=u[0]*m+u[1]*g+u[2]*_,jt=u[0]*f+u[1]*p+u[2]*v;xe-=fe*jt*(Gt[2]-Gt[1]),Be-=jt*G*(Gt[0]-Gt[2]),Wt-=G*fe*(Gt[1]-Gt[0]),G=_e(G+xe/Gt[0]*e,-16,16),fe=_e(fe+Be/Gt[1]*e,-12,12),jt=_e(jt+Wt/Gt[2]*e,-18,18),u[0]=M*G+m*fe+f*jt,u[1]=y*G+g*fe+p*jt,u[2]=b*G+_*fe+v*jt;let Yt=this.q,dt=u[0]*e*.5,he=u[1]*e*.5,kt=u[2]*e*.5,Ft=Yt[0],N=Yt[1],w=Yt[2],K=Yt[3];Yt[0]=Ft+dt*K+he*w-kt*N,Yt[1]=N+he*K+kt*Ft-dt*w,Yt[2]=w+kt*K+dt*N-he*Ft,Yt[3]=K-dt*Ft-he*N-kt*w;let ct=1/Math.hypot(Yt[0],Yt[1],Yt[2],Yt[3]);Yt[0]*=ct,Yt[1]*=ct,Yt[2]*=ct,Yt[3]*=ct,this.rot();let at=zs(c[0],c[2],this.hint);this.hint=at.i,this.s=at.s,this.d=at.d,this.land*=1-5*e,this.hit*=1-6*e,this.flip=this.R[4]<.3&&!this.wet?this.flip+e:0,this.off=Math.abs(this.d)>gn+4.5?this.off+e:0}},hS=.22,X0=.22,Y0=2.1;function uS(i,t){for(let e of i)e.icte=!1;for(let e=0;e<i.length;e++)for(let n=e+1;n<i.length;n++){let s=i[e],r=i[n],a=s.car,o=r.car,l=a.C.kutu,c=o.C.kutu,h=o.p[0]-a.p[0],u=o.p[2]-a.p[2],d=l[3]+c[3];if(h*h+u*u>d*d||a.p[1]-a.C.h0>o.p[1]+c[2]||o.p[1]-o.C.h0>a.p[1]+l[2])continue;let f=1/(Math.hypot(a.R[2],a.R[8])||1),p=a.R[2]*f,v=a.R[8]*f;f=1/(Math.hypot(o.R[2],o.R[8])||1);let m=o.R[2]*f,g=o.R[8]*f,_=9,M=0,y=0,b=!1;for(let[X,st]of[[p,v],[v,-p],[m,g],[g,-m]]){let q=h*X+u*st,B=l[1]*Math.abs(p*X+v*st)+l[0]*Math.abs(v*X-p*st)+c[1]*Math.abs(m*X+g*st)+c[0]*Math.abs(g*X-m*st)-Math.abs(q);if(B<=0){b=!0;break}if(B<_){_=B;let Z=q<0?-1:1;M=X*Z,y=st*Z}}if(b||(s.icte=r.icte=!0,s.hayalet>0||r.hayalet>0))continue;let S=0,x=0,E=0,R=(X,st,q,B,Z,rt,nt,ut)=>{for(let[Bt,vt]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let mt=X.p[0]+q*st[1]*Bt+B*st[0]*vt,Lt=X.p[2]+B*st[1]*Bt-q*st[0]*vt,wt=mt-Z.p[0],Rt=Lt-Z.p[2];Math.abs(wt*nt+Rt*ut)<=rt[1]+.012&&Math.abs(wt*ut-Rt*nt)<=rt[0]+.012&&(S+=mt,x+=Lt,E++)}};R(a,l,p,v,o,c,m,g),R(o,c,m,g,a,l,p,v),E?(S/=E,x/=E):(S=(a.p[0]+o.p[0])/2,x=(a.p[2]+o.p[2])/2);let T=1/a.C.m,I=1/o.C.m,P=1/(a.C.I[1]*Y0),A=1/(o.C.I[1]*Y0),D=S-a.p[0],O=x-a.p[2],U=S-o.p[0],L=x-o.p[2],k=o.v[0]+o.w[1]*L-a.v[0]-a.w[1]*O,z=o.v[2]-o.w[1]*U-a.v[2]+a.w[1]*D,H=k*M+z*y;if(H<0){let X=O*M-D*y,st=L*M-U*y,q=-(1+(H<-.6?hS:0))*H/(T+I+X*X*P+st*st*A),B=-y,Z=M,rt=k*B+z*Z,nt=O*B-D*Z,ut=L*B-U*Z,Bt=Math.min(X0*q,Math.max(-X0*q,-rt/(T+I+nt*nt*P+ut*ut*A))),vt=M*q+B*Bt,mt=y*q+Z*Bt;a.v[0]-=vt*T,a.v[2]-=mt*T,o.v[0]+=vt*I,o.v[2]+=mt*I,a.w[1]-=(O*vt-D*mt)*P,o.w[1]+=(L*vt-U*mt)*A,t&&t(s,r,S,x,-H)}let Y=Math.min(.01,Math.max(0,_-.004)*.35)/(T+I);a.p[0]-=M*Y*T,a.p[2]-=y*Y*T,o.p[0]+=M*Y*I,o.p[2]+=y*Y*I}}var Ll=class{constructor(t,e,n=null){this.alan=t,this.ev=[],this.sur=n,this.yer=[3.2,0],this.hayalet=0,this.icte=!1,this.bitti=0,t&&(this.car=new Pl(this,e),this.bas())}get fl(){return this.alan.fl}event(t,e){this.ev.push({k:t,t:this.alan.t,s:this.car?this.car.s:0,d:this.car?this.car.d:0,why:this.why,x:e&&e.p?e.p[0]:0,z:e&&e.p?e.p[2]:0,v:e?e.speed:0})}bas(){let[t,e]=this.yer;this.car.place(vn-t,e),this.lap=0,this.lapT=0,this.total=0,this.best=null,this.last=null,this.prog=-t,this.run=!1,this.pen=0,this.falls=0,this.maxV=0,this.jump=0,this.prevS=this.car.s,this.far=0,this.hayalet=0,this.icte=!1,this.bitti=0}respawn(t,e=0){ze(t,Se.s0)>-1.5&&ze(t,Se.s1)<1.5&&(t=Al,e=0),Gi&&t===Al&&(e=Bs.reduce((s,r)=>Math.abs(r-this.car.d)<Math.abs(s-this.car.d)?r:s)),this.alan.rakip.length&&(e=this.alan.bosYer(this,t,e),this.hayalet=1.6),this.car.place(t,e);let n=ze(t,this.prevS);this.prog+=n,this.prevS=this.car.s}adim(t,e){let n=this.car;if(this.hayalet>0&&(this.hayalet-=e,this.hayalet<=0&&this.icte&&(this.hayalet=.05)),this.ceza=this.pen>0,this.ceza){this.pen-=e,n.wet&&n.step({steer:0,throttle:0,brake:0},e),this.pen<=0&&(this.respawn(Al,0),this.event("back",n));return}n.step(this.run?t:{steer:t.steer,throttle:0,brake:0,hold:1},e)}say(t){let e=this.car;if(this.ceza){this.run&&(this.lapT+=t,this.total+=t);return}if(e.wet&&(this.pen=3,this.falls++,this.event("fall",e)),Gi&&this.run&&e.gom>1.3){this.pen=3,this.falls++,e.gom=0;for(let r of e.wh)r.slip=r.om=0;e.v[0]=e.v[1]=e.v[2]=0,e.speed=0,this.event("gomul",e),this.event("fall",e)}this.run&&(this.lapT+=t,this.total+=t),this.maxV=Math.max(this.maxV,e.speed);let n=ze(e.s,this.prevS);Math.abs(n)<6&&(this.prog+=n),this.prevS=e.s;let s=Math.floor(this.prog/on)+1;s>this.lap&&this.prog>=0&&(this.lap>0?(this.last=this.lapT,(!this.best||this.last<this.best)&&(this.best=this.last),this.event("lap",e)):this.event("go",e),this.lap=s,this.lapT=this.lap===1?this.total:0,this.lap>1&&(this.lapT=0)),(e.flip>.95||e.off>2.2||e.p[1]<-3)&&(this.why=e.flip>.95?"ters":e.off>2.2?"dis":"alt",this.respawn(e.s,0),this.event("back",e)),e.lastAir&&(this.jump=e.lastAir,this.event("air",e),this.ev[this.ev.length-1].a=e.lastAir,e.lastAir=0)}},ou=class extends Ll{constructor(t=Dd){super(null),this.alan=this,this.rakip=[],this.carpma=[],this.flo=q0(),this.car=new Pl(this,t),this.t=0,this.acc=0,this.reset()}get fl(){return this.flo}setCar(t){this.car=new Pl(this,t),this.reset()}reset(){this.flo=q0(),this.carpma.length=0,this.bas();for(let t of this.rakip)t.bas()}get rakip(){return this._r}set rakip(t){this._r=t,this.hepsi=[this,...t]}bosYer(t,e,n){let s=n,r=-1;for(let a of[0,1.3,-1.3,2.6,-2.6]){let o=ve(e,n+a),l=9;for(let c of this.hepsi)c!==t&&(l=Math.min(l,Math.hypot(c.car.p[0]-o.x,c.car.p[2]-o.z)));if(l>1.1)return n+a;l>r&&(r=l,s=n+a)}return s}sirala(){return this.hepsi.slice().sort((t,e)=>t.bitti&&e.bitti?t.bitti-e.bitti:t.bitti?-1:e.bitti?1:e.prog-t.prog)}tick(t){let e=Xr,n=this.rakip;if(this.t+=e,this.adim(t,e),n.length){for(let s of n)s.adim(s.sur?s.sur(s.car):fS,e);uS(this.hepsi,(s,r,a,o,l)=>{l>.3&&this.carpma.length<40&&this.carpma.push({a:s,b:r,x:a,z:o,v:l})})}cS(this.fl,e,this.t),this.say(e);for(let s of n)s.say(e)}update(t,e){this.acc+=Math.min(t,.1);let n=0;for(;this.acc>=Xr&&n<40;)this.tick(e),this.acc-=Xr,n++;return n}},fS={steer:0,throttle:0,brake:0};function Nd(i={}){let t=i.skill??1,e=i.look??.52;return n=>{let s=Math.max(2,n.speed),r=1.6+s*e,a=n.s,o=0,l=ze(a+r,Ge.s);l>-16&&l<3&&(o=Ge.d);let c=ze(a+r,hn.s);c>-14&&c<1&&(o=hn.d),!Kt&&i.serit==null&&(i.serit=Bs[0]);let h=ze(a,Se.s0),u=ze(a,Se.s1),d=r,f=99;i.serit!=null?h>-48&&u<1&&(o=i.serit,f=(i.vkirik??11)*(Kt?1:.73)+4*_e((-h-10)/20,0,1)):h>-18&&u<0&&(d=h>-3?1.1+s*.22:r,o=pS(a+d,n.C.tw));let p=ve(a+d,o),v=p.x-n.p[0],m=p.z-n.p[2],g=n.R,_=v*g[0]+m*g[6],M=v*g[2]+m*g[8],y=Math.atan2(_,M),b=30;for(let x=2;x<34;x+=2){let E=ve(a+x),R=zs(E.x,E.z).i,T=Math.abs(En.K[R])+1e-4;b=Math.min(b,Math.sqrt(3.5*qr*t/T+2*2.6*qr*t*Math.max(0,x-2)))}b=Math.min(b,f);let S=b-n.speed;return{steer:_e(y*2.6-n.w[1]*.1,-1,1),throttle:S>0?_e(.35+S*.5,0,1):0,brake:S<-1.2?_e(-S*.25,0,1):0}}}var Pd={};function dS(i=Dd.tw){let t=Math.round(i*1e3);if(Pd[t])return Pd[t];let e=.25,n=.1,s=Se.s0-2,r=Math.ceil((ze(Se.s1,Se.s0)+4)/e),a=69,o=[],l=[],c=f=>(f-34)*n;for(let f=0;f<r;f++){let p=new Float64Array(a);for(let v=0;v<a;v++){let m=0;for(let g of[-i-.038,-i+.022,i-.022,i+.038]){let _=ve(s+f*e,c(v)+g);wi(_.x,_.z)&&to(_.x,_.z)<0&&m++}p[v]=m*m*.5+Math.abs(c(v))*.01}o.push(p)}let h=o[r-1].slice();for(let f=r-2;f>=0;f--){let p=new Float64Array(a),v=new Int16Array(a);for(let m=0;m<a;m++){let g=1e9,_=m;for(let M=-1;M<=1;M++){let y=m+M;if(y<0||y>=a)continue;let b=h[y]+Math.abs(M)*.22;b<g&&(g=b,_=y)}p[m]=o[f][m]+g,v[m]=_}l[f]=v,h=p}let u=0;for(let f=0;f<a;f++)h[f]<h[u]&&(u=f);let d=[c(u)];for(let f=0;f<r-1;f++)u=l[f][u],d.push(c(u));return Pd[t]={s0:s,ds:e,d}}function pS(i,t){let e=dS(t),n=_e(ze(i,e.s0)/e.ds,0,e.d.length-1.001),s=Math.floor(n);return e.d[s]+(e.d[s+1]-e.d[s])*(n-s)}var ds=[[-1.87333,3.7737,-1.89314,-4.02603,1.20089,2.01244,-.7451,-1.68274,-4.00895,.56898,1.51434],[-.78957,2.73247,-2.20223,-4.09249,1.01973,1.50675,-.80741,-1.426,-3.30093,.50059,1.11418],[.18151,1.41935,-1.86767,-3.62485,.80327,1.03301,-.72105,-1.10963,-2.39479,.33816,.55244]],lu=[-1,23.5],Dl={ust:[.39149999618530273,.20399999618530273,.13249999284744263],yan:[.7390999794006348,.506600022315979,.3716000020503998]},$0=[[.932,.586,.387],[1.018,.635,.401],[1.009,.606,.363],[1.017,.634,.397],[1.004,.594,.345],[.893,.534,.307],[.924,.55,.311],[1.008,.581,.332],[1.012,.536,.295],[.914,.498,.282],[1.012,.553,.307],[.975,.503,.276],[.427,.186,.097],[.807,.354,.189],[.528,.24,.127],[.878,.33,.151],[.735,.331,.17],[.775,.309,.153],[.737,.307,.141],[.482,.245,.137],[.553,.275,.154],[.623,.298,.176],[.665,.338,.176],[.874,.449,.233],[.668,.371,.218],[.14,.069,.042],[.498,.27,.152],[.567,.287,.167],[.299,.161,.095],[.017,.013,.016],[.015,.012,.015],[.016,.013,.013],[.052,.032,.026],[.015,.011,.013],[.148,.101,.071],[.135,.091,.072],[.029,.021,.019],[.041,.028,.024],[.271,.179,.141],[.173,.115,.092],[.078,.051,.038],[.085,.059,.042],[.107,.069,.049],[.423,.26,.182],[.017,.013,.013],[.013,.01,.012],[.331,.192,.116],[.684,.399,.249],[.198,.117,.07],[.552,.288,.177],[.619,.326,.191],[.585,.313,.187],[.381,.216,.144],[.397,.218,.149],[.259,.12,.068],[.235,.111,.078],[.277,.134,.089],[.415,.198,.128],[.348,.164,.104],[.141,.06,.039],[.561,.276,.16],[.495,.25,.152],[.673,.344,.208],[.806,.494,.293]],oe={nx:1280,nz:2048,h:.05,x0:-32,z0:-51.2,lo:-.5535073178395823,k:4e-4,lo2:-.5414206819394952,k2:5e-4};var Ud=new Pn(new Uint8Array([255,255,255,255]),1,1);Ud.needsUpdate=!0;var un=Ie.gun?{uGolD:{value:null},uGolM:{value:new de},uZem:{value:Ud},uYuk:{value:Ud},uZemK:{value:new ae(0,0,1,1)}}:{},mS="vec3 ters(vec3 c){ const float a = .55; vec3 x = min((c-a)/(1.-a), vec3(.985)); return mix(c, a+(1.-a)*atanh(max(x, vec3(0.))), step(a, c))/1.12; }",J0=({f:i,v3:t,SUN:e,AMB:n,H:s})=>`
#ifndef BUZ_ORTAK
#define BUZ_ORTAK
#define GUNESLI
#define ISARET .56
precision highp sampler2DShadow;
const vec3 SUN = ${t([e.x,e.y,e.z])}, GUN = ${t(s.gun)}, KIR = ${t(s.kir)};
uniform sampler2DShadow uGolD; uniform mat4 uGolM; uniform sampler2D uZem, uYuk; uniform vec4 uZemK;
${mS}
vec3 skyHam(vec3 d){ float z = clamp(d.y, 0., 1.), u = exp(-z*7.), m = dot(d, SUN), a = exp((m-1.)*9.), b = exp((m-1.)*45.);
  return exp(${[0,1,2].map(r=>`vec3(${ds.map(a=>i(a[r])).join(",")})${["","*u","*u*u"][r]}`).join("+")}+vec3(${ds.map(r=>i(r[3])).join(",")})*z+(vec3(${ds.map(r=>i(r[4])).join(",")})+(vec3(${ds.map(r=>i(r[5])).join(",")})+vec3(${ds.map(r=>i(r[6])).join(",")})*m)*m)*m+(vec3(${ds.map(r=>i(r[7])).join(",")})+vec3(${ds.map(r=>i(r[8])).join(",")})*m)*m*u+vec3(${ds.map(r=>i(r[9])).join(",")})*a*.8+vec3(${ds.map(r=>i(r[10])).join(",")})*b*.6); }
vec3 skyCol(vec3 d){ vec3 h = skyHam(d), c = ters(mix(h, .62+.35*(1.-exp((.62-h)/.35)), step(.62, h)));      // parlama yumu\u015Fak doyar: g\xFCne\u015Fin \xE7evresinde renk s\u0131n\u0131r\u0131 g\xF6r\xFCnmesin
  float m = max(dot(d, SUN), 0.); return c+vec3(1.,.93,.80)*(.35*pow(m, 220.)+14.*smoothstep(.99990, .99996, m)); }
const vec3 AMB_UP = ${t(n[0])}, AMB_SD = ${t(n[1])}, AMB_DN = ${t(n[2])};
vec3 amb(vec3 n){ return n.y > 0. ? mix(AMB_SD, AMB_UP, n.y*(.55+.45*n.y)) : mix(AMB_SD, AMB_DN, -n.y); }
vec3 haze(vec3 c, float d){ float k = 1.-exp(-d/${i(s.pus)}); return mix(c, ${t(s.pusRenk)}, k); }
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
// ara\xE7lar\u0131n g\xF6lgesi: oyuncunun \xE7evresindeki birka\xE7 metre
float golgeArac(vec3 p){ vec3 q = (uGolM*vec4(p, 1.)).xyz; vec2 a = abs(q.xy-.5); if (max(a.x, a.y) > .495 || q.z > 1.) return 1.; const float e = ${i(1/1280)}; q.z -= .0016;
  return (texture(uGolD, q)*2.+texture(uGolD, q+vec3(e, e*.4, 0.))+texture(uGolD, q+vec3(-e*.4, e, 0.))+texture(uGolD, q+vec3(-e, -e*.4, 0.))+texture(uGolD, q+vec3(e*.4, -e, 0.)))/6.; }
float yerY(vec2 p){ vec2 u = (p-uZemK.xy)*uZemK.zw; if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) return 0.; return textureLod(uYuk, u, 1.).r; }
// kayalar\u0131n ve \xE7al\u0131lar\u0131n g\xF6lgesi: noktadan ge\xE7en \u0131\u015F\u0131n\u0131n yere de\u011Fdi\u011Fi yerdeki pay
float golgeSabit(vec3 p){ float t = max(p.y-yerY(p.xz), 0.)/SUN.y; vec2 u = (p.xz-SUN.xz*t-uZemK.xy)*uZemK.zw; if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) return 1.; return textureLod(uZem, u, 1.6).r; }
vec3 gunes(vec3 p, vec3 n){ float c = dot(n, SUN); if (c <= 0.) return vec3(0.); return GUN*(c*golgeSabit(p)*golgeArac(p+n*.006)); }
#endif
`,cu=class{constructor(t=1280,e=3.4){this.yari=e,this.boy=t;let n=new qn(t,t,Ln);n.compareFunction=Ml,n.minFilter=n.magFilter=Te,this.rt=new qe(t,t,{depthTexture:n,depthBuffer:!0}),un.uGolD.value=n,this.cam=new bi(-e,e,e,-e,.1,14),this.mat=new Ba({colorWrite:!1,side:Ae}),this.v=new V;let s=Ie.gunes[0]*Math.PI/180,r=Ie.gunes[1]*Math.PI/180;this.S=new V(Math.sin(s)*Math.cos(r),Math.sin(r),-Math.cos(s)*Math.cos(r))}ciz(t,e,n,s,r){let a=this.cam,o=this.S,l=this.v.set(n[0]+s*1.2,n[1],n[2]+r*1.2);a.up.set(0,1,0),a.position.copy(l).addScaledVector(o,6),a.lookAt(l),a.updateMatrixWorld();let c=this.boy/(2*this.yari),h=a.matrixWorld.elements,u=l.x*h[0]+l.y*h[1]+l.z*h[2],d=l.x*h[4]+l.y*h[5]+l.z*h[6],f=Math.round(u*c)/c-u,p=Math.round(d*c)/c-d;a.position.x+=h[0]*f+h[4]*p,a.position.y+=h[1]*f+h[5]*p,a.position.z+=h[2]*f+h[6]*p,a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),un.uGolM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);let v=e.overrideMaterial,m=a.layers.mask;a.layers.set(2),e.overrideMaterial=this.mat,t.setRenderTarget(this.rt),t.clear(!0,!0,!1),t.render(e,a),e.overrideMaterial=v,a.layers.mask=m}};var hr=[[-6,[.8,.85,.93]],[0,[.86,.89,.94]],[8,[.76,.83,.95]],[20,[.54,.69,.93]],[35,[.35,.54,.87]],[60,[.2,.37,.72]],[90,[.145,.285,.61]]],uu=i=>{let t=String(+(+i).toFixed(5));return/[.e]/.test(t)?t:t+"."},ps=i=>`vec3(${i.map(uu).join(",")})`,j0=Ie.gunes[0]*Math.PI/180,kd=Ie.gunes[1]*Math.PI/180,hu=new V(Math.sin(j0)*Math.cos(kd),Math.sin(kd),-Math.cos(j0)*Math.cos(kd));function gS(i){let t=0;for(;t<hr.length-2&&i>hr[t+1][0];)t++;let[e,n]=hr[t],[s,r]=hr[t+1],a=Math.min(1,Math.max(0,(i-e)/(s-e)));return n.map((o,l)=>o+(r[l]-o)*a)}var ur=Ie.ortam||(()=>{let i=[.17,.235,.345],t=[.2,.235,.31],e=[];for(let r of[[0,1],[1,0],[0,-1]]){let a=[0,0,0],o=0;for(let l=0;l<60;l++)for(let c=0;c<40;c++){let h=(l+.5)/30-1,u=(c+.5)/40*6.283,d=Math.sqrt(1-h*h),f=h*r[1]+Math.cos(u)*d*r[0];if(f<=0)continue;let p=Math.asin(h)*57.2958,v=h<0?i:p<17?t:gS(p);for(let m=0;m<3;m++)a[m]+=v[m]*f;o+=f}e.push(a.map(l=>l/o))}let n=[1.3,1.165,1.07],s=[1.2,1.1,1.04];return[e[0].map((r,a)=>r*n[a]),e[1].map((r,a)=>r*n[a]),e[2].map((r,a)=>r*s[a])]})(),Ee=Ie.gun?J0({f:uu,v3:ps,SUN:hu,AMB:ur,H:Ie}):`
#ifndef BUZ_ORTAK
#define BUZ_ORTAK
const vec3 SUN = ${ps([hu.x,hu.y,hu.z])};
vec3 skyCol(vec3 d){
  float e = degrees(asin(clamp(d.y, -1., 1.))); vec3 c = ${ps(hr[0][1])};
  ${hr.slice(1).map(([i,t],e)=>`c = mix(c, ${ps(t)}, clamp((e-(${uu(hr[e][0])}))/${uu(i-hr[e][0])}, 0., 1.));`).join(`
  `)}
  float s = max(dot(d, SUN), 0.); c += vec3(.34,.20,.07)*pow(s, 9.)*.55 + vec3(.5,.36,.2)*pow(s, 60.)*.35;
  return c;
}
const vec3 AMB_UP = ${ps(ur[0])}, AMB_SD = ${ps(ur[1])}, AMB_DN = ${ps(ur[2])};
vec3 amb(vec3 n){ vec3 c = n.y > 0. ? mix(AMB_SD, AMB_UP, n.y*(.55+.45*n.y)) : mix(AMB_SD, AMB_DN, -n.y); return c + vec3(.045,.028,.012)*max(n.x, 0.); }
vec3 haze(vec3 c, float d){ float k = 1.-exp(-d/7800.); return mix(c, vec3(.52,.64,.86), k); }
#define KIR vec3(.92,.94,.97)
#define ISARET 1.
#define gunes(p, n) vec3(0.)
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
#endif
`;var ms={total:1,got:0,cb:null},Nl=null;function Q0(i){ms.got+=i,ms.cb&&ms.cb(Math.min(1,ms.got/ms.total),ms.got)}var vS=typeof window<"u"&&window.BUZ_V?"?v="+window.BUZ_V:"";async function Fd(i){let t=await fetch(i+vS);if(!t.ok)throw new Error(i+" "+t.status);if(!t.body){let o=new Uint8Array(await t.arrayBuffer());return Q0(o.length),o}let e=t.body.getReader(),n=[],s=0;for(;;){let{done:o,value:l}=await e.read();if(o)break;n.push(l),s+=l.length,Q0(l.length)}let r=new Uint8Array(s),a=0;for(let o of n)r.set(o,a),a+=o.length;return r}async function zd(i="veri.json"){let t=JSON.parse(new TextDecoder().decode(await Fd(i)));Nl=Nl||{};for(let e of t)Nl[e.n]=e}function tg(i){let t=atob(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return n}async function fu(i){let t=Nl&&Nl[i];if(!t)return Fd(i);let e=tg(t.d);return t.d=null,t.z&&(e=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())),e}async function Yr(i,t){let e=await fu(i);return new t(e.buffer,e.byteOffset,e.byteLength/t.BYTES_PER_ELEMENT)}async function fr(i){return fu(i)}async function eg(i){let t=JSON.parse(new TextDecoder().decode(await Fd(i)));return tg(t.d)}async function ng(i){return JSON.parse(new TextDecoder().decode(await fu(i)))}async function $n(i,t={}){let e=await fu(i),n=i.endsWith(".png")?"image/png":i.endsWith(".webp")?"image/webp":"image/jpeg",s=new Blob([e],{type:n}),r;try{r=await createImageBitmap(s,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{r=await createImageBitmap(s)}let a=new In(r);return a.flipY=!1,a.wrapS=t.clampS?ii:es,a.wrapT=t.clamp?ii:es,a.generateMipmaps=t.mip!==!1,a.minFilter=t.mip===!1?Te:cn,a.magFilter=Te,a.anisotropy=t.aniso??8,a.colorSpace=Ti,a.needsUpdate=!0,a}function Bd(i,t,e,n,s,r={}){let a=new Pn(i,t,e,n,s);return a.minFilter=r.near?He:Te,a.magFilter=r.near?He:Te,a.generateMipmaps=!1,a.wrapS=a.wrapT=ii,a.colorSpace=Ti,a.needsUpdate=!0,a}var Je={C:[-80,10],ny:null,sd:null,shore:null};function ig(i,t,e){Je.ny=i,Je.sd=t,Je.shore=e;let n=e.length/2;Je.n=n;let s=new Map;for(let r=0;r<n;r++){let a=e[r*2]/50,o=e[r*2+1]/50;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=(Math.floor(a/16)+l)*4096+Math.floor(o/16)+c;s.has(h)||s.set(h,[]),s.get(h).push(r)}}Je.g=s}function sg(i,t){let n=(i-Je.C[0])/4+199.5,s=(t-Je.C[1])/4+199.5,r=Math.max(0,Math.min(398,Math.floor(n))),a=Math.max(0,Math.min(398,Math.floor(s))),o=Math.min(1,Math.max(0,n-r)),l=Math.min(1,Math.max(0,s-a)),c=Je.ny,h=a*400+r;return((c[h]*(1-o)+c[h+1]*o)*(1-l)+(c[h+400]*(1-o)+c[h+400+1]*o)*l)/65535*740-40}function rg(i,t){let n=(i-Je.C[0])/4+199.5,s=(t-Je.C[1])/4+199.5;if(n<0||s<0||n>400-1.01||s>400-1.01)return 60;let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a,c=Je.sd,h=a*400+r;return((c[h]*(1-o)+c[h+1]*o)*(1-l)+(c[h+400]*(1-o)+c[h+400+1]*o)*l)/2}function Vi(i,t){let e=rg(i,t);if(Math.abs(e)>7)return e;let n=Je.g.get(Math.floor(i/16)*4096+Math.floor(t/16));if(!n)return e;let s=Je.shore,r=Je.n,a=1e18,o=1;for(let c of n){let h=(c+1)%r,u=s[c*2]/50,d=s[c*2+1]/50,f=s[h*2]/50-u,p=s[h*2+1]/50-d,v=((i-u)*f+(t-d)*p)/(f*f+p*p+1e-9);v=v<0?0:v>1?1:v;let m=i-u-v*f,g=t-d-v*p,_=m*m+g*g;_<a&&(a=_,o=f*g-p*m)}let l=Math.sqrt(a);return(o>0?-1:1)*l*Je.sgn}Je.sgn=1;function ag(){Je.sgn=1;let i=Je.shore;for(let t=0;t<Je.n;t+=7)for(let[e,n]of[[2.5,0],[-2.5,0],[0,2.5],[0,-2.5]]){let s=i[t*2]/50+e,r=i[t*2+1]/50+n,a=rg(s,r);if(!(Math.abs(a)<1.2||Math.abs(a)>5)){Math.sign(Vi(s,r))!==Math.sign(a)&&(Je.sgn=-1);return}}}var gs={x0:-210,z0:-150,w:224,h:256,nx:448,nz:512,a:null};function Kr(i,t){if(!Kt)return yS;let e=gs,n=(i-e.x0)/e.w*e.nx-.5,s=(t-e.z0)/e.h*e.nz-.5;if(n<0||s<0||n>e.nx-1.01||s>e.nz-1.01)return xS;let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a,c=e.a,h=(a*e.nx+r)*4,u=e.nx*4;for(let p=0;p<2;p++)io[p]=((c[h+p]*(1-o)+c[h+4+p]*o)*(1-l)+(c[h+u+p]*(1-o)+c[h+u+4+p]*o)*l)/255;let d=(io[0]-.4)/.22,f=(io[1]-.4)/.2;return io[0]=d<0?0:d>1?1:d*d*(3-2*d),io[1]=f<0?0:f>1?1:f*f*(3-2*f),io}var io=[0,0],xS=[.5,0],yS=[1,0];var{fbm:Ul,noise:lg,hash:Od,smooth:so,clamp:PA,rng:Vd}=Tn,Zr=0,wn=1,vs={value:0},kl={type:Mn,msaa:4},ro=i=>(i.layers.enable(wn),i),du=57.29578;function fg(){let i=new ie({side:_n,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }",fragmentShader:Ee+"varying vec3 vD; void main(){ vec3 d = normalize(vD); d.y = max(d.y, -.02); gl_FragColor = vec4(skyCol(d), 1.); }"}),t=ro(new ee(new kr(100,48,32),i));return t.frustumCulled=!1,t.renderOrder=-10,t}function dg(i,t,e,n,s,r=1){let{nc:a,nr:o,C:l}=e,c=[],h=[];for(let S=0;S<=a;S+=r)c.push(S);for(let S=0;S<o;S+=r)h.push(S);h[h.length-1]!==o-1&&h.push(o-1);let u=c.length,d=h.length,f=new Float32Array(u*d*3),p=new Float32Array(u*d*2),v=new Uint32Array((u-1)*(d-1)*6),m=0,g=0,_=0;for(let S of c)for(let x of h){let E=S%a*o+x,R=Math.exp(i[E]/65535*(Math.log(7300)-Math.log(300))+Math.log(300)),T=t[E]/65535*1960-260,I=S/a*2*Math.PI;f[m++]=l[0]+Math.sin(I)*R,f[m++]=T,f[m++]=l[1]-Math.cos(I)*R,p[g++]=.5+S/a,p[g++]=(37-Math.atan2(T-1,R)*du)/40}for(let S=0;S<u-1;S++)for(let x=0;x<d-1;x++){let E=S*d+x,R=E+d;v[_++]=E,v[_++]=E+1,v[_++]=R,v[_++]=R,v[_++]=E+1,v[_++]=R+1}let M=new ye;M.setAttribute("position",new zt(f,3)),M.setAttribute("uv",new zt(p,2)),M.setIndex(new zt(v,1));let y=new ie({side:Ae,transparent:!0,uniforms:{t:{value:n},tSD:{value:s},C:{value:new V(l[0],1,l[1])}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Ee+`uniform sampler2D t, tSD; uniform vec3 C; varying vec3 vP;
    void main(){ vec3 d = vP-C; vec2 su = (vP.xz-C.xz)/1600.+.5; if (su.x > 0. && su.y > 0. && su.x < 1. && su.y < 1. && texture2D(tSD, su).r < .492) discard; float r = length(d.xz); vec2 uv = vec2(.5+atan(d.x, -d.z)/6.2831853, (37.-degrees(atan(d.y, r)))/40.);
      vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= floor(dx.x+.5); dy.x -= floor(dy.x+.5); vec4 c = textureGrad(t, uv, dx, dy); if (c.a < .03) discard;
      vec3 q = c.rgb*c.rgb*2.4*vec3(1.15,1.09,1.03); float lm = max(q.r, max(q.g, q.b)); q *= .62+.38*smoothstep(.02, .30, lm); q = haze(q, r); q = mix(q, vec3(.50,.62,.84), .16*exp(-max(d.y, 0.)/60.)*smoothstep(500., 2600., r)); gl_FragColor = vec4(q, c.a); }`}),b=ro(new ee(M,y));return b.frustumCulled=!1,b}var pg=`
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
}`;function mg(i,t={}){return new ie({side:t.side??os,uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"attribute vec2 aux; varying vec3 vP; varying vec3 vN; centroid varying vec2 vA; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vA = aux; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Ee+pg+"void main(){ float d = length(vP-cameraPosition); vec4 c = ground(vP, normalize(vN), vA.x, vA.y, d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"})}function Gd(i,t,e){let n=new ye;return n.setAttribute("position",new zt(i,3)),n.setAttribute("aux",new zt(e,2)),n.setIndex(new zt(t,1)),n.computeVertexNormals(),n}function pu(i,t,e){if(e<-1.5)return-.6;let n=eo(i,t)-(e<-.9?.05:0);if(e<5)return n;let s=sg(i,t)+.55*(Ul(i*.23,t*.23,3)-.5)*so(5,14,e),r=so(5,17,e);return n*(1-r)+Math.max(s,.9)*r}var cg=(i,t,e)=>so(4,11,e)*(.55+.45*Ul(i*.05,t*.05,2));function gg(i,t,e=!1){let n=new rn,s=t.C,r=mg(i),a=e?360:720,o=e?96:150,l=I=>{let P=(I*du%360+360)%360*2,A=Math.floor(P)%720,D=P-Math.floor(P);return t.rn[A]*(1-D)+t.rn[(A+1)%720]*D+10},c=new Float32Array((a+1)*o*3),h=new Float32Array((a+1)*o*2),u=[],d=new Uint8Array((a+1)*o);for(let I=0;I<=a;I++){let P=I%a/a*2*Math.PI,A=l(P),D=Math.sin(P),O=-Math.cos(P);for(let U=0;U<o;U++){let L=50*Math.pow(A/50,U/(o-1)),k=s[0]+D*L,z=s[1]+O*L,H=Vi(k,z),Y=I*o+U;c[Y*3]=k,c[Y*3+1]=pu(k,z,H)-(H<22?.55:0),c[Y*3+2]=z;let X=cg(k,z,H);h[Y*2]=1-.52*X,h[Y*2+1]=X,d[Y]=H>7?1:0}}for(let I=0;I<a;I++)for(let P=0;P<o-1;P++){let A=I*o+P,D=A+o;(d[A]||d[A+1]||d[D]||d[D+1])&&u.push(A,D,A+1,D,D+1,A+1)}n.add(ro(new ee(Gd(c,new Uint32Array(u),h),r)));let f=Je.shore,p=Je.n,v=[],m=0,g=(I,P)=>{let A=zs(I,P);return Math.hypot(I-En.X[A.i],P-En.Z[A.i])},_=[];for(let I=0;I<p;I++)_.push([f[I*2]/50,f[I*2+1]/50]);for(let I=0;I<p;I++){let P=_[I],A=_[(I+1)%p],D=Math.hypot(A[0]-P[0],A[1]-P[1]),O=g(P[0],P[1])<45?e?.55:.32:e?5:3.4;if(O>D)m+=D,m>=O&&(v.push(P),m=0);else for(let U=0;U<1;U+=O/D)v.push([P[0]+(A[0]-P[0])*U,P[1]+(A[1]-P[1])*U])}let M=v.length,y=[-1.5,-1.1,-.8,-.5,-.25,0,.25,.5,.8,1.15,1.5,1.9,2.4,3,3.7,4.5,5.5,6.8,8.4,10.5,13,16.5,21],b=y.length,S=new Float32Array((M+1)*b*3),x=new Float32Array((M+1)*b*2),E=[],R=v.map((I,P)=>{let A=0,D=0;for(let U of[3,9]){let L=v[(P+M-U)%M],k=v[(P+U)%M];A+=k[1]-L[1],D+=-(k[0]-L[0])}let O=Math.hypot(A,D);return[A/O,D/O]});{let I=R[0],P=v[0];if(Vi(P[0]+I[0]*3,P[1]+I[1]*3)<0)for(let A of R)A[0]=-A[0],A[1]=-A[1]}for(let I=0;I<=M;I++){let P=v[I%M],A=R[I%M];for(let D=0;D<b;D++){let O=y[D],U=P[0]+A[0]*O,L=P[1]+A[1]*O,k=Vi(U,L),z=I*b+D;S[z*3]=U,S[z*3+1]=pu(U,L,k)+(D===0?-.3:0),S[z*3+2]=L;let H=cg(U,L,k);x[z*2]=1-.46*H,x[z*2+1]=H*.8}}for(let I=0;I<M;I++)for(let P=0;P<b-1;P++){let A=I*b+P,D=A+b;E.push(A,A+1,D,D,A+1,D+1)}let T=Gd(S,new Uint32Array(E),x);if(T.attributes.normal.array[1]<0){let I=T.index.array;for(let P=0;P<I.length;P+=3){let A=I[P];I[P]=I[P+1],I[P+1]=A}T.computeVertexNormals()}return n.add(ro(new ee(T,r))),n.userData.mat=r,n}function Hd(i,t=4,e=.5){let n=new ll(1,t*3),s=n.attributes.position,r=Vd(i),a=[];for(let h=0;h<9;h++){let u=r()*6.283,d=r()*1.7-.8,f=Math.sqrt(Math.max(0,1-d*d));a.push([Math.cos(u)*f,d,Math.sin(u)*f,.52+.34*r()])}let o=.8+r()*.5,l=.62+r()*.35,c=.75+r()*.5;for(let h=0;h<s.count;h++){let u=s.getX(h),d=s.getY(h),f=s.getZ(h),p=1;for(let g of a){let _=u*g[0]+d*g[1]+f*g[2];_>g[3]&&(p=Math.min(p,1+(g[3]/_-1)*(e+.45)))}let v=Ul(u*1.7+i,f*1.7+d*2.1,3)-.5,m=Ul(u*6+d*5+i,f*6-d*4,3)-.5;p*=1+v*.3+m*.085,s.setXYZ(h,u*p*o,d*p*l,f*p*c)}return n.deleteAttribute("uv"),n.computeVertexNormals(),n}function vg(i,t=!1){let e=new rn,n=[1,2,3,4,5].map(M=>Hd(M*13,t?3:4,M%2?.5:.35)),s=n.map(()=>[]),r=Vd(5),a=[],o=t?[1,2,3,4,5].map(M=>Hd(M*13,2,M%2?.5:.35)):null,l=t?[1,2,3,4,5].map(M=>Hd(M*13,1,M%2?.5:.35)):null,c=n.map(()=>[]),h=n.map(()=>[]),u=new ie({uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"varying vec3 vP; varying vec3 vN; centroid varying vec2 vA; varying float vH; void main(){ vec4 w = modelMatrix*instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*normal); vec3 c = (instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vH = w.y; vA = vec2(1., 0.); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Ee+pg+"varying float vH; void main(){ float d = length(vP-cameraPosition); vec3 n = normalize(vN); float ao = mix(.62, 1., smoothstep(-.1, .9, vH))*(.72+.28*smoothstep(-.7, .6, n.y)); vec4 c = ground(vP, normalize(n+vec3(0., .10, 0.)), ao, 0., d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"}),d=(M,y,b,S=.3,x=null)=>{let E=Vi(M,y),R=x??Math.max(0,pu(M,y,E));(!t||b>=1.5?s:b>=.6?c:h)[Math.floor(r()*5)].push([M,R+b*(.35-S),y,b,r()*6.283,(r()-.5)*.35]),b>.3&&a.push([M,y,b*.86])},f=Je.shore,p=Je.n;for(let M=0;M<p;M++){let y=f[M*2]/50,b=f[M*2+1]/50;if(Math.abs(y+150)>60||Math.abs(b)>190){r()<.1&&d(y+(r()-.5)*6,b+(r()-.5)*6,.6+2.2*r()**2);continue}let S=Ul(b*.045,3.7,2);if(r()<.12+.75*so(.48,.66,S)){let x=1+Math.floor(r()*3*so(.45,.7,S));for(let E=0;E<x;E++){let R=r()*6.283,T=r()*2.6,I=y+Math.cos(R)*T-1.2,P=b+Math.sin(R)*T;Vi(I,P)>-.6&&d(I,P,.16+1.25*r()**3.2,.22)}}}for(let[M,y,b,S]of[[-147,57,6.4,1.2],[-152,66,7.8,3.2],[-146.5,71,5.2,1],[-143.6,63.5,3.6,.5],[-155,53,5.6,2.6],[-150,79,5.4,1.6],[-160,61,8.6,5.4],[-142.5,76,2.6,.3],[-145,50.5,2.7,.4],[-158,74,7.2,4.6]])d(M,y,b,.22,S);let v=new de,m=new Wn,g=new Mi,_=(M,y,b=!0)=>y.forEach((S,x)=>{if(!S.length)return;let E=new er(M[x],u,S.length);S.forEach((R,T)=>{g.set(R[5],R[4],R[5]*.7),m.setFromEuler(g),v.compose(new V(R[0],R[1],R[2]),m,new V(R[3],R[3],R[3])),E.setMatrixAt(T,v)}),E.frustumCulled=!1,e.add(b?ro(E):E)});return _(n,s),t&&(_(o,c),_(l,h,!1)),e.userData.circ=a,e}function _S(i,t=21){let e=Vd(i),n=()=>{let h=0;for(let u=0;u<6;u++)h+=e();return(h-3)*1.41},s=(h,u)=>h+(u-h)*e(),r=[],a=t*s(.118,.15),o=t*s(.035,.08),l=o,c=s(0,6.28);for(;l<t*.985;){let h=(l-o)/(t-o),u=h<.75?6:h<.92?5:4,d=a*(1-h)**.8*(.9+.1*Math.sin(h*21+i))*Math.min(1,.72+h*2.2)+.16;for(let f=0;f<u;f++)r.push([l+n()*.05,c+f*6.283/u+n()*.16,d*s(.74,1.14),-24+20*h+58*Math.max(0,h-.62)**1.15/.33+n()*5,n()*9,Math.floor(e()*3),h]);if(h<.9)for(let f=0;f<3;f++)r.push([l+s(.1,.3),s(0,6.28),d*s(.42,.72),-16+20*h+n()*8,n()*12,Math.floor(e()*3),h]);c+=.55+s(0,.5),l+=(.5-.24*h)*s(.85,1.15)*Math.sqrt(t/21)}return{B:r,H:t}}function hg(i,t=!1){let{B:e,H:n}=_S(i),s=[],r=[],a=[],o=[],l=(d,f,p,v,m,g,_,M,y,b)=>{let S=s.length/3;s.push(...d,...f,...p,...v),r.push(m,g,_,g,_,M,m,M),a.push(y,b,b,y),o.push(S,S+1,S+2,S,S+2,S+3)};for(let[d,f,p,v,m,g,_]of e){let M=v/du,y=m/du,b=[Math.cos(f)*Math.cos(M),Math.sin(M),Math.sin(f)*Math.cos(M)],S=[-Math.sin(f),0,Math.cos(f)],x=[S[1]*b[2]-S[2]*b[1],S[2]*b[0]-S[0]*b[2],S[0]*b[1]-S[1]*b[0]],E=x[1]<0?-1:1,R=S.map((Y,X)=>Y*Math.cos(y)+x[X]*E*Math.sin(y)),T=x.map((Y,X)=>Y*E*Math.cos(y)-S[X]*Math.sin(y)),I=(Y,X,st)=>[0,1,2].map(q=>(q===1?d:0)+(b[q]*Y+R[q]*X+T[q]*st)*p),P=g/3,A=1/3,D=Y=>.05*0-.1*Y**1.5+.2*Math.max(0,Y-.62)**1.4,O=Y=>-.3*Math.abs(Y)**1.55,U=.5+.28*_,L=.92+.14*_,k=t?[-.02,.52,1.06]:[-.02,.34,.7,1.06],z=t?[-.54,0,.54]:[-.54,-.27,0,.27,.54],H=Y=>U+(L-U)*so(.05,.8,Y);for(let Y=0;Y<k.length-1;Y++)for(let X=0;X<z.length-1;X++){let st=k[Y],q=k[Y+1],B=z[X],Z=z[X+1],rt=(st+.02)/1.08,nt=(q+.02)/1.08,ut=(B+.54)/1.08,Bt=(Z+.54)/1.08,vt=s.length/3;s.push(...I(st,B,D(Math.max(0,st))+O(B)),...I(q,B,D(q)+O(B)),...I(q,Z,D(q)+O(Z)),...I(st,Z,D(Math.max(0,st))+O(Z))),r.push(P+A*rt,.5*(1-ut),P+A*nt,.5*(1-ut),P+A*nt,.5*(1-Bt),P+A*rt,.5*(1-Bt)),a.push(H(st),H(q),H(q),H(st)),o.push(vt,vt+1,vt+2,vt,vt+2,vt+3)}l(I(-.02,0,-.4),I(1.06,0,-.4),I(1.06,0,.14),I(-.02,0,.14),P,.75,P+A,.5,U*.92,L*.95);for(let[Y,X]of _>.8||t?[[.5,.9]]:[[.34,1],[.66,.82]])l(I(Y,-.54*X,-.4*X+D(Y)),I(Y,.54*X,-.4*X+D(Y)),I(Y,.54*X,.14*X+D(Y)),I(Y,-.54*X,.14*X+D(Y)),P,1,P+A,.75,H(Y)*.95,H(Y)*.95)}let c=7;[0,.06,.2,.5,.8,1].forEach((d,f)=>{let p=(n*.0105+.05)*(1-d*.985)**.9*(f?1:1.35);for(let v=0;v<=c;v++){let m=v/c*6.283;s.push(Math.cos(m)*p,d*n*.99-(f?0:.6),Math.sin(m)*p),r.push(-1,-1),a.push(.55)}if(f)for(let v=0;v<c;v++){let m=(f-1)*(c+1)+v+(s.length/3-(f+1)*(c+1)),g=m+c+1;o.push(m,g,m+1,m+1,g,g+1)}});let u=new ye;return u.setAttribute("position",new zt(new Float32Array(s),3)),u.setAttribute("uv",new zt(new Float32Array(r),2)),u.setAttribute("sh",new zt(new Float32Array(a),1)),u.setIndex(new zt(new Uint32Array(o),1)),u.userData.H=n,u}var ug=`uniform sampler2D t; varying vec2 vU; centroid varying float vS; varying vec3 vP;
vec4 leaf(){ if (vU.x < -.5) return vec4(vec3(.085,.062,.050)*amb(vec3(1.,.1,0.))*1.1*vS, 1.); vec4 c = texture2D(t, vU); float w = max(fwidth(c.a), .06); c.a = clamp((c.a-.42)/w+.5, 0., 1.); vec3 q = c.rgb*c.rgb; float sn = smoothstep(.10, .34, q.g); q *= mix(.60, .92, sn); return vec4(q*vS, c.a); }`;function xg(i,t,e,n,s=!1){let r=[21,34,55,89],a=r.map(L=>hg(L)),o=s?r.map(L=>hg(L,!0)):a,l=s?22:34,c=21,h=e.length/3,u=a.map(()=>[]),d=[],f=new de,p=new Wn,v=new V(0,1,0),m=(L,k)=>{let z=1e9;for(let H=0;H<En.N;H+=8)z=Math.min(z,Math.hypot(L-En.X[H],k-En.Z[H]));return z};for(let L=0;L<h;L++){let k=e[L*3]/30-1e3,z=e[L*3+1]/30-1e3,H=e[L*3+2]/1e3,Y=Vi(k,z),X=pu(k,z,Y)-.25,st=Od(L,3),q=Math.floor(Od(L,4)*4),B=m(k,z),Z=[k,X,z,H,st*6.283,q,.86+.26*Od(L,6)];B<l&&u[q].push(Z),d.push([...Z,B])}let g=new rn,_="attribute float sh; attribute float tint; varying vec2 vU; centroid varying float vS; varying vec3 vP; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh*tint; gl_Position = projectionMatrix*viewMatrix*w; }",M=new ie({side:Ae,alphaToCoverage:!0,uniforms:{t:{value:t}},vertexShader:_,fragmentShader:Ee+ug+"void main(){ vec4 c = leaf(); if (c.a < .02) discard; gl_FragColor = vec4(haze(c.rgb, length(vP-cameraPosition)), c.a); }"});u.forEach((L,k)=>{if(!L.length)return;let z=o[k].clone(),H=new er(z,M,L.length),Y=new Float32Array(L.length);L.forEach((X,st)=>{p.setFromAxisAngle(v,X[4]);let q=X[3]/c;f.compose(new V(X[0],X[1],X[2]),p,new V(q*1.06,q,q*1.06)),H.setMatrixAt(st,f),Y[st]=X[6]}),z.setAttribute("tint",new ln(Y,1)),H.frustumCulled=!1,g.add(H)});let y=4,b=256,S=768,x=new qe(b*16,S,{type:kl.type,generateMipmaps:!0,minFilter:cn,samples:s?0:kl.msaa,anisotropy:4}),E=c*b/S,R=new bi(-E/2,E/2,c*1,-0,-50,50),T=new hi,I=new ie({side:Ae,transparent:!0,depthWrite:!0,uniforms:{t:{value:t}},vertexShader:"attribute float sh; varying vec2 vU; centroid varying float vS; varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Ee+ug+"void main(){ vec4 c = leaf(); if (c.a < .5) discard; gl_FragColor = vec4(c.rgb, 1.); }"}),P=i.getRenderTarget(),A=i.autoClear,D=new we;i.getClearColor(D);let O=i.getClearAlpha();i.setRenderTarget(x),i.setClearColor(0,0),i.autoClear=!1,x.scissorTest=!0,x.scissor.set(0,0,b*16,S),i.clear();for(let L=0;L<4;L++)for(let k=0;k<y;k++){let z=new ee(a[L],I),H=Math.min(1,E/2/3.35);z.scale.set(1,1,1),z.rotation.y=k/y*6.283,T.add(z),R.left=-E/2,R.right=E/2,R.updateProjectionMatrix(),x.viewport.set((L*y+k)*b,0,b,S),x.scissor.set((L*y+k)*b,0,b,S),i.setRenderTarget(x),i.render(T,R),T.remove(z)}for(let L of a)L.dispose();I.dispose(),x.scissorTest=!1,x.viewport.set(0,0,b*16,S),i.setRenderTarget(P),i.autoClear=A,i.setClearColor(D,O);let U=(L,k)=>{let z=new si,H=new Float32Array(L.length*4),Y=new Float32Array(L.length*3);z.setAttribute("position",new zt(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),z.setIndex([0,1,2,0,2,3]),L.forEach((q,B)=>{H.set([q[0],q[1],q[2],q[3]],B*4),Y.set([q[5],q[4],q[6]],B*3)}),z.setAttribute("a",new ln(H,4)),z.setAttribute("b",new ln(Y,3)),z.instanceCount=L.length;let X=new ie({alphaToCoverage:!0,side:Ae,uniforms:{t:{value:x.texture}},vertexShader:`attribute vec4 a; attribute vec3 b; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec3 c = a.xyz; vec2 d = normalize(cameraPosition.xz-c.xz); vec3 r = vec3(d.y, 0., -d.x); vec3 p = c + r*position.x*a.w*${(b/S*1.06).toFixed(4)} + vec3(0., position.y*a.w, 0.); float an = atan(d.x, d.y)+b.y; float k = mod(floor(an/6.2831853*4.+.5), 4.); vU = vec2((b.x*4.+k+position.x+.5)/16., position.y); vP = p; vT = b.z; vK = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:Ee+"uniform sampler2D t; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec4 c = texture2D(t, vU); if (c.a < .10) discard; vec3 q = c.rgb/c.a*vT*mix(.72, 1.06, smoothstep(0., .75, vK)); float w = max(fwidth(c.a), .08); float al = clamp((c.a-.38)/w+.5, 0., 1.); if (al < .02) discard; gl_FragColor = vec4(haze(q, length(vP-cameraPosition)), al); }"}),st=new ee(z,X);return st.frustumCulled=!1,st.layers.set(k),st};return g.add(U(d.filter(L=>L[7]>=l),Zr)),g.add(U(d,wn)),g.userData={near:u.reduce((L,k)=>L+k.length,0),far:d.length,rt:x},g}function yg(i,t=!1){let e=[-1.05,-.72,-.46,-.26,-.1,.04,.2,.4,.65,.95,1.4],n=Math.round(on/(t?.4:.22)),s=e.length,r=new Float32Array((n+1)*s*2*3),a=new Float32Array((n+1)*s*2*2),o=[];for(let u of[0,1])for(let d=0;d<=n;d++){let f=d/n*on;for(let p=0;p<s;p++){let v=e[p],m=(u?1:-1)*(gn+.45+v),g=ve(f,m),_=Rl(f,m),M=(u*(n+1)+d)*s+p,y=Vi(g.x,g.z),b=eo(g.x,g.z);r[M*3]=g.x,r[M*3+1]=_+(_>.012?(lg(g.x*5,g.z*5)-.4)*.034+(lg(g.x*13,g.z*13)-.5)*.016:-.02)-(b>_?.12:0)+(p===0||p===s-1?-.03:0),r[M*3+2]=g.z,a[M*2]=.93}}for(let u of[0,1])for(let d=0;d<n;d++)for(let f=0;f<s-1;f++){let p=(u*(n+1)+d)*s+f,v=p+s;r[p*3+1]<-.015&&r[p*3+4]<-.015&&r[v*3+1]<-.015&&r[v*3+4]<-.015||(u?o.push(p,v,p+1,v,v+1,p+1):o.push(p,p+1,v,v,p+1,v+1))}let l=Gd(r,new Uint32Array(o),a),c=l.attributes.normal.array,h=0;for(let u=1;u<c.length;u+=3)h+=c[u];if(h<0){let u=l.index.array;for(let d=0;d<u.length;d+=3){let f=u[d];u[d]=u[d+1],u[d+1]=f}l.computeVertexNormals()}return ro(new ee(l,mg(i)))}var{hash:Wd,noise:_g,fbm:NA,rng:mu,smooth:UA,clamp:kA}=Tn;var qd=`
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
`,Xd=`
uniform highp sampler2DArray uGolge; uniform vec4 uCarA[4]; uniform vec4 uCarB[4]; uniform int uCars;   // A: x,z,y\xFCkseklik,g\xFC\xE7  B: ileri x,z, g\xF6lge katman\u0131
float carShade(vec2 p){ float s = 1.; for (int i = 0; i < 4; i++){ if (i >= uCars) break; vec4 a = uCarA[i], b = uCarB[i]; vec2 d = p-a.xy; if (dot(d, d) > 1.6) continue; vec2 l = vec2(dot(d, vec2(b.y, -b.x)), dot(d, b.xy)); float h = max(a.z, 0.);
    vec2 q = l/(vec2(.84, 1.04)*(1.+h*1.5)), k = smoothstep(.5, .40, abs(q)); float S = textureLod(uGolge, vec3(q+.5, b.z), clamp(log2(1.+h*34.), 0., 4.5)).r; s *= mix(1., .07+.93*mix(S, S*S, .55), k.x*k.y*a.w*exp(-h*1.7)); } return s; }`;function Sg(i,t){let e=new Ga([[-1400,-1400],[1400,-1400],[1400,1400],[-1400,1400]].map(o=>new Tt(o[0],-o[1])));e.holes.push(new Nr(Fs.map(o=>new Tt(o[0],-o[1]))));let n=new cl(e);n.rotateX(-Math.PI/2);let s=new ie({uniforms:{...t,tA:{value:i.A},tB:{value:i.B},tN:{value:i.N},tBed:{value:i.bed},tMap:{value:i.map},uMap:{value:new ae(gs.x0,gs.z0,gs.w,gs.h)},uStart:{value:new ae}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Ee+qd+Xd+`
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
}`}),r=new ee(n,s);r.frustumCulled=!1;let a=ve(vn);return s.uniforms.uStart.value.set(a.x,a.z,a.tx,a.tz),r}function Eg(i,t){let e=au,n=new Bi(e[2]-e[0]+1,e[3]-e[1]+1);n.rotateX(-Math.PI/2),n.translate((e[0]+e[2])/2,On,(e[1]+e[3])/2);let s=new ie({uniforms:{...t,tN:{value:i.N},tB:{value:i.B},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new ae(0,0,-99,0))}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Ee+qd+Xd+Tg+"varying vec3 vP; void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 c = water(vP, Vv/dist, dist); gl_FragColor = vec4(haze(c, dist), 1.); }"}),r=new ee(n,s);return r.renderOrder=1,r}var Tg=`
uniform sampler2D tN, tB; uniform float uT; uniform vec4 uRing[6];
vec2 waves(vec2 p){ vec2 a = texture2D(tN, p*.21+uT*vec2(.013,.007)).rg+texture2D(tN, p*.34-uT*vec2(.009,.015)).rg-1.; vec2 b = texture2D(tN, p*1.3+uT*vec2(-.03,.024)).rg-.5; vec2 s = a*.030+b*.018;
  for (int i = 0; i < 6; i++){ vec4 r = uRing[i]; float t = uT-r.z; if (t < 0. || t > 3.5) continue; vec2 d = p-r.xy; float l = length(d)+1e-3, e = l-t*1.15; s += d/l*sin(e*22.)*exp(-e*e*9.)*r.w*exp(-t*1.1)*.22; } return s; }
vec3 water(vec3 p, vec3 V, float dist){ vec2 s = waves(p.xz); vec3 n = normalize(vec3(-s.x, 1., -s.y)); float ct = max(dot(n, V), .02); float F = .022+.978*pow(1.-ct, 5.); vec3 R = mirror(p, s, .010, V, dist); float c = texture2D(tB, p.xz*.09).r; vec3 body = mix(vec3(.0042,.0165,.0210), vec3(.010,.036,.042), c); return body*(1.-F)+R*F*mix(.72, 1., carShade(p.xz)); }`;function wg(i,t){let e=[],n=[],s=[],r=[],a=pi.length;pi.forEach((p,v)=>{let m=p.P,g=m.length,_=e.length/3,M=0;for(let E=0;E<g;E++){let R=m[E],T=m[(E+1)%g];M+=R[0]*T[1]-T[0]*R[1]}let y=M>0?m.slice().reverse():m,b=[];for(let E=0;E<g;E++){let R=y[E],T=y[(E+1)%g],I=Math.hypot(T[0]-R[0],T[1]-R[1]),P=Math.max(1,Math.round(I/.13));for(let A=0;A<P;A++){let D=A/P,O=R[0]+(T[0]-R[0])*D,U=R[1]+(T[1]-R[1])*D,L=A?(Wd(v*97+E*13,A)-.75)*.05:-.012,k=(T[1]-R[1])/I,z=-(T[0]-R[0])/I;b.push([O+k*L*-1,U+z*L*-1])}}let S=b.length,x=(E,R,T,I,P)=>{for(let A=0;A<S;A++){let D=b[A],O=Math.hypot(D[0],D[1]),U=Math.max(.2,1-T/O)*E;e.push(D[0]*U,R-(P===1?Wd(v*31+A,5)*.006:0),D[1]*U),n.push(D[0]/O*I[0],I[1],D[1]/O*I[0]),s.push(v,P)}};e.push(0,0,0),n.push(0,1,0),s.push(v,0),x(1,0,.1,[0,1],0),x(1,-.001,.032,[.12,.99],.35),x(1,-.011,.006,[.75,.66],1),x(1,-.03,0,[1,.1],1),x(.965,-wd,0,[.9,-.4],1);for(let E=0;E<S;E++){let R=(E+1)%S;r.push(_,_+1+R,_+1+E);for(let T=0;T<4;T++){let I=_+1+T*S,P=I+S;r.push(I+E,I+R,P+E,P+E,I+R,P+R)}}});let o=new ye;o.setAttribute("position",new zt(new Float32Array(e),3)),o.setAttribute("normal",new zt(new Float32Array(n),3)),o.setAttribute("a",new zt(new Float32Array(s),2)),o.setIndex(new zt(new Uint32Array(r),1));let l=new Float32Array(a*2*4),c=new Pn(l,2,a,Yn,Xn);c.minFilter=c.magFilter=He,c.needsUpdate=!0;let h=p=>new ie({side:Ae,uniforms:{...t,tN:{value:i.N},tB:{value:i.B},tS:{value:c},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new ae(0,0,-99,0))}},vertexShader:"attribute vec2 a; uniform sampler2D tS; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; void main(){ int i = int(a.x+.5); vec4 s = texelFetch(tS, ivec2(0, i), 0), c = texelFetch(tS, ivec2(1, i), 0); vec3 p = position; vec3 w = vec3(c.x+p.x, s.x+p.y+s.y*p.x+s.z*p.z, c.y+p.z); vP = w; vN = normalize(normal+vec3(-s.y, 0., -s.z)*normal.y); vL = p; vE = a.y; vI = a.x; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }",fragmentShader:Ee+(p?`#define YANSIMA
uniform sampler2D tN, tB;
`:qd+Xd+Tg)+`varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; uniform mat4 viewMatrix2, projMatrix2;
void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 V = Vv/dist, n = normalize(vN); vec2 q = vL.xz+vec2(vI*1.37, vI*.71); vec3 b = texture2D(tB, q*.42).rgb, b2 = texture2D(tB, q*1.9).rgb; vec3 h = texture2D(tN, q*1.1).rgb; float r = fract(vI*.6180339);
  float dust = smoothstep(.36, .62, b.r+(r-.5)*.34+(b2.g-.5)*.22); vec3 fr = vec3(.40,.465,.51)*(.72+.6*b2.g)+b2.b*.25, sn = vec3(.86,.875,.90)*(.93+.12*h.b); vec3 top = mix(fr, sn, dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.38*(1.-vE));
  float wet = smoothstep(.018, -.002, vP.y-(${On.toFixed(3)})); vec3 side = mix(vec3(.24,.42,.47), vec3(.50,.66,.70), smoothstep(-.06, -.006, vL.y))*(.75+.5*b2.r); vec3 alb = mix(top, side, smoothstep(.45, .95, vE)); alb = mix(alb, alb*vec3(.42,.52,.56), wet*.85);
  vec3 c = alb*amb(nn); c += vec3(.010,.034,.040)*smoothstep(.4, 1., vE);
#ifdef YANSIMA
  if (vP.y < ${On.toFixed(3)}) discard; gl_FragColor = vec4(haze(c, dist), 1.);
#else
  c *= mix(.30, 1., carShade(vP.xz)); float ct = max(dot(n, V), .02); float F = fresnel(ct, mix(.55, .12, wet))*mix(1.-dust*.9, 1., wet)*(1.-.6*smoothstep(.4, 1., vE)); c = mix(c, mirror(vP, (h.rg-.5)*.05, mix(.10, .02, wet), V, dist), F);
  gl_FragDepth = gl_FragCoord.z; float wy = ${On.toFixed(3)};
  if (vP.y < wy){ float k = (cameraPosition.y-wy)/max(cameraPosition.y-vP.y, 1e-4); vec3 pw = cameraPosition+(vP-cameraPosition)*k; float path = length(vP-pw); vec3 W = water(pw, V, dist); vec2 s = waves(pw.xz); float cw = max(dot(normalize(vec3(-s.x, 1., -s.y)), V), .02), Fw = .022+.978*pow(1.-cw, 5.); vec3 inn = c*exp(-path*vec3(9., 4.2, 3.6)); c = W+inn*(1.-Fw); vec4 cp = projectionMatrix*viewMatrix*vec4(mix(pw, cameraPosition, .0006), 1.); gl_FragDepth = cp.z/cp.w*.5+.5; }
  gl_FragColor = vec4(haze(c, dist), 1.);
#endif
}`.replace("uniform mat4 viewMatrix2, projMatrix2;","uniform mat4 projectionMatrix;")}),u=new rn,d=new ee(o,h(!1)),f=new ee(o,h(!0));return d.renderOrder=2,d.layers.set(Zr),f.layers.set(wn),d.frustumCulled=f.frustumCulled=!1,u.add(d,f),u.userData.update=(p,v,m)=>{for(let g=0;g<a;g++){let _=p[g],M=pi[g],y=g*8;l[y]=_.y,l[y+1]=_.sx,l[y+2]=_.sz,l[y+3]=_.sink,l[y+4]=M.x+_.dx,l[y+5]=M.z+_.dz}c.needsUpdate=!0,d.material.uniforms.uT.value=v,m&&(d.material.uniforms.uRing.value=m)},u}function Ag(){let i=Fs,t=[],e=[],n=[],s=i.length,r=0;for(let c=0;c<s;c++){let h=i[c],u=i[(c+1)%s];r+=h[0]*u[1]-u[0]*h[1]}for(let c=0;c<=s;c++){let h=i[c%s],u=i[(c+1)%s],d=i[(c+s-1)%s],f=u[1]-d[1],p=-(u[0]-d[0]),v=Math.hypot(f,p)*Math.sign(r);f/=v,p/=v;for(let[m,g]of[[.001,.05],[-.006,0],[-.05,0],[-.22,.02]])t.push(h[0]+f*g,m,h[1]+p*g),e.push(-f,m>0?1.5:.15,-p)}for(let c=0;c<s;c++)for(let h=0;h<3;h++){let u=c*4+h,d=u+4;n.push(u,d,u+1,u+1,d,d+1)}let a=new ye;a.setAttribute("position",new zt(new Float32Array(t),3)),a.setAttribute("normal",new zt(new Float32Array(e),3)),a.setIndex(n);let o=new ie({side:Ae,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Ee+"varying vec3 vP; varying vec3 vN; void main(){ float k = smoothstep(-.10, .0, vP.y); vec3 a = mix(vec3(.10,.26,.30), vec3(.52,.66,.70), k)*(.8+.4*h12(floor(vP.xz*22.))); vec3 c = a*amb(normalize(vN)); gl_FragColor = vec4(haze(c, length(vP-cameraPosition)), 1.); }"}),l=new ee(a,o);return l.layers.enable(wn),l}var Mg=`
uniform sampler2D tB, tN; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK;
vec3 block(vec3 p, vec3 l, vec3 n, float k, vec3 V, float ao){ vec3 b = texture2D(tB, l.xz*.9+l.y*.6+k*3.1).rgb, h = texture2D(tN, l.xz*1.6+l.y*1.1+k).rgb; vec3 nn = normalize(n+(h.rgb-.5)*vec3(.5,.2,.5)); float up = smoothstep(.45, .85, nn.y+(b.r-.5)*.8);
  vec3 ice = mix(vec3(.15,.33,.38), vec3(.46,.62,.68), smoothstep(.35, .68, b.r))*(.8+.5*b.g); ice += b.b*.25; float fr = pow(1.-max(dot(nn, V), 0.), 3.); vec3 c = mix(ice, vec3(.86,.875,.90)*(.93+.1*h.b), up)*amb(nn)*ao; c += (1.-up)*vec3(.006,.030,.036); c = mix(c, amb(reflect(-V, nn))*1.05, fr*.42*(1.-up*.8)); return c; }`;function Rg(i){let t=new rn,e={tB:{value:i.B},tN:{value:i.N},uMirror:vs},n=new ie({side:Ae,uniforms:e,vertexShader:"attribute float e; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; varying float vE; void main(){ vP = position; vN = normal; vL = position; vK = 0.; vE = e; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Ee+Mg+`uniform float uMirror; varying float vE; void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d, n = normalize(vN); if (n.y < 0.) n = -n; vec3 c;
      if (vE > .5){ vec3 b = texture2D(tB, vP.xz*.42).rgb, b2 = texture2D(tB, vP.xz*1.9).rgb, h = texture2D(tN, vP.xz*.9).rgb; float s = texture2D(tB, vP.xz*.13+.2).r; float dust = smoothstep(.52, .66, s+(b.r-.5)*.6); vec3 fr = vec3(.36,.43,.47)*(.62+.8*b2.g)+b2.b*.3; vec3 a = mix(fr, vec3(.86,.875,.90), dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.35); c = a*amb(nn); float F = .02+.42*pow(1.-max(dot(n, V), 0.), 4.); c = mix(c, skyCol(reflect(-V, n))*.62, F*(1.-dust)); }
      else c = block(vP, vP, n, 0., V, mix(.5, 1., smoothstep(-.02, .22, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }`}),s=f=>{let m=[],g=[],_=[],M=f.ramp||f.w,y=f.len,b=(L,k)=>{let z=_g(L*6+f.s,k*5)-.5;return S(f.s-y+L,f.d+k)},S=(L,k)=>ve(L,k),x=(L,k)=>(_g(L*3.1+k,k*7.7)-.5)*.22,E=[],R=[];for(let L=0;L<=22;L++)for(let k=0;k<=22;k++){let z=k/22,H=L/22-.5,Y=z*y,X=H*M*.985;k===22&&(Y+=x(H*5,1)*.5-.02),L===0&&(X+=Math.abs(x(z*6,3))*.5),L===22&&(X-=Math.abs(x(z*6,5))*.5);let st=Qa(f.s-y+Math.min(Y,y-.002),f.d+X),q=st?st.h:0,B=S(f.s-y+Y,f.d+X);m.push(B.x,q+.002,B.z),g.push(1)}for(let L=0;L<22;L++)for(let k=0;k<22;k++){let z=L*23+k,H=z+22+1;_.push(z,z+1,H,H,z+1,H+1)}let T=[];for(let L=0;L<=22;L++)T.push(L);for(let L=1;L<=22;L++)T.push(L*23+22);for(let L=21;L>=0;L--)T.push(506+L);for(let L=21;L>0;L--)T.push(L*23);let I=m.length/3,P=[0,0];for(let L of T)P[0]+=m[L*3]/T.length,P[1]+=m[L*3+2]/T.length;for(let L of T){let k=m[L*3],z=m[L*3+1],H=m[L*3+2];m.push(k,z,H,P[0]+(k-P[0])*.985,Math.max(-.02,z-.1-.03*Wd(L,2)),P[1]+(H-P[1])*.985,P[0]+(k-P[0])*.9,-.02,P[1]+(H-P[1])*.9),g.push(0,0,0)}let A=T.length;for(let L=0;L<A;L++){let k=I+L*3,z=I+(L+1)%A*3;_.push(k,k+1,z,z,k+1,z+1,k+1,k+2,z+1,z+1,k+2,z+2)}let D=new ye;if(D.setAttribute("position",new zt(new Float32Array(m),3)),D.setAttribute("e",new zt(new Float32Array(g),1)),D.setIndex(_),D.computeVertexNormals(),D.attributes.normal.array[370]<0){let L=D.index.array;for(let k=0;k<L.length;k+=3){let z=L[k];L[k]=L[k+1],L[k+1]=z}D.computeVertexNormals()}let U=new ee(D,n);U.layers.enable(wn),t.add(U)};s(Ge),s(hn);let r=[1,2,3].map(f=>{let p=mu(f*17),v=[];for(let m=0;m<9;m++)v.push(new V((p()-.5)*1.1,(p()-.5)*.62,(p()-.5)*.95));for(let[m,g,_]of[[-.5,-.3,-.42],[.5,-.3,-.42],[.5,-.3,.42],[-.5,-.3,.42],[-.46,.3,-.4],[.44,.27,-.38],[.48,.3,.36],[-.42,.24,.4]])v.push(new V(m+(p()-.5)*.22,g+(p()-.5)*.1,_+(p()-.5)*.22));return bS(v)}),a=r.map(()=>[]),o=mu(23),l=(f,p,v,m,g=.6)=>{let _=ve(f,p);a[Math.floor(o()*3)].push([_.x,v,_.z,m*(.7+.6*o()),m*(.55+.5*o()),m*(.7+.6*o()),(o()-.5)*g*2,o()*6.283,(o()-.5)*g*2])};for(let f=0;f<330;f++){let p=(o()-.5)*9,v=Ge.s+(o()-.5)*.95-.35-.3*Math.sin(p*1.7),m=Qa(v,p);m&&m.k===2&&m.h>.02&&l(v,p,m.h*(.35+.55*o()),.09+.17*o()**2)}for(let f of[Ge,hn]){let p=f.ramp||f.w,v=f===Ge?.36:.2;for(let m=0;m<(f===Ge?95:46);m++){let g=f.d+(o()-.5)*p*.98;l(f.s+.08+.42*o()**1.5,g,.02+v*.42*o(),.08+v*.42*o())}for(let m=0;m<34;m++){let g=o()*f.len,_=o()<.5?-1:1;l(f.s-f.len+g,f.d+_*(p/2+.02+.14*o()),.01+.1*g*o(),.05+.05*g)}}for(let f=0;f<60;f++){let p=Ge.s+(o()-.5)*5,v=(o()-.5)*9.4;l(p,v,.008,.02+.035*o(),1.5)}let c=new ie({uniforms:e,vertexShader:"varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*(normal/vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); vL = position; vK = fract(instanceMatrix[3].x*7.31); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Ee+Mg+"void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d; vec3 c = block(vP, vL*.35, normalize(vN), vK, V, mix(.50, 1., smoothstep(-.02, .20, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }"}),h=new de,u=new Wn,d=new Mi;return a.forEach((f,p)=>{let v=new er(r[p],c,f.length);f.forEach((m,g)=>{d.set(m[6],m[7],m[8]),u.setFromEuler(d),h.compose(new V(m[0],m[1],m[2]),u,new V(m[3],m[4],m[5])),v.setMatrixAt(g,h)}),v.frustumCulled=!1,v.layers.enable(wn),t.add(v)}),t}function bS(i){let t=i.length,e=[],n=new V,s=new V,r=new V;for(let o=0;o<t;o++)for(let l=0;l<t;l++)for(let c=0;c<t;c++){if(o===l||l===c||o===c||o>l||o>c||(n.subVectors(i[l],i[o]),s.subVectors(i[c],i[o]),r.crossVectors(n,s),r.lengthSq()<1e-8))continue;let h=!0;for(let u=0;u<t&&h;u++)u!==o&&u!==l&&u!==c&&n.subVectors(i[u],i[o]).dot(r)>1e-7&&(h=!1);h&&e.push(i[o].x,i[o].y,i[o].z,i[l].x,i[l].y,i[l].z,i[c].x,i[c].y,i[c].z)}let a=new ye;return a.setAttribute("position",new zt(new Float32Array(e),3)),a.computeVertexNormals(),a}function Cg(i){let t=mu(91),e=au,n=[];for(let h=0;h<2600&&n.length<420;h++){let u=e[0]+t()*(e[2]-e[0]),d=e[1]+t()*(e[3]-e[1]);!wi(u,d)||to(u,d)>=0||n.push([u,d,.018+.05*t()**2,t()*6.28,t()])}let s=new Dr(1,.92,.5,6,1),r=new Float32Array(n.length*4),a=new Float32Array(n.length);n.forEach((h,u)=>{r.set([h[0],h[1],h[2],h[3]],u*4),a[u]=h[4]});let o=new si;o.index=s.index,o.setAttribute("position",s.attributes.position),o.setAttribute("normal",s.attributes.normal),o.setAttribute("a",new ln(r,4)),o.setAttribute("c",new ln(a,1)),o.instanceCount=n.length;let l=new ie({uniforms:{uT:{value:0}},vertexShader:`attribute vec4 a; attribute float c; uniform float uT; varying vec3 vP; varying vec3 vN; varying float vC; void main(){ float s = sin(a.w), k = cos(a.w); vec3 p = position*vec3(a.z*(1.+.5*c), a.z*.55, a.z); p.xz = mat2(k, s, -s, k)*p.xz; vec2 d = .02*vec2(sin(uT*.35+a.w*3.), cos(uT*.29+a.w*5.)); vec3 w = vec3(a.x+d.x, ${(On+.001).toFixed(3)}+p.y*.8+.0025*sin(uT*1.4+a.w*9.), a.y+d.y)+vec3(p.x, 0., p.z); vP = w; vN = normal; vC = c; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,fragmentShader:Ee+"varying vec3 vP; varying vec3 vN; varying float vC; void main(){ vec3 a = mix(vec3(.34,.47,.52), vec3(.80,.84,.88), vC); gl_FragColor = vec4(haze(a*amb(normalize(vN)), length(vP-cameraPosition)), 1.); }"}),c=new ee(o,l);return c.frustumCulled=!1,c.renderOrder=2,c}function Ig(i=12e3){let t=new Float32Array(i*4*3),e=new Float32Array(i*4*3),n=new Uint32Array(i*6);for(let d=0;d<i;d++){let f=d*4;n.set([f,f+2,f+1,f+1,f+2,f+3],d*6)}let s=new ye,r=new zt(t,3),a=new zt(e,3);r.setUsage(Oi),a.setUsage(Oi),s.setAttribute("position",r),s.setAttribute("u",a),s.setIndex(new zt(n,1));let o=new ie({transparent:!0,depthWrite:!1,side:Ae,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec3 u; varying vec3 vU; varying vec3 vP; void main(){ vU = u; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Ee+"varying vec3 vU; varying vec3 vP; void main(){ float x = vU.x; vec2 fw = vec2(max(fwidth(vU.x), .001), max(fwidth(vU.y), .001)); float a = 0., w = 0.; for (int i = 0; i < 7; i++){ float k = h12(vec2(float(i), 3.1)), c = (float(i)+.25+.5*k)/7.; float r = h12(vec2(floor(vU.y*9.+k*5.), float(i))); float l = 1.-smoothstep(.028+.02*k, .028+.02*k+fw.x, abs(x-c)); a += l*(.45+.75*r); } a = mix(a, .38, smoothstep(.10, .35, fw.x)); float e = smoothstep(0., .08, x)*smoothstep(1., .92, x); float d = length(vP-cameraPosition); a = clamp(a*e*vU.z, 0., .85); if (a < .01) discard; gl_FragColor = vec4(haze(vec3(.74,.80,.85)*AMB_UP, d), a); }"}),l=new ee(s,o);l.frustumCulled=!1,l.renderOrder=1;let c=0,h=5200,u={};return s.setDrawRange(0,h*6),l.userData.sinir=d=>{h=Math.min(i,d),s.setDrawRange(0,h*6)},l.userData.add=(d,f,p,v,m,g,_,M)=>{let y=u[d];if(!y){u[d]={x:f,y:p,z:v,dx:m,dz:g,a:M,v:0};return}let b=Math.hypot(f-y.x,v-y.z);if(b<.055)return;if(b>.6){u[d]={x:f,y:p,z:v,dx:m,dz:g,a:M,v:0};return}let S=(f-y.x)/b,x=(v-y.z)/b,E=Math.abs(S*g-x*m),R=(_*(1-E)+.13*E)/2,T=c%h;c++;let I=y.v+b,P=y.px!==void 0?[y.px,y.pz]:[x,-S],A=[x,-S];t.set([y.x+P[0]*R,y.y,y.z+P[1]*R,y.x-P[0]*R,y.y,y.z-P[1]*R,f+A[0]*R,p,v+A[1]*R,f-A[0]*R,p,v-A[1]*R],T*12),e.set([0,y.v,y.a,1,y.v,y.a,0,I,M,1,I,M],T*12),r.addUpdateRange(T*12,12),a.addUpdateRange(T*12,12),r.needsUpdate=!0,a.needsUpdate=!0,u[d]={x:f,y:p,z:v,dx:m,dz:g,a:M,v:I,px:A[0],pz:A[1]}},l.userData.cut=d=>{delete u[d]},l.userData.clear=()=>{t.fill(0),e.fill(0),r.needsUpdate=a.needsUpdate=!0,c=0;for(let d in u)delete u[d]},l}function Pg(){let i=[],t=[],e=[],n=mu(3),s=(u,d,f)=>{let p=ve(u,d),v=i.length/3,m=.58+.1*n(),g=(n()-.5)*.05,_=(n()-.5)*.05,M=.009,y=p.tx,b=p.tz;for(let[R,T]of[[0,0],[m,1]])for(let[I,P]of[[M,0],[-M*.5,M*.87],[-M*.5,-M*.87]])i.push(p.x+I+g*T,R,p.z+P+_*T),t.push(.05,.05,.055);e.push(v,v+3,v+1,v+1,v+3,v+4,v+1,v+4,v+2,v+2,v+4,v+5,v+2,v+5,v,v,v+5,v+3);let S=i.length/3,x=p.x+g,E=p.z+_;i.push(x,m,E,x,m-.13,E,x-y*.22,m-.065,E-b*.22);for(let R=0;R<3;R++)t.push(...f);e.push(S,S+1,S+2)},r=Ge,a=[1.5,.34,.04],o=[1.5,.34,.04];for(let u of[-1,1]){s(r.s-r.len-.1,r.d+u*(r.ramp/2+.22),a),s(r.s-r.len-5,r.d+u*(r.ramp/2+.22),a),s(hn.s-hn.len-.1,hn.d+u*(hn.w/2+.2),a);for(let d of[-1.2,-9])s(Se.s0+d,u*(bg-.25),o);s(Se.s1+1,u*(bg-.25),o)}let l=new ye;l.setAttribute("position",new zt(new Float32Array(i),3)),l.setAttribute("color",new zt(new Float32Array(t),3)),l.setIndex(e);let c=new ie({side:Ae,vertexColors:!0,vertexShader:"varying vec3 vC; varying vec3 vP; void main(){ vC = color; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Ee+"varying vec3 vC; varying vec3 vP; void main(){ gl_FragColor = vec4(haze(vC*(AMB_UP*.6+AMB_SD*.5), length(vP-cameraPosition)), 1.); }"}),h=new ee(l,c);return h.layers.enable(wn),h.frustumCulled=!1,h}var bg=gn;var $d={};zp($d,{direkGolgesi:()=>GS,kur:()=>HS,yukle:()=>BS});function Lg(i,t,e,n,s){let r=t*e,a=new Int32Array(r),o=new Float32Array(r);for(let l=0,c=0;l<e;l++)for(let h=0;h<t;h++,c++){let u=i[c]|i[r+c]<<8,d=u>>1^-(u&1);a[c]=d+(h?a[c-1]:0)+(l?a[c-t]:0)-(h&&l?a[c-t-1]:0),o[c]=n+a[c]*s}return o}var dr={gor:null,sur:null,tur:null},Ug=(i,t,e,n,s,r)=>{let a=Math.min(t-1.001,Math.max(0,(s-oe.x0)/n-.5)),o=Math.min(e-1.001,Math.max(0,(r-oe.z0)/n-.5)),l=a|0,c=o|0,h=a-l,u=o-c,d=c*t+l;return(i[d]*(1-h)+i[d+1]*h)*(1-u)+(i[d+t]*(1-h)+i[d+t+1]*h)*u},ES=oe.x0+oe.nx*oe.h,TS=oe.z0+oe.nz*oe.h,kg=(i,t,e)=>{let n=Math.min(i-oe.x0,ES-i,t-oe.z0,TS-t);if(n>=5)return e(i,t);let s=ja(n/5,0,1),r=1-s*s*(3-2*s),a=.55*Math.sin(i*.061+1.3)*Math.sin(t*.053+.4)+.3*Math.sin(i*.13-t*.09)+.16*Math.sin(i*.21+t*.27+2);return e(i,t)*(1-r)+a*r};function Fg(i,t,e){dr.gor=Lg(i,oe.nx,oe.nz,oe.lo,oe.k),dr.sur=Lg(t,oe.nx/2,oe.nz/2,oe.lo2,oe.k2),dr.tur=e}var wS=(i,t)=>Ug(dr.gor,oe.nx,oe.nz,oe.h,i,t),AS=(i,t)=>Ug(dr.sur,oe.nx/2,oe.nz/2,oe.h*2,i,t),zg=(i,t)=>kg(i,t,wS),$r=(i,t)=>kg(i,t,AS),Dg=oe.nx/4,Ng=oe.h*4,RS=(i,t)=>{let e=Math.floor((i-oe.x0)/Ng),n=Math.floor((t-oe.z0)/Ng);return e<0||n<0||e>=Dg||n>=oe.nz/4?1:dr.tur[n*Dg+e]},CS=[.62,.57,.47,.74],IS=[.03,.085,.66,.014],PS=[1,2,2,4];function Bg(i,t,e,n){let s=$r(i,t),r=RS(i,t),a=.05,o=ja(($r(i+a,t)-$r(i-a,t))/(2*a),-1.2,1.2),l=ja(($r(i,t+a)-$r(i,t-a))/(2*a),-1.2,1.2),c=1/Math.hypot(o,1,l);return n.h=s,n.nx=-o*c,n.ny=c,n.nz=-l*c,n.t=PS[r],n.mu=CS[r],n.rr=IS[r],n.f=-1,n.yum=r===2?1:0,n}var xs=i=>{let t=String(+(+i).toFixed(5));return/[.e]/.test(t)?t:t+"."},Jr=430,vu=oe.nx*oe.h,xu=oe.nz*oe.h;function LS(i){let t=new ie({side:_n,depthWrite:!1,uniforms:{...un,tU:{value:i}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }",fragmentShader:Ee+`uniform sampler2D tU; varying vec3 vD; void main(){ vec3 d = normalize(vD), o = cameraPosition; float b = dot(o.xz, d.xz), a = dot(d.xz, d.xz), t = (-b+sqrt(max(b*b-a*(dot(o.xz, o.xz)-${xs(Jr*Jr)}), 0.)))/max(a, 1e-6); vec3 c = skyCol(d); vec2 q = o.xz+d.xz*t; float e = degrees(atan((o.y+d.y*t)/${xs(Jr)})), v = (${xs(lu[1])}-e)/${xs(lu[1]-lu[0])};
      if (v > 0. && v < 1.05){ float u = atan(q.x, -q.y)/6.2831853, u2 = fract(u+.5)-.5; vec2 dx = vec2(dFdx(u), dFdx(v)), dy = vec2(dFdy(u), dFdy(v)); float w2 = fract(u); dx.x = abs(dx.x) > .5 ? dFdx(w2) : dx.x; dy.x = abs(dy.x) > .5 ? dFdy(w2) : dy.x; vec4 s = textureGrad(tU, vec2(u, min(v, .995)), dx, dy); vec3 l = mix(s.rgb/12.92, pow((s.rgb+.055)/1.055, vec3(2.4)), step(.04045, s.rgb)); c = mix(c, ters(l), s.a); } gl_FragColor = vec4(c, 1.); }`}),e=new ee(new kr(100,48,32),t);return e.frustumCulled=!1,e.renderOrder=50,e}var Og=`
uniform sampler2D tN, tK, tA; uniform vec3 uKum[64]; varying vec3 vP;
// uzaktaki d\xFCzl\xFC\u011F\xFCn hafif dalgalar\u0131: yak\u0131n haritan\u0131n bitti\u011Fi yerde ba\u015Flar
float uzakK(vec2 p){ vec2 a = min(p-uZemK.xy, uZemK.xy+1./uZemK.zw-p); return 1.-smoothstep(0., 5., min(a.x, a.y)); }
float uzakY(vec2 p){ return .55*sin(p.x*.061+1.3)*sin(p.y*.053+.4)+.30*sin(p.x*.13-p.y*.09)+.16*sin(p.x*.21+p.y*.27+2.); }`;function DS(i,t){let e=t?130:210,n=t?150:250,s=new Float32Array((e+1)*(n+1)*3),r=new Uint32Array(e*n*6),a=0;for(let d=0;d<=e;d++)for(let f=0;f<=n;f++)s[a++]=f/n*2-1,s[a++]=d/e,s[a++]=0;a=0;for(let d=0;d<e;d++)for(let f=0;f<n;f++){let p=d*(n+1)+f;r[a++]=p,r[a++]=p+n+1,r[a++]=p+1,r[a++]=p+1,r[a++]=p+n+1,r[a++]=p+n+2}let o=new ye;o.setAttribute("position",new zt(s,3)),o.setIndex(new zt(r,1));let l=$0.map(d=>new V(...d)),c={...un,tN:{value:i.egim},tK:{value:i.kum},tA:{value:i.ust},uKum:{value:l},uYon:{value:new ae(0,0,0,1)},...i.arac},h=new ie({uniforms:c,side:Ae,vertexShader:Ee+Og+`uniform vec4 uYon; void main(){ float r = .10*exp(position.y*${xs(Math.log(Jr*1.02/.1))}), a = position.x*abs(position.x)*.35+position.x*1.13; vec2 d = uYon.zw*cos(a)+vec2(-uYon.w, uYon.z)*sin(a), p = uYon.xy+d*r; vec2 u = (p-uZemK.xy)*uZemK.zw; float l = log2(max(r*${xs(Math.log(Jr*1.02/.1)/e)}/${xs(oe.h)}, 1.)), w = uzakK(p), h = textureLod(uYuk, clamp(u, 0., 1.), l).r*(1.-w)+uzakY(p)*w; h -= .6*smoothstep(330., ${xs(Jr)}, r); vP = vec3(p.x, h, p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`,fragmentShader:Ee+Og+NS+`
void main(){
  vec2 p = vP.xz, u = (p-uZemK.xy)*uZemK.zw; float r = length(cameraPosition-vP), w = uzakK(p); vec3 V = (cameraPosition-vP)/r; vec2 uc = clamp(u, .001, .999);
  vec3 z = mix(texture2D(uZem, uc).rgb, vec3(1., .96, .5), w); vec2 s = (texture2D(tN, uc).rg-.5)*${xs(2*Gg)}*(1.-w); float kaya = (1.-smoothstep(.02, .06, z.b))*(1.-w);
  // d\xF6\u015Feme: \xFC\xE7 \xF6l\xE7ek, birbirine g\xF6re d\xF6n\xFCk; uzakla\u015Ft\u0131k\xE7a kaybolur
  vec3 k1 = texture2D(tK, p/1.6).rgb, k2 = texture2D(tK, mat2(.829,.559,-.559,.829)*p/.53+.37).rgb, k3 = texture2D(tK, mat2(.5,.866,-.866,.5)*p/5.7+.11).rgb; float y1 = smoothstep(26., 4., r), y2 = smoothstep(5., 1.2, r), y3 = smoothstep(120., 20., r);
  vec2 e = s+(k1.rg-.5)*1.6*y1*.95+(mat2(.829,-.559,.559,.829)*(k2.rg-.5))*1.1*y2+(mat2(.5,-.866,.866,.5)*(k3.rg-.5))*.55*y3;
  float gun = z.r, ao = z.g, ton = clamp(z.b+(k3.b-.5)*.55*y3+(k1.b-.5)*.5, 0., 1.); vec3 alb = mix(vec3(.545,.252,.110), vec3(.690,.392,.216), ton); alb *= .90+.34*(k2.b-.5)*y2+.10*(k1.b-.5)*2.*y1+.05;
  if (kaya > .01){ vec3 t = texture2D(tA, p/2.1).rgb; t *= t*4.; float l = dot(t, vec3(.33)); vec3 kr = ${gu(Dl.ust)}*1.18*mix(vec3(l), t, .8); float h = l*.0045; vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 g = vec2(dFdx(h), dFdy(h)); float det = dx.x*dy.z-dx.z*dy.x; vec2 eg = abs(det) > 1e-9 ? vec2(g.x*dy.z-g.y*dx.z, -g.x*dy.x+g.y*dx.x)/det : vec2(0.); eg = clamp(eg, -.45, .45)*smoothstep(6., 1.5, r); float kx = kaya*(1.-.55*smoothstep(.42, .75, k3.b+.25*(k1.b-.5))); alb = mix(alb, kr, kx); e = mix(e, s*.8+eg, kx); }
  vec3 n = normalize(vec3(-e.x, 1., -e.y)); float nl = dot(n, SUN), nv = max(dot(n, V), .05), cs = carShade(p); vec3 c = vec3(0.);
  if (nl > 0.){ float q = dot(SUN, V)-nl*nv, t = q > 0. ? 1./max(nl, nv) : 1.; c = GUN*nl*(.80+.34*q*t)*gun*golgeArac(vP+vec3(0., .004, 0.)); }       // p\xFCr\xFCzl\xFC y\xFCzey (Oren\u2013Nayar): g\xFCne\u015F arkandayken kum parlar, kar\u015F\u0131ndayken yat\u0131\u015F\u0131r
  // tek tek parlayan taneler
  if (r < 4. && nl > 0. && kaya < .5){ vec2 i = floor(p*620.); float q = h12(i); if (q > .994){ vec3 tn = normalize(vec3(h12(i+3.1)-.5, .55, h12(i+7.7)-.5)); c += GUN*gun*2.2*pow(max(dot(normalize(SUN+V), tn), 0.), 90.)*smoothstep(4., 1., r); } }
  vec3 ort = amb(n)*ao*cs+vec3(.34,.17,.08)*(1.-ao)*.55*gun; c = alb*(c+ort);
  // ufka do\u011Fru kum, foto\u011Fraftaki yere kar\u0131\u015F\u0131r
  float az = atan(p.x, -p.y)/6.2831853; az = fract(az)*64.; int i0 = int(az)%64, i1 = (i0+1)%64; vec3 uk = ters(mix(uKum[i0], uKum[i1], fract(az))*(.93+.14*(k3.b-.5)+.10*(z.b-.5))); c = mix(c, uk*(.80+.35*smoothstep(0., .8, nl)), smoothstep(45., 260., r)*.92);
  gl_FragColor = vec4(c, 1.);
}`}),u=new ee(o,h);return u.frustumCulled=!1,u.renderOrder=10,u.userData.yon=(d,f,p)=>{c.uYon.value.set(d.x-f*.25,d.z-p*.25,f,p)},u}var gu=i=>`vec3(${i.map(xs).join(",")})`,Gg=1.25,NS=`
uniform highp sampler2DArray uGolge; uniform vec4 uCarA[4]; uniform vec4 uCarB[4]; uniform int uCars;
float carShade(vec2 p){ float s = 1.; for (int i = 0; i < 4; i++){ if (i >= uCars) break; vec4 a = uCarA[i], b = uCarB[i]; vec2 d = p-a.xy; if (dot(d, d) > 1.6) continue; vec2 l = vec2(dot(d, vec2(b.y, -b.x)), dot(d, b.xy)); float h = max(a.z, 0.);
  vec2 q = l/(vec2(.84, 1.04)*(1.+h*1.5)), k = smoothstep(.5, .40, abs(q)); float S = textureLod(uGolge, vec3(q+.5, b.z), clamp(log2(1.+h*34.), 0., 4.5)).r; s *= mix(1., .06+.94*S, k.x*k.y*a.w*exp(-h*1.7)); } return s; }`,Yd=i=>i>>1^-(i&1);function US(i){let t=new DataView(i.buffer,i.byteOffset,4).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(i.subarray(4,4+t))),n=4+t;return{H:e,al:s=>i.subarray(n+e[s].o,n+e[s].o+e[s].n)}}function Kd(i,t){let e=i.H[t],n=i.al(t),s=e.v,r=new Float32Array(s*3),a=new Int8Array(s*2),o=new Uint8Array(s*e.ek),l=s<65536?new Uint16Array(e.f*3):new Uint32Array(e.f*3),c=0;for(let d=0;d<3;d++){let f=0;for(let p=0;p<s;p++)f=f+Yd(n[c+p]|n[c+s+p]<<8)&65535,r[p*3+d]=e.lo[d]+f*e.k;c+=2*s}for(let d=0;d<2;d++){let f=0;for(let p=0;p<s;p++)f=f+Yd(n[c+p])<<24>>24,a[p*2+d]=f;c+=s}for(let d=0;d<e.ek;d++){let f=0;for(let p=0;p<s;p++)f=f+Yd(n[c+p])&255,o[p*e.ek+d]=f;c+=s}let h=0;for(let d=0;d<l.length;d++){let f=0,p=0,v;do v=n[c++],f|=(v&127)<<p,p+=7;while(v&128);l[d]=h-f,f||h++}let u=new ye;return u.setAttribute("position",new zt(r,3)),u.setAttribute("nr",new zt(a,2,!0)),u.setAttribute("ek",new zt(o,e.ek,!0)),u.setIndex(new zt(l,1)),u}var yu=(i,t)=>{let e=i.al(t).slice();return new Int16Array(e.buffer,0,e.length/2)},Zd=`vec3 okt(vec2 e){ vec3 n = vec3(e.x, 1.-abs(e.x)-abs(e.y), e.y); if (n.y < 0.) n.xz = (1.-abs(n.zx))*vec2(n.x >= 0. ? 1. : -1., n.z >= 0. ? 1. : -1.); return normalize(n); }
`,Hg=`uniform sampler2D tA, tY; varying vec3 vP, vN; varying vec4 vE; varying vec3 vQ;
void main(){ vec3 n = normalize(vN), a = abs(n); float r = length(cameraPosition-vP); vec3 q = vQ; float us = smoothstep(.55, .85, n.y+.10*(texture2D(tA, q.xz/7.).g-.5)); vec2 y = a.x > a.z ? vec2(q.z, -q.y) : vec2(q.x, -q.y); float kx = smoothstep(.45, .55, a.x/(a.x+a.z+1e-4));
  vec3 s1 = texture2D(tY, vec2(q.z, -q.y)/2.9).rgb, s2 = texture2D(tY, vec2(q.x, -q.y)/2.9+.43).rgb, t2 = texture2D(tA, q.xz/2.3).rgb, s = mix(s2, s1, kx), b3 = texture2D(tA, vec2(q.x+q.z, q.y*1.6)/9.).rgb; s *= s*4.; t2 *= t2*4.; float ls = dot(s, vec3(.33)), lt = dot(t2, vec3(.33));
  // alt katmanlar koyu k\u0131z\u0131l, \xFCstler a\xE7\u0131k; yatay ku\u015Faklar
  float kat = sin(q.y*5.3+1.2*sin(q.x*.31+q.z*.27))*.5+.5, k2 = sin(q.y*13.+2.*sin(q.x*.7)+q.z*.4)*.5+.5; vec3 yan = mix(${gu(Dl.yan)}*.80, ${gu(Dl.ust)}*1.05, clamp(.62-.16*q.y+.34*(kat-.5)+.22*(k2-.5)+.5*(b3.g-.5), 0., 1.));
  vec3 alb = mix(yan*mix(vec3(ls), s, .35), ${gu(Dl.ust)}*1.12*mix(vec3(lt), t2, .8), us); float l = mix(ls, lt, us); alb *= .92+vE.z*.16;
  { float h = l*.016*smoothstep(14., 3., r); vec3 dx = dFdx(vP), dy = dFdy(vP), r1 = cross(dy, n), r2 = cross(n, dx); float D = dot(dx, r1); n = normalize(abs(D)*n-sign(D)*(dFdx(h)*r1+dFdy(h)*r2)); }
  float nl = max(dot(n, SUN), 0.), ao = vE.y; vec3 c = GUN*nl*vE.x, ort = amb(n)*ao+vec3(.30,.165,.09)*(1.-n.y*.5)*ao*.35+vec3(.20,.10,.05)*(1.-ao)*.5;
  // dipte r\xFCzg\xE2r\u0131n y\u0131\u011Fd\u0131\u011F\u0131 kum
  float kum = smoothstep(.16, .0, vP.y-vE.w)*smoothstep(.35, .8, normalize(vN).y)+smoothstep(.93, .985, normalize(vN).y)*smoothstep(.35, .6, b3.r)*.55; alb = mix(alb, vec3(.64,.36,.19), clamp(kum, 0., 1.)*.85); gl_FragColor = vec4(haze(alb*(c+ort), r), 1.); }`;function kS(i,t){let e=new rn,n={...un,tA:{value:t.ust},tY:{value:t.yan}},s=new ie({uniforms:n,vertexShader:Zd+"attribute vec2 nr; attribute vec2 ek; varying vec3 vP, vN, vQ; varying vec4 vE; void main(){ vP = vQ = position; vN = okt(nr); vE = vec4(ek, .5, 0.); gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Ee+Hg});for(let l in i.H)if(i.H[l].f&&!/^(tas|kesek)\d/.test(l)){let c=Kd(i,l);c.computeBoundingSphere(),e.add(new ee(c,s))}let r=yu(i,"taslar"),a=i.H.taslar.s,o=new ie({uniforms:n,vertexShader:Zd+"attribute vec2 nr; attribute vec2 ek; attribute vec4 iA, iB; varying vec3 vP, vN, vQ; varying vec4 vE; void main(){ float c = cos(iA.w), s = sin(iA.w); vec3 p = position*iB.x*vec3(1., iB.y, 1.), n = okt(nr); n.y /= iB.y; n = normalize(n); vec3 w = vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c); vP = w+iA.xyz; vN = vec3(n.x*c+n.z*s, n.y, -n.x*s+n.z*c); vQ = w*1.3+iA.xyz*3.1; vE = vec4(iB.z, ek.y, iB.w, iA.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }",fragmentShader:Ee+Hg});for(let l=0;l<3;l++){let c=[],h=[];for(let p=0;p<a;p++){let v=r.subarray(p*8,p*8+8);Math.round(v[5]/5e3)===l&&(c.push(v[0]/500,v[1]/500,v[2]/500,v[3]/5e3),h.push(v[4]/5e3,v[6]/5e3,v[7]/5e3,p*.37%1))}let u=Kd(i,"tas"+l),d=new si;d.index=u.index;for(let p in u.attributes)d.setAttribute(p,u.attributes[p]);d.setAttribute("iA",new ln(new Float32Array(c),4)),d.setAttribute("iB",new ln(new Float32Array(h),4)),d.instanceCount=c.length/4;let f=new ee(d,o);f.frustumCulled=!1,e.add(f)}return e}var ao=class{constructor(t,e,n){this.A=new ln(new Float32Array(n*4),4),this.B=new ln(new Float32Array(n*4),4);for(let r of[this.A,this.B])r.setUsage(Oi);let s=new si;s.index=t.index;for(let r in t.attributes)s.setAttribute(r,t.attributes[r]);s.setAttribute("iA",this.A),s.setAttribute("iB",this.B),s.instanceCount=0,this.g=s,this.max=n,this.o=new ee(s,e),this.o.frustumCulled=!1,this.n=0}bas(){this.n=0}ekle(t,e){this.n>=this.max||(this.A.array.set(t,this.n*4),this.B.array.set(e,this.n*4),this.n++)}bit(){this.g.instanceCount=this.n;for(let t of[this.A,this.B])t.clearUpdateRanges(),t.addUpdateRange(0,Math.max(1,this.n)*4),t.needsUpdate=!0}};function FS(i,t,e){let n=yu(i,"kesekler"),s=i.H.kesekler.s,r=e?7:13,a=new ie({uniforms:{...un,tK:{value:t.kum}},vertexShader:Zd+"attribute vec2 nr; attribute vec2 ek; attribute vec4 iA, iB; varying vec3 vP, vN; varying vec4 vE; void main(){ float c = cos(iA.w), s = sin(iA.w); vec3 b = vec3(1.+.34*sin(iA.w*7.), .80+.24*sin(iA.w*13.), 1.-.20*sin(iA.w*5.)), p = position*iB.x*b, n = normalize(okt(nr)/b); vP = vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c)+iA.xyz; vN = vec3(n.x*c+n.z*s, n.y, -n.x*s+n.z*c); vE = vec4(iB.y, ek.y, iB.z, 0.); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }",fragmentShader:Ee+"uniform sampler2D tK; varying vec3 vP, vN; varying vec4 vE; void main(){ vec3 n = normalize(vN), fn = cross(dFdx(vP), dFdy(vP)); fn = normalize(dot(fn, n) < 0. ? -fn : fn); vec3 k = texture2D(tK, (vP.xz+vP.y*vec2(.7, -.6))*3.1).rgb-.5, k2 = texture2D(tK, (vP.zx-vP.y*vec2(.8, .5))*9.7).rgb-.5; n = normalize(mix(n, fn, .40)+vec3(k.r, k.b*.5, k.g)*1.5+vec3(k2.r, 0., k2.g)*.9); vec3 alb = vec3(.475,.226,.104)*vE.z*(1.+k.b*.9+k2.b*.6); float nl = max(dot(n, SUN), 0.); vec3 c = GUN*nl*vE.x*golgeArac(vP)+amb(n)*vE.y; gl_FragColor = vec4(haze(alb*c*mix(.55, 1., vE.y), length(cameraPosition-vP)), 1.); }"}),o=[0,1,2].map(f=>new ao(Kd(i,"kesek"+f),a,e?500:1700)),l=new rn,c=new Map;o.forEach(f=>l.add(f.o));for(let f=0;f<s;f++){let p=(Math.floor(n[f*8]/500/4)+64)*256+Math.floor(n[f*8+2]/500/4)+64;c.has(p)||c.set(p,[]),c.get(p).push(f)}let h=1e9,u=1e9,d=0;return l.userData.yenile=(f,p,v)=>{if(!(Math.hypot(f.x-h,f.z-u)<.8&&p*Math.sin(d)+v*Math.cos(d)>.97)){h=f.x,u=f.z,d=Math.atan2(p,v),o.forEach(m=>m.bas());for(let m=Math.floor((h-r)/4);m<=(h+r)/4;m++)for(let g=Math.floor((u-r)/4);g<=(u+r)/4;g++){let _=c.get((m+64)*256+g+64);if(_)for(let M of _){let y=M*8,b=n[y]/500,S=n[y+2]/500,x=b-h,E=S-u,R=x*x+E*E,T=n[y+4]/5e3;R>r*r||T*260<Math.sqrt(R)||x*p+E*v<-1.2||o[Math.round(n[y+5]/5e3)].ekle([b,n[y+1]/500,S,n[y+3]/5e3],[T,n[y+7]/5e3,n[y+6]/5e3,0])}}o.forEach(m=>m.bit())}},l}function zS(i,t,e){let n=new ie({uniforms:{...un,uPx:{value:1}},side:Ae,transparent:!1,alphaToCoverage:!0,vertexShader:`attribute vec3 p1; attribute vec4 w; attribute vec4 iA, iB; uniform float uPx; varying vec3 vP; varying vec4 vE; varying float vO;
    void main(){ float c = cos(iA.w), s = sin(iA.w); mat3 R = mat3(c, 0., -s, 0., 1., 0., s, 0., c); vec3 a = R*(position*iB.x)+iA.xyz, b = R*(p1*iB.x)+iA.xyz, m = mix(a, b, w.x), ax = normalize(b-a), V = normalize(cameraPosition-m), yan = normalize(cross(ax, V)); float u = length(cameraPosition-m), kal = mix(w.z, abs(w.w), w.x)*iB.x*.0005, px = u*uPx, k = max(kal, px*.55); vO = clamp(kal/k, 0., 1.); vP = m+yan*w.y*k; float ton = step(0., w.w); vE = vec4(iB.y, .45+.55*smoothstep(.0, .5, (m.y-iA.y)/iB.x), fract(w.w*7.31+w.z*3.7), iB.z); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`,fragmentShader:Ee+"varying vec3 vP; varying vec4 vE; varying float vO; void main(){ vec3 alb = mix(vec3(.50,.385,.255), vec3(.36,.335,.20), smoothstep(.25, .9, vE.w*.6+vE.z*.6))*(.75+.5*vE.z); vec3 V = normalize(cameraPosition-vP); float arka = pow(max(dot(-V, SUN), 0.), 3.); vec3 c = GUN*(.34+.55*arka)*vE.x*vE.y+(AMB_UP*.5+AMB_SD*.6)*vE.y; gl_FragColor = vec4(haze(alb*c, length(cameraPosition-vP)), vO); }"}),s=(S,x,E)=>{let R=yu(i,S),T=i.H[S].s,I=Math.floor(T*x),P=new Float32Array(I*12),A=new Float32Array(I*12),D=new Float32Array(I*16),O=new Uint32Array(I*6),U=new ye;for(let L=0;L<I;L++){let k=z=>R[z*T+L];for(let z=0;z<4;z++){for(let X=0;X<3;X++)P[L*12+z*3+X]=k(X)/2e4,A[L*12+z*3+X]=k(3+X)/2e4;let H=z>>1,Y=z&1?1:-1;D.set([H,Y,k(6)/1e3*E+1e-4,k(7)/1e3*E+1e-4],L*16+z*4)}O.set([L*4,L*4+1,L*4+2,L*4+2,L*4+1,L*4+3],L*6)}return U.setAttribute("position",new zt(P,3)),U.setAttribute("p1",new zt(A,3)),U.setAttribute("w",new zt(D,4)),U.setIndex(new zt(O,1)),U},r=new rn,a=[0,1,2,3],o=a.map(S=>new ao(s("cali"+S,t?.42:1,t?1.5:1),n,40)),l=a.map(S=>new ao(s("cali"+S,t?.1:.22,2.1),n,60)),c=a.map(S=>new ao(s("cali"+S,t?.022:.045,4.6),n,260));[...o,...l,...c].forEach(S=>r.add(S.o));let h=[],u=yu(i,"calilar"),d=i.H.calilar.s;for(let S=0;S<d;S++){let x=u.subarray(S*8,S*8+8);h.push({x:x[0]/500,y:x[1]/500,z:x[2]/500,a:x[3]/5e3,b:x[4]/5e3,k:Math.round(x[5]/5e3),t:x[6]/5e3,g:x[7]/5e3})}let f=lr(91),p=oe.x0+vu/2,v=oe.z0+xu/2,m=(S,x)=>.55*Math.sin(S*.061+1.3)*Math.sin(x*.053+.4)+.3*Math.sin(S*.13-x*.09)+.16*Math.sin(S*.21+x*.27+2);for(let S=0;S<(t?260:720);S++){let x=f()*6.283,E=36+190*f()**1.5,R=p+Math.cos(x)*E,T=v+Math.sin(x)*E*1.15;Math.abs(R-p)<vu/2+3&&Math.abs(T-v)<xu/2+3||h.push({x:R,y:m(R,T)-.03,z:T,a:f()*6.28,b:.8+.9*f(),k:Math.floor(f()*4),t:f(),g:1,u:1})}let g=1e9,_=1e9,M=0,y=t?7:11,b=t?20:32;return r.userData.yenile=(S,x,E)=>{if(!(Math.hypot(S.x-g,S.z-_)<.7&&x*Math.sin(M)+E*Math.cos(M)>.97)){g=S.x,_=S.z,M=Math.atan2(x,E);for(let R of[...o,...l,...c])R.bas();for(let R of h){let T=R.x-g,I=R.z-_,P=Math.hypot(T,I),A=T*x+I*E;A<-1.5||P>6&&A<P*.28||(P<y?o:P<b?l:c)[R.k].ekle([R.x,R.y,R.z,R.a],[R.b,R.g,R.t,0])}for(let R of[...o,...l,...c])R.bit()}},r.userData.px=S=>{n.uniforms.uPx.value=S},r.userData.mat=n,r}async function BS(i){let t=i?"-h":"",[e,n,s,r,a,o,l,c,h]=await Promise.all([$n("col/ufuk"+t+".webp",{clamp:!0,aniso:2}),$n("col/kum.webp",{aniso:8}),$n("col/kaya-ust.webp",{aniso:8}),$n("col/kaya-yan.webp",{aniso:4}),$n("col/zemin.webp",{clamp:!0,clampS:!0}),fr("zemin_y.bin"),fr("surus_y.bin"),fr("tur.bin"),fr("cisim.bin")]);return Fg(o,l,c),{ufuk:e,kum:n,ust:s,yan:r,zem:a,Z:US(h)}}function OS(){let i=dr.gor,t=oe.nx,e=oe.nz,n=[],s=Fr.toHalfFloat,r=i,a=t,o=e;for(let d=0;d<9;d++){let f=new Uint16Array(a*o);for(let g=0;g<f.length;g++)f[g]=s(r[g]);n.push({data:f,width:a,height:o});let p=Math.max(1,a>>1),v=Math.max(1,o>>1),m=new Float32Array(p*v);for(let g=0;g<v;g++)for(let _=0;_<p;_++){let M=g*2*a+_*2;m[g*p+_]=(r[M]+r[M+1]+r[M+a]+r[M+a+1])/4}r=m,a=p,o=v}let l=new Pn(n[0].data,t,e,Ei,Mn);l.mipmaps=n,l.generateMipmaps=!1,l.minFilter=cn,l.magFilter=Te,l.unpackAlignment=2,l.needsUpdate=!0;let c=new Uint8Array(t*e*2),h=127.5/Gg/(2*oe.h);for(let d=0;d<e;d++){let f=Math.max(0,d-1)*t,p=Math.min(e-1,d+1)*t,v=d*t;for(let m=0;m<t;m++){let g=i[v+Math.min(t-1,m+1)]-i[v+Math.max(0,m-1)],_=i[p+m]-i[f+m];c[(v+m)*2]=Math.max(0,Math.min(255,127.5+g*h)),c[(v+m)*2+1]=Math.max(0,Math.min(255,127.5+_*h))}}let u=new Pn(c,t,e,cs,an);return u.generateMipmaps=!0,u.minFilter=cn,u.magFilter=Te,u.anisotropy=8,u.unpackAlignment=1,u.needsUpdate=!0,[l,u]}function HS(i,t,e){let[n,s]=i.doku||(i.doku=OS());un.uYuk.value=n,un.uZem.value=i.zemRT?i.zemRT.texture:i.zem,un.uZemK.value.set(oe.x0,oe.z0,1/vu,1/xu);let r={egim:s,kum:i.kum,ust:i.ust,yan:i.yan,arac:{uGolge:t.uGolge,uCarA:t.uCarA,uCarB:t.uCarB,uCars:t.uCars}},a=LS(i.ufuk),o=DS(r,e),l=kS(i.Z,r),c=FS(i.Z,r,e),h=zS(i.Z,e),u=new ee(new tl(Jr,48).rotateX(-Math.PI/2),new ie({uniforms:{...un},vertexShader:"varying vec3 vP; void main(){ vP = (modelMatrix*vec4(position, 1.)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }",fragmentShader:Ee+"varying vec3 vP; void main(){ gl_FragColor = vec4(vec3(.64,.345,.18)*(GUN*SUN.y*golgeSabit(vP)+AMB_UP), 1.); }"}));return u.visible=!1,{parcalar:[a,o,l,c,h,u],kup(d,f){u.visible=d,o.visible=!d,d&&(u.position.set(f.x,f.y-.45,f.z),h.userData.yenile(f,0,1))},kare(d,f,p,v){o.userData.yon(d.position,f,p),c.userData.yenile(d.position,f,p),h.userData.yenile(d.position,f,p),h.userData.px(2*Math.tan(d.fov*Math.PI/360)/v)}}}function GS(i,t,e,n){let s=n.S,r=new bi(-58,58,42,-42,1,260),a=new V(oe.x0+vu/2,0,oe.z0+xu/2),o=4096,l=3072,c=new qn(o,l,Ln),h=new qe(o,l,{depthTexture:c,depthBuffer:!0});r.up.set(1,0,0),r.position.copy(a).addScaledVector(s,120),r.lookAt(a),r.updateMatrixWorld(),r.matrixWorldInverse.copy(r.matrixWorld).invert();let u=new hi,d=t.map(_=>_.parent);t.forEach(_=>u.add(_));let f=i.autoClear;i.autoClear=!0,i.setRenderTarget(h),i.render(u,r),t.forEach((_,M)=>d[M].add(_));let p=e.zem.image,v=new qe(p.width,p.height,{depthBuffer:!1,generateMipmaps:!0,minFilter:cn,magFilter:Te,anisotropy:4}),m=new ee(new Bi(2,2),new ie({depthTest:!1,depthWrite:!1,uniforms:{t:{value:e.zem},h:un.uYuk,d:{value:c},k:un.uZemK,m:{value:new de().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse)},a:{value:new Tt(1/o,1/l)}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D t, h, d; uniform vec4 k; uniform mat4 m; uniform vec2 a; varying vec2 u; void main(){ vec4 z = texture2D(t, u); vec2 p = k.xy+u/k.zw; vec3 q = (m*vec4(p.x, textureLod(h, u, 0.).r, p.y, 1.)).xyz; float s = 0.; for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) s += step(q.z-.0004, texture2D(d, q.xy+vec2(float(i), float(j))*a).r); z.r *= s/9.; gl_FragColor = z; }"}));m.frustumCulled=!1;let g=new hi;g.add(m),i.setRenderTarget(v),i.render(g,r),i.setRenderTarget(null),i.autoClear=f,un.uZem.value=v.texture,e.zemRT=v,h.dispose(),c.dispose()}function Vg(i=12e3){let t=new Float32Array(i*12),e=new Float32Array(i*12),n=new Uint32Array(i*6);for(let f=0;f<i;f++){let p=f*4;n.set([p,p+2,p+1,p+1,p+2,p+3],f*6)}let s=new ye,r=new zt(t,3),a=new zt(e,3);r.setUsage(Oi),a.setUsage(Oi),s.setAttribute("position",r),s.setAttribute("u",a),s.setIndex(new zt(n,1));let o=new ie({uniforms:{...un},transparent:!0,depthWrite:!1,side:Ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,blending:rr,blendSrc:hh,blendDst:Xa,vertexShader:"attribute vec3 u; varying vec3 vU; varying vec3 vP; void main(){ vU = u; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Ee+`varying vec3 vU; varying vec3 vP;
    // kesit: kenarda kabaran dudak, i\xE7eride bas\u0131k taban ve di\u015Fler. x: 0..1 en, y: yol boyu (m)
    float yuz(vec2 q){ float x = q.x, d = min(x, 1.-x); float ic = smoothstep(.13, .22, d), du = exp(-pow((d-.09)/.05, 2.)); float s = x < .5 ? 1. : -1., t = fract(q.y*26.+s*(x-.5)*1.6), b = smoothstep(.10, .22, t)*smoothstep(.72, .60, t), sol = smoothstep(.02, .05, abs(x-.5))*smoothstep(.02, .05, abs(abs(x-.5)-.17)); return -ic*.0075+du*.0050+ic*b*sol*.0050; }
    void main(){ float r = length(vP-cameraPosition), g = clamp(vU.z*1.5, 0., 1.)*smoothstep(0., .03, vU.x)*smoothstep(1., .97, vU.x); if (g < .01) discard; vec2 fw = fwidth(vU.xy); float ince = smoothstep(.045, .014, fw.y)*smoothstep(.5, .18, fw.x), e = .012; vec2 q = vU.xy; float h0 = yuz(q), hx = (yuz(q+vec2(e, 0.))-yuz(q-vec2(e, 0.)))/(2.*e*.065), hy = (yuz(q+vec2(0., .0012))-yuz(q-vec2(0., .0012)))/.0024;
      vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 a = dFdx(q), b = dFdy(q); float D = a.x*b.y-a.y*b.x; vec3 T = abs(D) > 1e-12 ? (dx*b.y-dy*a.y)/D : vec3(1., 0., 0.), B = abs(D) > 1e-12 ? (dy*a.x-dx*b.x)/D : vec3(0., 0., 1.); T = normalize(T); B = normalize(B); vec3 n0 = normalize(cross(dy, dx)); if (n0.y < 0.) n0 = -n0;
      vec3 n = normalize(n0-(T*hx+B*hy)*ince*.55); float l0 = max(dot(n0, SUN), .08), l = max(dot(n, SUN), 0.), k = (l*1.55+.30)/(l0*1.55+.30)*mix(1., .86+h0*9., ince); k = mix(k, .90, 1.-ince); gl_FragColor = vec4(vec3(mix(1., clamp(k, .35, 1.45), g*smoothstep(38., 12., r))), 1.); }`}),l=new ee(s,o);l.frustumCulled=!1,l.renderOrder=1;let c=0,h=5200,u={};s.setDrawRange(0,h*6),l.userData.sinir=f=>{h=Math.min(i,f),s.setDrawRange(0,h*6)};let d=(f,p)=>zg(f,p)+.004;return l.userData.add=(f,p,v,m,g,_,M,y)=>{let b=u[f];if(!b){u[f]={x:p,z:m,a:y,v:0};return}let S=Math.hypot(p-b.x,m-b.z);if(S<.05)return;if(S>.6){u[f]={x:p,z:m,a:y,v:0};return}let x=(p-b.x)/S,E=(m-b.z)/S,R=Math.abs(x*_-E*g),T=(M*(1-R)+.13*R)*.62,I=c%h;c++;let P=b.v+S,A=[E,-x],D=b.px!==void 0?[b.px,b.pz]:A;[[b.x+D[0]*T,b.z+D[1]*T],[b.x-D[0]*T,b.z-D[1]*T],[p+A[0]*T,m+A[1]*T],[p-A[0]*T,m-A[1]*T]].forEach((U,L)=>t.set([U[0],d(U[0],U[1]),U[1]],I*12+L*3)),e.set([0,b.v,b.a,1,b.v,b.a,0,P,y,1,P,y],I*12),r.addUpdateRange(I*12,12),a.addUpdateRange(I*12,12),r.needsUpdate=!0,a.needsUpdate=!0,u[f]={x:p,z:m,a:y,v:P,px:A[0],pz:A[1]}},l.userData.cut=f=>{delete u[f]},l.userData.clear=()=>{t.fill(0),e.fill(0),r.needsUpdate=a.needsUpdate=!0,c=0;for(let f in u)delete u[f]},l}var{clamp:s3,hash:Wg}=Tn;function jd(i=1/46,t=8){let{K:e,N:n,ds:s}=En,r=c=>{let h=0;for(let u=-5;u<=5;u++)h+=e[((c+u)%n+n)%n];return h/11},a=0;for(let c=0;c<n;c++)if(Math.abs(r(c))<i*.5&&Math.abs(r(c+12))<i*.5){a=c;break}let o=[],l=null;for(let c=0;c<=n;c++){let h=(a+c)%n,u=r(h),d=Math.abs(u)>i;d&&l&&Math.sign(u)!==l.sign&&(o.push(l),l=null),d?(l||(l={a:c,b:c,sign:Math.sign(u),kmax:0,apex:c}),l.b=c,Math.abs(u)>l.kmax&&(l.kmax=Math.abs(u),l.apex=c)):l&&c-l.b>8&&(o.push(l),l=null)}return l&&o.push(l),o.filter(c=>(c.b-c.a)*s>=t).map(c=>({a:(a+c.a)%n*s,len:(c.b-c.a)*s,apex:(a+c.a)%n*s+(c.apex-c.a)*s,sign:c.sign,R:1/c.kmax}))}function oo(i){let t=0;for(let e of[-2.6,0,2.6]){let n=ve(i,e),s=Kr(n.x,n.z);Math.max(s[0],s[1])>.5&&t++}return t>=2}var Jd=(i,t)=>{let e=Kr(i,t);return Math.max(e[0],e[1])>.42};function VS(){let i=[],t=[],e=[],n=[],s=[],c=(d,f,p,v,m,g,_)=>{let M=i.length/3;for(let[y,b]of[[d,0],[f,1],[p,2],[v,3]])i.push(...y),t.push(...m),n.push(g),e.push(..._?_[b]:[0,0]);s.push(M,M+1,M+2,M,M+2,M+3)},h=(d,f,p,v,m,g,_,M)=>{c([d,p,g],[f,p,g],[f,v,g],[d,v,g],[0,0,1],M?0:_,[[0,0],[1,0],[1,1],[0,1]]),c([f,p,m],[d,p,m],[d,v,m],[f,v,m],[0,0,-1],_),c([d,v,g],[f,v,g],[f,v,m],[d,v,m],[0,1,0],_,[[0,1],[1,1],[1,1],[0,1]]),c([d,p,m],[f,p,m],[f,p,g],[d,p,g],[0,-1,0],_),c([f,p,g],[f,p,m],[f,v,m],[f,v,g],[1,0,0],_),c([d,p,m],[d,p,g],[d,v,g],[d,v,m],[-1,0,0],_)};h(-.37,.37,.17,.17+.38,-.008,.008,1,!0);for(let d of[-1,1])h(d*.26-.01,d*.26+.01,-.1,.17+.38-.04,-.008-.02,-.008,2,!1);let u=new ye;return u.setAttribute("position",new Ce(i,3)),u.setAttribute("normal",new Ce(t,3)),u.setAttribute("uv",new Ce(e,2)),u.setAttribute("k",new Ce(n,1)),u.setIndex(s),u}function WS(){let i=new Dr(.017,.02,.44,8,1).translate(0,.14,0),t=i.attributes.position.count;return i.setAttribute("k",new Ce(new Float32Array(t).fill(3),1)),i}var qS=`attribute vec4 iA; attribute vec4 iB; attribute float k; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 p = position, n = normal; float ct = cos(iB.y), st = sin(iB.y); p.yz = vec2(p.y*ct+p.z*st, -p.y*st+p.z*ct); n.yz = vec2(n.y*ct+n.z*st, -n.y*st+n.z*ct);
  float c = cos(iA.w), s = sin(iA.w); vec3 w = vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c)+iA.xyz; vN = vec3(n.x*c+n.z*s, n.y, -n.x*s+n.z*c); vP = w; vU = uv; vK = k; vB = iB; vY = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,XS=Ee+`uniform float uMirror; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; float d = length(vP-cameraPosition); vec3 alb; const vec3 OR = vec3(1.42,.33,.045), WH = vec3(1.02,1.03,1.05);
  if (vK < .5){ vec2 q = vec2(vB.x > 0. ? vU.x : 1.-vU.x, vU.y-.5); float t = q.x*2.55+abs(q.y)*1.5+.18; float f = abs(fract(t)-.5), w = fwidth(t)*.9+.004; float ch = smoothstep(.25-w, .25+w, f);
    alb = mix(OR, WH, ch); vec2 e = min(vU, 1.-vU)*vec2(.58, .31); float fr = 1.-smoothstep(.010, .016, min(e.x, e.y)); alb = mix(alb, WH, fr); alb *= .93+.10*h12(floor(vU*vec2(46., 25.))+vB.z*7.);
    alb = mix(alb, KIR, smoothstep(.93-.05*h12(vec2(floor(vU.x*30.), vB.z)), .985, vU.y)*.9); }               // \xFCst kenarda kar
  else if (vK < 1.5) alb = mix(vec3(.30,.26,.21), KIR, smoothstep(.5, .9, n.y));
  else if (vK < 2.5) alb = vec3(.16,.14,.12);
  else { alb = mix(OR, WH, step(.245, vY)*step(vY, .305)); alb = mix(alb, KIR, smoothstep(.345, .36, vY)); }
  float ao = mix(.62, 1., smoothstep(-.02, .22, vP.y)); gl_FragColor = vec4(haze(alb*ISARET*(amb(n)*ao+gunes(vP, n)), d), 1.); }`;function Qd(){let i=jd(),t=[],e=[],n=(o,l)=>Wg(o*7+3,l);i.forEach((o,l)=>{let c=-o.sign,h=o.R<17?3.5:4.6,u=o.a-9,d=o.apex+Math.max(4,(o.a+o.len-o.apex)*.45),f=0;for(let p=u;p<=d;p+=h,f++){if(!oo(p))continue;let v=c*(gn+1.22),m=ve(p,v);if(!Jd(m.x,m.z))continue;let g=-m.tx*.8+-c*-m.tz*.6,_=-m.tz*.8+-c*m.tx*.6;t.push([m.x,Zn(m.x,m.z),m.z,Math.atan2(g,_)+(n(l,f)-.5)*.16,o.sign,-.07-.08*n(f,l+9),n(l+31,f),0])}o.s0=u,o.s1=d;for(let p=o.apex-6;p<=o.apex+6.01;p+=3){if(!oo(p))continue;let v=o.sign*(gn+.42),m=ve(p,v);Jd(m.x,m.z)&&e.push([m.x,Zn(m.x,m.z),m.z,n(l,p)*6.28,0,(n(p,l)-.5)*.14,n(l+5,p),0])}});for(let o=4;o<on;o+=9)if(!(!oo(o)||i.some(l=>ze(o,l.s0-6)>0&&ze(o,l.s1+6)<0)||ze(o,Se.s0-10)>0&&ze(o,Se.s1+6)<0||Math.abs(ze(o,vn))<5))for(let l of[-1,1]){let c=ve(o,l*(gn+.42));Jd(c.x,c.z)&&e.push([c.x,Zn(c.x,c.z),c.z,n(o,l+3)*6.28,0,(n(l+5,o)-.5)*.12,n(o,l+7),0])}let s=new rn,r=new ie({side:Ae,uniforms:{uMirror:vs,...un},vertexShader:qS,fragmentShader:XS}),a=(o,l)=>{if(!l.length)return;let c=new si;c.index=o.index;for(let f in o.attributes)c.setAttribute(f,o.attributes[f]);let h=new Float32Array(l.length*4),u=new Float32Array(l.length*4);l.forEach((f,p)=>{h.set(f.slice(0,4),p*4),u.set(f.slice(4,8),p*4)}),c.setAttribute("iA",new ln(h,4)),c.setAttribute("iB",new ln(u,4)),c.instanceCount=l.length;let d=new ee(c,r);d.frustumCulled=!1,d.layers.enable(wn),s.add(d)};return a(VS(),t),a(WS(),e),s.userData={corners:i,boards:t.length,posts:e.length},s}var YS=Ie.kapi||[82,144,262,341];function tp(){let i=[];for(let t of YS)for(let e=0;e<=24;e++){let n=t+(e&1?1:-1)*Math.ceil(e/2)*.5;if(oo(vn+n)&&oo(vn+n-1.5)&&oo(vn+n+1.5)){i.push(n);break}}return i}function KS(i){let t=document.createElement("canvas"),e=128;t.width=e*(i+1),t.height=e;let n=t.getContext("2d"),s=new Jo(t);s.colorSpace=Vn,s.anisotropy=4;let r=()=>{n.fillStyle="#f2f5f7",n.fillRect(0,0,t.width,e),n.fillStyle="#16191c";for(let a=0;a<4;a++)for(let o=0;o<4;o++)o+a&1&&n.fillRect(o*32,a*32,32,32);n.textAlign="center",n.textBaseline="middle",n.font='700 112px "Barlow Condensed","Arial Narrow",Arial,sans-serif';for(let a=1;a<=i;a++)n.fillStyle="#f0521a",n.fillRect(a*e,0,e,11),n.fillRect(a*e,e-11,e,11),n.fillRect(a*e,0,11,e),n.fillRect(a*e+e-11,0,11,e),n.fillStyle="#16191c",n.fillText(String(a),a*e+e/2,e/2+8);s.needsUpdate=!0};r();try{document.fonts.load('700 112px "Barlow Condensed"').then(r,()=>{})}catch{}return s}function ep(i){let t=[0,...tp()],e=[],n=[],s=[],r=[],a=[],o=[],l=gn+.58,c=1.92,h=.24,u=(g,_,M,y,b)=>(e.push(...g),n.push(..._),s.push(...M),r.push(...y),a.push(...b),e.length/3-1);t.forEach((g,_)=>{let M=vn+g,y=ve(M),b=[y.tx,y.tz],S=[-y.tz,y.tx],x=[];for(let P of[-1,1]){let A=ve(M,P*l),D=Zn(A.x,A.z),O=(Wg(_*5+2,P+3)-.5)*.05,U=[A.x+S[0]*(P*.03+O),D+c,A.z+S[1]*(P*.03+O)];x.push(U);let L=e.length/3,k=6;for(let[Rt,Vt]of[[0,.026],[1,.021]])for(let $t=0;$t<=k;$t++){let Pt=$t/k*6.2832,Jt=Math.cos(Pt),Gt=Math.sin(Pt);u([A.x+(U[0]-A.x)*Rt+Jt*Vt,D-.12+(c+.12+.05)*Rt,A.z+(U[2]-A.z)*Rt+Gt*Vt],[Jt,0,Gt],[0,Rt*(c+.17)],[0,0,_,0],b)}for(let Rt=0;Rt<k;Rt++)o.push(L+Rt,L+Rt+k+1,L+Rt+1,L+Rt+1,L+Rt+k+1,L+Rt+k+2);let z=-P*.3,H=-b[0]*Math.cos(z)+S[0]*Math.sin(z)*1,Y=-b[1]*Math.cos(z)+S[1]*Math.sin(z)*1,X=Y,st=-H,q=.23,B=D+1.02,Z=.012,rt=A.x+H*.036,nt=A.z+Y*.036,ut=(Rt,Vt,$t)=>[rt-X*Rt*q+H*$t,B+Vt*q*2,nt-st*Rt*q+Y*$t],Bt=_/t.length,vt=1/t.length,mt=e.length/3;for(let[Rt,Vt]of[[-1,0],[1,0],[1,1],[-1,1]])u(ut(-Rt,Vt,Z),[H,0,Y],[Bt+vt*(Rt*.5+.5),Vt],[3,0,_,0],b);o.push(mt,mt+1,mt+2,mt,mt+2,mt+3),mt=e.length/3;for(let[Rt,Vt]of[[-1,0],[1,0],[1,1],[-1,1]])u(ut(-Rt,Vt,-Z),[-H,0,-Y],[0,Vt],[4,0,_,0],b);o.push(mt,mt+2,mt+1,mt,mt+3,mt+2),mt=e.length/3;let Lt=[[-1,0],[1,0],[1,1],[-1,1]],wt=[[0,-1,0],[X,0,st],[0,1,0],[-X,0,-st]];for(let Rt=0;Rt<4;Rt++){let Vt=Lt[Rt],$t=Lt[(Rt+1)%4],Pt=wt[Rt];mt=e.length/3,u(ut(-Vt[0],Vt[1],Z),Pt,[0,Vt[1]],[4,0,_,0],b),u(ut(-$t[0],$t[1],Z),Pt,[0,$t[1]],[4,0,_,0],b),u(ut(-$t[0],$t[1],-Z),Pt,[0,$t[1]],[4,0,_,0],b),u(ut(-Vt[0],Vt[1],-Z),Pt,[0,Vt[1]],[4,0,_,0],b),o.push(mt,mt+2,mt+1,mt,mt+3,mt+2)}}let E=P=>{let A=4*P*(1-P);return[x[0][0]+(x[1][0]-x[0][0])*P,x[0][1]+(x[1][1]-x[0][1])*P-.06-h*A,x[0][2]+(x[1][2]-x[0][2])*P]},R=i?10:20,T=e.length/3;for(let P=0;P<=R;P++){let A=E(P/R);u([A[0],A[1]+.009,A[2]],[-b[0],0,-b[1]],[0,0],[1,0,_,0],b),u([A[0],A[1]-.009,A[2]],[-b[0],0,-b[1]],[0,0],[1,0,_,0],b)}for(let P=0;P<R;P++){let A=T+P*2;o.push(A,A+1,A+2,A+2,A+1,A+3)}let I=32;for(let P=0;P<I;P++){let A=(P+.06)/I,D=(P+.94)/I,O=E(A),U=E(D),L=E((A+D)/2),k=.27;T=e.length/3,u(O,[-b[0],0,-b[1]],[0,0],[2,0,_,P],b),u(U,[-b[0],0,-b[1]],[1,0],[2,0,_,P],b),u([L[0],L[1]-k,L[2]],[-b[0],0,-b[1]],[.5,1],[2,1,_,P],b),o.push(T,T+2,T+1)}});let d=new ye,f=(g,_,M)=>d.setAttribute(g,new Ce(_,M));f("position",e,3),f("normal",n,3),f("uv",s,2),f("a",r,4),f("d",a,2),d.setIndex(o);let p={uMirror:vs,...un,uT:{value:0},uSira:{value:1},uNo:{value:KS(t.length-1)}},v=new ie({side:Ae,uniforms:p,vertexShader:`attribute vec4 a; attribute vec2 d; uniform float uT; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying vec4 vA; varying float vY;
void main(){ vec3 p = position, n = normal; float ruz = .6+.4*sin(uT*.7+p.x*.05);
  if (a.x > .5 && a.x < 2.5){ float f = uT*5.4-dot(p.xz, vec2(-d.y, d.x))*2.2, s = sin(f)*.62+sin(f*1.71+a.w*1.3)*.38; p.xz += d*((.05+.075*s)*a.y+.018*sin(uT*2.1+a.z))*ruz; p.y += .035*a.y*s*s*ruz; n = normalize(n+vec3(-d.y, .35, d.x)*s*.45*a.y); }
  vN = n; vP = p; vU = uv; vA = a; vY = uv.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:Ee+`uniform float uMirror, uSira; uniform sampler2D uNo; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying vec4 vA; varying float vY;
void main(){ vec3 n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; if (vA.x < .5 || vA.x > 2.5) n = normalize(vN); vec3 alb; const vec3 OR = vec3(1.42,.33,.045), WH = vec3(1.02,1.03,1.05); bool dama = vA.z < .5; float sira = step(abs(vA.z-uSira), .5), tek = mod(floor(vA.w+.5), 2.);
  if (vA.x < .5){ float b = step(.5, fract(vY*2.1)); alb = mix(dama ? vec3(.045) : OR, WH, b); }                                       // direk
  else if (vA.x < 1.5) alb = vec3(.10,.09,.08);                                                                                       // ip
  else if (vA.x < 2.5){ alb = dama ? mix(vec3(.05), WH, tek) : mix(mix(vec3(.62,.70,.76), OR, sira), WH, tek); alb *= .94+.12*vU.y; }      // flama: s\u0131radaki kap\u0131 turuncu
  else if (vA.x < 3.5) alb = texture2D(uNo, vU).rgb*1.02;
  else alb = mix(vec3(.30,.26,.21), KIR, smoothstep(.5, .9, n.y));
  float ao = mix(.62, 1., smoothstep(-.02, .22, vP.y)); vec3 is = amb(n); if (vA.x > 1.5 && vA.x < 2.5) is = mix(is, amb(-n), .38);     // ince kuma\u015F arkadan da \u0131\u015F\u0131k ge\xE7irir
  vec3 gd = gunes(vP, n); if (vA.x > 1.5 && vA.x < 2.5) gd = gd*.62+gunes(vP, -n)*.42; gl_FragColor = vec4(haze(alb*ISARET*(is*ao+gd), length(vP-cameraPosition)), 1.); }`}),m=new ee(d,v);return m.frustumCulled=!1,i||m.layers.enable(wn),m.userData={U:p,q:t,ucgen:o.length/3},m}var np=Ie.yazi||{ridge:"Rampa",zor:"K\u0131r\u0131k buz",kick:"K\xFC\xE7\xFCk rampa"},ZS=Ie.haritaRenk,{clamp:ip,smooth:qg}=Tn,sp=i=>(i%on+on)%on,Fl=[255,106,43],$S=[238,246,248],Xg=.028;function JS(){let i=a=>a[0].toLocaleUpperCase("tr")+a.slice(1),t=jd().map(a=>{let o=sp(a.a-vn);return{q:o,q1:o+a.len*.72,ad:i((a.R<14?"keskin ":a.R>24?"hafif ":"")+(a.sign>0?"sa\u011Fa":"sola"))}}),e=Ge,n=hn,s=Se,r=(a,o,l,c)=>{let h=sp(a-vn);t.push({q:h,q1:h+ze(o,a),ad:l,s:c})};return r(e.s-e.len,e.s,np.ridge),r(s.s0,s.s1,np.zor,1),r(n.s-n.len,n.s,np.kick),t.sort((a,o)=>a.q-o.q)}function Yg({harita:i,yol:t}){let e=i.querySelector("canvas"),n=i.querySelector("svg"),s=t.querySelector("canvas"),[r,a]=t.querySelectorAll("span"),o=e.getContext("2d"),l=s.getContext("2d"),c=()=>Math.min(window.devicePixelRatio||1,2),h=JS(),u=tp(),{X:d,Z:f,N:p,ds:v}=En,m=1e9,g=-1e9,_=1e9,M=-1e9;for(let B=0;B<p;B++)m=Math.min(m,d[B]),g=Math.max(g,d[B]),_=Math.min(_,f[B]),M=Math.max(M,f[B]);let y=[];for(let B=0;B<p;B+=2){let Z=ve(B*v),rt=Kr(Z.x,Z.z);y.push(ip(Math.max(rt[0],rt[1])*2-.5,0,1))}let b=0,S=0,x=1,E=0,R=0,T=0,I=0,P=-1,A={sira:1,ref:null,ilk:null,tur:[],lap:0},D=u.map(B=>B.toFixed(1)).join(" "),O=(B,Z)=>[E-B*x,R-Z*x];function U(){let B=i.clientWidth,Z=i.clientHeight,rt=s.clientWidth,nt=s.clientHeight,ut=c();if(B&&Z&&(B!==b||Z!==S)){b=B,S=Z,e.width=Math.round(B*ut),e.height=Math.round(Z*ut);let Bt=14;x=Math.min((B-Bt*2)/(g-m),(Z-Bt*2)/(M-_)),E=B/2+(m+g)/2*x,R=Z/2+(_+M)/2*x,P=-1}rt&&nt&&(rt!==T||nt!==I)&&(T=rt,I=nt,s.width=Math.round(rt*ut),s.height=Math.round(nt*ut))}function L(){let B=o,Z=c(),rt=mt=>O(d[mt%p],f[mt%p]);B.setTransform(Z,0,0,Z,0,0),B.clearRect(0,0,b,S),B.lineJoin=B.lineCap="round";let nt=ip(x*gn*1.25,3.4,7.5);B.beginPath();for(let mt=0;mt<=p;mt+=2){let Lt=rt(mt);mt?B.lineTo(Lt[0],Lt[1]):B.moveTo(Lt[0],Lt[1])}B.closePath(),B.strokeStyle="rgba(4,20,26,.72)",B.lineWidth=nt+3,B.stroke(),B.lineCap="butt",B.lineWidth=nt;for(let mt=0;mt<p;mt+=2){let Lt=rt(mt),wt=rt(mt+2),Rt=y[mt/2|0],Vt=ZS||[104+134*Rt,178+68*Rt,196+52*Rt].map(Math.round),$t=wt[0]-Lt[0],Pt=wt[1]-Lt[1];B.strokeStyle="rgb("+Vt.join(",")+")",B.beginPath(),B.moveTo(Lt[0]-$t*.15,Lt[1]-Pt*.15),B.lineTo(wt[0]+$t*.15,wt[1]+Pt*.15),B.stroke()}let ut=(mt,Lt,wt,Rt)=>{let Vt=ve(mt,-Lt),$t=ve(mt,Lt),Pt=O(Vt.x,Vt.z),Jt=O($t.x,$t.z);B.strokeStyle=wt,B.lineWidth=Rt,B.beginPath(),B.moveTo(Pt[0],Pt[1]),B.lineTo(Jt[0],Jt[1]),B.stroke()},Bt=(nt+1)/2/x;B.lineWidth=nt,B.strokeStyle="rgb("+Fl.join(",")+")",B.setLineDash([2.4,1.9]),B.beginPath();let vt=14;for(let mt=0;mt<=vt;mt++){let Lt=ve(Se.s0+ze(Se.s1,Se.s0)*mt/vt),wt=O(Lt.x,Lt.z);mt?B.lineTo(wt[0],wt[1]):B.moveTo(wt[0],wt[1])}B.stroke(),B.setLineDash([]);for(let mt of[Ge.s,hn.s])ut(mt,Bt,"rgb("+Fl.join(",")+")",2);ut(vn,Bt+2/x,"#fff",4.4),ut(vn,Bt+2/x,"#10181d",1.8),u.forEach((mt,Lt)=>{let wt=ve(vn+mt),Rt=O(wt.x,wt.z),Vt=Lt+1,$t=A.sira===Vt,Pt=A.sira>Vt||A.sira===0;B.beginPath(),B.arc(Rt[0],Rt[1],$t?4.4:3.2,0,6.3),B.fillStyle=$t?"#fff":Pt?"#3c7f8d":"#fff",B.fill(),B.lineWidth=$t?2.4:1.5,B.strokeStyle=$t?"rgb("+Fl.join(",")+")":"rgba(4,20,26,.9)",B.stroke()}),P=A.sira}let k=0,z=1;function H(B){let Z=l,rt=c(),nt=T,ut=I,Bt=nt/2,vt=ut-5;Z.setTransform(rt,0,0,rt,0,0),Z.clearRect(0,0,nt,ut),Z.lineJoin="round";let mt=ve(B.s+5),Lt=mt.tx*B.fx+mt.tz*B.fz,wt=mt.tx*-B.fz+mt.tz*B.fx,Rt=(Wt,G,fe,jt,Yt)=>{let dt=Wt.length,he=Wt[dt-1],kt=Wt[Math.max(0,dt-4)],Ft=he[0]-kt[0],N=he[1]-kt[1],w=Math.hypot(Ft,N)||1;Ft/=w,N/=w;let K=ct=>{let at=[],ot=[];for(let j=0;j<dt;j++){let pt=Wt[Math.max(0,j-1)],gt=Wt[Math.min(dt-1,j+1)],F=gt[0]-pt[0],et=gt[1]-pt[1],ht=Math.hypot(F,et)||1;F/=ht,et/=ht;let ft=G*Wt[j][2]+ct;at.push([Wt[j][0]+et*ft,Wt[j][1]-F*ft]),ot.push([Wt[j][0]-et*ft,Wt[j][1]+F*ft])}Z.beginPath(),at.forEach((j,pt)=>pt?Z.lineTo(j[0],j[1]):Z.moveTo(j[0],j[1]));let J=fe+ct*1.5,tt=jt+ct*1.6;Z.lineTo(he[0]+N*J,he[1]-Ft*J),Z.lineTo(he[0]+Ft*tt,he[1]+N*tt),Z.lineTo(he[0]-N*J,he[1]+Ft*J);for(let j=dt-1;j>=0;j--)Z.lineTo(ot[j][0],ot[j][1]);Z.closePath()};K(1.7),Z.fillStyle="rgba(4,20,26,.66)",Z.fill(),K(0),Z.fillStyle=Yt,Z.fill()};k=Lt<(k===2?-.2:-.42)?2:Lt<(k?.68:.55)?1:0,A.kip=k,Math.abs(wt)>.15&&(z=wt>=0?1:-1);let Vt="rgb("+Fl.join(",")+")";if(k===1){let Wt=z,G=ut*.27,fe=ut*.3,jt=Bt-Wt*G*.75,Yt=[[jt,vt,1],[jt,fe+G,1]];for(let dt=1;dt<=8;dt++){let he=Math.PI/2*dt/8;Yt.push([jt+Wt*G*(1-Math.cos(he)),fe+G-G*Math.sin(he),1])}for(let dt=1;dt<=4;dt++)Yt.push([jt+Wt*G*(1+.14*dt),fe,1]);return Rt(Yt,nt*.042,nt*.085,nt*.098,Vt),[Wt>0?"Sa\u011Fa d\xF6n":"Sola d\xF6n",""]}if(k===2){let Wt=z,G=ut*.2,fe=[];fe.push([Bt-Wt*G,vt,1]),fe.push([Bt-Wt*G,ut*.46,1]);for(let jt=1;jt<=9;jt++){let Yt=Math.PI*jt/9;fe.push([Bt-Wt*G*Math.cos(Yt),ut*.46-G*Math.sin(Yt),1])}return fe.push([Bt+Wt*G,ut*.62,1]),Rt(fe,nt*.036,nt*.078,nt*.09,Vt),["Geri d\xF6n",""]}let $t=ip(12+B.v*2,22,38),Pt=20,Jt=(ut-20)/($t/(1+$t*Xg)),Gt=[],xe=0;for(let Wt=0;Wt<=12;Wt++){let G=Math.round((B.s+$t*Wt/12)/v)%p;xe=Math.max(xe,Math.abs(En.K[(G+p)%p]))}for(let Wt=0;Wt<Pt;Wt++){let G=1+($t-1)*Wt/(Pt-1),fe=ve(B.s+G,B.d*(1-qg(0,14,G))),jt=fe.x-B.x,Yt=fe.z-B.z,dt=jt*-B.fz+Yt*B.fx,he=jt*B.fx+Yt*B.fz,kt=1/(1+Math.max(he,-5)*Xg),Ft=Bt+dt*Jt*kt,N=Math.max(9,vt-he*Jt*kt),w=.45+.55*kt,K=Gt[Wt-1],ct=nt*.1+5,at=Ft<ct?ct:Ft>nt-ct?nt-ct:Ft;if(K&&at!==Ft){let ot=(at-K[0])/(Ft-K[0]||1);Gt.push([at,K[1]+(N-K[1])*ot,w]);break}Gt.push([at,N,w])}let Be=qg(1/30,1/13,xe);return Rt(Gt,nt*.047,nt*.088,nt*.098,"rgb("+$S.map((Wt,G)=>Math.round(Wt+(Fl[G]-Wt)*Be)).join(",")+")"),null}function Y(B,Z){for(let nt of h){if(B>nt.q1)continue;let ut=nt.q-B;return ut<7?[nt.ad,""]:ut>75?["D\xFCz",""]:[nt.ad,Math.round(ut/5)*5+" m"]}let rt=on-B;return rt>75?["D\xFCz",""]:[Z?"Biti\u015F":"Tur sonu",Math.max(5,Math.round(rt/5)*5)+" m"]}let X="",st=0,q=[];return{noktalar(B){q.forEach(Z=>Z.remove()),q=B.map(Z=>{let rt=document.createElement("i");return rt.className="nokta",rt.style.background=Z,i.insertBefore(rt,n),rt})},nokta(B,Z,rt){let nt=q[B];if(!nt||!b)return;let ut=O(Z,rt);nt.style.transform="translate("+ut[0].toFixed(1)+"px,"+ut[1].toFixed(1)+"px)"},S:A,KAPI:u,OLAY:h,boyut:U,zemin:B=>y[Math.round(sp(vn+B)/v)%p>>1],basla(B){let Z=B&&B.k===D?B:{};A.sira=u.length?1:0,A.tur=[],A.lap=1,A.ref=Z.u||null,A.ilk=Z.i||null,P=-1},kayit(){let B=Z=>Z&&{l:+Z.l.toFixed(3),a:Z.a.map(rt=>+rt.toFixed(3))};return A.ref||A.ilk?{k:D,u:B(A.ref),i:B(A.ilk)}:void 0},tur(B){let Z=A.lap++===1?"ilk":"ref";A.tur.length===u.length&&(!A[Z]||B<A[Z].l)&&(A[Z]={l:B,a:A.tur}),A.tur=[],A.sira=u.length?1:0},kapi(B,Z){let rt=A.sira;if(!rt||B<u[rt-1])return null;A.tur.push(Z),A.sira=rt<u.length?rt+1:0;let nt=A.lap===1?A.ilk:A.ref||A.ilk;return{n:rt,sure:Z,fark:nt?Z-nt.a[rt-1]:null}},kare(B,Z=!0){if(!Z||((!b||!T||++st%30===0)&&U(),!b||!T))return;P!==A.sira&&L();let rt=O(B.x,B.z);n.style.transform="translate("+rt[0].toFixed(1)+"px,"+rt[1].toFixed(1)+"px) rotate("+(Math.atan2(-B.yon[0],B.yon[1])*57.2958).toFixed(1)+"deg)";let nt=H(B)||Y(B.q,B.son);nt[0]+nt[1]!==X&&(X=nt[0]+nt[1],r.textContent=nt[0],a.textContent=nt[1]&&" "+nt[1])}}}var je={BOYA:0,SIYAH:1,PSIYAH:2,LASTIK:3,CELIK:4,ALU:5,EKIRMIZI:6,EMAVI:7,EALTIN:8,GRI:9,CAM:10,CAMS:11,LENS:12,LED:13,STOP:14,SINYAL:15,JANT:16,VURGU:17,YAYT:18,KROM:19,KARBON:20,PIRINC:21,KIRMIZI:22,KABLO:23,ETIKET:24,KUMAS:25,TURUNCU:26,SARI:27,AHSAP:28,ICMAT:29,KASK:30,YESIL:31,HARF:32,ZIMPARA:33,MAVIP:34},jr=[[.6,.1,.03,.42,0,1],[.021,.0215,.0235,.5,0,0],[.01,.0105,.012,.2,0,.6],[.03,.03,.0315,.74,0,0],[.46,.455,.45,.3,1,0],[.76,.77,.79,.26,1,0],[.78,.04,.026,.24,1,.2],[.02,.115,.56,.24,1,.2],[1,.44,.058,.24,1,.2],[.115,.12,.13,.36,1,0],[.0045,.006,.008,.06,0,1],[.02,.03,.035,.04,0,1],[.55,.57,.6,.1,0,1],[.95,.95,.92,.2,0,.5],[.36,.008,.006,.12,0,1],[.8,.22,.01,.12,0,1],[.76,.765,.76,.36,0,.35],[.8,.8,.76,.36,0,.6],[.7,.7,.7,.3,0,.7],[.86,.87,.88,.05,1,0],[.017,.0175,.019,.34,0,1],[.74,.52,.22,.28,1,0],[.52,.018,.014,.45,0,.15],[.012,.012,.013,.42,0,.2],[.5,.5,.5,.34,0,.5],[.03,.031,.035,.92,0,0],[.78,.17,.015,.5,0,.1],[.82,.5,.02,.48,0,.1],[.3,.165,.07,.62,0,.1],[.013,.0135,.015,.85,0,0],[.8,.8,.78,.25,0,1],[.045,.2,.06,.5,0,.1],[.56,.56,.54,.62,0,0],[.03,.031,.034,.88,0,0],[.02,.16,.55,.48,0,.1]];var jS=Kt?wn:2,QS=Kt?"vec3(.70,.735,.78)":"(KIR*1.05)",t2=Kt?"vec3(.72,.76,.82)":"(KIR*1.1)",Kg=i=>{let t=String(+(+i).toFixed(4));return/[.e]/.test(t)?t:t+"."},e2=`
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
}`,n2=Ee+`
uniform samplerCube uEnv; uniform sampler2D uBoya, uKab, uParca, uGolge; uniform vec3 uAcc, uG; uniform float uBrake, uSnow, uMirror, uYer; uniform vec4 uAr; uniform vec4 uTk; uniform float uSol, uKat;       // uSol: kameran\u0131n \xF6n\xFCn\xFC kapatan rakip silinir (1 tam g\xF6r\xFCn\xFCr); uKat: resmin \xF6rnek say\u0131s\u0131
varying vec3 vP, vN, vL; centroid varying vec3 vLi; varying vec2 vUv; centroid varying float vA; flat varying int vM; flat varying int vE; uniform vec4 uLas; uniform vec3 uEks; uniform vec2 uKarY; uniform float uHiz;
#ifdef TEKER
varying vec3 vRd;
#endif
const vec4 MA[${jr.length}] = vec4[${jr.length}](${jr.map(i=>`vec4(${i.slice(0,4).map(Kg)})`).join(",")});
const vec2 MB[${jr.length}] = vec2[${jr.length}](${jr.map(i=>`vec2(${i.slice(4,6).map(Kg)})`).join(",")});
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
  if (m == ${je.BOYA} || m == ${je.CAM}){ vec4 t = texture2D(uBoya, vUv);
#ifdef KABARTI
    if (m == ${je.BOYA}){ vec2 dx = dFdx(vUv), dy = dFdy(vUv); float h0 = texture2D(uKab, vUv).r, hx = texture2D(uKab, vUv+dx).r-h0, hy = texture2D(uKab, vUv+dy).r-h0; vec3 sx = dFdx(vP), sy = dFdy(vP), r1 = cross(sy, n), r2 = cross(n, sx); float D = dot(sx, r1); n = normalize(abs(D)*n-sign(D)*(hx*r1+hy*r2)*.00115); }
#endif
 if (m == ${je.BOYA}){ alb = t.rgb*t.rgb; ro = mix(.40, .55, t.a); co = mix(1., .25, t.a); cr = .02+.05*gur(l*.045)*gur(l*.13); float w = smoothstep(6., 1.5, fw)*.016; vec3 q = l*.055; nv0 = n; nc = normalize(n+w*(vec3(gur(q), gur(q+31.), gur(q+67.))-.5)); } }   // vakumla \xE7ekilmi\u015F kabuk: yans\u0131ma hafif\xE7e dalgalan\u0131r
  else if (m == ${je.ETIKET}){ vec4 t = texture2D(uParca, vUv); alb = t.rgb*t.rgb; }
  else if (m == ${je.VURGU}) alb = uAcc;
  else if (m == ${je.SIYAH}){ float q = gur(l*.55)-.5; ro += q*.16*smoothstep(3., .6, fw)+.05*(gur(l*.07)-.5); alb *= .88+.35*gur(l*.09); }
  else if (m == ${je.LASTIK}){ alb *= .75+.6*gur(l*.12); ro += .08*(gur(l*.4)-.5); }
  else if (m == ${je.KARBON}){ vec3 an = abs(vN); vec2 q = l.xy; vec2 c = floor(q/2.4); float k = mod(c.x+c.y*1., 4.) < 2. ? 1. : -1.; float s = smoothstep(2.2, .5, fw); alb *= 1.+.75*k*s; n = normalize(n+(k > 0. ? vec3(.10,0,0) : vec3(0,.10,0))*s); }
  else if (m == ${je.STOP}) em = alb*(.25+uBrake*4.2);
  else if (m == ${je.LED}) em = vec3(2.3,2.4,2.35);
  vec3 Li = max(vLi, vec3(0.));      // \u0131\u015F\u0131k \xFC\xE7genin i\xE7inden okunur (centroid): kenar pikselinde d\u0131\u015Fa ta\u015F\u0131p siyah nokta b\u0131rakmas\u0131n
#ifdef TEKER
  // d\xF6n\xFC\u015F bulan\u0131kl\u0131\u011F\u0131: h\u0131zl\u0131 d\xF6nen teker \xE7evresel ayr\u0131nt\u0131s\u0131n\u0131 yitirir, yaln\u0131z yar\u0131\xE7apa ve ene ba\u011Fl\u0131 g\xF6r\xFCn\xFCr
  float rr = length(vL.yz)*1000.; { vec3 rd = normalize(vRd), tg = cross(uEks, rd); n = normalize(n-tg*dot(n, tg)*uHiz); nc = n; float lu = max(ao, .05); float dis = smoothstep(uLas.x-uLas.y*1.3, uLas.x-uLas.y*.9, rr); float or_ = mix(lu, .60, uHiz*dis); Li *= or_/lu; ao = or_; if (m == ${je.HARF}) alb = mix(alb, vec3(.055), min(uHiz*1.08, 1.)); }
#endif
#if defined(TEKER) && defined(GUNESLI)
  if (m == ${je.CELIK} && rr > uLas.x-uLas.y*2.2){ alb = vec3(.034); me = 0.; ro = .86; co = 0.; }      // buz \xE7ivileri kumda yok: di\u015F kau\xE7u\u011Fu gibi g\xF6r\xFCn\xFCr
#endif
  if (uMirror > .5){      // buzdaki yans\u0131ma: ince ayr\u0131nt\u0131 yok, yaln\u0131z ortalama renk
#ifdef TEKER
    if (m == ${je.LASTIK}) alb = mix(alb, vec3(.60,.63,.67), .10+.25*uSnow);
#endif
  } else { // kar: tekerin di\u015Fleri aras\u0131na s\u0131k\u0131\u015F\u0131r, g\xF6vdenin alt\u0131na ve arkas\u0131na serpilir
    vec3 kp = l; float kar = 0., q = gur(kp*.055)*.46+gur(kp*.17)*.33+gur(kp*.55)*.21; vec3 kn = n;
#ifdef TEKER
    if (m == ${je.LASTIK} || m == ${je.HARF} || m == ${je.CELIK}){ float ol = 1.-smoothstep(uLas.x-uLas.y*.95, uLas.x-uLas.y*.12, rr), sr = smoothstep(uLas.x-uLas.y*2.6, uLas.x-uLas.y*1.05, rr); float s = mix(.10*ol+.03, .40*ol+.06, sr); float o = smoothstep(.84, 1.06, q*.80+s+uSnow*.50), sb = mix(.09, .24, sr); kar = mix(o, smoothstep(.40, 1.05, sb+uSnow*.62)*.50, min(uHiz*1.08, 1.)); }
    else { float s = smoothstep(uLas.z*.55, uLas.z, rr)*.10+.10*(1.-ao); kar = smoothstep(.86, 1.10, q*.75+s+uSnow*.40)*.85; kar = mix(kar, .12*uSnow, uHiz); }
#else
    { float al = 1.-smoothstep(uKarY.x, uKarY.y, l.y), ar = max(-dot(n, vec3(uAr.z, 0., uAr.w)), 0.), us = smoothstep(.55, .95, n.y);
#ifndef GOVDE
      al = .72; ar = .3;
#endif
      float s = al*(.30+.30*ar)+us*.07*(1.-al); kar = smoothstep(.80, 1.12, q*.80+s*(.55+.45*uSnow)+uSnow*.27)*(.55+.40*al); if (m == ${je.LED} || m == ${je.STOP} || m == ${je.LENS} || m == ${je.SINYAL}) kar *= .35; if (m == ${je.ICMAT}) kar *= .5; }
#endif
    if (kar > .004){ float e = gur(kp*.9)*.5+gur(kp*2.1)*.5; alb = mix(alb, ${QS}*(.82+.30*e), kar); ro = mix(ro, .78, kar); me *= 1.-kar; co *= 1.-kar; em *= 1.-.6*kar; n = normalize(n+(vec3(gur(kp*.8+9.), gur(kp*.8+27.), gur(kp*.8+51.))-.5)*.5*kar*smoothstep(2.5, .6, fw)); }
  }
  float nv = max(dot(n, V), .02), nvc = max(dot(nc, V), .02); vec3 R = reflect(-V, n), Rc = reflect(-V, nc);
  vec3 F0 = mix(vec3(m == ${je.BOYA} ? .004 : .04), alb, me), dif = alb*(1.-me)*Li*(1.+.35*alb*(1.-ao)); vec2 E = brdf(ro, nv); float so = clamp(pow(nv+ao, exp2(-16.*ro-1.))-1.+ao, 0., 1.); so = mix(so, 1., .06);
  vec3 c = dif+cevre(vP, R, ro)*(F0*E.x+E.y)*so;
  if (co > 0.){ float f0 = m == ${je.BOYA} ? .058 : .045, Fc = (f0+(1.-f0)*pow(1.-nvc, 5.))*co, sc = clamp(pow(nvc+ao, exp2(-16.*cr-1.))-1.+ao, 0., 1.); c = c*(1.-Fc)+cevre(vP, Rc, cr)*Fc*mix(sc, 1., .08); }
#ifdef GUNESLI
  // do\u011Frudan g\xFCne\u015F: mat pay, p\xFCr\xFCzl\xFC parlama, cilada keskin parlama. G\xF6lge: arac\u0131n kendisi ve \xF6b\xFCr ara\xE7lar (g\xF6lge haritas\u0131), kayalar (yerin pi\u015Fmi\u015F g\xF6lgesi)
  { float nl = max(dot(n, SUN), 0.), gs = golgeSabit(vP)*golgeArac(vP+normalize(vN)*.007); gs *= smoothstep(.02, .30, ao); if (gs > .002){ vec3 Hh = normalize(SUN+V); float nh = max(dot(n, Hh), 0.), vh = max(dot(V, Hh), 0.), a2 = max(ro*ro*ro*ro, .0012), dn = nh*nh*(a2-1.)+1.; vec3 Fs = F0+(1.-F0)*pow(1.-vh, 5.); float vis = .25/(mix(nl, 1., ro*.5)*mix(nv, 1., ro*.5)+.05); vec3 g = GUN*nl*(alb*(1.-me)+Fs*min(a2/(dn*dn)*vis, 30.)*.8);
    if (co > 0.){ float nlc = max(dot(nc, SUN), 0.), nhc = max(dot(nc, Hh), 0.), b2 = .0009, dc = nhc*nhc*(b2-1.)+1., Fk = (.04+.96*pow(1.-vh, 5.))*co; g = g*(1.-Fk)+GUN*nlc*Fk*min(b2/(dc*dc)*.25, 60.); } c += g*gs; } }
#endif
  c += em;
#ifdef CAMLI
  // saydam cam: yans\u0131ma + kenardan i\xE7eri y\xFCr\xFCyen k\u0131ra\u011F\u0131; kalan\u0131 arkas\u0131n\u0131 g\xF6sterir
  { float Fg = .075+.925*pow(1.-nvc, 5.), k = 1.-vUv.x, d = gur(l*.16)*.55+gur(l*.5)*.3+gur(l*1.3)*.15, b = smoothstep(.70, 1.18, k*(.62+uSnow*.35)+d*.60)*smoothstep(.0, .25, k); vec3 kr = ${t2}*Li*(.55+.6*d); b *= .82; c = cevre(vP, Rc, .03)*Fg*mix(1., .15, b)+kr*b;
#ifdef GUNESLI
 c += (KIR*1.1*b*max(dot(n, SUN), 0.)+Fg*.9*pow(max(dot(Rc, SUN), 0.), 900.)*14.)*GUN*golgeSabit(vP);
#endif
 gl_FragColor = vec4(c, clamp(Fg+b+.13, 0., 1.))*uSol; return; }
#endif
  gl_FragColor = vec4(haze(c, length(cameraPosition-vP)), kap);
}`,Zg=i=>i>>1^-(i&1);function i2(i){let t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=t.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),s=4+e,r={};for(let a in n.p){let{o,v:l,f:c,s:h,n:u}=n.p[a],d=s+o,f=(I,P)=>{let A=new P(l*I);for(let D=0;D<I;D++){let O=0,U=d+D*2*l,L=U+l;for(let k=0;k<l;k++)O=O+Zg(i[U+k]|i[L+k]<<8)|0,A[k*I+D]=O}return d+=2*I*l,A},p=I=>{let P=new Uint8Array(l*I);for(let A=0;A<I;A++){let D=0;for(let O=0;O<l;O++)D=D+Zg(i[d+A*l+O])&255,P[O*I+A]=D}return d+=I*l,P},v=f(3,Int16Array),m=f(2,Int16Array),g=f(2,Uint16Array),_=p(2),M=p(5),y=l<65536?new Uint16Array(c*3):new Uint32Array(c*3),b=0;for(let I=0;I<c*3;I++){let P=0,A=0,D;do D=i[d++],P|=(D&127)<<A,A+=7;while(D&128);y[I]=b-P,P||b++}let S=new Float32Array(l*3),x=new Uint8Array(l*4),E=new Uint8Array(l*4),R=h/32767;for(let I=0;I<l*3;I++)S[I]=v[I]*R;for(let I=0;I<l;I++){for(let P=0;P<4;P++)x[I*4+P]=M[I*5+P];E[I*4]=M[I*5+4],E[I*4+1]=_[I*2],E[I*4+2]=_[I*2+1]}let T=new ye;T.setAttribute("position",new zt(S,3)),T.setAttribute("nr",new zt(m,2,!0)),T.setAttribute("uv",new zt(g,2,!0)),T.setAttribute("tt",new zt(x,4,!0)),T.setAttribute("gm",new zt(E,4,!1)),T.setIndex(new zt(y,1)),r[a]=T}return{p:r,h:n,base:s}}async function s2(i){return i[0]===31&&i[1]===139?new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):i}function $g(i,t,e,n){let r=new ks(24,{type:Mn}),a=new as(.3,9e3,r);a.layers.mask=e.layers.mask,a.position.copy(e.position);let o=i.autoClear;i.autoClear=!0,a.update(i,t),i.autoClear=o;let l=new Uint16Array(576*4),c=new Float32Array(576*4),h=()=>({A:Array.from({length:4},()=>[0,0,0,0]),b:[[0,0,0],[0,0,0],[0,0,0],[0,0,0]]}),u=h(),d=h(),f=(v,m,g,_)=>{let M=[1,m[0],m[1],m[2]];for(let y=0;y<4;y++){for(let b=0;b<4;b++)v.A[y][b]+=M[y]*M[b]*_;for(let b=0;b<3;b++)v.b[y][b]+=M[y]*g[b]*_}};for(let v=0;v<6;v++){i.readRenderTargetPixels(r,0,0,24,24,l,v);for(let m=0;m<l.length;m++)c[m]=Fr.fromHalfFloat(l[m]);for(let m=0;m<24;m++)for(let g=0;g<24;g++){let _=2*(g+.5)/24-1,M=2*(m+.5)/24-1,y=Math.sqrt(1+_*_+M*M),b=1/(y*y*y),x=[[1,-M,-_],[-1,-M,_],[_,1,M],[_,-1,-M],[_,-M,1],[-_,-M,-1]][v].map(T=>T/y),E=(m*24+g)*4,R=[Math.min(c[E],4),Math.min(c[E+1],4),Math.min(c[E+2],4)];x[1]>0?(f(u,x,R,b),f(d,x,R,b)):f(d,x,n,b)}}r.dispose();let p=v=>{let m=v.A.map((g,_)=>[...g,...v.b[_]]);for(let g=0;g<4;g++){let _=g;for(let M=g+1;M<4;M++)Math.abs(m[M][g])>Math.abs(m[_][g])&&(_=M);[m[g],m[_]]=[m[_],m[g]];for(let M=0;M<4;M++)if(M!==g){let y=m[M][g]/m[g][g];for(let b=g;b<7;b++)m[M][b]-=y*m[g][b]}}return m.map((g,_)=>[g[4]/g[_],g[5]/g[_],g[6]/g[_]])};return{u:p(u),b:p(d)}}var zl=new V,r2=new V(0,1,0),Qe=new V,ys=new V,_s=new V,a2=(i=255,t=255,e=255,n=255)=>{let s=new Pn(new Uint8Array([i,t,e,n]),1,1);return s.needsUpdate=!0,s},o2=()=>{let t=new Uint8Array(32768),e=1234567;for(let s=0;s<t.length;s++)e=Math.imul(e^e>>>15,2246822519)+2654435769|0,t[s]=e>>>13&255;let n=new Fa(t,32,32,32);return n.format=Ei,n.type=an,n.minFilter=n.magFilter=Te,n.wrapS=n.wrapT=n.wrapR=es,n.unpackAlignment=1,n.generateMipmaps=!1,n.needsUpdate=!0,n},_u=class{constructor(t,e,n,s){this.rn=t,this.getir=s,this.hafif=!!s.hafif,this.kay={},this.dosya={};let r=c=>new re().set(c[1][0],c[2][0],c[3][0],c[1][1],c[2][1],c[3][1],c[1][2],c[2][2],c[3][2]),a=c=>new V(...c);this.U={uEnv:{value:e},uGur:{value:o2()},uA0:{value:a(n.u[0])},uA1:{value:r(n.u)},uB0:{value:a(n.b[0])},uB1:{value:r(n.b)},uG:{value:a(n.g)},uMirror:vs,...un,uParca:{value:a2(120,120,120)}};let o=this.golge=new Ir(new Uint8Array(5120*s.sira.length).fill(255),64,80,s.sira.length);o.format=Ei,o.type=an,o.magFilter=Te,o.minFilter=cn,o.generateMipmaps=!0,o.unpackAlignment=1,o.needsUpdate=!0,this.boyaS=new hi,this.boyaC=new bi(-1,1,1,-1,0,1),this.boyaU={b:{value:null},c:{value:null},r0:{value:new V},r1:{value:new V}};let l=new ee(new Bi(2,2),new ie({uniforms:this.boyaU,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D b, c; uniform vec3 r0, r1; varying vec2 v; void main(){ vec3 m = texture2D(b, v).rgb; vec4 s = texture2D(c, v); vec3 k = mix(r0, r1, m.r); k = mix(k, vec3(.0095,.010,.0115), m.g); vec3 t = mix(s.rgb/12.92, pow((s.rgb+.055)/1.055, vec3(2.4)), step(.04045, s.rgb)); k = mix(k, t*.92, s.a); gl_FragColor = vec4(sqrt(k), m.b); }"}));l.frustumCulled=!1,this.boyaS.add(l)}_al(t,e){return this.dosya[t]||(this.dosya[t]=e().catch(n=>{throw delete this.dosya[t],n}))}_model(t,e){return this._al(t+e,()=>this.getir.bin("arac-"+t+e+".json").then(s2).then(i2))}_temel(t){return this._al(t+":",async()=>{let e=this.hafif?"-h":"",[n,s,r,a]=await Promise.all([this._model(t,"-h"),...["b","c","y"].map(v=>this.getir.resim(t+"-"+v+e+".webp"))]),o=n.h,l=o.golge,c=o.yuva,h=v=>Uint8Array.from(atob(v),m=>m.charCodeAt(0)),u=(v,m,g)=>{let _=new Pn(v,m,g,Ei,an);return _.minFilter=_.magFilter=Te,_.unpackAlignment=1,_.needsUpdate=!0,_},d=h(l.d),f=u(d,l.nx,l.nz),p=u(h(c.d),c.nf,c.ny);return f.generateMipmaps=!0,f.minFilter=cn,p.wrapS=es,this.golge.image.data.set(d,5120*this.getir.sira.indexOf(t)),this.golge.needsUpdate=!0,this.kay[t]={h:o,p:[null,n.p,null],b:s,c:r,y:a,golge:f,yuva:p}})}async yukle(t){let e=await this._temel(t);return!this.hafif&&!e.p[0]&&(e.p[0]=(await this._model(t,"")).p),e}async yukleRakip(t){let e=await this._temel(t);return e.p[2]||(e.p[2]=(await this._model(t,"-u")).p),e}bosalt(t){for(let e in this.kay){let n=this.kay[e];for(let s of n.p)if(s)for(let r in s)s[r].dispose();for(let s of[n.b,n.c,n.y,n.golge,n.yuva])s.dispose()}this.kay={},this.dosya={},this.hafif=t}hazir(t){let e=this.kay[t];return!!e&&(this.hafif||!!e.p[0])}hazirRakip(t){let e=this.kay[t];return!!e&&!!e.p[2]}boya(t,e,n){let s=[...e,...n].join();if(t.renk===s)return;t.renk=s;let r=this.rn,a=this.boyaU;a.b.value=t.b,a.c.value=t.c,a.r0.value.set(...e),a.r1.value.set(...n);let o=r.getRenderTarget(),l=r.autoClear;r.setRenderTarget(t.rt),r.autoClear=!1,r.render(this.boyaS,this.boyaC),r.setRenderTarget(o),r.autoClear=l}},Bl=class{constructor(t,e=!1){this.depo=t,this.rakip=e,this.arac={},this.a=null,this.sec=null,this.U={...t.U,uAcc:{value:new V(.86,.85,.8)},uBrake:{value:0},uSnow:{value:.35},uYer:{value:0},uAr:{value:new ae(0,0,0,1)},uSol:{value:1},uKat:{value:1}},this.g=new rn,this.duz=[-1,-1],this.pv=null}yukle(t){return this.rakip?this.depo.yukleRakip(t):this.depo.yukle(t)}hazir(t){return this.rakip?this.depo.hazirRakip(t):this.depo.hazir(t)}kur(t){let e=this.depo.kay[t],{h:n,b:s,c:r,y:a}=e,o={id:t,K:e,h:n,b:s,c:r,gv:new rn,renk:"",parca:[]},l=this.rakip?s.image.width>>1:s.image.width;o.rt=new qe(l,l,{depthBuffer:!1,generateMipmaps:!0,minFilter:cn,magFilter:Te,anisotropy:8});let c={...this.U,uBoya:{value:o.rt.texture},uKab:{value:a},uGolge:{value:e.golge},uYuva:{value:e.yuva},uYuvaK:{value:0},uHiz:{value:0},uEks:{value:new V(1,0,0)},uTk:{value:new ae(1,0,1,1)},uLas:{value:new ae(n.r,n.dis||5,n.rj||n.r*.6,0)},uKarY:{value:new Tt(n.yw-n.r+40,n.yw+n.r*.75)}},h=(v,m={})=>new ie({uniforms:{...c,...m},defines:v,vertexShader:e2,fragmentShader:n2,side:Ae}),u=o.m=h({}),d=h({KABARTI:1,GOVDE:1}),f=v=>e.p[1][v]||e.p[0]&&e.p[0][v],p=(v,m)=>{let g={ad:v,mt:m,matrix:new de,L:[null,null,null],ayna:v==="govde"||v==="cam"||!!m.defines.TEKER};return o.parca.push(g),g};if(p("govde",d),f("cam")){let v=h({CAMLI:1});v.transparent=!0,v.depthWrite=!1,v.blending=rr,v.blendSrc=Or,v.blendDst=Hr,v.blendSrcAlpha=Xa,v.blendDstAlpha=Or,p("cam",v)}return o.w=[0,1,2,3].map(v=>{let m=v<2?"on":"arka",g={value:new ae(1,0,v%2?-1:1,n.hw*.001)},_={value:0},M={value:new V(1,0,0)},y=p(f("teker_"+m)?"teker_"+m:"teker",h({TEKER:1},{uTk:g,uYuvaK:{value:v<2?0:1},uHiz:_,uEks:M})),b={t:y,tk:g,hz:_,ek:M,e:void 0,iki:{}};f("porya_"+m)&&(b.porya=p("porya_"+m,u));for(let S in n.bag[m])!S.startsWith("amor")&&f(S)&&!(n.dingil&&(S==="rot"||S==="saft"))&&(b.iki[S]=p(S,u));return b.am=["amor","amor2"].filter(S=>n.bag[m][S]).map(S=>({k:S,o:[p("amU_"+m,u),p("amA_"+m,u),p("yay_"+m,u)]})),b}),n.dingil&&(o.din=["on","arka"].map(v=>{let m=n.bag[v],g={o:p("dingil_"+v,u),iki:{}};v==="on"&&f("cekme")&&(g.cek=p("cekme",u));for(let _ of["saft","rot"])m[_]&&f(_)&&(g.iki[_]=p(_,u));return g})),o.gv.visible=!1,this.g.add(o.gv),o}_agac(t){for(let e of t.parca)for(let n=0;n<3;n++)if(!e.L[n]&&t.K.p[n]&&t.K.p[n][e.ad]){let s=e.L[n]=new ee(t.K.p[n][e.ad],e.mt);s.matrix=e.matrix,s.matrixAutoUpdate=!1,s.frustumCulled=!1,s.visible=!1,e.mt.transparent&&(s.renderOrder=5),t.gv.add(s)}t.say=t.K.p.filter(Boolean).length}duzey(t,e){let n=this.sec;if(!n)return;let s=n.say!==n.K.p.filter(Boolean).length;if(s&&this._agac(n),!(!s&&this.duz[0]===t&&this.duz[1]===e&&n.az===this.depo.hafif)){this.duz=[t,e],n.az=this.depo.hafif;for(let r of n.parca){let a=r.L,o=a[t]||(t===0?a[1]:null),l=n.az&&!r.ayna?null:a[e]||(e===2&&r.ayna?a[1]:null);for(let c of a)c&&(c.layers.mask=(c===o?1<<Zr:0)|(c===l?1<<jS:0),c.visible=c.layers.mask!==0)}}}kay(t){let e=this.sec,n=this.a&&this.a.fiz;if(!e||!n)return[0,0];let s=e.kayma||(e.kayma=[e.h.tw*.001-n.tw,e.h.wb*.001-n.wb]);return[t%2?-s[0]:s[0],t<2?s[1]:-s[1]]}bosalt(){for(let t in this.arac){let e=this.arac[t];this.g.remove(e.gv),e.rt.dispose();for(let n of e.parca)n.mt.dispose()}this.arac={},this.sec=null,this.duz=[-1,-1]}silik(t,e){let n=this.sec,s=t<.999;if(this.U.uSol.value=t,this.U.uKat.value=Math.max(1,e),n&&!!n.sil!==s){n.sil=s;for(let r of n.parca)r.mt.transparent||(r.mt.alphaToCoverage=s)}}showAll(t){for(let e in this.arac)this.arac[e].gv.visible=t||this.arac[e]===this.sec}setCar(t,e,n){if(this.a=t,this.col=e||this.col,this.acc=n||this.acc,!this.hazir(t.id))return this.sec=null,this.showAll(!1),this.yukle(t.id).then(()=>{this.a===t&&(this.setCar(t),this.geldi&&this.geldi(t.id))},r=>{console.warn(r),this.a===t&&this.gelmedi&&this.gelmedi(t.id)}),!1;let s=this.sec=this.arac[t.id]||(this.arac[t.id]=this.kur(t.id));this.duz=[-1,-1],this.duzey(...this.rakip?[1,2]:this.depo.hafif?[1,1]:[0,1]),this.showAll(!1),this.depo.boya(s,this.col,this.acc),this.U.uAcc.value.set(...this.acc);for(let r of s.w)r.h=void 0;return this.pv=null,!0}_iki(t,e,n,s){Qe.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]);let r=Qe.length();Qe.divideScalar(r),ys.crossVectors(Qe,r2).normalize(),_s.crossVectors(ys,Qe);let a=r/s;t.matrix.set(Qe.x*a,_s.x,ys.x,e[0],Qe.y*a,_s.y,ys.y,e[1],Qe.z*a,_s.z,ys.z,e[2],0,0,0,1)}update(t,e,n=0){let s=this.sec;if(!s)return;let r=this.g,a=this.a,o=a.fiz,l=s.h,c=.001;r.position.set(t.p[0],t.p[1],t.p[2]),r.quaternion.set(t.q[0],t.q[1],t.q[2],t.q[3]);let h=this.U;h.uBrake.value+=((t.brk>.1?1:0)-h.uBrake.value)*Math.min(1,e*18),h.uYer.value=n,zl.set(0,0,1).applyQuaternion(r.quaternion);{let d=Math.hypot(zl.x,zl.z)||1;h.uAr.value.set(t.p[0],t.p[2],zl.x/d,zl.z/d)}for(let d=0;d<4;d++){let f=s.w[d],p=t.wh[d].e;f.h=f.h===void 0?p:f.h+(p-f.h)*Math.min(1,e*45)}{let d=0;for(let f of s.w)d=Math.max(d,f.h-o.e0-(l.pay||60)*c);for(let f of s.w)f.e=f.h-d;d>0&&(_s.set(0,d,0).applyQuaternion(r.quaternion),r.position.add(_s))}let u=l.dingil?[0,1].map(d=>{let f=o.drop+s.w[d*2].e,p=o.drop+s.w[d*2+1].e,v=Math.atan2(f-p,2*l.tw*c);return{y:(f+p)/2,a:v,c:Math.cos(v),s:Math.sin(v)}}):null;for(let d=0;d<4;d++){let f=s.w[d],p=d%2?-1:1,v=d<2,m=v?"on":"arka",g=l.bag[m],_=(v?l.wb:-l.wb)*c,M=u&&u[v?0:1],y=M?M.y+p*M.s*l.tw*c:o.drop+f.e,b=y-l.yw*c,S=v?t.steer:0,x=Math.cos(S),E=Math.sin(S),R=p*l.tw*c*(M?M.c:1),T=M?M.a:p*-(f.e-o.e0)*(l.kamber||0),I=Math.cos(T),P=Math.sin(T),A=t.wh[d].ang,D=Math.cos(A),O=Math.sin(A),U=[I*x,-P,I*E,P*x,I,P*E,-E,0,x];f.porya&&f.porya.matrix.set(U[0]*p,U[1],U[2],R,U[3]*p,U[4],U[5],y,U[6]*p,U[7],U[8],_,0,0,0,1);{let H=p>0?1:-1,Y=D,X=O*H,st=[H,0,0,0,Y,-X,0,H*X,H*Y];if(f.t.matrix.set(U[0]*st[0]+U[1]*st[3]+U[2]*st[6],U[0]*st[1]+U[1]*st[4]+U[2]*st[7],U[0]*st[2]+U[1]*st[5]+U[2]*st[8],R,U[3]*st[0]+U[4]*st[3]+U[5]*st[6],U[3]*st[1]+U[4]*st[4]+U[5]*st[7],U[3]*st[2]+U[4]*st[5]+U[5]*st[8],y,U[6]*st[0]+U[7]*st[3]+U[8]*st[6],U[6]*st[1]+U[7]*st[4]+U[8]*st[7],U[6]*st[2]+U[7]*st[5]+U[8]*st[8],_,0,0,0,1),f.tk.value.set(Y,X,H,l.hw*c),f.ek.value.set(U[0],U[3],U[6]).applyQuaternion(r.quaternion),e>0){let q=Math.abs(A-(f.a0??A))/e/60,B=Math.min(1,Math.max(0,(q*(l.nd||20)/6.283-.35)/1.9));f.a0=A,f.hz.value+=(B*B*(3-2*B)*.9-f.hz.value)*Math.min(1,e*14)}}let L=(H,Y=p)=>[H[0]*Y*c,H[1]*c,H[2]*c],k=(H,Y=p)=>{let X=H[0]*Y*c,st=(H[1]-l.yw)*c;return[X*M.c-st*M.s,M.y+X*M.s+st*M.c,H[2]*c]},z=H=>{let Y=(H[0]-l.tw)*p*c,X=H[2]*c-_;return[R+Y*x+X*E,H[1]*c+b,_-Y*E+X*x]};for(let H in f.iki){let Y=L(g[H][0]),X=M?k(g[H][1]):H==="rot"?z(g[H][1]):[g[H][1][0]*p*c,g[H][1][1]*c+b,g[H][1][2]*c];H==="rot"&&(Y[0]-=S*.022),this._iki(f.iki[H],Y,X,l.boy[H]*c)}for(let{k:H,o:Y}of f.am){let X=g[H],st=L(X[0]),q=M?k(X[1]):L(X[1]);M||(q[1]+=b*(X[1][0]-g.alt[0][0])/(g.alt[1][0]-g.alt[0][0])),Qe.set(st[0]-q[0],st[1]-q[1],st[2]-q[2]);let B=Qe.length();Qe.divideScalar(B),ys.set(-Qe.z*Qe.x,-Qe.z*Qe.y,1-Qe.z*Qe.z).normalize(),_s.crossVectors(Qe,ys);let[Z,rt]=l.yay[m].map(ut=>ut*c),nt=(ut,Bt,vt)=>ut.matrix.set(_s.x,Qe.x*vt,ys.x,Bt[0],_s.y,Qe.y*vt,ys.y,Bt[1],_s.z,Qe.z*vt,ys.z,Bt[2],0,0,0,1);nt(Y[0],st,1),nt(Y[1],q,1),nt(Y[2],[q[0]+Qe.x*rt,q[1]+Qe.y*rt,q[2]+Qe.z*rt],Math.max(.2,(B-Z-rt)/(l.yayL[m]*c))*l.yayL[m])}if(M&&!(d%2)){let H=s.din[v?0:1];H.o.matrix.set(M.c,-M.s,0,0,M.s,M.c,0,M.y,0,0,1,_,0,0,0,1);let Y=-.029*E;H.cek&&H.cek.matrix.set(M.c,-M.s,0,Y*M.c,M.s,M.c,0,M.y+Y*M.s,0,0,1,_,0,0,0,1);for(let X in H.iki){let st=k(g[X][1],1);X==="rot"&&(st[0]+=Y*M.c,st[1]+=Y*M.s),this._iki(H.iki[X],L(g[X][0],1),st,l.boy[X]*c)}}}}};var Jg={u:[[.3439,.3295,.3192],[.1522,.1413,.1529],[.0455,.2868,.7239],[-.1074,-.1238,-.1478]],b:[[.3299,.4049,.5546],[.0761,.0706,.0764],[.0608,.1379,.2803],[-.0537,-.0619,-.0739]]},jg={col:{u:[[.5107,.3963,.3474],[-.0254,-.0761,-.0994],[-.5991,-.4116,-.2245],[.1108,.0796,-.0137]],b:[[.37,.2459,.2015],[-.0127,-.038,-.0497],[-.3133,-.1345,.0224],[.0554,.0398,-.0069]]}};var l2=Kt?"vec3(.90,.93,.96)*(AMB_UP*.80+AMB_SD*.32)":`${ps(Ie.toz)}*(AMB_UP*.75+AMB_SD*.35+GUN*(.34+.30*pow(max(dot(normalize(vQ-cameraPosition), SUN), 0.), 6.)))`,c2=Kt?"vec3(1.05,1.10,1.15)*AMB_UP":`${ps(Ie.toz)}*.78*(AMB_UP+GUN*.5)`,Ol=!Kt,Mu=class{constructor(t=3600){this.max=t,this.n=0;let e=()=>new Float32Array(t);this.x=e(),this.y=e(),this.z=e(),this.vx=e(),this.vy=e(),this.vz=e(),this.l=e(),this.L=e(),this.s=e(),this.k=new Uint8Array(t),this.r=e();let n=new si;n.setAttribute("position",new zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(t*4),this.B=new Float32Array(t*4),this.C=new Float32Array(t*3);let s=(a,o)=>{let l=new ln(a,o);return l.setUsage(Oi),l};this.a=s(this.A,4),this.b=s(this.B,4),this.c=s(this.C,3),n.setAttribute("a",this.a),n.setAttribute("b",this.b),n.setAttribute("c",this.c),n.instanceCount=0,this.g=n;let r=new ie({transparent:!0,depthWrite:!1,blending:rr,blendSrc:Or,blendDst:Hr,uniforms:{tB:{value:null}},vertexShader:`attribute vec4 a; attribute vec4 b; attribute vec3 c; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; varying float vY; varying vec3 vQ; void main(){ vQ = a.xyz; vec4 q = viewMatrix*vec4(a.xyz, 1.); float s = sin(b.y), k = cos(b.y); vec2 e = mat2(k, s, -s, k)*position.xy;
      if (b.z > .5){ vec3 v = mat3(viewMatrix)*c; vec2 d = normalize(v.xy+1e-4); float l = 1.+min(length(v)*b.w, 7.); e = d*position.y*l+vec2(d.y, -d.x)*position.x*.55; } q.xy += e*a.w; vY = a.y+(transpose(mat3(viewMatrix))*vec3(e*a.w, 0.)).y${Ol?"-(b.z < .5 ? c.y : 0.)":""}; vU = position.xy; vB = b; vD = -q.z; vH = a.y; gl_Position = projectionMatrix*q; }`,fragmentShader:Ee+`uniform sampler2D tB; varying vec3 vQ; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; varying float vY; void main(){ float r = length(vU); if (r > 1.) discard; float a; vec3 c;
        if (vB.z < .5){ vec3 n = texture2D(tB, vU*.13+vB.y*.37).rgb; float d = 1.-r; a = smoothstep(0., .75, d)*(.30+1.1*smoothstep(.32, .70, n.r+(n.g-.5)*.5)); a *= vB.x*smoothstep(-.002, .055, vY); c = ${l2}; }
        else if (vB.z < 1.5){ a = smoothstep(1., .6, r)*vB.x; c = ${c2}; }
        else { a = smoothstep(1., .3, r)*vB.x*.75; c = mix(vec3(.10,.17,.20), vec3(.80,.92,1.05)*AMB_UP*1.25, .35+.65*smoothstep(.75, .2, length(vU-vec2(-.25,.3)))); }
        a *= smoothstep(.10, .45, vD); a = clamp(a, 0., 1.); if (a < .004) discard; gl_FragColor = vec4(haze(c, vD)*a, a); }`});this.o=new ee(n,r),this.o.frustumCulled=!1,this.o.renderOrder=6,this.o.layers.enable(wn),this.acc=[0,0,0,0],this.sun=0}put(t,e,n,s,r,a,o,l,c){let h=this.n;h>=this.max?h=Math.floor(Math.random()*this.max):this.n++,this.x[h]=t,this.y[h]=e,this.z[h]=n,this.vx[h]=s,this.vy[h]=r,this.vz[h]=a,this.s[h]=o,this.l[h]=0,this.L[h]=l,this.k[h]=c,this.r[h]=Math.random()*6.283}wheel(t,e,n=this.acc,s=1){let r=Math.random;for(let a=0;a<4;a++){let o=t.wh[a];if(!o.on||o.t<0){n[a]=0;continue}let l=o.slip,c=t.speed,h=o.t===2?2.2:o.t===1||o.t===3?1.05:.55,u=(Math.max(0,l-.7)*22+(o.t===2?c*7:c*.9))*h;u=Math.min(u,Ol?30+27*c:230)*s,n[a]+=u*e;let d=Math.floor(n[a]);n[a]-=d,d>9&&(d=9);let f=t.R,p=f[2],v=f[8],m=f[0],g=f[6];for(let _=0;_<d;_++){let M=-o.sx*(.1+.34*r()),y=-o.sy*(.12+.3*r()),b=.22+.1*l,S=t.v[0]*.3+p*M+m*y+(r()-.5)*b,x=t.v[2]*.3+v*M+g*y+(r()-.5)*b,E=.25+r()*(.35+.2*Math.min(6,l))*(o.t===2?1.35:1),R=r(),T=(r()-.5)*.06,I=(r()-.5)*.06;Ol&&R<.3*Math.min(1,.12+c*.2)?this.put(o.gx+T,.02+o.gy,o.gz+I,S*.8,E*1.1,x*.8,.05+.07*r(),1+1.5*r(),3):R<.68?this.put(o.gx+T,.012+o.gy,o.gz+I,S,E*.75,x,.02+.03*r(),.45+.75*r(),0):this.put(o.gx+T,.012+o.gy,o.gz+I,S*1.35,E*1.5,x*1.35,.0022+.0042*r()**2,.35+.5*r(),1)}}}puff(t,e,n,s,r,a,o){let l=Math.random;for(let c=0;c<a;c++){let h=l()*6.283,u=o*(.4+l());this.put(t+Math.cos(h)*.09,e+.015,n+Math.sin(h)*.09,s*.35+Math.cos(h)*u,.2+l()*o*.55,r*.35+Math.sin(h)*u,.03+.05*l(),.5+.7*l(),0),c%2&&this.put(t,e+.02,n,s*.5+Math.cos(h)*u*1.6,.6+l()*o*1.4,r*.5+Math.sin(h)*u*1.6,.003+.005*l(),.6*l()+.3,1)}}splash(t,e,n,s,r){let a=Math.random;for(let o=0;o<260*Math.min(1.3,r);o++){let l=a()*6.283,c=(.3+1.4*a())*(.6+r*.7),h=a()**.6;this.put(t+Math.cos(l)*.14*a(),On+.01,e+Math.sin(l)*.2*a(),n*.28*a()+Math.cos(l)*c,(1.1+2.6*h)*(.55+.45*r),s*.28*a()+Math.sin(l)*c,.004+.012*a()**2,.5+.8*a(),2)}for(let o=0;o<40;o++){let l=a()*6.283,c=.4+a();this.put(t+Math.cos(l)*.1,On+.03,e+Math.sin(l)*.1,Math.cos(l)*c,.5+1.3*a(),Math.sin(l)*c,.05+.06*a(),.4+.5*a(),0)}}update(t){let{A:e,B:n,C:s}=this,r=0;for(let a=0;a<this.n;a++){let o=this.l[a]+t;if(o>=this.L[a])continue;let l=this.k[a],c=l===0?2.6:l===1?.9:l===3?1.5:.35,h=l===0?1.5:l===3?.25:9.81,u=this.vx[a]*Math.exp(-c*t),d=this.vz[a]*Math.exp(-c*t),f=this.vy[a]*(l===0?Math.exp(-2*t):l===3?Math.exp(-1.6*t):1)-h*t,p=this.y[a]+f*t,v=this.x[a]+u*t,m=this.z[a]+d*t,g=Ol?Zn(v,m):0;if(p<g+.004){if(l===2&&wi(v,m))continue;p=g+.004,f=l===1?-f*.35:0,u*=.75,d*=.75}this.x[r]=v,this.y[r]=p,this.z[r]=m,this.vx[r]=u,this.vy[r]=f,this.vz[r]=d,this.l[r]=o,this.L[r]=this.L[a],this.s[r]=this.s[a],this.k[r]=l,this.r[r]=this.r[a];let _=o/this.L[a],M=l===0?this.s[a]*(1+4.2*Math.sqrt(_)):l===3?this.s[a]*(1+4.6*Math.sqrt(_)):this.s[a];e[r*4]=v,e[r*4+1]=Math.max(p,g+M*.3),e[r*4+2]=m,e[r*4+3]=M,n[r*4]=l===3?.15*(1-_)**1.5*Math.min(1,o*9):l===0?.3*(1-_)**1.3*Math.min(1,o*26):Math.min(1,(1-_)*3),n[r*4+1]=this.r[a],n[r*4+2]=l===3?0:l,n[r*4+3]=l===2?.55:.3,s[r*3]=u,s[r*3+1]=Ol&&l===0||l===3?g:f,s[r*3+2]=d,r++}this.n=r,this.g.instanceCount=r;for(let[a,o]of[[this.a,4],[this.b,4],[this.c,3]])a.clearUpdateRanges(),a.addUpdateRange(0,Math.max(1,r)*o),a.needsUpdate=!0}clear(){this.n=0}};var lo={motor:{ton:2443.8,oran:[.36,.62,1]},disli:4825,loops:{motor2:{a:.14,P:2.141156,dBA:-24},motor1:{a:2.73116,P:2.207313,dBA:-24},motor0:{a:5.38847,P:2.419281,dBA:-24},disli:{a:8.25775,P:2.078031,dBA:-24},aktar:{a:10.78578,P:4,dBA:-24},kayma:{a:15.23578,P:5,dBA:-24},citir:{a:20.68578,P:4,dBA:-25.6},kar:{a:25.13578,P:6,dBA:-26.4},hava:{a:31.58578,P:7,dBA:-24}},ones:{cat0:[39.03578,.304,0],cat1:[39.43978,.344,0],cat2:[39.88378,.364,0],cat3:[40.34778,.404,0],cat4:[40.85178,.51,0],cat5:[41.46178,.43,0],ping0:[41.99178,2.2,0],ping1:[44.29178,2.2,0],ping2:[46.59178,2.4,0],ping3:[49.09178,2.6,0],ping4:[51.79178,2.6,0],gum0:[54.49178,1.2,0],su0:[55.79178,2.4,-9],su1:[58.29178,1.7,-.3],su2:[60.09178,.8361,-.9],su3:[61.02788,1.0507,-4],tok0:[62.17859,.344,-4.4],tok1:[62.62259,.344,-2.5],tok2:[63.06659,.344,-5.1],tok3:[63.51059,.344,-3.1],tok4:[63.95459,.344,-5.2],carp0:[64.39859,.366,-.5],carp1:[64.86459,.606,0],carp2:[65.57059,.486,0],carp3:[66.15659,.486,0],carp4:[66.74259,.666,0],carp5:[67.50859,.266,0],servo0:[67.87459,.13,0],servo1:[68.10456,.17,0],servo2:[68.37456,.1,0],servo3:[68.57456,.21,0],kar0:[68.88456,.3713,0],kar1:[69.35591,.3713,0],kar2:[69.82725,.3713,0],kar3:[70.29859,.3713,-.9],kar4:[70.76994,.3713,0],bip:[71.24128,.4244,0],say:[71.76569,.24,0],basla:[72.10569,.85,0],tur:[73.05569,1.6,0],turiyi:[74.75569,1.8,0],bitis:[76.65569,2.9489,0],rekor:[79.70462,3.3328,0],can:[83.13747,3.1587,0],kab:[86.39619,2.7,0],ters:[89.19619,.47,0],vuu:[89.76619,.4261,0],gum1:[90.29225,.5268,-6.5],gum2:[90.91906,.5413,-9.8],tik:[91.56034,.0971,-.8],sec:[91.75747,.0496,0],cik:[91.90706,.061,0]},ruzgar:{P:40},kaynak:["125401","151470","262770","263913","269251","321412","364700","444017","444018","455105","504585","52143","52146","52147","52148","52149","52150","52151","655958","723999","impact-sounds","interface-sounds","kenney","oga"]};var tn={bpm:143,olcu:1.678321678,blok:8,son:96,fs:48e3,kare:1152,bayt:384,bas:10321,kareler:6732};var Wi=tn.olcu,co=.008,bu=.003,h2=2.5,Qg=5,rp=i=>Math.pow(10,i/20),u2=Wi/4,Eu=Wi/2,Hl=3*Eu,tv=[0,.5,1],f2=rp(-5),Su=class{constructor(){this.raw=null,this.c=null,this.par=[],this.blok=new Map,this.sinir=5,this.im={a:40,t:0},this.m="",this.izg=0,this.vurus=-9,this.ikinci=!1,this.islak=!1,this.durak=!1,this.duzey=2,this.sayac=0;try{let t=localStorage.getItem("buzrc.muzik");t!==null&&+t>=0&&+t<=2&&(this.duzey=+t)}catch{}}kur(t,e){let n=(l,c)=>{let h=t.createGain();return h.gain.value=l,h.connect(c),h},s=l=>{let c=t.createBiquadFilter();return c.type="lowpass",c.frequency.value=700,c.Q.value=.55,c.connect(l),c};this.c=t,this.par=[],this.duz=n(tv[this.duzey],e),this.kisma=n(1,this.duz),this.hal=n(0,this.kisma);let r=s(this.hal),a=s(r);this.f=[a.frequency,r.frequency],this.gir=a,this.tavan=Math.min(2e4,t.sampleRate*.45);let o=this.m;this.m="",o&&this.mod(o)}yukle(t){this.raw=t,this.tik()}kare0(t){return Math.max(0,Math.floor((tn.bas+t*tn.blok*Wi*tn.fs)/tn.kare)-Qg)}coz(t){let e=this.blok.get(t);if(e)return e.son=++this.sayac,e.p;if(!this.raw||!this.c)return null;let n=this.kare0(t),s=Math.min(tn.kareler,Math.ceil((tn.bas+(t+1)*tn.blok*Wi*tn.fs)/tn.kare)+Qg),r=this.raw.slice(n*tn.bayt,s*tn.bayt);if(e={buf:null,son:++this.sayac,p:null},this.blok.set(t,e),e.p=new Promise((a,o)=>{let l=this.c.decodeAudioData(r,a,o);l&&l.catch&&l.catch(o)}).then(a=>{e.buf=a},a=>{console.warn("m\xFCzik par\xE7as\u0131 \xE7\xF6z\xFClemedi",t,a),e.bozuk=!0}),this.blok.size>this.sinir){let a=null;for(let[o,l]of this.blok)l.buf&&o!==t&&(!a||l.son<a[1].son)&&(a=[o,l]);a&&this.blok.delete(a[0])}return e.p}sonraki(t){return this.m==="menu"||this.m==="bitti"?t>=56||t<40?40:t:this.m==="son"?t>=tn.son?64:t:t===80&&!this.ikinci?(this.ikinci=!0,0):t>=tn.son?0:t}koy(t,e,n,s){let r=this.c,a=Math.floor(t/tn.blok+1e-9),o=r.createBufferSource(),l=r.createGain(),c=n-bu-co,h=n+(e-t)*Wi,u=Math.max(r.currentTime,c),d=(tn.bas+t*Wi*tn.fs-this.kare0(a)*tn.kare)/tn.fs+(u-n);o.buffer=s,o.connect(l),l.connect(this.gir),l.gain.setValueAtTime(0,u),l.gain.linearRampToValueAtTime(1,u+co),l.gain.setValueAtTime(1,h-bu-co),l.gain.linearRampToValueAtTime(0,h-bu),o.start(u,Math.max(0,d)),this.par.push({a:t,b:e,t:n,te:h,s:o,g:l}),this.izg=n+(Math.ceil(t-1e-9)-t)*Wi}kes(t){for(let e of this.par)if(!(e.te<=t+.001)){if(e.t>=t-.001){e.g.disconnect();try{e.s.stop()}catch{}}else{let n=Math.max(this.c.currentTime,t-bu-co);e.g.gain.cancelScheduledValues(n),e.g.gain.setValueAtTime(1,n),e.g.gain.linearRampToValueAtTime(0,n+co);try{e.s.stop(n+co+.01)}catch{}}e.te=Math.min(e.te,t)}this.par=this.par.filter(e=>e.te>e.t)}gecis(t,e){this.kes(e),this.im={a:t,t:e},this.tik()}olcuBasi(t=.05){let e=this.c.currentTime+t;return this.izg+Math.ceil((e-this.izg)/Wi-1e-6)*Wi}sekizlik(t=.02){if(!this.c||!this.calar())return 0;let e=this.c.currentTime,n=u2/2;return this.izg+Math.ceil((e+t-this.izg)/n)*n-e}calar(){if(!this.c||!this.duzey)return!1;let t=this.c.currentTime;return this.par.some(e=>e.t<=t&&e.te>t)}tik(){let t=this.c;if(!t||!this.raw||!this.m)return;let e=t.currentTime;this.par.length&&this.par[0].te<e-.3&&(this.par=this.par.filter(n=>n.te>e-.3));for(let n=0;n<6&&this.im.t<e+h2;n++){let s=this.im;if(s.t<e+.012){let l=Math.ceil(s.a+1e-9)-s.a||1;s.a+=l,s.t+=l*Wi,Math.abs(s.a%tn.blok)<1e-6&&(s.a=this.sonraki(s.a)),n--;continue}let r=Math.floor(s.a/tn.blok+1e-9),a=this.blok.get(r);if(!a||!a.buf){if(a&&a.bozuk){this.raw=null;return}this.coz(r);break}a.son=++this.sayac;let o=(r+1)*tn.blok;this.koy(s.a,o,s.t,a.buf),this.im={a:this.sonraki(o),t:s.t+(o-s.a)*Wi}}this.coz(Math.floor(this.im.a/tn.blok+1e-9))}hazirla(...t){for(let e of t)this.coz(e)}renk(t){let e=this.c;if(!e)return;let n=e.currentTime,s=this.m,r=this.durak?[480,-11,.1]:this.islak?[360,0,.05]:s==="menu"?[900,-2,.3]:s==="bitti"?[3200,-2,.5]:s==="say"?[this.tavan,0,.3]:[this.tavan,0,.16];for(let l of this.f){let c=Math.max(60,l.value);l.cancelScheduledValues(n),l.setValueAtTime(c,n),s==="say"&&!this.durak?l.exponentialRampToValueAtTime(r[0],n+(t||.4)):l.setTargetAtTime(r[0],n,r[2])}let a=this.hal.gain,o=a.value;a.cancelScheduledValues(n),a.setValueAtTime(o,n),a.setTargetAtTime(f2*rp(r[1]),n,s==="say"?.12:r[2])}kis(t,e=.12,n=.22){if(!this.c)return;let s=this.kisma.gain,r=this.c.currentTime;if(s.cancelAndHoldAtTime)s.cancelAndHoldAtTime(r);else{let a=s.value;s.cancelScheduledValues(r),s.setValueAtTime(a,r)}s.setTargetAtTime(rp(-t),r,.012),s.setTargetAtTime(1,r+e,n)}mod(t){let e=this.m;if(t===e&&t!=="say")return;this.m=t;let n=this.c;if(!n)return;let s=n.currentTime;if(t==="menu")this.islak=!1,this.par.length?this.gecis(40,this.olcuBasi()):this.im={a:40,t:s+.08},this.hazirla(5,6,7,8);else if(t==="say"){let r=s+.04;this.islak=!1,this.ikinci=!1,this.vurus=r+Hl,this.gecis(62.5,r),this.hazirla(7,8)}else t==="yaris"?Math.abs(s-this.vurus)>.6&&this.gecis(64,s+.015):t==="son"?this.gecis(63,this.olcuBasi()):t==="bitti"&&(this.islak=!1,this.kis(10,2.3,.6),this.gecis(40,this.olcuBasi(.4)));this.renk(Hl),this.tik()}sayimYeri(){return this.c&&this.m==="say"&&this.par.length?Hl-(this.vurus-this.c.currentTime):null}su(t){t!==this.islak&&(this.islak=t,this.renk())}dur(t){t!==this.durak&&(this.durak=t,this.renk())}setDuzey(t){this.duzey=t;try{localStorage.setItem("buzrc.muzik",String(t))}catch{}this.c&&this.duz.gain.setTargetAtTime(tv[t],this.c.currentTime,.06)}};var ap=i=>Math.pow(10,i/20),Ve=(i,t,e)=>Math.min(e,Math.max(t,i)),mi=(i,t,e)=>{let n=Ve((e-i)/(t-i),0,1);return n*n*(3-2*n)},Oe=(i,t)=>i+Math.random()*(t-i),Tu=[0,.42,1],d2=-24,ev=lo.motor.oran,p2=lo.motor.ton,m2=3.83,g2=.72,nv={perde:1,motor:1,disli:1,aktar:1,top:17.2,tok:1,alt:.35},wu=class{constructor(){this.level=2,this.ok=!1,this.raw=null,this.err="",this.v=nv,this.rs=0,this.st=0,this.servoT=0,this.wet=0,this.pingT=14,this.live=!1,this.bik=0,this.th0=0,this.hv=0,this.vu=!1,this.sus=!1,this.uyk=!1,this.muz=new Su;try{let t=localStorage.getItem("buzrc.ses2");t!==null&&+t>=0&&+t<=2&&(this.level=+t)}catch{}}async load(t){try{let[e,n]=await Promise.all([t("ses.mp3"),t("ruzgar.mp3")]);this.raw=[e,n];let s=window.AudioContext||window.webkitAudioContext;if(!s){this.err="taray\u0131c\u0131 ses desteklemiyor";return}await this.build(new s)}catch(e){this.err=String(e&&e.message||e),console.warn("ses y\xFCklenemedi",e)}}async loadMuz(t){try{let e=await t("muzik.mp3");this.muz.yukle(e)}catch(e){console.warn("m\xFCzik y\xFCklenemedi",e)}}decode(t,e){return new Promise((n,s)=>{let r=t.decodeAudioData(e.slice(0),n,s);r&&r.catch&&r.catch(s)})}async build(t){let[e,n]=await Promise.all([this.decode(t,this.raw[0]),this.decode(t,this.raw[1])]);this.ctx=t,this.buf=e,this.wbuf=n;let s=e.getChannelData(0),r=Math.min(s.length,Math.round(e.sampleRate*.13)),a=0,o=0;for(let D=0;D<r;D++){let O=Math.abs(s[D]);O>o&&(o=O,a=D)}this.base=o>.12?a/e.sampleRate:.02;let l=(D,O)=>{let U=t.createGain();return U.gain.value=D,U.connect(O),U},c=(D,O,U,L)=>{let k=t.createBiquadFilter();return k.type=D,k.frequency.value=O,k.Q.value=U,k.connect(L),k},h=t.createWaveShaper(),u=2049,d=new Float32Array(u),f=.72;for(let D=0;D<u;D++){let O=D/(u-1)*2-1,U=Math.abs(O);d[D]=Math.sign(O)*(U<=f?U:f+(1-f)*Math.tanh((U-f)/(1-f)))}h.curve=d,h.connect(t.destination),this.btn=l(Tu[this.level]*1.6,h),this.muz.kur(t,h),clearInterval(this.saat),t.startRendering||(this.saat=setInterval(()=>this.muz.tik(),200));let p=t.createDynamicsCompressor();p.threshold.value=-12,p.knee.value=10,p.ratio.value=6,p.attack.value=.005,p.release.value=.18,p.connect(l(ap(-m2),h));let v=this.out=l(0,p),m=this.dog=l(0,h);this.fx=l(1.6,v);let g=t.createDelay(.02);g.delayTime.value=Math.floor(.006*t.sampleRate)/t.sampleRate,g.connect(m),this.fx.connect(l(.3,c("highpass",180,.6,g))),this.inc=l(1.6,v),this.sug=l(1,this.fx),this.ui=l(2.4,v),this.amb=l(1,v),this.far=c("lowpass",1700,.5,l(1.5,v));let _=l(0,v),M=c("peaking",1200,1.5,_),y=c("lowpass",2e3,.6,M),b=c("lowpass",2e3,.6,y);this.mg=_.gain,this.mf=[b.frequency,y.frequency],M.gain.value=-10,this.nt=M.frequency,this.mot=["motor0","motor1","motor2"].map(D=>this.loop(D,b)),this.sub=this.loop("motor2",b);let S=l(0,v),x=c("lowpass",3e3,.5,S);this.gg=S.gain,this.gf=x.frequency,this.gear=this.loop("disli",c("highpass",500,.5,x)),this.gear.g.value=this.gear.k;let E=l(0,v);this.dg=E.gain,this.drv=this.loop("aktar",E),this.drv.g.value=this.drv.k;let R=(D,O)=>{if(!t.createStereoPanner)return O;let U=t.createStereoPanner();return U.pan.value=D,U.connect(O),U},T=this.ty=l(1,v),I=c("highpass",300,.5,T);this.scr=[-.6,.6].map(D=>this.loop("kayma",R(D,I)));let P=c("lowpass",1100,.5,T);this.roll=this.loop("kayma",P),this.rollF=P.frequency,this.crk=this.loop("citir",T),this.snw=this.loop("kar",T),this.air=this.loop("hava",this.amb),this.rk=[0,1,2].map(D=>{let O=null,U=v;t.createStereoPanner&&(O=t.createStereoPanner(),O.connect(v),U=O);let L=l(0,U),k=c("lowpass",2500,.5,L),z=this.loop(D===1?"motor1":"motor2",k),H=this.loop("aktar",k);return z.g.value=z.k,H.g.value=H.k*.8,{g:L.gain,f:k.frequency,p:O&&O.pan,m:z,a:H,o:ev[D===1?1:2],rs:0,u:9}});let A=c("highpass",120,.7,this.amb);this.wind=[0,1].map(D=>{let O=t.createBufferSource();O.buffer=n,O.loop=!0,O.loopStart=.2,O.loopEnd=.2+lo.ruzgar.P;let U=t.createGain();U.gain.value=0,O.connect(U);let L=A;if(t.createStereoPanner){let k=t.createStereoPanner();k.pan.value=D?.75:-.75,k.connect(A),L=k}return U.connect(L),O.start(0,.2+(D?17.3:3.1)),U.gain}),this.ok=!0,this.setLevel(this.level)}loop(t,e){let n=this.ctx,s=lo.loops[t],r=n.createBufferSource(),a=n.createGain();return r.buffer=this.buf,r.loop=!0,r.loopStart=this.base+s.a+.12,r.loopEnd=r.loopStart+s.P,a.gain.value=0,r.connect(a),a.connect(e),r.start(0,r.loopStart+Math.random()*s.P*.9),{g:a.gain,r:r.playbackRate,k:ap(d2-s.dBA)}}play(t,e=1,n=1,s=0,r=0,a=this.fx){if(!this.ok||this.level===0)return;a===void 0&&(a=this.fx);let o=lo.ones[t];if(!o)return;let l=this.ctx,c=l.currentTime+r,h=l.createBufferSource(),u=l.createGain();if(h.buffer=this.buf,h.playbackRate.value=n,u.gain.value=e*ap(-o[2]),h.connect(u),s&&l.createStereoPanner){let d=l.createStereoPanner();d.pan.value=Ve(s,-1,1),u.connect(d),d.connect(a)}else u.connect(a);h.start(c,Math.max(0,this.base+o[0]-.003),o[1]+.006)}any(t,e){return t+Math.floor(Math.random()*e)}start(){if(this.ok){this.uyk=!1;try{if(this.ctx.state!=="running"&&this.ctx.resume){let t=this.ctx.resume();t&&t.catch&&t.catch(()=>{})}}catch{}}}setCar(t){this.v=Object.assign({},nv,t||{})}setLevel(t){this.level=t;try{localStorage.setItem("buzrc.ses2",String(t))}catch{}if(this.ok){let e=this.ctx.currentTime;this.sus||this.cikis(Tu[t],.05),this.btn.gain.setTargetAtTime(Tu[t]*1.6,e,.02)}}next(){return this.setLevel((this.level+2)%3),this.level}pause(t){this.sus=t,this.muz.dur(t),this.ok&&this.cikis(t?0:Tu[this.level],.04)}cikis(t,e){for(let n of[this.out,this.dog])n.gain.setTargetAtTime(t,this.ctx.currentTime,e)}uyu(t){if(!this.ok||!this.ctx.suspend||this.ctx.startRendering||t===this.uyk)return;this.uyk=t;let e=this.ctx;if(t)setTimeout(()=>{this.uyk&&e.state==="running"&&e.suspend().catch(()=>{})},90);else if(e.state==="suspended"&&e.currentTime>0){let n=e.resume();n&&n.catch&&n.catch(()=>{})}}update(t,e,n){if(!this.ok)return;let s=this.ctx,r=s.currentTime,a=(X,st,q=.035)=>X.setTargetAtTime(st,r,q),o=this.v,l=t.speed;this.live=n;let c=n?Ve(t.thr+(t.brk>0&&t.vf<.6?.55*t.brk:0),0,1):0,h=Ve(t.rpm/o.top,0,1.3);this.rs+=(h-this.rs)*(1-Math.exp(-e*22));let u=this.rs;this.wet+=((t.wet?1:0)-this.wet)*(1-Math.exp(-e*(t.wet?9:3)));let d=1-this.wet,f=o.perde*(.17+.9*Math.pow(u,.82))*(1-.035*(1-c)),p=Math.log(f),v=mi(Math.log(.4),Math.log(.55),p),m=mi(Math.log(.68),Math.log(.9),p),g=[1-v,v*(1-m),v*m];for(let X=0;X<3;X++)a(this.mot[X].r,Ve(f/ev[X],.25,3),.03),a(this.mot[X].g,Math.sqrt(g[X])*this.mot[X].k,.04);a(this.sub.r,Ve(f*.5,.08,1.5),.03),a(this.sub.g,o.alt*this.sub.k,.05);let _=c>.6&&Math.abs(c-this.th0)<.2;this.th0+=(c-this.th0)*(1-Math.exp(-e*3)),this.bik+=((_?1:0)-this.bik)*(1-Math.exp(-e/(_?2.2:.22)));let M=1-.36*this.bik,y=.26+.74*Math.pow(c,.7),b=this.muz.duzey?.84:1;a(this.mg,n?g2*b*M*o.motor*mi(.012,.11,u)*y*(.55+.45*Math.min(1,u))*(.25+.75*d):0,.045),a(this.nt,Ve(p2*f,120,5e3),.03);let S=(650+4700*Math.min(1.1,u)*(.42+.58*c)+700*c)*(.12+.88*d);a(this.mf[0],S,.05),a(this.mf[1],S*1.25,.05),a(this.gear.r,Ve(f*.92,.2,2.6),.03),a(this.gg,n?.24*b*M*o.disli*mi(.03,.32,u)*(.5+.5*Math.min(1,u))*(.6+.4*c)*d:0,.05),a(this.gf,1500+5e3*Math.min(1,u),.06),a(this.drv.r,Ve(Math.sqrt(o.perde)*(.78+.47*Math.min(1.1,u)),.6,1.5),.05),a(this.dg,n?.72*b*M*o.aktar*mi(.02,.25,u)*(.45+.55*c)*d:0,.05);let x=0,E=0,R=0,T=0,I=0,P=0,A=[0,0];for(let X=0;X<4;X++){let st=t.wh[X];if(!st.on)continue;I++;let q=Math.min(9,st.slip);st.t===2?R+=1:(P+=q,A[X%2]+=q,st.t===3?T+=1:st.t===0?x+=1:E+=1)}let D=0,O=0,U=0;if(!Kt){for(let X of t.wh)X.on&&(X.t===4?O++:X.t===2?(U++,D+=X.yum?1:.7):D+=.42);x=E=T=0,E=O,R=0}let L=P/4,k=(E+T)/4,z=n||l>.5?1:0;for(let X=0;X<2;X++){let st=this.scr[X],q=A[X]/2;a(st.g,z*st.k*(Kt?1.2:.62)*mi(.7,6.5,q)*(.75+.5*k)*d,.05),a(st.r,Ve(.82+.045*q+.008*l+.03*X,.8,1.4)*(Kt?1:.68),.08)}a(this.roll.g,z*this.roll.k*.55*(I/4)*mi(.8,13,l)*(x+E+T>0||D>0?1:.3),.07),a(this.roll.r,Ve(.55+.03*l,.5,1.1),.1),a(this.rollF,500+75*l,.1),a(this.crk.g,z*this.crk.k*(Kt?1:.35)*(.55*(E/4)*mi(1,10,l)+1.1*(T/4)*(.5+.5*mi(0,5,l))),.06),a(this.crk.r,Ve(.85+.02*l,.8,1.3),.1),a(this.snw.g,z*this.snw.k*1.3*((R+D)/4)*mi(.4,7,l+L),.05),a(this.snw.r,Ve(.85+.025*l,.8,1.35)*(Kt?1:.74),.1),Kt||(R=U>2?3:0),R>this.sn0&&l>2.5&&n&&this.play(this.any("kar",5),Ve(.25+.05*l,.3,.9),Oe(.9,1.15),Oe(-.3,.3)),this.sn0=R,this.hv=I===0&&!t.wet?this.hv+e:0,I?this.vu=!1:n&&!this.vu&&this.hv>.05&&l>4&&t.v[1]>.8&&(this.vu=!0,this.play("vuu",Ve(.6+.08*l,.7,1.4),Oe(.86,1.04),Oe(-.15,.15))),this.muz.su(n&&!!t.wet),this.muz.tik(),a(this.air.g,this.air.k*.22*mi(2.5,17,l)*(.3+.7*d),.25),a(this.air.r,Ve(.85+.012*l,.8,1.15),.3);let H=.75+.22*Math.sin(r*.13)+.13*Math.sin(r*.31+1);a(this.wind[0],H,.6),a(this.wind[1],H*.9,.6),this.servoT-=e;let Y=Math.abs(t.steer-this.st)/Math.max(e,.001);this.st=t.steer,n&&Y>2.6&&this.servoT<=0&&!t.wet&&(this.servoT=Oe(.16,.3),this.play(this.any("servo",4),Ve(.14+.03*Y,.16,.42)*o.motor,Oe(.92,1.12),0,0,this.inc)),this.pingT-=e*(n?.6+.9*mi(3,14,l):.35),this.pingT<0&&(this.pingT=Oe(11,24),Kt&&this.sing(Oe(.5,1)))}rakipler(t,e,n){if(!this.ok)return;let s=this.ctx.currentTime;this.rk.forEach((r,a)=>{let o=t[a];if(!o||!n||o.c.wet||o.u>60){if(r.on!==!1&&(r.g.setTargetAtTime(0,s,.08),r.on=!1),!o)return}else r.on=!0;let l=o.a.ses,c=Ve(o.c.thr,0,1),h=Ve(o.c.rpm/l.top,0,1.2);r.rs+=(h-r.rs)*(1-Math.exp(-e*14));let u=e>0?Ve((r.u-o.u)/e,-16,16):0;r.u=o.u,r.d=(r.d||0)+(u-(r.d||0))*Math.min(1,e*5);let d=343/(343-r.d*1.6);r.m.r.setTargetAtTime(Ve(l.perde*(.17+.9*Math.pow(r.rs,.82))/r.o*d,.25,3),s,.05),r.a.r.setTargetAtTime(Ve(Math.sqrt(l.perde)*(.78+.47*r.rs)*d,.6,1.6),s,.06),r.f.setTargetAtTime(Ve((900+4200*r.rs)/(1+o.u/9),220,6e3),s,.08),r.p&&r.p.setTargetAtTime(o.pan,s,.07),r.on&&r.g.setTargetAtTime(.63*l.motor*mi(.01,.12,r.rs)*(.4+.6*c)*(.5+.5*Math.min(1,r.rs))/(1+Math.pow(o.u/2.4,1.7)),s,.06)})}sing(t=1,e=0){Kt&&this.play(this.any("ping",5),.3*t,Oe(.72,1.12),Oe(-.7,.7),e,this.far)}kirinti(t){let e=3+Math.floor(4*t),n=.03;for(let s=0;s<e;s++)n+=Oe(.025,.09),this.play(this.any("cat",4),Oe(.1,.26)*(.55+.6*t),Oe(1.7,2.7),Oe(-.6,.6),n)}land(t,e,n=1,s=0){if(e=e||!Kt,n<1){this.play(this.any("tok",5),Ve(.6+.8*t,0,1.4)*n,Oe(.86,1.08),s),e&&this.play(this.any("kar",5),.6*n,Oe(.85,1.05),s);return}let r=this.v.tok;this.play(this.any("tok",5),Ve(.82+1.05*t,0,1.9)*r,Oe(.86,1.08)/(.75+.25*r)),t>.4&&this.play(Math.random()<.5?"gum1":"gum2",Ve(.45+.9*t,0,1.4)*r,Oe(.86,1.1)),e?this.play(this.any("kar",5),.7+.5*t,Oe(.85,1.05)):t>.42&&(this.play("gum0",.42+.6*t,Oe(.85,1.1)),this.kirinti(t),t>.6&&Math.random()<.7&&this.sing(1.3,.12)),this.muz.kis(1.5+3*t,.09,.2)}hit(t,e=Oe(-.25,.25),n=1,s=!0){this.play(this.any("carp",6),Ve(.36+.38*t,0,.95)*n,Oe(.88,1.12),e),t>1.4&&this.play("gum1",.7*n,Oe(.95,1.15),e),s&&this.muz.kis(2+2*Math.min(1.5,t),.08,.2)}crack(t=1){Kt&&(this.play(this.any("cat",6),Ve(.5+.5*t,0,1.05),Oe(.82,1.25),Oe(-.35,.35)),Math.random()<.35*t&&this.kirinti(.25))}splash(t=1,e=0){if(t<1){this.play("su0",1.1*t,Oe(.95,1.05),e),this.play(this.any("cat",6),.5*t,.8,e,.02);return}if(this.ok){let n=this.sug.gain,s=this.ctx.currentTime;n.cancelScheduledValues(s),n.setValueAtTime(1,s),n.setTargetAtTime(.36,s+.55,.1)}this.play("su0",1.35,1,0,0,this.sug),this.play(Math.random()<.5?"su2":"su3",.75,Oe(.9,1.05),Oe(-.3,.3),.07),this.play(this.any("cat",6),.65,.8,0,.02),this.play("kab",.4,Oe(.94,1.06),0,.5),this.muz.kis(5,.3,.35)}geri(){this.muz.su(!1),this.play("bip",.8,1.12,0,.02,this.ui)}beep(t){this.play(t?"basla":"say",1,1,0,0,this.ui)}arm(){this.play("bip",.9,1,0,0,this.ui)}lap(t,e){this.muz.kis(3,.25,.3),this.play(t?"turiyi":"tur",1.25,1,0,0,this.ui),e&&(this.play("can",.85,1,0,this.muz.sekizlik(.22)||.25),this.muz.mod("son"))}finish(t){this.muz.mod("bitti"),this.play(t?"rekor":"bitis",1.5,1,0,.12,this.ui)}ters(){this.play("ters",1,1,0,0,this.ui)}kapi(t){if(t===null){this.play("sec",1.1,1,0,0,this.ui);return}this.play("sec",1.1,t<=0?1:1.1225,0,0,this.ui),this.play("sec",1.1,t<=0?1.4983:.8909,0,.1,this.ui)}tikla(t=0,e=0){this.play(t===1?"sec":t===2?"cik":"tik",1,Math.pow(2,[0,2,4,7,9,12,14,16][e%8]/12),0,0,this.btn)}};var Hn=[1,.85,.72,.6,.5,.42,.35],v2=[16.67,13.33,11.11,10,8.33,6.94,6.06];function iv(i,t={}){let e=Hn.length,n=t.budget||42e5,s=g=>{let _=0;for(;_<e-1&&i*Hn[_]*Hn[_]>g*1.06;)_++;return _},r=s(n),a=[],o=0,l=20,c=0,h=0,u=0,d=12,f=-1,p=16.67,v=-1,m=0;return{get scale(){return Hn[r]},get level(){return r},get probing(){return f>=0},get wait(){return d},get ref(){return v},resize(g){let _=i*Hn[r]*Hn[r];i=g,r=s(Math.max(_,1)),a=[],o=0,l=8,c=0,h=0,u=0,f=-1,v=-1},cap(g){return v<0||v>=r||Math.abs(g-33.33)>2.4||Math.abs(m-33.33)>2.4?!1:(r=v,v=-1,a=[],o=0,l=8,c=0,h=0,u=0,f=-1,!0)},feed(g){if(l>0){if(l--,c+=g,c<700)return!1;l=0}a.push(g),o+=g;let _=a.length;if(_<(f>=0?12:30)&&!(o>=1200&&_>=8))return!1;a.sort((S,x)=>S-x);let M=a[_>>1],y=o;a=[],o=0,M<p&&(p=Math.max(6,M));let b=r;if(f>=0)M>Math.max(p*1.13,p+1.6)?(r=f,d=Math.min(300,Math.max(20,d)*3)):d=Math.max(6,d*.5),f=-1,u=0,h=0;else if(M>40&&r<e-1){v<0&&(v=r,m=M);let S=Hn[r]*Hn[r]*15.5/M*1.15,x=Math.min(e-1,r+2);for(;x<e-1&&Hn[x]*Hn[x]>S;)x++;r=x,h=0,u=0}else if(M>19.5&&r<e-1)v<0&&(v=r,m=M),u=0,++h>=2&&(r++,h=0);else{h=0,M<=19.5&&(v=-1);let S=v2.some(x=>Math.abs(p-x)<x*.035);r>0&&S&&M<Math.max(p*1.05,p+.7)?(u+=y/1e3,u>=d&&(f=r,r--,u=0)):u=0}return r!==b?(l=f>=0?6:8,c=0,!0):!1}}}var op=new URLSearchParams(location.search),rv=location.hash||"",sv=op.has("tel")?op.get("tel"):(/tel=?([01])/.exec(rv)||[])[1],x2=i=>{try{return matchMedia(i).matches}catch{return!1}},y2=(navigator.maxTouchPoints||0)>0&&x2("(pointer:coarse)"),qi=sv!=null?sv!=="0":y2,av=op.has("olc")||/olc/.test(rv);function ov(i){let t={steer:0,throttle:0,brake:0,hand:0},e=i.querySelector(".dky"),n=e.firstElementChild,s={gaz:i.querySelector("#dkgaz"),fren:i.querySelector("#dkfren"),el:i.querySelector("#dkel")},r=58,a=new Map,o=null,l=0,c=!1,h=(v,m)=>{let g=null,_=30;for(let M in s){let y=s[M].getBoundingClientRect(),b=Math.hypot(v-y.left-y.width/2,m-y.top-y.height/2)-y.width/2;b<_&&(_=b,g=M)}return g},u=()=>{let v=new Set(a.values());t.throttle=v.has("gaz")?1:0,t.brake=v.has("fren")?1:0,t.hand=v.has("el")?1:0;for(let m in s)s[m].classList.toggle("bas",v.has(m))},d=v=>{let m=v/r,g=Math.abs(m);t.steer=g<.08?0:-Math.sign(m)*Math.pow((g-.08)/.92,1.2),n.style.transform="translateX("+v.toFixed(1)+"px)"},f=(v,m)=>{let g=i.getBoundingClientRect();e.style.left=v-g.left+"px",m!=null&&(e.style.top=m-g.top+"px")},p=v=>{v===o?(o=null,d(0),e.classList.remove("tut"),e.style.left=e.style.top=""):a.delete(v)&&u()};i.addEventListener("pointerdown",v=>{if(v.pointerType==="mouse")return;v.preventDefault();try{i.setPointerCapture(v.pointerId)}catch{}let m=v.clientX,g=v.clientY,_=h(m,g);!_&&o===null&&m<innerWidth/2!==c?(o=v.pointerId,l=m,f(m,g),e.classList.add("tut"),d(0)):(a.set(v.pointerId,_),u())}),i.addEventListener("pointermove",v=>{if(v.pointerId===o){let m=v.clientX-l;m>r?(l=v.clientX-r,m=r,f(l)):m<-r&&(l=v.clientX+r,m=-r,f(l)),d(m)}else if(a.has(v.pointerId)){let m=h(v.clientX,v.clientY);m!==a.get(v.pointerId)&&(a.set(v.pointerId,m),u())}});for(let v of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(v,m=>p(m.pointerId));return i.addEventListener("contextmenu",v=>v.preventDefault()),i.addEventListener("touchstart",v=>v.preventDefault(),{passive:!1}),{S:t,reset(){o=null,a.clear(),u(),d(0),e.classList.remove("tut"),e.style.left=e.style.top=""},get ters(){return c},set ters(v){c=!!v}}}var{clamp:Au,smooth:Qr}=Tn,Ru=i=>Math.atan2(Math.sin(i),Math.cos(i)),_2=(i,t,e,n)=>{let s=i[0]-t,r=(i[1]+e*s)*n,a=Math.exp(-e*n);return i[0]=t+(s+r)*a,i[1]=(i[1]-e*r)*a,i[0]},M2={yon:4.6,yol:.62,ileri:.3,yer:3.4,bak:5,boy:2.6,uzak:2.6,yan:2.2,yatma:2.2,fov:1.8,kar:7,in:3},b2=(i,t)=>{let e=0;for(let[n,s]of[[0,0],[.8,0],[-.8,0],[0,.8],[0,-.8],[1.5,1.5],[-1.5,1.5],[1.5,-1.5],[-1.5,-1.5]])e+=Math.min(Zn(i+n,t+s),1);return e/9};function lv(i=M2){let t={},e={p:[0,0,0],l:[0,0,0],fov:62,yatma:0},n=!0;function s(r,{c:a,P:o,K:l,h0:c,blend:h=1,orbit:u=0,aim:d={nx:0,ny:0},en:f=1.6,fovSimdi:p=62}){let v=(Lt,wt,Rt)=>n||!t[Lt]?(t[Lt]=[wt,0],wt):_2(t[Lt],wt,Rt,r),m=a.R,g=a.speed,_=a.vf||0,M=Au(g/13,0,1),y=m[2],b=m[8],S=Math.hypot(y,b)||1;y/=S,b/=S;let x=Qr(1.2,5,g)*Qr(0,2,_)*.72;g>.5&&(y=y*(1-x)+a.v[0]/g*x,b=b*(1-x)+a.v[2]/g*x);let E=Math.hypot(y,b)||1;y/=E,b/=E;let R=ve(a.s+1+g*i.ileri),T=Qr(.35,.85,y*R.tx+b*R.tz)*Qr(2,6,g)*i.yol;y=y*(1-T)+R.tx*T,b=b*(1-T)+R.tz*T;let I=t.yon&&!n?t.yon[0]:Math.atan2(y,b),P=v("yon",I+Ru(Math.atan2(y,b)-I),i.yon),A=Math.sin(P),D=Math.cos(P),O=Kt?0:v("taban",b2(o[0]+A*.5,o[2]+D*.5),3.2),U=Au(o[1]-c-O,-.05,3),L=v("yer",U>0?U*.3:U,i.yer)+O,k=v("bak",U>0?U*.72:U,i.bak)+O,z=c+k,H=Qr(-24,-8,ze(a.s,Se.s0))*(1-Qr(-2,5,ze(a.s,Se.s1))),Y=v("boy",(.37-.06*M)*l.yuk*(1-H)+1.02*H,i.boy),X=v("uzak",(.84+.2*M)*l.uzak+.62*H,i.uzak),st=v("on",1.25+.5*M+.9*H,i.uzak),q=v("bh",.08*l.yuk*(1-H),i.boy),B=v("yan",Au(-a.w[1]*.075*M,-.2,.2),i.yan),Z=v("fov",62+10*M*M,i.fov),rt=e.p,nt=e.l;rt[0]=o[0]-A*X+D*B,rt[1]=L+Y,rt[2]=o[2]-D*X-A*B,nt[0]=o[0]+A*st,nt[1]=z+q,nt[2]=o[2]+D*st;let ut=v("nx",d.nx,6),Bt=v("ny",d.ny,6);if(h<1){let Lt=(1.55+.25*Math.sin(u*.7))*l.uzak,wt=Math.sin(u)*Lt,Rt=-c+(.3+.08*Math.sin(u*.43))*l.yuk,Vt=Math.cos(u)*Lt,$t=Math.hypot(wt,Rt,Vt),Pt=Math.tan(p*Math.PI/360),Jt=h*h*(3-2*h),Gt=(kt,Ft)=>kt+(Ft-kt)*Jt,xe=rt[0]-o[0],Be=rt[2]-o[2],Wt=Math.atan2(xe,Be),G=t.dolan??Ru(Wt-u),fe=t.dolan=G+Ru(Wt-u-G),jt=u+fe*Jt,Yt=Gt(Lt,Math.hypot(xe,Be));h<=0&&(t.dolan=void 0),rt[0]=o[0]+Math.sin(jt)*Yt,rt[1]=Gt(z+Rt,rt[1]),rt[2]=o[2]+Math.cos(jt)*Yt,nt[1]=Gt(z+.04-$t*Bt*Pt,nt[1]),Z=Gt(50,Z);let dt=jt+Math.PI+Ru(P-Wt-Math.PI)*Jt,he=$t*ut*Pt*f*(1-Jt);nt[0]=o[0]+Math.sin(dt)*st*Jt-Math.cos(jt)*he,nt[2]=o[2]+Math.cos(dt)*st*Jt+Math.sin(jt)*he}let vt=0,mt=Kt?Zn:(Lt,wt)=>Math.min(Zn(Lt,wt),O+.75);if(h>0)for(let Lt=0;Lt<12;Lt++){let wt=Lt*.5,Rt=mt(rt[0]+A*wt,rt[2]+D*wt)+.16-rt[1];Rt>0&&(vt=Math.max(vt,Rt*(1-Qr(1.2,5.6,wt))))}else vt=Math.max(0,mt(rt[0],rt[2])+.16-rt[1]);return rt[1]+=v("kar",vt,vt>(t.kar?t.kar[0]:0)?i.kar:i.in),rt[1]=Math.max(rt[1],mt(rt[0],rt[2])+.09),h>=1&&(t.dolan=void 0),e.fov=Z,e.yatma=v("yatma",Au(a.beta*.07*M,-.05,.05),i.yatma)*h,n=!1,e}return{yaz:s,S:t,get init(){return!n},set init(r){n=!r}}}var{clamp:Ms,smooth:ho,sDiff:uo}=Tn,{K:S2,TX:lp,TZ:cp,N:Vl,ds:hp}=En,ta=[{ad:"Kolay",bec:.44,tavan:.74,on:.26,arka:.1,gec:.7},{ad:"Orta",bec:.66,tavan:.88,on:.16,arka:.08,gec:.45},{ad:"Zor",bec:1,tavan:1,on:.05,arka:.05,gec:.25}],E2={buggy:.985,arazi:1.005,canavar:1.03,ralli:.99},T2={buggy:"Ayaz",arazi:"Buzk\u0131ran",canavar:"\xC7\u0131\u011F",ralli:"Poyraz"},cv=[[3.2,.85],[4.5,-.85],[5.8,.85],[7.1,-.85]],w2=Bs,Gl=Kt?3.6:gn-.55,hv=Kt?62:30,fo=i=>(i%Vl+Vl)%Vl,up=new Float32Array(Vl);for(let i=0;i<Vl;i++){let t=0;for(let e=-3;e<=3;e++)t+=S2[fo(i+e)];up[i]=t/7}function A2(i,t,e){let n=e.zor,s=i.car.C,r=s.kutu[0],a=s.kutu[1],o=s.vmax*.8,l=lr(e.tohum),c={steer:0,throttle:0,brake:0,hand:0},h=l()*90,u=[-.9,.2,1.1][e.no%3],d=e.no%3,f=(1+(E2[e.id]-1)*(n.bec===1?.33:1))*(.97+.06*l()),p=e.no,v=null,m=0,g=(.12+.88*l())*n.gec,_=0,M=0,y=0,b=0,S=null,x=0,E=(R,T,I)=>(c.steer=R,c.throttle=T,c.brake=I,c);return R=>{if(!i.run)return v=null,E(0,0,0);if(p++%4)return c;let T=4/240,I=R.s,P=Math.max(1.5,R.speed),A=Math.round(I/hp),D=fo(R.hint),O=R.R[2]*lp[D]+R.R[8]*cp[D];if(g>0)return g-=T,E(0,0,0);let U=1.6+P*.52,L=up[fo(Math.round((I+U)/hp))],k=u+.7*(Wr(I*.022+h,7)-.5)*2+Ms(L*20,-1,1),z=-Gl,H=Gl,Y=uo(I+U,Ge.s);Kt&&Y>-16&&Y<3&&(z=Ge.d-1.1,H=Ge.d+1.1);let X=uo(I,Se.s0),st=uo(I,Se.s1),q=uo(I+U,hn.s),B=o*n.tavan,Z=!1;if(X>-hv&&st<1){if(S===null||X<-8&&X>-26&&Math.abs(R.d-S)>1.9){let Pt=9;w2.forEach((Jt,Gt)=>{let xe=Math.abs(Jt-R.d)*.3+(Gt===d?0:.5)+(Gt===2&&r<.175?2:0);for(let Be of t.hepsi)if(Be!==i){let Wt=uo(Be.car.s,I);Wt>-4&&Wt<20&&Math.abs(Be.car.d-Jt)<.9&&(xe+=1.2)}xe<Pt&&(Pt=xe,S=Jt)})}if(X>-hv*.8){k=S,z=k-.12,H=k+.12,Z=X>-4;let Pt=fo(R.hint),Jt=R.v[2]*lp[Pt]-R.v[0]*cp[Pt],Gt=Math.abs(R.d-S)+.4*Math.abs(Jt);B=Math.min(B,Z?11.5:8.8+2.6*ho(-22,-8,X)+3*ho(-30,-48,X)-4.2*ho(.25,1.3,Gt)*ho(-34,-24,X))}Z&&(B=Math.max(B,9.2))}else S=null,Kt&&q>-14&&q<1&&(k>.75?z=1.5:k<-2.5?H=-3.3:(z=-1.95,H=.15));k=Ms(k,z,H),(v===null||Math.abs(v-R.d)>2.4)&&(v=R.d);let rt=t.prog-i.prog,nt=f*(t.bitti?1:1+(rt>0?n.arka*ho(4,60,rt):-n.on*ho(4,60,-rt))),ut=40;for(let Pt=2;Pt<34;Pt+=2)ut=Math.min(ut,Math.sqrt(3.5*qr*n.bec/(Math.abs(up[fo(A+Math.round(Pt/hp))])+1e-4)+5.2*qr*n.bec*Math.max(0,Pt-2)));ut=Math.min(ut*nt,Math.max(Z?9.2:0,B*nt));let Bt=null,vt=9;for(let Pt of t.hepsi){if(Pt===i||Pt.hayalet>0||Pt.car.wet)continue;let Jt=uo(Pt.car.s,I);if(Jt<-1.2||Jt>16)continue;let Gt=Pt.car,xe=r+Gt.C.kutu[0]+.14,Be=fo(Gt.hint),Wt=Gt.v[0]*lp[Be]+Gt.v[2]*cp[Be],G=R.d-Gt.d;if(Math.abs(Jt)<.85){G>=0?z=Math.max(z,Math.min(Gt.d+xe,Gl)):H=Math.min(H,Math.max(Gt.d-xe,-Gl));continue}if(Jt>0){let fe=Math.max(0,P-Wt);Jt<1.5+fe*1.15+P*.1&&Math.abs(k-Gt.d)<xe&&Jt<vt&&(vt=Jt,Bt={d:Gt.d,W:xe,vy:Wt}),Math.abs(G)<xe-.08&&fe>0&&(Jt-a-Gt.C.kutu[1])/fe<.34&&(ut=Math.min(ut,Wt+.15))}}if(Bt){let Pt=[Bt.d-Bt.W-.06,Bt.d+Bt.W+.06],Jt=Pt.map((xe,Be)=>xe<z-.02||xe>H+.02?99:Math.abs(xe-R.d)+.35*Math.abs(xe-k)-(m===(Be?1:-1)?.7:0)),Gt=Jt[0]<=Jt[1]?0:1;Jt[Gt]<99?(k=Pt[Gt],m=Gt?1:-1):(m=0,ut=Math.min(ut,Bt.vy+Ms((vt-1.15)*1.3,-2,3)))}else m=0;if(z>H&&(z=H=(z+H)/2),k=Ms(k,z,H),i.bitti){let Pt=i.prog-on*Math.floor(i.prog/on+.5),Jt=27+e.no*1.5;if(k=Gl-.25,ut=Math.min(ut,Math.sqrt(Math.max(0,5*(Jt-Pt)))),Pt>Jt-.6&&Pt<on/2)return v=R.d,E(0,0,R.speed>.25?1:0)}v+=Ms(k-v,-2.1*T*Ms(P/5,.5,1),2.1*T*Ms(P/5,.5,1));let mt=ve(I+U,v),Lt=mt.x-R.p[0],wt=mt.z-R.p[2],Rt=Math.atan2(Lt*R.R[0]+wt*R.R[6],Lt*R.R[2]+wt*R.R[8]),Vt=Ms(Rt*2.6-R.w[1]*.1,-1,1);if(M>0)return M-=T,M<=0&&(_=0),E(y,0,1);if(_=R.speed<.6&&!i.bitti?_+T:0,b=(R.speed<1.2||O<0)&&!i.bitti?b+T:Math.max(0,b-T*2),b>5)return b=_=0,i.respawn(R.s,0),i.event("back",R),E(0,0,0);if(_>.9)return M=.9+.4*l(),y=Rt>0?-1:1,E(y,0,1);Math.abs(Rt)>1.1&&(ut=Math.min(ut,3));let $t=ut-R.speed;return E(Vt,$t>0?Ms(.35+$t*.5,0,1):0,$t<-1.2?Ms(-$t*.25,0,1):0)}}function uv(i,t,e,n,s=1){let r=xn.filter(c=>c!==t),a=[1,0,2,3,5,4].filter(c=>c!==e);i.rakip=r.map((c,h)=>{let u=new Ll(i,c.fiz);return u.arac=c,u.ad=T2[c.id],u.renk=a[h],u.no=h+1,u});let o=lr(s*7919+13);return i.rakip.map(c=>[o(),c]).sort((c,h)=>c[0]-h[0]).map(c=>c[1]).forEach((c,h)=>{c.yer=cv[h],c.sur=A2(c,i,{zor:ta[n],no:c.no-1,id:c.arac.id,tohum:s*31+c.no*101})}),i.yer=cv[3],i.rakip}function fv(i){i.rakip=[],i.yer=[3.2,0]}var fp=(i,t=1)=>i.toFixed(t).replace(".",",");function dv(){let i=[],t=[],e=0,n=0,s=0,r={get dizi(){return t},get yer(){return t.findIndex(a=>a.ben)+1},get say(){return t.length},basla(a){i=a;for(let o of i)o.iz=[];t=i.slice().sort((o,l)=>l.y.prog-o.y.prog),e=r.yer,n=0,s=0},kare(a){s+=a;for(let c of i)if(!c.y.bitti||c.iz.length*4<=c.y.prog)for(;c.iz.length*4<=c.y.prog&&c.iz.length<4e3;)c.iz.push(c.y.total);for(let c=0;c<t.length;c++)for(let h=0;h<t.length-1;h++){let u=t[h].y,d=t[h+1].y;if(u.bitti&&d.bitti?d.bitti<u.bitti:d.bitti||!u.bitti&&d.prog>u.prog+.35){let f=t[h];t[h]=t[h+1],t[h+1]=f}}let o=r.yer;if(o===e)return n=0,null;if(n+=a,n<.5)return null;n=0;let l=e-o;return e=o,{yer:o,fark:l}},ara(a,o){if(a.y.bitti&&o.y.bitti)return o.y.bitti-a.y.bitti;let l=Math.min(a.iz.length,o.iz.length)-1;return l<0?null:Math.max(0,o.iz[l]-a.iz[l])},komsu(){let a=r.yer-1;return{on:a>0?t[a-1]:null,arka:a<t.length-1?t[a+1]:null,onAra:a>0?r.ara(t[a-1],t[a]):null,arkaAra:a<t.length-1?r.ara(t[a],t[a+1]):null}}};return r}function pv(i){let t=[],e=0,n=(s,r)=>{s._t!==r&&(s._t=r,s.textContent=r)};return{kur(s){i.replaceChildren(...(t=Array.from({length:s},(r,a)=>{let o=document.createElement("div"),l=document.createElement("b"),c=document.createElement("i"),h=document.createElement("span"),u=document.createElement("em");return l.textContent=String(a+1),o.append(l,c,h,u),{r:o,c,a:h,f:u}})).map(r=>r.r)),e=0},kare(s,r){let a=s.dizi,o=(e-=r)<=0;o&&(e=.25),a.forEach((l,c)=>{let h=t[c];if(!h)return;let u=h.q!==l;if(u&&(h.q=l,h.c.style.background=l.renk,n(h.a,l.ad),h.r.className=l.ben?"ben":""),u||o){let d=c?s.ara(a[0],l):null;n(h.f,l.y.pen>0?"suda":d===null?"":"+"+fp(d))}})}}}var{clamp:Li,smooth:mv}=Tn,_t=i=>document.getElementById(i),vi=new URLSearchParams(location.search),ia=Ie.yazi||{},xp={col:$d}[Ie.id],zu=Kt?"":Ie.id,Ss=3,oa=location.hash==="#demo"||vi.has("demo"),dp=vi.has("elle"),la=vi.get("kalite"),Pi=i=>{if(i==null||!isFinite(i))return"\u2013";let t=Math.floor(i/60),e=i-t*60;return(t?t+":"+(e<10?"0":""):"")+e.toFixed(2).replace(".",",")},Re=(i,t)=>{i._t!==t&&(i._t=t,i.textContent=t)},R2=0,Rp=i=>{if(i=String(i&&i.message||i||""),!i||/ResizeObserver/.test(i)||R2++)return;let t=_t("hata");t&&(t.textContent="Bir hata oldu: "+i.slice(0,200),t.hidden=!1)},Pv=(i,t)=>/oyun\.js/.test(String(t||"")+" "+String(i&&i.stack||""));addEventListener("error",i=>{Pv(i.error,i.filename)&&Rp(i.error||i.message)});addEventListener("unhandledrejection",i=>{Pv(i.reason)&&Rp(i.reason)});var ws=_t("c"),ke=new tu({canvas:ws,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});ke.autoClear=!1;ke.outputColorSpace=Cr;ke.toneMapping=Si;ke.setClearColor(10466516,1);var Pu=[];ke.debug.onShaderError=(i,t,e,n)=>{let s=i.getShaderInfoLog(n)||i.getShaderInfoLog(e)||i.getProgramInfoLog(t);Pu.push(s),console.error("g\xF6lgelendirici hatas\u0131: "+s),Rp("ekran kart\u0131 sahnenin bir par\xE7as\u0131n\u0131 \xE7izemedi ("+String(s).split(`
`)[0].slice(0,120)+")")};ws.addEventListener("webglcontextlost",i=>{i.preventDefault();try{na(!0)}catch{}let t=_t("hata");t&&(t.textContent="G\xF6r\xFCnt\xFC ba\u011Flant\u0131s\u0131 koptu. Geri gelmezse sayfay\u0131 yenile.",t.hidden=!1)});ws.addEventListener("webglcontextrestored",()=>location.reload());var Cn=new hi,ce=new zn(62,1.6,.06,9e3),Gs=new zn;Gs.matrixAutoUpdate=!1;Gs.matrixWorldAutoUpdate=!1;Gs.layers.set(wn);var Dn={uRefl:{value:null},uReflZ:{value:null},uReflM:{value:new de},uReflK:{value:new ae},uReflS:{value:new Tt},uCarA:{value:[0,1,2,3].map(()=>new ae(0,0,9,0))},uCarB:{value:[0,1,2,3].map(()=>new ae(0,1,0,0))},uCars:{value:1},uGolge:{value:null}},Cp=vi.get("hdr")!=="0"&&(ke.extensions.has("EXT_color_buffer_half_float")||ke.extensions.has("EXT_color_buffer_float")),ql=Cp?Mn:an;kl.type=ql;var qu=4;try{let i=ke.getContext(),t=i.getInternalformatParameter(i.RENDERBUFFER,Cp?i.RGBA16F:i.RGBA8,i.SAMPLES);qu=vi.has("msaa")?+vi.get("msaa"):t&&t.length?Math.max(...t):0}catch{}kl.msaa=Math.min(4,qu);var C2=[4,4,2,2,0,0,0],I2=[.6,.6,.52,.5,.46,.42,.4];qi&&document.documentElement.classList.add("touch");var So=i=>{try{return localStorage.getItem(i)}catch{return null}},ua=(i,t)=>{try{localStorage.setItem(i,t)}catch{}},Eo=vi.get("gor")||So("buzrc.gor")||"",We=qi||(Eo?Eo==="hafif":So("buzrc.zayif")==="1"),ca=!1,Yl=!1,Ri,sa,Os,Bu,Lu=0,Du=0,ai=1,yp=0,Qn=null,Lv=new ye;Lv.setAttribute("position",new zt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var Ip=(i,t)=>{let e=new ie({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:i}),n=new ee(Lv,e);n.frustumCulled=!1;let s=new hi;return s.add(n),{s,u:t,run(r){ke.setRenderTarget(r),ke.render(s,ce)}}},pp=Ip("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++){ vec2 o = vec2(float(i/2)*2.-1., mod(float(i), 2.)*2.-1.)*px; vec3 s = min(texture2D(t, vU+o).rgb, vec3(6.)); float l = max(s.r, max(s.g, s.b)); c += s*smoothstep(.85, 1.35, l); } gl_FragColor = vec4(c*.25, 1.); }",{t:{value:null},px:{value:new Tt}}),po=Ip("uniform sampler2D t; uniform vec2 d; varying vec2 vU; void main(){ vec3 c = texture2D(t, vU).rgb*.227; c += (texture2D(t, vU+d*1.385).rgb+texture2D(t, vU-d*1.385).rgb)*.316; c += (texture2D(t, vU+d*3.231).rgb+texture2D(t, vU-d*3.231).rgb)*.070; gl_FragColor = vec4(c, 1.); }",{t:{value:null},d:{value:new Tt}}),ra=Ip(`uniform sampler2D t, b; uniform vec4 k; varying vec2 vU;
  float h(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  void main(){ vec3 c = texture2D(t, vU).rgb+texture2D(b, vU).rgb*.30; c *= k.x; vec2 q = vU-.5; c *= 1.-k.y*dot(q, q)*1.6;
    const float a = .55; c = mix(c, a+(1.-a)*tanh((c-a)/(1.-a)), step(a, c)); c = mix(c*12.92, 1.055*pow(max(c, vec3(1e-5)), vec3(1./2.4))-.055, step(.0031308, c));
    c += (h(gl_FragCoord.xy+k.z)-.5)/255.; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},b:{value:null},k:{value:new ae(1.12,.16,0,0)}});function Pp(){let i=Math.min(window.devicePixelRatio||1,2),t=Math.max(2,Math.round(ws.clientWidth*i)),e=Math.max(2,Math.round(ws.clientHeight*i));if(t===Lu&&e===Du&&Ri&&yp===ai)return;(t!==Lu||e!==Du)&&(la||(Qn?Qn.resize(t*e):Qn=iv(t*e,We?{budget:115e4}:{}),ai=Qn.scale));let n=We?la?Math.max(0,Hn.findIndex(h=>h<=ai+.001)):Qn.level:0;Lu=t,Du=e,ke.setSize(t,e,!1);let s=Math.max(2,Math.round(t*ai)),r=Math.max(2,Math.round(e*ai));for(let h of[Ri,sa,Os,Bu])h&&h.dispose();Ri=new qe(s,r,{type:ql,samples:Math.min(qu,We?C2[n]:4),depthBuffer:!0}),yp=ai;let a=We?I2[n]:.6,o=Math.max(2,Math.round(s*a)),l=Math.max(2,Math.round(r*a));sa=new qe(o,l,{type:ql,generateMipmaps:!0,minFilter:cn,magFilter:Te,depthTexture:new qn(o,l,Ln)});let c={type:ql,depthBuffer:!1,minFilter:Te,magFilter:Te};Os=new qe(s>>2||1,r>>2||1,c),Bu=new qe(s>>2||1,r>>2||1,c),Dn.uRefl.value=sa.texture,Dn.uReflZ.value=sa.depthTexture,Dn.uReflS.value.set(o,l),ce.aspect=t/e,ce.updateProjectionMatrix()}var mp=new de().makeScale(1,-1,1),P2=new de().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function yo(){if(Pp(),ce.updateMatrixWorld(),Gs.projectionMatrix.copy(ce.projectionMatrix),Gs.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Gs.matrixWorld.copy(ce.matrixWorld).premultiply(mp),Gs.matrixWorldInverse.copy(ce.matrixWorldInverse).multiply(mp),Dn.uReflM.value.copy(P2).multiply(ce.projectionMatrix).multiply(ce.matrixWorldInverse).multiply(mp),Dn.uReflK.value.set(ce.near,ce.far,.5/Math.tan(ce.fov*Math.PI/360),ce.aspect),Kt)vs.value=1,ke.setRenderTarget(sa),ke.clear(),ke.render(Cn,Gs),vs.value=0;else{Nu.ciz(ke,Cn,Ii.p,Ws[0],Ws[1]);let i=ce.matrixWorld.elements,t=Math.hypot(i[8],i[10])||1;To.kare(ce,-i[8]/t,-i[10]/t,Ri.height)}ke.setRenderTarget(Ri),ke.clear(),ke.render(Cn,ce),pp.u.t.value=Ri.texture,pp.u.px.value.set(1/Ri.width,1/Ri.height),pp.run(Os),po.u.t.value=Os.texture,po.u.d.value.set(1/Os.width,0),po.run(Bu),po.u.t.value=Bu.texture,po.u.d.value.set(0,1/Os.height),po.run(Os),ra.u.t.value=Ri.texture,ra.u.b.value=Os.texture,ra.u.k.value.z=performance.now()%1e3*.37,ra.run(null)}var Nu=null,To=null,Et=new ou,Ut=new wu,ti=new Mu,gi={},en,Gn,_p,Ou,Mp,qt="load",Es=!1,go=0,Hu=0,Dv=0,Ai=0,_o=0,wo=[],Co=null,gv=0,jn=0,dn=null,Hs={},Me=xn[0],Ci=0,bp=[0,1,2,3,4,5].map(()=>new ae(0,0,-99,0)),L2=0,Lp=(i,t,e)=>{bp[L2++%6].set(i,t,jn,e)},Nv=()=>({p:[0,0,0],q:[0,0,0,1],e:[0,0,0,0],a:[0,0,0,0],st:0}),Uv=()=>({p:[0,0,0],q:[0,0,0,1],v:[0,0,0],wh:[0,1,2,3].map(()=>({e:0,ang:0})),steer:0,brk:0}),Dp=Nv(),Ii=Uv(),aa=null,Yi="yaris",xi=0,Xe=[],Ao={},gp=Math.floor(Math.random()*1e6),Mo={},Ki=dv(),kv=pv(_t("liste")),Xi=()=>Yi==="yaris",Sp=(i,t)=>{for(let e=0;e<3;e++)t.p[e]=i.p[e];for(let e=0;e<4;e++)t.q[e]=i.q[e],t.e[e]=i.wh[e].e,t.a[e]=i.wh[e].ang;t.st=i.steer},Kl=()=>{Sp(Et.car,Dp);for(let i of Xe)Sp(i.y.car,i.prev)};function Ep(i,t,e,n){let s=1-n;for(let l=0;l<3;l++)e.p[l]=t.p[l]*s+i.p[l]*n,e.v[l]=i.v[l];let r=0;for(let l=0;l<4;l++)r+=t.q[l]*i.q[l];let a=r<0?-1:1,o=0;for(let l=0;l<4;l++)e.q[l]=t.q[l]*s+i.q[l]*n*a,o+=e.q[l]**2;o=1/Math.sqrt(o);for(let l=0;l<4;l++)e.q[l]*=o;for(let l=0;l<4;l++){e.wh[l].e=t.e[l]*s+i.wh[l].e*n;let c=i.wh[l].ang-t.a[l];c>3.14&&(c-=6.283185307),c<-3.14&&(c+=6.283185307),e.wh[l].ang=t.a[l]+c*n}e.steer=t.st*s+i.steer*n,e.brk=i.brk}var vv=!0,vr=null;function D2(){if(Co)return Co(Et.car);let i=(gi.ArrowLeft||gi.KeyA?1:0)-(gi.ArrowRight||gi.KeyD?1:0),t=gi.ArrowUp||gi.KeyW?1:0,e=gi.ArrowDown||gi.KeyS?1:0,n=gi.Space?1:0,s=null;if(vv&&navigator.getGamepads)try{s=navigator.getGamepads()[0]}catch{vv=!1}if(s&&s.connected){let r=s.axes[0]||0;Math.abs(r)>.08&&(i=-r),t=Math.max(t,s.buttons[7]?s.buttons[7].value:0),e=Math.max(e,s.buttons[6]?s.buttons[6].value:0),s.buttons[0]&&s.buttons[0].pressed&&(n=1)}if(vr){let r=vr.S;r.steer&&(i=r.steer),t=Math.max(t,r.throttle),e=Math.max(e,r.brake),r.hand&&(n=1)}return{steer:i,throttle:t,brake:e,hand:n}}var Mr=lv(),vo=new V,Ws=[0,1],Tp={nx:.45,ny:-.1};function Zl(){let i=_t("menu").hidden?_t("son").hidden?null:_t("son"):_t("menu"),t=ws.clientWidth||1,e=ws.clientHeight||1,n=t*.72,s=e*.56;if(i){let r=i.firstElementChild.getBoundingClientRect();t-r.right>=.34*t?(n=(r.right+t)/2,s=e*.56):r.top>=.2*e?(n=t/2,s=r.top*.62):(n=t/2,s=Math.max(r.top*.6,e*.1))}Tp.nx=n/t*2-1,Tp.ny=1-s/e*2}var N2=i=>ce.aspect>=1.45?i:Math.min(98,Math.atan(Math.tan(i*Math.PI/360)*1.45/ce.aspect)*360/Math.PI);function Np(i){let t=Mr.yaz(i,{c:Et.car,P:Ii.p,K:Me.kam,h0:Me.fiz.h0,blend:Ai,orbit:Dv,aim:Tp,en:ce.aspect,fovSimdi:ce.fov});{let n=t.l[0]-t.p[0],s=t.l[2]-t.p[2],r=Math.hypot(n,s)||1;Ws[0]=n/r,Ws[1]=s/r}ce.position.set(t.p[0],t.p[1],t.p[2]),ce.up.set(0,1,0),ce.lookAt(vo.set(t.l[0],t.l[1],t.l[2])),ce.rotateZ(t.yatma);let e=N2(t.fov);Math.abs(ce.fov-e)>.01&&(ce.fov=e,ce.updateProjectionMatrix())}var Jn={lap:_t("tur"),lt:_t("turs"),tt:_t("top"),v:_t("hiz"),b:_t("eniyi"),msg:_t("msg"),big:_t("say")},bo=0,xv=-9,mr=(i,t=1.6,e="")=>{Re(Jn.msg,i),Jn.msg.dataset.r!==e&&(Jn.msg.dataset.r=e),Jn.msg.hidden=!i,bo=t},Ts=null,yr=null,Fv=i=>Math.abs(i)<.005,U2=i=>(Fv(i)?"\xB1":i<0?"\u2212":"+")+Math.abs(i).toFixed(2).replace(".",",");function _r(i){for(let t of["yuk","menu","son","dur"])_t(t).hidden=t!==i;_t("hud").hidden=!(qt==="race"||qt==="count"||qt==="finish"&&i!=="son"),_t("hud").classList.toggle("bitti",qt==="finish")}function yv(){qt="menu",en.U.uSnow.value=.3,Ut.muz.mod("menu"),Xu(),Ai=0,Mr.init=!1,ti.clear(),Gn.userData.clear(),_r("menu"),Io(),Zl(),qi||_t("basla").focus(),Yl&&Ro(!0)}function Xu(i=!1){i&&(gp=(gp+1)%1e6);for(let t of Xe)t.view.g.visible=!1;if(Xe=[],!Xi()){fv(Et),Et.reset(),Kl();return}uv(Et,Me,Ci,xi,gp),Et.reset(),Xe=Et.rakip.map((t,e)=>{let n=t.arac.id,s=Mo[n];return s||(s=Mo[n]=new Bl(aa,!0),s.g.visible=!1,Cn.add(s.g),s.geldi=()=>Io()),s.setCar(t.arac,Hi[t.renk][1],Hi[t.renk][2]),s.U.uSnow.value=.3,{y:t,no:e,view:s,prev:Nv(),rs:Uv(),acc:[0,0,0,0],evI:0,in:!1,sev:2,sil:!1,silT:0,sol:1,css:Vu(Hi[t.renk][1])}}),Kl()}function Gu(i,t=xi){qt==="menu"&&(Yi=i==="zaman"?"zaman":"yaris",xi=Li(Math.round(t),0,ta.length-1),ua("buzrc.mod",Yi),ua("buzrc.zor",String(xi)),ti.clear(),Gn&&Gn.userData.clear(),Xu(),Mr.init=!1,Io())}function gr(i,t=Ci){Me=Id(i),Ci=(t%Hi.length+Hi.length)%Hi.length,Et.setCar(Me.fiz),Xu(),_o=Et.ev.length,en.setCar(Me,Hi[Ci][1],Hi[Ci][2]),Ut.setCar(Me.ses),Dn.uCarB.value[0].z=xn.indexOf(Me),dn=Hs[Me.id]||null,ti.clear(),Gn&&Gn.userData.clear(),Mr.init=!1;try{localStorage.setItem("buzrc.arac",Me.id),localStorage.setItem("buzrc.renk",String(Ci))}catch{}Io()}var _v=()=>{let i=vi.get("arac");try{i=i||localStorage.getItem("buzrc.arac")}catch{}return Id(i||"buggy").id},Vu=i=>"rgb("+i.map(t=>Math.round(255*Math.pow(Math.min(1,t*1.15),1/2.2))).join(",")+")";function Io(){let i=_t("araclar"),t=_t("renkler"),e=_t("mod"),n=_t("zor");if(i){i.childElementCount||(xn.forEach(s=>{let r=document.createElement("button");r.type="button",r.textContent=s.kisa,r.setAttribute("role","radio"),r.dataset.id=s.id,r.onclick=()=>{qt==="menu"&&(Ut.start(),gr(s.id),Ut.arm())},i.append(r)}),Hi.forEach((s,r)=>{let a=document.createElement("button");a.type="button",a.setAttribute("role","radio"),a.setAttribute("aria-label",s[0]),a.title=s[0],a.style.background="linear-gradient(135deg,"+Vu(s[1])+" 0 62%,"+Vu(s[2])+" 62%)",a.onclick=()=>{qt==="menu"&&(Ut.start(),gr(Me.id,r),Ut.tikla(1,r))},t.append(a)}),[...e.children].forEach(s=>{s.onclick=()=>{qt!=="menu"||s.dataset.m===Yi||(Ut.start(),Gu(s.dataset.m),Ut.tikla(1,s.dataset.m==="yaris"?3:0))}}),ta.forEach((s,r)=>{let a=document.createElement("button");a.type="button",a.setAttribute("role","radio"),a.textContent=s.ad,a.onclick=()=>{qt==="menu"&&(Ut.start(),Gu(Yi,r),Ut.tikla(1,r*2))},n.append(a)}),_t("guc").replaceChildren(...G0.map(s=>{let r=document.createElement("div"),a=document.createElement("span"),o=document.createElement("i"),l=document.createElement("b");return a.textContent=s,o.append(l),r.append(a,o),r}))),[...i.children].forEach(s=>{let r=s.dataset.id===Me.id;s.setAttribute("aria-checked",r),s.tabIndex=r?0:-1}),[...t.children].forEach((s,r)=>{s.setAttribute("aria-checked",r===Ci),s.tabIndex=r===Ci?0:-1});for(let s of e.children)s.setAttribute("aria-checked",s.dataset.m===Yi);[...n.querySelectorAll("button")].forEach((s,r)=>s.setAttribute("aria-checked",r===xi)),n.hidden=!Xi(),_t("menu").classList.toggle("yarisli",Xi()),Re(_t("aracad"),en&&!en.hazir(Me.id)?Me.ad+" iniyor\u2026":Me.ad+" \xB7 "+Me.tur+" \xB7 "+Me.kmh+" km/sa"),[..._t("guc").children].forEach((s,r)=>{s.lastChild.firstChild.style.width=Me.guc[r]*20+"%"}),Re(_t("rekor"),Xi()?Ao[xi]?ta[xi].ad+" yar\u0131\u015Fta en iyi derecen: "+Ao[xi]+".":"":dn?Me.kisa+" ile en iyi s\xFCren "+Pi(dn.t)+" \xB7 en iyi tur "+Pi(dn.l):""),_t("gork").hidden=qi,Re(_t("gor"),"G\xF6r\xFCnt\xFC: "+(We?"hafif":"tam")),oi.b||Re(_t("basla"),"Ba\u015Fla"),Zl()}}var Mv=Kt;function oi(){if(!Mv&&!oa){Mv=!0;try{let t=window.goatcounter;t&&t.count&&t.count({path:"buz-rc-yarisi-"+Ie.id,title:"Buzda RC \xB7 "+Ie.ad+" haritas\u0131",event:!0})}catch{}}if(qt==="count"||ca)return;Ut.start();let i=[...en.hazir(Me.id)?[]:[en.yukle(Me.id)],...Xe.filter(t=>!t.view.hazir(t.y.arac.id)).map(t=>t.view.yukle(t.y.arac.id))];if(i.length){if(!oi.b){oi.b=!0;let t=Me.id,e=Yi;Re(_t("basla"),"\u0130niyor\u2026"),Promise.all(i).then(()=>{oi.b=!1,Re(_t("basla"),"Ba\u015Fla"),Me.id===t&&Yi===e&&(qt==="menu"||qt==="finish")&&oi()},()=>{oi.b=!1,Re(_t("basla"),"Ba\u015Fla"),Re(_t("aracad"),"Ara\xE7lar indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip yeniden dene.")})}return}if(Xv()){ha=!0,_t("cevir").hidden=!1;return}if(ha=!1,Yl){Ro(!0).then(oi);return}Yu=$l=0,Xu(!0),ti.clear(),Gn.userData.clear(),Gn.userData.sinir(Xi()?12e3:5200),wo=[],Ts.basla(!Xi()&&dn&&dn.ara),Ts.noktalar(Xe.map(t=>t.css)),_o=Et.ev.length,Ki.basla([{y:Et,ad:"Sen",renk:Vu(Hi[Ci][1]),ben:!0},...Xe.map(t=>({y:t.y,ad:t.y.ad,renk:t.css}))]),kv.kur(Xe.length?Xe.length+1:0),_t("hud").classList.toggle("yaris",Xi()),_t("yer").hidden=_t("liste").hidden=!Xi(),Up(),qt="count",go=Wl=0,xr=performance.now(),Es=!1,_r(""),Jn.big.hidden=!1,Re(Jn.big,"3"),en.U.uSnow.value=.3,Ut.pause(!1),Ut.muz.mod("say"),Ut.beep(0),mr("")}var pr=_t("etiket"),bs=[];function k2(){let i=Xe.length&&(qt==="race"||qt==="count");if(pr.hidden===!!i&&(pr.hidden=!i),!i)return;let t=ws.clientWidth,e=ws.clientHeight;(pr.childElementCount!==Xe.length||pr._R!==Xe)&&(pr._R=Xe,bs.length=0,pr.replaceChildren(...Xe.map((a,o)=>{let l=document.createElement("div"),c=document.createElement("b"),h=document.createElement("i");return c.textContent=a.y.ad,h.style.borderTopColor=a.css,l.append(c,h),bs.push(o),l})));let n=Xe.map((a,o)=>{let l=a.rs.p,c=Math.hypot(l[0]-ce.position.x,l[2]-ce.position.z),h=pr.children[o];return a.view.g.visible&&c>2.6&&c<90&&!a.y.car.wet?(vo.set(l[0],l[1]+.3*a.y.arac.kam.yuk+.012*c,l[2]).project(ce),vo.z<1&&Math.abs(vo.x)<1.05?[(vo.x*.5+.5)*t,(.5-vo.y*.5)*e,c,h._g===1?h._w:h._w=h.firstChild.offsetWidth]:null):null}),s=a=>n[a]?n[a][2]:999,r=[];for(let a=1;a<bs.length;a++)for(let o=a;o>0&&s(bs[o-1])>s(bs[o])+1.5;o--)[bs[o-1],bs[o]]=[bs[o],bs[o-1]];for(let a of bs){let o=pr.children[a],l=n[a],c=Xe[a];if(!l){o._g!==0&&(o._g=0,o.style.visibility="hidden");continue}let h=l[1];for(let d of r)Math.abs(d[0]-l[0])<(d[1]+l[3])/2+2&&Math.abs(d[2]-h)<26&&(h=d[2]-27);r.push([l[0],l[3],h]),c.etY=o._g===1?c.etY+(h-l[1]-c.etY)*.2:h-l[1],o.style.transform="translate("+l[0].toFixed(1)+"px,"+(l[1]+c.etY).toFixed(1)+"px)";let u=(mv(2.6,4,l[2])*(1-.45*mv(20,80,l[2]))).toFixed(2);o._o!==u&&(o._o=u,o.style.opacity=u),o._g!==1&&(o._g=1,o.style.visibility="visible")}}var Up=()=>{if(!Xi())return;let i=_t("yer");Re(i.firstChild,String(Ki.yer)),Re(i.lastChild,"/"+Ki.say)};function F2(){Et.bitti=Et.total,Ki.kare(0),Up();let i=Ki.yer,t=Ao[xi];!oa&&(!t||i<t)&&(Ao[xi]=i,ua("buzrc.derece"+zu,JSON.stringify(Ao))),Ut.finish(i===1),Re(_t("sons"),i===1?"Kazand\u0131n":i+". oldun"),Re(_t("sonr"),Me.ad+" \xB7 rakipler "+ta[xi].ad.toLocaleLowerCase("tr")+" \xB7 en iyi turun "+Pi(Et.best)),Bv()}var zv=0;function Bv(){zv=.3,_t("sont").className="tablo",_t("sont").replaceChildren(...Ki.dizi.map((i,t)=>{let e=document.createElement("li"),n=i.ben?"Sen \xB7 "+Me.kisa:i.ad+" \xB7 "+i.y.arac.kisa,s=document.createElement("em"),r=document.createElement("b"),a=document.createElement("span");return r.textContent=t+1,a.textContent=n,s.textContent=i.y.bitti?Pi(i.y.bitti):"yolda",e.append(r,a,s),i.ben&&(e.className="ben"),e}))}var z2=()=>(Et.falls?Et.falls+" kez "+(ia.dustu||"Suya d\xFC\u015Ft\xFCn").toLocaleLowerCase("tr")+" \xB7 ":(ia.hic||"Suya hi\xE7 d\xFC\u015Fmedin")+" \xB7 ")+"en y\xFCksek h\u0131z "+Math.round(Et.maxV*3.6)+" km/sa"+(av&&$l?" \xB7 "+Math.round(1e3*$l/Yu)+" kare/sn, kalite "+(Qn&&!la?Qn.level+1:"\u2013")+"/"+Hn.length+(Vs?", 30 s\u0131n\u0131r\u0131":"")+(We?", hafif":""):"");function B2(){if(qt="finish",_t("hud").classList.add("bitti"),Hu=0,Et.run=!1,Re(_t("sond"),z2()),Xi()){F2();return}let i=Et.total,t=Et.best,e=!1;!oa&&(!dn||i<dn.t)?(dn={t:i,l:dn?Math.min(dn.l,t):t},e=!0):!oa&&dn&&t<dn.l&&(dn.l=t),!oa&&dn&&(dn.ara=Ts.kayit()),dn&&(Hs[Me.id]=dn);try{localStorage.setItem("buzrc.eniyi."+zu+ru+"."+Me.id,JSON.stringify(dn))}catch{}Ut.finish(e),Re(_t("sons"),Pi(i)),Re(_t("sonr"),Me.ad+" \xB7 "+(e?"yeni en iyi s\xFCren":dn?"en iyi s\xFCren "+Pi(dn.t):"")),_t("sont").className="",_t("sont").replaceChildren(...wo.map((n,s)=>{let r=document.createElement("li");return r.textContent="Tur "+(s+1)+"  "+Pi(n),n===Math.min(...wo)&&(r.className="iyi"),r}))}var Cu=0,bv=-9;function O2(i){let t=Et.car;if(qt!=="race"||Et.pen>0||t.wet){Cu=0;return}let e=ve(t.s);Cu=t.v[0]*e.tx+t.v[2]*e.tz<-1.2?Cu+i:0,Cu>1.2&&bo<=.12&&(mr("Ters y\xF6n",.8),jn-bv>1.5&&(bv=jn,Ut.ters()))}function H2(){let i=Et.car;for(;_o<Et.ev.length;_o++){let t=Et.ev[_o];if(t.k==="splash")ti.splash(t.x,t.z,i.v[0],i.v[2],Li(t.v/8,.5,1.3)),Lp(t.x,t.z,1),Ut.splash();else if(t.k==="gomul")ti.puff(t.x,Zn(t.x,t.z),t.z,0,0,12,.8),Ut.hit(.5);else if(t.k==="fall")mr((ia.dustu||"Suya d\xFC\u015Ft\xFCn")+" \xB7 3 sn",2.6);else if(t.k==="back"){for(let e=0;e<4;e++)Gn.userData.cut(e);Mr.init=Ai<1?Mr.init:!1,Kl(),Ut.geri()}else t.k==="lap"?(wo.push(Et.last),Ts.tur(Et.last),Et.lap<=Ss&&Ut.lap(wo.length>1&&Et.last<=Math.min(...wo),Et.lap===Ss),Et.lap<=Ss&&mr("Tur "+(Et.lap-1)+" \xB7 "+Pi(Et.last)+(Et.lap===Ss?" \xB7 son tur":""),2.4)):t.k==="air"&&t.a>.34&&mr(t.a.toFixed(2).replace(".",",")+" sn havada",1.3)}Et.ev.length>400&&(Et.ev.length=0,_o=0);for(let t of Xe)G2(t);if(V2(),qt==="race"&&Et.lap>0){let t=Ts.kapi(Et.prog-(Et.lap-1)*on,Et.lapT);if(t&&Xi()){let e=Ki.komsu(),n=e.on?e.onAra:e.arkaAra;n!==null&&mr(Ki.yer+". s\u0131ra \xB7 "+(e.on?"\xF6ndekine ":"arkadakine ")+fp(n,2)+" sn",1.5)}else t&&(Ut.kapi(t.fark),mr(t.n+". kontrol \xB7 "+(t.fark===null?Pi(t.sure):U2(t.fark)),1.5,t.fark===null||Fv(t.fark)?"":t.fark<0?"iyi":"kotu"))}}var kp=i=>{let t=i[0]-ce.position.x,e=i[2]-ce.position.z,n=Math.hypot(t,e)||.01;return{u:n,pan:Li((t*-Ws[1]+e*Ws[0])/Math.max(n,1.2),-1,1)*.8,kis:1/(1+(n/5)**1.6)}};function G2(i){let t=i.y,e=t.car;for(;i.evI<t.ev.length;i.evI++){let n=t.ev[i.evI];if(n.k==="splash"){let s=kp([n.x,0,n.z]);s.u<70&&(ti.splash(n.x,n.z,e.v[0],e.v[2],Li(n.v/8,.5,1.2)),Lp(n.x,n.z,1)),s.u<45&&Ut.splash(s.kis,s.pan)}else if(n.k==="back"){for(let s=0;s<4;s++)Gn.userData.cut(i.no*4+4+s);Sp(e,i.prev)}}t.ev.length>200&&(t.ev.length=0,i.evI=0)}var Sv=new Map;function V2(){for(let i of Et.carpma){let t=i.a===Et?i.b:i.b===Et?i.a:null,e=t||i.a,n=Sv.get(e)||-9;if(jn-n<.16)continue;Sv.set(e,jn);let s=Math.min(2.2,i.v*.42),r=kp([i.x,0,i.z]),a=Math.max(0,i.a.car.p[1]-.02);r.u<40&&(i.v>.8&&ti.puff(i.x,a,i.z,i.a.car.v[0],i.a.car.v[2],Math.round(5+9*s),.35+.3*s),s>.22&&Ut.hit(s,r.pan,t?1:r.kis,!1))}Et.carpma.length=0}function Ev(i,t,e,n,s,r,a,o){r>0&&ti.wheel(i,a,s,r);for(let l=0;l<4;l++){let c=i.wh[l],h=n+l;if(!c.on||c.t===3||c.t===4||c.t<0){Gn.userData.cut(h);continue}let u=Kt?c.t===2?.7:Li((c.slip-.6)*.16,0,.6)+(c.t===1?.09:0):(c.t===2?.62:.46)+Li(c.slip*.08,0,.3);if(u<.03){Gn.userData.cut(h);continue}let d=l<2?i.R[2]*Math.cos(i.steer)+i.R[0]*Math.sin(i.steer):i.R[2],f=l<2?i.R[8]*Math.cos(i.steer)+i.R[6]*Math.sin(i.steer):i.R[8],p=t.kay(l),v=c.gx+i.R[0]*p[0]+i.R[2]*p[1],m=c.gz+i.R[6]*p[0]+i.R[8]*p[1];Gn.userData.add(h,v,c.gy+.0025,m,d,f,e.gor.iz,u)}if(o>.12)for(let l of i.wh)l.on&&l.f>=0&&jn-gv>.11&&Et.fl[l.f].load<.3&&(gv=jn,Ut.crack((.5+Math.random()*.5)*o),Lp(l.gx,l.gz,.3))}var Tv=(i,t,e,n)=>{if(t.wet)i.value=Math.max(.12,i.value-e*.6);else if(n){let s=0;for(let r of t.wh)r.on&&(s+=r.t===2?.02:Math.min(r.slip,4)*.0016);i.value=Math.min(1,i.value+s*e)}},wv=(i,t,e,n,s)=>{if(i.land>.5&&!e.l){let r=0;for(let a of i.wh)a.on&&a.t===2&&r++;ti.puff(i.p[0],Math.max(0,i.p[1]-t.fiz.h0),i.p[2],i.v[0],i.v[2],26,1.1),n>.1&&Ut.land(Math.min(1,i.land),r>1,n,s)}e.l=i.land>.3};function Uu(i){let t=Et.car,e=qt==="race"||qt==="count"||qt==="finish";Ev(t,en,Me,0,void 0,1,i,1),Tv(en.U.uSnow,t,i,e&&qt!=="count"),wv(t,Me,Uu,1,0),t.hit>.9&&!Uu.h&&Ut.hit(t.hit),Uu.h=t.hit>.5;let n=[];for(let s of Xe){let r=s.y.car,a=kp(r.p);Ev(r,s.view,s.y.arac,s.no*4+4,s.acc,e&&s.view.sec?Li(1.15-a.u/34,0,.8)*s.sol:0,i,a.kis),Tv(s.view.U.uSnow,r,i,e&&qt!=="count"),a.u<45&&wv(r,s.y.arac,s,a.kis,a.pan),n.push({c:r,a:s.y.arac,u:a.u,pan:a.pan})}ti.update(i),Ut.update(t,i,e&&!Es),Ut.rakipler(n,i,e&&!Es,ce.position,t)}var Wu=i=>i.hayalet>0&&Xe.length>0&&Math.floor(jn*9)%2===1,Ov=(i,t,e,n,s)=>{let r=Kt?Math.max(0,e[1]-n-(t.wh[0].on||t.wh[2].on?Math.min(t.wh[0].gy||0,t.wh[2].gy||0):0)):Math.max(0,e[1]-n-Zn(e[0],e[2]));Dn.uCarA.value[i].set(e[0],e[2],t.wet?0:r,s*(t.wet?Math.max(0,1-t.wetT):1)),Dn.uCarB.value[i].x=t.R[2],Dn.uCarB.value[i].y=t.R[8]},Hv=i=>{let t=0,e=0;for(let n of i.wh)n.on&&(t+=n.gy,e++);return e?t/e:0},Av=(i,t,e)=>{let n=i.rs.p,s=i.y.car,r=s.C.kutu,a=Math.hypot(s.R[2],s.R[8])||1,o=s.R[2]/a,l=s.R[8]/a,c=ce.position,h=c.x-n[0],u=c.z-n[2],d=Ii.p[0]-c.x,f=Ii.p[2]-c.z,p=h*l-u*o,v=h*o+u*l,m=c.y-n[1],g=0,_=1;if(Math.abs(p)<r[0]+e&&Math.abs(v)<r[1]+e&&m<r[2]+e)return!0;let M=(y,b,S,x)=>{if(Math.abs(b)<1e-6)return y>=S&&y<=x;let E=(S-y)/b,R=(x-y)/b;return g=Math.max(g,Math.min(E,R)),_=Math.min(_,Math.max(E,R)),g<=_};return M(p,d*l-f*o,-r[0]-t,r[0]+t)&&M(v,d*o+f*l,-r[1]-t,r[1]+t)&&M(m,Ii.p[1]+.05-c.y,-1,r[2]+t)};function W2(i){Dn.uCars.value=1+Xe.length;for(let t of Xe){let e=t.y.car,n=t.view,s=t.rs.p,r=s[0]-ce.position.x,a=s[2]-ce.position.z,o=Math.hypot(r,a);{let c=!t.sabit&&o<4&&(t.sil?Av(t,.15,.2):Av(t,.05,.11));t.silT=c?.3:Math.max(0,t.silT-i),t.sil=c||t.sil&&t.silT>0}t.sol=Li(t.sol+(t.sil?-i:i)/.18,0,1),n.silik(t.sol,Ri?Ri.samples:1);let l=!!n.sec&&t.sol>0&&r*Ws[0]+a*Ws[1]>-.9&&o<170&&!Wu(t.y);n.g.visible=l,Ov(t.no+1,e,s,t.y.arac.fiz.h0,n.sec&&!Wu(t.y)?t.sol:0),Dn.uCarB.value[t.no+1].z=xn.indexOf(t.y.arac),l&&(t.sev=o<(t.sev===0?3.8:3.3)?0:o<(t.sev<2?12.5:11.5)?1:2,n.duzey(We?t.sev===0?1:2:t.sev,We||t.sev?2:1),n.update(t.rs,i,Hv(e)))}}var ku=0,Wl=0;function Fu(i,t=!0){let e=ku?Math.min(ku,1.5):i;if(ku=0,jn+=i,qt==="count"){let a=Math.floor(go/Eu),o=Ut.muz.sayimYeri();Wl+=e,go=Math.max(go,o===null?Wl:Math.max(Math.min(o,Wl),Wl-.8)),Ai=Math.min(1,Ai+e/1.7);let l=Math.floor(go/Eu);if(l!==a&&l<3&&(Re(Jn.big,String(3-l)),Ut.beep(0)),go>=Hl){qt="race";for(let c of Et.hepsi)c.run=!0;Re(Jn.big,"Ba\u015Fla"),Ut.muz.mod("yaris"),Ut.beep(1),bo=0,setTimeout(()=>{Jn.big.hidden=!0},900)}}qt==="race"&&Ai<1&&(Ai=Math.min(1,Ai+Math.max(i,Math.min(e,.2))/.5)),qt==="finish"&&(Hu+=i,Ai=Math.max(0,Ai-i/2.2),Hu>1.6&&_t("son").hidden&&(_r("son"),Zl(),qi||_t("tekrar").focus())),(qt==="menu"||qt==="finish"||Ai<1)&&(Dv+=i*.2);let n=qt==="race"?D2():{steer:0,throttle:0,brake:0};Et.acc+=Math.min(i,.1);let s=0;for(;Et.acc>=Xr&&s<40;)Kl(),Et.tick(Co&&qt==="race"?Co(Et.car):n),Et.acc-=Xr,s++;s===40&&(Et.acc=0),H2(),O2(i);{let a=Li(Et.acc/Xr,0,1);Ep(Et.car,Dp,Ii,a);for(let o of Xe)Ep(o.y.car,o.prev,o.rs,a)}for(let a of Xe)!a.y.bitti&&a.y.lap>Ss&&(a.y.bitti=a.y.total);qt==="race"&&Et.lap>Ss&&B2(),qt==="race"&&Et.lap===Ss-1&&jn-xv>2&&(xv=jn,Ut.muz.hazirla(7,8)),Uu(i),en.g.visible=!Wu(Et),en.update(Ii,i,Hv(Et.car)),Np(i),W2(i);let r=Et.car;if(Ov(0,r,Ii.p,Me.fiz.h0,Wu(Et)?0:1),Kt&&(_p.userData.update(Et.fl,jn,bp),Ou.material.uniforms.uT.value=jn,Ou.material.uniforms.uRing.value=bp,Mp.material.uniforms.uT.value=jn),qt!=="menu"&&qt!=="load"&&(Re(Jn.lap,"Tur "+Li(Et.lap,1,Ss)+"/"+Ss),Re(Jn.lt,Pi(Et.lapT)),Re(Jn.tt,Pi(Et.total)),Re(Jn.v,String(Math.round(r.speed*3.6))),Re(Jn.b,Et.best?"En iyi tur "+Pi(Et.best):"")),Xe.length&&(qt==="race"||qt==="count"||qt==="finish")){let a=Ki.kare(i);qt==="finish"?(zv-=i)<=0&&!_t("son").hidden&&Bv():(Up(),kv.kare(Ki,i),a&&qt==="race"&&(Ut.kapi(a.fark>0?-1:1),mr(a.yer+". s\u0131raya "+(a.fark>0?"\xE7\u0131kt\u0131n":"d\xFC\u015Ft\xFCn"),1.4,a.fark>0?"iyi":"kotu")))}if(qt==="race"||qt==="count"){let a=Ai<1?[r.R[2],r.R[8]]:Ws,o=Math.hypot(a[0],a[1])||1;Ts.kare({x:Ii.p[0],z:Ii.p[2],s:r.s,d:r.d,v:r.speed,yon:[r.R[2],r.R[8]],fx:a[0]/o,fz:a[1]/o,q:Math.max(0,Et.prog-Math.max(0,Et.lap-1)*on),son:Et.lap===Ss},t),t&&Xe.forEach((l,c)=>Ts.nokta(c,l.rs.p[0],l.rs.p[2]))}t&&k2(),yr.userData.U.uT.value=jn,yr.userData.U.uSira.value=qt==="menu"?1:Ts.S.sira,bo>0&&(bo-=i,bo<=0&&(Jn.msg.hidden=!0)),t&&yo()}var xr=0,Vs=!1,Xl=!1,q2=0,Iu=0,vp=0,ea=0,xo=0,Yu=0,$l=0,Gv=0;function Vv(i){requestAnimationFrame(Vv),Wv(i)}function Wv(i,t=!0){if(ca){xr=i;return}let e=Es||document.hidden;if(Vs&&!e&&i-xr<29){Iu++;return}let n=i-xr;if(xr=i,!e){if(Gv++,Xl&&++vp>=60&&(Iu>=40&&(Vs=Xl=!1,ea=xo=0),Iu=vp=0),n<700&&Qn&&!la&&(Qn.feed(Math.min(n,250)*(Vs?.5:1))&&(ai=Qn.scale),!Vs))if(Qn.level===Hn.length-1&&n<250){if(ea+=n,xo++,ea>2500){let s=ea/xo;if(s>21){let r=Qn.cap(s);!r&&s>24&&!We&&!Eo&&!Yl&&(ua("buzrc.zayif","1"),Yl=!0,qt==="menu"&&Ro(!0)),r&&(ai=Qn.scale),(r||qi)&&(Vs=!0,Xl=r&&q2++===0,Iu=vp=0)}ea=xo=0}}else ea=xo=0;qt==="race"&&n<250&&(Yu+=n,$l++),ku=n/1e3,Fu(Li(n/1e3,.001,.05),t)}}function na(i){qt!=="race"&&qt!=="count"||(Es=i,_t("dur").hidden=!i,Ut.pause(i),vr&&vr.reset(),i||(xr=performance.now()))}var qv=!1,Xv=()=>qi&&!qv&&innerHeight>innerWidth*1.02,ha=!1;function Rv(){let i=Xv(),t=qt==="race"||qt==="count";i&&t&&!Es&&na(!0),_t("cevir").hidden=!(i&&(t||ha)),!i&&ha&&(ha=!1,oi())}var wp=null,mo=[],Yv=()=>Kt&&Cn.traverse(i=>{i.material&&i.layers.isEnabled(wn)&&(i.material.side=Ae)});function Ap(){for(let t of mo)Cn.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}),t.userData.rt&&t.userData.rt.dispose(),t.userData.U&&t.userData.U.uNo&&t.userData.U.uNo.value.dispose();let i=wp;if(!Kt){To=xp.kur(i,Dn,We),yr=ep(We),mo=[...To.parcalar,yr],Cn.add(...mo);return}mo=[dg(i.R16,i.Y16,i.meta,i.pano,i.sdT,We?2:1),gg(i.tx,i.meta,We),vg(i.tx,We),xg(ke,i.dal,i.agac,i.meta,We),yg(i.tx,We),yr=ep(We)],mo[0].renderOrder=-5,Cn.add(...mo)}function Cv(){let i=ke.getContext(),t=new Uint8Array(4),e=[],n=ai;try{Pp(),n=ai,ai=Hn[Hn.length-1],Et.reset(),Kl(),Ep(Et.car,Dp,Ii,1),en.update(Ii,0,0),Np(0);let s=performance.now(),r=s;for(let a=0;a<40&&(a<6||r-s<600);a++){yo(),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,t);let o=performance.now();a>1&&e.push(o-r),r=o}}catch(s){console.warn(s)}return ai=n,Mr.init=!1,e.length?e.sort((s,r)=>s-r).slice(0,3).reduce((s,r)=>s+r,0)/Math.min(3,e.length):0}async function Ro(i,t=!0){if(Yl=!1,!(ca||i===We)){ca=!0;try{t&&(_r("yuk"),_t("cubuk").style.width="100%",Re(_t("yuzde"),i?"Hafif g\xF6r\xFCnt\xFC haz\u0131rlan\u0131yor":"Tam g\xF6r\xFCnt\xFC haz\u0131rlan\u0131yor"),await new Promise(e=>setTimeout(e,60))),We=i;for(let e in Mo)Cn.remove(Mo[e].g),Mo[e].bosalt(),delete Mo[e];Xe=[],en.bosalt(),aa.bosalt(i),Ap(),Yv(),Qn=null,Lu=Du=0,yp=0,ea=xo=0,Vs=Xl=!1,await en.yukle(Me.id),gr(Me.id,Ci),t&&Kv()}catch(e){console.warn(e),Re(_t("aracad"),"\u0130ndirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.")}ca=!1,xr=performance.now(),t&&(_r("menu"),Io())}}function Kv(){(async()=>{let i=Me.id,t=xn.filter(n=>n.id!==i),e=async(n,s)=>{try{await n.yukle(s.id)}catch(r){console.warn("ara\xE7 inmedi",s.id,r)}};for(let n of t)await e({yukle:s=>aa.yukleRakip(s)},n);for(let n of t)await e(en,n)})()}function X2(i){if(i===Ie.id)return;ua("buzrc.harita",i);let t=new URL(location.href);t.searchParams.delete("h"),So("buzrc.harita")!==i&&t.searchParams.set("h",i),/h=\w+/.test(t.hash)&&(t.hash=""),t.href!==location.href?location.replace(t.href):location.reload()}function Y2(){if(ia.baslik){for(let i of document.querySelectorAll("#yuk h1, #menu h1"))i.textContent=ia.baslik;_t("yukne").textContent=ia.yuk,document.querySelector("#menu .giris").textContent=ia.giris}_t("harsec").append(...Object.values(su).map(i=>{let t=document.createElement("button");if(t.type="button",t.setAttribute("role","radio"),t.setAttribute("aria-checked",i.id===Ie.id),t.textContent=i.ad,i.deneme){let e=document.createElement("i");e.textContent="deneme",t.append(" ",e)}return t.onclick=()=>{qt==="menu"&&X2(i.id)},t}))}async function K2(){Y2();let i=_t("cubuk"),t=_t("yuzde");ms.total=(Kt?window.BUZ_BOY||8e6:((window.BUZ_HAR||{})[Ie.id]||[8e6,8e6])[We?1:0])+((window.BUZ_ARAC||{})[_v()]||[2e6,7e5])[We?1:0],ms.cb=(y,b)=>{i.style.width=(y*100).toFixed(1)+"%",Re(t,"%"+Math.round(y*100)+" \xB7 "+(b/1048576).toFixed(1).replace(".",",")+" MB")};let e=y=>fr(y).then(b=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)),n=Promise.race([Ut.load(e),new Promise(y=>setTimeout(y,25e3))]),s=()=>new Promise(y=>setTimeout(y,30)),r=new ks(256,{type:ql,generateMipmaps:!0,minFilter:cn}),a=new as(.3,9e3,r);if(Kt){await zd();let[y,b,S,x,E,R,T,I,P,A,D,O,U,L]=await Promise.all([$n("buzA.png"),$n("buzB.png"),$n("egim.png"),$n("dip.jpg"),$n("pano.webp",{clamp:!0,aniso:4}),$n("dal.webp",{clamp:!0,clampS:!0}),Yr("uzak_r.bin",Uint16Array),Yr("uzak_y.bin",Uint16Array),Yr("yakin_y.bin",Uint16Array),Yr("kiyi_d.bin",Int8Array),Yr("kiyi.bin",Int16Array),Yr("agac.bin",Uint16Array),fr("harita.bin"),ng("meta.json")]);await n,Re(t,"Sahne kuruluyor"),await s(),ig(P,A,D),ag(),Rd(Vi),gs.a=U,K0(Kr);let k=new Uint8Array(A.length);for(let Y=0;Y<A.length;Y++)k[Y]=A[Y]+128;let z={A:y,B:b,N:S,bed:x,map:Bd(U,gs.nx,gs.nz,Yn,an)},H=Bd(k,400,400,Ei,an);Cn.add(fg()),wp={R16:T,Y16:I,meta:L,pano:E,sdT:H,tx:z,dal:R,agac:O},Ap(),Ou=Eg(z,Dn),_p=wg(z,Dn),Mp=Cg(z),Gn=Ig(),ti.o.material.uniforms.tB.value=b,Cn.add(Sg(z,Dn),Ou,_p,Ag(),Rg(z),Pg(),Qd(),Mp,Gn,ti.o),Yv(),a.layers.set(wn),a.position.set(-150,.5,-20)}else{await zd(Ie.id+"/veri.json");let[y,b]=await Promise.all([xp.yukle(We),$n("buzB.png")]);await n,Re(t,"Sahne kuruluyor"),await s(),Z0(Bg,$r),Nu=new cu(We?768:1280),Nu.ciz(ke,Cn,[0,0,0],0,1),wp=y,Ap(),Gn=Vg(),ti.o.material.uniforms.tB.value=b;let S=Qd();Cn.add(S,Gn,ti.o),xp.direkGolgesi(ke,[S,yr],y,Nu);let x=ve(vn+3);a.layers.set(Zr),a.position.set(x.x,Zn(x.x,x.z)+.45,x.z),To.kup(!0,a.position)}Ts=Yg({harita:_t("harita"),yol:_t("yol")}),yr.visible=!1,ke.autoClear=!0,a.update(ke,Cn),ke.autoClear=!1;let o=Kt?Jg:jg[Ie.id];if(vi.has("isik")||!o){o=$g(ke,Cn,a,ur[2]);let y=[0,1,2].map(b=>ur[0][b]/(o.u[0][b]+o.u[2][b]*.6667));Kt||(y=[1.15,1.15,1.15]);for(let b of[o.u,o.b])for(let S of b)for(let x=0;x<3;x++)S[x]*=y[x];window.ISIK_OLCULEN=JSON.parse(JSON.stringify(o))}o={...o,g:ur[2]},yr.visible=!0,To&&To.kup(!1),aa=new _u(ke,r.texture,o,{bin:y=>eg(y),resim:y=>$n(y,{clamp:!0,clampS:!0}),hafif:We,sira:xn.map(y=>y.id)}),Dn.uGolge.value=aa.golge,en=new Bl(aa),Cn.add(en.g);for(let y of xn){try{let b=JSON.parse(localStorage.getItem("buzrc.eniyi."+zu+ru+"."+y.id)),S=Hs[y.id];b&&b.t>0&&(!S||b.t<S.t)&&(Hs[y.id]=b)}catch{}Hs[y.id]&&!(Hs[y.id].t>0)&&delete Hs[y.id]}try{let y=JSON.parse(So("buzrc.derece"+zu)||"{}");for(let b in y)y[b]>=1&&y[b]<=4&&(Ao[b]=y[b])}catch{}Yi=(vi.get("mod")||So("buzrc.mod"))==="zaman"?"zaman":"yaris",xi=Li(Math.round(+(vi.get("zor")??So("buzrc.zor")??0))||0,0,ta.length-1),en.geldi=()=>Io(),en.gelmedi=y=>{let b=xn.find(S=>en.hazir(S.id));b&&b.id!==y&&(gr(b.id),Re(_t("aracad"),"Ara\xE7 indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip yeniden dene."))};{let y=vi.get("renk");try{y=y??localStorage.getItem("buzrc.renk")}catch{}let b=_v();await en.yukle(b),ms.cb=null,gr(b,+(y||0)||0)}Re(t,"Son haz\u0131rl\u0131k"),en.showAll(!0);try{await Promise.race([ke.compileAsync(Cn,ce),new Promise(y=>setTimeout(y,2e4))])}catch(y){console.warn(y)}en.showAll(!1),!We&&!Eo&&!la&&!dp&&vi.get("olcme")!=="0"&&Cv()>24&&(ua("buzrc.zayif","1"),Re(t,"Bilgisayar\u0131na g\xF6re hafif g\xF6r\xFCnt\xFC haz\u0131rlan\u0131yor"),await new Promise(b=>setTimeout(b,30)),await Ro(!0,!1));let l=document.documentElement,c=()=>{qt==="race"&&!Es&&Et.pen<=0&&(Et.respawn(Et.car.s,0),Et.ev.push({k:"back",t:Et.t,x:0,z:0,v:0}))};vr=ov(_t("dk"));let h=!1,u=()=>_t(h&&l.classList.contains("touch")?"kolsag":"kolsol").append(_t("harita"));try{h=localStorage.getItem("buzrc.yon")==="sag"}catch{}let d=()=>{l.classList.toggle("ters",h),vr.ters=h,u();for(let y of["yon","yon2"])Re(_t(y),"Y\xF6n: "+(h?"sa\u011Fda":"solda"))};d();for(let y of["yon","yon2"])_t(y).onclick=()=>{Ut.start(),Ut.tikla(),h=!h;try{localStorage.setItem("buzrc.yon",h?"sag":"sol")}catch{}d()};let f=y=>{l.classList.contains("touch")!==y&&(l.classList.toggle("touch",y),vr.reset(),u(),Zl())};addEventListener("touchstart",()=>f(!0),{passive:!0});for(let y of["touchend","click"])addEventListener(y,()=>Ut.start(),{passive:!0});addEventListener("gesturestart",y=>y.preventDefault()),_t("dkdur").onclick=()=>na(!0),_t("dkdon").onclick=c;let p=()=>document.fullscreenElement||document.webkitFullscreenElement;_t("tam").hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled),_t("tam").onclick=async()=>{try{if(p())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await(l.requestFullscreen||l.webkitRequestFullscreen).call(l);try{await screen.orientation.lock("landscape")}catch{}}}catch{}},_t("dikoyna").onclick=()=>{qv=!0,_t("cevir").hidden=!0,ha&&(ha=!1,oi())},addEventListener("orientationchange",()=>setTimeout(Rv,80)),addEventListener("keydown",y=>{if(y.repeat){(y.code.startsWith("Arrow")||y.code==="Space")&&y.preventDefault();return}gi[y.code]=!0;let b=y.code;if((b.startsWith("Arrow")||b==="Space")&&y.preventDefault(),qi||f(!1),y.target instanceof HTMLButtonElement&&(b==="Enter"||b==="Space")){y.preventDefault(),y.target.click();return}if(b==="KeyP"||b==="Escape")na(!Es);else if(b==="KeyM")Ut.next(),Ut.start(),g(),Ut.tikla();else if(b==="KeyN")Ut.start(),M();else if(b==="KeyR")c();else if(qt==="menu"&&(b==="ArrowLeft"||b==="ArrowRight")){let S=xn.indexOf(Me),x=xn.length;Ut.start(),gr(xn[(S+(b==="ArrowRight"?1:x-1))%x].id),Ut.arm()}else qt==="menu"&&(b==="ArrowUp"||b==="ArrowDown"||b==="KeyC")?(Ut.start(),gr(Me.id,Ci+(b==="ArrowUp"?-1:1)),Ut.tikla(1,Ci)):(b==="Enter"||b==="Space")&&(qt==="menu"||qt==="finish"&&Hu>1.6)&&oi()}),addEventListener("keyup",y=>{gi[y.code]=!1}),addEventListener("blur",()=>{for(let y in gi)gi[y]=!1;qt==="race"&&na(!0),Ut.uyu(!0)}),addEventListener("focus",()=>Ut.uyu(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&na(!0),Ut.uyu(document.hidden)});let v=["kapal\u0131","az","a\xE7\u0131k"],m=(y,b,S)=>{for(let x of y){let E=_t(x);E.dataset.l=S,E.setAttribute("aria-label",b+": "+v[S]),E.title=b+": "+v[S],Re(E.lastElementChild,b+": "+v[S])}},g=()=>m(["ses","ses2"],"Ses",Ut.level),_=()=>m(["muz","muz2"],"M\xFCzik",Ut.muz.duzey),M=()=>{Ut.muz.setDuzey((Ut.muz.duzey+2)%3),_(),Ut.tikla()};g(),_(),_t("ses").onclick=_t("ses2").onclick=()=>{Ut.next(),Ut.start(),g(),Ut.tikla()},_t("muz").onclick=_t("muz2").onclick=()=>{Ut.start(),M()},_t("gor").onclick=()=>{qt!=="menu"||ca||(Ut.start(),Ut.tikla(),Eo=We?"tam":"hafif",ua("buzrc.gor",Eo),Ro(!We))},_t("basla").onclick=oi,_t("tekrar").onclick=oi,_t("devam").onclick=()=>{Ut.tikla(),na(!1)},_t("menuye").onclick=_t("menuye2").onclick=()=>{Ut.tikla(2),Es=!1,Ut.pause(!1),yv()},new ResizeObserver(()=>{Zl(),Rv(),!dp&&(Pp(),Es&&(Np(0),yo()))}).observe(ws);try{window.claude?.hot?.snapshot(()=>({bests:Hs}))}catch{}if(oa&&(Co=Nd({skill:1,serit:Kt?-1.05:Bs[0]})),la&&(ai=+la),yv(),_r("yuk"),window.buz={sim:Et,cam:ce,cs:Mr,scene:Cn,renderer:ke,errs:Pu,T:Tn,frame:Fu,draw:yo,start:oi,sound:Ut,view:en,ARACLAR:xn,arac:(y,b)=>(gr(y,b),Me.id),get mod(){return Yi},set mod(y){Gu(y)},get zor(){return xi},set zor(y){Gu(Yi,y)},get R(){return Xe},sira:Ki,get depo(){return aa},get hafif(){return We},gorunumYap:Ro,zayifOlc:Cv,get mesgul(){return ca},get sc(){return Qn},get scale(){return ai},get state(){return qt},set drv(y){Co=y?Nd({skill:+y,serit:Kt?-1.05:Bs[0]}):null},kare(y,b=1/60){for(let S=0;S<y;S++)Fu(b,S===y-1)},bak(y,b,S){ce.position.set(...y),ce.up.set(0,1,0),ce.lookAt(...b),S&&(ce.fov=S,ce.updateProjectionMatrix()),yo()},info:()=>ke.info.render,PHONE:qi,HDR:Cp,MSMAX:qu,get dk(){return vr},get yon(){return Ts},get cap30(){return Vs},set cap30(y){Vs=!!y},get capKilit(){return Xl},olc:()=>({n:$l,t:Yu}),tik:Wv,get kareN(){return Gv},yuk(){let y=ke.info;y.autoReset=!1,y.reset(),yo();let b={ucgen:y.render.triangles,cagri:y.render.calls};return y.autoReset=!0,b},dbg:{U:Dn,mcam:Gs,show(){ra.u.t.value=sa.texture,ra.u.b.value=Os.texture,ra.run(null)},rt:()=>[Ri,sa]}},Fu(1/60),Pu.length){_r("yuk"),Re(t,"Ekran kart\u0131 sahneyi \xE7izemedi: "+String(Pu[0]).split(`
`)[0].slice(0,160));return}_r("menu"),qi||_t("basla").focus(),dp||(xr=performance.now(),requestAnimationFrame(Vv),oa&&oi()),Kv(),Ut.loadMuz(e)}var Iv=i=>{i&&i.bests&&(Hs=i.bests),K2().catch(t=>{console.error(t);let e=_t("yuzde");e&&(e.textContent="A\xE7\u0131lamad\u0131: "+(t&&t.message?t.message:t))})};window.claude?.hot?.ready?window.claude.hot.ready(Iv):Iv(window.claude?.hot?.data??{});})();
