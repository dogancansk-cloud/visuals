(()=>{var l0=Object.defineProperty;var c0=(i,t)=>{for(var e in t)l0(i,e,{get:t[e],enumerable:!0})};var _d=0,tu=1,yd=2;var Ja=1,Md=2,Ur=3,wi=0,cn=1,Ee=2,Xs=0,Fr=1,eu=2,nu=3,iu=4,Xl=5;var qs=100,bd=101,Sd=102,wd=103,Ed=104,Td=200,ql=201,Ad=202,Rd=203,su=204,$a=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Nd=211,Ud=212,Fd=213,Od=214,ol=0,ll=1,cl=2,Ar=3,hl=4,ul=5,fl=6,dl=7,ru=0,Bd=1,zd=2,jn=0,au=1,ou=2,lu=3,cu=4,hu=5,uu=6,fu=7;var du=300,Wi=301,_s=302,ja=303,Qa=304,zs=1e3,Pn=1001,pl=1002,be=1003,Yl=1004;var pu=1005;var Fe=1006,kd=1007;var In=1008;var hn=1009,mu=1010,gu=1011,Or=1012,Zl=1013,Gn=1014,wn=1015,En=1016,Kl=1017,Jl=1018,Ys=1020,xu=35902,vu=35899,_u=1021,yu=1022,Tn=1023,yi=1026,Ei=1027,Br=1028,$l=1029,ys=1030,jl=1031;var Ql=1033,to=33776,eo=33777,no=33778,io=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,ac=37496,oc=37488,lc=37489,so=37490,cc=37491,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,xc=37815,vc=37816,_c=37817,yc=37818,Mc=37819,bc=37820,Sc=37821,wc=36492,Ec=36494,Tc=36495,Ac=36283,Rc=36284,ro=36285,Cc=36286;var Ea=2300,ml=2301,rl=2302,Xh=2303,qh=2400,Yh=2401,Zh=2402;var Hd=3200;var Mu=0,Vd=1,Ln="",kn="srgb",ks="srgb-linear",Ta="linear",ge="srgb";var al=7680;var Gd=519,Wd=512,Xd=513,qd=514,bu=515,Yd=516,Zd=517,Su=518,wu=519,Kd=35044,zr=35048;var Eu="300 es",Jn=2e3,Aa=2001;function h0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var u0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(u0.Float16Array=Float16Array);function f0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){let i=Ra("canvas");return i.style.display="block",i}var kf={},Rr=null;function Tu(...i){let t="THREE."+i.shift();Rr?Rr("log",t,...i):console.log(t,...i)}function $d(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=$d(i);let t="THREE."+i.shift();if(Rr)Rr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=$d(i);let t="THREE."+i.shift();if(Rr)Rr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function _i(...i){let t=i.join(" ");t in kf||(kf[t]=!0,kt(...i))}function jd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qd={[ol]:ol,[cl]:fl,[hl]:hl,[Ar]:ul,[ll]:ll,[fl]:cl,[dl]:dl,[ul]:Ar},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _h=Math.PI/180,gl=180/Math.PI;function kr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function d0(i,t){return(i%t+t)%t}function yh(i,t,e){return(1-e)*i+e*t}function Pc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function p0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function m0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Du=class Du{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Du.prototype.isVector2=!0;var St=Du,an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(h!==x||l!==f||c!==d||u!==m){let p=l*f+c*d+u*m+h*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+f*o,c=c*g+d*o,u=u*g+m*o,h=h*g+x*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+m*o,h=h*g+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*h+l*d-c*f,t[e+1]=l*m+u*f+c*h-o*d,t[e+2]=c*m+u*d+o*f-l*h,t[e+3]=u*m-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;var k=Nu,Mh=new k,Hf=new an,Uu=class Uu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],_=s[1],M=s[4],y=s[7],w=s[2],b=s[5],v=s[8];return r[0]=a*x+o*_+l*w,r[3]=a*p+o*M+l*b,r[6]=a*g+o*y+l*v,r[1]=c*x+u*_+h*w,r[4]=c*p+u*M+h*b,r[7]=c*g+u*y+h*v,r[2]=f*x+d*_+m*w,r[5]=f*p+d*M+m*b,r[8]=f*g+d*y+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,m=e*h+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(t,e)),this}rotate(t){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-t)),this}translate(t,e){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uu.prototype.isMatrix3=!0;var Vt=Uu,bh=new Vt,Vf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g0(){let i={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ks]:{primaries:t,whitePoint:n,transfer:Ta,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:Vf,fromXYZ:Gf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),i}var ne=g0();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ur===void 0&&(ur=Ra("canvas")),ur.width=t.width,ur.height=t.height;let s=ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},x0=0,Cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sh(s[a].image)):r.push(Sh(s[a]))}else r=Sh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var v0=0,wh=new k,on=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Fe,a=In,o=Tn,l=hn,c=i.DEFAULT_ANISOTROPY,u=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=kr(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=du;on.DEFAULT_ANISOTROPY=1;var Fu=class Fu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,w=(g+1)/2,b=(u+f)/4,v=(h+x)/4,S=(m+p)/4;return M>y&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=v/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fu.prototype.isVector4=!0;var jt=Fu,vl=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ca=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wl=class Wl{constructor(t,e,n,s,r,a,o,l,c,u,h,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,f,d,m,x,p)}set(t,e,n,s,r,a,o,l,c,u,h,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),a=1/fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,m=o*u,x=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,m=c*u,x=c*h;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,m=c*u,x=c*h;e[0]=f-x*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*h,m=o*u,x=o*h;e[0]=l*u,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=x-f*h,e[8]=m*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+m,e[10]=f-x*h}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=a*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_0,t,y0)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),os.crossVectors(n,Bn),os.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),os.crossVectors(n,Bn)),os.normalize(),Io.crossVectors(Bn,os),s[0]=os.x,s[4]=Io.x,s[8]=Bn.x,s[1]=os.y,s[5]=Io.y,s[9]=Bn.y,s[2]=os.z,s[6]=Io.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],M=n[7],y=n[11],w=n[15],b=s[0],v=s[4],S=s[8],R=s[12],A=s[1],P=s[5],I=s[9],L=s[13],N=s[2],H=s[6],W=s[10],D=s[14],B=s[3],O=s[7],F=s[11],G=s[15];return r[0]=a*b+o*A+l*N+c*B,r[4]=a*v+o*P+l*H+c*O,r[8]=a*S+o*I+l*W+c*F,r[12]=a*R+o*L+l*D+c*G,r[1]=u*b+h*A+f*N+d*B,r[5]=u*v+h*P+f*H+d*O,r[9]=u*S+h*I+f*W+d*F,r[13]=u*R+h*L+f*D+d*G,r[2]=m*b+x*A+p*N+g*B,r[6]=m*v+x*P+p*H+g*O,r[10]=m*S+x*I+p*W+g*F,r[14]=m*R+x*L+p*D+g*G,r[3]=_*b+M*A+y*N+w*B,r[7]=_*v+M*P+y*H+w*O,r[11]=_*S+M*I+y*W+w*F,r[15]=_*R+M*L+y*D+w*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=l*d-c*f,M=o*d-c*h,y=o*f-l*h,w=a*d-c*u,b=a*f-l*u,v=a*h-o*u;return e*(x*_-p*M+g*y)-n*(m*_-p*w+g*b)+s*(m*M-x*w+g*v)-r*(m*y-x*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-n*a,M=e*l-s*a,y=e*c-r*a,w=n*l-s*o,b=n*c-r*o,v=s*c-r*l,S=u*x-h*m,R=u*p-f*m,A=u*g-d*m,P=h*p-f*x,I=h*g-d*x,L=f*g-d*p,N=_*L-M*I+y*P+w*A-b*R+v*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return t[0]=(o*L-l*I+c*P)*H,t[1]=(s*I-n*L-r*P)*H,t[2]=(x*v-p*b+g*w)*H,t[3]=(f*b-h*v-d*w)*H,t[4]=(l*A-a*L-c*R)*H,t[5]=(e*L-s*A+r*R)*H,t[6]=(p*y-m*v-g*M)*H,t[7]=(u*v-f*y+d*M)*H,t[8]=(a*I-o*A+c*S)*H,t[9]=(n*A-e*I-r*S)*H,t[10]=(m*b-x*y+g*_)*H,t[11]=(h*y-u*b-d*_)*H,t[12]=(o*R-a*P-l*S)*H,t[13]=(e*P-n*R+s*S)*H,t[14]=(x*M-m*w-p*_)*H,t[15]=(u*w-h*M+f*_)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,m=r*h,x=a*u,p=a*h,g=o*h,_=l*c,M=l*u,y=l*h,w=n.x,b=n.y,v=n.z;return s[0]=(1-(x+g))*w,s[1]=(d+y)*w,s[2]=(m-M)*w,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+g))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(m+M)*v,s[9]=(p-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,u=1/o,h=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,e.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Jn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Aa)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Jn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Aa)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Wl.prototype.isMatrix4=!0;var re=Wl,fr=new k,ii=new re,_0=new k(0,0,0),y0=new k(1,1,1),os=new k,Io=new k,Bn=new k,Wf=new re,Xf=new an,$n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},M0=0,qf=new k,dr=new an,Fi=new re,Lo=new k,ga=new k,b0=new k,S0=new an,Yf=new k(1,0,0),Zf=new k(0,1,0),Kf=new k(0,0,1),Jf={type:"added"},w0={type:"removed"},pr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Th=!0,Ah=!0,bi=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new $n,n=new an,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Vt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Th,this.matrixWorldAutoUpdate=Ah,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Yf,t)}rotateY(t){return this.rotateOnAxis(Zf,t)}rotateZ(t){return this.rotateOnAxis(Kf,t)}translateOnAxis(t,e){return qf.copy(t).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yf,t)}translateY(t){return this.translateOnAxis(Zf,t)}translateZ(t){return this.translateOnAxis(Kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lo.copy(t):Lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(ga,Lo,this.up):Fi.lookAt(Lo,ga,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(Fi),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jf),pr.child=t,this.dispatchEvent(pr),pr.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w0),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jf),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,t,b0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,S0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Th=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah=t}};bi.DEFAULT_UP=new k(0,1,0);var He=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},E0={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(E0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Rh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=d0(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rh(a,r,t+1/3),this.g=Rh(a,r,t),this.b=Rh(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=kn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){let n=tp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return ne.workingToColorSpace(xn.copy(this),t),Math.round(Jt(xn.r*255,0,255))*65536+Math.round(Jt(xn.g*255,0,255))*256+Math.round(Jt(xn.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=kn){ne.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Ns),si.s===0&&(si.h=Ns.h),Ns.s===0&&(Ns.h=si.h);let n=yh(si.h,Ns.h,e),s=yh(si.s,Ns.s,e),r=yh(si.l,Ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new ae;ae.NAMES=tp;var us=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new k,Oi=new k,Ch=new k,Bi=new k,mr=new k,gr=new k,$f=new k,Ph=new k,Ih=new k,Lh=new k,Dh=new jt,Nh=new jt,Uh=new jt,Ia=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ri.subVectors(s,e),Oi.subVectors(n,e),Ch.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Oi),l=ri.dot(Ch),c=Oi.dot(Oi),u=Oi.dot(Ch),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(a,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dh.setScalar(0),Nh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(t,e),Nh.fromBufferAttribute(t,n),Uh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dh,r.x),a.addScaledVector(Nh,r.y),a.addScaledVector(Uh,r.z),a}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Oi.subVectors(t,e),ri.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ri.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;mr.subVectors(s,n),gr.subVectors(r,n),Ph.subVectors(t,n);let l=mr.dot(Ph),c=gr.dot(Ph);if(l<=0&&c<=0)return e.copy(n);Ih.subVectors(t,s);let u=mr.dot(Ih),h=gr.dot(Ih);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(mr,a);Lh.subVectors(t,r);let d=mr.dot(Lh),m=gr.dot(Lh);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(gr,o);let p=u*m-d*h;if(p<=0&&h-u>=0&&d-m>=0)return $f.subVectors(r,s),o=(h-u)/(h-u+(d-m)),e.copy(s).addScaledVector($f,o);let g=1/(p+x+f);return a=x*g,o=f*g,e.copy(n).addScaledVector(mr,a).addScaledVector(gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xa),No.subVectors(this.max,xa),xr.subVectors(t.a,xa),vr.subVectors(t.b,xa),_r.subVectors(t.c,xa),!Fh(T0,xr,vr,_r,No)))return!1;ls.subVectors(vr,xr),cs.subVectors(_r,vr),Us.subVectors(xr,_r);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Us.z,Us.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Us.z,0,-Us.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Us.y,Us.x,0];return Fh(e,xr,vr,_r,No)?(Uo.crossVectors(ls,cs),e=[Uo.x,Uo.y,Uo.z],Fh(e,xr,vr,_r,No)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new k,new k,new k,new k,new k,new k,new k,new k],ai=new k,Do=new Si,xr=new k,vr=new k,_r=new k,ls=new k,cs=new k,Us=new k,xa=new k,No=new k,Uo=new k,Fs=new k,T0=[1,0,0,0,1,0,0,0,1];function Fh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fs.fromArray(i,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),u=n.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Xe=new k,Fo=new St,A0=0,Ht=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kd,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?Au(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):p0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):m0(t,this.array)}};var La=class extends Ht{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Da=class extends Ht{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Ht{constructor(t,e,n){super(new Float32Array(t),e,n)}},R0=new Si,va=new k,Oh=new k,fs=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):R0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;va.subVectors(t,this.center);let e=va.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(va,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(va.copy(t.center).add(Oh)),this.expandByPoint(va.copy(t.center).sub(Oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},C0=0,Kn=new re,Bh=new bi,yr=new k,zn=new Si,_a=new Si,xi=new k,Oo=new k,Bo=new k,ve=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(h0(t)?Da:La)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Bh.lookAt(t),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oo.addVectors(this.boundingBox.min,zn.min),Bo.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Oo),this.boundingBox.expandByPoint(Bo)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(Oo.addVectors(zn.min,_a.min),Bo.addVectors(zn.max,_a.max),zn.expandByPoint(Oo),zn.expandByPoint(Bo)):(zn.expandByPoint(_a.min),zn.expandByPoint(_a.max))}zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xi.fromBufferAttribute(o,c),l&&(yr.fromBufferAttribute(t,c),xi.add(yr)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new k,l[R]=new k;let u=new k,h=new k,f=new k,d=new St,m=new St,x=new St,p=new k,g=new k;function _(R,A,P){c[R]=c[A]=c[P]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),h.sub(u),f.sub(u),m.sub(d),x.sub(d);let I=1/(m.x*x.y-x.x*m.y);isFinite(I)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(I),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(I),o[R].add(p),o[A].add(p),o[P].add(p),l[R].add(g),l[A].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,A=M.length;R<A;++R){let P=M[R],I=P.start,L=P.count;for(let N=I,H=Math.min(t.count,I+L);N<H;N+=3)_(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new k,w=new k,b=new k,v=new k;function S(R){b.fromBufferAttribute(s,R),v.copy(b);let A=o[R];y.copy(A),y.sub(b.multiplyScalar(b.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),w.crossVectors(v,A);let I=w.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,A=n.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ht(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,h=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new Ht(f,u,h)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zh=new k,P0=new k,I0=new Vt,oi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zh.subVectors(n,e).cross(P0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||I0.getNormalMatrix(t),s=this.coplanarPoint(zh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},L0=0,Hs=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Fr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=$a,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new St().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new k,kh=new k,zo=new k,ko=new k,yl=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kh.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),ko.copy(this.origin).sub(kh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zo),o=ko.dot(this.direction),l=-ko.dot(zo),c=ko.lengthSq(),u=Math.abs(1-a*a),h,f,d,m;if(u>0)if(h=a*l-o,f=a*o-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kh).addScaledVector(zo,f),d}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(u),v,S,R,A,P,I,L,N,H,W,D,B;if(y>=w&&y>=b?(R=l,I=h,H=m,B=g,l>=0?(v=c,S=u,A=f,P=d,L=x,N=p,W=_,D=M):(v=u,S=c,A=d,P=f,L=p,N=x,W=M,D=_)):w>=b?(R=c,I=f,H=x,B=_,c>=0?(v=u,S=l,A=d,P=h,L=p,N=m,W=M,D=g):(v=l,S=u,A=h,P=d,L=m,N=p,W=g,D=M)):(R=u,I=d,H=p,B=M,u>=0?(v=l,S=c,A=h,P=f,L=m,N=x,W=g,D=_):(v=c,S=l,A=f,P=h,L=x,N=m,W=_,D=g)),R===0)return null;let O=v/R,F=S/R,G=1/R,tt=A-O*I,bt=P-F*I,X=L-O*H,ot=N-F*H,at=W-O*B,Mt=D-F*B,mt=at*ot-Mt*X,Ft=tt*Mt-bt*at,oe=X*bt-ot*tt;if(s){if(mt<0||Ft<0||oe<0)return null}else if((mt<0||Ft<0||oe<0)&&(mt>0||Ft>0||oe>0))return null;let wt=mt+Ft+oe;if(wt===0)return null;let Gt=G*(mt*I+Ft*H+oe*B);return(wt>0?Gt<0:Gt>0)?null:this.at(Gt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ml=class extends Hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jf=new re,Os=new yl,Ho=new fs,Qf=new k,Vo=new k,Go=new k,Wo=new k,td=new k,ed=new k,nd=new k,Xo=new St,qo=new St,Yo=new St,Hh=new jt,Zo=new jt,id=new k,Ko=new k,$t=class extends bi{constructor(t=new ve,e=new Ml){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Zo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Hh.fromBufferAttribute(a[c],e),o?Zo.addScaledVector(Hh,h):Zo.addScaledVector(Hh.sub(n),h))}n.add(Zo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(Ho.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Ho,Qf)===null||Os.origin.distanceToSquared(Qf)>(t.far-t.near)**2))&&(jf.copy(r).invert(),Os.copy(t.ray).applyMatrix4(jf),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,w=M;y<w;y+=3){let b=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);s=Jo(this,g,t,n,c,u,h,b,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);s=Jo(this,a,t,n,c,u,h,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,w=M;y<w;y+=3){let b=y,v=y+1,S=y+2;s=Jo(this,g,t,n,c,u,h,b,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=p,M=p+1,y=p+2;s=Jo(this,a,t,n,c,u,h,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function D0(i,t,e,n,s,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===wi,o),l===null)return null;Ko.copy(o),Ko.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ko);return c<e.near||c>e.far?null:{distance:c,point:Ko.clone(),object:i}}function Jo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Vo),i.getVertexAttribute("position",l,Go),i.getVertexAttribute("position",c,Wo);let u=D0(i,t,e,n,Vo,Go,Wo,id);if(u){let h=new k;Ia.getBarycoord(id,Vo,Go,Wo,h),s&&(i.getVertexAttribute("uv",o,Xo),i.getVertexAttribute("uv",l,qo),i.getVertexAttribute("uv",c,Yo),u.uv=new St().addScaledVector(Xo,h.x).addScaledVector(qo,h.y).addScaledVector(Yo,h.z)),r&&(i.getVertexAttribute("uv1",o,Xo),i.getVertexAttribute("uv1",l,qo),i.getVertexAttribute("uv1",c,Yo),u.uv1=new St().addScaledVector(Xo,h.x).addScaledVector(qo,h.y).addScaledVector(Yo,h.z)),a&&(i.getVertexAttribute("normal",o,td),i.getVertexAttribute("normal",l,ed),i.getVertexAttribute("normal",c,nd),u.normal=new k().addScaledVector(td,h.x).addScaledVector(ed,h.y).addScaledVector(nd,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};Ia.getNormal(Vo,Go,Wo,f.normal),u.face=f,u.barycoord=h}return u}var Vi=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=be,u=be,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class extends Ht{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new re,sd=new re,$o=[],rd=new Si,N0=new re,ya=new $t,Ma=new fs,ds=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ln(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),rd.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),Ma.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),t.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),sd.multiplyMatrices(n,Mr),ya.matrixWorld=sd,ya.raycast(t,$o);for(let a=0,o=$o.length;a<o;a++){let l=$o[a];l.instanceId=r,l.object=this,e.push(l)}$o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(s*this.count),s,this.count,Br,wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new fs,U0=new St(.5,.5),jo=new k,Vs=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,d-u,g-m,w-_).normalize(),s[1].setComponents(c+a,d+u,g+m,w+_).normalize(),s[2].setComponents(c+o,d+h,g+x,w+M).normalize(),s[3].setComponents(c-o,d-h,g-x,w-M).normalize(),n)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,d-f,g-p,w-y).normalize();else if(s[4].setComponents(c-l,d-f,g-p,w-y).normalize(),e===Jn)s[5].setComponents(c+l,d+f,g+p,w+y).normalize();else if(e===Aa)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=U0.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(jo.x=s.normal.x>0?t.max.x:t.min.x,jo.y=s.normal.y>0?t.max.y:t.min.y,jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new re,bl=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vs),n[s].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Na=class extends on{constructor(t=[],e=Wi,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ua=class extends on{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends on{constructor(t,e,n=Gn,s,r,a,o=be,l=be,c,u=yi,h=1){if(u!==yi&&u!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fa=class extends li{constructor(t,e=Gn,n=Wi,s,r,a=be,o=be,l,c=yi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oa=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ps=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(h,2));function m(x,p,g,_,M,y,w,b,v,S,R){let A=y/v,P=w/S,I=y/2,L=w/2,N=b/2,H=v+1,W=S+1,D=0,B=0,O=new k;for(let F=0;F<W;F++){let G=F*P-L;for(let tt=0;tt<H;tt++){let bt=tt*A-I;O[x]=bt*_,O[p]=G*M,O[g]=N,c.push(O.x,O.y,O.z),O[x]=0,O[p]=0,O[g]=b>0?1:-1,u.push(O.x,O.y,O.z),h.push(tt/v),h.push(1-F/S),D+=1}}for(let F=0;F<S;F++)for(let G=0;G<v;G++){let tt=f+G+H*F,bt=f+G+H*(F+1),X=f+(G+1)+H*(F+1),ot=f+(G+1)+H*F;l.push(tt,bt,ot),l.push(bt,X,ot),B+=6}o.addGroup(d,B,R),d+=B,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ci=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,x=[],p=n/2,g=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(d,2));function _(){let y=new k,w=new k,b=0,v=(e-t)/n;for(let S=0;S<=r;S++){let R=[],A=S/r,P=A*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,N=L*l+o,H=Math.sin(N),W=Math.cos(N);w.x=P*H,w.y=-A*n+p,w.z=P*W,h.push(w.x,w.y,w.z),y.set(H,v,W).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-A),R.push(m++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=x[R][S],P=x[R+1][S],I=x[R+1][S+1],L=x[R][S+1];(t>0||R!==0)&&(u.push(A,P,L),b+=3),(e>0||R!==r-1)&&(u.push(P,I,L),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let w=m,b=new St,v=new k,S=0,R=y===!0?t:e,A=y===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),m++;let P=m;for(let I=0;I<=s;I++){let N=I/s*l+o,H=Math.cos(N),W=Math.sin(N);v.x=R*W,v.y=p*A,v.z=R*H,h.push(v.x,v.y,v.z),f.push(0,A,0),b.x=H*.5+.5,b.y=W*.5*A+.5,d.push(b.x,b.y),m++}for(let I=0;I<s;I++){let L=w+I,N=P+I;y===!0?u.push(N,N+1,L):u.push(N+1,N,L),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sl=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new k,y=new k,w=new k;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],y),d(e[b+2],w),l(M,y,w,_)}function l(_,M,y,w){let b=w+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let R=_.clone().lerp(y,S/b),A=M.clone().lerp(y,S/b),P=b-S;for(let I=0;I<=P;I++)I===0&&S===b?v[S][I]=R:v[S][I]=R.clone().lerp(A,I/P)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){let A=Math.floor(R/2);R%2===0?(f(v[S][A+1]),f(v[S+1][A]),f(v[S][A])):(f(v[S][A+1]),f(v[S+1][A+1]),f(v[S+1][A]))}}function c(_){let M=new k;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let _=new k;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=p(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(y,1-w)}m(),h()}function h(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],w=a[_+4],b=Math.max(M,y,w),v=Math.min(M,y,w);b>.9&&v<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){let _=new k,M=new k,y=new k,w=new k,b=new St,v=new St,S=new St;for(let R=0,A=0;R<r.length;R+=9,A+=6){_.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),b.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(_).add(M).add(y).divideScalar(3);let P=p(w);x(b,A+0,_,P),x(v,A+2,M,P),x(S,A+4,y,P)}}function x(_,M,y,w){w<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new St:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new re;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new St){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wl=class extends Ir{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var od=new k,ld=new k,Vh=new Ru,Gh=new Ru,Wh=new Ru,El=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ld.subVectors(s[0],s[1]).add(s[0]),c=ld);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(od.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=od),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Vh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,x,p),Gh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,x,p),Wh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,x,p)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Gh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Wh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Vh.calc(l),Gh.calc(l),Wh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function F0(i,t){let e=1-i;return e*e*t}function O0(i,t){return 2*(1-i)*i*t}function B0(i,t){return i*i*t}function Sa(i,t,e,n){return F0(i,t)+O0(i,e)+B0(i,n)}function z0(i,t){let e=1-i;return e*e*e*t}function k0(i,t){let e=1-i;return 3*e*e*i*t}function H0(i,t){return 3*(1-i)*i*i*t}function V0(i,t){return i*i*i*t}function wa(i,t,e,n,s){return z0(i,t)+k0(i,e)+H0(i,n)+V0(i,s)}var Ba=class extends Hn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(t,s.x,r.x,a.x,o.x),wa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tl=class extends Hn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(t,s.x,r.x,a.x,o.x),wa(t,s.y,r.y,a.y,o.y),wa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends Hn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends Hn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Hn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sa(t,s.x,r.x,a.x),Sa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rl=class extends Hn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sa(t,s.x,r.x,a.x),Sa(t,s.y,r.y,a.y),Sa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(cd(o,l.x,c.x,u.x,h.x),cd(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},hd=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:El,CubicBezierCurve:Ba,CubicBezierCurve3:Tl,EllipseCurve:Ir,LineCurve:za,LineCurve3:Al,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Rl,SplineCurve:Ha}),Cl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new hd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Gs=class extends Cl{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new za(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ka(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ba(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ir(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Lr=class extends Gs{constructor(t){super(t),this.uuid=kr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Gs().fromJSON(s))}return this}};function G0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ep(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Z0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Va(r,a,e,o,l,c,0),a}function ep(i,t,e,n,s){let r;if(s===rg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ud(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ud(a/n|0,i[a],i[a+1],r);return r&&Dr(r,r.next)&&(Wa(r),r=r.next),r}function Ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Dr(e,e.next)||ke(e.prev,e,e.next)===0)){if(Wa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Va(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Q0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?X0(i,n,s,r):W0(i)){t.push(l.i,i.i,c.i),Wa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=q0(Ws(i),t),Va(i,t,e,n,s,r,2)):a===2&&Y0(i,t,e,n,s,r):Va(Ws(i),t,e,n,s,r,1);break}}}function W0(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&ba(s,o,r,l,a,c,m.x,m.y)&&ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function X0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(u,h,f),x=Math.max(o,l,c),p=Math.max(u,h,f),g=Kh(d,m,t,e,n),_=Kh(x,p,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&ba(o,u,l,h,c,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&ba(o,u,l,h,c,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&ba(o,u,l,h,c,f,M.x,M.y)&&ke(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&ba(o,u,l,h,c,f,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function q0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Dr(n,s)&&ip(n,e,e.next,s)&&Ga(n,s)&&Ga(s,n)&&(t.push(n.i,e.i,s.i),Wa(e),Wa(e.next),e=i=s),e=e.next}while(e!==i);return Ws(e)}function Y0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ng(a,o)){let l=sp(a,o);a=Ws(a,a.next),l=Ws(l,l.next),Va(a,t,e,n,s,r,0),Va(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Z0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ep(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(eg(c))}s.sort(K0);for(let r=0;r<s.length;r++)e=J0(s[r],e);return e}function K0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function J0(i,t){let e=$0(i,t);if(!e)return t;let n=sp(e,i);return Ws(n,n.next),Ws(e,e.next)}function $0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Dr(i,e))return e;do{if(Dr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&np(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Ga(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&j0(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function j0(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function Q0(i,t,e,n){let s=i;do s.z===0&&(s.z=Kh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tg(s)}function tg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Kh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function eg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function np(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ba(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&np(i,t,e,n,s,r,a,o)}function ng(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ig(i,t)&&(Ga(i,t)&&Ga(t,i)&&sg(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||Dr(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Dr(i,t){return i.x===t.x&&i.y===t.y}function ip(i,t,e,n){let s=tl(ke(i,t,e)),r=tl(ke(i,t,n)),a=tl(ke(e,n,i)),o=tl(ke(e,n,t));return!!(s!==r&&a!==o||s===0&&Qo(i,e,t)||r===0&&Qo(i,n,t)||a===0&&Qo(e,i,n)||o===0&&Qo(e,t,n))}function Qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function tl(i){return i>0?1:i<0?-1:0}function ig(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ip(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ga(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function sg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sp(i,t){let e=Jh(i.i,i.x,i.y),n=Jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ud(i,t,e,n){let s=Jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $h=class{static triangulate(t,e,n=2){return G0(t,e,n)}},Tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fd(t),dd(n,t);let a=t.length;e.forEach(fd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,dd(n,e[l]);let o=$h.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function fd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xa=class i extends Sl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Gi=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,d=[],m=[],x=[],p=[];for(let g=0;g<u;g++){let _=g*f-a;for(let M=0;M<c;M++){let y=M*h-r;m.push(y,-_,0),x.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+c*g,y=_+c*(g+1),w=_+1+c*(g+1),b=_+1+c*g;d.push(M,y,b),d.push(y,w,b)}this.setIndex(d),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var qa=class i extends ve{constructor(t=new Lr([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(a,2));function c(u){let h=s.length/3,f=u.extractPoints(e),d=f.shape,m=f.holes;Tr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let _=m[p];Tr.isClockWise(_)===!0&&(m[p]=_.reverse())}let x=Tr.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let _=m[p];d=d.concat(_)}for(let p=0,g=d.length;p<g;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=x.length;p<g;p++){let _=x[p],M=_[0]+h,y=_[1]+h,w=_[2]+h;n.push(M,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ag(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function ag(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ya=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new k,f=new k,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=a+M*o,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let R=S/e,A=s+R*r;h.x=-b*Math.cos(A),h.y=w,h.z=b*Math.sin(A),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(R+v,1-M),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=u[g][_+1],y=u[g][_],w=u[g+1][_],b=u[g+1][_+1];(g!==0||a>0)&&d.push(M,y,b),(g!==n-1||l<Math.PI)&&d.push(y,w,b)}this.setIndex(d),this.setAttribute("position",new xe(m,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(pd(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Zs(i[e]);for(let s in n)t[s]=n[s]}return t}function pd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function og(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var rp={clone:Zs,merge:_n},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ie=class extends Hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new St().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pl=class extends ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Il=class extends Hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ll=class extends Hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dl=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,o=2*e-n;break;case Zh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:a=t,l=2*n-e;break;case Zh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,M=(-1-d)*p+(1.5+d)*x+.5*m,y=d*p-d*x;for(let w=0;w!==o;++w)r[w]=g*a[u+w]+_*a[c+w]+M*a[l+w]+y*a[h+w];return r}},Nl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Ul=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fl=class extends ms{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],g=d*f+m*2,_=h[g],M=h[g+1],y=t*f+m*2,w=u[y],b=u[y+1],v=ug(n,e,_,w,s);r[m]=ap(v,x,M,b,p)}return r}};function ap(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ug(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ap(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),el(t.settings)&&(n.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case ml:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;el(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;el(this.settings)&&(gd(this.settings.inTangents,t),gd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&f0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let x=e[h+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function md(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=ml;var gs=class extends Vn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Ea;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Ol.prototype.ValueTypeName="color";var Bl=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Bl.prototype.ValueTypeName="number";var zl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Za=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Vn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Ea;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};kl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},op=new Hl,Vl=class{constructor(t){this.manager=t!==void 0?t:op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var nl=new k,il=new an,vi=new k,Ka=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nl,il,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(nl,il,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new k,xd=new St,vd=new St,vn=class extends Ka{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_h*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(_h*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,xd,vd),e.subVectors(vd,xd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_h*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nr=class extends Ka{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var hi=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Sr=-90,wr=1,vs=class extends bi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Sr,wr,t,e);s.layers=this.layers,this.add(s);let r=new vn(Sr,wr,t,e);r.layers=this.layers,this.add(r);let a=new vn(Sr,wr,t,e);a.layers=this.layers,this.add(a);let o=new vn(Sr,wr,t,e);o.layers=this.layers,this.add(o);let l=new vn(Sr,wr,t,e);l.layers=this.layers,this.add(l);let c=new vn(Sr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Gl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",fg=new RegExp("["+Pu+"]","g"),Iu="[^"+Pu+"]",dg="[^"+Pu.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",Iu),mg=/(WCOD+)?/.source.replace("WCOD",dg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),vg=new RegExp("^"+pg+mg+gg+xg+"$"),_g=["material","materials","bones","map"],sl=["__proto__","constructor","prototype"],jh=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){let e=vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(sl.includes(n)||sl.includes(e.objectIndex)||sl.includes(s)||sl.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=jh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x1=new Float32Array(1);var Ou=class Ou{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ou.prototype.isMatrix2=!0;var Qh=Ou;function Lu(i,t,e,n){let s=yg(n);switch(e){case _u:return i*t;case Br:return i*t/s.components*s.byteLength;case $l:return i*t/s.components*s.byteLength;case ys:return i*t*2/s.components*s.byteLength;case jl:return i*t*2/s.components*s.byteLength;case yu:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case Ql:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(i,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(i,8)*Math.max(t,8)/2;case sc:case rc:case oc:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ac:case so:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wc:case Ec:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ro:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yg(i){switch(i){case hn:case mu:return{byteLength:1,components:1};case Or:case gu:case En:return{byteLength:2,components:1};case Kl:case Jl:return{byteLength:2,components:4};case Gn:case Zl:case wn:return{byteLength:4,components:1};case xu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bg(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let x=f[d],p=f[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let p=f[m];i.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fg=`#ifdef USE_IRIDESCENCE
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
#endif`,Og=`#ifdef USE_BUMPMAP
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qg=`#define PI 3.141592653589793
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
} // validated`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,px=`#ifdef USE_ANISOTROPY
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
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
#endif`,yx=`uniform sampler2D dfgLUT;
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
}`,Mx=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$x=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ov=`float getShadowMask() {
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
}`,lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sv=`uniform sampler2D t2D;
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform float backgroundBlurriness;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`#include <common>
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
}`,Cv=`#if DEPTH_PACKING == 3200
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
}`,Pv=`#define DISTANCE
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
}`,Iv=`#define DISTANCE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`uniform float scale;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#define LAMBERT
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
}`,zv=`#define LAMBERT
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
}`,kv=`#define MATCAP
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
}`,Hv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,Gv=`#define NORMAL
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
}`,Wv=`#define PHONG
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
}`,Xv=`#define PHONG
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
}`,qv=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
}`,Zv=`#define TOON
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
}`,Kv=`#define TOON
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
}`,Jv=`uniform float size;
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
}`,$v=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Qv=`uniform vec3 color;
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
}`,t_=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Sg,alphahash_pars_fragment:wg,alphamap_fragment:Eg,alphamap_pars_fragment:Tg,alphatest_fragment:Ag,alphatest_pars_fragment:Rg,aomap_fragment:Cg,aomap_pars_fragment:Pg,batching_pars_vertex:Ig,batching_vertex:Lg,begin_vertex:Dg,beginnormal_vertex:Ng,bsdfs:Ug,iridescence_fragment:Fg,bumpmap_pars_fragment:Og,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:zg,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Hg,color_fragment:Vg,color_pars_fragment:Gg,color_pars_vertex:Wg,color_vertex:Xg,common:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:Zg,displacementmap_vertex:Kg,emissivemap_fragment:Jg,emissivemap_pars_fragment:$g,colorspace_fragment:jg,colorspace_pars_fragment:Qg,envmap_fragment:tx,envmap_common_pars_fragment:ex,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ax,fog_fragment:ox,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:hx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:fx,lights_pars_begin:dx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:xx,lights_phong_pars_fragment:vx,lights_physical_fragment:_x,lights_physical_pars_fragment:yx,lights_fragment_begin:Mx,lights_fragment_maps:bx,lights_fragment_end:Sx,lightprobes_pars_fragment:wx,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Rx,map_fragment:Cx,map_pars_fragment:Px,map_particle_fragment:Ix,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Nx,morphinstance_vertex:Ux,morphcolor_vertex:Fx,morphnormal_vertex:Ox,morphtarget_pars_vertex:Bx,morphtarget_vertex:zx,normal_fragment_begin:kx,normal_fragment_maps:Hx,normal_pars_fragment:Vx,normal_pars_vertex:Gx,normal_vertex:Wx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:Kx,opaque_fragment:Jx,packing:$x,premultiplied_alpha_fragment:jx,project_vertex:Qx,dithering_fragment:tv,dithering_pars_fragment:ev,roughnessmap_fragment:nv,roughnessmap_pars_fragment:iv,shadowmap_pars_fragment:sv,shadowmap_pars_vertex:rv,shadowmap_vertex:av,shadowmask_pars_fragment:ov,skinbase_vertex:lv,skinning_pars_vertex:cv,skinning_vertex:hv,skinnormal_vertex:uv,specularmap_fragment:fv,specularmap_pars_fragment:dv,tonemapping_fragment:pv,tonemapping_pars_fragment:mv,transmission_fragment:gv,transmission_pars_fragment:xv,uv_pars_fragment:vv,uv_pars_vertex:_v,uv_vertex:yv,worldpos_vertex:Mv,background_vert:bv,background_frag:Sv,backgroundCube_vert:wv,backgroundCube_frag:Ev,cube_vert:Tv,cube_frag:Av,depth_vert:Rv,depth_frag:Cv,distance_vert:Pv,distance_frag:Iv,equirect_vert:Lv,equirect_frag:Dv,linedashed_vert:Nv,linedashed_frag:Uv,meshbasic_vert:Fv,meshbasic_frag:Ov,meshlambert_vert:Bv,meshlambert_frag:zv,meshmatcap_vert:kv,meshmatcap_frag:Hv,meshnormal_vert:Vv,meshnormal_frag:Gv,meshphong_vert:Wv,meshphong_frag:Xv,meshphysical_vert:qv,meshphysical_frag:Yv,meshtoon_vert:Zv,meshtoon_frag:Kv,points_vert:Jv,points_frag:$v,shadow_vert:jv,shadow_frag:Qv,sprite_vert:t_,sprite_frag:e_},Ks=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ps(5,5,5),r=new ie({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Xs});r.uniforms.tEquirect.value=e;let a=new $t(s,r),o=e.minFilter;return e.minFilter===In&&(e.minFilter=Fe),new vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Dc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vs(1,10,null),this._boxMesh=new $t(new ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wi||t.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nc(i,t,e){return new Ks(i,{minFilter:In,generateMipmaps:t,type:En,colorSpace:ks,depthBuffer:e})}function Vr(i,t,e){return new ie({name:i,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:cn,blending:Xs,depthTest:!1,depthWrite:!1})}function lp(i){return Vr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cp(i){return Vr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n_=256,hp=256,i_=512,ku=class{constructor(t){this._cubeMapGenerator=new Dc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Pc(6/r),16),n_),o=Math.min(2*a,hp),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Nc(a,!1,!1),n.texture.minFilter=Fe);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=s_());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Wi||t.mapping===_s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Pc(s),hp),i_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function s_(){return Vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Ai={basic:{uniforms:_n([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:_n([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:_n([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:_n([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:_n([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:_n([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:_n([yt.points,yt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:_n([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:_n([yt.common,yt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:_n([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:_n([yt.sprite,yt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:_n([yt.common,yt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:_n([yt.lights,yt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Ai.physical={uniforms:_n([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Ic={r:0,b:0,g:0},r_=new re,Pp=new Vt;Pp.set(-1,0,0,0,1,0,0,0,1);function a_(i,t,e,n,s,r){let a=new ae(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,m=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Wi||v===_s||v===ja||v===Qa)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new ku(i)),v.renderTarget=m.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(w){let b=!1,v=x(w);v===null?M(a,o):v&&v.isColor&&(M(v,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(w,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new $t(new ps(1,1,1),new ie({name:"BackgroundCubeMaterial",uniforms:Zs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pp),c.material.toneMapped=ne.getTransfer(v.colorSpace)!==ge,(u!==v||h!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $t(new Gi(2,2),new ie({name:"BackgroundMaterial",uniforms:Zs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ne.getTransfer(v.colorSpace)!==ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(Ic,Cu(i)),e.buffers.color.setClear(Ic.r,Ic.g,Ic.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:_,dispose:y}}function o_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,I,L,N,H){let W=!1,D=h(P,N,L,I);r!==D&&(r=D,c(r.object)),W=d(P,N,L,H),W&&m(P,N,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(P,I,L,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,I,L,N){let H=N.wireframe===!0,W=n[I.id];W===void 0&&(W={},n[I.id]=W);let D=P.isInstancedMesh===!0?P.id:0,B=W[D];B===void 0&&(B={},W[D]=B);let O=B[L.id];O===void 0&&(O={},B[L.id]=O);let F=O[H];return F===void 0&&(F=f(l()),O[H]=F),F}function f(P){let I=[],L=[],N=[];for(let H=0;H<e;H++)I[H]=0,L[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:N,object:P,attributes:{},index:null}}function d(P,I,L,N){let H=r.attributes,W=I.attributes,D=0,B=L.getAttributes();for(let O in B)if(B[O].location>=0){let G=H[O],tt=W[O];if(tt===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),G===void 0||G.attribute!==tt||tt&&G.data!==tt.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function m(P,I,L,N){let H={},W=I.attributes,D=0,B=L.getAttributes();for(let O in B)if(B[O].location>=0){let G=W[O];G===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(G=P.instanceColor));let tt={};tt.attribute=G,G&&G.data&&(tt.data=G.data),H[O]=tt,D++}r.attributes=H,r.attributesNum=D,r.index=N}function x(){let P=r.newAttributes;for(let I=0,L=P.length;I<L;I++)P[I]=0}function p(P){g(P,0)}function g(P,I){let L=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;L[P]=1,N[P]===0&&(i.enableVertexAttribArray(P),N[P]=1),H[P]!==I&&(i.vertexAttribDivisor(P,I),H[P]=I)}function _(){let P=r.newAttributes,I=r.enabledAttributes;for(let L=0,N=I.length;L<N;L++)I[L]!==P[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function M(P,I,L,N,H,W,D){D===!0?i.vertexAttribIPointer(P,I,L,H,W):i.vertexAttribPointer(P,I,L,N,H,W)}function y(P,I,L,N){x();let H=N.attributes,W=L.getAttributes(),D=I.defaultAttributeValues;for(let B in W){let O=W[B];if(O.location>=0){let F=H[B];if(F===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(F=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(F=P.instanceColor)),F!==void 0){let G=F.normalized,tt=F.itemSize,bt=t.get(F);if(bt===void 0)continue;let X=bt.buffer,ot=bt.type,at=bt.bytesPerElement,Mt=ot===i.INT||ot===i.UNSIGNED_INT||F.gpuType===Zl;if(F.isInterleavedBufferAttribute){let mt=F.data,Ft=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,oe=F.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let wt=0;wt<O.locationSize;wt++)g(O.location+wt,mt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let wt=0;wt<O.locationSize;wt++)p(O.location+wt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let wt=0;wt<O.locationSize;wt++)M(O.location+wt,tt/O.locationSize,ot,G,Ft*at,(oe+tt/O.locationSize*wt)*at,Mt)}else{if(F.isInstancedBufferAttribute){for(let mt=0;mt<O.locationSize;mt++)g(O.location+mt,F.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let mt=0;mt<O.locationSize;mt++)p(O.location+mt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let mt=0;mt<O.locationSize;mt++)M(O.location+mt,tt/O.locationSize,ot,G,tt*at,tt/O.locationSize*mt*at,Mt)}}else if(D!==void 0){let G=D[B];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(O.location,G);break;case 3:i.vertexAttrib3fv(O.location,G);break;case 4:i.vertexAttrib4fv(O.location,G);break;default:i.vertexAttrib1fv(O.location,G)}}}}_()}function w(){R();for(let P in n){let I=n[P];for(let L in I){let N=I[L];for(let H in N){let W=N[H];for(let D in W)u(W[D].object),delete W[D];delete N[H]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let I=n[P.id];for(let L in I){let N=I[L];for(let H in N){let W=N[H];for(let D in W)u(W[D].object),delete W[D];delete N[H]}}delete n[P.id]}function v(P){for(let I in n){let L=n[I];for(let N in L){let H=L[N];if(H[P.id]===void 0)continue;let W=H[P.id];for(let D in W)u(W[D].object),delete W[D];delete H[P.id]}}}function S(P){for(let I in n){let L=n[I],N=P.isInstancedMesh===!0?P.id:0,H=L[N];if(H!==void 0){for(let W in H){let D=H[W];for(let B in D)u(D[B].object),delete D[B];delete H[W]}delete L[N],Object.keys(L).length===0&&delete n[I]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function l_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function c_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Tn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==hn&&v!==wn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(kt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function h_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new oi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):c();else{let _=r?0:n,M=_*4,y=g.clippingState||null;l.value=y,y=u(m,f,M,d);for(let w=0;w!==M;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=d;M!==x;++M,y+=4)a.copy(h[M]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var up=256,u_=3,f_=20,Ip=256,Lp=16,d_=3,p_=new k,m_=new ae,Uc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=p_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(m_));let p=new vs(n,s,u);return p.position.copy(o),p.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(up,Pc(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===_s?this._setSize(t.image.length===0?up:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Nc(t,!1,!1),n=Math.log2(t)-u_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g_(),this._integrationMaterial=x_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-d_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ip*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function g_(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ip}u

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
	`)}function x_(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lp}},`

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
	`)}function v_(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f_}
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
	`)}function __(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ja||d===Qa)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Ks(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===ja||d===Qa,x=d===Wi||d===_s;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Uc(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Uc(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===ja?f.mapping=Wi:d===Qa&&(f.mapping=_s),f}function l(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function y_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function h(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,M=p.count>=65535?Da:La,y=new M(Math.ceil(_/3)*6,1),w=y.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,R=0;S<_;S+=3){let A=v[S+0],P=v[S+1],I=v[S+2];w[R++]=A,w[R++]=P,w[R++]=P,w[R++]=I,w[R++]=I,w[R++]=A}}else{g=p.version;for(let v=0,S=0;v<_;v+=3){let R=v+0,A=v+1,P=v+2;w[S++]=R,w[S++]=A,w[S++]=A,w[S++]=P,w[S++]=P,w[S++]=R}}y.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,y)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&h(m)}else h(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function b_(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),e.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function S_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w_(i,t,e){let n=new WeakMap,s=new jt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*h),v=new Ca(b,y,w,h);v.type=wn,v.needsUpdate=!0;let S=M*4;for(let A=0;A<h;A++){let P=p[A],I=g[A],L=_[A],N=y*w*4*A;for(let H=0;H<P.count;H++){let W=H*S;d===!0&&(s.fromBufferAttribute(P,H),b[N+W+0]=s.x,b[N+W+1]=s.y,b[N+W+2]=s.z,b[N+W+3]=0),m===!0&&(s.fromBufferAttribute(I,H),b[N+W+4]=s.x,b[N+W+5]=s.y,b[N+W+6]=s.z,b[N+W+7]=0),x===!0&&(s.fromBufferAttribute(L,H),b[N+W+8]=s.x,b[N+W+9]=s.y,b[N+W+10]=s.z,b[N+W+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new St(y,w)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function E_(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var T_={[au]:"LINEAR_TONE_MAPPING",[ou]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[cu]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};function A_(i,t,e,n,s,r){let a=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new ve;u.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xe([0,2,0,0,2,0],2));let h=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new $t(u,h),d=new Nr(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,M=[],y=!1,w=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let S=0;S<M.length;S++){let R=M[S];R.setSize&&R.setSize(b,v)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let v=a.width,S=a.height;M.length>0&&o===null&&(o=new qe(v,S,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new qe(v,S,{type:En,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&M.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new li(v,S),r===!0&&(c.format=Ei,c.type=Ys)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<M.length;A++){let P=M[A];P.setSize&&P.setSize(v,S),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===jn&&M.length===0)return!1;if(_=v,v!==null){let S=v.width,R=v.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=jn,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let R=a,A=o;for(let P=0;P<M.length;P++){let I=M[P];I.enabled!==!1&&(I.render(b,A,R,S),I.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,h.defines={},ne.getTransfer(m)===ge&&(h.defines.SRGB_TRANSFER="");let P=T_[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(_),b.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Dp=new on,Np=new li(1,1),Up=new Fa(1),Fp=new Ca,Op=new _l,Bp=new Na,fp=[],dp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function Gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fp[s];if(r===void 0&&(r=new Float32Array(s),fp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oc(i,t){let e=dp[t];e===void 0&&(e=new Int32Array(t),dp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function P_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function L_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;gp.set(n),i.uniformMatrix2fv(this.addr,!1,gp),Je(e,n)}}function D_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;mp.set(n),i.uniformMatrix3fv(this.addr,!1,mp),Je(e,n)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ke(e,n))return;pp.set(n),i.uniformMatrix4fv(this.addr,!1,pp),Je(e,n)}}function U_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function z_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function Bc(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bc(Np):r=Dp,e.setTexture2D(t||r,s)}function W_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Op,s)}function X_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bc(Up):r=Bp,e.setTextureCube(t||r,s)}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fp,s)}function Y_(i){switch(i){case 5126:return R_;case 35664:return C_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return k_;case 36295:return H_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}function Z_(i,t){i.uniform1fv(this.addr,t)}function K_(i,t){let e=Gr(t,this.size,2);i.uniform2fv(this.addr,e)}function J_(i,t){let e=Gr(t,this.size,3);i.uniform3fv(this.addr,e)}function $_(i,t){let e=Gr(t,this.size,4);i.uniform4fv(this.addr,e)}function j_(i,t){let e=Gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q_(i,t){let e=Gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ty(i,t){let e=Gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ey(i,t){i.uniform1iv(this.addr,t)}function ny(i,t){i.uniform2iv(this.addr,t)}function iy(i,t){i.uniform3iv(this.addr,t)}function sy(i,t){i.uniform4iv(this.addr,t)}function ry(i,t){i.uniform1uiv(this.addr,t)}function ay(i,t){i.uniform2uiv(this.addr,t)}function oy(i,t){i.uniform3uiv(this.addr,t)}function ly(i,t){i.uniform4uiv(this.addr,t)}function cy(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bc(Np):a=Dp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hy(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Op,r[a])}function uy(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Bc(Up):a=Bp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function fy(i,t,e){let n=this.cache,s=t.length,r=Oc(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fp,r[a])}function dy(i){switch(i){case 5126:return Z_;case 35664:return K_;case 35665:return J_;case 35666:return $_;case 35674:return j_;case 35675:return Q_;case 35676:return ty;case 5124:case 35670:return ey;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}var Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y_(e.type)}},Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dy(e.type)}},Gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function xp(i,t){i.seq.push(t),i.map[t.id]=t}function py(i,t,e){let n=i.name,s=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),a=Bu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xp(e,c===void 0?new Hu(o,i,t):new Vu(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Gu(o),xp(e,h)),e=h}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);py(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function vp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var my=37297,gy=0;function xy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _p=new Vt;function vy(i){ne._getMatrix(_p,ne.workingColorSpace,i);let t=`mat3( ${_p.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Ta:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xy(i.getShaderSource(t),o)}else return r}function _y(i,t){let e=vy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yy={[au]:"Linear",[ou]:"Reinhard",[lu]:"Cineon",[cu]:"ACESFilmic",[uu]:"AgX",[fu]:"Neutral",[hu]:"Custom"};function My(i,t){let e=yy[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lc=new k;function by(){ne.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function wy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ey(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function oo(i){return i!==""}function Mp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(i){return i.replace(Ty,Ay)}function Ay(i,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wu(e)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sp(i){return i.replace(Ry,Cy)}function Cy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Py={[Ja]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function Iy(i){return Py[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ly={[_s]:"ENVMAP_MODE_REFRACTION"};function Dy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ny={[ru]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};function Uy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ny[i.combine]||"ENVMAP_BLENDING_NONE"}function Fy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Iy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Dy(e),h=Uy(e),f=Sy(e),d=wy(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oo).join(`
`),p.length>0&&(p+=`
`)):(x=[wp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),p=[wp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==jn?My("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,_y("linearToOutputTexel",e.outputColorSpace),by(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),a=Wu(a),a=Mp(a,e),a=bp(a,e),o=Wu(o),o=Mp(o,e),o=bp(o,e),a=Sp(a),o=Sp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+a,M=g+p+o,y=vp(s,s.VERTEX_SHADER,_),w=vp(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(w)||"",N=P.trim(),H=I.trim(),W=L.trim(),D=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,w);else{let O=yp(s,y,"vertex"),F=yp(s,w,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+O+`
`+F)}else N!==""?kt("WebGLProgram: Program Info Log:",N):(H===""||W==="")&&(B=!1);B&&(A.diagnostics={runnable:D,programLog:N,vertexShader:{log:H,prefix:x},fragmentShader:{log:W,prefix:p}})}s.deleteShader(y),s.deleteShader(w),v=new Hr(s,m),S=Ey(s,m)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,my)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var Oy=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qu(t),e.set(t,n)),n}},qu=class{constructor(t){this.id=Oy++,this.code=t,this.usedTimes=0}};function By(i){return i===ys||i===so||i===ro}function zy(i,t,e,n,s,r){let a=new Pa,o=new Xu,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,R,A,P,I){let L=A.fog,N=P.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=t.get(v.envMap||H,W),B=f[v.type],O=n.precision;v.precision!==null&&(O=n.getMaxPrecision(v.precision),O!==v.precision&&kt("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));let F=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,G=F!==void 0?F.length:0,tt=0;N.morphAttributes.position!==void 0&&(tt=1),N.morphAttributes.normal!==void 0&&(tt=2),N.morphAttributes.color!==void 0&&(tt=3);let bt,X,ot,at;if(B){let xt=Ai[B];bt=xt.vertexShader,X=xt.fragmentShader}else{bt=v.vertexShader,X=v.fragmentShader;let xt=o.getVertexShaderStage(v),Bt=o.getFragmentShaderStage(v);o.update(v,xt,Bt),ot=xt.id,at=Bt.id}let Mt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ft=P.isInstancedMesh===!0,oe=P.isBatchedMesh===!0,wt=!!v.map,Gt=!!v.matcap,te=!!D,Wt=te&&D.isPMREMTexture===!0,Ne=!!v.aoMap,me=!!v.lightMap,$e=!!v.bumpMap&&v.wireframe===!1,ee=!!v.normalMap,je=!!v.displacementMap,_e=!!v.emissiveMap,dn=!!v.metalnessMap,bn=!!v.roughnessMap,Sn=v.anisotropy>0,V=v.clearcoat>0,We=v.diffuseRoughness>0,he=v.dispersion>0,Xt=v.retroreflectivity>0,dt=v.iridescence>0,Ue=v.sheen>0,Ut=v.transmission>0,Ot=Sn&&!!v.anisotropyMap,C=V&&!!v.clearcoatMap,E=V&&!!v.clearcoatNormalMap,q=V&&!!v.clearcoatRoughnessMap,rt=We&&!!v.diffuseRoughnessMap,nt=dt&&!!v.iridescenceMap,it=dt&&!!v.iridescenceThicknessMap,K=Ue&&!!v.sheenColorMap,j=Ue&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ct=!!v.specularColorMap,ft=!!v.specularIntensityMap,U=Ut&&!!v.transmissionMap,$=Ut&&!!v.thicknessMap,st=!!v.gradientMap,lt=!!v.alphaMap,ht=v.alphaTest>0,ut=!!v.alphaHash,At=!!v.extensions,et=jn;v.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(et=i.toneMapping);let Lt=Wt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,vt={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:bt,fragmentShader:X,defines:v.defines,customVertexShaderID:ot,customFragmentShaderID:at,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:oe,batchingColor:oe&&P._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&P.instanceColor!==null,instancingMorph:Ft&&P.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:wt,matcap:Gt,envMap:te,envMapMode:te&&D.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Lt.length-1:null,envMapSize:Wt?Lt[0].width:null,aoMap:Ne,lightMap:me,bumpMap:$e,normalMap:ee,displacementMap:je,emissiveMap:_e,normalMapObjectSpace:ee&&v.normalMapType===Vd,normalMapTangentSpace:ee&&v.normalMapType===Mu,packedNormalMap:ee&&v.normalMapType===Mu&&By(v.normalMap.format),metalnessMap:dn,roughnessMap:bn,anisotropy:Sn,anisotropyMap:Ot,clearcoat:V,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:We,diffuseRoughnessMap:rt,dispersion:he,retroreflection:Xt,iridescence:dt,iridescenceMap:nt,iridescenceThicknessMap:it,sheen:Ue,sheenColorMap:K,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ct,specularIntensityMap:ft,transmission:Ut,transmissionMap:U,thicknessMap:$,gradientMap:st,opaque:v.transparent===!1&&v.blending===Fr&&v.alphaToCoverage===!1,alphaMap:lt,alphaTest:ht,alphaHash:ut,combine:v.combine,mapUv:wt&&d(v.map.channel),aoMapUv:Ne&&d(v.aoMap.channel),lightMapUv:me&&d(v.lightMap.channel),bumpMapUv:$e&&d(v.bumpMap.channel),normalMapUv:ee&&d(v.normalMap.channel),displacementMapUv:je&&d(v.displacementMap.channel),emissiveMapUv:_e&&d(v.emissiveMap.channel),metalnessMapUv:dn&&d(v.metalnessMap.channel),roughnessMapUv:bn&&d(v.roughnessMap.channel),anisotropyMapUv:Ot&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:it&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:K&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:ct&&d(v.specularColorMap.channel),specularIntensityMapUv:ft&&d(v.specularIntensityMap.channel),transmissionMapUv:U&&d(v.transmissionMap.channel),thicknessMapUv:$&&d(v.thicknessMap.channel),alphaMapUv:lt&&d(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ee||Sn),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(wt||lt),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&ee===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:tt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:wt&&v.map.isVideoTexture===!0&&ne.getTransfer(v.map.colorSpace)===ge,decodeVideoTextureEmissive:_e&&v.emissiveMap.isVideoTexture===!0&&ne.getTransfer(v.emissiveMap.colorSpace)===ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ee,flipSided:v.side===cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:At&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&v.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)S.push(R),S.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=f[v.type],R;if(S){let A=Ai[S];R=rp.clone(A.uniforms)}else R=v.uniforms;return R}function M(v,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new Fy(i,S,v,s),c.push(R),u.set(S,R)),R}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function ky(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ep(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,x,p,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function l(f,d,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let M=o(f,d,m,x,p,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(f,d,m,x,p,g){let _=o(f,d,m,x,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,d){e.length>1&&e.sort(f||Hy),n.length>1&&n.sort(d||Ep),s.length>1&&s.sort(d||Ep)}function h(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Vy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Tp,i.set(n,[a])):s>=r.length?(a=new Tp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ae};break;case"SpotLight":e={position:new k,direction:new k,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xy=0;function qy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yy(i){let t=new Gy,e=Wy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new re,a=new re;function o(c){let u=0,h=0,f=0,d=0,m=0,x=0,p=0,g=0,_=0,M=0,y=0,w=0,b=0,v=0,S=0,R=0;c.sort(qy);for(let P=0,I=c.length;P<I;P++){let L=c[P],N=L.color,H=L.intensity,W=L.distance,D=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ys?D=L.shadow.map.texture:D=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=N.r*H,h+=N.g*H,f+=N.b*H;else if(L.isSunLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,F=e.get(L);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[m]=F,n.sunShadowMap[m]=D;let G=O.getViewportCount();for(let tt=0;tt<G;tt++)n.sunShadowMatrix[x+tt]=O.getMatrix(tt),n.sunShadowCascade[x+tt]=O._cascadeData[tt];x+=G,m++}n.sun[d]=B,d++}else if(L.isDirectionalLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,F=e.get(L);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=B,p++}else if(L.isSpotLight){let B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(N).multiplyScalar(H),B.distance=W,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[_]=B;let O=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,O.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[_]=O.matrix,L.castShadow){let F=e.get(L);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=D,v++}_++}else if(L.isRectAreaLight){let B=t.get(L);B.color.copy(N).multiplyScalar(H),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=B,M++}else if(L.isPointLight){let B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let O=L.shadow,F=e.get(L);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=B,g++}else if(L.isHemisphereLight){let B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(H),B.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[y]=B,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=S,n.version=Xy++)}function l(c,u){let h=0,f=0,d=0,m=0,x=0,p=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(y.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Ap(i){let t=new Yy(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ap(i),t.set(s,[o])):r>=a.length?(o=new Ap(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
}`,$y=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],jy=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Rp=new re,ao=new k,zu=new k;function Qy(i,t,e){let n=new Vs,s=new St,r=new St,a=new jt,o=new Il,l=new Ll,c={},u=e.maxTextureSize,h={[wi]:cn,[cn]:wi,[Ee]:Ee},f=new ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Ky,fragmentShader:Jy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ja;let g=this.type;this.render=function(b,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Md&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ja);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Xs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=g!==this.type;L&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=b.length;N<H;N++){let W=b[N],D=W.shadow;if(D===void 0){kt("WebGLShadowMap:",W,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let B=D.getFrameExtents();s.multiply(B),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,D.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=O,D.map===null||L===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ur){if(W.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new qe(s.x,s.y,{format:ys,type:En,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),D.map.texture.name=W.name+".shadowMap",D.map.depthTexture=new li(s.x,s.y,wn),D.map.depthTexture.name=W.name+".shadowMapDepth",D.map.depthTexture.format=yi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=be,D.map.depthTexture.magFilter=be}else W.isPointLight?(D.map=new Ks(s.x),D.map.depthTexture=new Fa(s.x,Gn)):(D.map=new qe(s.x,s.y),D.map.depthTexture=new li(s.x,s.y,Gn)),D.map.depthTexture.name=W.name+".shadowMap",D.map.depthTexture.format=yi,this.type===Ja?(D.map.depthTexture.compareFunction=O?Su:bu,D.map.depthTexture.minFilter=Fe,D.map.depthTexture.magFilter=Fe):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=be,D.map.depthTexture.magFilter=be);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let F=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();W.isPointLight!==!0&&D.updateMatrices(W,S);let G=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let tt=0;tt<F;tt++){let bt=D.getCamera(tt);if(W.isPointLight){let X=D.camera,ot=D.matrix,at=W.distance||X.far;at!==X.far&&(X.far=at,X.updateProjectionMatrix()),ao.setFromMatrixPosition(W.matrixWorld),X.position.copy(ao),zu.copy(X.position),zu.add($y[tt]),X.up.copy(jy[tt]),X.lookAt(zu),X.updateMatrixWorld(),ot.makeTranslation(-ao.x,-ao.y,-ao.z),Rp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Rp,X.coordinateSystem,X.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(D.map),i.clear());let X=D.getViewport(tt);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),I.viewport(a)}n=D.getFrustum(tt),y(v,S,bt,W,G,this.type)}D.isPointLightShadow!==!0&&this.type===Ur&&_(D,S),D.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,A,P)};function _(b,v){let S=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new qe(s.x,s.y,{format:ys,type:En}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,S,d,x,null)}function M(b,v,S,R){let A=null,P=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=A.uuid,L=v.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let H=N[L];H===void 0&&(H=A.clone(),N[L]=H,v.addEventListener("dispose",w)),A=H}if(A.visible=v.visible,A.wireframe=v.wireframe,R===Ur?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:h[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=i.properties.get(A);I.light=S}return A}function y(b,v,S,R,A,P){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Ur)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let N=t.update(b),H=b.material;if(Array.isArray(H)){let W=N.groups;for(let D=0,B=W.length;D<B;D++){let O=W[D],F=H[O.materialIndex];if(F&&F.visible){let G=M(b,F,R,P);b.onBeforeShadow(i,b,v,S,N,G,O),i.renderBufferDirect(S,null,N,G,b,O),b.onAfterShadow(i,b,v,S,N,G,O)}}}else if(H.visible){let W=M(b,H,R,P);b.onBeforeShadow(i,b,v,S,N,W,null),i.renderBufferDirect(S,null,N,W,b,null),b.onAfterShadow(i,b,v,S,N,W,null)}}let L=b.children;for(let N=0,H=L.length;N<H;N++)y(L[N],v,S,R,A,P)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let R=c[S],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function tM(i,t){function e(){let U=!1,$=new jt,st=null,lt=new jt(0,0,0,0);return{setMask:function(ht){st!==ht&&!U&&(i.colorMask(ht,ht,ht,ht),st=ht)},setLocked:function(ht){U=ht},setClear:function(ht,ut,At,et,Lt){Lt===!0&&(ht*=et,ut*=et,At*=et),$.set(ht,ut,At,et),lt.equals($)===!1&&(i.clearColor(ht,ut,At,et),lt.copy($))},reset:function(){U=!1,st=null,lt.set(-1,0,0,0)}}}function n(){let U=!1,$=!1,st=null,lt=null,ht=null;return{setReversed:function(ut){if($!==ut){let At=t.get("EXT_clip_control");ut?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),$=ut;let et=ht;ht=null,this.setClear(et)}},getReversed:function(){return $},setTest:function(ut){ut?mt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(ut){st!==ut&&!U&&(i.depthMask(ut),st=ut)},setFunc:function(ut){if($&&(ut=Qd[ut]),lt!==ut){switch(ut){case ol:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=ut}},setLocked:function(ut){U=ut},setClear:function(ut){ht!==ut&&(ht=ut,$&&(ut=1-ut),i.clearDepth(ut))},reset:function(){U=!1,st=null,lt=null,ht=null,$=!1}}}function s(){let U=!1,$=null,st=null,lt=null,ht=null,ut=null,At=null,et=null,Lt=null;return{setTest:function(vt){U||(vt?mt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(vt){$!==vt&&!U&&(i.stencilMask(vt),$=vt)},setFunc:function(vt,xt,Bt){(st!==vt||lt!==xt||ht!==Bt)&&(i.stencilFunc(vt,xt,Bt),st=vt,lt=xt,ht=Bt)},setOp:function(vt,xt,Bt){(ut!==vt||At!==xt||et!==Bt)&&(i.stencilOp(vt,xt,Bt),ut=vt,At=xt,et=Bt)},setLocked:function(vt){U=vt},setClear:function(vt){Lt!==vt&&(i.clearStencil(vt),Lt=vt)},reset:function(){U=!1,$=null,st=null,lt=null,ht=null,ut=null,At=null,et=null,Lt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,M=null,y=null,w=null,b=null,v=null,S=new ae(0,0,0),R=0,A=!1,P=null,I=null,L=null,N=null,H=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=B>=2);let F=null,G={},tt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),X=new jt().fromArray(tt),ot=new jt().fromArray(bt);function at(U,$,st,lt){let ht=new Uint8Array(4),ut=i.createTexture();i.bindTexture(U,ut),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<st;At++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D($+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ut}let Mt={};Mt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(Ar),ee(!1),je(tu),mt(i.CULL_FACE),me(Xs);function mt(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Ft(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function oe(U,$){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[U]===$?!1:(i.bindFramebuffer(U,$),f[U]=$,!0)}function wt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function Gt(U,$){let st=m,lt=!1;if(U){st=d.get($),st===void 0&&(st=[],d.set($,st));let ht=U.textures;if(st.length!==ht.length||st[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,At=ht.length;ut<At;ut++)st[ut]=i.COLOR_ATTACHMENT0+ut;st.length=ht.length,lt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,lt=!0);lt&&i.drawBuffers(st)}function te(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let Wt={[qs]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[Sd]:i.FUNC_REVERSE_SUBTRACT};Wt[wd]=i.MIN,Wt[Ed]=i.MAX;let Ne={[Td]:i.ZERO,[ql]:i.ONE,[Ad]:i.SRC_COLOR,[su]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Cd]:i.DST_ALPHA,[Rd]:i.ONE_MINUS_SRC_COLOR,[$a]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[Ud]:i.ONE_MINUS_CONSTANT_COLOR,[Fd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function me(U,$,st,lt,ht,ut,At,et,Lt,vt){if(U===Xs){p===!0&&(Ft(i.BLEND),p=!1);return}if(p===!1&&(mt(i.BLEND),p=!0),U!==Xl){if(U!==g||vt!==A){if((_!==qs||w!==qs)&&(i.blendEquation(i.FUNC_ADD),_=qs,w=qs),vt)switch(U){case Fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eu:i.blendFunc(i.ONE,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",U);break}else switch(U){case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nu:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",U);break}M=null,y=null,b=null,v=null,S.set(0,0,0),R=0,g=U,A=vt}return}ht=ht||$,ut=ut||st,At=At||lt,($!==_||ht!==w)&&(i.blendEquationSeparate(Wt[$],Wt[ht]),_=$,w=ht),(st!==M||lt!==y||ut!==b||At!==v)&&(i.blendFuncSeparate(Ne[st],Ne[lt],Ne[ut],Ne[At]),M=st,y=lt,b=ut,v=At),(et.equals(S)===!1||Lt!==R)&&(i.blendColor(et.r,et.g,et.b,Lt),S.copy(et),R=Lt),g=U,A=!1}function $e(U,$){U.side===Ee?Ft(i.CULL_FACE):mt(i.CULL_FACE);let st=U.side===cn;$&&(st=!st),ee(st),U.blending===Fr&&U.transparent===!1?me(Xs):me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let lt=U.stencilWrite;o.setTest(lt),lt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),dn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(U){P!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),P=U)}function je(U){U!==_d?(mt(i.CULL_FACE),U!==I&&(U===tu?i.cullFace(i.BACK):U===yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),I=U}function _e(U){U!==L&&(D&&i.lineWidth(U),L=U)}function dn(U,$,st){U?(mt(i.POLYGON_OFFSET_FILL),(N!==$||H!==st)&&(N=$,H=st,a.getReversed()&&($=-$,st=-st),i.polygonOffset($,st))):Ft(i.POLYGON_OFFSET_FILL)}function bn(U){U?mt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function Sn(U){U===void 0&&(U=i.TEXTURE0+W-1),F!==U&&(i.activeTexture(U),F=U)}function V(U,$,st){st===void 0&&(F===null?st=i.TEXTURE0+W-1:st=F);let lt=G[st];lt===void 0&&(lt={type:void 0,texture:void 0},G[st]=lt),(lt.type!==U||lt.texture!==$)&&(F!==st&&(i.activeTexture(st),F=st),i.bindTexture(U,$||Mt[U]),lt.type=U,lt.texture=$)}function We(){let U=G[F];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(U){zt("WebGLState:",U)}}function Xt(){try{i.compressedTexImage3D(...arguments)}catch(U){zt("WebGLState:",U)}}function dt(){try{i.texSubImage2D(...arguments)}catch(U){zt("WebGLState:",U)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(U){zt("WebGLState:",U)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(U){zt("WebGLState:",U)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(U){zt("WebGLState:",U)}}function C(){try{i.texStorage2D(...arguments)}catch(U){zt("WebGLState:",U)}}function E(){try{i.texStorage3D(...arguments)}catch(U){zt("WebGLState:",U)}}function q(){try{i.texImage2D(...arguments)}catch(U){zt("WebGLState:",U)}}function rt(){try{i.texImage3D(...arguments)}catch(U){zt("WebGLState:",U)}}function nt(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function it(U,$){h[U]!==$&&(i.pixelStorei(U,$),h[U]=$)}function K(U){X.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),X.copy(U))}function j(U){ot.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ot.copy(U))}function Q(U,$){let st=c.get($);st===void 0&&(st=new WeakMap,c.set($,st));let lt=st.get(U);lt===void 0&&(lt=i.getUniformBlockIndex($,U.name),i.uniformBlockBinding($,lt,lt),st.set(U,lt))}function ct(U,$,st){let ht=c.get($).get(U);l[ht]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,st),l[ht]=st)}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},F=null,G={},f={},l={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,M=null,y=null,w=null,b=null,v=null,S=new ae(0,0,0),R=0,A=!1,P=null,I=null,L=null,N=null,H=null,X.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ft,bindFramebuffer:oe,getBoundFramebuffer:wt,drawBuffers:Gt,useProgram:te,setBlending:me,setMaterial:$e,setFlipSided:ee,setCullFace:je,setLineWidth:_e,setPolygonOffset:dn,setScissorTest:bn,activeTexture:Sn,bindTexture:V,unbindTexture:We,compressedTexImage2D:he,compressedTexImage3D:Xt,texImage2D:q,texImage3D:rt,pixelStorei:it,getParameter:nt,updateUBOMapping:Q,uniformBlockBinding:ct,texStorage2D:C,texStorage3D:E,texSubImage2D:dt,texSubImage3D:Ue,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ot,scissor:K,viewport:j,reset:ft}}function eM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,u=new WeakMap,h=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return p?new OffscreenCanvas(C,E):Ra("canvas")}function _(C,E,q){let rt=1,nt=Ot(C);if((nt.width>q||nt.height>q)&&(rt=q/Math.max(nt.width,nt.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let it=Math.floor(rt*nt.width),K=Math.floor(rt*nt.height);f===void 0&&(f=g(it,K));let j=E?g(it,K):f;return j.width=it,j.height=K,j.getContext("2d").drawImage(C,0,0,it,K),kt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+it+"x"+K+")."),j}else return"data"in C&&kt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function M(C){return C.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,E,q,rt,nt,it=!1){if(C!==null){if(i[C]!==void 0)return i[C];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K;rt&&(K=t.get("EXT_texture_norm16"),K||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(q===i.FLOAT&&(j=i.R32F),q===i.HALF_FLOAT&&(j=i.R16F),q===i.UNSIGNED_BYTE&&(j=i.R8),q===i.UNSIGNED_SHORT&&K&&(j=K.R16_EXT),q===i.SHORT&&K&&(j=K.R16_SNORM_EXT)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.R8UI),q===i.UNSIGNED_SHORT&&(j=i.R16UI),q===i.UNSIGNED_INT&&(j=i.R32UI),q===i.BYTE&&(j=i.R8I),q===i.SHORT&&(j=i.R16I),q===i.INT&&(j=i.R32I)),E===i.RG&&(q===i.FLOAT&&(j=i.RG32F),q===i.HALF_FLOAT&&(j=i.RG16F),q===i.UNSIGNED_BYTE&&(j=i.RG8),q===i.UNSIGNED_SHORT&&K&&(j=K.RG16_EXT),q===i.SHORT&&K&&(j=K.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RG8UI),q===i.UNSIGNED_SHORT&&(j=i.RG16UI),q===i.UNSIGNED_INT&&(j=i.RG32UI),q===i.BYTE&&(j=i.RG8I),q===i.SHORT&&(j=i.RG16I),q===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGB8UI),q===i.UNSIGNED_SHORT&&(j=i.RGB16UI),q===i.UNSIGNED_INT&&(j=i.RGB32UI),q===i.BYTE&&(j=i.RGB8I),q===i.SHORT&&(j=i.RGB16I),q===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),q===i.UNSIGNED_INT&&(j=i.RGBA32UI),q===i.BYTE&&(j=i.RGBA8I),q===i.SHORT&&(j=i.RGBA16I),q===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_SHORT&&K&&(j=K.RGB16_EXT),q===i.SHORT&&K&&(j=K.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let Q=it?Ta:ne.getTransfer(nt);q===i.FLOAT&&(j=i.RGBA32F),q===i.HALF_FLOAT&&(j=i.RGBA16F),q===i.UNSIGNED_BYTE&&(j=Q===ge?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&K&&(j=K.RGBA16_EXT),q===i.SHORT&&K&&(j=K.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(C,E){let q;return C?E===null||E===Gn||E===Ys?q=i.DEPTH24_STENCIL8:E===wn?q=i.DEPTH32F_STENCIL8:E===Or&&(q=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Gn||E===Ys?q=i.DEPTH_COMPONENT24:E===wn?q=i.DEPTH_COMPONENT32F:E===Or&&(q=i.DEPTH_COMPONENT16),q}function S(C,E){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==be&&C.minFilter!==Fe?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);n.get(C).__ref=E,m.add(E),x.register(C,E,E)}function A(C){let E=n.get(C).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function P(C){L(C.target)}function I(C){N(C.target)}function L(C){C.removeEventListener("dispose",P),A(C),W(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function N(C){C.removeEventListener("dispose",I),A(C),B(C)}function H(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):L(E))}m.clear(),h.clear()}function W(C){let E=n.get(C);if(E.__webglInit===void 0)return;let q=C.source,rt=d.get(q);if(rt){let nt=rt[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&D(C),Object.keys(rt).length===0&&d.delete(q)}n.remove(C)}function D(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let q=C.source,rt=d.get(q);delete rt[E.__cacheKey],a.memory.textures--}function B(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&L(q),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let it=0;it<E.__webglFramebuffer[nt].length;it++)i.deleteFramebuffer(E.__webglFramebuffer[nt][it]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let rt=C.textures;for(let nt=0,it=rt.length;nt<it;nt++){let K=n.get(rt[nt]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(rt[nt])}n.remove(C)}let O=0;function F(){O=0}function G(){return O}function tt(C){O=C}function bt(){let C=O;return C>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function X(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ot(C,E){let q=n.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let rt=C.image;if(rt===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{me(q,C,E);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function at(C,E){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){me(q,C,E);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function Mt(C,E){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){me(q,C,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function mt(C,E){let q=n.get(C);if(C.version>0&&q.__version!==C.version){$e(q,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let Ft={[zs]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[pl]:i.MIRRORED_REPEAT},oe={[be]:i.NEAREST,[Yl]:i.NEAREST_MIPMAP_NEAREST,[pu]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[kd]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},wt={[Wd]:i.NEVER,[wu]:i.ALWAYS,[Xd]:i.LESS,[bu]:i.LEQUAL,[qd]:i.EQUAL,[Su]:i.GEQUAL,[Yd]:i.GREATER,[Zd]:i.NOTEQUAL};function Gt(C,E){let q=E.magFilter,rt=E.minFilter;if(E.type===wn&&E.format!==yi&&E.format!==Ei&&t.has("OES_texture_float_linear")===!1&&((q!==be||rt!==be&&rt!==Yl)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=be,rt=rt!==be&&rt!==Fe&&E.mipmaps.length>0?Yl:be),i.texParameteri(C,i.TEXTURE_WRAP_S,Ft[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ft[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ft[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,oe[q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,oe[rt]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===be||E.minFilter!==pu&&E.minFilter!==In||E.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function te(C,E){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",P),R(E));let rt=E.source,nt=d.get(rt);nt===void 0&&(nt={},d.set(rt,nt));let it=X(E);if(it!==C.__cacheKey){nt[it]===void 0&&(nt[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),nt[it].usedTimes++;let K=nt[C.__cacheKey];K!==void 0&&(nt[C.__cacheKey].usedTimes--,K.usedTimes===0&&D(E)),C.__cacheKey=it,C.__webglTexture=nt[it].texture}return q}function Wt(C,E,q){return Math.floor(Math.floor(C/q)/E)}function Ne(C,E,q,rt){let it=C.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,rt,E.data);else{it.sort((ft,U)=>ft.start-U.start);let K=0;for(let ft=1;ft<it.length;ft++){let U=it[K],$=it[ft],st=U.start+U.count,lt=Wt($.start,E.width,4),ht=Wt(U.start,E.width,4);$.start<=st+1&&lt===ht&&Wt($.start+$.count-1,E.width,4)===lt?U.count=Math.max(U.count,$.start+$.count-U.start):(++K,it[K]=$)}it.length=K+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ft=0,U=it.length;ft<U;ft++){let $=it[ft],st=Math.floor($.start/4),lt=Math.ceil($.count/4),ht=st%E.width,ut=Math.floor(st/E.width),At=lt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(i.TEXTURE_2D,0,ht,ut,At,et,q,rt,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function me(C,E,q){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);let nt=te(C,E),it=E.source;e.bindTexture(rt,C.__webglTexture,i.TEXTURE0+q);let K=n.get(it);if(it.version!==K.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let et=ne.getPrimaries(ne.workingColorSpace),Lt=E.colorSpace===Ln?null:ne.getPrimaries(E.colorSpace),vt=E.colorSpace===Ln||et===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=_(E.image,!1,s.maxTextureSize);Q=Ut(E,Q);let ct=r.convert(E.format,E.colorSpace),ft=r.convert(E.type),U=b(E.internalFormat,ct,ft,E.normalized,E.colorSpace,E.isVideoTexture);Gt(rt,E);let $,st=E.mipmaps,lt=E.isVideoTexture!==!0,ht=K.__version===void 0||nt===!0,ut=it.dataReady,At=S(E,Q);if(E.isDepthTexture)U=v(E.format===Ei,E.type),ht&&(lt?e.texStorage2D(i.TEXTURE_2D,1,U,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,ct,ft,null));else if(E.isDataTexture)if(st.length>0){lt&&ht&&e.texStorage2D(i.TEXTURE_2D,At,U,st[0].width,st[0].height);for(let et=0,Lt=st.length;et<Lt;et++)$=st[et],lt?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,$.width,$.height,ct,ft,$.data):e.texImage2D(i.TEXTURE_2D,et,U,$.width,$.height,0,ct,ft,$.data);E.generateMipmaps=!1}else lt?(ht&&e.texStorage2D(i.TEXTURE_2D,At,U,Q.width,Q.height),ut&&Ne(E,Q,ct,ft)):e.texImage2D(i.TEXTURE_2D,0,U,Q.width,Q.height,0,ct,ft,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){lt&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,U,st[0].width,st[0].height,Q.depth);for(let et=0,Lt=st.length;et<Lt;et++)if($=st[et],E.format!==Tn)if(ct!==null)if(lt){if(ut)if(E.layerUpdates.size>0){let vt=Lu($.width,$.height,E.format,E.type);for(let xt of E.layerUpdates){let Bt=$.data.subarray(xt*vt/$.data.BYTES_PER_ELEMENT,(xt+1)*vt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,xt,$.width,$.height,1,ct,Bt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,$.width,$.height,Q.depth,ct,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,U,$.width,$.height,Q.depth,0,$.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,$.width,$.height,Q.depth,ct,ft,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,U,$.width,$.height,Q.depth,0,ct,ft,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{lt&&ht&&e.texStorage2D(i.TEXTURE_2D,At,U,st[0].width,st[0].height);for(let et=0,Lt=st.length;et<Lt;et++)$=st[et],E.format!==Tn?ct!==null?lt?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,$.width,$.height,ct,$.data):e.compressedTexImage2D(i.TEXTURE_2D,et,U,$.width,$.height,0,$.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,$.width,$.height,ct,ft,$.data):e.texImage2D(i.TEXTURE_2D,et,U,$.width,$.height,0,ct,ft,$.data)}else if(E.isDataArrayTexture)if(lt){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,U,Q.width,Q.height,Q.depth),ut)if(E.layerUpdates.size>0){let et=Lu(Q.width,Q.height,E.format,E.type);for(let Lt of E.layerUpdates){let vt=Q.data.subarray(Lt*et/Q.data.BYTES_PER_ELEMENT,(Lt+1)*et/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,Q.width,Q.height,1,ct,ft,vt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ct,ft,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,ct,ft,Q.data);else if(E.isData3DTexture)lt?(ht&&e.texStorage3D(i.TEXTURE_3D,At,U,Q.width,Q.height,Q.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ct,ft,Q.data)):e.texImage3D(i.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,ct,ft,Q.data);else if(E.isFramebufferTexture){if(ht)if(lt)e.texStorage2D(i.TEXTURE_2D,At,U,Q.width,Q.height);else{let et=Q.width,Lt=Q.height;for(let vt=0;vt<At;vt++)e.texImage2D(i.TEXTURE_2D,vt,U,et,Lt,0,ct,ft,null),et>>=1,Lt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==et){et.appendChild(Q),h.add(E),et.onpaint=Bt=>{let Re=Bt.changedElements;for(let Cn of h)Re.includes(Cn.image)&&(Cn.needsUpdate=!0)},et.requestPaint();return}let Lt;try{Lt=et.getElementImageDefaultSize(Q)}catch(Bt){if(Bt.name!=="InvalidStateError")throw Bt;et.requestPaint();return}let vt=Math.ceil(Lt.width),xt=Math.ceil(Lt.height);if(vt===0||xt===0)return;(ht||C.__width!==vt||C.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,vt,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=vt,C.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:vt,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(lt&&ht){let et=Ot(st[0]);e.texStorage2D(i.TEXTURE_2D,At,U,et.width,et.height)}for(let et=0,Lt=st.length;et<Lt;et++)$=st[et],lt?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ct,ft,$):e.texImage2D(i.TEXTURE_2D,et,U,ct,ft,$);E.generateMipmaps=!1}else if(lt){if(ht){let et=Ot(Q);e.texStorage2D(i.TEXTURE_2D,At,U,et.width,et.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,ft,Q)}else e.texImage2D(i.TEXTURE_2D,0,U,ct,ft,Q);M(E)&&E.mipmapsAutoUpdate===!0&&y(rt),K.__version=it.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function $e(C,E,q){if(E.image.length!==6)return;let rt=te(C,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let it=n.get(nt);if(nt.version!==it.__version||rt===!0){e.activeTexture(i.TEXTURE0+q);let K=ne.getPrimaries(ne.workingColorSpace),j=E.colorSpace===Ln?null:ne.getPrimaries(E.colorSpace),Q=E.colorSpace===Ln||K===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ct=E.isCompressedTexture||E.image[0].isCompressedTexture,ft=E.image[0]&&E.image[0].isDataTexture,U=[];for(let xt=0;xt<6;xt++)!ct&&!ft?U[xt]=_(E.image[xt],!0,s.maxCubemapSize):U[xt]=ft?E.image[xt].image:E.image[xt],U[xt]=Ut(E,U[xt]);let $=U[0],st=r.convert(E.format,E.colorSpace),lt=r.convert(E.type),ht=b(E.internalFormat,st,lt,E.normalized,E.colorSpace),ut=E.isVideoTexture!==!0,At=it.__version===void 0||rt===!0,et=nt.dataReady,Lt=S(E,$);Gt(i.TEXTURE_CUBE_MAP,E);let vt;if(E.isDepthTexture){if(ht=v(E.format===Ei,E.type),At)if(ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,$.width,$.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ht,$.width,$.height,0,st,lt,null)}else if(ct){ut&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ht,$.width,$.height);for(let xt=0;xt<6;xt++){vt=U[xt].mipmaps;for(let Bt=0;Bt<vt.length;Bt++){let Re=vt[Bt];E.format!==Tn?st!==null?ut?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,0,0,Re.width,Re.height,st,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,ht,Re.width,Re.height,0,Re.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,0,0,Re.width,Re.height,st,lt,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,ht,Re.width,Re.height,0,st,lt,Re.data)}}}else{if(vt=E.mipmaps,ut&&At){vt.length>0&&Lt++;let xt=Ot(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ht,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(ft){ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,U[xt].width,U[xt].height,st,lt,U[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ht,U[xt].width,U[xt].height,0,st,lt,U[xt].data);for(let Bt=0;Bt<vt.length;Bt++){let Cn=vt[Bt].image[xt].image;ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,0,0,Cn.width,Cn.height,st,lt,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,ht,Cn.width,Cn.height,0,st,lt,Cn.data)}}else{ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,st,lt,U[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ht,st,lt,U[xt]);for(let Bt=0;Bt<vt.length;Bt++){let Re=vt[Bt];ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,0,0,st,lt,Re.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,ht,st,lt,Re.image[xt])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),it.__version=nt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ee(C,E,q,rt,nt,it){let K=r.convert(q.format,q.colorSpace),j=r.convert(q.type),Q=b(q.internalFormat,K,j,q.normalized,q.colorSpace),ct=n.get(E),ft=n.get(q);if(ft.__renderTarget=E,!ct.__hasExternalTextures){let U=Math.max(1,E.width>>it),$=Math.max(1,E.height>>it);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,it,Q,U,$,E.depth,0,K,j,null):e.texImage2D(nt,it,Q,U,$,0,K,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,nt,ft.__webglTexture,0,Xt(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,nt,ft.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(C,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let rt=E.depthTexture,nt=rt&&rt.isDepthTexture?rt.type:null,it=v(E.stencilBuffer,nt),K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(E),it,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(E),it,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,it,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,C)}else{let rt=E.textures;for(let nt=0;nt<rt.length;nt++){let it=rt[nt],K=r.convert(it.format,it.colorSpace),j=r.convert(it.type),Q=b(it.internalFormat,K,j,it.normalized,it.colorSpace);dt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(E),Q,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(C,E,q){let rt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(E.depthTexture);nt.__renderTarget=E;let it=rt?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||it.width!==E.width||it.height!==E.height)&&(it.width=E.width,it.height=E.height,E.depthTexture.needsUpdate=!0),rt?mt(E.depthTexture,0):ot(E.depthTexture,0);let K=nt.__webglTexture,j=Xt(E),Q=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ct=E.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===yi)dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Q,K,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Q,K,0);else if(E.depthTexture.format===Ei)dt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Q,K,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Q,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(C){let E=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",nt)};rt.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=rt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let rt=0;rt<6;rt++)_e(E.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?_e(E.__webglFramebuffer[0],C,0):_e(E.__webglFramebuffer,C,0);else if(q){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),je(E.__webglDepthbuffer[rt],C,!1);else{let nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,it)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),je(E.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bn(C,E,q){let rt=n.get(C);E!==void 0&&ee(rt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&dn(C)}function Sn(C){let E=C.texture,q=n.get(C),rt=n.get(E);C.addEventListener("dispose",I),R(C);let nt=C.textures,it=C.isWebGLCubeRenderTarget===!0,K=nt.length>1;if(K||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,a.memory.textures++),it){q.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){q.__webglFramebuffer[j]=[];for(let Q=0;Q<E.mipmaps.length;Q++)q.__webglFramebuffer[j][Q]=i.createFramebuffer()}else q.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)q.__webglFramebuffer[j]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(K)for(let j=0,Q=nt.length;j<Q;j++){let ct=n.get(nt[j]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&dt(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let Q=nt[j];q.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[j]);let ct=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),U=b(Q.internalFormat,ct,ft,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),$=Xt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,U,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,q.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),je(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ee(q.__webglFramebuffer[j][Q],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else ee(q.__webglFramebuffer[j],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(K){for(let j=0,Q=nt.length;j<Q;j++){let ct=nt[j],ft=n.get(ct),U=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,ft.__webglTexture),Gt(U,ct),ee(q.__webglFramebuffer,C,ct,i.COLOR_ATTACHMENT0+j,U,0),M(ct)&&y(U)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),Gt(j,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ee(q.__webglFramebuffer[Q],C,E,i.COLOR_ATTACHMENT0,j,Q);else ee(q.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,j,0);M(E)?y(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&dn(C)}function V(C){let E=C.textures;for(let q=0,rt=E.length;q<rt;q++){let nt=E[q];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let it=w(C),K=n.get(nt).__webglTexture;e.bindTexture(it,K),y(it),e.unbindTexture()}}}let We=[];function he(C){if(C.samples>0){if(dt(C)===!1){let E=C.textures,q=C.width,rt=C.height,nt=i.COLOR_BUFFER_BIT,it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(C),j=E.length>1;if(j)for(let ct=0;ct<E.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let ct=0;ct<E.length;ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[ct]);let ft=n.get(E[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,q,rt,0,0,q,rt,nt,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+ct),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&We.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ct=0;ct<E.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,K.__webglColorRenderbuffer[ct]);let ft=n.get(E[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Xt(C){return Math.min(s.maxSamples,C.samples)}function dt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ue(C){let E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Ut(C,E){let q=C.colorSpace,rt=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==ks&&q!==Ln&&(ne.getTransfer(q)===ge?(rt!==Tn||nt!==hn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",q)),E}function Ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=F,this.getTextureUnits=G,this.setTextureUnits=tt,this.setTexture2D=ot,this.setTexture2DArray=at,this.setTexture3D=Mt,this.setTextureCube=mt,this.rebindTextures=bn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=dt,this.dispose=H}function nM(i,t){function e(n,s=Ln){let r,a=ne.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Zl)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===yu)return i.RGB;if(n===Tn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===Br)return i.RED;if(n===$l)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===jl)return i.RG_INTEGER;if(n===Ql)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===so||n===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===Mc||n===bc||n===Sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Ec||n===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wc)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Rc||n===ro||n===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sM=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ie({vertexShader:iM,fragmentShader:sM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new Yu,g={},_=e.getContextAttributes(),M=null,y=null,w=[],b=[],v=new St,S=null,R=null,A=new vn;A.viewport=new jt;let P=new vn;P.viewport=new jt;let I=[A,P],L=new Gl,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ot=w[X];return ot===void 0&&(ot=new Pr,w[X]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(X){let ot=w[X];return ot===void 0&&(ot=new Pr,w[X]=ot),ot.getGripSpace()},this.getHand=function(X){let ot=w[X];return ot===void 0&&(ot=new Pr,w[X]=ot),ot.getHandSpace()};function W(X){let ot=b.indexOf(X.inputSource);if(ot===-1)return;let at=w[ot];at!==void 0&&(at.update(X.inputSource,X.frame,c||a),at.dispatchEvent({type:X.type,data:X.inputSource}))}function D(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let X=0;X<w.length;X++){let ot=b[X];ot!==null&&(b[X]=null,w[X].disconnect(ot))}N=null,H=null,p.reset();for(let X in g)delete g[X];if(t.setRenderTarget(M),d=null,f=null,h=null,s=null,y=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,Mt=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=_.stencil?Ei:yi,Mt=_.stencil?Ys:Gn);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new qe(f.textureWidth,f.textureHeight,{format:Tn,type:hn,depthTexture:new li(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let at={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new qe(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(X){for(let ot=0;ot<X.removed.length;ot++){let at=X.removed[ot],Mt=b.indexOf(at);Mt>=0&&(b[Mt]=null,w[Mt].disconnect(at))}for(let ot=0;ot<X.added.length;ot++){let at=X.added[ot],Mt=b.indexOf(at);if(Mt===-1){for(let Ft=0;Ft<w.length;Ft++)if(Ft>=b.length){b.push(at),Mt=Ft;break}else if(b[Ft]===null){b[Ft]=at,Mt=Ft;break}if(Mt===-1)break}let mt=w[Mt];mt&&mt.connect(at)}}function O(X,ot){ot===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ot.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ot=X.near,at=X.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(at=p.depthFar)),L.near=P.near=A.near=ot,L.far=P.far=A.far=at,(N!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,H=L.far),L.layers.mask=X.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Mt=X.parent,mt=L.cameras;O(L,Mt);for(let Ft=0;Ft<mt.length;Ft++)O(mt[Ft],Mt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),F(X,L,Mt)};function F(X,ot,at){at===null?X.matrix.copy(ot.matrixWorld):(X.matrix.copy(at.matrixWorld),X.matrix.invert(),X.matrix.multiply(ot.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ot.projectionMatrix),X.projectionMatrixInverse.copy(ot.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=gl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(X){return g[X]};let G=null;function tt(X,ot){if(u=ot.getViewerPose(c||a),m=ot,u!==null){let at=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Mt=!1;at.length!==L.cameras.length&&(L.cameras.length=0,Mt=!0);for(let wt=0;wt<at.length;wt++){let Gt=at[wt],te=null;if(d!==null)te=d.getViewport(Gt);else{let Ne=h.getViewSubImage(f,Gt);te=Ne.viewport,wt===0&&(t.setRenderTargetTextures(y,Ne.colorTexture,Ne.depthStencilTexture),t.setRenderTarget(y))}let Wt=I[wt];Wt===void 0&&(Wt=new vn,Wt.layers.enable(wt),Wt.viewport=new jt,I[wt]=Wt),Wt.matrix.fromArray(Gt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Gt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(te.x,te.y,te.width,te.height),wt===0&&(L.matrix.copy(Wt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Mt===!0&&L.cameras.push(Wt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let wt=h.getDepthInformation(at[0]);wt&&wt.isValid&&wt.texture&&p.init(wt,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let wt=0;wt<at.length;wt++){let Gt=at[wt].camera;if(Gt){let te=g[Gt];te||(te=new Oa,g[Gt]=te);let Wt=h.getCameraImage(Gt);te.sourceTexture=Wt}}}}for(let at=0;at<w.length;at++){let Mt=b[at],mt=w[at];Mt!==null&&mt!==void 0&&mt.update(Mt,ot,c||a)}G&&G(X,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}let bt=new Cp;bt.setAnimationLoop(tt),this.setAnimationLoop=function(X){G=X},this.dispose=function(){}}},rM=new re,zp=new Vt;zp.set(-1,0,0,0,1,0,0,0,1);function aM(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Cu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===cn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===cn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(zp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===cn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oM(i,t,e,n){let s={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let w=M.program;n.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=i.createBuffer(),y=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,v=y.length;b<v;b++){let S=y[b];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)u(S[R],b,R,w);else u(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,y,w){if(f(_,M,y,w)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let R=0;R<v.length;R++){let A=v[R],P=x(A,!0);h(A,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function h(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function f(_,M,y,w){let b=_.value,v=M+"_"+y;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let S=w[v],R=!1;for(let A=0;A<b.length;A++)d(b[A],S,A)===!0&&(R=!0);return R}return d(b,w,v)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let w=M[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function m(_){let M=_.uniforms,y=0,w=16;for(let v=0,S=M.length;v<S;v++){let R=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,P=R.length;A<P;A++){let I=R[A],L=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(M[v])||Array.isArray(I.value),H=y;for(let D=0,B=L.length;D<B;D++){let O=L[D],F=x(O,N),G=y%w,tt=G%F.boundary,bt=G+tt;y+=tt,bt!==0&&w-bt<F.storage&&(y+=w-bt),D===0&&(H=y),y+=F.storage}let W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((y-H)/Float32Array.BYTES_PER_ELEMENT),I.__offset=H}}let b=y%w;return b>0&&(y+=w-b),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let M=_.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var lM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function cM(){return Ti===null&&(Ti=new Vi(lM,16,16,ys,En),Ti.name="DFG_LUT",Ti.minFilter=Fe,Ti.magFilter=Fe,Ti.wrapS=Pn,Ti.wrapT=Pn,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Fc=class{constructor(t={}){let{canvas:e=Jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=d,p=new Set([Ql,jl,$l]),g=new Set([hn,Gn,Or,Ys,Kl,Jl]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,I=null,L=null,N=null,H=null;this._outputColorSpace=kn;let W=0,D=0,B=null,O=-1,F=null,G=new jt,tt=new jt,bt=null,X=new ae(0),ot=0,at=e.width,Mt=e.height,mt=1,Ft=null,oe=null,wt=new jt(0,0,at,Mt),Gt=new jt(0,0,at,Mt),te=!1,Wt=new Vs,Ne=new bl,me=!1,$e=!1,ee=new re,je=new k,_e=new jt,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function Sn(){return B===null?mt:1}let V=n;function We(T,z){return e.getContext(T,z)}let he,Xt,dt,Ue,Ut,Ot,C,E,q,rt,nt,it,K,j,Q,ct,ft,U,$,st,lt,ht,ut;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),V===null){let z="webgl2";if(V=We(z,T),V===null)throw We(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(T){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),zt("WebGLRenderer: "+T.message),T}function At(){he=new y_(V),he.init(),lt=new nM(V,he),Xt=new c_(V,he,t,lt),dt=new tM(V,he),Xt.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),L=V.createFramebuffer(),N=V.createFramebuffer(),H=V.createFramebuffer(),Ue=new S_(V),Ut=new ky,Ot=new eM(V,he,dt,Ut,Xt,lt,Ue),C=new __(A),E=new bg(V),ht=new o_(V,E),q=new M_(V,E,Ue,ht),rt=new E_(V,q,E,ht,Ue),U=new w_(V,Xt,Ot),Q=new h_(Ut),nt=new zy(A,C,he,Xt,ht,Q),it=new aM(A,Ut),K=new Vy,j=new Zy(he),ft=new a_(A,C,dt,rt,m,l),ct=new Qy(A,rt,Xt),ut=new oM(V,Ue,Xt,dt),$=new l_(V,he,Ue),st=new b_(V,he,Ue),Ue.programs=nt.programs,A.capabilities=Xt,A.extensions=he,A.properties=Ut,A.renderLists=K,A.shadowMap=ct,A.state=dt,A.info=Ue}x!==hn&&(R=new A_(x,e.width,e.height,o,s,r));let et=new Zu(A,V);this.xr=et,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=he.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=he.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(T){T===void 0||T===mt||(mt=T,this.setSize(at,Mt,!1))},this.getSize=function(T){return T.set(at,Mt)},this.setSize=function(T,z,J=!0){if(et.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=T,Mt=z,e.width=Math.floor(T*mt),e.height=Math.floor(z*mt),J===!0&&(e.style.width=T+"px",e.style.height=z+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(at*mt,Mt*mt).floor()},this.setDrawingBufferSize=function(T,z,J){at=T,Mt=z,mt=J,e.width=Math.floor(T*J),e.height=Math.floor(z*J),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(x===hn){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(G)},this.getViewport=function(T){return T.copy(wt)},this.setViewport=function(T,z,J,Y){T.isVector4?wt.set(T.x,T.y,T.z,T.w):wt.set(T,z,J,Y),dt.viewport(G.copy(wt).multiplyScalar(Sn()).round())},this.getScissor=function(T){return T.copy(Gt)},this.setScissor=function(T,z,J,Y){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,z,J,Y),dt.scissor(tt.copy(Gt).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(T){dt.setScissorTest(te=T)},this.setOpaqueSort=function(T){Ft=T},this.setTransparentSort=function(T){oe=T},this.getClearColor=function(T){return T.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,J=!0){let Y=0;if(T){let Z=!1;if(B!==null){let pt=B.texture.format;Z=p.has(pt)}if(Z){let pt=B.texture.type,Tt=g.has(pt),gt=ft.getClearColor(),_t=ft.getClearAlpha(),Ct=gt.r,Pt=gt.g,Zt=gt.b;Tt?(_[0]=Ct,_[1]=Pt,_[2]=Zt,_[3]=_t,V.clearBufferuiv(V.COLOR,0,_)):(M[0]=Ct,M[1]=Pt,M[2]=Zt,M[3]=_t,V.clearBufferiv(V.COLOR,0,M))}else Y|=V.COLOR_BUFFER_BIT}z&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),R!==null&&R.dispose(),ft.dispose(),K.dispose(),j.dispose(),Ot.dispose(),Ut.dispose(),C.dispose(),rt.dispose(),q.dispose(),ht.dispose(),ut.dispose(),nt.dispose(),et.dispose(),et.removeEventListener("sessionstart",mn),et.removeEventListener("sessionend",Qe),we.stop()};function Lt(T){T.preventDefault(),Tu("WebGLRenderer: Context Lost."),P=!0}function vt(){Tu("WebGLRenderer: Context Restored."),P=!1;let T=Ue.autoReset,z=ct.enabled,J=ct.autoUpdate,Y=ct.needsUpdate,Z=ct.type;At(),Ue.autoReset=T,ct.enabled=z,ct.autoUpdate=J,ct.needsUpdate=Y,ct.type=Z}function xt(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){let z=T.target;z.removeEventListener("dispose",Bt),Re(z)}function Re(T){Cn(T),Ut.remove(T)}function Cn(T){let z=Ut.get(T).programs;z!==void 0&&(z.forEach(function(J){nt.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,J,Y,Z,pt){z===null&&(z=dn);let Tt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,gt=ss(T,z,J,Y,Z);dt.setMaterial(Y,Tt);let _t=J.index,Ct=1;if(Y.wireframe===!0){if(_t=q.getWireframeAttribute(J),_t===void 0)return;Ct=2}let Pt=J.drawRange,Zt=J.attributes.position,Rt=Pt.start*Ct,qt=(Pt.start+Pt.count)*Ct;pt!==null&&(Rt=Math.max(Rt,pt.start*Ct),qt=Math.min(qt,(pt.start+pt.count)*Ct)),_t!==null?(Rt=Math.max(Rt,0),qt=Math.min(qt,_t.count)):Zt!=null&&(Rt=Math.max(Rt,0),qt=Math.min(qt,Zt.count));let Me=qt-Rt;if(Me<0||Me===1/0)return;ht.setup(Z,Y,gt,J,_t);let pe,ue=$;if(_t!==null&&(pe=E.get(_t),ue=st,ue.setIndex(pe)),Z.isMesh)Y.wireframe===!0?(dt.setLineWidth(Y.wireframeLinewidth*Sn()),ue.setMode(V.LINES)):ue.setMode(V.TRIANGLES);else if(Z.isLine){let ze=Y.linewidth;ze===void 0&&(ze=1),dt.setLineWidth(ze*Sn()),Z.isLineSegments?ue.setMode(V.LINES):Z.isLineLoop?ue.setMode(V.LINE_LOOP):ue.setMode(V.LINE_STRIP)}else Z.isPoints?ue.setMode(V.POINTS):Z.isSprite&&ue.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(he.get("WEBGL_multi_draw"))ue.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ze=Z._multiDrawStarts,Et=Z._multiDrawCounts,fe=Z._multiDrawCount,Kt=_t?E.get(_t).bytesPerElement:1,Ui=Ut.get(Y).currentProgram.getUniforms();for(let tn=0;tn<fe;tn++)Ui.setValue(V,"_gl_DrawID",tn),ue.render(ze[tn]/Kt,Et[tn])}else if(Z.isInstancedMesh)ue.renderInstances(Rt,Me,Z.count);else if(J.isInstancedBufferGeometry){let ze=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Et=Math.min(J.instanceCount,ze);ue.renderInstances(Rt,Me,Et)}else ue.render(Rt,Me)};function fa(T,z,J,Y){I!==null&&T.isNodeMaterial&&I.setObject(Y,T),me===!0&&Q.setState(T,J,!1),T.transparent===!0&&T.side===Ee&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,Li(T,z,Y),T.side=wi,T.needsUpdate=!0,Li(T,z,Y),T.side=Ee):Li(T,z,Y)}this.compile=function(T,z,J=null){J===null&&(J=T),I!==null&&I.renderStart(T,z,J),b=j.get(J),b.init(z),S.push(b),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),T!==J&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),$e=this.localClippingEnabled,me=Q.init(this.clippingPlanes,$e),me===!0&&Q.setGlobalState(this.clippingPlanes,z),I!==null&&ct.render(b.state.shadowsArray,J,z);let Y=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let pt=Z.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){let gt=pt[Tt];fa(gt,J,z,Z),Y.add(gt)}else fa(pt,J,z,Z),Y.add(pt)}),b=S.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(T,z,J=null){let Y=this.compile(T,z,J);return new Promise(Z=>{function pt(){if(Y.forEach(function(Tt){let _t=Ut.get(Tt).currentProgram;(_t===void 0||_t.isReady())&&Y.delete(Tt)}),Y.size===0){Z(T);return}setTimeout(pt,10)}he.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let pn=null;function vh(T){pn&&pn(T)}function mn(){we.stop()}function Qe(){we.start()}let we=new Cp;we.setAnimationLoop(vh),typeof self<"u"&&we.setContext(self),this.setAnimationLoop=function(T){pn=T,et.setAnimationLoop(T),T===null?we.stop():we.start()},et.addEventListener("sessionstart",mn),et.addEventListener("sessionend",Qe),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(T,z);let J=et.enabled===!0&&et.isPresenting===!0,Y=R!==null&&(B===null||J)&&R.begin(A,B);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(z),z=et.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,z,B),b=j.get(T,S.length),b.init(z),b.state.textureUnits=Ot.getTextureUnits(),S.push(b),ee.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ne.setFromArrayCamera(z):Wt.setFromProjectionMatrix(ee,Jn,z.reversedDepth),$e=this.localClippingEnabled,me=Q.init(this.clippingPlanes,$e),w=K.get(T,v.length),w.init(),v.push(w),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&Is(Tt,z,-1/0,A.sortObjects)}Is(T,z,0,A.sortObjects),w.finish(),I!==null&&I.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(Ft,oe),bn=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,bn&&ft.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),me===!0&&Q.beginShadows();let Z=b.state.shadowsArray;if(ct.render(Z,T,z),me===!0&&Q.endShadows(),(Y&&R.hasRenderPass())===!1){let Tt=w.opaque,gt=w.transmissive;if(b.setupLights(),z.isArrayCamera){let _t=z.cameras;if(gt.length>0)for(let Ct=0,Pt=_t.length;Ct<Pt;Ct++){let Zt=_t[Ct];Ls(Tt,gt,T,Zt)}bn&&ft.render(T);for(let Ct=0,Pt=_t.length;Ct<Pt;Ct++){let Zt=_t[Ct];mi(w,T,Zt,Zt.viewport)}}else gt.length>0&&Ls(Tt,gt,T,z),bn&&ft.render(T),mi(w,T,z)}B!==null&&D===0&&(Ot.updateMultisampleRenderTarget(B),Ot.updateRenderTargetMipmap(B)),Y&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,z),ht.resetDefaultState(),O=-1,F=null,S.pop(),S.length>0?(b=S[S.length-1],Ot.setTextureUnits(b.state.textureUnits),me===!0&&Q.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,I!==null&&I.renderEnd()};function Is(T,z,J,Y){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Tt=z.isArrayCamera?Ne:Wt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){Y&&_e.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ee);let gt=rt.update(T),_t=T.material;_t.visible&&w.push(T,gt,_t,J,_e.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Tt=z.isArrayCamera?Ne:Wt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){let gt=rt.update(T),_t=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_e.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),_e.copy(gt.boundingSphere.center)),_e.applyMatrix4(T.matrixWorld).applyMatrix4(ee)),Array.isArray(_t)){let Ct=gt.groups;for(let Pt=0,Zt=Ct.length;Pt<Zt;Pt++){let Rt=Ct[Pt],qt=_t[Rt.materialIndex];qt&&qt.visible&&w.push(T,gt,qt,J,_e.z,Rt,z)}}else _t.visible&&w.push(T,gt,_t,J,_e.z,null,z)}}}let pt=T.children;for(let Tt=0,gt=pt.length;Tt<gt;Tt++)Is(pt[Tt],z,J,Y)}function mi(T,z,J,Y){let{opaque:Z,transmissive:pt,transparent:Tt}=T;b.setupLightsView(J),me===!0&&Q.setGlobalState(A.clippingPlanes,J),Y&&dt.viewport(G.copy(Y)),Z.length>0&&Ii(Z,z,J),pt.length>0&&Ii(pt,z,J),Tt.length>0&&Ii(Tt,z,J),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Ls(T,z,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Rt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new qe(1,1,{generateMipmaps:!0,type:Rt?En:hn,minFilter:In,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let pt=b.state.transmissionRenderTarget[Y.id],Tt=Y.viewport||G;pt.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),_t=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(pt),A.getClearColor(X),ot=A.getClearAlpha(),ot<1&&A.setClearColor(16777215,.5),A.clear(),bn&&ft.render(J);let Pt=A.toneMapping;A.toneMapping=jn;let Zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),me===!0&&Q.setGlobalState(A.clippingPlanes,Y),Ii(T,J,Y),Ot.updateMultisampleRenderTarget(pt),Ot.updateRenderTargetMipmap(pt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let qt=0,Me=z.length;qt<Me;qt++){let pe=z[qt],{object:ue,geometry:ze,material:Et,group:fe}=pe;if(Et.side===Ee&&ue.layers.test(Y.layers)){let Kt=Et.side;Et.side=cn,Et.needsUpdate=!0,cr(ue,J,Y,ze,Et,fe),Et.side=Kt,Et.needsUpdate=!0,Rt=!0}}Rt===!0&&(Ot.updateMultisampleRenderTarget(pt),Ot.updateRenderTargetMipmap(pt))}A.setRenderTarget(gt,_t,Ct),A.setClearColor(X,ot),Zt!==void 0&&(Y.viewport=Zt),A.toneMapping=Pt}function Ii(T,z,J){let Y=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,pt=T.length;Z<pt;Z++){let Tt=T[Z],{object:gt,geometry:_t,group:Ct}=Tt,Pt=Tt.material;Pt.allowOverride===!0&&Y!==null&&(Pt=Y),gt.layers.test(J.layers)&&cr(gt,z,J,_t,Pt,Ct)}}function cr(T,z,J,Y,Z,pt){I!==null&&Z.isNodeMaterial&&I.setObject(T,Z),T.onBeforeRender(A,z,J,Y,Z,pt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(A,z,J,Y,T,pt),Z.transparent===!0&&Z.side===Ee&&Z.forceSinglePass===!1?(Z.side=cn,Z.needsUpdate=!0,A.renderBufferDirect(J,z,Y,Z,T,pt),Z.side=wi,Z.needsUpdate=!0,A.renderBufferDirect(J,z,Y,Z,T,pt),Z.side=Ee):A.renderBufferDirect(J,z,Y,Z,T,pt),T.onAfterRender(A,z,J,Y,Z,pt)}function da(T){let z=0;for(let J of T)J.texture!==null&&z++;return z}function Li(T,z,J){z.isScene!==!0&&(z=dn);let Y=Ut.get(T),Z=b.state.lights,pt=b.state.shadowsArray,Tt=Z.state.version,gt=nt.getParameters(T,Z.state,pt,z,J,b.state.lightProbeGridArray),_t=nt.getProgramCacheKey(gt),Ct=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let Pt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=C.get(T.envMap||Y.environment,Pt),Y.envMapRotation=Y.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ct===void 0&&(T.addEventListener("dispose",Bt),Ct=new Map,Y.programs=Ct,Y.programVariants=new Map);let Zt=Ct.get(_t);if(Zt!==void 0){if(Y.currentProgram===Zt&&Y.lightsStateVersion===Tt)return Ni(T,gt),Zt}else gt.uniforms=nt.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,J,gt),T.onBeforeCompile(gt,A),Zt=nt.acquireProgram(gt,_t),Ct.set(_t,Zt),Y.uniforms=gt.uniforms;let Rt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=Q.uniform),Ni(T,gt),Y.needsLights=pa(T),Y.lightsStateVersion=Tt,Y.needsLights&&(Rt.ambientLightColor.value=Z.state.ambient,Rt.sunLights.value=Z.state.sun,Rt.sunLightShadows.value=Z.state.sunShadow,Rt.directionalLights.value=Z.state.directional,Rt.directionalLightShadows.value=Z.state.directionalShadow,Rt.spotLights.value=Z.state.spot,Rt.spotLightShadows.value=Z.state.spotShadow,Rt.rectAreaLights.value=Z.state.rectArea,Rt.ltc_1.value=Z.state.rectAreaLTC1,Rt.ltc_2.value=Z.state.rectAreaLTC2,Rt.pointLights.value=Z.state.point,Rt.pointLightShadows.value=Z.state.pointShadow,Rt.hemisphereLights.value=Z.state.hemi,Rt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Rt.sunShadowCascade.value=Z.state.sunShadowCascade,Rt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Rt.spotLightMatrix.value=Z.state.spotLightMatrix,Rt.spotLightMap.value=Z.state.spotLightMap,Rt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=da(b.state.lightProbeGridArray),Y.currentProgram=Zt,Y.uniformsList=null,Zt}function Di(T,z,J,Y,Z){let pt=Ut.get(T),Tt=pt.currentProgram.id+","+Y+","+Z,gt=pt.programVariants.get(Tt);return gt===void 0?(gt=Li(T,z,J),pt.programVariants.set(Tt,gt)):(pt.currentProgram=gt,pt.uniformsList=null,pt.outputColorSpace=Y,pt.toneMapping=Z),gt}function hr(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Hr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Ni(T,z){let J=Ut.get(T);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function ss(T,z,J,Y,Z){z.isScene!==!0&&(z=dn),Ot.resetTextureUnits();let pt=z.fog,Tt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,gt=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ne.workingColorSpace,_t=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ct=C.get(Y.envMap||Tt,_t),Pt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Zt=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!J.morphAttributes.position,qt=!!J.morphAttributes.normal,Me=!!J.morphAttributes.color,pe=jn;Y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(pe=A.toneMapping);let ue=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ze=ue!==void 0?ue.length:0,Et=Ut.get(Y),fe=b.state.lights;if(me===!0&&($e===!0||T!==F)){let Ce=T===F&&Y.id===O;Q.setState(Y,T,Ce)}let Kt=!1,Ui=!1;Y.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==fe.state.version||Z.isBatchedMesh&&Et.batching===!1||!Z.isBatchedMesh&&Et.batching===!0||Z.isBatchedMesh&&Et.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Et.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Et.instancing===!1||!Z.isInstancedMesh&&Et.instancing===!0||Z.isSkinnedMesh&&Et.skinning===!1||!Z.isSkinnedMesh&&Et.skinning===!0||Z.isInstancedMesh&&Et.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Et.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Et.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Et.instancingMorph===!1&&Z.morphTexture!==null||Et.envMap!==Ct||Y.fog===!0&&Et.fog!==pt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==Pt||Et.vertexTangents!==Zt||Et.morphTargets!==Rt||Et.morphNormals!==qt||Et.morphColors!==Me||Et.morphTargetsCount!==ze||Et.numLightProbeGrids!==da(b.state.lightProbeGridArray)?Kt=!0:(Et.outputColorSpace!==gt||Et.toneMapping!==pe)&&(Ui=!0):(Kt=!0,Et.__version=Y.version);let tn=Et.currentProgram;(Kt===!0||Ui===!0)&&(tn=Ui===!0?Di(Y,z,Z,gt,pe):Li(Y,z,Z),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,tn,Et));let Po=!1,as=!1,Ds=!1,le=tn.getUniforms(),en=Et.uniforms;if(dt.useProgram(tn.program)&&(Po=!0,as=!0,Ds=!0),Y.id!==O&&(O=Y.id,as=!0),Po||F!==T){dt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),le.setValue(V,"projectionMatrix",T.projectionMatrix),le.setValue(V,"viewMatrix",T.matrixWorldInverse);let Ze=le.map.cameraPosition;Ze!==void 0&&Ze.setValue(V,je.setFromMatrixPosition(T.matrixWorld)),Xt.logarithmicDepthBuffer&&le.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&le.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),F!==T&&(F=T,as=!0,Ds=!0)}if(Et.needsLights&&(fe.state.sunShadowMap.length>0&&le.setValue(V,"sunShadowMap",fe.state.sunShadowMap,Ot),fe.state.directionalShadowMap.length>0&&le.setValue(V,"directionalShadowMap",fe.state.directionalShadowMap,Ot),fe.state.spotShadowMap.length>0&&le.setValue(V,"spotShadowMap",fe.state.spotShadowMap,Ot),fe.state.pointShadowMap.length>0&&le.setValue(V,"pointShadowMap",fe.state.pointShadowMap,Ot)),Z.isSkinnedMesh){le.setOptional(V,Z,"bindMatrix"),le.setOptional(V,Z,"bindMatrixInverse");let Ce=Z.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),le.setValue(V,"boneTexture",Ce.boneTexture,Ot))}Z.isBatchedMesh&&(le.setOptional(V,Z,"batchingTexture"),le.setValue(V,"batchingTexture",Z._matricesTexture,Ot),le.setOptional(V,Z,"batchingIdTexture"),le.setValue(V,"batchingIdTexture",Z._indirectTexture,Ot),le.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&le.setValue(V,"batchingColorTexture",Z._colorsTexture,Ot));let ni=J.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&U.update(Z,J,tn),(as||Et.receiveShadow!==Z.receiveShadow)&&(Et.receiveShadow=Z.receiveShadow,le.setValue(V,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(en.envMapIntensity.value=z.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=cM()),as){if(le.setValue(V,"toneMappingExposure",A.toneMappingExposure),Et.needsLights&&rs(en,Ds),pt&&Y.fog===!0&&it.refreshFogUniforms(en,pt),it.refreshMaterialUniforms(en,Y,mt,Mt,b.state.transmissionRenderTarget[T.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Ce=y,Ze=0;for(let gi of b.state.lightProbeGridArray)gi.texture!==null&&(Ce.textures[Ze]=gi.texture,Ce.min[Ze]=gi.boundingBox.min,Ce.max[Ze]=gi.boundingBox.max,Ce.resolution[Ze]=gi.resolution,Ce.intensity[Ze]=gi.intensity,Ze++);for(let gi in Ce)Ce[gi].length=Ze;en.probesSH.value=Ce.textures,en.probesMin.value=Ce.min,en.probesMax.value=Ce.max,en.probesResolution.value=Ce.resolution,en.probesIntensity.value=Ce.intensity}Hr.upload(V,hr(Et),en,Ot)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Hr.upload(V,hr(Et),en,Ot),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&le.setValue(V,"center",Z.center),le.setValue(V,"modelViewMatrix",Z.modelViewMatrix),le.setValue(V,"normalMatrix",Z.normalMatrix),le.setValue(V,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Ce=Y.uniformsGroups;for(let Ze=0,gi=Ce.length;Ze<gi;Ze++){let zf=Ce[Ze];ut.update(zf,tn),ut.bind(zf,tn)}}return tn}function rs(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function pa(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,z,J){let Y=Ut.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ut.get(T.texture).__webglTexture=z,Ut.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let J=Ut.get(T);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,J=0){B=T,W=z,D=J;let Y=null,Z=!1,pt=!1;if(T){let gt=Ut.get(T);if(gt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(V.FRAMEBUFFER,gt.__webglFramebuffer),G.copy(T.viewport),tt.copy(T.scissor),bt=T.scissorTest,dt.viewport(G),dt.scissor(tt),dt.setScissorTest(bt),O=-1;return}else if(gt.__webglFramebuffer===void 0)Ot.setupRenderTarget(T);else if(gt.__hasExternalTextures)Ot.rebindTextures(T,Ut.get(T.texture).__webglTexture,Ut.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Pt=T.depthTexture;if(gt.__boundDepthTexture!==Pt){if(Pt!==null&&Ut.has(Pt)&&(T.width!==Pt.image.width||T.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(T)}}let _t=T.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(pt=!0);let Ct=Ut.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ct[z])?Y=Ct[z][J]:Y=Ct[z],Z=!0):T.samples>0&&Ot.useMultisampledRTT(T)===!1?Y=Ut.get(T).__webglMultisampledFramebuffer:Array.isArray(Ct)?Y=Ct[J]:Y=Ct,G.copy(T.viewport),tt.copy(T.scissor),bt=T.scissorTest}else G.copy(wt).multiplyScalar(mt).round(),tt.copy(Gt).multiplyScalar(mt).round(),bt=te;if(J!==0&&(Y=L),dt.bindFramebuffer(V.FRAMEBUFFER,Y)&&dt.drawBuffers(T,Y),dt.viewport(G),dt.scissor(tt),dt.setScissorTest(bt),Z){let gt=Ut.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,gt.__webglTexture,J)}else if(pt){let gt=z;for(let _t=0;_t<T.textures.length;_t++){let Ct=Ut.get(T.textures[_t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+_t,Ct.__webglTexture,J,gt)}}else if(T!==null&&J!==0){let gt=Ut.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,gt.__webglTexture,J)}O=-1};function ma(T){let z=Ut.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=Xt.textureFormatReadable(T.format),z.__typeReadable=Xt.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,J,Y,Z,pt,Tt,gt=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt]),Array.isArray(_t)&&(_t=_t[0]),_t){let Ct=dt.getBoundFramebuffer(V.READ_FRAMEBUFFER);dt.bindFramebuffer(V.READ_FRAMEBUFFER,_t);try{let Pt=T.textures[gt],Zt=Pt.format,Rt=Pt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+gt);let qt=ma(Pt);if(qt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Y&&J>=0&&J<=T.height-Z&&V.readPixels(z,J,Y,Z,lt.convert(Zt),lt.convert(Rt),pt)}finally{dt.bindFramebuffer(V.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,z,J,Y,Z,pt,Tt,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ut.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(z>=0&&z<=T.width-Y&&J>=0&&J<=T.height-Z){let Ct=dt.getBoundFramebuffer(V.READ_FRAMEBUFFER);dt.bindFramebuffer(V.READ_FRAMEBUFFER,_t);let Pt=T.textures[gt],Zt=Pt.format,Rt=Pt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+gt);let qt=ma(Pt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Me),V.bufferData(V.PIXEL_PACK_BUFFER,pt.byteLength,V.STREAM_READ),V.readPixels(z,J,Y,Z,lt.convert(Zt),lt.convert(Rt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(V.READ_FRAMEBUFFER,Ct);let pe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await jd(V,pe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Me),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,pt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Me),V.deleteSync(pe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(T.image.width*Y),pt=Math.floor(T.image.height*Y),Tt=z!==null?z.x:0,gt=z!==null?z.y:0;Ot.setTexture2D(T,0),dt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Tt,gt,Z,pt),dt.unbindTexture()},this.copyTextureToTexture=function(T,z,J=null,Y=null,Z=0,pt=0){let Tt,gt,_t,Ct,Pt,Zt,Rt,qt,Me,pe=T.isCompressedTexture?T.mipmaps[pt]:T.image;if(J!==null)Tt=J.max.x-J.min.x,gt=J.max.y-J.min.y,_t=J.isBox3?J.max.z-J.min.z:1,Ct=J.min.x,Pt=J.min.y,Zt=J.isBox3?J.min.z:0;else{let le=Math.pow(2,-Z);Tt=Math.floor(T.width*le),gt=Math.floor(T.height*le),T.isDataArrayTexture?_t=pe.depth:T.isData3DTexture?_t=Math.floor(pe.depth*le):_t=1,Ct=0,Pt=0,Zt=0}Y!==null?(Rt=Y.x,qt=Y.y,Me=Y.z):(Rt=0,qt=0,Me=0);let ue=lt.convert(z.format),ze=lt.convert(z.type),Et;z.isData3DTexture?(Ot.setTexture3D(z,0),Et=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ot.setTexture2DArray(z,0),Et=V.TEXTURE_2D_ARRAY):(Ot.setTexture2D(z,0),Et=V.TEXTURE_2D),dt.activeTexture(V.TEXTURE0),dt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),dt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),dt.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let fe=dt.getParameter(V.UNPACK_ROW_LENGTH),Kt=dt.getParameter(V.UNPACK_IMAGE_HEIGHT),Ui=dt.getParameter(V.UNPACK_SKIP_PIXELS),tn=dt.getParameter(V.UNPACK_SKIP_ROWS),Po=dt.getParameter(V.UNPACK_SKIP_IMAGES);dt.pixelStorei(V.UNPACK_ROW_LENGTH,pe.width),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pe.height),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ct),dt.pixelStorei(V.UNPACK_SKIP_ROWS,Pt),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,Zt);let as=T.isDataArrayTexture||T.isData3DTexture,Ds=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let le=Ut.get(T),en=Ut.get(z),ni=Ut.get(le.__renderTarget),Ce=Ut.get(en.__renderTarget);dt.bindFramebuffer(V.READ_FRAMEBUFFER,ni.__webglFramebuffer),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ze=0;Ze<_t;Ze++)as&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.get(T).__webglTexture,Z,Zt+Ze),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.get(z).__webglTexture,pt,Me+Ze)),V.blitFramebuffer(Ct,Pt,Ct+Tt,Pt+gt,Rt,qt,Rt+Tt,qt+gt,V.DEPTH_BUFFER_BIT,V.NEAREST);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||Ut.has(T)){let le=Ut.get(T),en=Ut.get(z);dt.bindFramebuffer(V.READ_FRAMEBUFFER,N),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,H);for(let ni=0;ni<_t;ni++)as?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,le.__webglTexture,Z,Zt+ni):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,le.__webglTexture,Z),Ds?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,en.__webglTexture,pt,Me+ni):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,en.__webglTexture,pt),Z!==0?V.blitFramebuffer(Ct,Pt,Ct+Tt,Pt+gt,Rt,qt,Rt+Tt,qt+gt,V.COLOR_BUFFER_BIT,V.NEAREST):Ds?V.copyTexSubImage3D(Et,pt,Rt,qt,Me+ni,Ct,Pt,Tt,gt):V.copyTexSubImage2D(Et,pt,Rt,qt,Ct,Pt,Tt,gt);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ds?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Et,pt,Rt,qt,Me,Tt,gt,_t,ue,ze,pe.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Et,pt,Rt,qt,Me,pe.width,pe.height,_t,ue,pe.data):V.texSubImage3D(Et,pt,Rt,qt,Me,Tt,gt,_t,ue,ze,pe):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,pt,Rt,qt,Tt,gt,ue,ze,pe.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,pt,Rt,qt,pe.width,pe.height,ue,pe.data):V.texSubImage2D(V.TEXTURE_2D,pt,Rt,qt,Tt,gt,ue,ze,pe);dt.pixelStorei(V.UNPACK_ROW_LENGTH,fe),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Kt),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,Ui),dt.pixelStorei(V.UNPACK_SKIP_ROWS,tn),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,Po),pt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Et),dt.unbindTexture()},this.initRenderTarget=function(T){Ut.get(T).__webglFramebuffer===void 0&&Ot.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ot.setTextureCube(T,0):T.isData3DTexture?Ot.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ot.setTexture2DArray(T,0):Ot.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){W=0,D=0,B=null,dt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Rn={};c0(Rn,{BROKEN:()=>Se,FREE:()=>Wp,HALF:()=>fi,HOLE:()=>Xi,HOLE_BOX:()=>Vc,KICK:()=>un,LEN:()=>ui,MU:()=>bs,RETRY:()=>Hc,RIDGE:()=>Ve,RULES:()=>kc,START:()=>$s,THICK:()=>ju,WATER:()=>yn,at:()=>Ie,bank:()=>qr,berm:()=>uo,clamp:()=>Gp,fbm:()=>Vp,feature:()=>Wr,floeAt:()=>Xr,floes:()=>Xn,hash:()=>Wn,inHole:()=>Qn,line:()=>Dn,names:()=>xM,noise:()=>co,project:()=>qi,rng:()=>$u,sDiff:()=>Te,setShore:()=>tf,smooth:()=>Ms});var kc=2,fi=4.6,lo=[[-161,-62],[-156,-36],[-149,-6],[-140,23],[-125,46],[-104,56],[-85,50],[-75,34],[-73,12],[-74,-12],[-73,-36],[-66,-57],[-65,-76],[-77,-90],[-95,-87],[-112,-82],[-131,-91],[-149,-86]];function Wn(i,t=0){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var kp=i=>i*i*(3-2*i);function co(i,t){let e=Math.floor(i),n=Math.floor(t),s=kp(i-e),r=kp(t-n),a=Wn(e,n),o=Wn(e+1,n),l=Wn(e,n+1),c=Wn(e+1,n+1);return a+(o-a)*s+(l-a)*r+(a-o-l+c)*s*r}var Vp=(i,t,e=4)=>{let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=s*co(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r},Gp=(i,t,e)=>i<t?t:i>e?e:i,Ms=(i,t,e)=>{let n=Gp((e-i)/(t-i),0,1);return n*n*(3-2*n)};function $u(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var hM=.5;function uM(){let i=lo.length,t=[];for(let h=0;h<i;h++){let f=lo[(h+i-1)%i],d=lo[h],m=lo[(h+1)%i],x=lo[(h+2)%i];for(let p=0;p<60;p++){let g=p/60,_=g*g,M=_*g;t.push([0,1].map(y=>.5*(2*d[y]+(m[y]-f[y])*g+(2*f[y]-5*d[y]+4*m[y]-x[y])*_+(3*d[y]-f[y]-3*m[y]+x[y])*M)))}}let e=[0];for(let h=0;h<t.length;h++){let f=t[h],d=t[(h+1)%t.length];e.push(e[h]+Math.hypot(d[0]-f[0],d[1]-f[1]))}let n=e[t.length],s=Math.round(n/hM),r=new Float32Array(s),a=new Float32Array(s),o=0;for(let h=0;h<s;h++){let f=h*n/s;for(;e[o+1]<f;)o++;let d=(f-e[o])/(e[o+1]-e[o]),m=t[o],x=t[(o+1)%t.length];r[h]=m[0]+(x[0]-m[0])*d,a[h]=m[1]+(x[1]-m[1])*d}for(let h=0;h<30;h++)for(let f of[r,a]){let d=f.slice();for(let m=0;m<s;m++)f[m]=d[m]*.5+.25*(d[(m+s-1)%s]+d[(m+1)%s])}let l=new Float32Array(s),c=new Float32Array(s),u=new Float32Array(s);for(let h=0;h<s;h++){let f=(h+s-1)%s,d=(h+1)%s,m=r[d]-r[f],x=a[d]-a[f],p=Math.hypot(m,x);l[h]=m/p,c[h]=x/p}for(let h=0;h<s;h++){let f=(h+s-2)%s,d=(h+2)%s;u[h]=(l[f]*c[d]-c[f]*l[d])/(4*n/s)}return{X:r,Z:a,TX:l,TZ:c,K:u,N:s,L:n,ds:n/s}}var Dn=uM(),ui=Dn.L;function qi(i,t,e=-1){let{X:n,Z:s,TX:r,TZ:a,N:o,ds:l}=Dn,c=0,u=1e18;if(e>=0)for(let m=-14;m<=14;m++){let x=(e+m+o)%o,p=(n[x]-i)**2+(s[x]-t)**2;p<u&&(u=p,c=x)}if(e<0||u>900){u=1e18;for(let m=0;m<o;m++){let x=(n[m]-i)**2+(s[m]-t)**2;x<u&&(u=x,c=m)}}let h=i-n[c],f=t-s[c],d=h*r[c]+f*a[c];return{i:c,s:c*l+d,d:h*-a[c]+f*r[c]}}function Ie(i,t=0){let{X:e,Z:n,TX:s,TZ:r,N:a,ds:o}=Dn,l=(i/o%a+a)%a,c=Math.floor(l),u=(c+1)%a,h=l-c,f=s[c]+(s[u]-s[c])*h,d=r[c]+(r[u]-r[c])*h;return{x:e[c]+(e[u]-e[c])*h-d*t,z:n[c]+(n[u]-n[c])*h+f*t,tx:f,tz:d}}var zc=(i,t)=>qi(i,t).s,$s=zc(-153.5,-26),Ve={s:zc(-142,18),ramp:3.4,len:2.7,ang:9.2*Math.PI/180,d:.2},Se={s0:zc(-73.2,17),s1:zc(-73.6,-8),out:3.2},un={s:Se.s1+21,len:2,ang:6.8*Math.PI/180,w:3.2,d:-.9},Hc=Se.s0-24,fM=(i,t)=>(i%t+t)%t,Te=(i,t)=>{let e=fM(i-t,ui);return e>ui/2?e-ui:e};function uo(i,t){let e=Math.abs(t)-4.6-.45,n=t>0?7:3;if(e<-.7||e>1.1)return 0;let s=.55+.9*co(i*.55,n)*(.55+.9*co(i*1.9,n+5)),r=Math.min(Te(i,Se.s0-1.5),Te(Se.s1+1.5,i)),a=r>-2?1-Ms(-2,0,r):1;return .155*s*a*Math.exp(-((e/(e<0?.2:.34))**2))}function Hp(i,t,e,n,s,r){if(i<0||i>e+.55||Math.abs(t)>s/2+r)return 0;let a=.55,o=u=>n*(u-a*(1-Math.exp(-u/a))),l=i<=e?o(i):o(e)*(1-(i-e)/.55),c=Math.abs(t)-s/2;return c>0&&(l*=1-c/r),Math.max(0,l)}var dM=Math.tan(Ve.ang),pM=Math.tan(un.ang);function Wr(i,t){let e=Te(i,Ve.s);if(e>-4&&e<2.4){let n=Hp(e+Ve.len,t-Ve.d+.22*Math.sin(e*1.3),Ve.len,dM,Ve.ramp,.34),s=Math.abs(t-Ve.d),r=e+.35+.3*Math.sin(t*1.7)+.16*Math.sin(t*4.1),o=.2*(Ms(Ve.ramp/2+.05,Ve.ramp/2+.5,s)*(1-Ms(4,4.5,Math.abs(t)-0))*(.75+.6*co(t*2.3+31,4)))*Math.exp(-((r/.42)**2));if(n>o)return{h:n,k:1};if(o>.004)return{h:o,k:2}}if(e=Te(i,un.s),e>-3&&e<1.2){let n=Hp(e+un.len,t-un.d,un.len,pM,un.w,.3);if(n>0)return{h:n,k:1}}return null}function mM(){let i=[],t=Se.s0,e=Te(Se.s1,t),n=4.6+Se.out,s=$u(41),r=(a,o)=>(Wn(a,o)-.5)*.8;for(let a=0;a<=26;a++){let o=a/26;i.push([t+r(a,1)*.5+.12*Math.sin(o*9),-n+2*n*o])}for(let a=1;a<46;a++){let o=a/46;i.push([t+e*o,n+r(a,2)*1.5])}for(let a=0;a<=26;a++){let o=a/26;i.push([t+e+r(a,3)*.5+.12*Math.sin(o*8),n-2*n*o])}for(let a=1;a<46;a++){let o=a/46;i.push([t+e*(1-o),-n+r(a,4)*1.5])}return i.map(([a,o])=>{let l=Ie(a,o);return[l.x,l.z]})}var Xi=mM(),An=Xi.reduce((i,t)=>[Math.min(i[0],t[0]),Math.min(i[1],t[1]),Math.max(i[2],t[0]),Math.max(i[3],t[1])],[1e9,1e9,-1e9,-1e9]),Vc=An;function Qn(i,t){if(i<An[0]||t<An[1]||i>An[2]||t>An[3])return!1;let e=!1;for(let n=0,s=Xi.length-1;n<Xi.length;s=n++){let r=Xi[n],a=Xi[s];r[1]>t!=a[1]>t&&i<(a[0]-r[0])*(t-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}function Ku(i,t,e,n){let s=[];for(let r=0;r<i.length;r++){let a=i[r],o=i[(r+1)%i.length],l=t*a[0]+e*a[1]-n,c=t*o[0]+e*o[1]-n;if(l<=0&&s.push(a),l<0&&c>0||l>0&&c<0){let u=l/(l-c);s.push([a[0]+(o[0]-a[0])*u,a[1]+(o[1]-a[1])*u])}}return s}var Wp=.024,ju=.085,yn=-.03;function gM(){let i=$u(77),t=Se.s0,e=Te(Se.s1,t),n=4.6+Se.out,s=[],r=(c,u)=>{let h=Math.min(c,e-c)/(e/2);return .92+.62*(1-Ms(0,.55,h))+.25*Ms(2.5,5,Math.abs(u))};for(let c=0;c<6e3;c++){let u=i()*e,h=(i()*2-1)*(n+.3),f=r(u,h)*(.8+.55*Wn(c,9)),d=!0;for(let m of s)if(Math.hypot(m[0]-u,m[1]-h)<(f+m[2])*.5){d=!1;break}d&&s.push([u,h,f])}let a=s.map(([c,u,h])=>{let f=Ie(t+c,u);return{x:f.x,z:f.z,s:c,d:u,k:h}}),o=[],l=new Set;return a.forEach((c,u)=>{let h=Math.abs(c.d)<4.199999999999999;if(!(Wn(u,21)>(h?.42:.26)||h&&c.k>.92||c.s<3||c.s>e-3)){for(let f of l)if(Math.hypot(a[f].s-c.s,a[f].d-c.d)<(h?2.3:1.7))return;l.add(u)}}),a.forEach((c,u)=>{if(l.has(u))return;let h=[[c.x-3,c.z-3],[c.x+3,c.z-3],[c.x+3,c.z+3],[c.x-3,c.z+3]];a.forEach((g,_)=>{if(u===_)return;let M=g.x-c.x,y=g.z-c.z,w=Math.hypot(M,y);if(w>5)return;M/=w,y/=w;let b=.045+.1*Wn(Math.min(u,_),Math.max(u,_));h=Ku(h,M,y,M*(c.x+g.x)/2+y*(c.z+g.z)/2-b)});for(let[g,_,M]of[[.1,0,-1],[e-.1,0,1],[e/2,n-.15,2],[e/2,-n+.15,-2]]){let y=Ie(t+g,_),w=Math.abs(M)===1?y.tx*M:-y.tz*Math.sign(M),b=Math.abs(M)===1?y.tz*M:y.tx*Math.sign(M);h=Ku(h,w,b,w*y.x+b*y.z)}if(!Qn(c.x,c.z)||h.length<3)return;for(let g=0;g<16;g++){let _=!0;for(let M=0;M<h.length&&_;M++){let y=h[M],w=h[(M+1)%h.length];for(let b of[0,.33,.66])if(!Qn(y[0]+(w[0]-y[0])*b,y[1]+(w[1]-y[1])*b)){_=!1;break}}if(_)break;if(g===15)return;h=h.map(M=>[c.x+(M[0]-c.x)*.955,c.z+(M[1]-c.z)*.955])}for(let g=0;g<3;g++){let _=i()*6.283,M=Math.cos(_),y=Math.sin(_),w=-1e9;for(let b of h)w=Math.max(w,M*b[0]+y*b[1]);h=Ku(h,M,y,w-.05-.12*i())}if(h.length<3)return;let f=0,d=0,m=0;if(h.forEach((g,_)=>{let M=h[(_+1)%h.length],y=g[0]*M[1]-M[0]*g[1];f+=y,d+=(g[0]+M[0])*y,m+=(g[1]+M[1])*y}),f/=2,Math.abs(f)<.16)return;d/=6*f,m/=6*f;let x=0,p=0;h.forEach(g=>{let _=Math.hypot(g[0]-d,g[1]-m);x+=_*_,p=Math.max(p,_)}),o.push({x:d,z:m,P:h.map(g=>[g[0]-d,g[1]-m]),A:Math.abs(f),R:p,r2:x/h.length*.5,y0:yn+Wp*(.8+.5*Wn(u,5)),t:[(Wn(u,6)-.5)*.03,(Wn(u,7)-.5)*.03],seed:Wn(u,8)})}),o}var Xn=gM(),ho=Math.ceil(An[2]-An[0])+2,Qu=Math.ceil(An[3]-An[1])+2,Xp=Array.from({length:ho*Qu},()=>[]);Xn.forEach((i,t)=>{for(let e=Math.floor(i.z-i.R-An[1]-.3);e<=i.z+i.R-An[1]+.3;e++)for(let n=Math.floor(i.x-i.R-An[0]-.3);n<=i.x+i.R-An[0]+.3;n++)n>=0&&e>=0&&n<ho&&e<Qu&&Xp[e*ho+n].push(t)});function Xr(i,t,e){let n=Math.floor(i-An[0]),s=Math.floor(t-An[1]);if(n<0||s<0||n>=ho||s>=Qu)return-1;for(let r of Xp[s*ho+n]){let a=Xn[r],o=e&&e[r],l=i-a.x-(o?o.dx:0),c=t-a.z-(o?o.dz:0);if(l*l+c*c>a.R*a.R)continue;let u=!0,h=a.P,f=0;for(let d=0;d<h.length;d++){let m=h[d],x=h[(d+1)%h.length],p=(x[0]-m[0])*(c-m[1])-(x[1]-m[1])*(l-m[0]);if(p!==0){if(f===0)f=Math.sign(p);else if(Math.sign(p)!==f){u=!1;break}}}if(u)return r}return-1}var Ju=null;function tf(i){Ju=i}function qr(i,t){let e=Ju?Ju(i,t):-99;return e<-1.2?0:.1*Ms(-1.2,.4,e)+Math.max(0,e)*.32+.16*Vp(i*.9,t*.9,2)*Ms(-.6,1.5,e)}var bs=[.36,.5,.56,.54,.62],xM=["saydam","beyaz","kar","par\xE7a","plaka"];var ef=(i,t,e,n,s,r,a,o,l)=>[[0,n+.03,t],[i,n+.035,t-.022],[-i,n+.035,t-.022],[i*.9,n+.045,-e],[-i*.9,n+.045,-e],[r,s,o],[-r,s,o],[r,s,a],[-r,s,a],[0,n,0],[0,n+.005,t*.55],[0,n+.005,-e*.55],[l+.02,n+.07,0],[-l-.02,n+.07,0]],Mn=[{id:"buggy",ad:"Buggy",kisa:"Buggy",kmh:47,tur:"Hafif ve dengeli",guc:[4,4,3,3],fiz:{m:3.4,I:[.085,.115,.05],r:.078,wb:.172,tw:.152,drop:-.0475,travel:.062,k:430,c:20,creb:34,bump:4200,fmax:33,vmax:17.2,iw:.0013,split:.42,steer0:.56,steer1:.235,counter:.8,drag:.026,mu:1,cap:[80,36],body:[[0,-.015,.285],[.115,-.01,.262],[-.115,-.01,.262],[.09,0,-.272],[-.09,0,-.272],[.125,.15,-.255],[-.125,.15,-.255],[.075,.135,.02],[-.075,.135,.02],[0,-.05,0],[0,-.045,.15],[0,-.045,-.15],[.17,.02,0],[-.17,.02,0]]},gor:{no:1,aks:0,hw:.034,golge:[.115,.235],anten:[.04,.062,-.15,.3],iz:.062,sus:{hx:.04,hy:-.018,ix:.034,iy:-.041,aw:.046,ah:.0075,ux:.038,uy:-.002,uhx:.042,uhy:.02,fx:.022,fy:-.018,fhx:.03,fr:.0036,tx:.046,ty:.043,tz:.885,bx:.084,bz:.93,yk:1,kamber:1.1}},kam:{uzak:1,yuk:1},ses:{perde:1,motor:1,disli:.8,aktar:1,tok:1,alt:.35}},{id:"arazi",ad:"Arazi 4x4",kisa:"Arazi 4x4",kmh:43,tur:"Kutu g\xF6vde, iri teker",guc:[3,3.5,4,4],fiz:{m:4.3,I:[.12,.15,.075],r:.089,wb:.158,tw:.15,drop:-.064,travel:.072,k:540,c:25,creb:42,bump:5200,fmax:41,vmax:14.8,iw:.0022,split:.5,steer0:.54,steer1:.25,counter:.8,drag:.031,mu:1.06,cap:[100,45],body:ef(.105,.262,.264,-.052,.15,.084,-.222,.044,.15)},gor:{no:2,aks:1,hw:.037,golge:[.118,.255],anten:[.06,.15,-.19,.24],iz:.068,sus:{hx:.03,fr:.0105,diff:[.052,.05,.056],ix:.046,iy:-.06,iz:.088,lx:.092,ly:-.008,aw:.011,ah:.011,ux:.03,uy:-.046,uz:.074,uhx:.034,uhy:.024,tx:.084,ty:.004,tz:.97,bx:.1,by:.006,bz:.985,yk:1.15}},kam:{uzak:1.1,yuk:1.16},ses:{perde:.8,motor:1,disli:1.3,aktar:1.2,tok:1.15,alt:.55}},{id:"canavar",ad:"Canavar kamyonet",kisa:"Canavar",kmh:41,tur:"Dev teker, yumu\u015Fak s\xFCspansiyon",guc:[2.5,3,4.5,5],fiz:{m:5.6,I:[.2,.245,.13],r:.108,wb:.178,tw:.182,drop:-.082,travel:.092,k:520,c:27,creb:46,bump:6e3,fmax:52,vmax:13.8,iw:.0048,split:.5,steer0:.5,steer1:.26,counter:.8,drag:.036,mu:1.1,cap:[130,58],body:ef(.112,.285,.29,-.048,.206,.086,-.058,.066,.182)},gor:{no:3,aks:1,hw:.052,golge:[.13,.285],anten:[.066,.158,-.05,.26],iz:.094,sus:{hx:.04,fr:.013,diff:[.064,.06,.068],ix:.048,iy:-.02,iz:.11,lx:.11,ly:-.01,aw:.013,ah:.013,ux:.034,uy:-.002,uz:.09,uhx:.044,uhy:.03,tx:.098,ty:.04,tz:.98,bx:.122,by:.008,bz:.99,yk:1.45}},kam:{uzak:1.26,yuk:1.34},ses:{perde:.66,motor:1.1,disli:1.5,aktar:1.3,tok:1.35,alt:.75}},{id:"ralli",ad:"Ralli",kisa:"Ralli",kmh:53,tur:"Al\xE7ak ve h\u0131zl\u0131, k\u0131r\u0131k buzda zor",guc:[5,4.5,2.5,1.5],fiz:{m:3,I:[.068,.096,.038],r:.06,wb:.166,tw:.146,drop:-.036,travel:.044,k:560,c:23,creb:36,bump:4200,fmax:34,vmax:19.6,iw:7e-4,split:.48,steer0:.54,steer1:.215,counter:.82,drag:.0215,mu:.97,cap:[72,32],body:ef(.128,.266,.262,-.032,.128,.09,-.15,.02,.146)},gor:{no:4,aks:0,hw:.028,golge:[.132,.262],anten:[.05,.104,-.12,.26],iz:.052,sus:{hx:.03,hy:-.012,ix:.07,iy:-.03,aw:.04,ah:.006,ux:.075,uy:.004,uhx:.032,uhy:.016,fx:.05,fy:-.014,fhx:.024,fr:.003,tx:.088,ty:.044,tz:.96,bx:.104,bz:.97,yk:.8,kamber:.9}},kam:{uzak:.96,yuk:.92},ses:{perde:1.16,motor:.95,disli:.7,aktar:.85,tok:.9,alt:.25}}],qp=["H\u0131z","\u0130vme","Tutu\u015F","Engebe"],js=[["Turuncu",[.8,.085,.022],[.86,.85,.8]],["Mavi",[.02,.16,.62],[.9,.9,.88]],["Sar\u0131",[.86,.52,.02],[.03,.03,.035]],["Ye\u015Fil",[.03,.42,.11],[.9,.88,.8]],["Beyaz",[.8,.81,.82],[.72,.05,.03]],["Mor",[.3,.04,.52],[.88,.8,.3]]];for(let i of Mn){let t=i.fiz,e=t.m*9.81/4,n=e/t.k;for(let s=0;s<20;s++){let r=t.k*n*(1+.9*(n/t.travel)**2)-e,a=t.k*(1+2.7*(n/t.travel)**2);n-=r/a}t.e0=n,t.h0=t.r-t.drop-n,i.ses.top=t.vmax}var Yp=i=>Mn.find(t=>t.id===i)||Mn[0];var{clamp:Qt,smooth:fo}=Rn,Qs=1/240,Zp=9.81,rf=Mn[0].fiz,vM=[-.82,-.45,0,.45,.82],sf=null;function jp(i){sf=i}var de={h:0,t:0,f:-1,mu:.4,rr:.012,nx:0,ny:1,nz:0};function Yr(i,t,e){let n=qi(i,t,e),s=0,r=-1,a=Wr(n.s,n.d);a&&(s=a.h,r=a.k===1?4:2);let o=uo(n.s,n.d);o>s&&(s=o,o>.012&&(r=2));let l=qr(i,t);return l>s&&(s=l,r=2),de.h=s,de.t=r,s}function Kp(i,t,e,n){de.f=-1,de.nx=0,de.nz=0,de.ny=1;let s=Yr(i,t,e);if(s<.02&&Qn(i,t)){let a=Xr(i,t,n);if(a<0)return de.h=-9,de.t=-2,de;let o=n[a],l=Xn[a];de.h=o.y+o.sx*(i-l.x-o.dx)+o.sz*(t-l.z-o.dz),de.t=3,de.f=a;let c=1/Math.hypot(o.sx,1,o.sz);return de.nx=-o.sx*c,de.ny=c,de.nz=-o.sz*c,de.mu=bs[3],de.rr=.03,de}let r=de.t;if(s>.004){let o=Yr(i+.035,t,e)-Yr(i-.035,t,e),l=Yr(i,t+.035,e)-Yr(i,t-.035,e),c=Qt(o/(2*.035),-1.2,1.2),u=Qt(l/(2*.035),-1.2,1.2),h=1/Math.hypot(c,1,u);de.nx=-c*h,de.ny=h,de.nz=-u*h,de.h=s}if(r>=0)de.t=r,de.mu=bs[r],de.rr=r===2?.16:.02;else{let a=sf?sf(i,t):[.5,0],o=a[0],l=a[1];de.t=l>.5?2:o>.5?1:0,de.mu=bs[0]+(bs[1]-bs[0])*o,de.mu+=(bs[2]-de.mu)*l,de.rr=.012+.055*l}return de}function Ss(i,t){let e=Yr(i,t,-1);return e<.02&&Qn(i,t)?yn:e}function Jp(){return Xn.map(i=>({y:i.y0,vy:0,sx:i.t[0],sz:i.t[1],wx:0,wz:0,dx:0,dz:0,vx:0,vz:0,sink:0,load:0,F:0,Mx:0,Mz:0,Hx:0,Hz:0,low:0}))}function $p(i,t,e){for(let n=0;n<i.length;n++){let s=i[n],r=Xn[n],a=r.A,o=30*a+5,l=o*r.r2*.62+.25,c=1-s.sink,u=.0022*Math.sin(e*1.3+r.seed*40)+.0016*Math.sin(e*2.1+r.seed*91),h=960*a*(.06+.94*c),f=h*r.r2*1.05,d=r.y0+u-.19*s.sink,m=(h*(d-s.y)-s.F)/o-s.vy*3.4;s.vy+=m*t,s.y+=s.vy*t,s.wx+=((-f*(s.sx-r.t[0])-s.Mx)/l-s.wx*3.6)*t,s.wz+=((-f*(s.sz-r.t[1])-s.Mz)/l-s.wz*3.6)*t,s.sx=Qt(s.sx+s.wx*t,-.55,.55),s.sz=Qt(s.sz+s.wz*t,-.55,.55),s.vx+=(s.Hx/(o*1.6)-s.vx*1.2-s.dx*1.1)*t,s.vz+=(s.Hz/(o*1.6)-s.vz*1.2-s.dz*1.1)*t,s.dx=Qt(s.dx+s.vx*t,-.1,.1),s.dz=Qt(s.dz+s.vz*t,-.1,.1),s.F>1?s.load=Math.min(1,s.load+t*6):s.load=Math.max(0,s.load-t*3),s.F>4&&s.low<yn+.006?s.sink=Math.min(1,s.sink+t/(.5+.34*Math.min(2.4,a))):s.sink=Math.max(0,s.sink-t/(s.load>.2?9:1.7)),s.F=s.Mx=s.Mz=s.Hx=s.Hz=0,s.low=9}}var Gc=class{constructor(t,e=rf){this.sim=t,this.C=e,this.kM=e.m/3.4,this.kI=[e.I[0]/.085,e.I[1]/.115,e.I[2]/.05],this.kW=e.iw/.0013,this.kB=e.m*e.r/(3.4*.078),this.p=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.R=new Float64Array(9),this.wh=[0,1,2,3].map(n=>({lx:n%2?-e.tw:e.tw,lz:n<2?e.wb:-e.wb,front:n<2,e:0,om:0,ang:0,on:!1,t:-1,N:0,slip:0,sx:0,sy:0,x:0,y:0,z:0,f:-1,air:0})),this.steer=0,this.sin=0,this.thr=0,this.brk=0,this.hb=0,this.hint=-1,this.s=0,this.d=0,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.land=0,this.hit=0,this.speed=0,this.beta=0,this.rpm=0,this.off=0}place(t,e=0,n=0){let s=this.C,r=Ie(t,e),a=Math.atan2(r.tx,r.tz);this.p=[r.x,s.h0,r.z],this.q=[0,Math.sin(a/2),0,Math.cos(a/2)],this.v=[r.tx*n,0,r.tz*n],this.w=[0,0,0];for(let l of this.wh)l.e=s.e0,l.om=n/s.r,l.on=!0,l.air=0;this.steer=0,this.hint=-1,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.off=0,this.land=0,this.hit=0,this.lastAir=0,this.sin=0,this.thr=0,this.rot();let o=qi(r.x,r.z);this.hint=o.i,this.s=o.s,this.d=o.d}rot(){let[t,e,n,s]=this.q,r=this.R;r[0]=1-2*(e*e+n*n),r[1]=2*(t*e-n*s),r[2]=2*(t*n+e*s),r[3]=2*(t*e+n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n-t*s),r[6]=2*(t*n-e*s),r[7]=2*(e*n+t*s),r[8]=1-2*(t*t+e*e)}step(t,e){let n=this.C,s=this.kM,r=this.kI,a=this.kW,o=this.kB,l=this.R,c=this.p,u=this.v,h=this.w,f=this.sim.fl,d=l[2],m=l[5],x=l[8],p=l[1],g=l[4],_=l[7],M=l[0],y=l[3],w=l[6],b=u[0]*d+u[1]*m+u[2]*x,v=u[0]*M+u[1]*y+u[2]*w,S=Math.hypot(u[0],u[2]);this.speed=S,this.vf=b;let R=1/Math.max(.2,Math.hypot(d,x)),A=(u[0]*d+u[2]*x)*R,P=(u[0]*x-u[2]*d)*R;this.beta=S>1.2?Math.atan2(P,Math.abs(A)):0;let I=Qt(t.steer,-1,1),L=Math.abs(I)>Math.abs(this.sin)||I*this.sin<0?7.5:10;this.sin+=Qt(I-this.sin,-L*e,L*e);let N=n.steer0+(n.steer1-n.steer0)*fo(1.5,13,Math.abs(b)),H=b>1.5&&this.on>1?Qt(this.beta*n.counter,-.42,.42)*fo(1.5,4,b):0,W=Qt(this.sin*N+H,-.66,.66);this.steer+=Qt(W-this.steer,-9*e,9*e);let D=Qt(t.throttle,0,1),B=Qt(t.brake,0,1),O=!1;this.wet&&(D=B=0);let F=!!t.hold;F?(D=0,B=1):B>0&&D===0&&b<.6&&(O=!0),this.thr+=Qt(D-this.thr,-9*e,6.5*e),this.brk=B,this.hb=t.hand?1:0;let G=0,tt=-n.m*Zp,bt=0,X=0,ot=0,at=0,Mt=0,mt=Math.cos(this.steer),Ft=Math.sin(this.steer),oe=n.drag*Math.hypot(u[0],u[1],u[2]);G-=oe*u[0],tt-=oe*u[1],bt-=oe*u[2];for(let it=0;it<4;it++){let K=this.wh[it],j=n.drop,Q=l[0]*K.lx+l[1]*j+l[2]*K.lz,ct=l[3]*K.lx+l[4]*j+l[5]*K.lz,ft=l[6]*K.lx+l[7]*j+l[8]*K.lz,U=c[0]+Q,$=c[1]+ct,st=c[2]+ft,lt=d,ht=m,ut=x;K.front&&(lt=d*mt+M*Ft,ht=m*mt+y*Ft,ut=x*mt+w*Ft);let At=-9,et=0,Lt=null,vt=null;for(let mn=0;mn<5;mn++){let Qe=vM[mn]*n.r,we=Kp(U+lt*Qe,st+ut*Qe,this.hint,f),Is=$+ht*Qe-Math.sqrt(n.r*n.r-Qe*Qe),mi=we.h-Is-(mn===2?0:we.t===3?.013:.007);mi>At&&(At=mi,et=Qe,vt=[we.nx,we.ny,we.nz,we.mu,we.rr,we.t,we.f,we.h])}let xt=K.e,Bt=Qt(At/Math.max(.45,g),0,n.travel),Re=Math.max(0,At/Math.max(.45,g)-n.travel);(At<=0||!vt||vt[7]<-5)&&(Bt=0,Re=0);let Cn=At>n.r*1.75;Cn&&(Re=Math.min(Re,.01)),K.e=Bt;let fa=Qt((Bt-xt)/e,-2.2,2.6),pn=0;Bt>0&&(pn=Math.max(0,n.k*Bt*(1+.9*(Bt/n.travel)**2)+(fa<0?n.creb:n.c)*fa+n.bump*Math.min(Re,.03))),K.N=pn,K.x=U+p*Bt,K.y=$+g*Bt,K.z=st+_*Bt;let vh=K.on;if(K.on=pn>0,K.f=-1,K.slip=0,pn>0){Mt++;let mn=vt[0],Qe=vt[1],we=vt[2],Is=et/n.r;if(et!==0){let fe=Is*.42;mn-=lt*fe,Qe-=ht*fe,we-=ut*fe;let Kt=1/Math.hypot(mn,Qe,we);mn*=Kt,Qe*=Kt,we*=Kt}pn=Math.min(pn,vt[5]===3?n.cap[1]:n.cap[0]);let mi=K.x+lt*et-p*n.r*.97-c[0],Ls=K.y+ht*et-g*n.r*.97-c[1],Ii=K.z+ut*et-_*n.r*.97-c[2],cr=u[0]+h[1]*Ii-h[2]*Ls,da=u[1]+h[2]*mi-h[0]*Ii,Li=u[2]+h[0]*Ls-h[1]*mi,Di=vt[6];Di>=0&&(cr-=f[Di].vx,Li-=f[Di].vz);let hr=lt*mn+ht*Qe+ut*we,Ni=lt-mn*hr,ss=ht-Qe*hr,rs=ut-we*hr,pa=1/Math.max(1e-6,Math.hypot(Ni,ss,rs));Ni*=pa,ss*=pa,rs*=pa;let ma=Qe*rs-we*ss,T=we*Ni-mn*rs,z=mn*ss-Qe*Ni,J=cr*Ni+da*ss+Li*rs,Y=cr*ma+da*T+Li*z,Z=K.om*n.r-J,pt=-Y,Tt=.5+.09*Math.abs(J),gt=.42+.15*Math.abs(J),_t=Z/Tt,Ct=pt/gt,Pt=Math.hypot(_t,Ct)+1e-6,Zt=Pt<1?1.5*Pt-.5*Pt*Pt*Pt:1-.24*(1-1/(1+(Pt-1)*.45)),Rt=vt[3]*n.mu,qt=Rt*pn*Zt/Pt,Me=qt*_t,pe=qt*Ct;Me-=vt[4]*pn*Qt(J*3,-1,1),vt[5]===2&&(pe-=.1*pn*Qt(Y,-1,1)),K.fx=Me,K.slip=Math.hypot(Z,pt),K.sx=Z,K.sy=pt,K.t=vt[5],K.f=Di,K.gx=K.x+lt*et-p*n.r,K.gy=vt[7],K.gz=K.z+ut*et-_*n.r;let ue=mn*pn+Ni*Me+ma*pe,ze=Qe*pn+ss*Me+T*pe,Et=we*pn+rs*Me+z*pe;if(G+=ue,tt+=ze,bt+=Et,X+=Ls*Et-Ii*ze,ot+=Ii*ue-mi*Et,at+=mi*ze-Ls*ue,Cn){let fe=Math.min(1,30*e);G-=n.m*b*d*fe/e*.35,bt-=n.m*b*x*fe/e*.35,this.hit=Math.max(this.hit,Math.abs(b)*.2)}if(Di>=0){let fe=f[Di],Kt=Xn[Di],Ui=K.gx-Kt.x-fe.dx,tn=K.gz-Kt.z-fe.dz;fe.F+=ze,fe.Mx+=ze*Ui,fe.Mz+=ze*tn,fe.Hx-=ue,fe.Hz-=Et,fe.low=Math.min(fe.low,vt[7])}!vh&&K.air>.16&&(this.land=Math.max(this.land,Qt(-u[1]*.4,.1,1))),K.air=0}else K.air+=e,K.fx=0,K.t=-1}let wt=this.wh,Gt=new Float64Array(4),te=0;for(let it of wt)te+=it.om;te*=.25,this.rpm=Math.abs(te)*n.r;for(let it=0;it<4;it++){let K=wt[it],j=(K.front?n.split:1-n.split)*.5,Q=K.om*n.r,ct=0;if(O)ct=-n.fmax*.55*B*j*n.r*Qt(1+Q/4.5,0,1);else if(this.thr>0){let $=1-fo(2.6+.1*Math.max(0,b),6.2+.1*Math.max(0,b),Q-Math.max(0,b));ct=n.fmax*this.thr*j*n.r*Qt(1-Q/n.vmax,-.3,1)*$}ct-=(22e-5*K.om+(this.thr===0&&!O?9e-4*Qt(K.om,-40,40):0))*a,ct+=(wt[it^1].om-K.om)*.0016*a;let ft=K.om+(ct-K.fx*n.r)/n.iw*e;Gt[it]=ct;let U=0;if(B>0&&!O&&(U=B*(K.front?.62:.48)),this.hb&&!K.front&&(U=Math.max(U,1.1)),F&&(U=1.3),this.wet&&(U=.02),U>0){let $=U*o/n.iw*e;ft=Math.abs(ft)<=$?0:ft-Math.sign(ft)*$}K.dom=(ft-K.om)/e,K.om=Qt(ft,-140,320),K.ang=(K.ang+K.om*e)%6.283185307}if(Mt===0){let it=0;for(let K of wt)it+=K.dom*n.iw;it=Qt(-it*1.5,-.9*r[0],.9*r[0]),X+=M*it,ot+=y*it,at+=w*it,this.airT+=e}else this.airT>.15&&!this.wet&&(this.lastAir=this.airT),this.airT=0;if(Mt<3&&!this.wet&&g>.25){let it=-y,K=m-Qt(u[1]/Math.max(3,S),-.35,.35)*.55,j=Mt===0?1:.8,Q=Qt(it*62*n.I[2],-3,3)*j,ct=Qt(K*30*n.I[0],-2.4,2.4)*(Mt===0?1:.3),ft=h[0]*d+h[1]*m+h[2]*x,U=h[0]*M+h[1]*y+h[2]*w,$=ft*.46*j*r[2],st=U*.42*(Mt===0?1:.35)*r[0];X+=d*(-Q-$)+M*(ct-st),ot+=m*(-Q-$)+y*(ct-st)-(Mt===0?h[1]*.16*r[1]:0),at+=x*(-Q-$)+w*(ct-st)}let Wt=0;for(let it of n.body){let K=l[0]*it[0]+l[1]*it[1]+l[2]*it[2],j=l[3]*it[0]+l[4]*it[1]+l[5]*it[2],Q=l[6]*it[0]+l[7]*it[1]+l[8]*it[2],ct=c[1]+j;if(ct>.75)continue;let ft=Kp(c[0]+K,c[2]+Q,this.hint,f),U=ft.h-ct;if(U<=0)continue;let $=u[0]+h[1]*Q-h[2]*j,st=u[1]+h[2]*K-h[0]*Q,lt=u[2]+h[0]*j-h[1]*K,ht,ut,At;if(U>.075&&(ft.t===3||ft.t<2)){let et=Math.hypot($,lt)+1e-4,Lt=Math.min(260,900*U+24*et)*s;ht=-$/et*Lt,At=-lt/et*Lt,ut=0,this.hit=Math.max(this.hit,et*.22)}else{let et=$*ft.nx+st*ft.ny+lt*ft.nz,Lt=Qt(2e3*U-40*et,0,ft.t===3?70:170)*s,vt=Math.hypot($,lt)+.05,xt=(ft.t===2?.45:.16)*Lt;ht=ft.nx*Lt-$/vt*xt,ut=ft.ny*Lt,At=ft.nz*Lt-lt/vt*xt,Lt>25*s&&(this.hit=Math.max(this.hit,Lt/(260*s)))}if(Wt++,G+=ht,tt+=ut,bt+=At,X+=j*At-Q*ut,ot+=Q*ht-K*At,at+=K*ut-j*ht,ft.f>=0){let et=f[ft.f],Lt=Xn[ft.f];et.F+=ut,et.Mx+=ut*(c[0]+K-Lt.x),et.Mz+=ut*(c[2]+Q-Lt.z),et.Hx-=ht,et.Hz-=At,et.low=Math.min(et.low,ft.h)}}if(this.on=Mt,this.rub=Wt,!this.wet&&c[1]<yn+.012&&Qn(c[0],c[2])&&(this.wet=!0,this.wetT=0,this.sim.event("splash",this)),this.wet){this.wetT+=e;let it=yn-.02-.42*fo(.9,2.8,this.wetT),K=it-c[1];tt+=n.m*Zp+(Qt(K*420,-50,75)-u[1]*16)*s,G-=u[0]*9*s,bt-=u[2]*9*s;let j=.55*fo(.3,1.6,this.wetT)*r[0];X+=M*j*.3,at+=w*j*.3,X-=h[0]*.16*r[0],ot-=h[1]*.1*r[1],at-=h[2]*.16*r[0],X+=-_*.22*r[0],at+=p*.22*r[0]}let Ne=Mt>1?1:.15;ot-=h[1]*.055*r[1]*Ne*(1+.1*S);let me=h[0]*d+h[1]*m+h[2]*x,$e=h[0]*M+h[1]*y+h[2]*w,ee=.03*r[2],je=.05*r[0]*Ne;X-=d*me*ee+M*$e*je,ot-=m*me*ee+y*$e*je,at-=x*me*ee+w*$e*je,u[0]+=G/n.m*e,u[1]+=tt/n.m*e,u[2]+=bt/n.m*e,c[0]+=u[0]*e,c[1]+=u[1]*e,c[2]+=u[2]*e;let _e=n.I,dn=X*M+ot*y+at*w,bn=X*p+ot*g+at*_,Sn=X*d+ot*m+at*x,V=h[0]*M+h[1]*y+h[2]*w,We=h[0]*p+h[1]*g+h[2]*_,he=h[0]*d+h[1]*m+h[2]*x;dn-=We*he*(_e[2]-_e[1]),bn-=he*V*(_e[0]-_e[2]),Sn-=V*We*(_e[1]-_e[0]),V=Qt(V+dn/_e[0]*e,-16,16),We=Qt(We+bn/_e[1]*e,-12,12),he=Qt(he+Sn/_e[2]*e,-18,18),h[0]=M*V+p*We+d*he,h[1]=y*V+g*We+m*he,h[2]=w*V+_*We+x*he;let Xt=this.q,dt=h[0]*e*.5,Ue=h[1]*e*.5,Ut=h[2]*e*.5,Ot=Xt[0],C=Xt[1],E=Xt[2],q=Xt[3];Xt[0]=Ot+dt*q+Ue*E-Ut*C,Xt[1]=C+Ue*q+Ut*Ot-dt*E,Xt[2]=E+Ut*q+dt*C-Ue*Ot,Xt[3]=q-dt*Ot-Ue*C-Ut*E;let rt=1/Math.hypot(Xt[0],Xt[1],Xt[2],Xt[3]);Xt[0]*=rt,Xt[1]*=rt,Xt[2]*=rt,Xt[3]*=rt,this.rot();let nt=qi(c[0],c[2],this.hint);this.hint=nt.i,this.s=nt.s,this.d=nt.d,this.land*=1-5*e,this.hit*=1-6*e,this.flip=this.R[4]<.3&&!this.wet?this.flip+e:0,this.off=Math.abs(this.d)>4.6+4.5?this.off+e:0}},Wc=class{constructor(t=rf){this.fl=Jp(),this.car=new Gc(this,t),this.t=0,this.acc=0,this.ev=[],this.reset()}setCar(t){this.car=new Gc(this,t),this.reset()}event(t,e){this.ev.push({k:t,t:this.t,s:this.car?this.car.s:0,d:this.car?this.car.d:0,why:this.why,x:e&&e.p?e.p[0]:0,z:e&&e.p?e.p[2]:0,v:e?e.speed:0})}reset(){this.fl=Jp(),this.car.place($s-3.2,0),this.lap=0,this.lapT=0,this.total=0,this.best=null,this.last=null,this.prog=-3.2,this.run=!1,this.pen=0,this.falls=0,this.maxV=0,this.jump=0,this.prevS=this.car.s,this.far=0}respawn(t,e=0){Te(t,Se.s0)>-1.5&&Te(t,Se.s1)<1.5&&(t=Hc,e=0),this.car.place(t,e);let n=Te(t,this.prevS);this.prog+=n,this.prevS=this.car.s}tick(t){let e=this.car,n=Qs;if(this.t+=n,this.pen>0){this.pen-=n,e.wet&&e.step({steer:0,throttle:0,brake:0},n),this.pen<=0&&(this.respawn(Hc,0),this.event("back",e)),$p(this.fl,n,this.t),this.run&&(this.lapT+=n,this.total+=n);return}e.step(this.run?t:{steer:t.steer,throttle:0,brake:0,hold:1},n),$p(this.fl,n,this.t),e.wet&&(this.pen=3,this.falls++,this.event("fall",e)),this.run&&(this.lapT+=n,this.total+=n),this.maxV=Math.max(this.maxV,e.speed);let s=Te(e.s,this.prevS);Math.abs(s)<6&&(this.prog+=s),this.prevS=e.s;let r=Math.floor(this.prog/ui)+1;r>this.lap&&this.prog>=0&&(this.lap>0?(this.last=this.lapT,(!this.best||this.last<this.best)&&(this.best=this.last),this.event("lap",e)):this.event("go",e),this.lap=r,this.lapT=this.lap===1?this.total:0,this.lap>1&&(this.lapT=0)),(e.flip>.95||e.off>2.2||e.p[1]<-3)&&(this.why=e.flip>.95?"ters":e.off>2.2?"dis":"alt",this.respawn(e.s,0),this.event("back",e)),e.lastAir&&(this.jump=e.lastAir,this.event("air",e),this.ev[this.ev.length-1].a=e.lastAir,e.lastAir=0)}update(t,e){this.acc+=Math.min(t,.1);let n=0;for(;this.acc>=Qs&&n<40;)this.tick(e),this.acc-=Qs,n++;return n}};function af(i={}){let t=i.skill??1,e=i.look??.52;return n=>{let s=Math.max(2,n.speed),r=1.6+s*e,a=n.s,o=0,l=Te(a+r,Ve.s);l>-16&&l<3&&(o=Ve.d);let c=Te(a+r,un.s);c>-14&&c<1&&(o=un.d);let u=Te(a,Se.s0),h=Te(a,Se.s1),f=r,d=99;i.serit!=null?u>-48&&h<1&&(o=i.serit,d=(i.vkirik??11)+4*Qt((-u-10)/20,0,1)):u>-18&&h<0&&(f=u>-3?1.1+s*.22:r,o=yM(a+f,n.C.tw));let m=Ie(a+f,o),x=m.x-n.p[0],p=m.z-n.p[2],g=n.R,_=x*g[0]+p*g[6],M=x*g[2]+p*g[8],y=Math.atan2(_,M),w=30;for(let v=2;v<34;v+=2){let S=Ie(a+v),R=qi(S.x,S.z).i,A=Math.abs(Dn.K[R])+1e-4;w=Math.min(w,Math.sqrt(3.5*t/A+2*2.6*t*Math.max(0,v-2)))}w=Math.min(w,d);let b=w-n.speed;return{steer:Qt(y*2.6-n.w[1]*.1,-1,1),throttle:b>0?Qt(.35+b*.5,0,1):0,brake:b<-1.2?Qt(-b*.25,0,1):0}}}var nf={};function _M(i=rf.tw){let t=Math.round(i*1e3);if(nf[t])return nf[t];let e=.25,n=.1,s=Se.s0-2,r=Math.ceil((Te(Se.s1,Se.s0)+4)/e),a=69,o=[],l=[],c=d=>(d-34)*n;for(let d=0;d<r;d++){let m=new Float64Array(a);for(let x=0;x<a;x++){let p=0;for(let g of[-i-.038,-i+.022,i-.022,i+.038]){let _=Ie(s+d*e,c(x)+g);Qn(_.x,_.z)&&Xr(_.x,_.z)<0&&p++}m[x]=p*p*.5+Math.abs(c(x))*.01}o.push(m)}let u=o[r-1].slice();for(let d=r-2;d>=0;d--){let m=new Float64Array(a),x=new Int16Array(a);for(let p=0;p<a;p++){let g=1e9,_=p;for(let M=-1;M<=1;M++){let y=p+M;if(y<0||y>=a)continue;let w=u[y]+Math.abs(M)*.22;w<g&&(g=w,_=y)}m[p]=o[d][p]+g,x[p]=_}l[d]=x,u=m}let h=0;for(let d=0;d<a;d++)u[d]<u[h]&&(h=d);let f=[c(h)];for(let d=0;d<r-1;d++)h=l[d][h],f.push(c(h));return nf[t]={s0:s,ds:e,d:f}}function yM(i,t){let e=_M(t),n=Qt(Te(i,e.s0)/e.ds,0,e.d.length-1.001),s=Math.floor(n);return e.d[s]+(e.d[s+1]-e.d[s])*(n-s)}var ws=[[-6,[.8,.85,.93]],[0,[.86,.89,.94]],[8,[.76,.83,.95]],[20,[.54,.69,.93]],[35,[.35,.54,.87]],[60,[.2,.37,.72]],[90,[.145,.285,.61]]],hf=i=>{let t=String(+(+i).toFixed(5));return/[.e]/.test(t)?t:t+"."},Zr=i=>`vec3(${i.map(hf).join(",")})`,Qp=265*Math.PI/180,of=10*Math.PI/180,lf=new k(Math.sin(Qp)*Math.cos(of),Math.sin(of),-Math.cos(Qp)*Math.cos(of));function MM(i){let t=0;for(;t<ws.length-2&&i>ws[t+1][0];)t++;let[e,n]=ws[t],[s,r]=ws[t+1],a=Math.min(1,Math.max(0,(i-e)/(s-e)));return n.map((o,l)=>o+(r[l]-o)*a)}var cf=(()=>{let i=[.17,.235,.345],t=[.2,.235,.31],e=[];for(let r of[[0,1],[1,0],[0,-1]]){let a=[0,0,0],o=0;for(let l=0;l<60;l++)for(let c=0;c<40;c++){let u=(l+.5)/30-1,h=(c+.5)/40*6.283,f=Math.sqrt(1-u*u),d=u*r[1]+Math.cos(h)*f*r[0];if(d<=0)continue;let m=Math.asin(u)*57.2958,x=u<0?i:m<17?t:MM(m);for(let p=0;p<3;p++)a[p]+=x[p]*d;o+=d}e.push(a.map(l=>l/o))}let n=[1.3,1.165,1.07],s=[1.2,1.1,1.04];return[e[0].map((r,a)=>r*n[a]),e[1].map((r,a)=>r*n[a]),e[2].map((r,a)=>r*s[a])]})(),Oe=`
#ifndef BUZ_ORTAK
#define BUZ_ORTAK
const vec3 SUN = ${Zr([lf.x,lf.y,lf.z])};
vec3 skyCol(vec3 d){
  float e = degrees(asin(clamp(d.y, -1., 1.))); vec3 c = ${Zr(ws[0][1])};
  ${ws.slice(1).map(([i,t],e)=>`c = mix(c, ${Zr(t)}, clamp((e-(${hf(ws[e][0])}))/${hf(i-ws[e][0])}, 0., 1.));`).join(`
  `)}
  float s = max(dot(d, SUN), 0.); c += vec3(.34,.20,.07)*pow(s, 9.)*.55 + vec3(.5,.36,.2)*pow(s, 60.)*.35;
  return c;
}
const vec3 AMB_UP = ${Zr(cf[0])}, AMB_SD = ${Zr(cf[1])}, AMB_DN = ${Zr(cf[2])};
vec3 amb(vec3 n){ vec3 c = n.y > 0. ? mix(AMB_SD, AMB_UP, n.y*(.55+.45*n.y)) : mix(AMB_SD, AMB_DN, -n.y); return c + vec3(.045,.028,.012)*max(n.x, 0.); }
vec3 haze(vec3 c, float d){ float k = 1.-exp(-d/7800.); return mix(c, vec3(.52,.64,.86), k); }
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
#endif
`;var Yi={total:1,got:0,cb:null},Xc=null;function tm(i){Yi.got+=i,Yi.cb&&Yi.cb(Math.min(1,Yi.got/Yi.total),Yi.got)}var bM=typeof window<"u"&&window.BUZ_V?"?v="+window.BUZ_V:"";async function em(i){let t=await fetch(i+bM);if(!t.ok)throw new Error(i+" "+t.status);if(!t.body){let o=new Uint8Array(await t.arrayBuffer());return tm(o.length),o}let e=t.body.getReader(),n=[],s=0;for(;;){let{done:o,value:l}=await e.read();if(o)break;n.push(l),s+=l.length,tm(l.length)}let r=new Uint8Array(s),a=0;for(let o of n)r.set(o,a),a+=o.length;return r}async function nm(){let i=JSON.parse(new TextDecoder().decode(await em("veri.json")));Xc={};for(let t of i)Xc[t.n]=t}function SM(i){let t=atob(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return n}async function qc(i){let t=Xc&&Xc[i];if(!t)return em(i);let e=SM(t.d);return t.d=null,t.z&&(e=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())),e}async function tr(i,t){let e=await qc(i);return new t(e.buffer,e.byteOffset,e.byteLength/t.BYTES_PER_ELEMENT)}async function Yc(i){return qc(i)}async function uf(i){return JSON.parse(new TextDecoder().decode(await qc(i)))}async function er(i,t={}){let e=await qc(i),n=i.endsWith(".png")?"image/png":i.endsWith(".webp")?"image/webp":"image/jpeg",s=new Blob([e],{type:n}),r;try{r=await createImageBitmap(s,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{r=await createImageBitmap(s)}let a=new on(r);return a.flipY=!1,a.wrapS=t.clampS?Pn:zs,a.wrapT=t.clamp?Pn:zs,a.generateMipmaps=t.mip!==!1,a.minFilter=t.mip===!1?Fe:In,a.magFilter=Fe,a.anisotropy=t.aniso??8,a.colorSpace=Ln,a.needsUpdate=!0,a}function ff(i,t,e,n,s,r={}){let a=new Vi(i,t,e,n,s);return a.minFilter=r.near?be:Fe,a.magFilter=r.near?be:Fe,a.generateMipmaps=!1,a.wrapS=a.wrapT=Pn,a.colorSpace=Ln,a.needsUpdate=!0,a}var Le={C:[-80,10],ny:null,sd:null,shore:null};function im(i,t,e){Le.ny=i,Le.sd=t,Le.shore=e;let n=e.length/2;Le.n=n;let s=new Map;for(let r=0;r<n;r++){let a=e[r*2]/50,o=e[r*2+1]/50;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let u=(Math.floor(a/16)+l)*4096+Math.floor(o/16)+c;s.has(u)||s.set(u,[]),s.get(u).push(r)}}Le.g=s}function sm(i,t){let n=(i-Le.C[0])/4+199.5,s=(t-Le.C[1])/4+199.5,r=Math.max(0,Math.min(398,Math.floor(n))),a=Math.max(0,Math.min(398,Math.floor(s))),o=Math.min(1,Math.max(0,n-r)),l=Math.min(1,Math.max(0,s-a)),c=Le.ny,u=a*400+r;return((c[u]*(1-o)+c[u+1]*o)*(1-l)+(c[u+400]*(1-o)+c[u+400+1]*o)*l)/65535*740-40}function rm(i,t){let n=(i-Le.C[0])/4+199.5,s=(t-Le.C[1])/4+199.5;if(n<0||s<0||n>400-1.01||s>400-1.01)return 60;let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a,c=Le.sd,u=a*400+r;return((c[u]*(1-o)+c[u+1]*o)*(1-l)+(c[u+400]*(1-o)+c[u+400+1]*o)*l)/2}function di(i,t){let e=rm(i,t);if(Math.abs(e)>7)return e;let n=Le.g.get(Math.floor(i/16)*4096+Math.floor(t/16));if(!n)return e;let s=Le.shore,r=Le.n,a=1e18,o=1;for(let c of n){let u=(c+1)%r,h=s[c*2]/50,f=s[c*2+1]/50,d=s[u*2]/50-h,m=s[u*2+1]/50-f,x=((i-h)*d+(t-f)*m)/(d*d+m*m+1e-9);x=x<0?0:x>1?1:x;let p=i-h-x*d,g=t-f-x*m,_=p*p+g*g;_<a&&(a=_,o=d*g-m*p)}let l=Math.sqrt(a);return(o>0?-1:1)*l*Le.sgn}Le.sgn=1;function am(){Le.sgn=1;let i=Le.shore;for(let t=0;t<Le.n;t+=7)for(let[e,n]of[[2.5,0],[-2.5,0],[0,2.5],[0,-2.5]]){let s=i[t*2]/50+e,r=i[t*2+1]/50+n,a=rm(s,r);if(!(Math.abs(a)<1.2||Math.abs(a)>5)){Math.sign(di(s,r))!==Math.sign(a)&&(Le.sgn=-1);return}}}var Ri={x0:-210,z0:-150,w:224,h:256,nx:448,nz:512,a:null};function po(i,t){let e=Ri,n=(i-e.x0)/e.w*e.nx-.5,s=(t-e.z0)/e.h*e.nz-.5;if(n<0||s<0||n>e.nx-1.01||s>e.nz-1.01)return wM;let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a,c=e.a,u=(a*e.nx+r)*4,h=e.nx*4;for(let m=0;m<2;m++)Kr[m]=((c[u+m]*(1-o)+c[u+4+m]*o)*(1-l)+(c[u+h+m]*(1-o)+c[u+h+4+m]*o)*l)/255;let f=(Kr[0]-.4)/.22,d=(Kr[1]-.4)/.2;return Kr[0]=f<0?0:f>1?1:f*f*(3-2*f),Kr[1]=d<0?0:d>1?1:d*d*(3-2*d),Kr}var Kr=[0,0],wM=[.5,0];var{fbm:mo,noise:om,hash:df,smooth:Jr,clamp:Gw,rng:gf}=Rn,xf=0,nn=1,Zi={value:0},go={type:En,msaa:4},$r=i=>(i.layers.enable(nn),i),Zc=57.29578;function um(){let i=new ie({side:cn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }",fragmentShader:Oe+"varying vec3 vD; void main(){ vec3 d = normalize(vD); d.y = max(d.y, -.02); gl_FragColor = vec4(skyCol(d), 1.); }"}),t=$r(new $t(new Ya(100,48,32),i));return t.frustumCulled=!1,t.renderOrder=-10,t}function fm(i,t,e,n,s,r=1){let{nc:a,nr:o,C:l}=e,c=[],u=[];for(let b=0;b<=a;b+=r)c.push(b);for(let b=0;b<o;b+=r)u.push(b);u[u.length-1]!==o-1&&u.push(o-1);let h=c.length,f=u.length,d=new Float32Array(h*f*3),m=new Float32Array(h*f*2),x=new Uint32Array((h-1)*(f-1)*6),p=0,g=0,_=0;for(let b of c)for(let v of u){let S=b%a*o+v,R=Math.exp(i[S]/65535*(Math.log(7300)-Math.log(300))+Math.log(300)),A=t[S]/65535*1960-260,P=b/a*2*Math.PI;d[p++]=l[0]+Math.sin(P)*R,d[p++]=A,d[p++]=l[1]-Math.cos(P)*R,m[g++]=.5+b/a,m[g++]=(37-Math.atan2(A-1,R)*Zc)/40}for(let b=0;b<h-1;b++)for(let v=0;v<f-1;v++){let S=b*f+v,R=S+f;x[_++]=S,x[_++]=S+1,x[_++]=R,x[_++]=R,x[_++]=S+1,x[_++]=R+1}let M=new ve;M.setAttribute("position",new Ht(d,3)),M.setAttribute("uv",new Ht(m,2)),M.setIndex(new Ht(x,1));let y=new ie({side:Ee,transparent:!0,uniforms:{t:{value:n},tSD:{value:s},C:{value:new k(l[0],1,l[1])}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Oe+`uniform sampler2D t, tSD; uniform vec3 C; varying vec3 vP;
    void main(){ vec3 d = vP-C; vec2 su = (vP.xz-C.xz)/1600.+.5; if (su.x > 0. && su.y > 0. && su.x < 1. && su.y < 1. && texture2D(tSD, su).r < .492) discard; float r = length(d.xz); vec2 uv = vec2(.5+atan(d.x, -d.z)/6.2831853, (37.-degrees(atan(d.y, r)))/40.);
      vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= floor(dx.x+.5); dy.x -= floor(dy.x+.5); vec4 c = textureGrad(t, uv, dx, dy); if (c.a < .03) discard;
      vec3 q = c.rgb*c.rgb*2.4*vec3(1.15,1.09,1.03); float lm = max(q.r, max(q.g, q.b)); q *= .62+.38*smoothstep(.02, .30, lm); q = haze(q, r); q = mix(q, vec3(.50,.62,.84), .16*exp(-max(d.y, 0.)/60.)*smoothstep(500., 2600., r)); gl_FragColor = vec4(q, c.a); }`}),w=$r(new $t(M,y));return w.frustumCulled=!1,w}var dm=`
uniform sampler2D tB, tN; varying vec3 vP; varying vec3 vN; varying vec2 vA;
vec3 tri(sampler2D t, vec3 p, vec3 n){ vec3 w = pow(abs(n), vec3(5.)); w /= w.x+w.y+w.z; return texture2D(t, p.zy).rgb*w.x + texture2D(t, p.xz).rgb*w.y + texture2D(t, p.xy).rgb*w.z; }
vec4 ground(vec3 p, vec3 n0, float ao, float wood, float dist){
  float nr = clamp(1.-dist/38., 0., 1.);
  vec3 a = tri(tB, p*.043, n0), b = tri(tB, p*.23, n0), h = tri(tN, p*.31, n0), h2 = tri(tN, p*1.7, n0);
  vec3 n = normalize(n0 + vec3(h.r-.5, 0., h.g-.5)*.85 + vec3(h2.r-.5, 0., h2.g-.5)*.55*nr);
  float s = n0.y*.62+n.y*.38 + (a.r-.5)*.75 + (b.r-.5)*.36; float snow = smoothstep(.60, .74, s);
  float band = tri(tB, vec3(p.x*.05, p.y*.62, p.z*.05), n0).r; vec3 rock = mix(vec3(.23,.205,.185), vec3(.47,.425,.365), smoothstep(.34, .66, b.r*.5+band*.5)); rock *= .62+.72*b.g*mix(1., h2.b*1.3, nr);
  vec3 sn = vec3(.865,.878,.90)*(.97+.05*(h.b-.5)); vec3 alb = mix(rock, sn, snow);
  float g = smoothstep(.62, .80, tri(tB, p*.9, n0).g)*wood*(1.-nr*.2); alb = mix(alb, vec3(.12,.105,.085), g*.55);
  float cav = mix(1., .72+.5*h.b, 1.-snow*.55); vec3 c = alb*amb(mix(n, n0, snow*.45))*ao*cav; c += snow*AMB_UP*.045*(1.-ao);
  return vec4(c, snow);
}`;function pm(i,t={}){return new ie({side:t.side??wi,uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"attribute vec2 aux; varying vec3 vP; varying vec3 vN; varying vec2 vA; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vA = aux; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+dm+"void main(){ float d = length(vP-cameraPosition); vec4 c = ground(vP, normalize(vN), vA.x, vA.y, d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"})}function mf(i,t,e){let n=new ve;return n.setAttribute("position",new Ht(i,3)),n.setAttribute("aux",new Ht(e,2)),n.setIndex(new Ht(t,1)),n.computeVertexNormals(),n}function Kc(i,t,e){if(e<-1.5)return-.6;let n=qr(i,t)-(e<-.9?.05:0);if(e<5)return n;let s=sm(i,t)+.55*(mo(i*.23,t*.23,3)-.5)*Jr(5,14,e),r=Jr(5,17,e);return n*(1-r)+Math.max(s,.9)*r}var lm=(i,t,e)=>Jr(4,11,e)*(.55+.45*mo(i*.05,t*.05,2));function mm(i,t,e=!1){let n=new He,s=t.C,r=pm(i),a=e?360:720,o=e?96:150,l=P=>{let I=(P*Zc%360+360)%360*2,L=Math.floor(I)%720,N=I-Math.floor(I);return t.rn[L]*(1-N)+t.rn[(L+1)%720]*N+10},c=new Float32Array((a+1)*o*3),u=new Float32Array((a+1)*o*2),h=[],f=new Uint8Array((a+1)*o);for(let P=0;P<=a;P++){let I=P%a/a*2*Math.PI,L=l(I),N=Math.sin(I),H=-Math.cos(I);for(let W=0;W<o;W++){let D=50*Math.pow(L/50,W/(o-1)),B=s[0]+N*D,O=s[1]+H*D,F=di(B,O),G=P*o+W;c[G*3]=B,c[G*3+1]=Kc(B,O,F)-(F<22?.55:0),c[G*3+2]=O;let tt=lm(B,O,F);u[G*2]=1-.52*tt,u[G*2+1]=tt,f[G]=F>7?1:0}}for(let P=0;P<a;P++)for(let I=0;I<o-1;I++){let L=P*o+I,N=L+o;(f[L]||f[L+1]||f[N]||f[N+1])&&h.push(L,N,L+1,N,N+1,L+1)}n.add($r(new $t(mf(c,new Uint32Array(h),u),r)));let d=Le.shore,m=Le.n,x=[],p=0,g=(P,I)=>{let L=qi(P,I);return Math.hypot(P-Dn.X[L.i],I-Dn.Z[L.i])},_=[];for(let P=0;P<m;P++)_.push([d[P*2]/50,d[P*2+1]/50]);for(let P=0;P<m;P++){let I=_[P],L=_[(P+1)%m],N=Math.hypot(L[0]-I[0],L[1]-I[1]),H=g(I[0],I[1])<45?e?.55:.32:e?5:3.4;if(H>N)p+=N,p>=H&&(x.push(I),p=0);else for(let W=0;W<1;W+=H/N)x.push([I[0]+(L[0]-I[0])*W,I[1]+(L[1]-I[1])*W])}let M=x.length,y=[-1.5,-1.1,-.8,-.5,-.25,0,.25,.5,.8,1.15,1.5,1.9,2.4,3,3.7,4.5,5.5,6.8,8.4,10.5,13,16.5,21],w=y.length,b=new Float32Array((M+1)*w*3),v=new Float32Array((M+1)*w*2),S=[],R=x.map((P,I)=>{let L=0,N=0;for(let W of[3,9]){let D=x[(I+M-W)%M],B=x[(I+W)%M];L+=B[1]-D[1],N+=-(B[0]-D[0])}let H=Math.hypot(L,N);return[L/H,N/H]});{let P=R[0],I=x[0];if(di(I[0]+P[0]*3,I[1]+P[1]*3)<0)for(let L of R)L[0]=-L[0],L[1]=-L[1]}for(let P=0;P<=M;P++){let I=x[P%M],L=R[P%M];for(let N=0;N<w;N++){let H=y[N],W=I[0]+L[0]*H,D=I[1]+L[1]*H,B=di(W,D),O=P*w+N;b[O*3]=W,b[O*3+1]=Kc(W,D,B)+(N===0?-.3:0),b[O*3+2]=D;let F=lm(W,D,B);v[O*2]=1-.46*F,v[O*2+1]=F*.8}}for(let P=0;P<M;P++)for(let I=0;I<w-1;I++){let L=P*w+I,N=L+w;S.push(L,L+1,N,N,L+1,N+1)}let A=mf(b,new Uint32Array(S),v);if(A.attributes.normal.array[1]<0){let P=A.index.array;for(let I=0;I<P.length;I+=3){let L=P[I];P[I]=P[I+1],P[I+1]=L}A.computeVertexNormals()}return n.add($r(new $t(A,r))),n.userData.mat=r,n}function pf(i,t=4,e=.5){let n=new Xa(1,t*3),s=n.attributes.position,r=gf(i),a=[];for(let u=0;u<9;u++){let h=r()*6.283,f=r()*1.7-.8,d=Math.sqrt(Math.max(0,1-f*f));a.push([Math.cos(h)*d,f,Math.sin(h)*d,.52+.34*r()])}let o=.8+r()*.5,l=.62+r()*.35,c=.75+r()*.5;for(let u=0;u<s.count;u++){let h=s.getX(u),f=s.getY(u),d=s.getZ(u),m=1;for(let g of a){let _=h*g[0]+f*g[1]+d*g[2];_>g[3]&&(m=Math.min(m,1+(g[3]/_-1)*(e+.45)))}let x=mo(h*1.7+i,d*1.7+f*2.1,3)-.5,p=mo(h*6+f*5+i,d*6-f*4,3)-.5;m*=1+x*.3+p*.085,s.setXYZ(u,h*m*o,f*m*l,d*m*c)}return n.deleteAttribute("uv"),n.computeVertexNormals(),n}function gm(i,t=!1){let e=new He,n=[1,2,3,4,5].map(M=>pf(M*13,t?3:4,M%2?.5:.35)),s=n.map(()=>[]),r=gf(5),a=[],o=t?[1,2,3,4,5].map(M=>pf(M*13,2,M%2?.5:.35)):null,l=t?[1,2,3,4,5].map(M=>pf(M*13,1,M%2?.5:.35)):null,c=n.map(()=>[]),u=n.map(()=>[]),h=new ie({uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"varying vec3 vP; varying vec3 vN; varying vec2 vA; varying float vH; void main(){ vec4 w = modelMatrix*instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*normal); vec3 c = (instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vH = w.y; vA = vec2(1., 0.); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+dm+"varying float vH; void main(){ float d = length(vP-cameraPosition); vec3 n = normalize(vN); float ao = mix(.62, 1., smoothstep(-.1, .9, vH))*(.72+.28*smoothstep(-.7, .6, n.y)); vec4 c = ground(vP, normalize(n+vec3(0., .10, 0.)), ao, 0., d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"}),f=(M,y,w,b=.3,v=null)=>{let S=di(M,y),R=v??Math.max(0,Kc(M,y,S));(!t||w>=1.5?s:w>=.6?c:u)[Math.floor(r()*5)].push([M,R+w*(.35-b),y,w,r()*6.283,(r()-.5)*.35]),w>.3&&a.push([M,y,w*.86])},d=Le.shore,m=Le.n;for(let M=0;M<m;M++){let y=d[M*2]/50,w=d[M*2+1]/50;if(Math.abs(y+150)>60||Math.abs(w)>190){r()<.1&&f(y+(r()-.5)*6,w+(r()-.5)*6,.6+2.2*r()**2);continue}let b=mo(w*.045,3.7,2);if(r()<.12+.75*Jr(.48,.66,b)){let v=1+Math.floor(r()*3*Jr(.45,.7,b));for(let S=0;S<v;S++){let R=r()*6.283,A=r()*2.6,P=y+Math.cos(R)*A-1.2,I=w+Math.sin(R)*A;di(P,I)>-.6&&f(P,I,.16+1.25*r()**3.2,.22)}}}for(let[M,y,w,b]of[[-147,57,6.4,1.2],[-152,66,7.8,3.2],[-146.5,71,5.2,1],[-143.6,63.5,3.6,.5],[-155,53,5.6,2.6],[-150,79,5.4,1.6],[-160,61,8.6,5.4],[-142.5,76,2.6,.3],[-145,50.5,2.7,.4],[-158,74,7.2,4.6]])f(M,y,w,.22,b);let x=new re,p=new an,g=new $n,_=(M,y,w=!0)=>y.forEach((b,v)=>{if(!b.length)return;let S=new ds(M[v],h,b.length);b.forEach((R,A)=>{g.set(R[5],R[4],R[5]*.7),p.setFromEuler(g),x.compose(new k(R[0],R[1],R[2]),p,new k(R[3],R[3],R[3])),S.setMatrixAt(A,x)}),S.frustumCulled=!1,e.add(w?$r(S):S)});return _(n,s),t&&(_(o,c),_(l,u,!1)),e.userData.circ=a,e}function TM(i,t=21){let e=gf(i),n=()=>{let u=0;for(let h=0;h<6;h++)u+=e();return(u-3)*1.41},s=(u,h)=>u+(h-u)*e(),r=[],a=t*s(.118,.15),o=t*s(.035,.08),l=o,c=s(0,6.28);for(;l<t*.985;){let u=(l-o)/(t-o),h=u<.75?6:u<.92?5:4,f=a*(1-u)**.8*(.9+.1*Math.sin(u*21+i))*Math.min(1,.72+u*2.2)+.16;for(let d=0;d<h;d++)r.push([l+n()*.05,c+d*6.283/h+n()*.16,f*s(.74,1.14),-24+20*u+58*Math.max(0,u-.62)**1.15/.33+n()*5,n()*9,Math.floor(e()*3),u]);if(u<.9)for(let d=0;d<3;d++)r.push([l+s(.1,.3),s(0,6.28),f*s(.42,.72),-16+20*u+n()*8,n()*12,Math.floor(e()*3),u]);c+=.55+s(0,.5),l+=(.5-.24*u)*s(.85,1.15)*Math.sqrt(t/21)}return{B:r,H:t}}function cm(i,t=!1){let{B:e,H:n}=TM(i),s=[],r=[],a=[],o=[],l=(f,d,m,x,p,g,_,M,y,w)=>{let b=s.length/3;s.push(...f,...d,...m,...x),r.push(p,g,_,g,_,M,p,M),a.push(y,w,w,y),o.push(b,b+1,b+2,b,b+2,b+3)};for(let[f,d,m,x,p,g,_]of e){let M=x/Zc,y=p/Zc,w=[Math.cos(d)*Math.cos(M),Math.sin(M),Math.sin(d)*Math.cos(M)],b=[-Math.sin(d),0,Math.cos(d)],v=[b[1]*w[2]-b[2]*w[1],b[2]*w[0]-b[0]*w[2],b[0]*w[1]-b[1]*w[0]],S=v[1]<0?-1:1,R=b.map((G,tt)=>G*Math.cos(y)+v[tt]*S*Math.sin(y)),A=v.map((G,tt)=>G*S*Math.cos(y)-b[tt]*Math.sin(y)),P=(G,tt,bt)=>[0,1,2].map(X=>(X===1?f:0)+(w[X]*G+R[X]*tt+A[X]*bt)*m),I=g/3,L=1/3,N=G=>.05*0-.1*G**1.5+.2*Math.max(0,G-.62)**1.4,H=G=>-.3*Math.abs(G)**1.55,W=.5+.28*_,D=.92+.14*_,B=t?[-.02,.52,1.06]:[-.02,.34,.7,1.06],O=t?[-.54,0,.54]:[-.54,-.27,0,.27,.54],F=G=>W+(D-W)*Jr(.05,.8,G);for(let G=0;G<B.length-1;G++)for(let tt=0;tt<O.length-1;tt++){let bt=B[G],X=B[G+1],ot=O[tt],at=O[tt+1],Mt=(bt+.02)/1.08,mt=(X+.02)/1.08,Ft=(ot+.54)/1.08,oe=(at+.54)/1.08,wt=s.length/3;s.push(...P(bt,ot,N(Math.max(0,bt))+H(ot)),...P(X,ot,N(X)+H(ot)),...P(X,at,N(X)+H(at)),...P(bt,at,N(Math.max(0,bt))+H(at))),r.push(I+L*Mt,.5*(1-Ft),I+L*mt,.5*(1-Ft),I+L*mt,.5*(1-oe),I+L*Mt,.5*(1-oe)),a.push(F(bt),F(X),F(X),F(bt)),o.push(wt,wt+1,wt+2,wt,wt+2,wt+3)}l(P(-.02,0,-.4),P(1.06,0,-.4),P(1.06,0,.14),P(-.02,0,.14),I,.75,I+L,.5,W*.92,D*.95);for(let[G,tt]of _>.8||t?[[.5,.9]]:[[.34,1],[.66,.82]])l(P(G,-.54*tt,-.4*tt+N(G)),P(G,.54*tt,-.4*tt+N(G)),P(G,.54*tt,.14*tt+N(G)),P(G,-.54*tt,.14*tt+N(G)),I,1,I+L,.75,F(G)*.95,F(G)*.95)}let c=7;[0,.06,.2,.5,.8,1].forEach((f,d)=>{let m=(n*.0105+.05)*(1-f*.985)**.9*(d?1:1.35);for(let x=0;x<=c;x++){let p=x/c*6.283;s.push(Math.cos(p)*m,f*n*.99-(d?0:.6),Math.sin(p)*m),r.push(-1,-1),a.push(.55)}if(d)for(let x=0;x<c;x++){let p=(d-1)*(c+1)+x+(s.length/3-(d+1)*(c+1)),g=p+c+1;o.push(p,g,p+1,p+1,g,g+1)}});let h=new ve;return h.setAttribute("position",new Ht(new Float32Array(s),3)),h.setAttribute("uv",new Ht(new Float32Array(r),2)),h.setAttribute("sh",new Ht(new Float32Array(a),1)),h.setIndex(new Ht(new Uint32Array(o),1)),h.userData.H=n,h}var hm=`uniform sampler2D t; varying vec2 vU; varying float vS; varying vec3 vP;
vec4 leaf(){ if (vU.x < -.5) return vec4(vec3(.085,.062,.050)*amb(vec3(1.,.1,0.))*1.1*vS, 1.); vec4 c = texture2D(t, vU); float w = max(fwidth(c.a), .06); c.a = clamp((c.a-.42)/w+.5, 0., 1.); vec3 q = c.rgb*c.rgb; float sn = smoothstep(.10, .34, q.g); q *= mix(.60, .92, sn); return vec4(q*vS, c.a); }`;function xm(i,t,e,n,s=!1){let r=[21,34,55,89],a=r.map(D=>cm(D)),o=s?r.map(D=>cm(D,!0)):a,l=s?22:34,c=21,u=e.length/3,h=a.map(()=>[]),f=[],d=new re,m=new an,x=new k(0,1,0),p=(D,B)=>{let O=1e9;for(let F=0;F<Dn.N;F+=8)O=Math.min(O,Math.hypot(D-Dn.X[F],B-Dn.Z[F]));return O};for(let D=0;D<u;D++){let B=e[D*3]/30-1e3,O=e[D*3+1]/30-1e3,F=e[D*3+2]/1e3,G=di(B,O),tt=Kc(B,O,G)-.25,bt=df(D,3),X=Math.floor(df(D,4)*4),ot=p(B,O),at=[B,tt,O,F,bt*6.283,X,.86+.26*df(D,6)];ot<l&&h[X].push(at),f.push([...at,ot])}let g=new He,_="attribute float sh; attribute float tint; varying vec2 vU; varying float vS; varying vec3 vP; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh*tint; gl_Position = projectionMatrix*viewMatrix*w; }",M=new ie({side:Ee,alphaToCoverage:!0,uniforms:{t:{value:t}},vertexShader:_,fragmentShader:Oe+hm+"void main(){ vec4 c = leaf(); if (c.a < .02) discard; gl_FragColor = vec4(haze(c.rgb, length(vP-cameraPosition)), c.a); }"});h.forEach((D,B)=>{if(!D.length)return;let O=o[B].clone(),F=new ds(O,M,D.length),G=new Float32Array(D.length);D.forEach((tt,bt)=>{m.setFromAxisAngle(x,tt[4]);let X=tt[3]/c;d.compose(new k(tt[0],tt[1],tt[2]),m,new k(X*1.06,X,X*1.06)),F.setMatrixAt(bt,d),G[bt]=tt[6]}),O.setAttribute("tint",new ln(G,1)),F.frustumCulled=!1,g.add(F)});let y=4,w=256,b=768,v=new qe(w*16,b,{type:go.type,generateMipmaps:!0,minFilter:In,samples:s?0:go.msaa,anisotropy:4}),S=c*w/b,R=new Nr(-S/2,S/2,c*1,-0,-50,50),A=new us,P=new ie({side:Ee,transparent:!0,depthWrite:!0,uniforms:{t:{value:t}},vertexShader:"attribute float sh; varying vec2 vU; varying float vS; varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+hm+"void main(){ vec4 c = leaf(); if (c.a < .5) discard; gl_FragColor = vec4(c.rgb, 1.); }"}),I=i.getRenderTarget(),L=i.autoClear,N=new ae;i.getClearColor(N);let H=i.getClearAlpha();i.setRenderTarget(v),i.setClearColor(0,0),i.autoClear=!1,v.scissorTest=!0,v.scissor.set(0,0,w*16,b),i.clear();for(let D=0;D<4;D++)for(let B=0;B<y;B++){let O=new $t(a[D],P),F=Math.min(1,S/2/3.35);O.scale.set(1,1,1),O.rotation.y=B/y*6.283,A.add(O),R.left=-S/2,R.right=S/2,R.updateProjectionMatrix(),v.viewport.set((D*y+B)*w,0,w,b),v.scissor.set((D*y+B)*w,0,w,b),i.setRenderTarget(v),i.render(A,R),A.remove(O)}v.scissorTest=!1,v.viewport.set(0,0,w*16,b),i.setRenderTarget(I),i.autoClear=L,i.setClearColor(N,H);let W=(D,B)=>{let O=new hi,F=new Float32Array(D.length*4),G=new Float32Array(D.length*3);O.setAttribute("position",new Ht(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),O.setIndex([0,1,2,0,2,3]),D.forEach((X,ot)=>{F.set([X[0],X[1],X[2],X[3]],ot*4),G.set([X[5],X[4],X[6]],ot*3)}),O.setAttribute("a",new ln(F,4)),O.setAttribute("b",new ln(G,3)),O.instanceCount=D.length;let tt=new ie({alphaToCoverage:!0,side:Ee,uniforms:{t:{value:v.texture}},vertexShader:`attribute vec4 a; attribute vec3 b; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec3 c = a.xyz; vec2 d = normalize(cameraPosition.xz-c.xz); vec3 r = vec3(d.y, 0., -d.x); vec3 p = c + r*position.x*a.w*${(w/b*1.06).toFixed(4)} + vec3(0., position.y*a.w, 0.); float an = atan(d.x, d.y)+b.y; float k = mod(floor(an/6.2831853*4.+.5), 4.); vU = vec2((b.x*4.+k+position.x+.5)/16., position.y); vP = p; vT = b.z; vK = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:Oe+"uniform sampler2D t; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec4 c = texture2D(t, vU); if (c.a < .10) discard; vec3 q = c.rgb/c.a*vT*mix(.72, 1.06, smoothstep(0., .75, vK)); float w = max(fwidth(c.a), .08); float al = clamp((c.a-.38)/w+.5, 0., 1.); if (al < .02) discard; gl_FragColor = vec4(haze(q, length(vP-cameraPosition)), al); }"}),bt=new $t(O,tt);return bt.frustumCulled=!1,bt.layers.set(B),bt};return g.add(W(f.filter(D=>D[7]>=l),xf)),g.add(W(f,nn)),g.userData={near:h.reduce((D,B)=>D+B.length,0),far:f.length,rt:v},g}function vm(i,t=!1){let e=[-1.05,-.72,-.46,-.26,-.1,.04,.2,.4,.65,.95,1.4],n=Math.round(ui/(t?.4:.22)),s=e.length,r=new Float32Array((n+1)*s*2*3),a=new Float32Array((n+1)*s*2*2),o=[];for(let h of[0,1])for(let f=0;f<=n;f++){let d=f/n*ui;for(let m=0;m<s;m++){let x=e[m],p=(h?1:-1)*(4.6+.45+x),g=Ie(d,p),_=uo(d,p),M=(h*(n+1)+f)*s+m,y=di(g.x,g.z),w=qr(g.x,g.z);r[M*3]=g.x,r[M*3+1]=_+(_>.012?(om(g.x*5,g.z*5)-.4)*.034+(om(g.x*13,g.z*13)-.5)*.016:-.02)-(w>_?.12:0)+(m===0||m===s-1?-.03:0),r[M*3+2]=g.z,a[M*2]=.93}}for(let h of[0,1])for(let f=0;f<n;f++)for(let d=0;d<s-1;d++){let m=(h*(n+1)+f)*s+d,x=m+s;r[m*3+1]<-.015&&r[m*3+4]<-.015&&r[x*3+1]<-.015&&r[x*3+4]<-.015||(h?o.push(m,x,m+1,x,x+1,m+1):o.push(m,m+1,x,x,m+1,x+1))}let l=mf(r,new Uint32Array(o),a),c=l.attributes.normal.array,u=0;for(let h=1;h<c.length;h+=3)u+=c[h];if(u<0){let h=l.index.array;for(let f=0;f<h.length;f+=3){let d=h[f];h[f]=h[f+1],h[f+1]=d}l.computeVertexNormals()}return $r(new $t(l,pm(i)))}var{hash:vf,noise:_m,fbm:qw,rng:Jc,smooth:Yw,clamp:Zw}=Rn;var _f=`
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
`,yf=`
uniform vec4 uCarA[4]; uniform vec4 uCarB[4]; uniform vec4 uCarC[4]; uniform int uCars;   // A: x,z,y\xFCkseklik,g\xFC\xE7  B: ileri x,z, teker lekesi  C: g\xF6vde yar\u0131 en ve boy, teker yar\u0131 iz ve dingil
float carShade(vec2 p){ float s = 1.; for (int i = 0; i < 4; i++){ if (i >= uCars) break; vec4 a = uCarA[i], b = uCarB[i], c = uCarC[i]; vec2 d = p-a.xy; if (dot(d, d) > 1.6) continue; vec2 l = vec2(dot(d, vec2(b.y, -b.x)), dot(d, b.xy)); float h = max(a.z, 0.); float so = .055+h*.55;
    vec2 q = abs(l)-c.xy; float e = length(max(q, 0.))+min(max(q.x, q.y), 0.); float k = 1.-smoothstep(-so*1.1, so*1.5, e); float r = .72*k; vec2 w = abs(l)-c.zw; float t = exp(-dot(w, w)/(b.z+h*.05)); r = max(r, t*.86); s *= 1.-r*a.w/(1.+h*5.); } return s; }`;function bm(i,t){let e=new Lr([[-1400,-1400],[1400,-1400],[1400,1400],[-1400,1400]].map(o=>new St(o[0],-o[1])));e.holes.push(new Gs(Xi.map(o=>new St(o[0],-o[1]))));let n=new qa(e);n.rotateX(-Math.PI/2);let s=new ie({uniforms:{...t,tA:{value:i.A},tB:{value:i.B},tN:{value:i.N},tBed:{value:i.bed},tMap:{value:i.map},uMap:{value:new jt(Ri.x0,Ri.z0,Ri.w,Ri.h)},uStart:{value:new jt}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+_f+yf+`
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
}`}),r=new $t(n,s);r.frustumCulled=!1;let a=Ie($s);return s.uniforms.uStart.value.set(a.x,a.z,a.tx,a.tz),r}function Sm(i,t){let e=Vc,n=new Gi(e[2]-e[0]+1,e[3]-e[1]+1);n.rotateX(-Math.PI/2),n.translate((e[0]+e[2])/2,yn,(e[1]+e[3])/2);let s=new ie({uniforms:{...t,tN:{value:i.N},tB:{value:i.B},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new jt(0,0,-99,0))}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+_f+yf+wm+"varying vec3 vP; void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 c = water(vP, Vv/dist, dist); gl_FragColor = vec4(haze(c, dist), 1.); }"}),r=new $t(n,s);return r.renderOrder=1,r}var wm=`
uniform sampler2D tN, tB; uniform float uT; uniform vec4 uRing[6];
vec2 waves(vec2 p){ vec2 a = texture2D(tN, p*.21+uT*vec2(.013,.007)).rg+texture2D(tN, p*.34-uT*vec2(.009,.015)).rg-1.; vec2 b = texture2D(tN, p*1.3+uT*vec2(-.03,.024)).rg-.5; vec2 s = a*.030+b*.018;
  for (int i = 0; i < 6; i++){ vec4 r = uRing[i]; float t = uT-r.z; if (t < 0. || t > 3.5) continue; vec2 d = p-r.xy; float l = length(d)+1e-3, e = l-t*1.15; s += d/l*sin(e*22.)*exp(-e*e*9.)*r.w*exp(-t*1.1)*.22; } return s; }
vec3 water(vec3 p, vec3 V, float dist){ vec2 s = waves(p.xz); vec3 n = normalize(vec3(-s.x, 1., -s.y)); float ct = max(dot(n, V), .02); float F = .022+.978*pow(1.-ct, 5.); vec3 R = mirror(p, s, .010, V, dist); float c = texture2D(tB, p.xz*.09).r; vec3 body = mix(vec3(.0042,.0165,.0210), vec3(.010,.036,.042), c); return body*(1.-F)+R*F*mix(.72, 1., carShade(p.xz)); }`;function Em(i,t){let e=[],n=[],s=[],r=[],a=Xn.length;Xn.forEach((m,x)=>{let p=m.P,g=p.length,_=e.length/3,M=0;for(let S=0;S<g;S++){let R=p[S],A=p[(S+1)%g];M+=R[0]*A[1]-A[0]*R[1]}let y=M>0?p.slice().reverse():p,w=[];for(let S=0;S<g;S++){let R=y[S],A=y[(S+1)%g],P=Math.hypot(A[0]-R[0],A[1]-R[1]),I=Math.max(1,Math.round(P/.13));for(let L=0;L<I;L++){let N=L/I,H=R[0]+(A[0]-R[0])*N,W=R[1]+(A[1]-R[1])*N,D=L?(vf(x*97+S*13,L)-.75)*.05:-.012,B=(A[1]-R[1])/P,O=-(A[0]-R[0])/P;w.push([H+B*D*-1,W+O*D*-1])}}let b=w.length,v=(S,R,A,P,I)=>{for(let L=0;L<b;L++){let N=w[L],H=Math.hypot(N[0],N[1]),W=Math.max(.2,1-A/H)*S;e.push(N[0]*W,R-(I===1?vf(x*31+L,5)*.006:0),N[1]*W),n.push(N[0]/H*P[0],P[1],N[1]/H*P[0]),s.push(x,I)}};e.push(0,0,0),n.push(0,1,0),s.push(x,0),v(1,0,.1,[0,1],0),v(1,-.001,.032,[.12,.99],.35),v(1,-.011,.006,[.75,.66],1),v(1,-.03,0,[1,.1],1),v(.965,-ju,0,[.9,-.4],1);for(let S=0;S<b;S++){let R=(S+1)%b;r.push(_,_+1+R,_+1+S);for(let A=0;A<4;A++){let P=_+1+A*b,I=P+b;r.push(P+S,P+R,I+S,I+S,P+R,I+R)}}});let o=new ve;o.setAttribute("position",new Ht(new Float32Array(e),3)),o.setAttribute("normal",new Ht(new Float32Array(n),3)),o.setAttribute("a",new Ht(new Float32Array(s),2)),o.setIndex(new Ht(new Uint32Array(r),1));let l=new Float32Array(a*2*4),c=new Vi(l,2,a,Tn,wn);c.minFilter=c.magFilter=be,c.needsUpdate=!0;let u=m=>new ie({side:Ee,uniforms:{...t,tN:{value:i.N},tB:{value:i.B},tS:{value:c},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new jt(0,0,-99,0))}},vertexShader:"attribute vec2 a; uniform sampler2D tS; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; void main(){ int i = int(a.x+.5); vec4 s = texelFetch(tS, ivec2(0, i), 0), c = texelFetch(tS, ivec2(1, i), 0); vec3 p = position; vec3 w = vec3(c.x+p.x, s.x+p.y+s.y*p.x+s.z*p.z, c.y+p.z); vP = w; vN = normalize(normal+vec3(-s.y, 0., -s.z)*normal.y); vL = p; vE = a.y; vI = a.x; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }",fragmentShader:Oe+(m?`#define YANSIMA
uniform sampler2D tN, tB;
`:_f+yf+wm)+`varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; uniform mat4 viewMatrix2, projMatrix2;
void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 V = Vv/dist, n = normalize(vN); vec2 q = vL.xz+vec2(vI*1.37, vI*.71); vec3 b = texture2D(tB, q*.42).rgb, b2 = texture2D(tB, q*1.9).rgb; vec3 h = texture2D(tN, q*1.1).rgb; float r = fract(vI*.6180339);
  float dust = smoothstep(.36, .62, b.r+(r-.5)*.34+(b2.g-.5)*.22); vec3 fr = vec3(.40,.465,.51)*(.72+.6*b2.g)+b2.b*.25, sn = vec3(.86,.875,.90)*(.93+.12*h.b); vec3 top = mix(fr, sn, dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.38*(1.-vE));
  float wet = smoothstep(.018, -.002, vP.y-(${yn.toFixed(3)})); vec3 side = mix(vec3(.24,.42,.47), vec3(.50,.66,.70), smoothstep(-.06, -.006, vL.y))*(.75+.5*b2.r); vec3 alb = mix(top, side, smoothstep(.45, .95, vE)); alb = mix(alb, alb*vec3(.42,.52,.56), wet*.85);
  vec3 c = alb*amb(nn); c += vec3(.010,.034,.040)*smoothstep(.4, 1., vE);
#ifdef YANSIMA
  if (vP.y < ${yn.toFixed(3)}) discard; gl_FragColor = vec4(haze(c, dist), 1.);
#else
  c *= mix(.30, 1., carShade(vP.xz)); float ct = max(dot(n, V), .02); float F = fresnel(ct, mix(.55, .12, wet))*mix(1.-dust*.9, 1., wet)*(1.-.6*smoothstep(.4, 1., vE)); c = mix(c, mirror(vP, (h.rg-.5)*.05, mix(.10, .02, wet), V, dist), F);
  gl_FragDepth = gl_FragCoord.z; float wy = ${yn.toFixed(3)};
  if (vP.y < wy){ float k = (cameraPosition.y-wy)/max(cameraPosition.y-vP.y, 1e-4); vec3 pw = cameraPosition+(vP-cameraPosition)*k; float path = length(vP-pw); vec3 W = water(pw, V, dist); vec2 s = waves(pw.xz); float cw = max(dot(normalize(vec3(-s.x, 1., -s.y)), V), .02), Fw = .022+.978*pow(1.-cw, 5.); vec3 inn = c*exp(-path*vec3(9., 4.2, 3.6)); c = W+inn*(1.-Fw); vec4 cp = projectionMatrix*viewMatrix*vec4(mix(pw, cameraPosition, .0006), 1.); gl_FragDepth = cp.z/cp.w*.5+.5; }
  gl_FragColor = vec4(haze(c, dist), 1.);
#endif
}`.replace("uniform mat4 viewMatrix2, projMatrix2;","uniform mat4 projectionMatrix;")}),h=new He,f=new $t(o,u(!1)),d=new $t(o,u(!0));return f.renderOrder=2,f.layers.set(xf),d.layers.set(nn),f.frustumCulled=d.frustumCulled=!1,h.add(f,d),h.userData.update=(m,x,p)=>{for(let g=0;g<a;g++){let _=m[g],M=Xn[g],y=g*8;l[y]=_.y,l[y+1]=_.sx,l[y+2]=_.sz,l[y+3]=_.sink,l[y+4]=M.x+_.dx,l[y+5]=M.z+_.dz}c.needsUpdate=!0,f.material.uniforms.uT.value=x,p&&(f.material.uniforms.uRing.value=p)},h}function Tm(){let i=Xi,t=[],e=[],n=[],s=i.length,r=0;for(let c=0;c<s;c++){let u=i[c],h=i[(c+1)%s];r+=u[0]*h[1]-h[0]*u[1]}for(let c=0;c<=s;c++){let u=i[c%s],h=i[(c+1)%s],f=i[(c+s-1)%s],d=h[1]-f[1],m=-(h[0]-f[0]),x=Math.hypot(d,m)*Math.sign(r);d/=x,m/=x;for(let[p,g]of[[.001,.05],[-.006,0],[-.05,0],[-.22,.02]])t.push(u[0]+d*g,p,u[1]+m*g),e.push(-d,p>0?1.5:.15,-m)}for(let c=0;c<s;c++)for(let u=0;u<3;u++){let h=c*4+u,f=h+4;n.push(h,f,h+1,h+1,f,f+1)}let a=new ve;a.setAttribute("position",new Ht(new Float32Array(t),3)),a.setAttribute("normal",new Ht(new Float32Array(e),3)),a.setIndex(n);let o=new ie({side:Ee,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Oe+"varying vec3 vP; varying vec3 vN; void main(){ float k = smoothstep(-.10, .0, vP.y); vec3 a = mix(vec3(.10,.26,.30), vec3(.52,.66,.70), k)*(.8+.4*h12(floor(vP.xz*22.))); vec3 c = a*amb(normalize(vN)); gl_FragColor = vec4(haze(c, length(vP-cameraPosition)), 1.); }"}),l=new $t(a,o);return l.layers.enable(nn),l}var ym=`
uniform sampler2D tB, tN; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK;
vec3 block(vec3 p, vec3 l, vec3 n, float k, vec3 V, float ao){ vec3 b = texture2D(tB, l.xz*.9+l.y*.6+k*3.1).rgb, h = texture2D(tN, l.xz*1.6+l.y*1.1+k).rgb; vec3 nn = normalize(n+(h.rgb-.5)*vec3(.5,.2,.5)); float up = smoothstep(.45, .85, nn.y+(b.r-.5)*.8);
  vec3 ice = mix(vec3(.15,.33,.38), vec3(.46,.62,.68), smoothstep(.35, .68, b.r))*(.8+.5*b.g); ice += b.b*.25; float fr = pow(1.-max(dot(nn, V), 0.), 3.); vec3 c = mix(ice, vec3(.86,.875,.90)*(.93+.1*h.b), up)*amb(nn)*ao; c += (1.-up)*vec3(.006,.030,.036); c = mix(c, amb(reflect(-V, nn))*1.05, fr*.42*(1.-up*.8)); return c; }`;function Am(i){let t=new He,e={tB:{value:i.B},tN:{value:i.N},uMirror:Zi},n=new ie({side:Ee,uniforms:e,vertexShader:"attribute float e; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; varying float vE; void main(){ vP = position; vN = normal; vL = position; vK = 0.; vE = e; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Oe+ym+`uniform float uMirror; varying float vE; void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d, n = normalize(vN); if (n.y < 0.) n = -n; vec3 c;
      if (vE > .5){ vec3 b = texture2D(tB, vP.xz*.42).rgb, b2 = texture2D(tB, vP.xz*1.9).rgb, h = texture2D(tN, vP.xz*.9).rgb; float s = texture2D(tB, vP.xz*.13+.2).r; float dust = smoothstep(.52, .66, s+(b.r-.5)*.6); vec3 fr = vec3(.36,.43,.47)*(.62+.8*b2.g)+b2.b*.3; vec3 a = mix(fr, vec3(.86,.875,.90), dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.35); c = a*amb(nn); float F = .02+.42*pow(1.-max(dot(n, V), 0.), 4.); c = mix(c, skyCol(reflect(-V, n))*.62, F*(1.-dust)); }
      else c = block(vP, vP, n, 0., V, mix(.5, 1., smoothstep(-.02, .22, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }`}),s=d=>{let p=[],g=[],_=[],M=d.ramp||d.w,y=d.len,w=(D,B)=>{let O=_m(D*6+d.s,B*5)-.5;return b(d.s-y+D,d.d+B)},b=(D,B)=>Ie(D,B),v=(D,B)=>(_m(D*3.1+B,B*7.7)-.5)*.22,S=[],R=[];for(let D=0;D<=22;D++)for(let B=0;B<=22;B++){let O=B/22,F=D/22-.5,G=O*y,tt=F*M*.985;B===22&&(G+=v(F*5,1)*.5-.02),D===0&&(tt+=Math.abs(v(O*6,3))*.5),D===22&&(tt-=Math.abs(v(O*6,5))*.5);let bt=Wr(d.s-y+Math.min(G,y-.002),d.d+tt),X=bt?bt.h:0,ot=b(d.s-y+G,d.d+tt);p.push(ot.x,X+.002,ot.z),g.push(1)}for(let D=0;D<22;D++)for(let B=0;B<22;B++){let O=D*23+B,F=O+22+1;_.push(O,O+1,F,F,O+1,F+1)}let A=[];for(let D=0;D<=22;D++)A.push(D);for(let D=1;D<=22;D++)A.push(D*23+22);for(let D=21;D>=0;D--)A.push(506+D);for(let D=21;D>0;D--)A.push(D*23);let P=p.length/3,I=[0,0];for(let D of A)I[0]+=p[D*3]/A.length,I[1]+=p[D*3+2]/A.length;for(let D of A){let B=p[D*3],O=p[D*3+1],F=p[D*3+2];p.push(B,O,F,I[0]+(B-I[0])*.985,Math.max(-.02,O-.1-.03*vf(D,2)),I[1]+(F-I[1])*.985,I[0]+(B-I[0])*.9,-.02,I[1]+(F-I[1])*.9),g.push(0,0,0)}let L=A.length;for(let D=0;D<L;D++){let B=P+D*3,O=P+(D+1)%L*3;_.push(B,B+1,O,O,B+1,O+1,B+1,B+2,O+1,O+1,B+2,O+2)}let N=new ve;if(N.setAttribute("position",new Ht(new Float32Array(p),3)),N.setAttribute("e",new Ht(new Float32Array(g),1)),N.setIndex(_),N.computeVertexNormals(),N.attributes.normal.array[370]<0){let D=N.index.array;for(let B=0;B<D.length;B+=3){let O=D[B];D[B]=D[B+1],D[B+1]=O}N.computeVertexNormals()}let W=new $t(N,n);W.layers.enable(nn),t.add(W)};s(Ve),s(un);let r=[1,2,3].map(d=>{let m=Jc(d*17),x=[];for(let p=0;p<9;p++)x.push(new k((m()-.5)*1.1,(m()-.5)*.62,(m()-.5)*.95));for(let[p,g,_]of[[-.5,-.3,-.42],[.5,-.3,-.42],[.5,-.3,.42],[-.5,-.3,.42],[-.46,.3,-.4],[.44,.27,-.38],[.48,.3,.36],[-.42,.24,.4]])x.push(new k(p+(m()-.5)*.22,g+(m()-.5)*.1,_+(m()-.5)*.22));return RM(x)}),a=r.map(()=>[]),o=Jc(23),l=(d,m,x,p,g=.6)=>{let _=Ie(d,m);a[Math.floor(o()*3)].push([_.x,x,_.z,p*(.7+.6*o()),p*(.55+.5*o()),p*(.7+.6*o()),(o()-.5)*g*2,o()*6.283,(o()-.5)*g*2])};for(let d=0;d<330;d++){let m=(o()-.5)*9,x=Ve.s+(o()-.5)*.95-.35-.3*Math.sin(m*1.7),p=Wr(x,m);p&&p.k===2&&p.h>.02&&l(x,m,p.h*(.35+.55*o()),.09+.17*o()**2)}for(let d of[Ve,un]){let m=d.ramp||d.w,x=d===Ve?.36:.2;for(let p=0;p<(d===Ve?95:46);p++){let g=d.d+(o()-.5)*m*.98;l(d.s+.08+.42*o()**1.5,g,.02+x*.42*o(),.08+x*.42*o())}for(let p=0;p<34;p++){let g=o()*d.len,_=o()<.5?-1:1;l(d.s-d.len+g,d.d+_*(m/2+.02+.14*o()),.01+.1*g*o(),.05+.05*g)}}for(let d=0;d<60;d++){let m=Ve.s+(o()-.5)*5,x=(o()-.5)*9.4;l(m,x,.008,.02+.035*o(),1.5)}let c=new ie({uniforms:e,vertexShader:"varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*(normal/vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); vL = position; vK = fract(instanceMatrix[3].x*7.31); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+ym+"void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d; vec3 c = block(vP, vL*.35, normalize(vN), vK, V, mix(.50, 1., smoothstep(-.02, .20, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }"}),u=new re,h=new an,f=new $n;return a.forEach((d,m)=>{let x=new ds(r[m],c,d.length);d.forEach((p,g)=>{f.set(p[6],p[7],p[8]),h.setFromEuler(f),u.compose(new k(p[0],p[1],p[2]),h,new k(p[3],p[4],p[5])),x.setMatrixAt(g,u)}),x.frustumCulled=!1,x.layers.enable(nn),t.add(x)}),t}function RM(i){let t=i.length,e=[],n=new k,s=new k,r=new k;for(let o=0;o<t;o++)for(let l=0;l<t;l++)for(let c=0;c<t;c++){if(o===l||l===c||o===c||o>l||o>c||(n.subVectors(i[l],i[o]),s.subVectors(i[c],i[o]),r.crossVectors(n,s),r.lengthSq()<1e-8))continue;let u=!0;for(let h=0;h<t&&u;h++)h!==o&&h!==l&&h!==c&&n.subVectors(i[h],i[o]).dot(r)>1e-7&&(u=!1);u&&e.push(i[o].x,i[o].y,i[o].z,i[l].x,i[l].y,i[l].z,i[c].x,i[c].y,i[c].z)}let a=new ve;return a.setAttribute("position",new Ht(new Float32Array(e),3)),a.computeVertexNormals(),a}function Rm(i){let t=Jc(91),e=Vc,n=[];for(let u=0;u<2600&&n.length<420;u++){let h=e[0]+t()*(e[2]-e[0]),f=e[1]+t()*(e[3]-e[1]);!Qn(h,f)||Xr(h,f)>=0||n.push([h,f,.018+.05*t()**2,t()*6.28,t()])}let s=new ci(1,.92,.5,6,1),r=new Float32Array(n.length*4),a=new Float32Array(n.length);n.forEach((u,h)=>{r.set([u[0],u[1],u[2],u[3]],h*4),a[h]=u[4]});let o=new hi;o.index=s.index,o.setAttribute("position",s.attributes.position),o.setAttribute("normal",s.attributes.normal),o.setAttribute("a",new ln(r,4)),o.setAttribute("c",new ln(a,1)),o.instanceCount=n.length;let l=new ie({uniforms:{uT:{value:0}},vertexShader:`attribute vec4 a; attribute float c; uniform float uT; varying vec3 vP; varying vec3 vN; varying float vC; void main(){ float s = sin(a.w), k = cos(a.w); vec3 p = position*vec3(a.z*(1.+.5*c), a.z*.55, a.z); p.xz = mat2(k, s, -s, k)*p.xz; vec2 d = .02*vec2(sin(uT*.35+a.w*3.), cos(uT*.29+a.w*5.)); vec3 w = vec3(a.x+d.x, ${(yn+.001).toFixed(3)}+p.y*.8+.0025*sin(uT*1.4+a.w*9.), a.y+d.y)+vec3(p.x, 0., p.z); vP = w; vN = normal; vC = c; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,fragmentShader:Oe+"varying vec3 vP; varying vec3 vN; varying float vC; void main(){ vec3 a = mix(vec3(.34,.47,.52), vec3(.80,.84,.88), vC); gl_FragColor = vec4(haze(a*amb(normalize(vN)), length(vP-cameraPosition)), 1.); }"}),c=new $t(o,l);return c.frustumCulled=!1,c.renderOrder=2,c}function Cm(i=5200){let t=new Float32Array(i*4*3),e=new Float32Array(i*4*3),n=new Uint32Array(i*6);for(let h=0;h<i;h++){let f=h*4;n.set([f,f+2,f+1,f+1,f+2,f+3],h*6)}let s=new ve,r=new Ht(t,3),a=new Ht(e,3);r.setUsage(zr),a.setUsage(zr),s.setAttribute("position",r),s.setAttribute("u",a),s.setIndex(new Ht(n,1));let o=new ie({transparent:!0,depthWrite:!1,side:Ee,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec3 u; varying vec3 vU; varying vec3 vP; void main(){ vU = u; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Oe+"varying vec3 vU; varying vec3 vP; void main(){ float x = vU.x; vec2 fw = vec2(max(fwidth(vU.x), .001), max(fwidth(vU.y), .001)); float a = 0., w = 0.; for (int i = 0; i < 7; i++){ float k = h12(vec2(float(i), 3.1)), c = (float(i)+.25+.5*k)/7.; float r = h12(vec2(floor(vU.y*9.+k*5.), float(i))); float l = 1.-smoothstep(.028+.02*k, .028+.02*k+fw.x, abs(x-c)); a += l*(.45+.75*r); } a = mix(a, .38, smoothstep(.10, .35, fw.x)); float e = smoothstep(0., .08, x)*smoothstep(1., .92, x); float d = length(vP-cameraPosition); a = clamp(a*e*vU.z, 0., .85); if (a < .01) discard; gl_FragColor = vec4(haze(vec3(.74,.80,.85)*AMB_UP, d), a); }"}),l=new $t(s,o);l.frustumCulled=!1,l.renderOrder=1;let c=0,u={};return l.userData.add=(h,f,d,m,x,p,g,_)=>{let M=u[h];if(!M){u[h]={x:f,y:d,z:m,dx:x,dz:p,a:_,v:0};return}let y=Math.hypot(f-M.x,m-M.z);if(y<.055)return;if(y>.6){u[h]={x:f,y:d,z:m,dx:x,dz:p,a:_,v:0};return}let w=(f-M.x)/y,b=(m-M.z)/y,v=Math.abs(w*p-b*x),S=(g*(1-v)+.13*v)/2,R=c%i;c++;let A=M.v+y,P=M.px!==void 0?[M.px,M.pz]:[b,-w],I=[b,-w];t.set([M.x+P[0]*S,M.y,M.z+P[1]*S,M.x-P[0]*S,M.y,M.z-P[1]*S,f+I[0]*S,d,m+I[1]*S,f-I[0]*S,d,m-I[1]*S],R*12),e.set([0,M.v,M.a,1,M.v,M.a,0,A,_,1,A,_],R*12),r.addUpdateRange(R*12,12),a.addUpdateRange(R*12,12),r.needsUpdate=!0,a.needsUpdate=!0,u[h]={x:f,y:d,z:m,dx:x,dz:p,a:_,v:A,px:I[0],pz:I[1]}},l.userData.cut=h=>{delete u[h]},l.userData.clear=()=>{t.fill(0),e.fill(0),r.needsUpdate=a.needsUpdate=!0,c=0;for(let h in u)delete u[h]},l}function Pm(){let i=[],t=[],e=[],n=Jc(3),s=(h,f,d)=>{let m=Ie(h,f),x=i.length/3,p=.58+.1*n(),g=(n()-.5)*.05,_=(n()-.5)*.05,M=.009,y=m.tx,w=m.tz;for(let[R,A]of[[0,0],[p,1]])for(let[P,I]of[[M,0],[-M*.5,M*.87],[-M*.5,-M*.87]])i.push(m.x+P+g*A,R,m.z+I+_*A),t.push(.05,.05,.055);e.push(x,x+3,x+1,x+1,x+3,x+4,x+1,x+4,x+2,x+2,x+4,x+5,x+2,x+5,x,x,x+5,x+3);let b=i.length/3,v=m.x+g,S=m.z+_;i.push(v,p,S,v,p-.13,S,v-y*.22,p-.065,S-w*.22);for(let R=0;R<3;R++)t.push(...d);e.push(b,b+1,b+2)},r=Ve,a=[1.5,.34,.04],o=[1.5,.34,.04];for(let h of[-1,1]){s(r.s-r.len-.1,r.d+h*(r.ramp/2+.22),a),s(r.s-r.len-5,r.d+h*(r.ramp/2+.22),a),s(un.s-un.len-.1,un.d+h*(un.w/2+.2),a);for(let f of[-1.2,-9])s(Se.s0+f,h*(Mm-.25),o);s(Se.s1+1,h*(Mm-.25),o)}let l=new ve;l.setAttribute("position",new Ht(new Float32Array(i),3)),l.setAttribute("color",new Ht(new Float32Array(t),3)),l.setIndex(e);let c=new ie({side:Ee,vertexColors:!0,vertexShader:"varying vec3 vC; varying vec3 vP; void main(){ vC = color; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Oe+"varying vec3 vC; varying vec3 vP; void main(){ gl_FragColor = vec4(haze(vC*(AMB_UP*.6+AMB_SD*.5), length(vP-cameraPosition)), 1.); }"}),u=new $t(l,c);return u.layers.enable(nn),u.frustumCulled=!1,u}var Mm=4.6;var{clamp:tE,hash:PM}=Rn;function IM(i=1/46,t=8){let{K:e,N:n,ds:s}=Dn,r=c=>{let u=0;for(let h=-5;h<=5;h++)u+=e[((c+h)%n+n)%n];return u/11},a=0;for(let c=0;c<n;c++)if(Math.abs(r(c))<i*.5&&Math.abs(r(c+12))<i*.5){a=c;break}let o=[],l=null;for(let c=0;c<=n;c++){let u=(a+c)%n,h=r(u),f=Math.abs(h)>i;f&&l&&Math.sign(h)!==l.sign&&(o.push(l),l=null),f?(l||(l={a:c,b:c,sign:Math.sign(h),kmax:0,apex:c}),l.b=c,Math.abs(h)>l.kmax&&(l.kmax=Math.abs(h),l.apex=c)):l&&c-l.b>8&&(o.push(l),l=null)}return l&&o.push(l),o.filter(c=>(c.b-c.a)*s>=t).map(c=>({a:(a+c.a)%n*s,len:(c.b-c.a)*s,apex:(a+c.a)%n*s+(c.apex-c.a)*s,sign:c.sign,R:1/c.kmax}))}function Mf(i){let t=0;for(let e of[-2.6,0,2.6]){let n=Ie(i,e),s=po(n.x,n.z);Math.max(s[0],s[1])>.5&&t++}return t>=2}var bf=(i,t)=>{let e=po(i,t);return Math.max(e[0],e[1])>.42};function LM(){let i=[],t=[],e=[],n=[],s=[],c=(f,d,m,x,p,g,_)=>{let M=i.length/3;for(let[y,w]of[[f,0],[d,1],[m,2],[x,3]])i.push(...y),t.push(...p),n.push(g),e.push(..._?_[w]:[0,0]);s.push(M,M+1,M+2,M,M+2,M+3)},u=(f,d,m,x,p,g,_,M)=>{c([f,m,g],[d,m,g],[d,x,g],[f,x,g],[0,0,1],M?0:_,[[0,0],[1,0],[1,1],[0,1]]),c([d,m,p],[f,m,p],[f,x,p],[d,x,p],[0,0,-1],_),c([f,x,g],[d,x,g],[d,x,p],[f,x,p],[0,1,0],_,[[0,1],[1,1],[1,1],[0,1]]),c([f,m,p],[d,m,p],[d,m,g],[f,m,g],[0,-1,0],_),c([d,m,g],[d,m,p],[d,x,p],[d,x,g],[1,0,0],_),c([f,m,p],[f,m,g],[f,x,g],[f,x,p],[-1,0,0],_)};u(-.37,.37,.17,.17+.38,-.008,.008,1,!0);for(let f of[-1,1])u(f*.26-.01,f*.26+.01,-.1,.17+.38-.04,-.008-.02,-.008,2,!1);let h=new ve;return h.setAttribute("position",new xe(i,3)),h.setAttribute("normal",new xe(t,3)),h.setAttribute("uv",new xe(e,2)),h.setAttribute("k",new xe(n,1)),h.setIndex(s),h}function DM(){let i=new ci(.017,.02,.44,8,1).translate(0,.14,0),t=i.attributes.position.count;return i.setAttribute("k",new xe(new Float32Array(t).fill(3),1)),i}var NM=`attribute vec4 iA; attribute vec4 iB; attribute float k; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 p = position, n = normal; float ct = cos(iB.y), st = sin(iB.y); p.yz = vec2(p.y*ct+p.z*st, -p.y*st+p.z*ct); n.yz = vec2(n.y*ct+n.z*st, -n.y*st+n.z*ct);
  float c = cos(iA.w), s = sin(iA.w); vec3 w = vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c)+iA.xyz; vN = vec3(n.x*c+n.z*s, n.y, -n.x*s+n.z*c); vP = w; vU = uv; vK = k; vB = iB; vY = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,UM=Oe+`uniform float uMirror; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; float d = length(vP-cameraPosition); vec3 alb; const vec3 OR = vec3(1.42,.33,.045), WH = vec3(1.02,1.03,1.05);
  if (vK < .5){ vec2 q = vec2(vB.x > 0. ? vU.x : 1.-vU.x, vU.y-.5); float t = q.x*2.55+abs(q.y)*1.5+.18; float f = abs(fract(t)-.5), w = fwidth(t)*.9+.004; float ch = smoothstep(.25-w, .25+w, f);
    alb = mix(OR, WH, ch); vec2 e = min(vU, 1.-vU)*vec2(.58, .31); float fr = 1.-smoothstep(.010, .016, min(e.x, e.y)); alb = mix(alb, WH, fr); alb *= .93+.10*h12(floor(vU*vec2(46., 25.))+vB.z*7.);
    alb = mix(alb, vec3(.92,.94,.97), smoothstep(.93-.05*h12(vec2(floor(vU.x*30.), vB.z)), .985, vU.y)*.9); }               // \xFCst kenarda kar
  else if (vK < 1.5) alb = mix(vec3(.30,.26,.21), vec3(.92,.94,.97), smoothstep(.5, .9, n.y));
  else if (vK < 2.5) alb = vec3(.16,.14,.12);
  else { alb = mix(OR, WH, step(.245, vY)*step(vY, .305)); alb = mix(alb, vec3(.92,.94,.97), smoothstep(.345, .36, vY)); }
  float ao = mix(.62, 1., smoothstep(-.02, .22, vP.y)); gl_FragColor = vec4(haze(alb*amb(n)*ao, d), 1.); }`;function Im(){let i=IM(),t=[],e=[],n=(o,l)=>PM(o*7+3,l);i.forEach((o,l)=>{let c=-o.sign,u=o.R<17?3.5:4.6,h=o.a-9,f=o.apex+Math.max(4,(o.a+o.len-o.apex)*.45),d=0;for(let m=h;m<=f;m+=u,d++){if(!Mf(m))continue;let x=c*(4.6+1.22),p=Ie(m,x);if(!bf(p.x,p.z))continue;let g=-p.tx*.8+-c*-p.tz*.6,_=-p.tz*.8+-c*p.tx*.6;t.push([p.x,Ss(p.x,p.z),p.z,Math.atan2(g,_)+(n(l,d)-.5)*.16,o.sign,-.07-.08*n(d,l+9),n(l+31,d),0])}o.s0=h,o.s1=f;for(let m=o.apex-6;m<=o.apex+6.01;m+=3){if(!Mf(m))continue;let x=o.sign*(4.6+.42),p=Ie(m,x);bf(p.x,p.z)&&e.push([p.x,Ss(p.x,p.z),p.z,n(l,m)*6.28,0,(n(m,l)-.5)*.14,n(l+5,m),0])}});for(let o=4;o<ui;o+=9)if(!(!Mf(o)||i.some(l=>Te(o,l.s0-6)>0&&Te(o,l.s1+6)<0)||Te(o,Se.s0-10)>0&&Te(o,Se.s1+6)<0||Math.abs(Te(o,$s))<5))for(let l of[-1,1]){let c=Ie(o,l*(4.6+.42));bf(c.x,c.z)&&e.push([c.x,Ss(c.x,c.z),c.z,n(o,l+3)*6.28,0,(n(l+5,o)-.5)*.12,n(o,l+7),0])}let s=new He,r=new ie({side:Ee,uniforms:{uMirror:Zi},vertexShader:NM,fragmentShader:UM}),a=(o,l)=>{if(!l.length)return;let c=new hi;c.index=o.index;for(let d in o.attributes)c.setAttribute(d,o.attributes[d]);let u=new Float32Array(l.length*4),h=new Float32Array(l.length*4);l.forEach((d,m)=>{u.set(d.slice(0,4),m*4),h.set(d.slice(4,8),m*4)}),c.setAttribute("iA",new ln(u,4)),c.setAttribute("iB",new ln(h,4)),c.instanceCount=l.length;let f=new $t(c,r);f.frustumCulled=!1,f.layers.enable(nn),s.add(f)};return a(LM(),t),a(DM(),e),s.userData={corners:i,boards:t.length,posts:e.length},s}var FM=`attribute float mt; attribute float ao; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vNL; flat varying int vM; varying float vA; uniform vec3 uSway; void main(){ vec3 p = position; #ifdef ANTEN
 float t = p.y*p.y; p.x += uSway.x*t; p.z += uSway.z*t; #endif
 vec4 w = modelMatrix*vec4(p, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vL = position; vNL = normal; vM = int(mt+.5); vA = ao; gl_Position = projectionMatrix*viewMatrix*w; }`.replace(" #ifdef",`
#ifdef`).replace("; #endif",`;
#endif`),OM=Oe+`
uniform samplerCube uEnv; uniform sampler2D uNum; uniform vec3 uCol, uAcc; uniform float uBrake, uSnow, uWet, uMirror; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vNL; flat varying int vM; varying float vA;
float bnd(float d){ float w = fwidth(d)*.8+1e-5; return smoothstep(-w, w, d); }
float band(float v, float a, float b){ return bnd(v-a)*bnd(b-v); }
vec3 env(vec3 r, float rough){ float l = rough*6.5; if (r.y >= -.02) return textureLod(uEnv, r, l).rgb; vec3 m = textureLod(uEnv, vec3(r.x, -r.y, r.z), l+1.).rgb; return mix(vec3(.075,.115,.15), m, .30+.4*pow(1.+max(r.y, -1.), 4.)); }
// kap\u0131daki yuvarlak numara: merkez (z0, y0), yar\u0131\xE7ap R
vec3 plate(vec3 alb, vec3 l, float side, float z0, float y0, float R){ vec2 q = vec2(-(l.z-z0)*sign(l.x), l.y-y0); float d = length(q), r = bnd(R-d)*side; vec3 nc = texture2D(uNum, vec2(.5)+q/(R*1.66)).rrr; nc = mix(nc, vec3(.02), bnd(d-R*.90)); return mix(alb, nc*.80+.01, r); }
void main(){
  vec3 V = normalize(cameraPosition-vP), n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; vec3 l = vL, nl = normalize(vNL); vec3 alb = vec3(.02); float ro = .5, me = 0., co = 0.; vec3 em = vec3(0.);
  if (vM == 0){ alb = uCol; ro = .38; co = 1.; float ax = abs(l.x), side = smoothstep(.35, .6, abs(nl.x)), top = smoothstep(.45, .7, nl.y), g = 0.;
#if GOVDE == 1
    // yan: alt siyah, ince \u015Ferit, arkaya y\xFCkselen par\xE7a
    float low = bnd(-.0035-l.y+.05*max(0., -l.z-.10)); float k = l.y-(.010+max(0., -.02-l.z)*.24); float w1 = bnd(k)*bnd(.0085-k), w2 = bnd(k-.0125)*bnd(.0155-k);
    alb = mix(alb, uAcc, max(w1, w2)*side*bnd(.085-l.z)*step(l.y, .058)); alb = mix(alb, vec3(.016,.017,.020), low);
    // kaput ve tavan \u015Feritleri
    float st = bnd(ax-.0085)*bnd(.0165-ax)+bnd(ax-.0200)*bnd(.0222-ax); alb = mix(alb, uAcc, clamp(st, 0., 1.)*top*step(l.y, .2));
    // camlar
    float ws = step(.18, nl.z)*step(.0, l.z)*bnd(l.y-.0655)*bnd(.1125-l.y)*bnd(mix(.054, .0385, clamp((l.y-.0655)/.047, 0., 1.))-ax);
    float sw = step(.42, abs(nl.x))*bnd(l.y-.0625)*bnd(.1085-l.y)*bnd(.066-(l.y-.0625)*.86-l.z)*bnd(l.z+.108-(l.y-.0625)*.62)*(1.-bnd(l.z+.031)*bnd(-.0245-l.z));
    float rw = step(nl.z, -.22)*step(l.z, -.07)*bnd(l.y-.081)*bnd(.1115-l.y)*bnd(.043-ax); g = max(max(ws, sw), rw);
    alb = plate(alb, l, side*step(l.z, -.10), -.158, .040, .0205);
#elif GOVDE == 2
    // arazi 4x4: beyaz tavan, ku\u015Fak \u015Feridi, dik camlar
    float roof = top*bnd(l.y-.138)*bnd(.060-l.z); alb = mix(alb, uAcc, roof); alb = mix(alb, uAcc, side*band(l.y, .0615, .0685)*band(l.z, -.250, .235));
    alb = mix(alb, vec3(.016,.017,.020), side*bnd(-.030-l.y));
    float ap = .068-(l.y-.069)*.507;                                         // \xF6n dire\u011Fin e\u011Fimi
    float ws = step(.30, nl.z)*band(l.z, .030, .095)*band(l.y, .0785, .1345)*bnd(.079-ax);
    float sw = step(.55, abs(nl.x))*band(l.y, .081, .1335)*(band(l.z, -.070, ap)+band(l.z, -.203, -.084));
    float rw = step(nl.z, -.55)*step(l.z, -.20)*band(l.y, .092, .134)*bnd(.066-ax); g = max(max(ws, sw), rw);
    alb = plate(alb, l, side, -.022, .014, .0295);
#elif GOVDE == 3
    // canavar kamyonet: kaput ve tavanda \xE7ift \u015Ferit, yanlarda arkaya y\xFCkselen ku\u015Fak
    float st = band(ax, .009, .030); alb = mix(alb, uAcc, st*top*step(-.075, l.z));
    float yb = mix(.046, .096, smoothstep(.04, -.22, l.z)); alb = mix(alb, uAcc, side*max(band(l.y, yb, yb+.018), band(l.y, yb+.024, yb+.029))*band(l.z, -.285, .270));
    float ap = .092-(l.y-.134)*.576;
    float ws = step(.25, nl.z)*band(l.z, .055, .118)*band(l.y, .144, .1945)*bnd(.083-ax);
    float sw = step(.55, abs(nl.x))*band(l.y, .147, .194)*band(l.z, -.046, ap);
    float rw = step(nl.z, -.55)*band(l.z, -.085, -.045)*band(l.y, .152, .194)*bnd(.070-ax); g = max(max(ws, sw), rw);
    alb = plate(alb, l, side, .004, .100, .0275);
#elif GOVDE == 4
    // ralli: kaputtan tavana \xE7ift \u015Ferit, yanlarda arkaya geni\u015Fleyen renk
    float ap = .060-(l.y-.078)*1.174;
    float ws = step(.12, nl.z)*step(.15, nl.y)*band(l.z, .0245, .0705)*bnd(mix(.108, .089, clamp((.072-l.z)/.050, 0., 1.))-ax);
    float sw = step(.40, abs(nl.x))*band(l.y, .088, .1205)*band(l.z, -.084+(l.y-.088)*.35, ap)*(1.-band(l.z, -.040, -.031));
    float rw = step(nl.z, -.10)*step(.30, nl.y)*band(l.z, -.178, -.104)*bnd(.078-ax); g = max(max(ws, sw), rw);
    float st = band(ax, .014, .040); alb = mix(alb, uAcc, st*top*(1.-g));
    float wedge = bnd(-.010+.050*smoothstep(.12, -.20, l.z)-l.y); alb = mix(alb, uAcc, side*wedge*band(l.z, -.262, .262)); alb = mix(alb, vec3(.016,.017,.020), side*bnd(-.0275-l.y));
    alb = plate(alb, l, side, -.030, .042, .027);
#else
    // buggy kanad\u0131n\u0131n \xFCst\xFC: numara
    if (nl.y > .3 && l.y > .11){ vec2 q = vec2(-l.x, l.z+.252); float b = bnd(.040-abs(q.x)); vec2 u = q/vec2(.056, .056)+.5; vec3 nc = texture2D(uNum, u).rrr; alb = mix(alb, nc*.82+.01, b); alb = mix(alb, uAcc, bnd(abs(l.x)-.092)*bnd(.104-abs(l.x))); }
#endif
    alb = mix(alb, vec3(.006,.008,.011), g); ro = mix(ro, .08, g);
  } else if (vM == 1){ alb = vec3(.022,.023,.026); ro = .55; }
  else if (vM == 2){ alb = vec3(.030,.031,.034); ro = .9;
#ifdef TEKER
    float s = uSnow*smoothstep(.95, 1.01, length(l.yz)/uWet)*smoothstep(.45, .8, h12(floor(l.xz*300.)+floor(l.y*300.)*3.)); alb = mix(alb, vec3(.72,.76,.80), s*.55);
#endif
  }
  else if (vM == 3){ alb = vec3(.62,.62,.64); ro = .30; me = 1.; }
  else if (vM == 4){ alb = vec3(.006,.008,.011); ro = .08; co = 1.; }
  else if (vM == 5){ alb = vec3(.74,.75,.74); ro = .42; co = .4; }
  else if (vM == 6){ alb = vec3(.8); ro = .15; co = 1.; em = vec3(1.9,1.95,1.8); }
  else if (vM == 7){ alb = vec3(.30,.006,.004); ro = .2; co = 1.; em = vec3(.42,.012,.006)+uBrake*vec3(2.6,.06,.03); }
  else if (vM == 8){ alb = uAcc; ro = .4; co = .8; }
  else if (vM == 9){ alb = vec3(.86,.50,.04); ro = .35; co = .5; }
  float ao = vA*vA*.35+vA*.65; float nv = max(dot(n, V), .02); vec3 R = reflect(-V, n);
  vec3 F0 = mix(vec3(.04), alb, me); vec3 dif = alb*(1.-me)*amb(n)*ao; dif += alb*(1.-me)*vec3(.10,.065,.03)*max(dot(n, normalize(vec3(.8,.35,-.2))), 0.)*ao;
  vec3 F = F0+(max(vec3(1.-ro), F0)-F0)*pow(1.-nv, 5.); float so = clamp(ao*1.5-.15, 0., 1.); vec3 c = dif*(1.-F*.6)+env(R, ro)*F*so;
  if (co > 0.){ float Fc = (.045+.955*pow(1.-nv, 5.))*co; c = c*(1.-Fc)+env(R, .04)*Fc*mix(.35, 1., so); }
  c += em;
  gl_FragColor = vec4(haze(c, length(cameraPosition-vP)), 1.);
}`;function BM(i,t){let e={};for(let n in t){let{o:s,n:r,s:a}=t[n],o=new DataView(i.buffer,i.byteOffset+s,r*12),l=new Float32Array(r*3),c=new Float32Array(r*3),u=new Float32Array(r),h=new Float32Array(r);for(let d=0;d<r;d++){let m=d*12;for(let x=0;x<3;x++)l[d*3+x]=o.getInt16(m+x*2,!0)*a,c[d*3+x]=o.getInt8(m+8+x)/127;u[d]=o.getUint8(m+6),h[d]=o.getUint8(m+7)/255}let f=new ve;f.setAttribute("position",new Ht(l,3)),f.setAttribute("normal",new Ht(c,3)),f.setAttribute("mt",new Ht(u,1)),f.setAttribute("ao",new Ht(h,1)),e[n]=f}return e}function xo(i,t,e=.8){let n=i.attributes.position.count;return i.deleteAttribute("uv"),i.setAttribute("mt",new Ht(new Float32Array(n).fill(t),1)),i.setAttribute("ao",new Ht(new Float32Array(n).fill(e),1)),i}var sn=null;function Lm(i,t){sn=BM(i,t),sn.arm=xo(new ps(1,1,1),1,.6),sn.rod=xo(new ci(1,1,1,10).rotateZ(Math.PI/2),3,.6),sn.axle=xo(new ci(1,1,1,10).rotateZ(Math.PI/2),1,.6);let e=new ci(.0012,.0019,1,5,12).translate(0,.5,0);sn.ant=xo(e,1,1);let n=new Gi(.045,.026,5,1).translate(-.0225,.962,0).rotateY(Math.PI/2);sn.flag=xo(n,8,1)}function zM(i){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,128,128),e.fillStyle="#000",e.font='900 104px "Arial Black", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.translate(64,70),e.scale(1,-1),e.fillText(String(i),0,0);let n=new Ua(t);return n.flipY=!1,n.colorSpace=Ln,n.anisotropy=8,n}var $c=class{constructor(t,e=7){let n=this.U={uEnv:{value:t},uNum:{value:zM(e)},uCol:{value:new k(.8,.085,.022)},uAcc:{value:new k(.86,.85,.8)},uBrake:{value:0},uSnow:{value:.25},uWet:{value:.078},uSway:{value:new k},uMirror:Zi},s=u=>new ie({uniforms:n,defines:u,vertexShader:FM,fragmentShader:OM,side:Ee}),r=s({GOVDE:0}),a=s({GOVDE:0,TEKER:1}),o=s({GOVDE:0,ANTEN:1}),l=this.g=new He,c=(u,h,f=l)=>{let d=new $t(u,h);return d.layers.enable(nn),d.frustumCulled=!1,f.add(d),d};this.veh={};for(let u of Mn){let h=new He;h.visible=!1,l.add(h);let f=c(sn[u.id+".govde"],s({GOVDE:u.gor.no}),h),d=c(sn[u.id+".sasi"],r,h),m=[];for(let x=0;x<4;x++){let p=new He,g=c(sn[u.id+".teker"],a,p);g.scale.x=x%2?-1:1,h.add(p),m.push({p,s:g})}this.veh[u.id]={gv:h,body:f,ch:d,wh:m}}this.sus=[0,1,2,3].map(()=>({arm:c(sn.arm,r),arm2:c(sn.arm,r),shaft:c(sn.rod,r),axle:c(sn.axle,r),shock:c(sn.yay,r),e:void 0})),this.diff=[c(sn.arm,r),c(sn.arm,r)],this.ant=new He,c(sn.ant,o,this.ant),c(sn.flag,o,this.ant),l.add(this.ant),this.sw=[0,0,0,0],this.q=new an,this.pv=null,this.a=null,this.setCar(Mn[0])}showAll(t){for(let e in this.veh)this.veh[e].gv.visible=t||e===this.a.id}setCar(t,e,n){this.a=t,this.showAll(!1);let s=t.gor;e&&this.U.uCol.value.set(...e),n&&this.U.uAcc.value.set(...n),this.U.uWet.value=t.fiz.r,this.ant.position.set(s.anten[0],s.anten[1],s.anten[2]),this.ant.scale.set(1,s.anten[3],1);for(let r of this.sus)r.e=void 0,r.shaft.visible=!s.aks,r.axle.visible=!!s.aks;for(let r of this.diff)r.visible=!!s.aks;this.pv=null,this.sw=[0,0,0,0]}update(t,e){let n=this.g,s=this.a,r=s.fiz,a=s.gor.sus,o=s.gor.aks,l=this.veh[s.id].wh;n.position.set(t.p[0],t.p[1],t.p[2]),n.quaternion.set(t.q[0],t.q[1],t.q[2],t.q[3]),this.U.uBrake.value+=((t.brk>.1?1:0)-this.U.uBrake.value)*Math.min(1,e*18);let c=(h,f,d,m,x)=>{let p=d[0]-f[0],g=d[1]-f[1],_=d[2]-f[2],M=Math.hypot(p,g,_);h.position.set((f[0]+d[0])/2,(f[1]+d[1])/2,(f[2]+d[2])/2),h.quaternion.setFromUnitVectors(kM,vo.set(p/M,g/M,_/M)),h.scale.set(M,x,m)},u=(h,f,d,m)=>{let x=f[0]-d[0],p=f[1]-d[1],g=f[2]-d[2],_=Math.hypot(x,p,g);h.position.set(d[0],d[1],d[2]),h.quaternion.setFromUnitVectors(HM,vo.set(x/_,p/_,g/_)),h.scale.set(m,_,m)};for(let h=0;h<4;h++){let f=this.sus[h],d=t.wh[h].e;f.e=f.e===void 0?d:f.e+(d-f.e)*Math.min(1,e*45)}for(let h=0;h<4;h++){let f=l[h],d=this.sus[h],m=h%2?-1:1,x=h<2?r.wb:-r.wb,p=r.drop+d.e;if(f.s.rotation.x=t.wh[h].ang,o){let g=r.drop+this.sus[h^1].e,_=(p+g)/2,M=Math.atan2(m*(p-g),2*r.tw),y=Math.sign(x);if(f.p.position.set(m*r.tw,p,x),f.p.rotation.set(0,h<2?t.steer:0,M),c(d.axle,[0,_,x],[m*(r.tw-a.hx),p,x],a.fr,a.fr),c(d.arm,[m*a.ix,a.iy,x-y*a.iz],[m*a.lx,p+a.ly,x],a.aw,a.ah),c(d.arm2,[m*a.ux,a.uy,x-y*a.uz],[m*a.uhx,_+a.uhy,x],a.aw*.8,a.ah*.8),u(d.shock,[m*a.tx,a.ty,x*a.tz],[m*a.bx,p+a.by,x*a.bz],a.yk),m>0){let w=this.diff[h>>1];w.position.set(.012*y,_,x),w.rotation.set(0,0,M),w.scale.set(a.diff[0],a.diff[1],a.diff[2])}}else{f.p.position.set(m*r.tw,p,x),f.p.rotation.set(0,h<2?t.steer:0,m*-(d.e-r.e0)*a.kamber);let g=[m*(r.tw-a.hx),p+a.hy,x];c(d.arm,[m*a.ix,a.iy,x],g,a.aw,a.ah),c(d.arm2,[m*a.ux,a.uy,x*.97],[m*(r.tw-a.uhx),p+a.uhy,x],.008,.005),c(d.shaft,[m*a.fx,a.fy,x*.98],[m*(r.tw-a.fhx),p,x],a.fr,a.fr),u(d.shock,[m*a.tx,a.ty,x*a.tz],[m*a.bx,(a.iy+p+a.hy)/2+.006,x*a.bz],a.yk)}}if(this.pv){let h=(t.v[0]-this.pv[0])/Math.max(e,.004),f=(t.v[2]-this.pv[2])/Math.max(e,.004),d=(t.v[1]-this.pv[1])/Math.max(e,.004);this.q.set(-t.q[0],-t.q[1],-t.q[2],t.q[3]),vo.set(h,d,f).applyQuaternion(this.q);let m=(x,p)=>{let g=this.sw;g[x+2]+=(-g[x]*520-g[x+2]*5.5-Math.max(-60,Math.min(60,p))*1.5)*e,g[x]=Math.max(-.16,Math.min(.16,g[x]+g[x+2]*e))};e<.05&&(m(0,vo.x),m(1,vo.z)),this.U.uSway.value.set(this.sw[0],0,this.sw[1]-Math.min(.05,Math.hypot(t.v[0],t.v[2])*.0035))}this.pv=[t.v[0],t.v[1],t.v[2]]}},kM=new k(1,0,0),HM=new k(0,1,0),vo=new k;var jc=class{constructor(t=2600){this.max=t,this.n=0;let e=()=>new Float32Array(t);this.x=e(),this.y=e(),this.z=e(),this.vx=e(),this.vy=e(),this.vz=e(),this.l=e(),this.L=e(),this.s=e(),this.k=new Uint8Array(t),this.r=e();let n=new hi;n.setAttribute("position",new Ht(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(t*4),this.B=new Float32Array(t*4),this.C=new Float32Array(t*3);let s=(a,o)=>{let l=new ln(a,o);return l.setUsage(zr),l};this.a=s(this.A,4),this.b=s(this.B,4),this.c=s(this.C,3),n.setAttribute("a",this.a),n.setAttribute("b",this.b),n.setAttribute("c",this.c),n.instanceCount=0,this.g=n;let r=new ie({transparent:!0,depthWrite:!1,blending:Xl,blendSrc:ql,blendDst:$a,uniforms:{tB:{value:null}},vertexShader:`attribute vec4 a; attribute vec4 b; attribute vec3 c; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; void main(){ vec4 q = viewMatrix*vec4(a.xyz, 1.); float s = sin(b.y), k = cos(b.y); vec2 e = mat2(k, s, -s, k)*position.xy;
      if (b.z > .5){ vec3 v = mat3(viewMatrix)*c; vec2 d = normalize(v.xy+1e-4); float l = 1.+min(length(v)*b.w, 7.); e = d*position.y*l+vec2(d.y, -d.x)*position.x*.55; } q.xy += e*a.w; vU = position.xy; vB = b; vD = -q.z; vH = a.y; gl_Position = projectionMatrix*q; }`,fragmentShader:Oe+`uniform sampler2D tB; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; void main(){ float r = length(vU); if (r > 1.) discard; float a; vec3 c;
        if (vB.z < .5){ vec3 n = texture2D(tB, vU*.13+vB.y*.37).rgb; float d = 1.-r; a = smoothstep(0., .75, d)*(.30+1.1*smoothstep(.32, .70, n.r+(n.g-.5)*.5)); a *= vB.x; c = vec3(.90,.93,.96)*(AMB_UP*.80+AMB_SD*.32); }
        else if (vB.z < 1.5){ a = smoothstep(1., .6, r)*vB.x; c = vec3(1.05,1.10,1.15)*AMB_UP; }
        else { a = smoothstep(1., .3, r)*vB.x*.75; c = mix(vec3(.10,.17,.20), vec3(.80,.92,1.05)*AMB_UP*1.25, .35+.65*smoothstep(.75, .2, length(vU-vec2(-.25,.3)))); }
        a *= smoothstep(.10, .45, vD); a = clamp(a, 0., 1.); if (a < .004) discard; gl_FragColor = vec4(haze(c, vD)*a, a); }`});this.o=new $t(n,r),this.o.frustumCulled=!1,this.o.renderOrder=6,this.o.layers.enable(nn),this.acc=[0,0,0,0],this.sun=0}put(t,e,n,s,r,a,o,l,c){let u=this.n;u>=this.max?u=Math.floor(Math.random()*this.max):this.n++,this.x[u]=t,this.y[u]=e,this.z[u]=n,this.vx[u]=s,this.vy[u]=r,this.vz[u]=a,this.s[u]=o,this.l[u]=0,this.L[u]=l,this.k[u]=c,this.r[u]=Math.random()*6.283}wheel(t,e){let n=Math.random;for(let s=0;s<4;s++){let r=t.wh[s];if(!r.on||r.t<0){this.acc[s]=0;continue}let a=r.slip,o=t.speed,l=r.t===2?2.2:r.t===1||r.t===3?1.05:.55,c=(Math.max(0,a-.7)*22+(r.t===2?o*7:o*.9))*l;c=Math.min(c,230),this.acc[s]+=c*e;let u=Math.floor(this.acc[s]);this.acc[s]-=u,u>9&&(u=9);let h=t.R,f=h[2],d=h[8],m=h[0],x=h[6];for(let p=0;p<u;p++){let g=-r.sx*(.1+.34*n()),_=-r.sy*(.12+.3*n()),M=.22+.1*a,y=t.v[0]*.3+f*g+m*_+(n()-.5)*M,w=t.v[2]*.3+d*g+x*_+(n()-.5)*M,b=.25+n()*(.35+.2*Math.min(6,a))*(r.t===2?1.35:1),v=n(),S=(n()-.5)*.06,R=(n()-.5)*.06;v<.68?this.put(r.gx+S,.012+r.gy,r.gz+R,y,b*.75,w,.02+.03*n(),.45+.75*n(),0):this.put(r.gx+S,.012+r.gy,r.gz+R,y*1.35,b*1.5,w*1.35,.0022+.0042*n()**2,.35+.5*n(),1)}}}puff(t,e,n,s,r,a,o){let l=Math.random;for(let c=0;c<a;c++){let u=l()*6.283,h=o*(.4+l());this.put(t+Math.cos(u)*.09,e+.015,n+Math.sin(u)*.09,s*.35+Math.cos(u)*h,.2+l()*o*.55,r*.35+Math.sin(u)*h,.03+.05*l(),.5+.7*l(),0),c%2&&this.put(t,e+.02,n,s*.5+Math.cos(u)*h*1.6,.6+l()*o*1.4,r*.5+Math.sin(u)*h*1.6,.003+.005*l(),.6*l()+.3,1)}}splash(t,e,n,s,r){let a=Math.random;for(let o=0;o<260*Math.min(1.3,r);o++){let l=a()*6.283,c=(.3+1.4*a())*(.6+r*.7),u=a()**.6;this.put(t+Math.cos(l)*.14*a(),yn+.01,e+Math.sin(l)*.2*a(),n*.28*a()+Math.cos(l)*c,(1.1+2.6*u)*(.55+.45*r),s*.28*a()+Math.sin(l)*c,.004+.012*a()**2,.5+.8*a(),2)}for(let o=0;o<40;o++){let l=a()*6.283,c=.4+a();this.put(t+Math.cos(l)*.1,yn+.03,e+Math.sin(l)*.1,Math.cos(l)*c,.5+1.3*a(),Math.sin(l)*c,.05+.06*a(),.4+.5*a(),0)}}update(t){let{A:e,B:n,C:s}=this,r=0;for(let a=0;a<this.n;a++){let o=this.l[a]+t;if(o>=this.L[a])continue;let l=this.k[a],c=l===0?2.6:l===1?.9:.35,u=l===0?1.5:9.81,h=this.vx[a]*Math.exp(-c*t),f=this.vz[a]*Math.exp(-c*t),d=this.vy[a]*(l===0?Math.exp(-2*t):1)-u*t,m=this.y[a]+d*t,x=this.x[a]+h*t,p=this.z[a]+f*t;if(m<.004){if(l===2&&Qn(x,p))continue;m=.004,d=l===1?-d*.35:0,h*=.75,f*=.75}this.x[r]=x,this.y[r]=m,this.z[r]=p,this.vx[r]=h,this.vy[r]=d,this.vz[r]=f,this.l[r]=o,this.L[r]=this.L[a],this.s[r]=this.s[a],this.k[r]=l,this.r[r]=this.r[a];let g=o/this.L[a],_=l===0?this.s[a]*(1+4.2*Math.sqrt(g)):this.s[a];e[r*4]=x,e[r*4+1]=Math.max(m,_*.3),e[r*4+2]=p,e[r*4+3]=_,n[r*4]=l===0?.3*(1-g)**1.3*Math.min(1,o*26):Math.min(1,(1-g)*3),n[r*4+1]=this.r[a],n[r*4+2]=l,n[r*4+3]=l===2?.55:.3,s[r*3]=h,s[r*3+1]=d,s[r*3+2]=f,r++}this.n=r,this.g.instanceCount=r;for(let[a,o]of[[this.a,4],[this.b,4],[this.c,3]])a.clearUpdateRanges(),a.addUpdateRange(0,Math.max(1,r)*o),a.needsUpdate=!0}clear(){this.n=0}};var jr={motor:{ton:2443.8,oran:[.36,.62,1]},disli:4825,loops:{motor2:{a:.14,P:2.141156,dBA:-24},motor1:{a:2.73116,P:2.207313,dBA:-24},motor0:{a:5.38847,P:2.419281,dBA:-24},disli:{a:8.25775,P:2.078031,dBA:-24},aktar:{a:10.78578,P:4,dBA:-24},kayma:{a:15.23578,P:5,dBA:-24},citir:{a:20.68578,P:4,dBA:-25.6},kar:{a:25.13578,P:6,dBA:-26.4},hava:{a:31.58578,P:7,dBA:-24}},ones:{cat0:[39.03578,.304,0],cat1:[39.43978,.344,0],cat2:[39.88378,.364,0],cat3:[40.34778,.404,0],cat4:[40.85178,.51,0],cat5:[41.46178,.43,0],ping0:[41.99178,2.2,0],ping1:[44.29178,2.2,0],ping2:[46.59178,2.4,0],ping3:[49.09178,2.6,0],ping4:[51.79178,2.6,0],gum0:[54.49178,1.2,0],su0:[55.79178,2.4,-9],su1:[58.29178,1.7,-.3],su2:[60.09178,.8361,-.9],su3:[61.02788,1.0507,-4],tok0:[62.17859,.344,-4.4],tok1:[62.62259,.344,-2.5],tok2:[63.06659,.344,-5.1],tok3:[63.51059,.344,-3.1],tok4:[63.95459,.344,-5.2],carp0:[64.39859,.366,-.5],carp1:[64.86459,.606,0],carp2:[65.57059,.486,0],carp3:[66.15659,.486,0],carp4:[66.74259,.666,0],carp5:[67.50859,.266,0],servo0:[67.87459,.13,0],servo1:[68.10456,.17,0],servo2:[68.37456,.1,0],servo3:[68.57456,.21,0],kar0:[68.88456,.3713,0],kar1:[69.35591,.3713,0],kar2:[69.82725,.3713,0],kar3:[70.29859,.3713,-.9],kar4:[70.76994,.3713,0],bip:[71.24128,.4244,0],say:[71.76569,.24,0],basla:[72.10569,.85,0],tur:[73.05569,1.6,0],turiyi:[74.75569,1.8,0],bitis:[76.65569,2.9489,0],rekor:[79.70462,3.3328,0],can:[83.13747,3.1587,0],kab:[86.39619,2.7,0],ters:[89.19619,.47,0],vuu:[89.76619,.4261,0],gum1:[90.29225,.5268,-6.5],gum2:[90.91906,.5413,-9.8],tik:[91.56034,.0971,-.8],sec:[91.75747,.0496,0],cik:[91.90706,.061,0]},ruzgar:{P:40},kaynak:["125401","151470","262770","263913","269251","321412","364700","444017","444018","455105","504585","52143","52146","52147","52148","52149","52150","52151","655958","723999","impact-sounds","interface-sounds","kenney","oga"]};var Be={bpm:143,olcu:1.678321678,blok:8,son:96,fs:48e3,kare:1152,bayt:384,bas:10321,kareler:6732};var pi=Be.olcu,Qr=.008,Qc=.003,VM=2.5,Dm=5,Sf=i=>Math.pow(10,i/20),GM=pi/4,eh=pi/2,_o=3*eh,Nm=[0,.5,1],WM=Sf(-5),th=class{constructor(){this.raw=null,this.c=null,this.par=[],this.blok=new Map,this.sinir=5,this.im={a:40,t:0},this.m="",this.izg=0,this.vurus=-9,this.ikinci=!1,this.islak=!1,this.durak=!1,this.duzey=2,this.sayac=0;try{let t=localStorage.getItem("buzrc.muzik");t!==null&&+t>=0&&+t<=2&&(this.duzey=+t)}catch{}}kur(t,e){let n=(l,c)=>{let u=t.createGain();return u.gain.value=l,u.connect(c),u},s=l=>{let c=t.createBiquadFilter();return c.type="lowpass",c.frequency.value=700,c.Q.value=.55,c.connect(l),c};this.c=t,this.par=[],this.duz=n(Nm[this.duzey],e),this.kisma=n(1,this.duz),this.hal=n(0,this.kisma);let r=s(this.hal),a=s(r);this.f=[a.frequency,r.frequency],this.gir=a,this.tavan=Math.min(2e4,t.sampleRate*.45);let o=this.m;this.m="",o&&this.mod(o)}yukle(t){this.raw=t,this.tik()}kare0(t){return Math.max(0,Math.floor((Be.bas+t*Be.blok*pi*Be.fs)/Be.kare)-Dm)}coz(t){let e=this.blok.get(t);if(e)return e.son=++this.sayac,e.p;if(!this.raw||!this.c)return null;let n=this.kare0(t),s=Math.min(Be.kareler,Math.ceil((Be.bas+(t+1)*Be.blok*pi*Be.fs)/Be.kare)+Dm),r=this.raw.slice(n*Be.bayt,s*Be.bayt);if(e={buf:null,son:++this.sayac,p:null},this.blok.set(t,e),e.p=new Promise((a,o)=>{let l=this.c.decodeAudioData(r,a,o);l&&l.catch&&l.catch(o)}).then(a=>{e.buf=a},a=>{console.warn("m\xFCzik par\xE7as\u0131 \xE7\xF6z\xFClemedi",t,a),e.bozuk=!0}),this.blok.size>this.sinir){let a=null;for(let[o,l]of this.blok)l.buf&&o!==t&&(!a||l.son<a[1].son)&&(a=[o,l]);a&&this.blok.delete(a[0])}return e.p}sonraki(t){return this.m==="menu"||this.m==="bitti"?t>=56||t<40?40:t:this.m==="son"?t>=Be.son?64:t:t===80&&!this.ikinci?(this.ikinci=!0,0):t>=Be.son?0:t}koy(t,e,n,s){let r=this.c,a=Math.floor(t/Be.blok+1e-9),o=r.createBufferSource(),l=r.createGain(),c=n-Qc-Qr,u=n+(e-t)*pi,h=Math.max(r.currentTime,c),f=(Be.bas+t*pi*Be.fs-this.kare0(a)*Be.kare)/Be.fs+(h-n);o.buffer=s,o.connect(l),l.connect(this.gir),l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(1,h+Qr),l.gain.setValueAtTime(1,u-Qc-Qr),l.gain.linearRampToValueAtTime(0,u-Qc),o.start(h,Math.max(0,f)),this.par.push({a:t,b:e,t:n,te:u,s:o,g:l}),this.izg=n+(Math.ceil(t-1e-9)-t)*pi}kes(t){for(let e of this.par)if(!(e.te<=t+.001)){if(e.t>=t-.001){e.g.disconnect();try{e.s.stop()}catch{}}else{let n=Math.max(this.c.currentTime,t-Qc-Qr);e.g.gain.cancelScheduledValues(n),e.g.gain.setValueAtTime(1,n),e.g.gain.linearRampToValueAtTime(0,n+Qr);try{e.s.stop(n+Qr+.01)}catch{}}e.te=Math.min(e.te,t)}this.par=this.par.filter(e=>e.te>e.t)}gecis(t,e){this.kes(e),this.im={a:t,t:e},this.tik()}olcuBasi(t=.05){let e=this.c.currentTime+t;return this.izg+Math.ceil((e-this.izg)/pi-1e-6)*pi}sekizlik(t=.02){if(!this.c||!this.calar())return 0;let e=this.c.currentTime,n=GM/2;return this.izg+Math.ceil((e+t-this.izg)/n)*n-e}calar(){if(!this.c||!this.duzey)return!1;let t=this.c.currentTime;return this.par.some(e=>e.t<=t&&e.te>t)}tik(){let t=this.c;if(!t||!this.raw||!this.m)return;let e=t.currentTime;this.par.length&&this.par[0].te<e-.3&&(this.par=this.par.filter(n=>n.te>e-.3));for(let n=0;n<6&&this.im.t<e+VM;n++){let s=this.im;if(s.t<e+.012){let l=Math.ceil(s.a+1e-9)-s.a||1;s.a+=l,s.t+=l*pi,Math.abs(s.a%Be.blok)<1e-6&&(s.a=this.sonraki(s.a)),n--;continue}let r=Math.floor(s.a/Be.blok+1e-9),a=this.blok.get(r);if(!a||!a.buf){if(a&&a.bozuk){this.raw=null;return}this.coz(r);break}a.son=++this.sayac;let o=(r+1)*Be.blok;this.koy(s.a,o,s.t,a.buf),this.im={a:this.sonraki(o),t:s.t+(o-s.a)*pi}}this.coz(Math.floor(this.im.a/Be.blok+1e-9))}hazirla(...t){for(let e of t)this.coz(e)}renk(t){let e=this.c;if(!e)return;let n=e.currentTime,s=this.m,r=this.durak?[480,-11,.1]:this.islak?[360,0,.05]:s==="menu"?[900,-2,.3]:s==="bitti"?[3200,-2,.5]:s==="say"?[this.tavan,0,.3]:[this.tavan,0,.16];for(let l of this.f){let c=Math.max(60,l.value);l.cancelScheduledValues(n),l.setValueAtTime(c,n),s==="say"&&!this.durak?l.exponentialRampToValueAtTime(r[0],n+(t||.4)):l.setTargetAtTime(r[0],n,r[2])}let a=this.hal.gain,o=a.value;a.cancelScheduledValues(n),a.setValueAtTime(o,n),a.setTargetAtTime(WM*Sf(r[1]),n,s==="say"?.12:r[2])}kis(t,e=.12,n=.22){if(!this.c)return;let s=this.kisma.gain,r=this.c.currentTime;if(s.cancelAndHoldAtTime)s.cancelAndHoldAtTime(r);else{let a=s.value;s.cancelScheduledValues(r),s.setValueAtTime(a,r)}s.setTargetAtTime(Sf(-t),r,.012),s.setTargetAtTime(1,r+e,n)}mod(t){let e=this.m;if(t===e&&t!=="say")return;this.m=t;let n=this.c;if(!n)return;let s=n.currentTime;if(t==="menu")this.islak=!1,this.par.length?this.gecis(40,this.olcuBasi()):this.im={a:40,t:s+.08},this.hazirla(5,6,7,8);else if(t==="say"){let r=s+.04;this.islak=!1,this.ikinci=!1,this.vurus=r+_o,this.gecis(62.5,r),this.hazirla(7,8)}else t==="yaris"?Math.abs(s-this.vurus)>.6&&this.gecis(64,s+.015):t==="son"?this.gecis(63,this.olcuBasi()):t==="bitti"&&(this.islak=!1,this.kis(10,2.3,.6),this.gecis(40,this.olcuBasi(.4)));this.renk(_o),this.tik()}sayimYeri(){return this.c&&this.m==="say"&&this.par.length?_o-(this.vurus-this.c.currentTime):null}su(t){t!==this.islak&&(this.islak=t,this.renk())}dur(t){t!==this.durak&&(this.durak=t,this.renk())}setDuzey(t){this.duzey=t;try{localStorage.setItem("buzrc.muzik",String(t))}catch{}this.c&&this.duz.gain.setTargetAtTime(Nm[t],this.c.currentTime,.06)}};var wf=i=>Math.pow(10,i/20),Ge=(i,t,e)=>Math.min(e,Math.max(t,i)),ti=(i,t,e)=>{let n=Ge((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ae=(i,t)=>i+Math.random()*(t-i),nh=[0,.42,1],XM=-24,qM=jr.motor.oran,YM=jr.motor.ton,ZM=3.83,KM=.72,Um={perde:1,motor:1,disli:1,aktar:1,top:17.2,tok:1,alt:.35},ih=class{constructor(){this.level=2,this.ok=!1,this.raw=null,this.err="",this.v=Um,this.rs=0,this.st=0,this.servoT=0,this.wet=0,this.pingT=14,this.live=!1,this.bik=0,this.th0=0,this.hv=0,this.vu=!1,this.sus=!1,this.uyk=!1,this.muz=new th;try{let t=localStorage.getItem("buzrc.ses2");t!==null&&+t>=0&&+t<=2&&(this.level=+t)}catch{}}async load(t){try{let[e,n]=await Promise.all([t("ses.mp3"),t("ruzgar.mp3")]);this.raw=[e,n];let s=window.AudioContext||window.webkitAudioContext;if(!s){this.err="taray\u0131c\u0131 ses desteklemiyor";return}await this.build(new s)}catch(e){this.err=String(e&&e.message||e),console.warn("ses y\xFCklenemedi",e)}}async loadMuz(t){try{let e=await t("muzik.mp3");this.muz.yukle(e)}catch(e){console.warn("m\xFCzik y\xFCklenemedi",e)}}decode(t,e){return new Promise((n,s)=>{let r=t.decodeAudioData(e.slice(0),n,s);r&&r.catch&&r.catch(s)})}async build(t){let[e,n]=await Promise.all([this.decode(t,this.raw[0]),this.decode(t,this.raw[1])]);this.ctx=t,this.buf=e,this.wbuf=n;let s=e.getChannelData(0),r=Math.min(s.length,Math.round(e.sampleRate*.13)),a=0,o=0;for(let N=0;N<r;N++){let H=Math.abs(s[N]);H>o&&(o=H,a=N)}this.base=o>.12?a/e.sampleRate:.02;let l=(N,H)=>{let W=t.createGain();return W.gain.value=N,W.connect(H),W},c=(N,H,W,D)=>{let B=t.createBiquadFilter();return B.type=N,B.frequency.value=H,B.Q.value=W,B.connect(D),B},u=t.createWaveShaper(),h=2049,f=new Float32Array(h),d=.72;for(let N=0;N<h;N++){let H=N/(h-1)*2-1,W=Math.abs(H);f[N]=Math.sign(H)*(W<=d?W:d+(1-d)*Math.tanh((W-d)/(1-d)))}u.curve=f,u.connect(t.destination),this.btn=l(nh[this.level]*1.6,u),this.muz.kur(t,u),clearInterval(this.saat),t.startRendering||(this.saat=setInterval(()=>this.muz.tik(),200));let m=t.createDynamicsCompressor();m.threshold.value=-12,m.knee.value=10,m.ratio.value=6,m.attack.value=.005,m.release.value=.18,m.connect(l(wf(-ZM),u));let x=this.out=l(0,m),p=this.dog=l(0,u);this.fx=l(1.6,x);let g=t.createDelay(.02);g.delayTime.value=Math.floor(.006*t.sampleRate)/t.sampleRate,g.connect(p),this.fx.connect(l(.3,c("highpass",180,.6,g))),this.inc=l(1.6,x),this.sug=l(1,this.fx),this.ui=l(2.4,x),this.amb=l(1,x),this.far=c("lowpass",1700,.5,l(1.5,x));let _=l(0,x),M=c("peaking",1200,1.5,_),y=c("lowpass",2e3,.6,M),w=c("lowpass",2e3,.6,y);this.mg=_.gain,this.mf=[w.frequency,y.frequency],M.gain.value=-10,this.nt=M.frequency,this.mot=["motor0","motor1","motor2"].map(N=>this.loop(N,w)),this.sub=this.loop("motor2",w);let b=l(0,x),v=c("lowpass",3e3,.5,b);this.gg=b.gain,this.gf=v.frequency,this.gear=this.loop("disli",c("highpass",500,.5,v)),this.gear.g.value=this.gear.k;let S=l(0,x);this.dg=S.gain,this.drv=this.loop("aktar",S),this.drv.g.value=this.drv.k;let R=(N,H)=>{if(!t.createStereoPanner)return H;let W=t.createStereoPanner();return W.pan.value=N,W.connect(H),W},A=this.ty=l(1,x),P=c("highpass",300,.5,A);this.scr=[-.6,.6].map(N=>this.loop("kayma",R(N,P)));let I=c("lowpass",1100,.5,A);this.roll=this.loop("kayma",I),this.rollF=I.frequency,this.crk=this.loop("citir",A),this.snw=this.loop("kar",A),this.air=this.loop("hava",this.amb);let L=c("highpass",120,.7,this.amb);this.wind=[0,1].map(N=>{let H=t.createBufferSource();H.buffer=n,H.loop=!0,H.loopStart=.2,H.loopEnd=.2+jr.ruzgar.P;let W=t.createGain();W.gain.value=0,H.connect(W);let D=L;if(t.createStereoPanner){let B=t.createStereoPanner();B.pan.value=N?.75:-.75,B.connect(L),D=B}return W.connect(D),H.start(0,.2+(N?17.3:3.1)),W.gain}),this.ok=!0,this.setLevel(this.level)}loop(t,e){let n=this.ctx,s=jr.loops[t],r=n.createBufferSource(),a=n.createGain();return r.buffer=this.buf,r.loop=!0,r.loopStart=this.base+s.a+.12,r.loopEnd=r.loopStart+s.P,a.gain.value=0,r.connect(a),a.connect(e),r.start(0,r.loopStart+Math.random()*s.P*.9),{g:a.gain,r:r.playbackRate,k:wf(XM-s.dBA)}}play(t,e=1,n=1,s=0,r=0,a=this.fx){if(!this.ok||this.level===0)return;a===void 0&&(a=this.fx);let o=jr.ones[t];if(!o)return;let l=this.ctx,c=l.currentTime+r,u=l.createBufferSource(),h=l.createGain();if(u.buffer=this.buf,u.playbackRate.value=n,h.gain.value=e*wf(-o[2]),u.connect(h),s&&l.createStereoPanner){let f=l.createStereoPanner();f.pan.value=Ge(s,-1,1),h.connect(f),f.connect(a)}else h.connect(a);u.start(c,Math.max(0,this.base+o[0]-.003),o[1]+.006)}any(t,e){return t+Math.floor(Math.random()*e)}start(){if(this.ok){this.uyk=!1;try{if(this.ctx.state!=="running"&&this.ctx.resume){let t=this.ctx.resume();t&&t.catch&&t.catch(()=>{})}}catch{}}}setCar(t){this.v=Object.assign({},Um,t||{})}setLevel(t){this.level=t;try{localStorage.setItem("buzrc.ses2",String(t))}catch{}if(this.ok){let e=this.ctx.currentTime;this.sus||this.cikis(nh[t],.05),this.btn.gain.setTargetAtTime(nh[t]*1.6,e,.02)}}next(){return this.setLevel((this.level+2)%3),this.level}pause(t){this.sus=t,this.muz.dur(t),this.ok&&this.cikis(t?0:nh[this.level],.04)}cikis(t,e){for(let n of[this.out,this.dog])n.gain.setTargetAtTime(t,this.ctx.currentTime,e)}uyu(t){if(!this.ok||!this.ctx.suspend||this.ctx.startRendering||t===this.uyk)return;this.uyk=t;let e=this.ctx;if(t)setTimeout(()=>{this.uyk&&e.state==="running"&&e.suspend().catch(()=>{})},90);else if(e.state==="suspended"&&e.currentTime>0){let n=e.resume();n&&n.catch&&n.catch(()=>{})}}update(t,e,n){if(!this.ok)return;let s=this.ctx,r=s.currentTime,a=(O,F,G=.035)=>O.setTargetAtTime(F,r,G),o=this.v,l=t.speed;this.live=n;let c=n?Ge(t.thr+(t.brk>0&&t.vf<.6?.55*t.brk:0),0,1):0,u=Ge(t.rpm/o.top,0,1.3);this.rs+=(u-this.rs)*(1-Math.exp(-e*22));let h=this.rs;this.wet+=((t.wet?1:0)-this.wet)*(1-Math.exp(-e*(t.wet?9:3)));let f=1-this.wet,d=o.perde*(.17+.9*Math.pow(h,.82))*(1-.035*(1-c)),m=Math.log(d),x=ti(Math.log(.4),Math.log(.55),m),p=ti(Math.log(.68),Math.log(.9),m),g=[1-x,x*(1-p),x*p];for(let O=0;O<3;O++)a(this.mot[O].r,Ge(d/qM[O],.25,3),.03),a(this.mot[O].g,Math.sqrt(g[O])*this.mot[O].k,.04);a(this.sub.r,Ge(d*.5,.08,1.5),.03),a(this.sub.g,o.alt*this.sub.k,.05);let _=c>.6&&Math.abs(c-this.th0)<.2;this.th0+=(c-this.th0)*(1-Math.exp(-e*3)),this.bik+=((_?1:0)-this.bik)*(1-Math.exp(-e/(_?2.2:.22)));let M=1-.36*this.bik,y=.26+.74*Math.pow(c,.7),w=this.muz.duzey?.84:1;a(this.mg,n?KM*w*M*o.motor*ti(.012,.11,h)*y*(.55+.45*Math.min(1,h))*(.25+.75*f):0,.045),a(this.nt,Ge(YM*d,120,5e3),.03);let b=(650+4700*Math.min(1.1,h)*(.42+.58*c)+700*c)*(.12+.88*f);a(this.mf[0],b,.05),a(this.mf[1],b*1.25,.05),a(this.gear.r,Ge(d*.92,.2,2.6),.03),a(this.gg,n?.24*w*M*o.disli*ti(.03,.32,h)*(.5+.5*Math.min(1,h))*(.6+.4*c)*f:0,.05),a(this.gf,1500+5e3*Math.min(1,h),.06),a(this.drv.r,Ge(Math.sqrt(o.perde)*(.78+.47*Math.min(1.1,h)),.6,1.5),.05),a(this.dg,n?.72*w*M*o.aktar*ti(.02,.25,h)*(.45+.55*c)*f:0,.05);let v=0,S=0,R=0,A=0,P=0,I=0,L=[0,0];for(let O=0;O<4;O++){let F=t.wh[O];if(!F.on)continue;P++;let G=Math.min(9,F.slip);F.t===2?R+=1:(I+=G,L[O%2]+=G,F.t===3?A+=1:F.t===0?v+=1:S+=1)}let N=I/4,H=(S+A)/4,W=n||l>.5?1:0;for(let O=0;O<2;O++){let F=this.scr[O],G=L[O]/2;a(F.g,W*F.k*1.2*ti(.7,6.5,G)*(.75+.5*H)*f,.05),a(F.r,Ge(.82+.045*G+.008*l+.03*O,.8,1.4),.08)}a(this.roll.g,W*this.roll.k*.55*(P/4)*ti(.8,13,l)*(v+S+A>0?1:.3),.07),a(this.roll.r,Ge(.55+.03*l,.5,1.1),.1),a(this.rollF,500+75*l,.1),a(this.crk.g,W*this.crk.k*(.55*(S/4)*ti(1,10,l)+1.1*(A/4)*(.5+.5*ti(0,5,l))),.06),a(this.crk.r,Ge(.85+.02*l,.8,1.3),.1),a(this.snw.g,W*this.snw.k*1.3*(R/4)*ti(.4,7,l+N),.05),a(this.snw.r,Ge(.85+.025*l,.8,1.35),.1),R>this.sn0&&l>2.5&&n&&this.play(this.any("kar",5),Ge(.25+.05*l,.3,.9),Ae(.9,1.15),Ae(-.3,.3)),this.sn0=R,this.hv=P===0&&!t.wet?this.hv+e:0,P?this.vu=!1:n&&!this.vu&&this.hv>.05&&l>4&&t.v[1]>.8&&(this.vu=!0,this.play("vuu",Ge(.6+.08*l,.7,1.4),Ae(.86,1.04),Ae(-.15,.15))),this.muz.su(n&&!!t.wet),this.muz.tik(),a(this.air.g,this.air.k*.22*ti(2.5,17,l)*(.3+.7*f),.25),a(this.air.r,Ge(.85+.012*l,.8,1.15),.3);let D=.75+.22*Math.sin(r*.13)+.13*Math.sin(r*.31+1);a(this.wind[0],D,.6),a(this.wind[1],D*.9,.6),this.servoT-=e;let B=Math.abs(t.steer-this.st)/Math.max(e,.001);this.st=t.steer,n&&B>2.6&&this.servoT<=0&&!t.wet&&(this.servoT=Ae(.16,.3),this.play(this.any("servo",4),Ge(.14+.03*B,.16,.42)*o.motor,Ae(.92,1.12),0,0,this.inc)),this.pingT-=e*(n?.6+.9*ti(3,14,l):.35),this.pingT<0&&(this.pingT=Ae(11,24),this.sing(Ae(.5,1)))}sing(t=1,e=0){this.play(this.any("ping",5),.3*t,Ae(.72,1.12),Ae(-.7,.7),e,this.far)}kirinti(t){let e=3+Math.floor(4*t),n=.03;for(let s=0;s<e;s++)n+=Ae(.025,.09),this.play(this.any("cat",4),Ae(.1,.26)*(.55+.6*t),Ae(1.7,2.7),Ae(-.6,.6),n)}land(t,e){let n=this.v.tok;this.play(this.any("tok",5),Ge(.82+1.05*t,0,1.9)*n,Ae(.86,1.08)/(.75+.25*n)),t>.4&&this.play(Math.random()<.5?"gum1":"gum2",Ge(.45+.9*t,0,1.4)*n,Ae(.86,1.1)),e?this.play(this.any("kar",5),.7+.5*t,Ae(.85,1.05)):t>.42&&(this.play("gum0",.42+.6*t,Ae(.85,1.1)),this.kirinti(t),t>.6&&Math.random()<.7&&this.sing(1.3,.12)),this.muz.kis(1.5+3*t,.09,.2)}hit(t){this.play(this.any("carp",6),Ge(.36+.38*t,0,.95),Ae(.88,1.12),Ae(-.25,.25)),t>1.4&&this.play("gum1",.7,Ae(.95,1.15)),this.muz.kis(2+2*Math.min(1.5,t),.08,.2)}crack(t=1){this.play(this.any("cat",6),Ge(.5+.5*t,0,1.05),Ae(.82,1.25),Ae(-.35,.35)),Math.random()<.35*t&&this.kirinti(.25)}splash(){if(this.ok){let t=this.sug.gain,e=this.ctx.currentTime;t.cancelScheduledValues(e),t.setValueAtTime(1,e),t.setTargetAtTime(.36,e+.55,.1)}this.play("su0",1.35,1,0,0,this.sug),this.play(Math.random()<.5?"su2":"su3",.75,Ae(.9,1.05),Ae(-.3,.3),.07),this.play(this.any("cat",6),.65,.8,0,.02),this.play("kab",.4,Ae(.94,1.06),0,.5),this.muz.kis(5,.3,.35)}geri(){this.muz.su(!1),this.play("bip",.8,1.12,0,.02,this.ui)}beep(t){this.play(t?"basla":"say",1,1,0,0,this.ui)}arm(){this.play("bip",.9,1,0,0,this.ui)}lap(t,e){this.muz.kis(3,.25,.3),this.play(t?"turiyi":"tur",1.25,1,0,0,this.ui),e&&(this.play("can",.85,1,0,this.muz.sekizlik(.22)||.25),this.muz.mod("son"))}finish(t){this.muz.mod("bitti"),this.play(t?"rekor":"bitis",1.5,1,0,.12,this.ui)}ters(){this.play("ters",1,1,0,0,this.ui)}tikla(t=0,e=0){this.play(t===1?"sec":t===2?"cik":"tik",1,Math.pow(2,[0,2,4,7,9,12,14,16][e%8]/12),0,0,this.btn)}};var Nn=[1,.85,.72,.6,.5,.42,.35],JM=[16.67,13.33,11.11,10,8.33,6.94,6.06];function Fm(i,t={}){let e=Nn.length,n=t.budget||42e5,s=g=>{let _=0;for(;_<e-1&&i*Nn[_]*Nn[_]>g*1.06;)_++;return _},r=s(n),a=[],o=0,l=20,c=0,u=0,h=0,f=12,d=-1,m=16.67,x=-1,p=0;return{get scale(){return Nn[r]},get level(){return r},get probing(){return d>=0},get wait(){return f},get ref(){return x},resize(g){let _=i*Nn[r]*Nn[r];i=g,r=s(Math.max(_,1)),a=[],o=0,l=8,c=0,u=0,h=0,d=-1,x=-1},cap(g){return x<0||x>=r||Math.abs(g-33.33)>2.4||Math.abs(p-33.33)>2.4?!1:(r=x,x=-1,a=[],o=0,l=8,c=0,u=0,h=0,d=-1,!0)},feed(g){if(l>0){if(l--,c+=g,c<700)return!1;l=0}a.push(g),o+=g;let _=a.length;if(_<(d>=0?12:30)&&!(o>=1200&&_>=8))return!1;a.sort((b,v)=>b-v);let M=a[_>>1],y=o;a=[],o=0,M<m&&(m=Math.max(6,M));let w=r;if(d>=0)M>Math.max(m*1.13,m+1.6)?(r=d,f=Math.min(300,Math.max(20,f)*3)):f=Math.max(6,f*.5),d=-1,h=0,u=0;else if(M>40&&r<e-1){x<0&&(x=r,p=M);let b=Nn[r]*Nn[r]*15.5/M*1.15,v=Math.min(e-1,r+2);for(;v<e-1&&Nn[v]*Nn[v]>b;)v++;r=v,u=0,h=0}else if(M>19.5&&r<e-1)x<0&&(x=r,p=M),h=0,++u>=2&&(r++,u=0);else{u=0,M<=19.5&&(x=-1);let b=JM.some(v=>Math.abs(m-v)<v*.035);r>0&&b&&M<Math.max(m*1.05,m+.7)?(h+=y/1e3,h>=f&&(d=r,r--,h=0)):h=0}return r!==w?(l=d>=0?6:8,c=0,!0):!1}}}var Ef=new URLSearchParams(location.search),Bm=location.hash||"",Om=Ef.has("tel")?Ef.get("tel"):(/tel=?([01])/.exec(Bm)||[])[1],$M=i=>{try{return matchMedia(i).matches}catch{return!1}},jM=(navigator.maxTouchPoints||0)>0&&$M("(pointer:coarse)"),rn=Om!=null?Om!=="0":jM,zm=Ef.has("olc")||/olc/.test(Bm);function km(i){let t={steer:0,throttle:0,brake:0,hand:0},e=i.querySelector(".dky"),n=e.firstElementChild,s={gaz:i.querySelector("#dkgaz"),fren:i.querySelector("#dkfren"),el:i.querySelector("#dkel")},r=58,a=new Map,o=null,l=0,c=!1,u=(x,p)=>{let g=null,_=30;for(let M in s){let y=s[M].getBoundingClientRect(),w=Math.hypot(x-y.left-y.width/2,p-y.top-y.height/2)-y.width/2;w<_&&(_=w,g=M)}return g},h=()=>{let x=new Set(a.values());t.throttle=x.has("gaz")?1:0,t.brake=x.has("fren")?1:0,t.hand=x.has("el")?1:0;for(let p in s)s[p].classList.toggle("bas",x.has(p))},f=x=>{let p=x/r,g=Math.abs(p);t.steer=g<.08?0:-Math.sign(p)*Math.pow((g-.08)/.92,1.2),n.style.transform="translateX("+x.toFixed(1)+"px)"},d=(x,p)=>{let g=i.getBoundingClientRect();e.style.left=x-g.left+"px",p!=null&&(e.style.top=p-g.top+"px")},m=x=>{x===o?(o=null,f(0),e.classList.remove("tut"),e.style.left=e.style.top=""):a.delete(x)&&h()};i.addEventListener("pointerdown",x=>{if(x.pointerType==="mouse")return;x.preventDefault();try{i.setPointerCapture(x.pointerId)}catch{}let p=x.clientX,g=x.clientY,_=u(p,g);!_&&o===null&&p<innerWidth/2!==c?(o=x.pointerId,l=p,d(p,g),e.classList.add("tut"),f(0)):(a.set(x.pointerId,_),h())}),i.addEventListener("pointermove",x=>{if(x.pointerId===o){let p=x.clientX-l;p>r?(l=x.clientX-r,p=r,d(l)):p<-r&&(l=x.clientX+r,p=-r,d(l)),f(p)}else if(a.has(x.pointerId)){let p=u(x.clientX,x.clientY);p!==a.get(x.pointerId)&&(a.set(x.pointerId,p),h())}});for(let x of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(x,p=>m(p.pointerId));return i.addEventListener("contextmenu",x=>x.preventDefault()),i.addEventListener("touchstart",x=>x.preventDefault(),{passive:!1}),{S:t,reset(){o=null,a.clear(),h(),f(0),e.classList.remove("tut"),e.style.left=e.style.top=""},get ters(){return c},set ters(x){c=!!x}}}var{clamp:sh,smooth:nr}=Rn,QM=i=>Math.atan2(Math.sin(i),Math.cos(i)),t1=(i,t,e,n)=>{let s=i[0]-t,r=(i[1]+e*s)*n,a=Math.exp(-e*n);return i[0]=t+(s+r)*a,i[1]=(i[1]-e*r)*a,i[0]},e1={yon:4.6,yol:.62,ileri:.3,yer:3.4,bak:5,boy:2.6,uzak:2.6,yan:2.2,yatma:2.2,fov:1.8,kar:7,in:3};function Hm(i=e1){let t={},e={p:[0,0,0],l:[0,0,0],fov:62,yatma:0},n=!0;function s(r,{c:a,P:o,K:l,h0:c,blend:u=1,orbit:h=0,aim:f={nx:0,ny:0},en:d=1.6,fovSimdi:m=62}){let x=(wt,Gt,te)=>n||!t[wt]?(t[wt]=[Gt,0],Gt):t1(t[wt],Gt,te,r),p=a.R,g=a.speed,_=a.vf||0,M=sh(g/13,0,1),y=p[2],w=p[8],b=Math.hypot(y,w)||1;y/=b,w/=b;let v=nr(1.2,5,g)*nr(0,2,_)*.72;g>.5&&(y=y*(1-v)+a.v[0]/g*v,w=w*(1-v)+a.v[2]/g*v);let S=Math.hypot(y,w)||1;y/=S,w/=S;let R=Ie(a.s+1+g*i.ileri),A=nr(.35,.85,y*R.tx+w*R.tz)*nr(2,6,g)*i.yol;y=y*(1-A)+R.tx*A,w=w*(1-A)+R.tz*A;let P=t.yon&&!n?t.yon[0]:Math.atan2(y,w),I=x("yon",P+QM(Math.atan2(y,w)-P),i.yon),L=Math.sin(I),N=Math.cos(I),H=sh(o[1]-c,-.05,3),W=x("yer",H>0?H*.3:H,i.yer),D=x("bak",H>0?H*.72:H,i.bak),B=c+D,O=nr(-24,-8,Te(a.s,Se.s0))*(1-nr(-2,5,Te(a.s,Se.s1))),F=x("boy",(.37-.06*M)*l.yuk*(1-O)+1.02*O,i.boy),G=x("uzak",(.84+.2*M)*l.uzak+.62*O,i.uzak),tt=x("on",1.25+.5*M+.9*O,i.uzak),bt=x("bh",.08*l.yuk*(1-O),i.boy),X=x("yan",sh(-a.w[1]*.075*M,-.2,.2),i.yan),ot=x("fov",62+10*M*M,i.fov),at=e.p,Mt=e.l;at[0]=o[0]-L*G+N*X,at[1]=W+F,at[2]=o[2]-N*G-L*X,Mt[0]=o[0]+L*tt,Mt[1]=B+bt,Mt[2]=o[2]+N*tt;let mt=x("nx",f.nx,6),Ft=x("ny",f.ny,6);if(u<1){let wt=(1.55+.25*Math.sin(h*.7))*l.uzak,Gt=Math.sin(h)*wt,te=-c+(.3+.08*Math.sin(h*.43))*l.yuk,Wt=Math.cos(h)*wt,Ne=Math.hypot(Gt,te,Wt),me=Math.tan(m*Math.PI/360),$e=u*u*(3-2*u),ee=(je,_e)=>je+(_e-je)*$e;at[0]=ee(o[0]+Gt,at[0]),at[1]=ee(B+te,at[1]),at[2]=ee(o[2]+Wt,at[2]),Mt[0]=ee(o[0]-Math.cos(h)*Ne*mt*me*d,Mt[0]),Mt[1]=ee(B+.04-Ne*Ft*me,Mt[1]),Mt[2]=ee(o[2]+Math.sin(h)*Ne*mt*me*d,Mt[2]),ot=ee(50,ot)}let oe=0;if(u>0)for(let wt=0;wt<12;wt++){let Gt=wt*.5,te=Ss(at[0]+L*Gt,at[2]+N*Gt)+.16-at[1];te>0&&(oe=Math.max(oe,te*(1-nr(1.2,5.6,Gt))))}else oe=Math.max(0,Ss(at[0],at[2])+.16-at[1]);return at[1]+=x("kar",oe,oe>(t.kar?t.kar[0]:0)?i.kar:i.in),at[1]=Math.max(at[1],Ss(at[0],at[2])+.09),e.fov=ot,e.yatma=x("yatma",sh(a.beta*.07*M,-.05,.05),i.yatma)*u,n=!1,e}return{yaz:s,S:t,get init(){return!n},set init(r){n=!r}}}var{clamp:To,smooth:NE}=Rn,Nt=i=>document.getElementById(i),Cs=new URLSearchParams(location.search),As=3,fh=location.hash==="#demo"||Cs.has("demo"),Vm=Cs.has("elle"),ca=Cs.get("kalite"),ns=i=>{if(i==null||!isFinite(i))return"\u2013";let t=Math.floor(i/60),e=i-t*60;return(t?t+":"+(e<10?"0":""):"")+e.toFixed(2).replace(".",",")},Ye=(i,t)=>{i._t!==t&&(i._t=t,i.textContent=t)},n1=0,Ff=i=>{if(i=String(i&&i.message||i||""),!i||/ResizeObserver/.test(i)||n1++)return;let t=Nt("hata");t&&(t.textContent="Bir hata oldu: "+i.slice(0,200),t.hidden=!1)},$m=(i,t)=>/oyun\.js/.test(String(t||"")+" "+String(i&&i.stack||""));addEventListener("error",i=>{$m(i.error,i.filename)&&Ff(i.error||i.message)});addEventListener("unhandledrejection",i=>{$m(i.reason)&&Ff(i.reason)});var Ps=Nt("c"),De=new Fc({canvas:Ps,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});De.autoClear=!1;De.outputColorSpace=ks;De.toneMapping=jn;De.setClearColor(10466516,1);var lh=[];De.debug.onShaderError=(i,t,e,n)=>{let s=i.getShaderInfoLog(n)||i.getShaderInfoLog(e)||i.getProgramInfoLog(t);lh.push(s),console.error("g\xF6lgelendirici hatas\u0131: "+s),Ff("ekran kart\u0131 sahnenin bir par\xE7as\u0131n\u0131 \xE7izemedi ("+String(s).split(`
`)[0].slice(0,120)+")")};Ps.addEventListener("webglcontextlost",i=>{i.preventDefault();try{rr(!0)}catch{}let t=Nt("hata");t&&(t.textContent="G\xF6r\xFCnt\xFC ba\u011Flant\u0131s\u0131 koptu. Geri gelmezse sayfay\u0131 yenile.",t.hidden=!1)});Ps.addEventListener("webglcontextrestored",()=>location.reload());var Ki=new us,ce=new vn(62,1.6,.06,9e3),ji=new vn;ji.matrixAutoUpdate=!1;ji.matrixWorldAutoUpdate=!1;ji.layers.set(nn);var On={uRefl:{value:null},uReflZ:{value:null},uReflM:{value:new re},uReflK:{value:new jt},uReflS:{value:new St},uCarA:{value:[0,1,2,3].map(()=>new jt(0,0,9,0))},uCarB:{value:[0,1,2,3].map(()=>new jt(0,1,.003,0))},uCarC:{value:[0,1,2,3].map(()=>new jt(.115,.235,.152,.172))},uCars:{value:1}},Of=Cs.get("hdr")!=="0"&&(De.extensions.has("EXT_color_buffer_half_float")||De.extensions.has("EXT_color_buffer_float")),wo=Of?En:hn;go.type=wo;var gh=4;try{let i=De.getContext(),t=i.getInternalformatParameter(i.RENDERBUFFER,Of?i.RGBA16F:i.RGBA8,i.SAMPLES);gh=Cs.has("msaa")?+Cs.get("msaa"):t&&t.length?Math.max(...t):0}catch{}go.msaa=Math.min(4,gh);var i1=[4,4,2,2,0,0,0],s1=[.6,.6,.52,.5,.46,.42,.4];rn&&document.documentElement.classList.add("touch");var Qi,ar,Ji,dh,Tf=0,Af=0,Ci=1,Gm=0,Fn=null,jm=new ve;jm.setAttribute("position",new Ht(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var Bf=(i,t)=>{let e=new ie({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:i}),n=new $t(jm,e);n.frustumCulled=!1;let s=new us;return s.add(n),{s,u:t,run(r){De.setRenderTarget(r),De.render(s,ce)}}},Rf=Bf("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++){ vec2 o = vec2(float(i/2)*2.-1., mod(float(i), 2.)*2.-1.)*px; vec3 s = min(texture2D(t, vU+o).rgb, vec3(6.)); float l = max(s.r, max(s.g, s.b)); c += s*smoothstep(.85, 1.35, l); } gl_FragColor = vec4(c*.25, 1.); }",{t:{value:null},px:{value:new St}}),ta=Bf("uniform sampler2D t; uniform vec2 d; varying vec2 vU; void main(){ vec3 c = texture2D(t, vU).rgb*.227; c += (texture2D(t, vU+d*1.385).rgb+texture2D(t, vU-d*1.385).rgb)*.316; c += (texture2D(t, vU+d*3.231).rgb+texture2D(t, vU-d*3.231).rgb)*.070; gl_FragColor = vec4(c, 1.); }",{t:{value:null},d:{value:new St}}),or=Bf(`uniform sampler2D t, b; uniform vec4 k; varying vec2 vU;
  float h(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  void main(){ vec3 c = texture2D(t, vU).rgb+texture2D(b, vU).rgb*.30; c *= k.x; vec2 q = vU-.5; c *= 1.-k.y*dot(q, q)*1.6;
    const float a = .55; c = mix(c, a+(1.-a)*tanh((c-a)/(1.-a)), step(a, c)); c = mix(c*12.92, 1.055*pow(max(c, vec3(1e-5)), vec3(1./2.4))-.055, step(.0031308, c));
    c += (h(gl_FragCoord.xy+k.z)-.5)/255.; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},b:{value:null},k:{value:new jt(1.12,.16,0,0)}});function Qm(){let i=Math.min(window.devicePixelRatio||1,2),t=Math.max(2,Math.round(Ps.clientWidth*i)),e=Math.max(2,Math.round(Ps.clientHeight*i));if(t===Tf&&e===Af&&Qi&&Gm===Ci)return;(t!==Tf||e!==Af)&&(ca||(Fn?Fn.resize(t*e):Fn=Fm(t*e,rn?{budget:115e4}:{}),Ci=Fn.scale));let n=rn?ca?Math.max(0,Nn.findIndex(u=>u<=Ci+.001)):Fn.level:0;Tf=t,Af=e,De.setSize(t,e,!1);let s=Math.max(2,Math.round(t*Ci)),r=Math.max(2,Math.round(e*Ci));for(let u of[Qi,ar,Ji,dh])u&&u.dispose();Qi=new qe(s,r,{type:wo,samples:Math.min(gh,rn?i1[n]:4),depthBuffer:!0}),Gm=Ci;let a=rn?s1[n]:.6,o=Math.max(2,Math.round(s*a)),l=Math.max(2,Math.round(r*a));ar=new qe(o,l,{type:wo,generateMipmaps:!0,minFilter:In,magFilter:Fe,depthTexture:new li(o,l,Gn)});let c={type:wo,depthBuffer:!1,minFilter:Fe,magFilter:Fe};Ji=new qe(s>>2||1,r>>2||1,c),dh=new qe(s>>2||1,r>>2||1,c),On.uRefl.value=ar.texture,On.uReflZ.value=ar.depthTexture,On.uReflS.value.set(o,l),ce.aspect=t/e,ce.updateProjectionMatrix()}var Cf=new re().makeScale(1,-1,1),r1=new re().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Mo(){Qm(),ce.updateMatrixWorld(),ji.projectionMatrix.copy(ce.projectionMatrix),ji.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ji.matrixWorld.copy(ce.matrixWorld).premultiply(Cf),ji.matrixWorldInverse.copy(ce.matrixWorldInverse).multiply(Cf),On.uReflM.value.copy(r1).multiply(ce.projectionMatrix).multiply(ce.matrixWorldInverse).multiply(Cf),On.uReflK.value.set(ce.near,ce.far,.5/Math.tan(ce.fov*Math.PI/360),ce.aspect),Zi.value=1,De.setRenderTarget(ar),De.clear(),De.render(Ki,ji),Zi.value=0,De.setRenderTarget(Qi),De.clear(),De.render(Ki,ce),Rf.u.t.value=Qi.texture,Rf.u.px.value.set(1/Qi.width,1/Qi.height),Rf.run(Ji),ta.u.t.value=Ji.texture,ta.u.d.value.set(1/Ji.width,0),ta.run(dh),ta.u.t.value=dh.texture,ta.u.d.value.set(0,1/Ji.height),ta.run(Ji),or.u.t.value=Qi.texture,or.u.b.value=Ji.texture,or.u.k.value.z=performance.now()%1e3*.37,or.run(null)}var It=new Wc,Dt=new ih,is=new jc,qn={},sr,Pi,If,ph,Lf,se="load",es=!1,na=0,mh=0,t0=0,Es=0,ia=0,aa=[],ha=null,rh=0,Zn=0,fn=null,$i={},ye=Mn[0],ts=0,Df=[0,1,2,3,4,5].map(()=>new jt(0,0,-99,0)),a1=0,Nf=(i,t,e)=>{Df[a1++%6].set(i,t,Zn,e)},ei={p:[0,0,0],q:[0,0,0,1],e:[0,0,0,0],a:[0,0,0,0],st:0},Un={p:[0,0,0],q:[0,0,0,1],v:[0,0,0],wh:[0,1,2,3].map(()=>({e:0,ang:0})),steer:0,brk:0},Co=()=>{let i=It.car;for(let t=0;t<3;t++)ei.p[t]=i.p[t];for(let t=0;t<4;t++)ei.q[t]=i.q[t],ei.e[t]=i.wh[t].e,ei.a[t]=i.wh[t].ang;ei.st=i.steer};function o1(i){let t=It.car,e=1-i;for(let a=0;a<3;a++)Un.p[a]=ei.p[a]*e+t.p[a]*i,Un.v[a]=t.v[a];let n=0;for(let a=0;a<4;a++)n+=ei.q[a]*t.q[a];let s=n<0?-1:1,r=0;for(let a=0;a<4;a++)Un.q[a]=ei.q[a]*e+t.q[a]*i*s,r+=Un.q[a]**2;r=1/Math.sqrt(r);for(let a=0;a<4;a++)Un.q[a]*=r;for(let a=0;a<4;a++){Un.wh[a].e=ei.e[a]*e+t.wh[a].e*i;let o=t.wh[a].ang-ei.a[a];o>3.14&&(o-=6.283185307),o<-3.14&&(o+=6.283185307),Un.wh[a].ang=ei.a[a]+o*i}Un.steer=ei.st*e+t.steer*i,Un.brk=t.brk}var Wm=!0,Rs=null;function l1(){if(ha)return ha(It.car);let i=(qn.ArrowLeft||qn.KeyA?1:0)-(qn.ArrowRight||qn.KeyD?1:0),t=qn.ArrowUp||qn.KeyW?1:0,e=qn.ArrowDown||qn.KeyS?1:0,n=qn.Space?1:0,s=null;if(Wm&&navigator.getGamepads)try{s=navigator.getGamepads()[0]}catch{Wm=!1}if(s&&s.connected){let r=s.axes[0]||0;Math.abs(r)>.08&&(i=-r),t=Math.max(t,s.buttons[7]?s.buttons[7].value:0),e=Math.max(e,s.buttons[6]?s.buttons[6].value:0),s.buttons[0]&&s.buttons[0].pressed&&(n=1)}if(Rs){let r=Rs.S;r.steer&&(i=r.steer),t=Math.max(t,r.throttle),e=Math.max(e,r.brake),r.hand&&(n=1)}return{steer:i,throttle:t,brake:e,hand:n}}var ua=Hm(),c1=new k,Uf={nx:.45,ny:-.1};function Ao(){let i=Nt("menu").hidden?Nt("son").hidden?null:Nt("son"):Nt("menu"),t=Ps.clientWidth||1,e=Ps.clientHeight||1,n=t*.72,s=e*.56;if(i){let r=i.firstElementChild.getBoundingClientRect();t-r.right>=.34*t?(n=(r.right+t)/2,s=e*.56):r.top>=.2*e?(n=t/2,s=r.top*.62):(n=t/2,s=Math.max(r.top*.6,e*.1))}Uf.nx=n/t*2-1,Uf.ny=1-s/e*2}var h1=i=>ce.aspect>=1.45?i:Math.min(98,Math.atan(Math.tan(i*Math.PI/360)*1.45/ce.aspect)*360/Math.PI);function e0(i){let t=ua.yaz(i,{c:It.car,P:Un.p,K:ye.kam,h0:ye.fiz.h0,blend:Es,orbit:t0,aim:Uf,en:ce.aspect,fovSimdi:ce.fov});ce.position.set(t.p[0],t.p[1],t.p[2]),ce.up.set(0,1,0),ce.lookAt(c1.set(t.l[0],t.l[1],t.l[2])),ce.rotateZ(t.yatma);let e=h1(t.fov);Math.abs(ce.fov-e)>.01&&(ce.fov=e,ce.updateProjectionMatrix())}var Yn={lap:Nt("tur"),lt:Nt("turs"),tt:Nt("top"),v:Nt("hiz"),b:Nt("eniyi"),msg:Nt("msg"),big:Nt("say")},sa=0,Xm=-9,Eo=(i,t=1.6)=>{Ye(Yn.msg,i),Yn.msg.hidden=!i,sa=t};function oa(i){for(let t of["yuk","menu","son","dur"])Nt(t).hidden=t!==i;Nt("hud").hidden=!(se==="race"||se==="count"||se==="finish"&&i!=="son")}function qm(){se="menu",Dt.muz.mod("menu"),It.reset(),Co(),Es=0,ua.init=!1,is.clear(),Pi.userData.clear(),oa("menu"),n0(),Ao(),rn||Nt("basla").focus()}function ra(i,t=ts){ye=Yp(i),ts=(t%js.length+js.length)%js.length,It.setCar(ye.fiz),Co(),ia=It.ev.length,sr.setCar(ye,js[ts][1],js[ts][2]),Dt.setCar(ye.ses),On.uCarC.value[0].set(ye.gor.golge[0],ye.gor.golge[1],ye.fiz.tw,ye.fiz.wb),On.uCarB.value[0].z=.003*(ye.fiz.r/.078)**2,fn=$i[ye.id]||null,is.clear(),Pi&&Pi.userData.clear(),ua.init=!1;try{localStorage.setItem("buzrc.arac",ye.id),localStorage.setItem("buzrc.renk",String(ts))}catch{}n0()}var Ym=i=>"rgb("+i.map(t=>Math.round(255*Math.pow(Math.min(1,t*1.15),1/2.2))).join(",")+")";function n0(){let i=Nt("araclar"),t=Nt("renkler");i&&(i.childElementCount||(Mn.forEach(e=>{let n=document.createElement("button");n.type="button",n.textContent=e.kisa,n.setAttribute("role","radio"),n.dataset.id=e.id,n.onclick=()=>{se==="menu"&&(Dt.start(),ra(e.id),Dt.arm())},i.append(n)}),js.forEach((e,n)=>{let s=document.createElement("button");s.type="button",s.setAttribute("role","radio"),s.setAttribute("aria-label",e[0]),s.title=e[0],s.style.background="linear-gradient(135deg,"+Ym(e[1])+" 0 62%,"+Ym(e[2])+" 62%)",s.onclick=()=>{se==="menu"&&(Dt.start(),ra(ye.id,n),Dt.tikla(1,n))},t.append(s)}),Nt("guc").replaceChildren(...qp.map(e=>{let n=document.createElement("div"),s=document.createElement("span"),r=document.createElement("i"),a=document.createElement("b");return s.textContent=e,r.append(a),n.append(s,r),n}))),[...i.children].forEach(e=>{let n=e.dataset.id===ye.id;e.setAttribute("aria-checked",n),e.tabIndex=n?0:-1}),[...t.children].forEach((e,n)=>{e.setAttribute("aria-checked",n===ts),e.tabIndex=n===ts?0:-1}),Ye(Nt("aracad"),ye.ad+" \xB7 "+ye.tur+" \xB7 "+ye.kmh+" km/sa"),[...Nt("guc").children].forEach((e,n)=>{e.lastChild.firstChild.style.width=ye.guc[n]*20+"%"}),Ye(Nt("rekor"),fn?ye.kisa+" ile en iyi s\xFCren "+ns(fn.t)+" \xB7 en iyi tur "+ns(fn.l):""),Ao())}function ir(){if(se!=="count"){if(Dt.start(),o0()){lr=!0,Nt("cevir").hidden=!1;return}lr=!1,xh=Ro=0,It.reset(),Co(),is.clear(),Pi.userData.clear(),aa=[],ia=It.ev.length,se="count",na=So=0,la=performance.now(),es=!1,oa(""),Yn.big.hidden=!1,Ye(Yn.big,"3"),Dt.pause(!1),Dt.muz.mod("say"),Dt.beep(0),Eo("")}}function u1(){se="finish",mh=0,It.run=!1;let i=It.total,t=It.best,e=!1;!fh&&(!fn||i<fn.t)?(fn={t:i,l:fn?Math.min(fn.l,t):t},e=!0):!fh&&fn&&t<fn.l&&(fn.l=t),fn&&($i[ye.id]=fn);try{localStorage.setItem("buzrc.eniyi."+2+"."+ye.id,JSON.stringify(fn))}catch{}Dt.finish(e),Ye(Nt("sons"),ns(i)),Ye(Nt("sonr"),ye.ad+" \xB7 "+(e?"yeni en iyi s\xFCren":fn?"en iyi s\xFCren "+ns(fn.t):"")),Nt("sont").replaceChildren(...aa.map((n,s)=>{let r=document.createElement("li");return r.textContent="Tur "+(s+1)+"  "+ns(n),n===Math.min(...aa)&&(r.className="iyi"),r})),Ye(Nt("sond"),(It.falls?It.falls+" kez suya d\xFC\u015Ft\xFCn \xB7 ":"Suya hi\xE7 d\xFC\u015Fmedin \xB7 ")+"en y\xFCksek h\u0131z "+Math.round(It.maxV*3.6)+" km/sa"+(zm&&Ro?" \xB7 "+Math.round(1e3*Ro/xh)+" kare/sn, kalite "+(Fn&&!ca?Fn.level+1:"\u2013")+"/"+Nn.length+(Ts?", 30 s\u0131n\u0131r\u0131":""):""))}var ah=0,Zm=-9;function f1(i){let t=It.car;if(se!=="race"||It.pen>0||t.wet){ah=0;return}let e=Ie(t.s);ah=t.v[0]*e.tx+t.v[2]*e.tz<-1.2?ah+i:0,ah>1.2&&sa<=.12&&(Eo("Ters y\xF6n",.8),Zn-Zm>1.5&&(Zm=Zn,Dt.ters()))}function d1(){let i=It.car;for(;ia<It.ev.length;ia++){let t=It.ev[ia];if(t.k==="splash")is.splash(t.x,t.z,i.v[0],i.v[2],To(t.v/8,.5,1.3)),Nf(t.x,t.z,1),Dt.splash();else if(t.k==="fall")Eo("Suya d\xFC\u015Ft\xFCn \xB7 3 sn",2.6);else if(t.k==="back"){for(let e=0;e<4;e++)Pi.userData.cut(e);ua.init=Es<1?ua.init:!1,Co(),Dt.geri()}else t.k==="lap"?(aa.push(It.last),It.lap<=As&&Dt.lap(aa.length>1&&It.last<=Math.min(...aa),It.lap===As),It.lap<=As&&Eo("Tur "+(It.lap-1)+" \xB7 "+ns(It.last)+(It.lap===As?" \xB7 son tur":""),2.4)):t.k==="air"&&t.a>.34&&Eo(t.a.toFixed(2).replace(".",",")+" sn havada",1.3)}It.ev.length>400&&(It.ev.length=0,ia=0)}function bo(i){let t=It.car,e=se==="race"||se==="count"||se==="finish";is.wheel(t,i);for(let n=0;n<4;n++){let s=t.wh[n];if(!s.on||s.t===3||s.t===4||s.t<0){Pi.userData.cut(n);continue}let r=s.t===2?.7:To((s.slip-.6)*.16,0,.6)+(s.t===1?.09:0);if(r<.03){Pi.userData.cut(n);continue}let a=n<2?t.R[2]*Math.cos(t.steer)+t.R[0]*Math.sin(t.steer):t.R[2],o=n<2?t.R[8]*Math.cos(t.steer)+t.R[6]*Math.sin(t.steer):t.R[8];Pi.userData.add(n,s.gx,s.gy+.0025,s.gz,a,o,ye.gor.iz,r),s.f>=0&&Zn-rh>.09&&It.fl[s.f].load<.25&&(rh=Zn,Dt.crack(.5+Math.random()*.5),Math.random()<.5&&Nf(s.gx,s.gz,.25))}for(let n of t.wh)n.on&&n.f>=0&&Zn-rh>.11&&It.fl[n.f].load<.3&&(rh=Zn,Dt.crack(.5+Math.random()*.5),Nf(n.gx,n.gz,.3));if(t.land>.5&&!bo.l){let n=0;for(let s of t.wh)s.on&&s.t===2&&n++;is.puff(t.p[0],Math.max(0,t.p[1]-ye.fiz.h0),t.p[2],t.v[0],t.v[2],26,1.1),Dt.land(Math.min(1,t.land),n>1)}bo.l=t.land>.3,t.hit>.9&&!bo.h&&Dt.hit(t.hit),bo.h=t.hit>.5,is.update(i),Dt.update(t,i,e&&!es)}var ch=0,So=0;function hh(i,t=!0){let e=ch?Math.min(ch,1.5):i;if(ch=0,Zn+=i,se==="count"){let o=Math.floor(na/eh),l=Dt.muz.sayimYeri();So+=e,na=Math.max(na,l===null?So:Math.max(Math.min(l,So),So-.8)),Es=Math.min(1,Es+i/1.7);let c=Math.floor(na/eh);c!==o&&c<3&&(Ye(Yn.big,String(3-c)),Dt.beep(0)),na>=_o&&(se="race",It.run=!0,Ye(Yn.big,"Ba\u015Fla"),Dt.muz.mod("yaris"),Dt.beep(1),sa=0,setTimeout(()=>{Yn.big.hidden=!0},900))}se==="finish"&&(mh+=i,Es=Math.max(0,Es-i/2.2),mh>1.6&&Nt("son").hidden&&(oa("son"),Ao(),rn||Nt("tekrar").focus())),(se==="menu"||se==="finish"||Es<1)&&(t0+=i*.2);let n=se==="race"?l1():{steer:0,throttle:0,brake:0};It.acc+=Math.min(i,.1);let s=0;for(;It.acc>=Qs&&s<40;)Co(),It.tick(ha&&se==="race"?ha(It.car):n),It.acc-=Qs,s++;s===40&&(It.acc=0),d1(),f1(i),o1(To(It.acc/Qs,0,1)),se==="race"&&It.lap>As&&u1(),se==="race"&&It.lap===As-1&&Zn-Xm>2&&(Xm=Zn,Dt.muz.hazirla(7,8)),bo(i),sr.update(Un,i),e0(i);let r=It.car,a=Math.max(0,Un.p[1]-ye.fiz.h0-(r.wh[0].on||r.wh[2].on?Math.min(r.wh[0].gy||0,r.wh[2].gy||0):0));On.uCarA.value[0].set(Un.p[0],Un.p[2],r.wet?0:a,r.wet?Math.max(0,1-r.wetT):1),On.uCarB.value[0].x=r.R[2],On.uCarB.value[0].y=r.R[8],If.userData.update(It.fl,Zn,Df),ph.material.uniforms.uT.value=Zn,ph.material.uniforms.uRing.value=Df,Lf.material.uniforms.uT.value=Zn,se!=="menu"&&se!=="load"&&(Ye(Yn.lap,"Tur "+To(It.lap,1,As)+"/"+As),Ye(Yn.lt,ns(It.lapT)),Ye(Yn.tt,ns(It.total)),Ye(Yn.v,String(Math.round(r.speed*3.6))),Ye(Yn.b,It.best?"En iyi tur "+ns(It.best):"")),sa>0&&(sa-=i,sa<=0&&(Yn.msg.hidden=!0)),t&&Mo()}var la=0,Ts=!1,uh=!1,p1=0,oh=0,Pf=0,ea=0,yo=0,xh=0,Ro=0,i0=0;function s0(i){requestAnimationFrame(s0),r0(i)}function r0(i,t=!0){let e=es||document.hidden;if(Ts&&!e&&i-la<29){oh++;return}let n=i-la;if(la=i,!e){if(i0++,uh&&++Pf>=60&&(oh>=40&&(Ts=uh=!1,ea=yo=0),oh=Pf=0),n<700&&Fn&&!ca&&(Fn.feed(Math.min(n,250)*(Ts?.5:1))&&(Ci=Fn.scale),!Ts))if(Fn.level===Nn.length-1&&n<250){if(ea+=n,yo++,ea>2500){let s=ea/yo;if(s>21){let r=Fn.cap(s);r&&(Ci=Fn.scale),(r||rn)&&(Ts=!0,uh=r&&p1++===0,oh=Pf=0)}ea=yo=0}}else ea=yo=0;se==="race"&&n<250&&(xh+=n,Ro++),ch=n/1e3,hh(To(n/1e3,.001,.05),t)}}function rr(i){se!=="race"&&se!=="count"||(es=i,Nt("dur").hidden=!i,Dt.pause(i),Rs&&Rs.reset(),i||(la=performance.now()))}var a0=!1,o0=()=>rn&&!a0&&innerHeight>innerWidth*1.02,lr=!1;function Km(){let i=o0(),t=se==="race"||se==="count";i&&t&&!es&&rr(!0),Nt("cevir").hidden=!(i&&(t||lr)),!i&&lr&&(lr=!1,ir())}async function m1(){let i=Nt("cubuk"),t=Nt("yuzde");Yi.total=window.BUZ_BOY||8e6,Yi.cb=(F,G)=>{i.style.width=(F*100).toFixed(1)+"%",Ye(t,"%"+Math.round(F*100)+" \xB7 "+(G/1048576).toFixed(1).replace(".",",")+" MB")};let e=F=>Yc(F).then(G=>G.buffer.slice(G.byteOffset,G.byteOffset+G.byteLength)),n=Promise.race([Dt.load(e),new Promise(F=>setTimeout(F,25e3))]);await nm();let[s,r,a,o,l,c,u,h,f,d,m,x,p,g,_,M]=await Promise.all([er("buzA.png"),er("buzB.png"),er("egim.png"),er("dip.jpg"),er("pano.webp",{clamp:!0,aniso:4}),er("dal.webp",{clamp:!0,clampS:!0}),tr("uzak_r.bin",Uint16Array),tr("uzak_y.bin",Uint16Array),tr("yakin_y.bin",Uint16Array),tr("kiyi_d.bin",Int8Array),tr("kiyi.bin",Int16Array),tr("agac.bin",Uint16Array),Yc("harita.bin"),Yc("araba.bin"),uf("meta.json"),uf("araba.json")]);await n,Ye(t,"Sahne kuruluyor"),await new Promise(F=>setTimeout(F,30)),im(f,d,m),am(),tf(di),Ri.a=p,jp(po);let y=new Uint8Array(d.length);for(let F=0;F<d.length;F++)y[F]=d[F]+128;let w={A:s,B:r,N:a,bed:o,map:ff(p,Ri.nx,Ri.nz,Tn,hn)},b=ff(y,400,400,Br,hn);Ki.add(um(),fm(u,h,_,l,b,rn?2:1),mm(w,_,rn),gm(w,rn),xm(De,c,x,_,rn),vm(w,rn)),ph=Sm(w,On),If=Em(w,On),Lf=Rm(w),Pi=Cm(),is.o.material.uniforms.tB.value=r,Ki.add(bm(w,On),ph,If,Tm(),Am(w),Pm(),Im(),Lf,Pi,is.o),Ki.traverse(F=>{F.material&&F.layers.isEnabled(nn)&&(F.material.side=Ee)});let v=new Ks(256,{type:wo,generateMipmaps:!0,minFilter:In}),S=new vs(.3,9e3,v);S.layers.set(nn),S.position.set(-150,.5,-20),De.autoClear=!0,S.update(De,Ki),De.autoClear=!1,Lm(g,M),sr=new $c(v.texture,7),Ki.add(sr.g);for(let F of Mn){try{let G=JSON.parse(localStorage.getItem("buzrc.eniyi."+2+"."+F.id)),tt=$i[F.id];G&&G.t>0&&(!tt||G.t<tt.t)&&($i[F.id]=G)}catch{}$i[F.id]&&!($i[F.id].t>0)&&delete $i[F.id]}{let F=Cs.get("arac"),G=Cs.get("renk");try{F=F||localStorage.getItem("buzrc.arac"),G=G??localStorage.getItem("buzrc.renk")}catch{}ra(F||"buggy",+(G||0)||0)}Ye(t,"Son haz\u0131rl\u0131k"),sr.showAll(!0);try{await Promise.race([De.compileAsync(Ki,ce),new Promise(F=>setTimeout(F,2e4))])}catch(F){console.warn(F)}sr.showAll(!1);let R=document.documentElement,A=()=>{se==="race"&&!es&&It.pen<=0&&(It.respawn(It.car.s,0),It.ev.push({k:"back",t:It.t,x:0,z:0,v:0}))};Rs=km(Nt("dk"));let P=!1;try{P=localStorage.getItem("buzrc.yon")==="sag"}catch{}let I=()=>{R.classList.toggle("ters",P),Rs.ters=P;for(let F of["yon","yon2"])Ye(Nt(F),"Y\xF6n: "+(P?"sa\u011Fda":"solda"))};I();for(let F of["yon","yon2"])Nt(F).onclick=()=>{Dt.start(),Dt.tikla(),P=!P;try{localStorage.setItem("buzrc.yon",P?"sag":"sol")}catch{}I()};let L=F=>{R.classList.contains("touch")!==F&&(R.classList.toggle("touch",F),Rs.reset(),Ao())};addEventListener("touchstart",()=>L(!0),{passive:!0});for(let F of["touchend","click"])addEventListener(F,()=>Dt.start(),{passive:!0});addEventListener("gesturestart",F=>F.preventDefault()),Nt("dkdur").onclick=()=>rr(!0),Nt("dkdon").onclick=A;let N=()=>document.fullscreenElement||document.webkitFullscreenElement;Nt("tam").hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled),Nt("tam").onclick=async()=>{try{if(N())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await(R.requestFullscreen||R.webkitRequestFullscreen).call(R);try{await screen.orientation.lock("landscape")}catch{}}}catch{}},Nt("dikoyna").onclick=()=>{a0=!0,Nt("cevir").hidden=!0,lr&&(lr=!1,ir())},addEventListener("orientationchange",()=>setTimeout(Km,80)),addEventListener("keydown",F=>{if(F.repeat){(F.code.startsWith("Arrow")||F.code==="Space")&&F.preventDefault();return}qn[F.code]=!0;let G=F.code;if((G.startsWith("Arrow")||G==="Space")&&F.preventDefault(),rn||L(!1),F.target instanceof HTMLButtonElement&&(G==="Enter"||G==="Space")){F.preventDefault(),F.target.click();return}if(G==="KeyP"||G==="Escape")rr(!es);else if(G==="KeyM")Dt.next(),Dt.start(),D(),Dt.tikla();else if(G==="KeyN")Dt.start(),O();else if(G==="KeyR")A();else if(se==="menu"&&(G==="ArrowLeft"||G==="ArrowRight")){let tt=Mn.indexOf(ye),bt=Mn.length;Dt.start(),ra(Mn[(tt+(G==="ArrowRight"?1:bt-1))%bt].id),Dt.arm()}else se==="menu"&&(G==="ArrowUp"||G==="ArrowDown"||G==="KeyC")?(Dt.start(),ra(ye.id,ts+(G==="ArrowUp"?-1:1)),Dt.tikla(1,ts)):(G==="Enter"||G==="Space")&&(se==="menu"||se==="finish"&&mh>1.6)&&ir()}),addEventListener("keyup",F=>{qn[F.code]=!1}),addEventListener("blur",()=>{for(let F in qn)qn[F]=!1;se==="race"&&rr(!0),Dt.uyu(!0)}),addEventListener("focus",()=>Dt.uyu(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&rr(!0),Dt.uyu(document.hidden)});let H=["kapal\u0131","az","a\xE7\u0131k"],W=(F,G,tt)=>{for(let bt of F){let X=Nt(bt);X.dataset.l=tt,X.setAttribute("aria-label",G+": "+H[tt]),X.title=G+": "+H[tt],Ye(X.lastElementChild,G+": "+H[tt])}},D=()=>W(["ses","ses2"],"Ses",Dt.level),B=()=>W(["muz","muz2"],"M\xFCzik",Dt.muz.duzey),O=()=>{Dt.muz.setDuzey((Dt.muz.duzey+2)%3),B(),Dt.tikla()};D(),B(),Nt("ses").onclick=Nt("ses2").onclick=()=>{Dt.next(),Dt.start(),D(),Dt.tikla()},Nt("muz").onclick=Nt("muz2").onclick=()=>{Dt.start(),O()},Nt("basla").onclick=ir,Nt("tekrar").onclick=ir,Nt("devam").onclick=()=>{Dt.tikla(),rr(!1)},Nt("menuye").onclick=Nt("menuye2").onclick=()=>{Dt.tikla(2),es=!1,Dt.pause(!1),qm()},new ResizeObserver(()=>{Ao(),Km(),!Vm&&(Qm(),es&&(e0(0),Mo()))}).observe(Ps);try{window.claude?.hot?.snapshot(()=>({bests:$i}))}catch{}if(fh&&(ha=af({skill:1,serit:-1.05})),ca&&(Ci=+ca),qm(),oa("yuk"),window.buz={sim:It,cam:ce,cs:ua,scene:Ki,renderer:De,errs:lh,T:Rn,frame:hh,draw:Mo,start:ir,sound:Dt,view:sr,ARACLAR:Mn,arac:(F,G)=>(ra(F,G),ye.id),get sc(){return Fn},get scale(){return Ci},get state(){return se},set drv(F){ha=F?af({skill:+F,serit:-1.05}):null},kare(F,G=1/60){for(let tt=0;tt<F;tt++)hh(G,tt===F-1)},bak(F,G,tt){ce.position.set(...F),ce.up.set(0,1,0),ce.lookAt(...G),tt&&(ce.fov=tt,ce.updateProjectionMatrix()),Mo()},info:()=>De.info.render,PHONE:rn,HDR:Of,MSMAX:gh,get dk(){return Rs},get cap30(){return Ts},set cap30(F){Ts=!!F},get capKilit(){return uh},olc:()=>({n:Ro,t:xh}),tik:r0,get kareN(){return i0},yuk(){let F=De.info;F.autoReset=!1,F.reset(),Mo();let G={ucgen:F.render.triangles,cagri:F.render.calls};return F.autoReset=!0,G},dbg:{U:On,mcam:ji,show(){or.u.t.value=ar.texture,or.u.b.value=Ji.texture,or.run(null)},rt:()=>[Qi,ar]}},hh(1/60),lh.length){oa("yuk"),Ye(t,"Ekran kart\u0131 sahneyi \xE7izemedi: "+String(lh[0]).split(`
`)[0].slice(0,160));return}oa("menu"),rn||Nt("basla").focus(),Vm||(la=performance.now(),requestAnimationFrame(s0),fh&&ir()),Dt.loadMuz(e)}var Jm=i=>{i&&i.bests&&($i=i.bests),m1().catch(t=>{console.error(t);let e=Nt("yuzde");e&&(e.textContent="A\xE7\u0131lamad\u0131: "+(t&&t.message?t.message:t))})};window.claude?.hot?.ready?window.claude.hot.ready(Jm):Jm(window.claude?.hot?.data??{});})();
