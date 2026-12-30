(()=>{var x0=Object.defineProperty;var _0=(i,t)=>{for(var e in t)x0(i,e,{get:t[e],enumerable:!0})};var Td=0,ru=1,Ad=2;var ao=1,Rd=2,qr=3,Ii=0,un=1,Te=2,tr=0,Yr=1,au=2,ou=3,lu=4,Kr=5;var er=100,Cd=101,Id=102,Pd=103,Ld=104,jl=200,nr=201,Dd=202,Nd=203,cu=204,ir=205,Ud=206,Fd=207,Od=208,Bd=209,kd=210,zd=211,Hd=212,Vd=213,Gd=214,ml=0,gl=1,vl=2,Or=3,xl=4,_l=5,yl=6,Ml=7,hu=0,Wd=1,Xd=2,ti=0,uu=1,fu=2,du=3,pu=4,mu=5,gu=6,vu=7;var xu=300,ts=301,Rs=302,oo=303,lo=304,bi=1e3,Nn=1001,Sl=1002,Se=1003,Ql=1004;var _u=1005;var be=1006,qd=1007;var fn=1008;var Je=1009,yu=1010,Mu=1011,Zr=1012,tc=1013,Wn=1014,An=1015,dn=1016,ec=1017,nc=1018,sr=1020,Su=35902,bu=35899,Eu=1021,wu=1022,Rn=1023,Ei=1026,Pi=1027,es=1028,ic=1029,Cs=1030,sc=1031;var rc=1033,co=33776,ho=33777,uo=33778,fo=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,fc=37496,dc=37488,pc=37489,po=37490,mc=37491,gc=37808,vc=37809,xc=37810,_c=37811,yc=37812,Mc=37813,Sc=37814,bc=37815,Ec=37816,wc=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,Ic=36492,Pc=36494,Lc=36495,Dc=36283,Nc=36284,mo=36285,Uc=36286;var Ua=2300,bl=2301,dl=2302,Jh=2303,$h=2400,jh=2401,Qh=2402;var Yd=3200;var Tu=0,Kd=1,ei="",Hn="srgb",Ks="srgb-linear",Fa="linear",ve="srgb";var pl=7680;var Zd=519,Jd=512,$d=513,jd=514,Au=515,Qd=516,tp=517,Ru=518,Cu=519,ep=35044,Jr=35048;var Iu="300 es",$n=2e3,Oa=2001;function y0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var M0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(M0.Float16Array=Float16Array);function S0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function np(){let i=Ba("canvas");return i.style.display="block",i}var Yf={},Br=null;function Pu(...i){let t="THREE."+i.shift();Br?Br("log",t,...i):console.log(t,...i)}function ip(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=ip(i);let t="THREE."+i.shift();if(Br)Br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=ip(i);let t="THREE."+i.shift();if(Br)Br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Si(...i){let t=i.join(" ");t in Yf||(Yf[t]=!0,kt(...i))}function sp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rp={[ml]:ml,[vl]:yl,[xl]:xl,[Or]:_l,[gl]:gl,[yl]:vl,[Ml]:Ml,[_l]:Or},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eh=Math.PI/180,El=180/Math.PI;function $r(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function b0(i,t){return(i%t+t)%t}function wh(i,t,e){return(1-e)*i+e*t}function Fc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function E0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function w0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bu=class Bu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bu.prototype.isVector2=!0;var bt=Bu,cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||o!==f||c!==d||h!==g){let p=o*f+c*d+h*g+u*v;p<0&&(f=-f,d=-d,g=-g,v=-v,p=-p);let m=1-l;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);m=Math.sin(m*_)/y,l=Math.sin(l*_)/y,o=o*m+f*l,c=c*m+d*l,h=h*m+g*l,u=u*m+v*l}else{o=o*m+f*l,c=c*m+d*l,h=h*m+g*l,u=u*m+v*l;let _=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=_,c*=_,h*=_,u*=_}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=l*g+h*u+o*d-c*f,t[e+1]=o*g+h*f+c*u-l*d,t[e+2]=c*g+h*d+l*f-o*u,t[e+3]=h*g-l*u-o*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=o(n/2),d=o(s/2),g=o(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ku=class ku{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),u=2*(r*n-a*e);return this.x=e+o*c+a*u-l*h,this.y=n+o*h+l*c-r*u,this.z=s+o*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Th.copy(this).projectOnVector(t),this.sub(Th)}reflect(t){return this.sub(Th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ku.prototype.isVector3=!0;var H=ku,Th=new H,Kf=new cn,zu=class zu{constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],p=s[3],m=s[6],_=s[1],y=s[4],M=s[7],E=s[2],S=s[5],x=s[8];return r[0]=a*v+l*_+o*E,r[3]=a*p+l*y+o*S,r[6]=a*m+l*M+o*x,r[1]=c*v+h*_+u*E,r[4]=c*p+h*y+u*S,r[7]=c*m+h*M+u*x,r[2]=f*v+d*_+g*E,r[5]=f*p+d*y+g*S,r[8]=f*m+d*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=h*a-l*c,f=l*o-h*r,d=c*r-a*o,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(l*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*o)*v,t[5]=(s*r-l*e)*v,t[6]=d*v,t[7]=(n*o-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zu.prototype.isMatrix3=!0;var Vt=zu,Ah=new Vt,Zf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:t,whitePoint:n,transfer:Fa,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),i}var re=T0();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mr===void 0&&(Mr=Ba("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A0=0,kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=$r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Rh(s[a].image)):r.push(Rh(s[a]))}else r=Rh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var R0=0,Ch=new H,Sn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=be,a=fn,l=Rn,o=Je,c=i.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=$r(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=xu;Sn.DEFAULT_ANISOTROPY=1;var Hu=class Hu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],u=o[8],f=o[1],d=o[5],g=o[9],v=o[2],p=o[6],m=o[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,E=(m+1)/2,S=(h+f)/4,x=(u+v)/4,b=(g+p)/4;return y>M&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=x/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hu.prototype.isVector4=!0;var Xt=Hu,Tl=class extends wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Xt(0,0,t,e),this.scissorTest=!1,this.viewport=new Xt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends Tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ka=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zr=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $l=class $l{constructor(t,e,n,s,r,a,l,o,c,h,u,f,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,u,f,d,g,v,p)}set(t,e,n,s,r,a,l,o,c,h,u,f,d,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $l().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),a=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=l*h,v=l*u;e[0]=o*h,e[4]=-o*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-l*o,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*o}else if(t.order==="YXZ"){let f=o*h,d=o*u,g=c*h,v=c*u;e[0]=f+v*l,e[4]=g*l-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-l,e[2]=d*l-g,e[6]=v+f*l,e[10]=a*o}else if(t.order==="ZXY"){let f=o*h,d=o*u,g=c*h,v=c*u;e[0]=f-v*l,e[4]=-a*u,e[8]=g+d*l,e[1]=d+g*l,e[5]=a*h,e[9]=v-f*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=l*h,v=l*u;e[0]=o*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=o*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let f=a*o,d=a*c,g=l*o,v=l*c;e[0]=o*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*o,d=a*c,g=l*o,v=l*c;e[0]=o*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=l*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,I0)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),xs.crossVectors(n,kn),xs.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),xs.crossVectors(n,kn)),xs.normalize(),ko.crossVectors(kn,xs),s[0]=xs.x,s[4]=ko.x,s[8]=kn.x,s[1]=xs.y,s[5]=ko.y,s[9]=kn.y,s[2]=xs.z,s[6]=ko.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],_=n[3],y=n[7],M=n[11],E=n[15],S=s[0],x=s[4],b=s[8],I=s[12],A=s[1],C=s[5],L=s[9],D=s[13],U=s[2],z=s[6],B=s[10],N=s[14],k=s[3],R=s[7],F=s[11],W=s[15];return r[0]=a*S+l*A+o*U+c*k,r[4]=a*x+l*C+o*z+c*R,r[8]=a*b+l*L+o*B+c*F,r[12]=a*I+l*D+o*N+c*W,r[1]=h*S+u*A+f*U+d*k,r[5]=h*x+u*C+f*z+d*R,r[9]=h*b+u*L+f*B+d*F,r[13]=h*I+u*D+f*N+d*W,r[2]=g*S+v*A+p*U+m*k,r[6]=g*x+v*C+p*z+m*R,r[10]=g*b+v*L+p*B+m*F,r[14]=g*I+v*D+p*N+m*W,r[3]=_*S+y*A+M*U+E*k,r[7]=_*x+y*C+M*z+E*R,r[11]=_*b+y*L+M*B+E*F,r[15]=_*I+y*D+M*N+E*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15],_=o*d-c*f,y=l*d-c*u,M=l*f-o*u,E=a*d-c*h,S=a*f-o*h,x=a*u-l*h;return e*(v*_-p*y+m*M)-n*(g*_-p*E+m*S)+s*(g*y-v*E+m*x)-r*(g*M-v*S+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],_=e*l-n*a,y=e*o-s*a,M=e*c-r*a,E=n*o-s*l,S=n*c-r*l,x=s*c-r*o,b=h*v-u*g,I=h*p-f*g,A=h*m-d*g,C=u*p-f*v,L=u*m-d*v,D=f*m-d*p,U=_*D-y*L+M*C+E*A-S*I+x*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return t[0]=(l*D-o*L+c*C)*z,t[1]=(s*L-n*D-r*C)*z,t[2]=(v*x-p*S+m*E)*z,t[3]=(f*S-u*x-d*E)*z,t[4]=(o*A-a*D-c*I)*z,t[5]=(e*D-s*A+r*I)*z,t[6]=(p*M-g*x-m*y)*z,t[7]=(h*x-f*M+d*y)*z,t[8]=(a*L-l*A+c*b)*z,t[9]=(n*A-e*L-r*b)*z,t[10]=(g*S-v*M+m*_)*z,t[11]=(u*M-h*S-d*_)*z,t[12]=(l*I-a*C-o*b)*z,t[13]=(e*C-n*I+s*b)*z,t[14]=(v*y-g*E-p*_)*z,t[15]=(h*E-u*y+f*_)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,u=l+l,f=r*c,d=r*h,g=r*u,v=a*h,p=a*u,m=l*u,_=o*c,y=o*h,M=o*u,E=n.x,S=n.y,x=n.z;return s[0]=(1-(v+m))*E,s[1]=(d+M)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+y)*x,s[9]=(p-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length(),l=Sr.set(s[4],s[5],s[6]).length(),o=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let c=1/a,h=1/l,u=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=$n,o=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(o)g=r/(a-r),v=a*r/(a-r);else if(l===$n)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(l===Oa)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=$n,o=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(o)g=1/(a-r),v=a/(a-r);else if(l===$n)g=-2/(a-r),v=-(a+r)/(a-r);else if(l===Oa)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$l.prototype.isMatrix4=!0;var ae=$l,Sr=new H,oi=new ae,C0=new H(0,0,0),I0=new H(1,1,1),xs=new H,ko=new H,kn=new H,$f=new ae,jf=new cn,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $f.makeRotationFromQuaternion(t),this.setFromRotationMatrix($f,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jf.setFromEuler(this),this.setFromQuaternion(jf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P0=0,Qf=new H,br=new cn,qi=new ae,zo=new H,Ta=new H,L0=new H,D0=new cn,td=new H(1,0,0),ed=new H(0,1,0),nd=new H(0,0,1),id={type:"added"},N0={type:"removed"},Er={type:"childadded",child:null},Ih={type:"childremoved",child:null},Ph=!0,Lh=!0,Ti=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new jn,n=new cn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Vt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Ph,this.matrixWorldAutoUpdate=Lh,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(td,t)}rotateY(t){return this.rotateOnAxis(ed,t)}rotateZ(t){return this.rotateOnAxis(nd,t)}translateOnAxis(t,e){return Qf.copy(t).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(td,t)}translateY(t){return this.translateOnAxis(ed,t)}translateZ(t){return this.translateOnAxis(nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zo.copy(t):zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ta,zo,this.up):qi.lookAt(zo,Ta,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(qi),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(id),Er.child=t,this.dispatchEvent(Er),Er.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(id),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,L0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,D0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(t.shapes,u)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh=t}};Ti.DEFAULT_UP=new H(0,1,0);var Qe=class extends Ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},U0={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(U0)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=b0(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Dh(a,r,t+1/3),this.g=Dh(a,r,t),this.b=Dh(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let n=ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return re.workingToColorSpace(yn.copy(this),t),Math.round(Jt(yn.r*255,0,255))*65536+Math.round(Jt(yn.g*255,0,255))*256+Math.round(Jt(yn.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Hn){re.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Gs),li.s===0&&(li.h=Gs.h),Gs.s===0&&(Gs.h=li.h);let n=wh(li.h,Gs.h,e),s=wh(li.s,Gs.s,e),r=wh(li.l,Gs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new oe;oe.NAMES=ap;var Ai=class extends Ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new H,Yi=new H,Nh=new H,Ki=new H,wr=new H,Tr=new H,sd=new H,Uh=new H,Fh=new H,Oh=new H,Bh=new Xt,kh=new Xt,zh=new Xt,Ha=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Yi.subVectors(n,e),Nh.subVectors(t,e);let a=ci.dot(ci),l=ci.dot(Yi),o=ci.dot(Nh),c=Yi.dot(Yi),h=Yi.dot(Nh),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*o-l*h)*f,g=(a*h-l*o)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,Ki)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Ki.x),o.addScaledVector(a,Ki.y),o.addScaledVector(l,Ki.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return Bh.setScalar(0),kh.setScalar(0),zh.setScalar(0),Bh.fromBufferAttribute(t,e),kh.fromBufferAttribute(t,n),zh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Bh,r.x),a.addScaledVector(kh,r.y),a.addScaledVector(zh,r.z),a}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Yi.subVectors(t,e),ci.cross(Yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),ci.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;wr.subVectors(s,n),Tr.subVectors(r,n),Uh.subVectors(t,n);let o=wr.dot(Uh),c=Tr.dot(Uh);if(o<=0&&c<=0)return e.copy(n);Fh.subVectors(t,s);let h=wr.dot(Fh),u=Tr.dot(Fh);if(h>=0&&u<=h)return e.copy(s);let f=o*u-h*c;if(f<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(wr,a);Oh.subVectors(t,r);let d=wr.dot(Oh),g=Tr.dot(Oh);if(g>=0&&d<=g)return e.copy(r);let v=d*c-o*g;if(v<=0&&c>=0&&g<=0)return l=c/(c-g),e.copy(n).addScaledVector(Tr,l);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return sd.subVectors(r,s),l=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(sd,l);let m=1/(p+v+f);return a=v*m,l=f*m,e.copy(n).addScaledVector(wr,a).addScaledVector(Tr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Aa),Vo.subVectors(this.max,Aa),Ar.subVectors(t.a,Aa),Rr.subVectors(t.b,Aa),Cr.subVectors(t.c,Aa),!Hh(F0,Ar,Rr,Cr,Vo)))return!1;_s.subVectors(Rr,Ar),ys.subVectors(Cr,Rr),Ws.subVectors(Ar,Cr);let e=[0,-_s.z,_s.y,0,-ys.z,ys.y,0,-Ws.z,Ws.y,_s.z,0,-_s.x,ys.z,0,-ys.x,Ws.z,0,-Ws.x,-_s.y,_s.x,0,-ys.y,ys.x,0,-Ws.y,Ws.x,0];return Hh(e,Ar,Rr,Cr,Vo)?(Go.crossVectors(_s,ys),e=[Go.x,Go.y,Go.z],Hh(e,Ar,Rr,Cr,Vo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new H,new H,new H,new H,new H,new H,new H,new H],hi=new H,Ho=new Ri,Ar=new H,Rr=new H,Cr=new H,_s=new H,ys=new H,Ws=new H,Aa=new H,Vo=new H,Go=new H,Xs=new H,F0=[1,0,0,0,1,0,0,0,1];function Hh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xs.fromArray(i,r);let l=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),o=t.dot(Xs),c=e.dot(Xs),h=n.dot(Xs);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Ze=new H,Wo=new bt,O0=0,Ht=class extends wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ep,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Lu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):E0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):w0(t,this.array)}};var Va=class extends Ht{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ga=class extends Ht{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends Ht{constructor(t,e,n){super(new Float32Array(t),e,n)}},B0=new Ri,Ra=new H,Vh=new H,Ss=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):B0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ra.subVectors(t,this.center);let e=Ra.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ra,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ra.copy(t.center).add(Vh)),this.expandByPoint(Ra.copy(t.center).sub(Vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},k0=0,Jn=new ae,Gh=new Ti,Ir=new H,zn=new Ri,Ca=new Ri,yi=new H,Xo=new H,qo=new H,_e=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(y0(t)?Ga:Va)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Gh.lookAt(t),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xo.addVectors(this.boundingBox.min,zn.min),qo.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Xo),this.boundingBox.expandByPoint(qo)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ca.setFromBufferAttribute(l),this.morphTargetsRelative?(Xo.addVectors(zn.min,Ca.min),qo.addVectors(zn.max,Ca.max),zn.expandByPoint(Xo),zn.expandByPoint(qo)):(zn.expandByPoint(Ca.min),zn.expandByPoint(Ca.max))}zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)yi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)yi.fromBufferAttribute(l,c),o&&(Ir.fromBufferAttribute(t,c),yi.add(Ir)),s=Math.max(s,n.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new H,o[I]=new H;let h=new H,u=new H,f=new H,d=new bt,g=new bt,v=new bt,p=new H,m=new H;function _(I,A,C){c[I]=c[A]=c[C]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,A),v.fromBufferAttribute(r,C),u.sub(h),f.sub(h),g.sub(d),v.sub(d);let L=1/(g.x*v.y-v.x*g.y);isFinite(L)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(L),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(L),l[I].add(p),l[A].add(p),l[C].add(p),o[I].add(m),o[A].add(m),o[C].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,A=y.length;I<A;++I){let C=y[I],L=C.start,D=C.count;for(let U=L,z=Math.min(t.count,L+D);U<z;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new H,E=new H,S=new H,x=new H;function b(I){S.fromBufferAttribute(s,I),x.copy(S);let A=l[I];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),E.crossVectors(x,A);let L=E.dot(o[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,A=n.count;I<A;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ht(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,l=new H,o=new H,c=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,g),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),l.add(h),o.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yi.fromBufferAttribute(t,e),yi.normalize(),t.setXYZ(e,yi.x,yi.y,yi.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(o.length*h),d=0,g=0;for(let v=0,p=o.length;v<p;v++){l.isInterleavedBufferAttribute?d=o[v]*l.data.stride+l.offset:d=o[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Ht(f,h,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wh=new H,z0=new H,H0=new Vt,ui=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wh.subVectors(n,e).cross(z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||H0.getNormalMatrix(t),s=this.coplanarPoint(Wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},V0=0,Zs=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=Yr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=ir,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ji=new H,Xh=new H,Yo=new H,Ko=new H,Al=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xh.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),Ko.copy(this.origin).sub(Xh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yo),l=Ko.dot(this.direction),o=-Ko.dot(Yo),c=Ko.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*o-l,f=a*l-o,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*l)+f*(a*u+f+2*o)+c}else f=r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;else f=-r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;else f<=-g?(u=Math.max(0,-(-a*r+l)),f=u>0?-r:Math.min(Math.max(-r,-o),r),d=-u*u+f*(f+2*o)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-o),r),d=f*(f+2*o)+c):(u=Math.max(0,-(a*r+l)),f=u>0?r:Math.min(Math.max(-r,-o),r),d=-u*u+f*(f+2*o)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+l)),d=-u*u+f*(f+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xh).addScaledVector(Yo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(t.min.z-f.z)*u,o=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,o=(t.min.z-f.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,v=e.y-a.y,p=e.z-a.z,m=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(o),E=Math.abs(c),S=Math.abs(h),x,b,I,A,C,L,D,U,z,B,N,k;if(M>=E&&M>=S?(I=o,L=u,z=g,k=m,o>=0?(x=c,b=h,A=f,C=d,D=v,U=p,B=_,N=y):(x=h,b=c,A=d,C=f,D=p,U=v,B=y,N=_)):E>=S?(I=c,L=f,z=v,k=_,c>=0?(x=h,b=o,A=d,C=u,D=p,U=g,B=y,N=m):(x=o,b=h,A=u,C=d,D=g,U=p,B=m,N=y)):(I=h,L=d,z=p,k=y,h>=0?(x=o,b=c,A=u,C=f,D=g,U=v,B=m,N=_):(x=c,b=o,A=f,C=u,D=v,U=g,B=_,N=m)),I===0)return null;let R=x/I,F=b/I,W=1/I,Q=A-R*L,st=C-F*L,X=D-R*z,rt=U-F*z,ot=B-R*k,_t=N-F*k,pt=ot*rt-_t*X,Pt=Q*_t-st*ot,te=X*st-rt*Q;if(s){if(pt<0||Pt<0||te<0)return null}else if((pt<0||Pt<0||te<0)&&(pt>0||Pt>0||te>0))return null;let Mt=pt+Pt+te;if(Mt===0)return null;let Gt=W*(pt*L+Pt*z+te*k);return(Mt>0?Gt<0:Gt>0)?null:this.at(Gt/Mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rl=class extends Zs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rd=new ae,qs=new Al,Zo=new Ss,ad=new H,Jo=new H,$o=new H,jo=new H,od=new H,ld=new H,cd=new H,Qo=new bt,tl=new bt,el=new bt,qh=new Xt,nl=new Xt,hd=new H,il=new H,Kt=class extends Ti{constructor(t=new _e,e=new Rl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){nl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=o[c];u!==0&&(qh.fromBufferAttribute(a[c],e),l?nl.addScaledVector(qh,u):nl.addScaledVector(qh.sub(n),u))}n.add(nl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(Zo.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Zo,ad)===null||qs.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(rd.copy(r).invert(),qs.copy(t.ray).applyMatrix4(rd),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,E=y;M<E;M+=3){let S=l.getX(M),x=l.getX(M+1),b=l.getX(M+2);s=sl(this,m,t,n,c,h,u,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=l.getX(p),y=l.getX(p+1),M=l.getX(p+2);s=sl(this,a,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,E=y;M<E;M+=3){let S=M,x=M+1,b=M+2;s=sl(this,m,t,n,c,h,u,S,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=p,y=p+1,M=p+2;s=sl(this,a,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function G0(i,t,e,n,s,r,a,l){let o;if(t.side===un?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Ii,l),o===null)return null;il.copy(l),il.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(il);return c<e.near||c>e.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Jo),i.getVertexAttribute("position",o,$o),i.getVertexAttribute("position",c,jo);let h=G0(i,t,e,n,Jo,$o,jo,hd);if(h){let u=new H;Ha.getBarycoord(hd,Jo,$o,jo,u),s&&(i.getVertexAttribute("uv",l,Qo),i.getVertexAttribute("uv",o,tl),i.getVertexAttribute("uv",c,el),h.uv=new bt().addScaledVector(Qo,u.x).addScaledVector(tl,u.y).addScaledVector(el,u.z)),r&&(i.getVertexAttribute("uv1",l,Qo),i.getVertexAttribute("uv1",o,tl),i.getVertexAttribute("uv1",c,el),h.uv1=new bt().addScaledVector(Qo,u.x).addScaledVector(tl,u.y).addScaledVector(el,u.z)),a&&(i.getVertexAttribute("normal",l,od),i.getVertexAttribute("normal",o,ld),i.getVertexAttribute("normal",c,cd),h.normal=new H().addScaledVector(od,u.x).addScaledVector(ld,u.y).addScaledVector(cd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new H,materialIndex:0};Ha.getNormal(Jo,$o,jo,f.normal),h.face=f,h.barycoord=u}return h}var Qn=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,l,o,c=Se,h=Se,u,f){super(null,a,l,o,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class extends Ht{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new ae,ud=new ae,rl=[],fd=new Ri,W0=new ae,Ia=new Kt,Pa=new Ss,bs=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,W0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),fd.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),Pa.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(Pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(n),t.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),ud.multiplyMatrices(n,Pr),Ia.matrixWorld=ud,Ia.raycast(t,rl);for(let a=0,l=rl.length;a<l;a++){let o=rl[a];o.instanceId=r,o.object=this,e.push(o)}rl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(s*this.count),s,this.count,es,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ys=new Ss,X0=new bt(.5,.5),al=new H,Js=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],y=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,m-g,E-_).normalize(),s[1].setComponents(c+a,d+h,m+g,E+_).normalize(),s[2].setComponents(c+l,d+u,m+v,E+y).normalize(),s[3].setComponents(c-l,d-u,m-v,E-y).normalize(),n)s[4].setComponents(o,f,p,M).normalize(),s[5].setComponents(c-o,d-f,m-p,E-M).normalize();else if(s[4].setComponents(c-o,d-f,m-p,E-M).normalize(),e===$n)s[5].setComponents(c+o,d+f,m+p,E+M).normalize();else if(e===Oa)s[5].setComponents(o,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);let e=X0.distanceTo(t.center);return Ys.radius=.7071067811865476+e,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(al.x=s.normal.x>0?t.max.x:t.min.x,al.y=s.normal.y>0?t.max.y:t.min.y,al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new ae,Cl=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Js),n[s].setFromProjectionMatrix(dd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Js),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wa=class extends Sn{constructor(t=[],e=ts,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var fi=class extends Sn{constructor(t,e,n=Wn,s,r,a,l=Se,o=Se,c,h=Ei,u=1){if(h!==Ei&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xa=class extends fi{constructor(t,e=Wn,n=ts,s,r,a=Se,l=Se,o,c=Ei){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qa=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vr=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function g(v,p,m,_,y,M,E,S,x,b,I){let A=M/x,C=E/b,L=M/2,D=E/2,U=S/2,z=x+1,B=b+1,N=0,k=0,R=new H;for(let F=0;F<B;F++){let W=F*C-D;for(let Q=0;Q<z;Q++){let st=Q*A-L;R[v]=st*_,R[p]=W*y,R[m]=U,c.push(R.x,R.y,R.z),R[v]=0,R[p]=0,R[m]=S>0?1:-1,h.push(R.x,R.y,R.z),u.push(Q/x),u.push(1-F/b),N+=1}}for(let F=0;F<b;F++)for(let W=0;W<x;W++){let Q=f+W+z*F,st=f+W+z*(F+1),X=f+(W+1)+z*(F+1),rt=f+(W+1)+z*F;o.push(Q,st,rt),o.push(st,X,rt),k+=6}l.addGroup(d,k,I),d+=k,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $s=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],p=n/2,m=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(d,2));function _(){let M=new H,E=new H,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let I=[],A=b/r,C=A*(e-t)+t;for(let L=0;L<=s;L++){let D=L/s,U=D*o+l,z=Math.sin(U),B=Math.cos(U);E.x=C*z,E.y=-A*n+p,E.z=C*B,u.push(E.x,E.y,E.z),M.set(z,x,B).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-A),I.push(g++)}v.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let A=v[I][b],C=v[I+1][b],L=v[I+1][b+1],D=v[I][b+1];(t>0||I!==0)&&(h.push(A,C,D),S+=3),(e>0||I!==r-1)&&(h.push(C,L,D),S+=3)}c.addGroup(m,S,0),m+=S}function y(M){let E=g,S=new bt,x=new H,b=0,I=M===!0?t:e,A=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),g++;let C=g;for(let L=0;L<=s;L++){let U=L/s*o+l,z=Math.cos(U),B=Math.sin(U);x.x=I*B,x.y=p*A,x.z=I*z,u.push(x.x,x.y,x.z),f.push(0,A,0),S.x=z*.5+.5,S.y=B*.5*A+.5,d.push(S.x,S.y),g++}for(let L=0;L<s;L++){let D=E+L,U=C+L;M===!0?h.push(U,U+1,D):h.push(U+1,U,D),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Il=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let y=new H,M=new H,E=new H;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],M),d(e[S+2],E),o(y,M,E,_)}function o(_,y,M,E){let S=E+1,x=[];for(let b=0;b<=S;b++){x[b]=[];let I=_.clone().lerp(M,b/S),A=y.clone().lerp(M,b/S),C=S-b;for(let L=0;L<=C;L++)L===0&&b===S?x[b][L]=I:x[b][L]=I.clone().lerp(A,L/C)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let A=Math.floor(I/2);I%2===0?(f(x[b][A+1]),f(x[b+1][A]),f(x[b][A])):(f(x[b][A+1]),f(x[b+1][A+1]),f(x[b+1][A]))}}function c(_){let y=new H;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new H;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=p(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(M,1-E)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],E=a[_+4],S=Math.max(y,M,E),x=Math.min(y,M,E);S>.9&&x<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){let _=new H,y=new H,M=new H,E=new H,S=new bt,x=new bt,b=new bt;for(let I=0,A=0;I<r.length;I+=9,A+=6){_.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),S.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),E.copy(_).add(y).add(M).divideScalar(3);let C=p(E);v(S,A+0,_,C),v(x,A+2,y,C),v(b,A+4,M,C)}}function v(_,y,M,E){E<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new bt:new H);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],l=new H,o=new ae;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let g=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(o.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Gr=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=o-this.aX,d=c-this.aY;o=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pl=class extends Gr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,u){let f=(a-r)/c-(l-r)/(c+h)+(l-a)/h,d=(l-a)/h-(o-a)/(h+u)+(o-l)/u;f*=h,d*=h,s(a,l,f,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var pd=new H,md=new H,Yh=new Du,Kh=new Du,Zh=new Du,Ll=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(md.subVectors(s[0],s[1]).add(s[0]),c=md);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(pd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Yh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),Kh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),Zh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Kh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Yh.calc(o),Kh.calc(o),Zh.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function q0(i,t){let e=1-i;return e*e*t}function Y0(i,t){return 2*(1-i)*i*t}function K0(i,t){return i*i*t}function Da(i,t,e,n){return q0(i,t)+Y0(i,e)+K0(i,n)}function Z0(i,t){let e=1-i;return e*e*e*t}function J0(i,t){let e=1-i;return 3*e*e*i*t}function $0(i,t){return 3*(1-i)*i*i*t}function j0(i,t){return i*i*i*t}function Na(i,t,e,n,s){return Z0(i,t)+J0(i,e)+$0(i,n)+j0(i,s)}var Ya=class extends Vn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Na(t,s.x,r.x,a.x,l.x),Na(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends Vn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Na(t,s.x,r.x,a.x,l.x),Na(t,s.y,r.y,a.y,l.y),Na(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends Vn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends Vn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Vn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Da(t,s.x,r.x,a.x),Da(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends Vn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Da(t,s.x,r.x,a.x),Da(t,s.y,r.y,a.y),Da(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(gd(l,o.x,c.x,h.x,u.x),gd(l,o.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},vd=Object.freeze({__proto__:null,ArcCurve:Pl,CatmullRomCurve3:Ll,CubicBezierCurve:Ya,CubicBezierCurve3:Dl,EllipseCurve:Gr,LineCurve:Ka,LineCurve3:Nl,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Ul,SplineCurve:Ja}),Fl=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new vd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},js=class extends Fl{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ka(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Za(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new Ya(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ja(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){let c=new Gr(t,e,n,s,r,a,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wr=class extends js{constructor(t){super(t),this.uuid=$r(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new js().fromJSON(s))}return this}};function Q0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=op(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=sg(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let h=l,u=o;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<l&&(l=d),g<o&&(o=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-l,u-o),c=c!==0?32767/c:0}return $a(r,a,e,l,o,c,0),a}function op(i,t,e,n,s){let r;if(s===mg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xd(a/n|0,i[a],i[a+1],r);return r&&Xr(r,r.next)&&(Qa(r),r=r.next),r}function Qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Qa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $a(i,t,e,n,s,r,a){if(!i)return;!a&&r&&cg(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?eg(i,n,s,r):tg(i)){t.push(o.i,i.i,c.i),Qa(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=ng(Qs(i),t),$a(i,t,e,n,s,r,2)):a===2&&ig(i,t,e,n,s,r):$a(Qs(i),t,e,n,s,r,1);break}}}function tg(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(l,o,c),f=Math.max(s,r,a),d=Math.max(l,o,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&La(s,l,r,o,a,c,g.x,g.y)&&Ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function eg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ve(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(l,o,c),g=Math.min(h,u,f),v=Math.max(l,o,c),p=Math.max(h,u,f),m=tu(d,g,t,e,n),_=tu(v,p,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&La(l,h,o,u,c,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&La(l,h,o,u,c,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&La(l,h,o,u,c,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&La(l,h,o,u,c,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ng(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xr(n,s)&&cp(n,e,e.next,s)&&ja(n,s)&&ja(s,n)&&(t.push(n.i,e.i,s.i),Qa(e),Qa(e.next),e=i=s),e=e.next}while(e!==i);return Qs(e)}function ig(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&fg(a,l)){let o=hp(a,l);a=Qs(a,a.next),o=Qs(o,o.next),$a(a,t,e,n,s,r,0),$a(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function sg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,c=op(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(ug(c))}s.sort(rg);for(let r=0;r<s.length;r++)e=ag(s[r],e);return e}function rg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ag(i,t){let e=og(i,t);if(!e)return t;let n=hp(e,i);return Qs(n,n.next),Qs(e,e.next)}function og(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Xr(i,e))return e;do{if(Xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&lp(s<c?n:r,s,o,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ja(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&lg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==l);return a}function lg(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function cg(i,t,e,n){let s=i;do s.z===0&&(s.z=tu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hg(s)}function hg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let c=0;c<e&&(l++,a=a.nextZ,!!a);c++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function tu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ug(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lp(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function La(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&lp(i,t,e,n,s,r,a,l)}function fg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dg(i,t)&&(ja(i,t)&&ja(t,i)&&pg(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||Xr(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xr(i,t){return i.x===t.x&&i.y===t.y}function cp(i,t,e,n){let s=ll(Ve(i,t,e)),r=ll(Ve(i,t,n)),a=ll(Ve(e,n,i)),l=ll(Ve(e,n,t));return!!(s!==r&&a!==l||s===0&&ol(i,e,t)||r===0&&ol(i,n,t)||a===0&&ol(e,i,n)||l===0&&ol(e,t,n))}function ol(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ll(i){return i>0?1:i<0?-1:0}function dg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ja(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function pg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hp(i,t){let e=eu(i.i,i.x,i.y),n=eu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xd(i,t,e,n){let s=eu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var nu=class{static triangulate(t,e,n=2){return Q0(t,e,n)}},Fr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_d(t),yd(n,t);let a=t.length;e.forEach(_d);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,yd(n,e[o]);let l=nu.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function _d(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var to=class i extends Il{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Qi=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,u=t/l,f=e/o,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*f-a;for(let y=0;y<c;y++){let M=y*u-r;g.push(M,-_,0),v.push(0,0,1),p.push(y/l),p.push(1-m/o)}}for(let m=0;m<o;m++)for(let _=0;_<l;_++){let y=_+c*m,M=_+c*(m+1),E=_+1+c*(m+1),S=_+1+c*m;d.push(y,M,S),d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var eo=class i extends _e{constructor(t=new Wr([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],l=0,o=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,o,h),l+=o,o=0;this.setIndex(n),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Fr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];Fr.isClockWise(_)===!0&&(g[p]=_.reverse())}let v=Fr.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,m=v.length;p<m;p++){let _=v[p],y=_[0]+u,M=_[1]+u,E=_[2]+u;n.push(y,M,E),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function gg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var no=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],u=new H,f=new H,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let _=[],y=m/n,M=a+y*l,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E),x=0;m===0&&a===0?x=.5/e:m===n&&o===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let I=b/e,A=s+I*r;u.x=-S*Math.cos(A),u.y=E,u.z=S*Math.sin(A),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(I+x,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],M=h[m][_],E=h[m+1][_],S=h[m+1][_+1];(m!==0||a>0)&&d.push(y,M,S),(m!==n-1||o<Math.PI)&&d.push(M,E,S)}this.setIndex(d),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Md(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Md(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function Md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var up={clone:rr,merge:bn},xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ee=class extends Zs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xg,this.fragmentShader=_g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ol=class extends ee{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bl=class extends Zs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends Zs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Lr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends Es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case jh:r=t,l=2*e-n;break;case Qh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case jh:a=t,o=2*n-e;break;case Qh:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*v+.5*g,M=d*p-d*v;for(let E=0;E!==l;++E)r[E]=m*a[h+E]+_*a[c+E]+y*a[o+E]+M*a[u+E];return r}},Hl=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=a[c+f]*u+a[o+f]*h;return r}},Vl=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gl=class extends Es{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),v=1-g;for(let p=0;p!==l;++p)r[p]=a[c+p]*v+a[o+p]*g;return r}let f=l*2,d=t-1;for(let g=0;g!==l;++g){let v=a[c+g],p=a[o+g],m=d*f+g*2,_=u[m],y=u[m+1],M=t*f+g*2,E=h[M],S=h[M+1],x=Mg(n,e,_,E,s);r[g]=fp(x,v,y,S,p)}return r}};function fp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function yg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Mg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=fp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=yg(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),cl(t.settings)&&(n.settings={inTangents:Lr(t.settings.inTangents,Array),outTangents:Lr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ua:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break;case Jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;cl(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;cl(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){zt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){zt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&S0(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let u=l*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let u=l*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=bl;var ws=class extends Gn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Ua;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="color";var Xl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="number";var ql=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)cn.slerpFlat(r,0,a,c-l,a,c,o);return r}},io=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Gn{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Ua;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dp=new Kl,Zl=class{constructor(t){this.manager=t!==void 0?t:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var hl=new H,ul=new cn,Mi=new H,so=class extends Ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hl,ul,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(hl,ul,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ms=new H,Ed=new bt,wd=new bt,Mn=class extends so{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=El*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return El*2*Math.atan(Math.tan(Eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,Ed,wd),e.subVectors(wd,Ed)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var As=class extends so{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var di=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Dr=-90,Nr=1,Ci=class extends Ti{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Dr,Nr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Dr,Nr,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Dr,Nr,t,e);a.layers=this.layers,this.add(a);let l=new Mn(Dr,Nr,t,e);l.layers=this.layers,this.add(l);let o=new Mn(Dr,Nr,t,e);o.layers=this.layers,this.add(o);let c=new Mn(Dr,Nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",Sg=new RegExp("["+Uu+"]","g"),Fu="[^"+Uu+"]",bg="[^"+Uu.replace("\\.","")+"]",Eg=/((?:WC+[\/:])*)/.source.replace("WC",Fu),wg=/(WCOD+)?/.source.replace("WCOD",bg),Tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),Ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),Rg=new RegExp("^"+Eg+wg+Tg+Ag+"$"),Cg=["material","materials","bones","map"],fl=["__proto__","constructor","prototype"],iu=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(t){let e=Rg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fl.includes(n)||fl.includes(e.objectIndex)||fl.includes(s)||fl.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=iu;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IM=new Float32Array(1);var Vu=class Vu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vu.prototype.isMatrix2=!0;var su=Vu;var $i=Ig();function Ig(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function Pg(i){Math.abs(i)>65504&&kt("DataUtils.toHalfFloat(): Value out of range."),i=Jt(i,-65504,65504),$i.floatView[0]=i;let t=$i.uint32View[0],e=t>>23&511;return $i.baseTable[e]+((t&8388607)>>$i.shiftTable[e])}function Lg(i){let t=i>>10;return $i.uint32View[0]=$i.mantissaTable[$i.offsetTable[t]+(i&1023)]+$i.exponentTable[t],$i.floatView[0]}var ro=class{static toHalfFloat(t){return Pg(t)}static fromHalfFloat(t){return Lg(t)}};function Ou(i,t,e,n){let s=Dg(n);switch(e){case Eu:return i*t;case es:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case Cs:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case wu:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oc:case cc:return Math.max(i,16)*Math.max(t,8)/4;case ac:case lc:return Math.max(i,8)*Math.max(t,8)/2;case hc:case uc:case dc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fc:case po:case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Pc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dg(i){switch(i){case Je:case yu:return{byteLength:1,components:1};case Zr:case Mu:case dn:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case Wn:case tc:case An:return{byteLength:4,components:1};case Su:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Up(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ug(i){let t=new WeakMap;function e(o,c){let h=o.array,u=o.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),o.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let v=f[d],p=f[g];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,v=f.length;g<v;g++){let p=f[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Og=`#ifdef USE_ALPHAHASH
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
#endif`,Bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wg=`#ifdef USE_BATCHING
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
#endif`,Xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rv=`#define PI 3.141592653589793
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
} // validated`,av=`vec3 transformedNormal = objectNormal;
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
#endif`,ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uv="gl_FragColor = linearToOutputTexel( gl_FragColor );",fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dv=`#ifdef USE_ENVMAP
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
#endif`,pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sv=`#ifdef USE_GRADIENTMAP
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
}`,bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Av=`#ifdef USE_ANISOTROPY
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lv=`PhysicalMaterial material;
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
#endif`,Dv=`uniform sampler2D dfgLUT;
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
}`,Nv=`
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ov=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xv=`#if defined( USE_POINTS_UV )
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
#endif`,qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`#ifdef USE_MORPHTARGETS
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
#endif`,jv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sx=`#ifdef USE_NORMALMAP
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
#endif`,rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yx=`float getShadowMask() {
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
}`,Mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform float backgroundBlurriness;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Gx=`#define DISTANCE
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
}`,Wx=`#define DISTANCE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,jx=`#define LAMBERT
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
}`,Qx=`#define MATCAP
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
}`,t_=`#define MATCAP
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
}`,e_=`#define NORMAL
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
}`,n_=`#define NORMAL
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
}`,i_=`#define PHONG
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
}`,s_=`#define PHONG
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
}`,r_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,l_=`#define TOON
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
}`,c_=`uniform float size;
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,p_=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Fg,alphahash_pars_fragment:Og,alphamap_fragment:Bg,alphamap_pars_fragment:kg,alphatest_fragment:zg,alphatest_pars_fragment:Hg,aomap_fragment:Vg,aomap_pars_fragment:Gg,batching_pars_vertex:Wg,batching_vertex:Xg,begin_vertex:qg,beginnormal_vertex:Yg,bsdfs:Kg,iridescence_fragment:Zg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:jg,clipping_planes_pars_vertex:Qg,clipping_planes_vertex:tv,color_fragment:ev,color_pars_fragment:nv,color_pars_vertex:iv,color_vertex:sv,common:rv,defaultnormal_vertex:av,displacementmap_pars_vertex:ov,displacementmap_vertex:lv,emissivemap_fragment:cv,emissivemap_pars_fragment:hv,colorspace_fragment:uv,colorspace_pars_fragment:fv,envmap_fragment:dv,envmap_common_pars_fragment:pv,envmap_pars_fragment:mv,envmap_pars_vertex:gv,envmap_physical_pars_fragment:Av,envmap_vertex:vv,fog_vertex:xv,fog_pars_vertex:_v,fog_fragment:yv,fog_pars_fragment:Mv,gradientmap_pars_fragment:Sv,lightmap_pars_fragment:bv,lights_lambert_fragment:Ev,lights_lambert_pars_fragment:wv,lights_pars_begin:Tv,lights_toon_fragment:Rv,lights_toon_pars_fragment:Cv,lights_phong_fragment:Iv,lights_phong_pars_fragment:Pv,lights_physical_fragment:Lv,lights_physical_pars_fragment:Dv,lights_fragment_begin:Nv,lights_fragment_maps:Uv,lights_fragment_end:Fv,lightprobes_pars_fragment:Ov,logdepthbuf_fragment:Bv,logdepthbuf_pars_fragment:kv,logdepthbuf_pars_vertex:zv,logdepthbuf_vertex:Hv,map_fragment:Vv,map_pars_fragment:Gv,map_particle_fragment:Wv,map_particle_pars_fragment:Xv,metalnessmap_fragment:qv,metalnessmap_pars_fragment:Yv,morphinstance_vertex:Kv,morphcolor_vertex:Zv,morphnormal_vertex:Jv,morphtarget_pars_vertex:$v,morphtarget_vertex:jv,normal_fragment_begin:Qv,normal_fragment_maps:tx,normal_pars_fragment:ex,normal_pars_vertex:nx,normal_vertex:ix,normalmap_pars_fragment:sx,clearcoat_normal_fragment_begin:rx,clearcoat_normal_fragment_maps:ax,clearcoat_pars_fragment:ox,iridescence_pars_fragment:lx,opaque_fragment:cx,packing:hx,premultiplied_alpha_fragment:ux,project_vertex:fx,dithering_fragment:dx,dithering_pars_fragment:px,roughnessmap_fragment:mx,roughnessmap_pars_fragment:gx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:xx,shadowmap_vertex:_x,shadowmask_pars_fragment:yx,skinbase_vertex:Mx,skinning_pars_vertex:Sx,skinning_vertex:bx,skinnormal_vertex:Ex,specularmap_fragment:wx,specularmap_pars_fragment:Tx,tonemapping_fragment:Ax,tonemapping_pars_fragment:Rx,transmission_fragment:Cx,transmission_pars_fragment:Ix,uv_pars_fragment:Px,uv_pars_vertex:Lx,uv_vertex:Dx,worldpos_vertex:Nx,background_vert:Ux,background_frag:Fx,backgroundCube_vert:Ox,backgroundCube_frag:Bx,cube_vert:kx,cube_frag:zx,depth_vert:Hx,depth_frag:Vx,distance_vert:Gx,distance_frag:Wx,equirect_vert:Xx,equirect_frag:qx,linedashed_vert:Yx,linedashed_frag:Kx,meshbasic_vert:Zx,meshbasic_frag:Jx,meshlambert_vert:$x,meshlambert_frag:jx,meshmatcap_vert:Qx,meshmatcap_frag:t_,meshnormal_vert:e_,meshnormal_frag:n_,meshphong_vert:i_,meshphong_frag:s_,meshphysical_vert:r_,meshphysical_frag:a_,meshtoon_vert:o_,meshtoon_frag:l_,points_vert:c_,points_frag:h_,shadow_vert:u_,shadow_frag:f_,sprite_vert:d_,sprite_frag:p_},ns=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vr(5,5,5),r=new ee({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:tr});r.uniforms.tEquirect.value=e;let a=new Kt(s,r),l=e.minFilter;return e.minFilter===fn&&(e.minFilter=be),new Ci(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ci(1,10,null),this._boxMesh=new Kt(new Vr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ts||t.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zc(i,t,e){return new ns(i,{minFilter:fn,generateMipmaps:t,type:dn,colorSpace:Ks,depthBuffer:e})}function Qr(i,t,e){return new ee({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:un,blending:tr,depthTest:!1,depthWrite:!1})}function pp(i){return Qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mp(i){return Qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var m_=256,gp=256,g_=512,Xu=class{constructor(t){this._cubeMapGenerator=new kc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fc(6/r),16),m_),l=Math.min(2*a,gp),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zc(a,!1,!1),n.texture.minFilter=be);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=v_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ts||t.mapping===Rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fc(s),gp),g_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function v_(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Di={basic:{uniforms:bn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:bn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:bn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:bn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:bn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new oe(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:bn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:bn([Et.points,Et.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:bn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:bn([Et.common,Et.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:bn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:bn([Et.sprite,Et.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:bn([Et.common,Et.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:bn([Et.lights,Et.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Di.physical={uniforms:bn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Oc={r:0,b:0,g:0},x_=new ae,Fp=new Vt;Fp.set(-1,0,0,0,1,0,0,0,1);function __(i,t,e,n,s,r){let a=new oe(0),l=s===!0?0:1,o,c,h=null,u=0,f=null,d=new WeakMap,g=null;function v(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;(x===ts||x===Rs||x===oo||x===lo)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=t.get(S)}return S}function p(E){let S=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let b=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Xu(i)),x.renderTarget=g.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(E){let S=!1,x=v(E);x===null?y(a,l):x&&x.isColor&&(y(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new Kt(new Vr(1,1,1),new ee({name:"BackgroundCubeMaterial",uniforms:rr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fp),c.material.toneMapped=re.getTransfer(x.colorSpace)!==ve,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new Kt(new Qi(2,2),new ee({name:"BackgroundMaterial",uniforms:rr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=re.getTransfer(x.colorSpace)!==ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(o.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function y(E,S){E.getRGB(Oc,Nu(i)),e.buffers.color.setClear(Oc.r,Oc.g,Oc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,y(a,l)},render:m,addToRenderList:_,dispose:M}}function y_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function l(C,L,D,U,z){let B=!1,N=u(C,U,D,L);r!==N&&(r=N,c(r.object)),B=d(C,U,D,z),B&&g(C,U,D,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(C,L,D,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function o(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,L,D,U){let z=U.wireframe===!0,B=n[L.id];B===void 0&&(B={},n[L.id]=B);let N=C.isInstancedMesh===!0?C.id:0,k=B[N];k===void 0&&(k={},B[N]=k);let R=k[D.id];R===void 0&&(R={},k[D.id]=R);let F=R[z];return F===void 0&&(F=f(o()),R[z]=F),F}function f(C){let L=[],D=[],U=[];for(let z=0;z<e;z++)L[z]=0,D[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:U,object:C,attributes:{},index:null}}function d(C,L,D,U){let z=r.attributes,B=L.attributes,N=0,k=D.getAttributes();for(let R in k)if(k[R].location>=0){let W=z[R],Q=B[R];if(Q===void 0&&(R==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),R==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),W===void 0||W.attribute!==Q||Q&&W.data!==Q.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function g(C,L,D,U){let z={},B=L.attributes,N=0,k=D.getAttributes();for(let R in k)if(k[R].location>=0){let W=B[R];W===void 0&&(R==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),R==="instanceColor"&&C.instanceColor&&(W=C.instanceColor));let Q={};Q.attribute=W,W&&W.data&&(Q.data=W.data),z[R]=Q,N++}r.attributes=z,r.attributesNum=N,r.index=U}function v(){let C=r.newAttributes;for(let L=0,D=C.length;L<D;L++)C[L]=0}function p(C){m(C,0)}function m(C,L){let D=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;D[C]=1,U[C]===0&&(i.enableVertexAttribArray(C),U[C]=1),z[C]!==L&&(i.vertexAttribDivisor(C,L),z[C]=L)}function _(){let C=r.newAttributes,L=r.enabledAttributes;for(let D=0,U=L.length;D<U;D++)L[D]!==C[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function y(C,L,D,U,z,B,N){N===!0?i.vertexAttribIPointer(C,L,D,z,B):i.vertexAttribPointer(C,L,D,U,z,B)}function M(C,L,D,U){v();let z=U.attributes,B=D.getAttributes(),N=L.defaultAttributeValues;for(let k in B){let R=B[k];if(R.location>=0){let F=z[k];if(F===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(F=C.instanceColor)),F!==void 0){let W=F.normalized,Q=F.itemSize,st=t.get(F);if(st===void 0)continue;let X=st.buffer,rt=st.type,ot=st.bytesPerElement,_t=rt===i.INT||rt===i.UNSIGNED_INT||F.gpuType===tc;if(F.isInterleavedBufferAttribute){let pt=F.data,Pt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,te=F.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Mt=0;Mt<R.locationSize;Mt++)m(R.location+Mt,pt.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Mt=0;Mt<R.locationSize;Mt++)p(R.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Mt=0;Mt<R.locationSize;Mt++)y(R.location+Mt,Q/R.locationSize,rt,W,Pt*ot,(te+Q/R.locationSize*Mt)*ot,_t)}else{if(F.isInstancedBufferAttribute){for(let pt=0;pt<R.locationSize;pt++)m(R.location+pt,F.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let pt=0;pt<R.locationSize;pt++)p(R.location+pt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let pt=0;pt<R.locationSize;pt++)y(R.location+pt,Q/R.locationSize,rt,W,Q*ot,Q/R.locationSize*pt*ot,_t)}}else if(N!==void 0){let W=N[k];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(R.location,W);break;case 3:i.vertexAttrib3fv(R.location,W);break;case 4:i.vertexAttrib4fv(R.location,W);break;default:i.vertexAttrib1fv(R.location,W)}}}}_()}function E(){I();for(let C in n){let L=n[C];for(let D in L){let U=L[D];for(let z in U){let B=U[z];for(let N in B)h(B[N].object),delete B[N];delete U[z]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let L=n[C.id];for(let D in L){let U=L[D];for(let z in U){let B=U[z];for(let N in B)h(B[N].object),delete B[N];delete U[z]}}delete n[C.id]}function x(C){for(let L in n){let D=n[L];for(let U in D){let z=D[U];if(z[C.id]===void 0)continue;let B=z[C.id];for(let N in B)h(B[N].object),delete B[N];delete z[C.id]}}}function b(C){for(let L in n){let D=n[L],U=C.isInstancedMesh===!0?C.id:0,z=D[U];if(z!==void 0){for(let B in z){let N=z[B];for(let k in N)h(N[k].object),delete N[k];delete z[B]}delete D[U],Object.keys(D).length===0&&delete n[L]}}}function I(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function M_(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function S_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Rn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let b=x===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Je&&x!==An&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:E,samples:S}}function b_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ui,l=new Vt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,y=_*4,M=m.clippingState||null;o.value=M,M=h(g,f,y,d);for(let E=0;E!==y;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=o.value,g!==!0||p===null){let m=d+v*4,_=f.matrixWorldInverse;l.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=d;y!==v;++y,M+=4)a.copy(u[y]).applyMatrix4(_,l),a.normal.toArray(p,M),p[M+3]=a.constant}o.value=p,o.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var vp=256,E_=3,w_=20,Op=256,Bp=16,T_=3,A_=new H,R_=new oe,Hc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=A_}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,f=o.autoClearColor,d=o.autoClearDepth,g=o.autoClearStencil,v=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(t.background=o.getClearColor(R_));let p=new Ci(n,s,h);return p.position.copy(l),p.update(o,t),o.autoClear=u,o.autoClearColor=f,o.autoClearDepth=d,o.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vp,Fc(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===Rs?this._setSize(t.image.length===0?vp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zc(t,!1,!1),n=Math.log2(t)-E_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C_(),this._integrationMaterial=I_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bp);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-T_)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Op*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function C_(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Op}u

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
	`)}function I_(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bp}},`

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
	`)}function P_(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w_}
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
	`)}function L_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===oo||d===lo)if(t.has(f)){let g=t.get(f).texture;return l(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new ns(g.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),l(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===oo||d===lo,v=d===ts||d===Rs;if(g||v){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Hc(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&o(_)?(n===null&&(n=new Hc(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function l(f,d){return d===oo?f.mapping=ts:d===lo&&(f.mapping=Rs),f}function o(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function D_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Si("WebGLRenderer: "+n+" extension not supported."),s}}}function N_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function l(g){o(g.target)}function o(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",l),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",l),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,y=p.count>=65535?Ga:Va,M=new y(Math.ceil(_/3)*6,1),E=M.array;if(v!==null){let x=v.array;m=v.version;for(let b=0,I=0;b<_;b+=3){let A=x[b+0],C=x[b+1],L=x[b+2];E[I++]=A,E[I++]=C,E[I++]=C,E[I++]=L,E[I++]=L,E[I++]=A}}else{m=p.version;for(let x=0,b=0;x<_;x+=3){let I=x+0,A=x+1,C=x+2;E[b++]=I,E[b++]=A,E[b++]=A,E[b++]=C,E[b++]=C,E[b++]=I}}M.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,M)}function f(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&o(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function U_(i,t,e){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];e.update(v,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function F_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function O_(i,t,e){let n=new WeakMap,s=new Xt;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let I=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let M=l.attributes.position.count*y,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*E*4*u),x=new ka(S,M,E,u);x.type=An,x.needsUpdate=!0;let b=y*4;for(let A=0;A<u;A++){let C=p[A],L=m[A],D=_[A],U=M*E*4*A;for(let z=0;z<C.count;z++){let B=z*b;d===!0&&(s.fromBufferAttribute(C,z),S[U+B+0]=s.x,S[U+B+1]=s.y,S[U+B+2]=s.z,S[U+B+3]=0),g===!0&&(s.fromBufferAttribute(L,z),S[U+B+4]=s.x,S[U+B+5]=s.y,S[U+B+6]=s.z,S[U+B+7]=0),v===!0&&(s.fromBufferAttribute(D,z),S[U+B+8]=s.x,S[U+B+9]=s.y,S[U+B+10]=s.z,S[U+B+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new bt(M,E)},n.set(l,f),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",g),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function B_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var k_={[uu]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function z_(i,t,e,n,s,r){let a=new Ge(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new _e;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let u=new Ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Kt(h,u),d=new As(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,_=null,y=[],M=!1,E=performance.now();this.setSize=function(S,x){a.setSize(S,x),l!==null&&l.setSize(S,x),o!==null&&o.setSize(S,x);for(let b=0;b<y.length;b++){let I=y[b];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let x=a.width,b=a.height;y.length>0&&l===null&&(l=new Ge(x,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}),o=new Ge(x,b,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&y.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new fi(x,b),r===!0&&(c.format=Pi,c.type=sr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<y.length;A++){let C=y[A];C.setSize&&C.setSize(x,b),I&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,x){if(p||S.toneMapping===ti&&y.length===0)return!1;if(_=x,x!==null){let b=x.width,I=x.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=ti,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,p=!0;let x=performance.now(),b=(x-E)/1e3;E=x;let I=a,A=l;for(let C=0;C<y.length;C++){let L=y[C];L.enabled!==!1&&(L.render(S,A,I,b),L.needsSwap!==!1&&(I=A,A=A===l?o:l))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,u.defines={},re.getTransfer(g)===ve&&(u.defines.SRGB_TRANSFER="");let C=k_[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(_),S.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var kp=new Sn,zp=new fi(1,1),Hp=new Xa(1),Vp=new ka,Gp=new zr,Wp=new Wa,xp=[],_p=[],yp=new Float32Array(16),Mp=new Float32Array(9),Sp=new Float32Array(4);function ta(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xp[s];if(r===void 0&&(r=new Float32Array(s),xp[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gc(i,t){let e=_p[t];e===void 0&&(e=new Int32Array(t),_p[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function H_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function X_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Sp.set(n),i.uniformMatrix2fv(this.addr,!1,Sp),en(e,n)}}function q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Mp.set(n),i.uniformMatrix3fv(this.addr,!1,Mp),en(e,n)}}function Y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;yp.set(n),i.uniformMatrix4fv(this.addr,!1,yp),en(e,n)}}function K_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function j_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Wc(i){return i.version===0&&(i.compareFunction=Cu,i.needsUpdate=!0),i}function ny(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wc(zp):r=kp,e.setTexture2D(t||r,s)}function iy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gp,s)}function sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wc(Hp):r=Wp,e.setTextureCube(t||r,s)}function ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vp,s)}function ay(i){switch(i){case 5126:return H_;case 35664:return V_;case 35665:return G_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return K_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return $_;case 5125:return j_;case 36294:return Q_;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}function oy(i,t){i.uniform1fv(this.addr,t)}function ly(i,t){let e=ta(t,this.size,2);i.uniform2fv(this.addr,e)}function cy(i,t){let e=ta(t,this.size,3);i.uniform3fv(this.addr,e)}function hy(i,t){let e=ta(t,this.size,4);i.uniform4fv(this.addr,e)}function uy(i,t){let e=ta(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fy(i,t){let e=ta(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dy(i,t){let e=ta(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function py(i,t){i.uniform1iv(this.addr,t)}function my(i,t){i.uniform2iv(this.addr,t)}function gy(i,t){i.uniform3iv(this.addr,t)}function vy(i,t){i.uniform4iv(this.addr,t)}function xy(i,t){i.uniform1uiv(this.addr,t)}function _y(i,t){i.uniform2uiv(this.addr,t)}function yy(i,t){i.uniform3uiv(this.addr,t)}function My(i,t){i.uniform4uiv(this.addr,t)}function Sy(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wc(zp):a=kp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function by(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gp,r[a])}function Ey(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wc(Hp):a=Wp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function wy(i,t,e){let n=this.cache,s=t.length,r=Gc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vp,r[a])}function Ty(i){switch(i){case 5126:return oy;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return vy;case 5125:return xy;case 36294:return _y;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return wy}}var qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ay(e.type)}},Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ty(e.type)}},Ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function bp(i,t){i.seq.push(t),i.map[t.id]=t}function Ay(i,t,e){let n=i.name,s=n.length;for(Gu.lastIndex=0;;){let r=Gu.exec(n),a=Gu.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){bp(e,c===void 0?new qu(l,i,t):new Yu(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Ku(l),bp(e,u)),e=u}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);Ay(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ep(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ry=37297,Cy=0;function Iy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var wp=new Vt;function Py(i){re._getMatrix(wp,re.workingColorSpace,i);let t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Iy(i.getShaderSource(t),l)}else return r}function Ly(i,t){let e=Py(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dy={[uu]:"Linear",[fu]:"Reinhard",[du]:"Cineon",[pu]:"ACESFilmic",[gu]:"AgX",[vu]:"Neutral",[mu]:"Custom"};function Ny(i,t){let e=Dy[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bc=new H;function Uy(){re.getLuminanceCoefficients(Bc);let i=Bc.x.toFixed(4),t=Bc.y.toFixed(4),e=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function Oy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function By(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function vo(i){return i!==""}function Ap(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(i){return i.replace(ky,zy)}function zy(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zu(e)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(i){return i.replace(Hy,Vy)}function Vy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ip(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Gy={[ao]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function Wy(i){return Gy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xy={[Rs]:"ENVMAP_MODE_REFRACTION"};function qy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yy={[hu]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function Ky(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yy[i.combine]||"ENVMAP_BLENDING_NONE"}function Zy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Wy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qy(e),u=Ky(e),f=Fy(e),d=Oy(r),g=s.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vo).join(`
`),p.length>0&&(p+=`
`)):(v=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),p=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ti?Ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Ly("linearToOutputTexel",e.outputColorSpace),Uy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),a=Zu(a),a=Ap(a,e),a=Rp(a,e),l=Zu(l),l=Ap(l,e),l=Rp(l,e),a=Cp(a),l=Cp(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+a,y=m+p+l,M=Ep(s,s.VERTEX_SHADER,_),E=Ep(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(A){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(E)||"",U=C.trim(),z=L.trim(),B=D.trim(),N=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,E);else{let R=Tp(s,M,"vertex"),F=Tp(s,E,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+R+`
`+F)}else U!==""?kt("WebGLProgram: Program Info Log:",U):(z===""||B==="")&&(k=!1);k&&(A.diagnostics={runnable:N,programLog:U,vertexShader:{log:z,prefix:v},fragmentShader:{log:B,prefix:p}})}s.deleteShader(M),s.deleteShader(E),x=new jr(s,g),b=By(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Ry)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=E,this}var Jy=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $u(t),e.set(t,n)),n}},$u=class{constructor(t){this.id=Jy++,this.code=t,this.usedTimes=0}};function $y(i){return i===Cs||i===po||i===mo}function jy(i,t,e,n,s,r){let a=new za,l=new Ju,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return o.add(x),x===0?"uv":`uv${x}`}function g(x,b,I,A,C,L){let D=A.fog,U=C.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||z,B),k=f[x.type],R=n.precision;x.precision!==null&&(R=n.getMaxPrecision(x.precision),R!==x.precision&&kt("WebGLProgram.getParameters:",x.precision,"not supported, using",R,"instead."));let F=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,W=F!==void 0?F.length:0,Q=0;U.morphAttributes.position!==void 0&&(Q=1),U.morphAttributes.normal!==void 0&&(Q=2),U.morphAttributes.color!==void 0&&(Q=3);let st,X,rt,ot;if(k){let xt=Di[k];st=xt.vertexShader,X=xt.fragmentShader}else{st=x.vertexShader,X=x.fragmentShader;let xt=l.getVertexShaderStage(x),Bt=l.getFragmentShaderStage(x);l.update(x,xt,Bt),rt=xt.id,ot=Bt.id}let _t=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Pt=C.isInstancedMesh===!0,te=C.isBatchedMesh===!0,Mt=!!x.map,Gt=!!x.matcap,ie=!!N,Wt=ie&&N.isPMREMTexture===!0,Ue=!!x.aoMap,ge=!!x.lightMap,sn=!!x.bumpMap&&x.wireframe===!1,se=!!x.normalMap,rn=!!x.displacementMap,ye=!!x.emissiveMap,gn=!!x.metalnessMap,wn=!!x.roughnessMap,Tn=x.anisotropy>0,G=x.clearcoat>0,Ke=x.diffuseRoughness>0,ue=x.dispersion>0,qt=x.retroreflectivity>0,mt=x.iridescence>0,Fe=x.sheen>0,Ft=x.transmission>0,Ot=Tn&&!!x.anisotropyMap,P=G&&!!x.clearcoatMap,w=G&&!!x.clearcoatNormalMap,q=G&&!!x.clearcoatRoughnessMap,lt=Ke&&!!x.diffuseRoughnessMap,nt=mt&&!!x.iridescenceMap,it=mt&&!!x.iridescenceThicknessMap,Z=Fe&&!!x.sheenColorMap,j=Fe&&!!x.sheenRoughnessMap,tt=!!x.specularMap,ht=!!x.specularColorMap,dt=!!x.specularIntensityMap,O=Ft&&!!x.transmissionMap,$=Ft&&!!x.thicknessMap,at=!!x.gradientMap,ct=!!x.alphaMap,ut=x.alphaTest>0,ft=!!x.alphaHash,At=!!x.extensions,et=ti;x.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(et=i.toneMapping);let Nt=Wt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,yt={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:st,fragmentShader:X,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:R,batching:te,batchingColor:te&&C._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&C.instanceColor!==null,instancingMorph:Pt&&C.morphTexture!==null,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Mt,matcap:Gt,envMap:ie,envMapMode:ie&&N.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Nt.length-1:null,envMapSize:Wt?Nt[0].width:null,aoMap:Ue,lightMap:ge,bumpMap:sn,normalMap:se,displacementMap:rn,emissiveMap:ye,normalMapObjectSpace:se&&x.normalMapType===Kd,normalMapTangentSpace:se&&x.normalMapType===Tu,packedNormalMap:se&&x.normalMapType===Tu&&$y(x.normalMap.format),metalnessMap:gn,roughnessMap:wn,anisotropy:Tn,anisotropyMap:Ot,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:Ke,diffuseRoughnessMap:lt,dispersion:ue,retroreflection:qt,iridescence:mt,iridescenceMap:nt,iridescenceThicknessMap:it,sheen:Fe,sheenColorMap:Z,sheenRoughnessMap:j,specularMap:tt,specularColorMap:ht,specularIntensityMap:dt,transmission:Ft,transmissionMap:O,thicknessMap:$,gradientMap:at,opaque:x.transparent===!1&&x.blending===Yr&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:ut,alphaHash:ft,combine:x.combine,mapUv:Mt&&d(x.map.channel),aoMapUv:Ue&&d(x.aoMap.channel),lightMapUv:ge&&d(x.lightMap.channel),bumpMapUv:sn&&d(x.bumpMap.channel),normalMapUv:se&&d(x.normalMap.channel),displacementMapUv:rn&&d(x.displacementMap.channel),emissiveMapUv:ye&&d(x.emissiveMap.channel),metalnessMapUv:gn&&d(x.metalnessMap.channel),roughnessMapUv:wn&&d(x.roughnessMap.channel),anisotropyMapUv:Ot&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:it&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Z&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:tt&&d(x.specularMap.channel),specularColorMapUv:ht&&d(x.specularColorMap.channel),specularIntensityMapUv:dt&&d(x.specularIntensityMap.channel),transmissionMapUv:O&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:ct&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(se||Tn),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Mt||ct),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Mt&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===ve,decodeVideoTextureEmissive:ye&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Te,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:At&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&x.extensions.multiDraw===!0||te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return yt.vertexUv1s=o.has(1),yt.vertexUv2s=o.has(2),yt.vertexUv3s=o.has(3),o.clear(),yt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let b=f[x.type],I;if(b){let A=Di[b];I=up.clone(A.uniforms)}else I=x.uniforms;return I}function y(x,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new Zy(i,b,x,s),c.push(I),h.set(b,I)),I}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){l.remove(x)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function Qy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function l(f,d,g,v,p,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=p,_.group=m),t++,_}function o(f,d,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);let y=l(f,d,g,v,p,m);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(f,d,g,v,p,m){let _=l(f,d,g,v,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||t1),n.length>1&&n.sort(d||Pp),s.length>1&&s.sort(d||Pp)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function e1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lp,i.set(n,[a])):s>=r.length?(a=new Lp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function n1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new oe};break;case"SpotLight":e={position:new H,direction:new H,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function i1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var s1=0;function r1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function a1(i){let t=new n1,e=i1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ae,a=new ae;function l(c){let h=0,u=0,f=0,d=0,g=0,v=0,p=0,m=0,_=0,y=0,M=0,E=0,S=0,x=0,b=0,I=0;c.sort(r1);for(let C=0,L=c.length;C<L;C++){let D=c[C],U=D.color,z=D.intensity,B=D.distance,N=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Cs?N=D.shadow.map.texture:N=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=U.r*z,u+=U.g*z,f+=U.b*z;else if(D.isSunLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let R=D.shadow,F=e.get(D);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),n.sunShadow[g]=F,n.sunShadowMap[g]=N;let W=R.getViewportCount();for(let Q=0;Q<W;Q++)n.sunShadowMatrix[v+Q]=R.getMatrix(Q),n.sunShadowCascade[v+Q]=R._cascadeData[Q];v+=W,g++}n.sun[d]=k,d++}else if(D.isDirectionalLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let R=D.shadow,F=e.get(D);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=k,p++}else if(D.isSpotLight){let k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(U).multiplyScalar(z),k.distance=B,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[_]=k;let R=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,R.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[_]=R.matrix,D.castShadow){let F=e.get(D);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=N,x++}_++}else if(D.isRectAreaLight){let k=t.get(D);k.color.copy(U).multiplyScalar(z),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=k,y++}else if(D.isPointLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let R=D.shadow,F=e.get(D);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,F.shadowCameraNear=R.camera.near,F.shadowCameraFar=R.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=D.shadow.matrix,S++}n.point[m]=k,m++}else if(D.isHemisphereLight){let k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(z),k.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[M]=k,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==y||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==E||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,A.sunLength=d,A.directionalLength=p,A.pointLength=m,A.spotLength=_,A.rectAreaLength=y,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=E,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=b,n.version=s1++)}function o(c,h){let u=0,f=0,d=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(M.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:l,setupView:o,state:n}}function Dp(i){let t=new a1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function o(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function o1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Dp(i),t.set(s,[l])):r>=a.length?(l=new Dp(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var l1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c1=`uniform sampler2D shadow_pass;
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
}`,h1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],u1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Np=new ae,go=new H,Wu=new H;function f1(i,t,e){let n=new Js,s=new bt,r=new bt,a=new Xt,l=new Bl,o=new kl,c={},h=e.maxTextureSize,u={[Ii]:un,[un]:Ii,[Te]:Te},f=new ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:l1,fragmentShader:c1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Kt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let m=this.type;this.render=function(S,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Rd&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(tr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=S.length;U<z;U++){let B=S[U],N=B.shadow;if(N===void 0){kt("WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();s.multiply(k),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,N.mapSize.y=r.y));let R=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=R,N.map===null||D===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===qr){if(B.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ge(s.x,s.y,{format:Cs,type:dn,minFilter:be,magFilter:be,generateMipmaps:!1}),N.map.texture.name=B.name+".shadowMap",N.map.depthTexture=new fi(s.x,s.y,An),N.map.depthTexture.name=B.name+".shadowMapDepth",N.map.depthTexture.format=Ei,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Se,N.map.depthTexture.magFilter=Se}else B.isPointLight?(N.map=new ns(s.x),N.map.depthTexture=new Xa(s.x,Wn)):(N.map=new Ge(s.x,s.y),N.map.depthTexture=new fi(s.x,s.y,Wn)),N.map.depthTexture.name=B.name+".shadowMap",N.map.depthTexture.format=Ei,this.type===ao?(N.map.depthTexture.compareFunction=R?Ru:Au,N.map.depthTexture.minFilter=be,N.map.depthTexture.magFilter=be):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Se,N.map.depthTexture.magFilter=Se);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let F=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();B.isPointLight!==!0&&N.updateMatrices(B,b);let W=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:b.layers;for(let Q=0;Q<F;Q++){let st=N.getCamera(Q);if(B.isPointLight){let X=N.camera,rt=N.matrix,ot=B.distance||X.far;ot!==X.far&&(X.far=ot,X.updateProjectionMatrix()),go.setFromMatrixPosition(B.matrixWorld),X.position.copy(go),Wu.copy(X.position),Wu.add(h1[Q]),X.up.copy(u1[Q]),X.lookAt(Wu),X.updateMatrixWorld(),rt.makeTranslation(-go.x,-go.y,-go.z),Np.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Np,X.coordinateSystem,X.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(N.map),i.clear());let X=N.getViewport(Q);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),L.viewport(a)}n=N.getFrustum(Q),M(x,b,st,B,W,this.type)}N.isPointLightShadow!==!0&&this.type===qr&&_(N,b),N.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,A,C)};function _(S,x){let b=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ge(s.x,s.y,{format:Cs,type:dn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,d,v,null)}function y(S,x,b,I){let A=null,C=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)A=C;else if(A=b.isPointLight===!0?o:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=A.uuid,D=x.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let z=U[D];z===void 0&&(z=A.clone(),U[D]=z,x.addEventListener("dispose",E)),A=z}if(A.visible=x.visible,A.wireframe=x.wireframe,I===qr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=b}return A}function M(S,x,b,I,A,C){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===qr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let U=t.update(S),z=S.material;if(Array.isArray(z)){let B=U.groups;for(let N=0,k=B.length;N<k;N++){let R=B[N],F=z[R.materialIndex];if(F&&F.visible){let W=y(S,F,I,C);S.onBeforeShadow(i,S,x,b,U,W,R),i.renderBufferDirect(b,null,U,W,S,R),S.onAfterShadow(i,S,x,b,U,W,R)}}}else if(z.visible){let B=y(S,z,I,C);S.onBeforeShadow(i,S,x,b,U,B,null),i.renderBufferDirect(b,null,U,B,S,null),S.onAfterShadow(i,S,x,b,U,B,null)}}let D=S.children;for(let U=0,z=D.length;U<z;U++)M(D[U],x,b,I,A,C)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let I=c[b],A=S.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function d1(i,t){function e(){let O=!1,$=new Xt,at=null,ct=new Xt(0,0,0,0);return{setMask:function(ut){at!==ut&&!O&&(i.colorMask(ut,ut,ut,ut),at=ut)},setLocked:function(ut){O=ut},setClear:function(ut,ft,At,et,Nt){Nt===!0&&(ut*=et,ft*=et,At*=et),$.set(ut,ft,At,et),ct.equals($)===!1&&(i.clearColor(ut,ft,At,et),ct.copy($))},reset:function(){O=!1,at=null,ct.set(-1,0,0,0)}}}function n(){let O=!1,$=!1,at=null,ct=null,ut=null;return{setReversed:function(ft){if($!==ft){let At=t.get("EXT_clip_control");ft?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),$=ft;let et=ut;ut=null,this.setClear(et)}},getReversed:function(){return $},setTest:function(ft){ft?pt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(ft){at!==ft&&!O&&(i.depthMask(ft),at=ft)},setFunc:function(ft){if($&&(ft=rp[ft]),ct!==ft){switch(ft){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case xl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case yl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=ft}},setLocked:function(ft){O=ft},setClear:function(ft){ut!==ft&&(ut=ft,$&&(ft=1-ft),i.clearDepth(ft))},reset:function(){O=!1,at=null,ct=null,ut=null,$=!1}}}function s(){let O=!1,$=null,at=null,ct=null,ut=null,ft=null,At=null,et=null,Nt=null;return{setTest:function(yt){O||(yt?pt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(yt){$!==yt&&!O&&(i.stencilMask(yt),$=yt)},setFunc:function(yt,xt,Bt){(at!==yt||ct!==xt||ut!==Bt)&&(i.stencilFunc(yt,xt,Bt),at=yt,ct=xt,ut=Bt)},setOp:function(yt,xt,Bt){(ft!==yt||At!==xt||et!==Bt)&&(i.stencilOp(yt,xt,Bt),ft=yt,At=xt,et=Bt)},setLocked:function(yt){O=yt},setClear:function(yt){Nt!==yt&&(i.clearStencil(yt),Nt=yt)},reset:function(){O=!1,$=null,at=null,ct=null,ut=null,ft=null,At=null,et=null,Nt=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,y=null,M=null,E=null,S=null,x=null,b=new oe(0,0,0),I=0,A=!1,C=null,L=null,D=null,U=null,z=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(R)[1]),N=k>=1):R.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),N=k>=2);let F=null,W={},Q=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),X=new Xt().fromArray(Q),rt=new Xt().fromArray(st);function ot(O,$,at,ct){let ut=new Uint8Array(4),ft=i.createTexture();i.bindTexture(O,ft),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<at;At++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D($+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return ft}let _t={};_t[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Or),se(!1),rn(ru),pt(i.CULL_FACE),ge(tr);function pt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Pt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function te(O,$){return O===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===$&&f[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),f[i.DRAW_FRAMEBUFFER]=$,f[i.READ_FRAMEBUFFER]=$,!0):f[O]===$?!1:(i.bindFramebuffer(O,$),f[O]=$,!0)}function Mt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),f[O]||null}function Gt(O,$){let at=g,ct=!1;if(O){at=d.get($),at===void 0&&(at=[],d.set($,at));let ut=O.textures;if(at.length!==ut.length||at[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,At=ut.length;ft<At;ft++)at[ft]=i.COLOR_ATTACHMENT0+ft;at.length=ut.length,ct=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,ct=!0);ct&&i.drawBuffers(at)}function ie(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let Wt={[er]:i.FUNC_ADD,[Cd]:i.FUNC_SUBTRACT,[Id]:i.FUNC_REVERSE_SUBTRACT};Wt[Pd]=i.MIN,Wt[Ld]=i.MAX;let Ue={[jl]:i.ZERO,[nr]:i.ONE,[Dd]:i.SRC_COLOR,[cu]:i.SRC_ALPHA,[kd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Ud]:i.DST_ALPHA,[Nd]:i.ONE_MINUS_SRC_COLOR,[ir]:i.ONE_MINUS_SRC_ALPHA,[Bd]:i.ONE_MINUS_DST_COLOR,[Fd]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[Vd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(O,$,at,ct,ut,ft,At,et,Nt,yt){if(O===tr){p===!0&&(Pt(i.BLEND),p=!1);return}if(p===!1&&(pt(i.BLEND),p=!0),O!==Kr){if(O!==m||yt!==A){if((_!==er||E!==er)&&(i.blendEquation(i.FUNC_ADD),_=er,E=er),yt)switch(O){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case au:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",O);break}else switch(O){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case au:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",O);break}y=null,M=null,S=null,x=null,b.set(0,0,0),I=0,m=O,A=yt}return}ut=ut||$,ft=ft||at,At=At||ct,($!==_||ut!==E)&&(i.blendEquationSeparate(Wt[$],Wt[ut]),_=$,E=ut),(at!==y||ct!==M||ft!==S||At!==x)&&(i.blendFuncSeparate(Ue[at],Ue[ct],Ue[ft],Ue[At]),y=at,M=ct,S=ft,x=At),(et.equals(b)===!1||Nt!==I)&&(i.blendColor(et.r,et.g,et.b,Nt),b.copy(et),I=Nt),m=O,A=!1}function sn(O,$){O.side===Te?Pt(i.CULL_FACE):pt(i.CULL_FACE);let at=O.side===un;$&&(at=!at),se(at),O.blending===Yr&&O.transparent===!1?ge(tr):ge(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let ct=O.stencilWrite;l.setTest(ct),ct&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),gn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(O){C!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),C=O)}function rn(O){O!==Td?(pt(i.CULL_FACE),O!==L&&(O===ru?i.cullFace(i.BACK):O===Ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),L=O}function ye(O){O!==D&&(N&&i.lineWidth(O),D=O)}function gn(O,$,at){O?(pt(i.POLYGON_OFFSET_FILL),(U!==$||z!==at)&&(U=$,z=at,a.getReversed()&&($=-$,at=-at),i.polygonOffset($,at))):Pt(i.POLYGON_OFFSET_FILL)}function wn(O){O?pt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function Tn(O){O===void 0&&(O=i.TEXTURE0+B-1),F!==O&&(i.activeTexture(O),F=O)}function G(O,$,at){at===void 0&&(F===null?at=i.TEXTURE0+B-1:at=F);let ct=W[at];ct===void 0&&(ct={type:void 0,texture:void 0},W[at]=ct),(ct.type!==O||ct.texture!==$)&&(F!==at&&(i.activeTexture(at),F=at),i.bindTexture(O,$||_t[O]),ct.type=O,ct.texture=$)}function Ke(){let O=W[F];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function qt(){try{i.compressedTexImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function mt(){try{i.texSubImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function P(){try{i.texStorage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function q(){try{i.texImage2D(...arguments)}catch(O){zt("WebGLState:",O)}}function lt(){try{i.texImage3D(...arguments)}catch(O){zt("WebGLState:",O)}}function nt(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function it(O,$){u[O]!==$&&(i.pixelStorei(O,$),u[O]=$)}function Z(O){X.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),X.copy(O))}function j(O){rt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),rt.copy(O))}function tt(O,$){let at=c.get($);at===void 0&&(at=new WeakMap,c.set($,at));let ct=at.get(O);ct===void 0&&(ct=i.getUniformBlockIndex($,O.name),i.uniformBlockBinding($,ct,ct),at.set(O,ct))}function ht(O,$,at){let ut=c.get($).get(O);o[ut]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,at),o[ut]=at)}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},F=null,W={},f={},o={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,y=null,M=null,E=null,S=null,x=null,b=new oe(0,0,0),I=0,A=!1,C=null,L=null,D=null,U=null,z=null,X.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:pt,disable:Pt,bindFramebuffer:te,getBoundFramebuffer:Mt,drawBuffers:Gt,useProgram:ie,setBlending:ge,setMaterial:sn,setFlipSided:se,setCullFace:rn,setLineWidth:ye,setPolygonOffset:gn,setScissorTest:wn,activeTexture:Tn,bindTexture:G,unbindTexture:Ke,compressedTexImage2D:ue,compressedTexImage3D:qt,texImage2D:q,texImage3D:lt,pixelStorei:it,getParameter:nt,updateUBOMapping:tt,uniformBlockBinding:ht,texStorage2D:P,texStorage3D:w,texSubImage2D:mt,texSubImage3D:Fe,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Ot,scissor:Z,viewport:j,reset:dt}}function p1(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(P=>g.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return p?new OffscreenCanvas(P,w):Ba("canvas")}function _(P,w,q){let lt=1,nt=Ot(P);if((nt.width>q||nt.height>q)&&(lt=q/Math.max(nt.width,nt.height)),lt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let it=Math.floor(lt*nt.width),Z=Math.floor(lt*nt.height);f===void 0&&(f=m(it,Z));let j=w?m(it,Z):f;return j.width=it,j.height=Z,j.getContext("2d").drawImage(P,0,0,it,Z),kt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+it+"x"+Z+")."),j}else return"data"in P&&kt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function y(P){return P.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,w,q,lt,nt,it=!1){if(P!==null){if(i[P]!==void 0)return i[P];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z;lt&&(Z=t.get("EXT_texture_norm16"),Z||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===i.RED&&(q===i.FLOAT&&(j=i.R32F),q===i.HALF_FLOAT&&(j=i.R16F),q===i.UNSIGNED_BYTE&&(j=i.R8),q===i.UNSIGNED_SHORT&&Z&&(j=Z.R16_EXT),q===i.SHORT&&Z&&(j=Z.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.R8UI),q===i.UNSIGNED_SHORT&&(j=i.R16UI),q===i.UNSIGNED_INT&&(j=i.R32UI),q===i.BYTE&&(j=i.R8I),q===i.SHORT&&(j=i.R16I),q===i.INT&&(j=i.R32I)),w===i.RG&&(q===i.FLOAT&&(j=i.RG32F),q===i.HALF_FLOAT&&(j=i.RG16F),q===i.UNSIGNED_BYTE&&(j=i.RG8),q===i.UNSIGNED_SHORT&&Z&&(j=Z.RG16_EXT),q===i.SHORT&&Z&&(j=Z.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RG8UI),q===i.UNSIGNED_SHORT&&(j=i.RG16UI),q===i.UNSIGNED_INT&&(j=i.RG32UI),q===i.BYTE&&(j=i.RG8I),q===i.SHORT&&(j=i.RG16I),q===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGB8UI),q===i.UNSIGNED_SHORT&&(j=i.RGB16UI),q===i.UNSIGNED_INT&&(j=i.RGB32UI),q===i.BYTE&&(j=i.RGB8I),q===i.SHORT&&(j=i.RGB16I),q===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),q===i.UNSIGNED_INT&&(j=i.RGBA32UI),q===i.BYTE&&(j=i.RGBA8I),q===i.SHORT&&(j=i.RGBA16I),q===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&Z&&(j=Z.RGB16_EXT),q===i.SHORT&&Z&&(j=Z.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let tt=it?Fa:re.getTransfer(nt);q===i.FLOAT&&(j=i.RGBA32F),q===i.HALF_FLOAT&&(j=i.RGBA16F),q===i.UNSIGNED_BYTE&&(j=tt===ve?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Z&&(j=Z.RGBA16_EXT),q===i.SHORT&&Z&&(j=Z.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(P,w){let q;return P?w===null||w===Wn||w===sr?q=i.DEPTH24_STENCIL8:w===An?q=i.DEPTH32F_STENCIL8:w===Zr&&(q=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Wn||w===sr?q=i.DEPTH_COMPONENT24:w===An?q=i.DEPTH_COMPONENT32F:w===Zr&&(q=i.DEPTH_COMPONENT16),q}function b(P,w){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Se&&P.minFilter!==be?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){let w=new WeakRef(P);n.get(P).__ref=w,g.add(w),v.register(P,w,w)}function A(P){let w=n.get(P).__ref;w!==void 0&&(g.delete(w),v.unregister(w))}function C(P){D(P.target)}function L(P){U(P.target)}function D(P){P.removeEventListener("dispose",C),A(P),B(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function U(P){P.removeEventListener("dispose",L),A(P),k(P)}function z(){for(let P of g){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):D(w))}g.clear(),u.clear()}function B(P){let w=n.get(P);if(w.__webglInit===void 0)return;let q=P.source,lt=d.get(q);if(lt){let nt=lt[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&N(P),Object.keys(lt).length===0&&d.delete(q)}n.remove(P)}function N(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let q=P.source,lt=d.get(q);delete lt[w.__cacheKey],a.memory.textures--}function k(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&D(q),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let it=0;it<w.__webglFramebuffer[nt].length;it++)i.deleteFramebuffer(w.__webglFramebuffer[nt][it]);else i.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[nt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let lt=P.textures;for(let nt=0,it=lt.length;nt<it;nt++){let Z=n.get(lt[nt]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(lt[nt])}n.remove(P)}let R=0;function F(){R=0}function W(){return R}function Q(P){R=P}function st(){let P=R;return P>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function X(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function rt(P,w){let q=n.get(P);if(P.isVideoTexture&&Fe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let lt=P.image;if(lt===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(q,P,w);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function ot(P,w){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ge(q,P,w);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function _t(P,w){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ge(q,P,w);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function pt(P,w){let q=n.get(P);if(P.version>0&&q.__version!==P.version){sn(q,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let Pt={[bi]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},te={[Se]:i.NEAREST,[Ql]:i.NEAREST_MIPMAP_NEAREST,[_u]:i.NEAREST_MIPMAP_LINEAR,[be]:i.LINEAR,[qd]:i.LINEAR_MIPMAP_NEAREST,[fn]:i.LINEAR_MIPMAP_LINEAR},Mt={[Jd]:i.NEVER,[Cu]:i.ALWAYS,[$d]:i.LESS,[Au]:i.LEQUAL,[jd]:i.EQUAL,[Ru]:i.GEQUAL,[Qd]:i.GREATER,[tp]:i.NOTEQUAL};function Gt(P,w){let q=w.magFilter,lt=w.minFilter;if(w.type===An&&w.format!==Ei&&w.format!==Pi&&t.has("OES_texture_float_linear")===!1&&((q!==Se||lt!==Se&&lt!==Ql)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Se,lt=lt!==Se&&lt!==be&&w.mipmaps.length>0?Ql:Se),i.texParameteri(P,i.TEXTURE_WRAP_S,Pt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Pt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Pt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,te[q]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,te[lt]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Se||w.minFilter!==_u&&w.minFilter!==fn||w.type===An&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ie(P,w){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",C),I(w));let lt=w.source,nt=d.get(lt);nt===void 0&&(nt={},d.set(lt,nt));let it=X(w);if(it!==P.__cacheKey){nt[it]===void 0&&(nt[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),nt[it].usedTimes++;let Z=nt[P.__cacheKey];Z!==void 0&&(nt[P.__cacheKey].usedTimes--,Z.usedTimes===0&&N(w)),P.__cacheKey=it,P.__webglTexture=nt[it].texture}return q}function Wt(P,w,q){return Math.floor(Math.floor(P/q)/w)}function Ue(P,w,q,lt){let it=P.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,lt,w.data);else{it.sort((dt,O)=>dt.start-O.start);let Z=0;for(let dt=1;dt<it.length;dt++){let O=it[Z],$=it[dt],at=O.start+O.count,ct=Wt($.start,w.width,4),ut=Wt(O.start,w.width,4);$.start<=at+1&&ct===ut&&Wt($.start+$.count-1,w.width,4)===ct?O.count=Math.max(O.count,$.start+$.count-O.start):(++Z,it[Z]=$)}it.length=Z+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let dt=0,O=it.length;dt<O;dt++){let $=it[dt],at=Math.floor($.start/4),ct=Math.ceil($.count/4),ut=at%w.width,ft=Math.floor(at/w.width),At=ct,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(i.TEXTURE_2D,0,ut,ft,At,et,q,lt,w.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function ge(P,w,q){let lt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(lt=i.TEXTURE_3D);let nt=ie(P,w),it=w.source;e.bindTexture(lt,P.__webglTexture,i.TEXTURE0+q);let Z=n.get(it);if(it.version!==Z.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let et=re.getPrimaries(re.workingColorSpace),Nt=w.colorSpace===ei?null:re.getPrimaries(w.colorSpace),yt=w.colorSpace===ei||et===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let tt=_(w.image,!1,s.maxTextureSize);tt=Ft(w,tt);let ht=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),O=S(w.internalFormat,ht,dt,w.normalized,w.colorSpace,w.isVideoTexture);Gt(lt,w);let $,at=w.mipmaps,ct=w.isVideoTexture!==!0,ut=Z.__version===void 0||nt===!0,ft=it.dataReady,At=b(w,tt);if(w.isDepthTexture)O=x(w.format===Pi,w.type),ut&&(ct?e.texStorage2D(i.TEXTURE_2D,1,O,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,O,tt.width,tt.height,0,ht,dt,null));else if(w.isDataTexture)if(at.length>0){ct&&ut&&e.texStorage2D(i.TEXTURE_2D,At,O,at[0].width,at[0].height);for(let et=0,Nt=at.length;et<Nt;et++)$=at[et],ct?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,$.width,$.height,ht,dt,$.data):e.texImage2D(i.TEXTURE_2D,et,O,$.width,$.height,0,ht,dt,$.data);w.generateMipmaps=!1}else ct?(ut&&e.texStorage2D(i.TEXTURE_2D,At,O,tt.width,tt.height),ft&&Ue(w,tt,ht,dt)):e.texImage2D(i.TEXTURE_2D,0,O,tt.width,tt.height,0,ht,dt,tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ct&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,O,at[0].width,at[0].height,tt.depth);for(let et=0,Nt=at.length;et<Nt;et++)if($=at[et],w.format!==Rn)if(ht!==null)if(ct){if(ft)if(w.layerUpdates.size>0){let yt=Ou($.width,$.height,w.format,w.type);for(let xt of w.layerUpdates){let Bt=$.data.subarray(xt*yt/$.data.BYTES_PER_ELEMENT,(xt+1)*yt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,xt,$.width,$.height,1,ht,Bt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,$.width,$.height,tt.depth,ht,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,O,$.width,$.height,tt.depth,0,$.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,$.width,$.height,tt.depth,ht,dt,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,O,$.width,$.height,tt.depth,0,ht,dt,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ct&&ut&&e.texStorage2D(i.TEXTURE_2D,At,O,at[0].width,at[0].height);for(let et=0,Nt=at.length;et<Nt;et++)$=at[et],w.format!==Rn?ht!==null?ct?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,$.width,$.height,ht,$.data):e.compressedTexImage2D(i.TEXTURE_2D,et,O,$.width,$.height,0,$.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,$.width,$.height,ht,dt,$.data):e.texImage2D(i.TEXTURE_2D,et,O,$.width,$.height,0,ht,dt,$.data)}else if(w.isDataArrayTexture)if(ct){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,O,tt.width,tt.height,tt.depth),ft)if(w.layerUpdates.size>0){let et=Ou(tt.width,tt.height,w.format,w.type);for(let Nt of w.layerUpdates){let yt=tt.data.subarray(Nt*et/tt.data.BYTES_PER_ELEMENT,(Nt+1)*et/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Nt,tt.width,tt.height,1,ht,dt,yt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ht,dt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,tt.width,tt.height,tt.depth,0,ht,dt,tt.data);else if(w.isData3DTexture)ct?(ut&&e.texStorage3D(i.TEXTURE_3D,At,O,tt.width,tt.height,tt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ht,dt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,O,tt.width,tt.height,tt.depth,0,ht,dt,tt.data);else if(w.isFramebufferTexture){if(ut)if(ct)e.texStorage2D(i.TEXTURE_2D,At,O,tt.width,tt.height);else{let et=tt.width,Nt=tt.height;for(let yt=0;yt<At;yt++)e.texImage2D(i.TEXTURE_2D,yt,O,et,Nt,0,ht,dt,null),et>>=1,Nt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==et){et.appendChild(tt),u.add(w),et.onpaint=Bt=>{let Ie=Bt.changedElements;for(let Dn of u)Ie.includes(Dn.image)&&(Dn.needsUpdate=!0)},et.requestPaint();return}let Nt;try{Nt=et.getElementImageDefaultSize(tt)}catch(Bt){if(Bt.name!=="InvalidStateError")throw Bt;et.requestPaint();return}let yt=Math.ceil(Nt.width),xt=Math.ceil(Nt.height);if(yt===0||xt===0)return;(ut||P.__width!==yt||P.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,yt,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=yt,P.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:yt,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(at.length>0){if(ct&&ut){let et=Ot(at[0]);e.texStorage2D(i.TEXTURE_2D,At,O,et.width,et.height)}for(let et=0,Nt=at.length;et<Nt;et++)$=at[et],ct?ft&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht,dt,$):e.texImage2D(i.TEXTURE_2D,et,O,ht,dt,$);w.generateMipmaps=!1}else if(ct){if(ut){let et=Ot(tt);e.texStorage2D(i.TEXTURE_2D,At,O,et.width,et.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,dt,tt)}else e.texImage2D(i.TEXTURE_2D,0,O,ht,dt,tt);y(w)&&w.mipmapsAutoUpdate===!0&&M(lt),Z.__version=it.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function sn(P,w,q){if(w.image.length!==6)return;let lt=ie(P,w),nt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let it=n.get(nt);if(nt.version!==it.__version||lt===!0){e.activeTexture(i.TEXTURE0+q);let Z=re.getPrimaries(re.workingColorSpace),j=w.colorSpace===ei?null:re.getPrimaries(w.colorSpace),tt=w.colorSpace===ei||Z===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ht=w.isCompressedTexture||w.image[0].isCompressedTexture,dt=w.image[0]&&w.image[0].isDataTexture,O=[];for(let xt=0;xt<6;xt++)!ht&&!dt?O[xt]=_(w.image[xt],!0,s.maxCubemapSize):O[xt]=dt?w.image[xt].image:w.image[xt],O[xt]=Ft(w,O[xt]);let $=O[0],at=r.convert(w.format,w.colorSpace),ct=r.convert(w.type),ut=S(w.internalFormat,at,ct,w.normalized,w.colorSpace),ft=w.isVideoTexture!==!0,At=it.__version===void 0||lt===!0,et=nt.dataReady,Nt=b(w,$);Gt(i.TEXTURE_CUBE_MAP,w);let yt;if(w.isDepthTexture){if(ut=x(w.format===Pi,w.type),At)if(ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,$.width,$.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ut,$.width,$.height,0,at,ct,null)}else if(ht){ft&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ut,$.width,$.height);for(let xt=0;xt<6;xt++){yt=O[xt].mipmaps;for(let Bt=0;Bt<yt.length;Bt++){let Ie=yt[Bt];w.format!==Rn?at!==null?ft?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,0,0,Ie.width,Ie.height,at,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,ut,Ie.width,Ie.height,0,Ie.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,0,0,Ie.width,Ie.height,at,ct,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt,ut,Ie.width,Ie.height,0,at,ct,Ie.data)}}}else{if(yt=w.mipmaps,ft&&At){yt.length>0&&Nt++;let xt=Ot(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ut,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(dt){ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,O[xt].width,O[xt].height,at,ct,O[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ut,O[xt].width,O[xt].height,0,at,ct,O[xt].data);for(let Bt=0;Bt<yt.length;Bt++){let Dn=yt[Bt].image[xt].image;ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,0,0,Dn.width,Dn.height,at,ct,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,ut,Dn.width,Dn.height,0,at,ct,Dn.data)}}else{ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,at,ct,O[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ut,at,ct,O[xt]);for(let Bt=0;Bt<yt.length;Bt++){let Ie=yt[Bt];ft?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,0,0,at,ct,Ie.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt+1,ut,at,ct,Ie.image[xt])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),it.__version=nt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function se(P,w,q,lt,nt,it){let Z=r.convert(q.format,q.colorSpace),j=r.convert(q.type),tt=S(q.internalFormat,Z,j,q.normalized,q.colorSpace),ht=n.get(w),dt=n.get(q);if(dt.__renderTarget=w,!ht.__hasExternalTextures){let O=Math.max(1,w.width>>it),$=Math.max(1,w.height>>it);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,it,tt,O,$,w.depth,0,Z,j,null):e.texImage2D(nt,it,tt,O,$,0,Z,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),mt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,nt,dt.__webglTexture,0,qt(w)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,nt,dt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(P,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let lt=w.depthTexture,nt=lt&&lt.isDepthTexture?lt.type:null,it=x(w.stencilBuffer,nt),Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(w),it,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(w),it,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,it,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,P)}else{let lt=w.textures;for(let nt=0;nt<lt.length;nt++){let it=lt[nt],Z=r.convert(it.format,it.colorSpace),j=r.convert(it.type),tt=S(it.internalFormat,Z,j,it.normalized,it.colorSpace);mt(w)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(w),tt,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(w),tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,tt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(P,w,q){let lt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(w.depthTexture);nt.__renderTarget=w;let it=lt?w.depthTexture.image[0]:w.depthTexture.image;(!nt.__webglTexture||it.width!==w.width||it.height!==w.height)&&(it.width=w.width,it.height=w.height,w.depthTexture.needsUpdate=!0),lt?pt(w.depthTexture,0):rt(w.depthTexture,0);let Z=nt.__webglTexture,j=qt(w),tt=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ht=w.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ei)mt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,tt,Z,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ht,tt,Z,0);else if(w.depthTexture.format===Pi)mt(w)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,tt,Z,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ht,tt,Z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(P){let w=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let lt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),lt){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,lt.removeEventListener("dispose",nt)};lt.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=lt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let lt=0;lt<6;lt++)ye(w.__webglFramebuffer[lt],P,lt);else P.texture.mipmaps.length>0?ye(w.__webglFramebuffer[0],P,0):ye(w.__webglFramebuffer,P,0);else if(q){w.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[lt]),w.__webglDepthbuffer[lt]===void 0)w.__webglDepthbuffer[lt]=i.createRenderbuffer(),rn(w.__webglDepthbuffer[lt],P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,it)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),rn(w.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wn(P,w,q){let lt=n.get(P);w!==void 0&&se(lt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&gn(P)}function Tn(P){let w=P.texture,q=n.get(P),lt=n.get(w);P.addEventListener("dispose",L),I(P);let nt=P.textures,it=P.isWebGLCubeRenderTarget===!0,Z=nt.length>1;if(Z||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=w.version,a.memory.textures++),it){q.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){q.__webglFramebuffer[j]=[];for(let tt=0;tt<w.mipmaps.length;tt++)q.__webglFramebuffer[j][tt]=i.createFramebuffer()}else q.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)q.__webglFramebuffer[j]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Z)for(let j=0,tt=nt.length;j<tt;j++){let ht=n.get(nt[j]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&mt(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let tt=nt[j];q.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[j]);let ht=r.convert(tt.format,tt.colorSpace),dt=r.convert(tt.type),O=S(tt.internalFormat,ht,dt,tt.normalized,tt.colorSpace,P.isXRRenderTarget===!0),$=qt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,O,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,q.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),rn(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)se(q.__webglFramebuffer[j][tt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else se(q.__webglFramebuffer[j],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Z){for(let j=0,tt=nt.length;j<tt;j++){let ht=nt[j],dt=n.get(ht),O=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,dt.__webglTexture),Gt(O,ht),se(q.__webglFramebuffer,P,ht,i.COLOR_ATTACHMENT0+j,O,0),y(ht)&&M(O)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,lt.__webglTexture),Gt(j,w),w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)se(q.__webglFramebuffer[tt],P,w,i.COLOR_ATTACHMENT0,j,tt);else se(q.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,j,0);y(w)?M(j):w.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&gn(P)}function G(P){let w=P.textures;for(let q=0,lt=w.length;q<lt;q++){let nt=w[q];if(y(nt)&&nt.mipmapsAutoUpdate===!0){let it=E(P),Z=n.get(nt).__webglTexture;e.bindTexture(it,Z),M(it),e.unbindTexture()}}}let Ke=[];function ue(P){if(P.samples>0){if(mt(P)===!1){let w=P.textures,q=P.width,lt=P.height,nt=i.COLOR_BUFFER_BIT,it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=n.get(P),j=w.length>1;if(j)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ht]);let dt=n.get(w[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,q,lt,0,0,q,lt,nt,i.NEAREST),o===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+ht),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ke.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ht]);let dt=n.get(w[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&o){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function qt(P){return Math.min(s.maxSamples,P.samples)}function mt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Fe(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Ft(P,w){let q=P.colorSpace,lt=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Ks&&q!==ei&&(re.getTransfer(q)===ve?(lt!==Rn||nt!==Je)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",q)),w}function Ot(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=F,this.getTextureUnits=W,this.setTextureUnits=Q,this.setTexture2D=rt,this.setTexture2DArray=ot,this.setTexture3D=_t,this.setTextureCube=pt,this.rebindTextures=wn,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=se,this.useMultisampledRTT=mt,this.dispose=z}function m1(i,t){function e(n,s=ei){let r,a=re.getTransfer(s);if(n===Je)return i.UNSIGNED_BYTE;if(n===ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return i.BYTE;if(n===Mu)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===wu)return i.RGB;if(n===Rn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===es)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===po||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gc||n===vc||n===xc||n===_c||n===yc||n===Mc||n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_c)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Pc||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Nc||n===mo||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var g1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v1=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ee({vertexShader:g1,fragmentShader:v1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new ju,m={},_=e.getContextAttributes(),y=null,M=null,E=[],S=[],x=new bt,b=null,I=null,A=new Mn;A.viewport=new Xt;let C=new Mn;C.viewport=new Xt;let L=[A,C],D=new Jl,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let rt=E[X];return rt===void 0&&(rt=new Hr,E[X]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(X){let rt=E[X];return rt===void 0&&(rt=new Hr,E[X]=rt),rt.getGripSpace()},this.getHand=function(X){let rt=E[X];return rt===void 0&&(rt=new Hr,E[X]=rt),rt.getHandSpace()};function B(X){let rt=S.indexOf(X.inputSource);if(rt===-1)return;let ot=E[rt];ot!==void 0&&(ot.update(X.inputSource,X.frame,c||a),ot.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let X=0;X<E.length;X++){let rt=S[X];rt!==null&&(S[X]=null,E[X].disconnect(rt))}U=null,z=null,p.reset();for(let X in m)delete m[X];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,_t=null,pt=null;_.depth&&(pt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=_.stencil?Pi:Ei,_t=_.stencil?sr:Wn);let Pt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ge(f.textureWidth,f.textureHeight,{format:Rn,type:Je,depthTexture:new fi(f.textureWidth,f.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ot={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ge(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(X){for(let rt=0;rt<X.removed.length;rt++){let ot=X.removed[rt],_t=S.indexOf(ot);_t>=0&&(S[_t]=null,E[_t].disconnect(ot))}for(let rt=0;rt<X.added.length;rt++){let ot=X.added[rt],_t=S.indexOf(ot);if(_t===-1){for(let Pt=0;Pt<E.length;Pt++)if(Pt>=S.length){S.push(ot),_t=Pt;break}else if(S[Pt]===null){S[Pt]=ot,_t=Pt;break}if(_t===-1)break}let pt=E[_t];pt&&pt.connect(ot)}}function R(X,rt){rt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(rt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let rt=X.near,ot=X.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(ot=p.depthFar)),D.near=C.near=A.near=rt,D.far=C.far=A.far=ot,(U!==D.near||z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,z=D.far),D.layers.mask=X.layers.mask|6,A.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let _t=X.parent,pt=D.cameras;R(D,_t);for(let Pt=0;Pt<pt.length;Pt++)R(pt[Pt],_t);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),F(X,D,_t)};function F(X,rt,ot){ot===null?X.matrix.copy(rt.matrixWorld):(X.matrix.copy(ot.matrixWorld),X.matrix.invert(),X.matrix.multiply(rt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(rt.projectionMatrix),X.projectionMatrixInverse.copy(rt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=El*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(X){o=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(X){return m[X]};let W=null;function Q(X,rt){if(h=rt.getViewerPose(c||a),g=rt,h!==null){let ot=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let _t=!1;ot.length!==D.cameras.length&&(D.cameras.length=0,_t=!0);for(let Mt=0;Mt<ot.length;Mt++){let Gt=ot[Mt],ie=null;if(d!==null)ie=d.getViewport(Gt);else{let Ue=u.getViewSubImage(f,Gt);ie=Ue.viewport,Mt===0&&(t.setRenderTargetTextures(M,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(M))}let Wt=L[Mt];Wt===void 0&&(Wt=new Mn,Wt.layers.enable(Mt),Wt.viewport=new Xt,L[Mt]=Wt),Wt.matrix.fromArray(Gt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Gt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ie.x,ie.y,ie.width,ie.height),Mt===0&&(D.matrix.copy(Wt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),_t===!0&&D.cameras.push(Wt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Mt=u.getDepthInformation(ot[0]);Mt&&Mt.isValid&&Mt.texture&&p.init(Mt,s.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Mt=0;Mt<ot.length;Mt++){let Gt=ot[Mt].camera;if(Gt){let ie=m[Gt];ie||(ie=new qa,m[Gt]=ie);let Wt=u.getCameraImage(Gt);ie.sourceTexture=Wt}}}}for(let ot=0;ot<E.length;ot++){let _t=S[ot],pt=E[ot];_t!==null&&pt!==void 0&&pt.update(_t,rt,c||a)}W&&W(X,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let st=new Up;st.setAnimationLoop(Q),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},x1=new ae,Xp=new Vt;Xp.set(-1,0,0,0,1,0,0,0,1);function _1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Nu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&l(p,m)):m.isPointsMaterial?o(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===un&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===un&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(x1.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function l(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function o(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y1(i,t,e,n){let s={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function l(_,y){let M=s[_.id];M===void 0&&(g(_),M=o(_),s[_.id]=M,_.addEventListener("dispose",p));let E=y.program;n.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function o(_){let y=i.createBuffer(),M=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){let b=M[S];if(Array.isArray(b))for(let I=0,A=b.length;I<A;I++)h(b[I],S,I,E);else h(b,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,M,E){if(f(_,y,M,E)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let I=0;I<x.length;I++){let A=x[I],C=v(A,!0);u(A,_.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,E){let S=_.value,x=y+"_"+M;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let b=E[x],I=!1;for(let A=0;A<S.length;A++)d(S[A],b,A)===!0&&(I=!0);return I}return d(S,E,x)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let E=y[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let y=_.uniforms,M=0,E=16;for(let x=0,b=y.length;x<b;x++){let I=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,C=I.length;A<C;A++){let L=I[A],D=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(y[x])||Array.isArray(L.value),z=M;for(let N=0,k=D.length;N<k;N++){let R=D[N],F=v(R,U),W=M%E,Q=W%F.boundary,st=W+Q;M+=Q,st!==0&&E-st<F.storage&&(M+=E-st),N===0&&(z=M),M+=F.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((M-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let S=M%E;return S>0&&(M+=E-S),_.__size=M,_.__cache={},this}function v(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let y=_.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:m}}var M1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function S1(){return Li===null&&(Li=new Qn(M1,16,16,Cs,dn),Li.name="DFG_LUT",Li.minFilter=be,Li.magFilter=be,Li.wrapS=Nn,Li.wrapT=Nn,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var Vc=class{constructor(t={}){let{canvas:e=np(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Je}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=d,p=new Set([rc,sc,ic]),m=new Set([Je,Wn,Zr,sr,ec,nc]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,L=null,D=null,U=null,z=null;this._outputColorSpace=Hn;let B=0,N=0,k=null,R=-1,F=null,W=new Xt,Q=new Xt,st=null,X=new oe(0),rt=0,ot=e.width,_t=e.height,pt=1,Pt=null,te=null,Mt=new Xt(0,0,ot,_t),Gt=new Xt(0,0,ot,_t),ie=!1,Wt=new Js,Ue=new Cl,ge=!1,sn=!1,se=new ae,rn=new H,ye=new Xt,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wn=!1;function Tn(){return k===null?pt:1}let G=n;function Ke(T,V){return e.getContext(T,V)}let ue,qt,mt,Fe,Ft,Ot,P,w,q,lt,nt,it,Z,j,tt,ht,dt,O,$,at,ct,ut,ft;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),G===null){let V="webgl2";if(G=Ke(V,T),G===null)throw Ke(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(T){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),zt("WebGLRenderer: "+T.message),T}function At(){ue=new D_(G),ue.init(),ct=new m1(G,ue),qt=new S_(G,ue,t,ct),mt=new d1(G,ue),qt.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),D=G.createFramebuffer(),U=G.createFramebuffer(),z=G.createFramebuffer(),Fe=new F_(G),Ft=new Qy,Ot=new p1(G,ue,mt,Ft,qt,ct,Fe),P=new L_(A),w=new Ug(G),ut=new y_(G,w),q=new N_(G,w,Fe,ut),lt=new B_(G,q,w,ut,Fe),O=new O_(G,qt,Ot),tt=new b_(Ft),nt=new jy(A,P,ue,qt,ut,tt),it=new _1(A,Ft),Z=new e1,j=new o1(ue),dt=new __(A,P,mt,lt,g,o),ht=new f1(A,lt,qt),ft=new y1(G,Fe,qt,mt),$=new M_(G,ue,Fe),at=new U_(G,ue,Fe),Fe.programs=nt.programs,A.capabilities=qt,A.extensions=ue,A.properties=Ft,A.renderLists=Z,A.shadowMap=ht,A.state=mt,A.info=Fe}v!==Je&&(I=new z_(v,e.width,e.height,l,s,r));let et=new Qu(A,G);this.xr=et,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=ue.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ue.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(T){T===void 0||T===pt||(pt=T,this.setSize(ot,_t,!1))},this.getSize=function(T){return T.set(ot,_t)},this.setSize=function(T,V,J=!0){if(et.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=T,_t=V,e.width=Math.floor(T*pt),e.height=Math.floor(V*pt),J===!0&&(e.style.width=T+"px",e.style.height=V+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(ot*pt,_t*pt).floor()},this.setDrawingBufferSize=function(T,V,J){ot=T,_t=V,pt=J,e.width=Math.floor(T*J),e.height=Math.floor(V*J),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(v===Je){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(W)},this.getViewport=function(T){return T.copy(Mt)},this.setViewport=function(T,V,J,Y){T.isVector4?Mt.set(T.x,T.y,T.z,T.w):Mt.set(T,V,J,Y),mt.viewport(W.copy(Mt).multiplyScalar(Tn()).round())},this.getScissor=function(T){return T.copy(Gt)},this.setScissor=function(T,V,J,Y){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,V,J,Y),mt.scissor(Q.copy(Gt).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(T){mt.setScissorTest(ie=T)},this.setOpaqueSort=function(T){Pt=T},this.setTransparentSort=function(T){te=T},this.getClearColor=function(T){return T.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,J=!0){let Y=0;if(T){let K=!1;if(k!==null){let gt=k.texture.format;K=p.has(gt)}if(K){let gt=k.texture.type,Tt=m.has(gt),vt=dt.getClearColor(),St=dt.getClearAlpha(),Ct=vt.r,Lt=vt.g,jt=vt.b;Tt?(_[0]=Ct,_[1]=Lt,_[2]=jt,_[3]=St,G.clearBufferuiv(G.COLOR,0,_)):(y[0]=Ct,y[1]=Lt,y[2]=jt,y[3]=St,G.clearBufferiv(G.COLOR,0,y))}else Y|=G.COLOR_BUFFER_BIT}V&&(Y|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&G.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),I!==null&&I.dispose(),dt.dispose(),Z.dispose(),j.dispose(),Ot.dispose(),Ft.dispose(),P.dispose(),lt.dispose(),q.dispose(),ut.dispose(),ft.dispose(),nt.dispose(),et.dispose(),et.removeEventListener("sessionstart",xn),et.removeEventListener("sessionend",an),we.stop()};function Nt(T){T.preventDefault(),Pu("WebGLRenderer: Context Lost."),C=!0}function yt(){Pu("WebGLRenderer: Context Restored."),C=!1;let T=Fe.autoReset,V=ht.enabled,J=ht.autoUpdate,Y=ht.needsUpdate,K=ht.type;At(),Fe.autoReset=T,ht.enabled=V,ht.autoUpdate=J,ht.needsUpdate=Y,ht.type=K}function xt(T){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){let V=T.target;V.removeEventListener("dispose",Bt),Ie(V)}function Ie(T){Dn(T),Ft.remove(T)}function Dn(T){let V=Ft.get(T).programs;V!==void 0&&(V.forEach(function(J){nt.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,J,Y,K,gt){V===null&&(V=gn);let Tt=K.isMesh&&K.matrixWorld.determinantAffine()<0,vt=ms(T,V,J,Y,K);mt.setMaterial(Y,Tt);let St=J.index,Ct=1;if(Y.wireframe===!0){if(St=q.getWireframeAttribute(J),St===void 0)return;Ct=2}let Lt=J.drawRange,jt=J.attributes.position,Rt=Lt.start*Ct,Yt=(Lt.start+Lt.count)*Ct;gt!==null&&(Rt=Math.max(Rt,gt.start*Ct),Yt=Math.min(Yt,(gt.start+gt.count)*Ct)),St!==null?(Rt=Math.max(Rt,0),Yt=Math.min(Yt,St.count)):jt!=null&&(Rt=Math.max(Rt,0),Yt=Math.min(Yt,jt.count));let Me=Yt-Rt;if(Me<0||Me===1/0)return;ut.setup(K,Y,vt,J,St);let me,fe=$;if(St!==null&&(me=w.get(St),fe=at,fe.setIndex(me)),K.isMesh)Y.wireframe===!0?(mt.setLineWidth(Y.wireframeLinewidth*Tn()),fe.setMode(G.LINES)):fe.setMode(G.TRIANGLES);else if(K.isLine){let He=Y.linewidth;He===void 0&&(He=1),mt.setLineWidth(He*Tn()),K.isLineSegments?fe.setMode(G.LINES):K.isLineLoop?fe.setMode(G.LINE_LOOP):fe.setMode(G.LINE_STRIP)}else K.isPoints?fe.setMode(G.POINTS):K.isSprite&&fe.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))fe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let He=K._multiDrawStarts,wt=K._multiDrawCounts,de=K._multiDrawCount,Qt=St?w.get(St).bytesPerElement:1,Xi=Ft.get(Y).currentProgram.getUniforms();for(let on=0;on<de;on++)Xi.setValue(G,"_gl_DrawID",on),fe.render(He[on]/Qt,wt[on])}else if(K.isInstancedMesh)fe.renderInstances(Rt,Me,K.count);else if(J.isInstancedBufferGeometry){let He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,wt=Math.min(J.instanceCount,He);fe.renderInstances(Rt,Me,wt)}else fe.render(Rt,Me)};function Sa(T,V,J,Y){L!==null&&T.isNodeMaterial&&L.setObject(Y,T),ge===!0&&tt.setState(T,J,!1),T.transparent===!0&&T.side===Te&&T.forceSinglePass===!1?(T.side=un,T.needsUpdate=!0,Vi(T,V,Y),T.side=Ii,T.needsUpdate=!0,Vi(T,V,Y),T.side=Te):Vi(T,V,Y)}this.compile=function(T,V,J=null){J===null&&(J=T),L!==null&&L.renderStart(T,V,J),S=j.get(J),S.init(V),b.push(S),J.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),T!==J&&T.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),sn=this.localClippingEnabled,ge=tt.init(this.clippingPlanes,sn),ge===!0&&tt.setGlobalState(this.clippingPlanes,V),L!==null&&ht.render(S.state.shadowsArray,J,V);let Y=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let gt=K.material;if(gt)if(Array.isArray(gt))for(let Tt=0;Tt<gt.length;Tt++){let vt=gt[Tt];Sa(vt,J,V,K),Y.add(vt)}else Sa(gt,J,V,K),Y.add(gt)}),S=b.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(T,V,J=null){let Y=this.compile(T,V,J);return new Promise(K=>{function gt(){if(Y.forEach(function(Tt){let St=Ft.get(Tt).currentProgram;(St===void 0||St.isReady())&&Y.delete(Tt)}),Y.size===0){K(T);return}setTimeout(gt,10)}ue.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let vn=null;function bh(T){vn&&vn(T)}function xn(){we.stop()}function an(){we.start()}let we=new Up;we.setAnimationLoop(bh),typeof self<"u"&&we.setContext(self),this.setAnimationLoop=function(T){vn=T,et.setAnimationLoop(T),T===null?we.stop():we.start()},et.addEventListener("sessionstart",xn),et.addEventListener("sessionend",an),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(T,V);let J=et.enabled===!0&&et.isPresenting===!0,Y=I!==null&&(k===null||J)&&I.begin(A,k);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(V),V=et.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,V,k),S=j.get(T,b.length),S.init(V),S.state.textureUnits=Ot.getTextureUnits(),b.push(S),se.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ue.setFromArrayCamera(V):Wt.setFromProjectionMatrix(se,$n,V.reversedDepth),sn=this.localClippingEnabled,ge=tt.init(this.clippingPlanes,sn),E=Z.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&zs(Tt,V,-1/0,A.sortObjects)}zs(T,V,0,A.sortObjects),E.finish(),L!==null&&L.updateLights(S.state.lightsArray),A.sortObjects===!0&&E.sort(Pt,te),wn=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,wn&&dt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ge===!0&&tt.beginShadows();let K=S.state.shadowsArray;if(ht.render(K,T,V),ge===!0&&tt.endShadows(),(Y&&I.hasRenderPass())===!1){let Tt=E.opaque,vt=E.transmissive;if(S.setupLights(),V.isArrayCamera){let St=V.cameras;if(vt.length>0)for(let Ct=0,Lt=St.length;Ct<Lt;Ct++){let jt=St[Ct];Hs(Tt,vt,T,jt)}wn&&dt.render(T);for(let Ct=0,Lt=St.length;Ct<Lt;Ct++){let jt=St[Ct];xi(E,T,jt,jt.viewport)}}else vt.length>0&&Hs(Tt,vt,T,V),wn&&dt.render(T),xi(E,T,V)}k!==null&&N===0&&(Ot.updateMultisampleRenderTarget(k),Ot.updateRenderTargetMipmap(k)),Y&&I.end(A),T.isScene===!0&&T.onAfterRender(A,T,V),ut.resetDefaultState(),R=-1,F=null,b.pop(),b.length>0?(S=b[b.length-1],Ot.setTextureUnits(S.state.textureUnits),ge===!0&&tt.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,L!==null&&L.renderEnd()};function zs(T,V,J,Y){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Tt=V.isArrayCamera?Ue:Wt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){Y&&ye.setFromMatrixPosition(T.matrixWorld).applyMatrix4(se);let vt=lt.update(T),St=T.material;St.visible&&E.push(T,vt,St,J,ye.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let Tt=V.isArrayCamera?Ue:Wt;if(!T.frustumCulled||T.intersectsFrustum(Tt)){let vt=lt.update(T),St=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ye.copy(T.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ye.copy(vt.boundingSphere.center)),ye.applyMatrix4(T.matrixWorld).applyMatrix4(se)),Array.isArray(St)){let Ct=vt.groups;for(let Lt=0,jt=Ct.length;Lt<jt;Lt++){let Rt=Ct[Lt],Yt=St[Rt.materialIndex];Yt&&Yt.visible&&E.push(T,vt,Yt,J,ye.z,Rt,V)}}else St.visible&&E.push(T,vt,St,J,ye.z,null,V)}}}let gt=T.children;for(let Tt=0,vt=gt.length;Tt<vt;Tt++)zs(gt[Tt],V,J,Y)}function xi(T,V,J,Y){let{opaque:K,transmissive:gt,transparent:Tt}=T;S.setupLightsView(J),ge===!0&&tt.setGlobalState(A.clippingPlanes,J),Y&&mt.viewport(W.copy(Y)),K.length>0&&Hi(K,V,J),gt.length>0&&Hi(gt,V,J),Tt.length>0&&Hi(Tt,V,J),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Hs(T,V,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let Rt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new Ge(1,1,{generateMipmaps:!0,type:Rt?dn:Je,minFilter:fn,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let gt=S.state.transmissionRenderTarget[Y.id],Tt=Y.viewport||W;gt.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let vt=A.getRenderTarget(),St=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(gt),A.getClearColor(X),rt=A.getClearAlpha(),rt<1&&A.setClearColor(16777215,.5),A.clear(),wn&&dt.render(J);let Lt=A.toneMapping;A.toneMapping=ti;let jt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),ge===!0&&tt.setGlobalState(A.clippingPlanes,Y),Hi(T,J,Y),Ot.updateMultisampleRenderTarget(gt),Ot.updateRenderTargetMipmap(gt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Yt=0,Me=V.length;Yt<Me;Yt++){let me=V[Yt],{object:fe,geometry:He,material:wt,group:de}=me;if(wt.side===Te&&fe.layers.test(Y.layers)){let Qt=wt.side;wt.side=un,wt.needsUpdate=!0,_r(fe,J,Y,He,wt,de),wt.side=Qt,wt.needsUpdate=!0,Rt=!0}}Rt===!0&&(Ot.updateMultisampleRenderTarget(gt),Ot.updateRenderTargetMipmap(gt))}A.setRenderTarget(vt,St,Ct),A.setClearColor(X,rt),jt!==void 0&&(Y.viewport=jt),A.toneMapping=Lt}function Hi(T,V,J){let Y=V.isScene===!0?V.overrideMaterial:null;for(let K=0,gt=T.length;K<gt;K++){let Tt=T[K],{object:vt,geometry:St,group:Ct}=Tt,Lt=Tt.material;Lt.allowOverride===!0&&Y!==null&&(Lt=Y),vt.layers.test(J.layers)&&_r(vt,V,J,St,Lt,Ct)}}function _r(T,V,J,Y,K,gt){L!==null&&K.isNodeMaterial&&L.setObject(T,K),T.onBeforeRender(A,V,J,Y,K,gt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(A,V,J,Y,T,gt),K.transparent===!0&&K.side===Te&&K.forceSinglePass===!1?(K.side=un,K.needsUpdate=!0,A.renderBufferDirect(J,V,Y,K,T,gt),K.side=Ii,K.needsUpdate=!0,A.renderBufferDirect(J,V,Y,K,T,gt),K.side=Te):A.renderBufferDirect(J,V,Y,K,T,gt),T.onAfterRender(A,V,J,Y,K,gt)}function ba(T){let V=0;for(let J of T)J.texture!==null&&V++;return V}function Vi(T,V,J){V.isScene!==!0&&(V=gn);let Y=Ft.get(T),K=S.state.lights,gt=S.state.shadowsArray,Tt=K.state.version,vt=nt.getParameters(T,K.state,gt,V,J,S.state.lightProbeGridArray),St=nt.getProgramCacheKey(vt),Ct=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let Lt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=P.get(T.envMap||Y.environment,Lt),Y.envMapRotation=Y.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Ct===void 0&&(T.addEventListener("dispose",Bt),Ct=new Map,Y.programs=Ct,Y.programVariants=new Map);let jt=Ct.get(St);if(jt!==void 0){if(Y.currentProgram===jt&&Y.lightsStateVersion===Tt)return Wi(T,vt),jt}else vt.uniforms=nt.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,J,vt),T.onBeforeCompile(vt,A),jt=nt.acquireProgram(vt,St),Ct.set(St,jt),Y.uniforms=vt.uniforms;let Rt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=tt.uniform),Wi(T,vt),Y.needsLights=Ea(T),Y.lightsStateVersion=Tt,Y.needsLights&&(Rt.ambientLightColor.value=K.state.ambient,Rt.sunLights.value=K.state.sun,Rt.sunLightShadows.value=K.state.sunShadow,Rt.directionalLights.value=K.state.directional,Rt.directionalLightShadows.value=K.state.directionalShadow,Rt.spotLights.value=K.state.spot,Rt.spotLightShadows.value=K.state.spotShadow,Rt.rectAreaLights.value=K.state.rectArea,Rt.ltc_1.value=K.state.rectAreaLTC1,Rt.ltc_2.value=K.state.rectAreaLTC2,Rt.pointLights.value=K.state.point,Rt.pointLightShadows.value=K.state.pointShadow,Rt.hemisphereLights.value=K.state.hemi,Rt.sunShadowMatrix.value=K.state.sunShadowMatrix,Rt.sunShadowCascade.value=K.state.sunShadowCascade,Rt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Rt.spotLightMatrix.value=K.state.spotLightMatrix,Rt.spotLightMap.value=K.state.spotLightMap,Rt.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=ba(S.state.lightProbeGridArray),Y.currentProgram=jt,Y.uniformsList=null,jt}function Gi(T,V,J,Y,K){let gt=Ft.get(T),Tt=gt.currentProgram.id+","+Y+","+K,vt=gt.programVariants.get(Tt);return vt===void 0?(vt=Vi(T,V,J),gt.programVariants.set(Tt,vt)):(gt.currentProgram=vt,gt.uniformsList=null,gt.outputColorSpace=Y,gt.toneMapping=K),vt}function yr(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=jr.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Wi(T,V){let J=Ft.get(T);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function ms(T,V,J,Y,K){V.isScene!==!0&&(V=gn),Ot.resetTextureUnits();let gt=V.fog,Tt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,vt=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:re.workingColorSpace,St=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ct=P.get(Y.envMap||Tt,St),Lt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,jt=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!J.morphAttributes.position,Yt=!!J.morphAttributes.normal,Me=!!J.morphAttributes.color,me=ti;Y.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(me=A.toneMapping);let fe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,He=fe!==void 0?fe.length:0,wt=Ft.get(Y),de=S.state.lights;if(ge===!0&&(sn===!0||T!==F)){let Pe=T===F&&Y.id===R;tt.setState(Y,T,Pe)}let Qt=!1,Xi=!1;Y.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==de.state.version||K.isBatchedMesh&&wt.batching===!1||!K.isBatchedMesh&&wt.batching===!0||K.isBatchedMesh&&wt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&wt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&wt.instancing===!1||!K.isInstancedMesh&&wt.instancing===!0||K.isSkinnedMesh&&wt.skinning===!1||!K.isSkinnedMesh&&wt.skinning===!0||K.isInstancedMesh&&wt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&wt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&wt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&wt.instancingMorph===!1&&K.morphTexture!==null||wt.envMap!==Ct||Y.fog===!0&&wt.fog!==gt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==tt.numPlanes||wt.numIntersection!==tt.numIntersection)||wt.vertexAlphas!==Lt||wt.vertexTangents!==jt||wt.morphTargets!==Rt||wt.morphNormals!==Yt||wt.morphColors!==Me||wt.morphTargetsCount!==He||wt.numLightProbeGrids!==ba(S.state.lightProbeGridArray)?Qt=!0:(wt.outputColorSpace!==vt||wt.toneMapping!==me)&&(Xi=!0):(Qt=!0,wt.__version=Y.version);let on=wt.currentProgram;(Qt===!0||Xi===!0)&&(on=Xi===!0?Gi(Y,V,K,vt,me):Vi(Y,V,K),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,on,wt));let Bo=!1,vs=!1,Vs=!1,ce=on.getUniforms(),ln=wt.uniforms;if(mt.useProgram(on.program)&&(Bo=!0,vs=!0,Vs=!0),Y.id!==R&&(R=Y.id,vs=!0),Bo||F!==T){mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ce.setValue(G,"projectionMatrix",T.projectionMatrix),ce.setValue(G,"viewMatrix",T.matrixWorldInverse);let je=ce.map.cameraPosition;je!==void 0&&je.setValue(G,rn.setFromMatrixPosition(T.matrixWorld)),qt.logarithmicDepthBuffer&&ce.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ce.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),F!==T&&(F=T,vs=!0,Vs=!0)}if(wt.needsLights&&(de.state.sunShadowMap.length>0&&ce.setValue(G,"sunShadowMap",de.state.sunShadowMap,Ot),de.state.directionalShadowMap.length>0&&ce.setValue(G,"directionalShadowMap",de.state.directionalShadowMap,Ot),de.state.spotShadowMap.length>0&&ce.setValue(G,"spotShadowMap",de.state.spotShadowMap,Ot),de.state.pointShadowMap.length>0&&ce.setValue(G,"pointShadowMap",de.state.pointShadowMap,Ot)),K.isSkinnedMesh){ce.setOptional(G,K,"bindMatrix"),ce.setOptional(G,K,"bindMatrixInverse");let Pe=K.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ce.setValue(G,"boneTexture",Pe.boneTexture,Ot))}K.isBatchedMesh&&(ce.setOptional(G,K,"batchingTexture"),ce.setValue(G,"batchingTexture",K._matricesTexture,Ot),ce.setOptional(G,K,"batchingIdTexture"),ce.setValue(G,"batchingIdTexture",K._indirectTexture,Ot),ce.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&ce.setValue(G,"batchingColorTexture",K._colorsTexture,Ot));let ai=J.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&O.update(K,J,on),(vs||wt.receiveShadow!==K.receiveShadow)&&(wt.receiveShadow=K.receiveShadow,ce.setValue(G,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(ln.envMapIntensity.value=V.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=S1()),vs){if(ce.setValue(G,"toneMappingExposure",A.toneMappingExposure),wt.needsLights&&gs(ln,Vs),gt&&Y.fog===!0&&it.refreshFogUniforms(ln,gt),it.refreshMaterialUniforms(ln,Y,pt,_t,S.state.transmissionRenderTarget[T.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Pe=M,je=0;for(let _i of S.state.lightProbeGridArray)_i.texture!==null&&(Pe.textures[je]=_i.texture,Pe.min[je]=_i.boundingBox.min,Pe.max[je]=_i.boundingBox.max,Pe.resolution[je]=_i.resolution,Pe.intensity[je]=_i.intensity,je++);for(let _i in Pe)Pe[_i].length=je;ln.probesSH.value=Pe.textures,ln.probesMin.value=Pe.min,ln.probesMax.value=Pe.max,ln.probesResolution.value=Pe.resolution,ln.probesIntensity.value=Pe.intensity}jr.upload(G,yr(wt),ln,Ot)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(jr.upload(G,yr(wt),ln,Ot),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ce.setValue(G,"center",K.center),ce.setValue(G,"modelViewMatrix",K.modelViewMatrix),ce.setValue(G,"normalMatrix",K.normalMatrix),ce.setValue(G,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let Pe=Y.uniformsGroups;for(let je=0,_i=Pe.length;je<_i;je++){let qf=Pe[je];ft.update(qf,on),ft.bind(qf,on)}}return on}function gs(T,V){T.ambientLightColor.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Ea(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(T,V,J){let Y=Ft.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ft.get(T.texture).__webglTexture=V,Ft.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let J=Ft.get(T);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,J=0){k=T,B=V,N=J;let Y=null,K=!1,gt=!1;if(T){let vt=Ft.get(T);if(vt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(G.FRAMEBUFFER,vt.__webglFramebuffer),W.copy(T.viewport),Q.copy(T.scissor),st=T.scissorTest,mt.viewport(W),mt.scissor(Q),mt.setScissorTest(st),R=-1;return}else if(vt.__webglFramebuffer===void 0)Ot.setupRenderTarget(T);else if(vt.__hasExternalTextures)Ot.rebindTextures(T,Ft.get(T.texture).__webglTexture,Ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Lt=T.depthTexture;if(vt.__boundDepthTexture!==Lt){if(Lt!==null&&Ft.has(Lt)&&(T.width!==Lt.image.width||T.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(T)}}let St=T.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let Ct=Ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ct[V])?Y=Ct[V][J]:Y=Ct[V],K=!0):T.samples>0&&Ot.useMultisampledRTT(T)===!1?Y=Ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Ct)?Y=Ct[J]:Y=Ct,W.copy(T.viewport),Q.copy(T.scissor),st=T.scissorTest}else W.copy(Mt).multiplyScalar(pt).round(),Q.copy(Gt).multiplyScalar(pt).round(),st=ie;if(J!==0&&(Y=D),mt.bindFramebuffer(G.FRAMEBUFFER,Y)&&mt.drawBuffers(T,Y),mt.viewport(W),mt.scissor(Q),mt.setScissorTest(st),K){let vt=Ft.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,vt.__webglTexture,J)}else if(gt){let vt=V;for(let St=0;St<T.textures.length;St++){let Ct=Ft.get(T.textures[St]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+St,Ct.__webglTexture,J,vt)}}else if(T!==null&&J!==0){let vt=Ft.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,vt.__webglTexture,J)}R=-1};function wa(T){let V=Ft.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=qt.textureFormatReadable(T.format),V.__typeReadable=qt.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,J,Y,K,gt,Tt,vt=0){if(!(T&&T.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(St=St[Tt]),Array.isArray(St)&&(St=St[0]),St){let Ct=mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);mt.bindFramebuffer(G.READ_FRAMEBUFFER,St);try{let Lt=T.textures[vt],jt=Lt.format,Rt=Lt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+vt);let Yt=wa(Lt);if(Yt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Y&&J>=0&&J<=T.height-K&&G.readPixels(V,J,Y,K,ct.convert(jt),ct.convert(Rt),gt)}finally{mt.bindFramebuffer(G.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,V,J,Y,K,gt,Tt,vt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(St=St[Tt]),Array.isArray(St)&&(St=St[0]),St)if(V>=0&&V<=T.width-Y&&J>=0&&J<=T.height-K){let Ct=mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);mt.bindFramebuffer(G.READ_FRAMEBUFFER,St);let Lt=T.textures[vt],jt=Lt.format,Rt=Lt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+vt);let Yt=wa(Lt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Me),G.bufferData(G.PIXEL_PACK_BUFFER,gt.byteLength,G.STREAM_READ),G.readPixels(V,J,Y,K,ct.convert(jt),ct.convert(Rt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(G.READ_FRAMEBUFFER,Ct);let me=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await sp(G,me,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Me),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,gt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Me),G.deleteSync(me),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,J=0){let Y=Math.pow(2,-J),K=Math.floor(T.image.width*Y),gt=Math.floor(T.image.height*Y),Tt=V!==null?V.x:0,vt=V!==null?V.y:0;Ot.setTexture2D(T,0),mt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Tt,vt,K,gt),mt.unbindTexture()},this.copyTextureToTexture=function(T,V,J=null,Y=null,K=0,gt=0){let Tt,vt,St,Ct,Lt,jt,Rt,Yt,Me,me=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(J!==null)Tt=J.max.x-J.min.x,vt=J.max.y-J.min.y,St=J.isBox3?J.max.z-J.min.z:1,Ct=J.min.x,Lt=J.min.y,jt=J.isBox3?J.min.z:0;else{let ce=Math.pow(2,-K);Tt=Math.floor(T.width*ce),vt=Math.floor(T.height*ce),T.isDataArrayTexture?St=me.depth:T.isData3DTexture?St=Math.floor(me.depth*ce):St=1,Ct=0,Lt=0,jt=0}Y!==null?(Rt=Y.x,Yt=Y.y,Me=Y.z):(Rt=0,Yt=0,Me=0);let fe=ct.convert(V.format),He=ct.convert(V.type),wt;V.isData3DTexture?(Ot.setTexture3D(V,0),wt=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ot.setTexture2DArray(V,0),wt=G.TEXTURE_2D_ARRAY):(Ot.setTexture2D(V,0),wt=G.TEXTURE_2D),mt.activeTexture(G.TEXTURE0),mt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),mt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),mt.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let de=mt.getParameter(G.UNPACK_ROW_LENGTH),Qt=mt.getParameter(G.UNPACK_IMAGE_HEIGHT),Xi=mt.getParameter(G.UNPACK_SKIP_PIXELS),on=mt.getParameter(G.UNPACK_SKIP_ROWS),Bo=mt.getParameter(G.UNPACK_SKIP_IMAGES);mt.pixelStorei(G.UNPACK_ROW_LENGTH,me.width),mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,me.height),mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ct),mt.pixelStorei(G.UNPACK_SKIP_ROWS,Lt),mt.pixelStorei(G.UNPACK_SKIP_IMAGES,jt);let vs=T.isDataArrayTexture||T.isData3DTexture,Vs=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let ce=Ft.get(T),ln=Ft.get(V),ai=Ft.get(ce.__renderTarget),Pe=Ft.get(ln.__renderTarget);mt.bindFramebuffer(G.READ_FRAMEBUFFER,ai.__webglFramebuffer),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let je=0;je<St;je++)vs&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.get(T).__webglTexture,K,jt+je),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.get(V).__webglTexture,gt,Me+je)),G.blitFramebuffer(Ct,Lt,Ct+Tt,Lt+vt,Rt,Yt,Rt+Tt,Yt+vt,G.DEPTH_BUFFER_BIT,G.NEAREST);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Ft.has(T)){let ce=Ft.get(T),ln=Ft.get(V);mt.bindFramebuffer(G.READ_FRAMEBUFFER,U),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,z);for(let ai=0;ai<St;ai++)vs?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ce.__webglTexture,K,jt+ai):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ce.__webglTexture,K),Vs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ln.__webglTexture,gt,Me+ai):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ln.__webglTexture,gt),K!==0?G.blitFramebuffer(Ct,Lt,Ct+Tt,Lt+vt,Rt,Yt,Rt+Tt,Yt+vt,G.COLOR_BUFFER_BIT,G.NEAREST):Vs?G.copyTexSubImage3D(wt,gt,Rt,Yt,Me+ai,Ct,Lt,Tt,vt):G.copyTexSubImage2D(wt,gt,Rt,Yt,Ct,Lt,Tt,vt);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Vs?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(wt,gt,Rt,Yt,Me,Tt,vt,St,fe,He,me.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(wt,gt,Rt,Yt,Me,me.width,me.height,St,fe,me.data):G.texSubImage3D(wt,gt,Rt,Yt,Me,Tt,vt,St,fe,He,me):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,gt,Rt,Yt,Tt,vt,fe,He,me.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,gt,Rt,Yt,me.width,me.height,fe,me.data):G.texSubImage2D(G.TEXTURE_2D,gt,Rt,Yt,Tt,vt,fe,He,me);mt.pixelStorei(G.UNPACK_ROW_LENGTH,de),mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Qt),mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Xi),mt.pixelStorei(G.UNPACK_SKIP_ROWS,on),mt.pixelStorei(G.UNPACK_SKIP_IMAGES,Bo),gt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(wt),mt.unbindTexture()},this.initRenderTarget=function(T){Ft.get(T).__webglFramebuffer===void 0&&Ot.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ot.setTextureCube(T,0):T.isData3DTexture?Ot.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ot.setTexture2DArray(T,0):Ot.setTexture2D(T,0),mt.unbindTexture()},this.resetState=function(){B=0,N=0,k=null,mt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var In={};_0(In,{BROKEN:()=>Ee,FREE:()=>Jp,HALF:()=>mi,HOLE:()=>is,HOLE_BOX:()=>Kc,KICK:()=>pn,LEN:()=>pi,MU:()=>Ps,RETRY:()=>Yc,RIDGE:()=>We,RULES:()=>qc,START:()=>or,THICK:()=>sf,WATER:()=>En,at:()=>De,bank:()=>ia,berm:()=>Mo,clamp:()=>Zp,fbm:()=>Kp,feature:()=>ea,floeAt:()=>na,floes:()=>qn,hash:()=>Xn,inHole:()=>ni,line:()=>Un,names:()=>I1,noise:()=>_o,project:()=>ss,rng:()=>nf,sDiff:()=>Ae,setShore:()=>af,smooth:()=>Is});var qc=2,mi=4.6,xo=[[-161,-62],[-156,-36],[-149,-6],[-140,23],[-125,46],[-104,56],[-85,50],[-75,34],[-73,12],[-74,-12],[-73,-36],[-66,-57],[-65,-76],[-77,-90],[-95,-87],[-112,-82],[-131,-91],[-149,-86]];function Xn(i,t=0){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var qp=i=>i*i*(3-2*i);function _o(i,t){let e=Math.floor(i),n=Math.floor(t),s=qp(i-e),r=qp(t-n),a=Xn(e,n),l=Xn(e+1,n),o=Xn(e,n+1),c=Xn(e+1,n+1);return a+(l-a)*s+(o-a)*r+(a-l-o+c)*s*r}var Kp=(i,t,e=4)=>{let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=s*_o(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r},Zp=(i,t,e)=>i<t?t:i>e?e:i,Is=(i,t,e)=>{let n=Zp((e-i)/(t-i),0,1);return n*n*(3-2*n)};function nf(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var b1=.5;function E1(){let i=xo.length,t=[];for(let u=0;u<i;u++){let f=xo[(u+i-1)%i],d=xo[u],g=xo[(u+1)%i],v=xo[(u+2)%i];for(let p=0;p<60;p++){let m=p/60,_=m*m,y=_*m;t.push([0,1].map(M=>.5*(2*d[M]+(g[M]-f[M])*m+(2*f[M]-5*d[M]+4*g[M]-v[M])*_+(3*d[M]-f[M]-3*g[M]+v[M])*y)))}}let e=[0];for(let u=0;u<t.length;u++){let f=t[u],d=t[(u+1)%t.length];e.push(e[u]+Math.hypot(d[0]-f[0],d[1]-f[1]))}let n=e[t.length],s=Math.round(n/b1),r=new Float32Array(s),a=new Float32Array(s),l=0;for(let u=0;u<s;u++){let f=u*n/s;for(;e[l+1]<f;)l++;let d=(f-e[l])/(e[l+1]-e[l]),g=t[l],v=t[(l+1)%t.length];r[u]=g[0]+(v[0]-g[0])*d,a[u]=g[1]+(v[1]-g[1])*d}for(let u=0;u<30;u++)for(let f of[r,a]){let d=f.slice();for(let g=0;g<s;g++)f[g]=d[g]*.5+.25*(d[(g+s-1)%s]+d[(g+1)%s])}let o=new Float32Array(s),c=new Float32Array(s),h=new Float32Array(s);for(let u=0;u<s;u++){let f=(u+s-1)%s,d=(u+1)%s,g=r[d]-r[f],v=a[d]-a[f],p=Math.hypot(g,v);o[u]=g/p,c[u]=v/p}for(let u=0;u<s;u++){let f=(u+s-2)%s,d=(u+2)%s;h[u]=(o[f]*c[d]-c[f]*o[d])/(4*n/s)}return{X:r,Z:a,TX:o,TZ:c,K:h,N:s,L:n,ds:n/s}}var Un=E1(),pi=Un.L;function ss(i,t,e=-1){let{X:n,Z:s,TX:r,TZ:a,N:l,ds:o}=Un,c=0,h=1e18;if(e>=0)for(let g=-14;g<=14;g++){let v=(e+g+l)%l,p=(n[v]-i)**2+(s[v]-t)**2;p<h&&(h=p,c=v)}if(e<0||h>900){h=1e18;for(let g=0;g<l;g++){let v=(n[g]-i)**2+(s[g]-t)**2;v<h&&(h=v,c=g)}}let u=i-n[c],f=t-s[c],d=u*r[c]+f*a[c];return{i:c,s:c*o+d,d:u*-a[c]+f*r[c]}}function De(i,t=0){let{X:e,Z:n,TX:s,TZ:r,N:a,ds:l}=Un,o=(i/l%a+a)%a,c=Math.floor(o),h=(c+1)%a,u=o-c,f=s[c]+(s[h]-s[c])*u,d=r[c]+(r[h]-r[c])*u;return{x:e[c]+(e[h]-e[c])*u-d*t,z:n[c]+(n[h]-n[c])*u+f*t,tx:f,tz:d}}var Xc=(i,t)=>ss(i,t).s,or=Xc(-153.5,-26),We={s:Xc(-142,18),ramp:3.4,len:2.7,ang:9.2*Math.PI/180,d:.2},Ee={s0:Xc(-73.2,17),s1:Xc(-73.6,-8),out:3.2},pn={s:Ee.s1+21,len:2,ang:6.8*Math.PI/180,w:3.2,d:-.9},Yc=Ee.s0-24,w1=(i,t)=>(i%t+t)%t,Ae=(i,t)=>{let e=w1(i-t,pi);return e>pi/2?e-pi:e};function Mo(i,t){let e=Math.abs(t)-4.6-.45,n=t>0?7:3;if(e<-.7||e>1.1)return 0;let s=.55+.9*_o(i*.55,n)*(.55+.9*_o(i*1.9,n+5)),r=Math.min(Ae(i,Ee.s0-1.5),Ae(Ee.s1+1.5,i)),a=r>-2?1-Is(-2,0,r):1;return .155*s*a*Math.exp(-((e/(e<0?.2:.34))**2))}function Yp(i,t,e,n,s,r){if(i<0||i>e+.55||Math.abs(t)>s/2+r)return 0;let a=.55,l=h=>n*(h-a*(1-Math.exp(-h/a))),o=i<=e?l(i):l(e)*(1-(i-e)/.55),c=Math.abs(t)-s/2;return c>0&&(o*=1-c/r),Math.max(0,o)}var T1=Math.tan(We.ang),A1=Math.tan(pn.ang);function ea(i,t){let e=Ae(i,We.s);if(e>-4&&e<2.4){let n=Yp(e+We.len,t-We.d+.22*Math.sin(e*1.3),We.len,T1,We.ramp,.34),s=Math.abs(t-We.d),r=e+.35+.3*Math.sin(t*1.7)+.16*Math.sin(t*4.1),l=.2*(Is(We.ramp/2+.05,We.ramp/2+.5,s)*(1-Is(4,4.5,Math.abs(t)-0))*(.75+.6*_o(t*2.3+31,4)))*Math.exp(-((r/.42)**2));if(n>l)return{h:n,k:1};if(l>.004)return{h:l,k:2}}if(e=Ae(i,pn.s),e>-3&&e<1.2){let n=Yp(e+pn.len,t-pn.d,pn.len,A1,pn.w,.3);if(n>0)return{h:n,k:1}}return null}function R1(){let i=[],t=Ee.s0,e=Ae(Ee.s1,t),n=4.6+Ee.out,s=nf(41),r=(a,l)=>(Xn(a,l)-.5)*.8;for(let a=0;a<=26;a++){let l=a/26;i.push([t+r(a,1)*.5+.12*Math.sin(l*9),-n+2*n*l])}for(let a=1;a<46;a++){let l=a/46;i.push([t+e*l,n+r(a,2)*1.5])}for(let a=0;a<=26;a++){let l=a/26;i.push([t+e+r(a,3)*.5+.12*Math.sin(l*8),n-2*n*l])}for(let a=1;a<46;a++){let l=a/46;i.push([t+e*(1-l),-n+r(a,4)*1.5])}return i.map(([a,l])=>{let o=De(a,l);return[o.x,o.z]})}var is=R1(),Cn=is.reduce((i,t)=>[Math.min(i[0],t[0]),Math.min(i[1],t[1]),Math.max(i[2],t[0]),Math.max(i[3],t[1])],[1e9,1e9,-1e9,-1e9]),Kc=Cn;function ni(i,t){if(i<Cn[0]||t<Cn[1]||i>Cn[2]||t>Cn[3])return!1;let e=!1;for(let n=0,s=is.length-1;n<is.length;s=n++){let r=is[n],a=is[s];r[1]>t!=a[1]>t&&i<(a[0]-r[0])*(t-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}function tf(i,t,e,n){let s=[];for(let r=0;r<i.length;r++){let a=i[r],l=i[(r+1)%i.length],o=t*a[0]+e*a[1]-n,c=t*l[0]+e*l[1]-n;if(o<=0&&s.push(a),o<0&&c>0||o>0&&c<0){let h=o/(o-c);s.push([a[0]+(l[0]-a[0])*h,a[1]+(l[1]-a[1])*h])}}return s}var Jp=.024,sf=.085,En=-.03;function C1(){let i=nf(77),t=Ee.s0,e=Ae(Ee.s1,t),n=4.6+Ee.out,s=[],r=(c,h)=>{let u=Math.min(c,e-c)/(e/2);return .92+.62*(1-Is(0,.55,u))+.25*Is(2.5,5,Math.abs(h))};for(let c=0;c<6e3;c++){let h=i()*e,u=(i()*2-1)*(n+.3),f=r(h,u)*(.8+.55*Xn(c,9)),d=!0;for(let g of s)if(Math.hypot(g[0]-h,g[1]-u)<(f+g[2])*.5){d=!1;break}d&&s.push([h,u,f])}let a=s.map(([c,h,u])=>{let f=De(t+c,h);return{x:f.x,z:f.z,s:c,d:h,k:u}}),l=[],o=new Set;return a.forEach((c,h)=>{let u=Math.abs(c.d)<4.199999999999999;if(!(Xn(h,21)>(u?.42:.26)||u&&c.k>.92||c.s<3||c.s>e-3)){for(let f of o)if(Math.hypot(a[f].s-c.s,a[f].d-c.d)<(u?2.3:1.7))return;o.add(h)}}),a.forEach((c,h)=>{if(o.has(h))return;let u=[[c.x-3,c.z-3],[c.x+3,c.z-3],[c.x+3,c.z+3],[c.x-3,c.z+3]];a.forEach((m,_)=>{if(h===_)return;let y=m.x-c.x,M=m.z-c.z,E=Math.hypot(y,M);if(E>5)return;y/=E,M/=E;let S=.045+.1*Xn(Math.min(h,_),Math.max(h,_));u=tf(u,y,M,y*(c.x+m.x)/2+M*(c.z+m.z)/2-S)});for(let[m,_,y]of[[.1,0,-1],[e-.1,0,1],[e/2,n-.15,2],[e/2,-n+.15,-2]]){let M=De(t+m,_),E=Math.abs(y)===1?M.tx*y:-M.tz*Math.sign(y),S=Math.abs(y)===1?M.tz*y:M.tx*Math.sign(y);u=tf(u,E,S,E*M.x+S*M.z)}if(!ni(c.x,c.z)||u.length<3)return;for(let m=0;m<16;m++){let _=!0;for(let y=0;y<u.length&&_;y++){let M=u[y],E=u[(y+1)%u.length];for(let S of[0,.33,.66])if(!ni(M[0]+(E[0]-M[0])*S,M[1]+(E[1]-M[1])*S)){_=!1;break}}if(_)break;if(m===15)return;u=u.map(y=>[c.x+(y[0]-c.x)*.955,c.z+(y[1]-c.z)*.955])}for(let m=0;m<3;m++){let _=i()*6.283,y=Math.cos(_),M=Math.sin(_),E=-1e9;for(let S of u)E=Math.max(E,y*S[0]+M*S[1]);u=tf(u,y,M,E-.05-.12*i())}if(u.length<3)return;let f=0,d=0,g=0;if(u.forEach((m,_)=>{let y=u[(_+1)%u.length],M=m[0]*y[1]-y[0]*m[1];f+=M,d+=(m[0]+y[0])*M,g+=(m[1]+y[1])*M}),f/=2,Math.abs(f)<.16)return;d/=6*f,g/=6*f;let v=0,p=0;u.forEach(m=>{let _=Math.hypot(m[0]-d,m[1]-g);v+=_*_,p=Math.max(p,_)}),l.push({x:d,z:g,P:u.map(m=>[m[0]-d,m[1]-g]),A:Math.abs(f),R:p,r2:v/u.length*.5,y0:En+Jp*(.8+.5*Xn(h,5)),t:[(Xn(h,6)-.5)*.03,(Xn(h,7)-.5)*.03],seed:Xn(h,8)})}),l}var qn=C1(),yo=Math.ceil(Cn[2]-Cn[0])+2,rf=Math.ceil(Cn[3]-Cn[1])+2,$p=Array.from({length:yo*rf},()=>[]);qn.forEach((i,t)=>{for(let e=Math.floor(i.z-i.R-Cn[1]-.3);e<=i.z+i.R-Cn[1]+.3;e++)for(let n=Math.floor(i.x-i.R-Cn[0]-.3);n<=i.x+i.R-Cn[0]+.3;n++)n>=0&&e>=0&&n<yo&&e<rf&&$p[e*yo+n].push(t)});function na(i,t,e){let n=Math.floor(i-Cn[0]),s=Math.floor(t-Cn[1]);if(n<0||s<0||n>=yo||s>=rf)return-1;for(let r of $p[s*yo+n]){let a=qn[r],l=e&&e[r],o=i-a.x-(l?l.dx:0),c=t-a.z-(l?l.dz:0);if(o*o+c*c>a.R*a.R)continue;let h=!0,u=a.P,f=0;for(let d=0;d<u.length;d++){let g=u[d],v=u[(d+1)%u.length],p=(v[0]-g[0])*(c-g[1])-(v[1]-g[1])*(o-g[0]);if(p!==0){if(f===0)f=Math.sign(p);else if(Math.sign(p)!==f){h=!1;break}}}if(h)return r}return-1}var ef=null;function af(i){ef=i}function ia(i,t){let e=ef?ef(i,t):-99;return e<-1.2?0:.1*Is(-1.2,.4,e)+Math.max(0,e)*.32+.16*Kp(i*.9,t*.9,2)*Is(-.6,1.5,e)}var Ps=[.36,.5,.56,.54,.62],I1=["saydam","beyaz","kar","par\xE7a","plaka"];var of=(i,t,e,n,s,r,a,l,o)=>[[0,n+.03,t],[i,n+.035,t-.022],[-i,n+.035,t-.022],[i*.9,n+.045,-e],[-i*.9,n+.045,-e],[r,s,l],[-r,s,l],[r,s,a],[-r,s,a],[0,n,0],[0,n+.005,t*.55],[0,n+.005,-e*.55],[o+.02,n+.07,0],[-o-.02,n+.07,0]],Pn=[{id:"buggy",ad:"Buggy",kisa:"Buggy",kmh:47,tur:"Hafif ve dengeli",guc:[4,4,3,3],fiz:{m:3.4,I:[.085,.115,.05],r:.078,wb:.172,tw:.152,drop:-.0475,travel:.062,k:430,c:20,creb:34,bump:4200,fmax:33,vmax:17.2,iw:.0013,split:.42,steer0:.56,steer1:.235,counter:.8,drag:.026,mu:1,cap:[80,36],body:[[0,-.015,.285],[.115,-.01,.262],[-.115,-.01,.262],[.09,0,-.272],[-.09,0,-.272],[.125,.15,-.255],[-.125,.15,-.255],[.075,.135,.02],[-.075,.135,.02],[0,-.05,0],[0,-.045,.15],[0,-.045,-.15],[.17,.02,0],[-.17,.02,0]]},gor:{golge:[.115,.235],iz:.062},kam:{uzak:1,yuk:1},ses:{perde:1,motor:1,disli:.8,aktar:1,tok:1,alt:.35}},{id:"arazi",ad:"Arazi 4x4",kisa:"Arazi 4x4",kmh:43,tur:"Kutu g\xF6vde, iri teker",guc:[3,3.5,4,4],fiz:{m:4.3,I:[.12,.15,.075],r:.089,wb:.158,tw:.15,drop:-.064,travel:.072,k:540,c:25,creb:42,bump:5200,fmax:41,vmax:14.8,iw:.0022,split:.5,steer0:.54,steer1:.25,counter:.8,drag:.031,mu:1.06,cap:[100,45],body:of(.105,.262,.264,-.052,.15,.084,-.222,.044,.15)},gor:{golge:[.118,.255],iz:.068},kam:{uzak:1.1,yuk:1.16},ses:{perde:.8,motor:1,disli:1.3,aktar:1.2,tok:1.15,alt:.55}},{id:"canavar",ad:"Canavar kamyonet",kisa:"Canavar",kmh:41,tur:"Dev teker, yumu\u015Fak s\xFCspansiyon",guc:[2.5,3,4.5,5],fiz:{m:5.6,I:[.2,.245,.13],r:.108,wb:.178,tw:.182,drop:-.082,travel:.092,k:520,c:27,creb:46,bump:6e3,fmax:52,vmax:13.8,iw:.0048,split:.5,steer0:.5,steer1:.26,counter:.8,drag:.036,mu:1.1,cap:[130,58],body:of(.112,.285,.29,-.048,.206,.086,-.058,.066,.182)},gor:{golge:[.13,.285],iz:.094},kam:{uzak:1.26,yuk:1.34},ses:{perde:.66,motor:1.1,disli:1.5,aktar:1.3,tok:1.35,alt:.75}},{id:"ralli",ad:"Ralli",kisa:"Ralli",kmh:53,tur:"Al\xE7ak ve h\u0131zl\u0131, k\u0131r\u0131k buzda zor",guc:[5,4.5,2.5,1.5],fiz:{m:3,I:[.068,.096,.038],r:.06,wb:.166,tw:.146,drop:-.036,travel:.044,k:560,c:23,creb:36,bump:4200,fmax:34,vmax:19.6,iw:7e-4,split:.48,steer0:.54,steer1:.215,counter:.82,drag:.0215,mu:.97,cap:[72,32],body:of(.128,.266,.262,-.032,.128,.09,-.15,.02,.146)},gor:{golge:[.132,.262],iz:.052},kam:{uzak:.96,yuk:.92},ses:{perde:1.16,motor:.95,disli:.7,aktar:.85,tok:.9,alt:.25}}],jp=["H\u0131z","\u0130vme","Tutu\u015F","Engebe"],lr=[["Turuncu",[.8,.085,.022],[.86,.85,.8]],["Mavi",[.02,.16,.62],[.9,.9,.88]],["Sar\u0131",[.86,.52,.02],[.03,.03,.035]],["Ye\u015Fil",[.03,.42,.11],[.9,.88,.8]],["Beyaz",[.8,.81,.82],[.72,.05,.03]],["Mor",[.3,.04,.52],[.88,.8,.3]]];for(let i of Pn){let t=i.fiz,e=t.m*9.81/4,n=e/t.k;for(let s=0;s<20;s++){let r=t.k*n*(1+.9*(n/t.travel)**2)-e,a=t.k*(1+2.7*(n/t.travel)**2);n-=r/a}t.e0=n,t.h0=t.r-t.drop-n,i.ses.top=t.vmax}var lf=i=>Pn.find(t=>t.id===i)||Pn[0];var{clamp:ne,smooth:So}=In,cr=1/240,Qp=9.81,uf=Pn[0].fiz,P1=[-.82,-.45,0,.45,.82],hf=null;function im(i){hf=i}var pe={h:0,t:0,f:-1,mu:.4,rr:.012,nx:0,ny:1,nz:0};function sa(i,t,e){let n=ss(i,t,e),s=0,r=-1,a=ea(n.s,n.d);a&&(s=a.h,r=a.k===1?4:2);let l=Mo(n.s,n.d);l>s&&(s=l,l>.012&&(r=2));let o=ia(i,t);return o>s&&(s=o,r=2),pe.h=s,pe.t=r,s}function tm(i,t,e,n){pe.f=-1,pe.nx=0,pe.nz=0,pe.ny=1;let s=sa(i,t,e);if(s<.02&&ni(i,t)){let a=na(i,t,n);if(a<0)return pe.h=-9,pe.t=-2,pe;let l=n[a],o=qn[a];pe.h=l.y+l.sx*(i-o.x-l.dx)+l.sz*(t-o.z-l.dz),pe.t=3,pe.f=a;let c=1/Math.hypot(l.sx,1,l.sz);return pe.nx=-l.sx*c,pe.ny=c,pe.nz=-l.sz*c,pe.mu=Ps[3],pe.rr=.03,pe}let r=pe.t;if(s>.004){let l=sa(i+.035,t,e)-sa(i-.035,t,e),o=sa(i,t+.035,e)-sa(i,t-.035,e),c=ne(l/(2*.035),-1.2,1.2),h=ne(o/(2*.035),-1.2,1.2),u=1/Math.hypot(c,1,h);pe.nx=-c*u,pe.ny=u,pe.nz=-h*u,pe.h=s}if(r>=0)pe.t=r,pe.mu=Ps[r],pe.rr=r===2?.16:.02;else{let a=hf?hf(i,t):[.5,0],l=a[0],o=a[1];pe.t=o>.5?2:l>.5?1:0,pe.mu=Ps[0]+(Ps[1]-Ps[0])*l,pe.mu+=(Ps[2]-pe.mu)*o,pe.rr=.012+.055*o}return pe}function Ls(i,t){let e=sa(i,t,-1);return e<.02&&ni(i,t)?En:e}function em(){return qn.map(i=>({y:i.y0,vy:0,sx:i.t[0],sz:i.t[1],wx:0,wz:0,dx:0,dz:0,vx:0,vz:0,sink:0,load:0,F:0,Mx:0,Mz:0,Hx:0,Hz:0,low:0}))}function nm(i,t,e){for(let n=0;n<i.length;n++){let s=i[n],r=qn[n],a=r.A,l=30*a+5,o=l*r.r2*.62+.25,c=1-s.sink,h=.0022*Math.sin(e*1.3+r.seed*40)+.0016*Math.sin(e*2.1+r.seed*91),u=960*a*(.06+.94*c),f=u*r.r2*1.05,d=r.y0+h-.19*s.sink,g=(u*(d-s.y)-s.F)/l-s.vy*3.4;s.vy+=g*t,s.y+=s.vy*t,s.wx+=((-f*(s.sx-r.t[0])-s.Mx)/o-s.wx*3.6)*t,s.wz+=((-f*(s.sz-r.t[1])-s.Mz)/o-s.wz*3.6)*t,s.sx=ne(s.sx+s.wx*t,-.55,.55),s.sz=ne(s.sz+s.wz*t,-.55,.55),s.vx+=(s.Hx/(l*1.6)-s.vx*1.2-s.dx*1.1)*t,s.vz+=(s.Hz/(l*1.6)-s.vz*1.2-s.dz*1.1)*t,s.dx=ne(s.dx+s.vx*t,-.1,.1),s.dz=ne(s.dz+s.vz*t,-.1,.1),s.F>1?s.load=Math.min(1,s.load+t*6):s.load=Math.max(0,s.load-t*3),s.F>4&&s.low<En+.006?s.sink=Math.min(1,s.sink+t/(.5+.34*Math.min(2.4,a))):s.sink=Math.max(0,s.sink-t/(s.load>.2?9:1.7)),s.F=s.Mx=s.Mz=s.Hx=s.Hz=0,s.low=9}}var Zc=class{constructor(t,e=uf){this.sim=t,this.C=e,this.kM=e.m/3.4,this.kI=[e.I[0]/.085,e.I[1]/.115,e.I[2]/.05],this.kW=e.iw/.0013,this.kB=e.m*e.r/(3.4*.078),this.p=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.R=new Float64Array(9),this.wh=[0,1,2,3].map(n=>({lx:n%2?-e.tw:e.tw,lz:n<2?e.wb:-e.wb,front:n<2,e:0,om:0,ang:0,on:!1,t:-1,N:0,slip:0,sx:0,sy:0,x:0,y:0,z:0,f:-1,air:0})),this.steer=0,this.sin=0,this.thr=0,this.brk=0,this.hb=0,this.hint=-1,this.s=0,this.d=0,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.land=0,this.hit=0,this.speed=0,this.beta=0,this.rpm=0,this.off=0}place(t,e=0,n=0){let s=this.C,r=De(t,e),a=Math.atan2(r.tx,r.tz);this.p=[r.x,s.h0,r.z],this.q=[0,Math.sin(a/2),0,Math.cos(a/2)],this.v=[r.tx*n,0,r.tz*n],this.w=[0,0,0];for(let o of this.wh)o.e=s.e0,o.om=n/s.r,o.on=!0,o.air=0;this.steer=0,this.hint=-1,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.off=0,this.land=0,this.hit=0,this.lastAir=0,this.sin=0,this.thr=0,this.rot();let l=ss(r.x,r.z);this.hint=l.i,this.s=l.s,this.d=l.d}rot(){let[t,e,n,s]=this.q,r=this.R;r[0]=1-2*(e*e+n*n),r[1]=2*(t*e-n*s),r[2]=2*(t*n+e*s),r[3]=2*(t*e+n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n-t*s),r[6]=2*(t*n-e*s),r[7]=2*(e*n+t*s),r[8]=1-2*(t*t+e*e)}step(t,e){let n=this.C,s=this.kM,r=this.kI,a=this.kW,l=this.kB,o=this.R,c=this.p,h=this.v,u=this.w,f=this.sim.fl,d=o[2],g=o[5],v=o[8],p=o[1],m=o[4],_=o[7],y=o[0],M=o[3],E=o[6],S=h[0]*d+h[1]*g+h[2]*v,x=h[0]*y+h[1]*M+h[2]*E,b=Math.hypot(h[0],h[2]);this.speed=b,this.vf=S;let I=1/Math.max(.2,Math.hypot(d,v)),A=(h[0]*d+h[2]*v)*I,C=(h[0]*v-h[2]*d)*I;this.beta=b>1.2?Math.atan2(C,Math.abs(A)):0;let L=ne(t.steer,-1,1),D=Math.abs(L)>Math.abs(this.sin)||L*this.sin<0?7.5:10;this.sin+=ne(L-this.sin,-D*e,D*e);let U=n.steer0+(n.steer1-n.steer0)*So(1.5,13,Math.abs(S)),z=S>1.5&&this.on>1?ne(this.beta*n.counter,-.42,.42)*So(1.5,4,S):0,B=ne(this.sin*U+z,-.66,.66);this.steer+=ne(B-this.steer,-9*e,9*e);let N=ne(t.throttle,0,1),k=ne(t.brake,0,1),R=!1;this.wet&&(N=k=0);let F=!!t.hold;F?(N=0,k=1):k>0&&N===0&&S<.6&&(R=!0),this.thr+=ne(N-this.thr,-9*e,6.5*e),this.brk=k,this.hb=t.hand?1:0;let W=0,Q=-n.m*Qp,st=0,X=0,rt=0,ot=0,_t=0,pt=Math.cos(this.steer),Pt=Math.sin(this.steer),te=n.drag*Math.hypot(h[0],h[1],h[2]);W-=te*h[0],Q-=te*h[1],st-=te*h[2];for(let it=0;it<4;it++){let Z=this.wh[it],j=n.drop,tt=o[0]*Z.lx+o[1]*j+o[2]*Z.lz,ht=o[3]*Z.lx+o[4]*j+o[5]*Z.lz,dt=o[6]*Z.lx+o[7]*j+o[8]*Z.lz,O=c[0]+tt,$=c[1]+ht,at=c[2]+dt,ct=d,ut=g,ft=v;Z.front&&(ct=d*pt+y*Pt,ut=g*pt+M*Pt,ft=v*pt+E*Pt);let At=-9,et=0,Nt=null,yt=null;for(let xn=0;xn<5;xn++){let an=P1[xn]*n.r,we=tm(O+ct*an,at+ft*an,this.hint,f),zs=$+ut*an-Math.sqrt(n.r*n.r-an*an),xi=we.h-zs-(xn===2?0:we.t===3?.013:.007);xi>At&&(At=xi,et=an,yt=[we.nx,we.ny,we.nz,we.mu,we.rr,we.t,we.f,we.h])}let xt=Z.e,Bt=ne(At/Math.max(.45,m),0,n.travel),Ie=Math.max(0,At/Math.max(.45,m)-n.travel);(At<=0||!yt||yt[7]<-5)&&(Bt=0,Ie=0);let Dn=At>n.r*1.75;Dn&&(Ie=Math.min(Ie,.01)),Z.e=Bt;let Sa=ne((Bt-xt)/e,-2.2,2.6),vn=0;Bt>0&&(vn=Math.max(0,n.k*Bt*(1+.9*(Bt/n.travel)**2)+(Sa<0?n.creb:n.c)*Sa+n.bump*Math.min(Ie,.03))),Z.N=vn,Z.x=O+p*Bt,Z.y=$+m*Bt,Z.z=at+_*Bt;let bh=Z.on;if(Z.on=vn>0,Z.f=-1,Z.slip=0,vn>0){_t++;let xn=yt[0],an=yt[1],we=yt[2],zs=et/n.r;if(et!==0){let de=zs*.42;xn-=ct*de,an-=ut*de,we-=ft*de;let Qt=1/Math.hypot(xn,an,we);xn*=Qt,an*=Qt,we*=Qt}vn=Math.min(vn,yt[5]===3?n.cap[1]:n.cap[0]);let xi=Z.x+ct*et-p*n.r*.97-c[0],Hs=Z.y+ut*et-m*n.r*.97-c[1],Hi=Z.z+ft*et-_*n.r*.97-c[2],_r=h[0]+u[1]*Hi-u[2]*Hs,ba=h[1]+u[2]*xi-u[0]*Hi,Vi=h[2]+u[0]*Hs-u[1]*xi,Gi=yt[6];Gi>=0&&(_r-=f[Gi].vx,Vi-=f[Gi].vz);let yr=ct*xn+ut*an+ft*we,Wi=ct-xn*yr,ms=ut-an*yr,gs=ft-we*yr,Ea=1/Math.max(1e-6,Math.hypot(Wi,ms,gs));Wi*=Ea,ms*=Ea,gs*=Ea;let wa=an*gs-we*ms,T=we*Wi-xn*gs,V=xn*ms-an*Wi,J=_r*Wi+ba*ms+Vi*gs,Y=_r*wa+ba*T+Vi*V,K=Z.om*n.r-J,gt=-Y,Tt=.5+.09*Math.abs(J),vt=.42+.15*Math.abs(J),St=K/Tt,Ct=gt/vt,Lt=Math.hypot(St,Ct)+1e-6,jt=Lt<1?1.5*Lt-.5*Lt*Lt*Lt:1-.24*(1-1/(1+(Lt-1)*.45)),Rt=yt[3]*n.mu,Yt=Rt*vn*jt/Lt,Me=Yt*St,me=Yt*Ct;Me-=yt[4]*vn*ne(J*3,-1,1),yt[5]===2&&(me-=.1*vn*ne(Y,-1,1)),Z.fx=Me,Z.slip=Math.hypot(K,gt),Z.sx=K,Z.sy=gt,Z.t=yt[5],Z.f=Gi,Z.gx=Z.x+ct*et-p*n.r,Z.gy=yt[7],Z.gz=Z.z+ft*et-_*n.r;let fe=xn*vn+Wi*Me+wa*me,He=an*vn+ms*Me+T*me,wt=we*vn+gs*Me+V*me;if(W+=fe,Q+=He,st+=wt,X+=Hs*wt-Hi*He,rt+=Hi*fe-xi*wt,ot+=xi*He-Hs*fe,Dn){let de=Math.min(1,30*e);W-=n.m*S*d*de/e*.35,st-=n.m*S*v*de/e*.35,this.hit=Math.max(this.hit,Math.abs(S)*.2)}if(Gi>=0){let de=f[Gi],Qt=qn[Gi],Xi=Z.gx-Qt.x-de.dx,on=Z.gz-Qt.z-de.dz;de.F+=He,de.Mx+=He*Xi,de.Mz+=He*on,de.Hx-=fe,de.Hz-=wt,de.low=Math.min(de.low,yt[7])}!bh&&Z.air>.16&&(this.land=Math.max(this.land,ne(-h[1]*.4,.1,1))),Z.air=0}else Z.air+=e,Z.fx=0,Z.t=-1}let Mt=this.wh,Gt=new Float64Array(4),ie=0;for(let it of Mt)ie+=it.om;ie*=.25,this.rpm=Math.abs(ie)*n.r;for(let it=0;it<4;it++){let Z=Mt[it],j=(Z.front?n.split:1-n.split)*.5,tt=Z.om*n.r,ht=0;if(R)ht=-n.fmax*.55*k*j*n.r*ne(1+tt/4.5,0,1);else if(this.thr>0){let $=1-So(2.6+.1*Math.max(0,S),6.2+.1*Math.max(0,S),tt-Math.max(0,S));ht=n.fmax*this.thr*j*n.r*ne(1-tt/n.vmax,-.3,1)*$}ht-=(22e-5*Z.om+(this.thr===0&&!R?9e-4*ne(Z.om,-40,40):0))*a,ht+=(Mt[it^1].om-Z.om)*.0016*a;let dt=Z.om+(ht-Z.fx*n.r)/n.iw*e;Gt[it]=ht;let O=0;if(k>0&&!R&&(O=k*(Z.front?.62:.48)),this.hb&&!Z.front&&(O=Math.max(O,1.1)),F&&(O=1.3),this.wet&&(O=.02),O>0){let $=O*l/n.iw*e;dt=Math.abs(dt)<=$?0:dt-Math.sign(dt)*$}Z.dom=(dt-Z.om)/e,Z.om=ne(dt,-140,320),Z.ang=(Z.ang+Z.om*e)%6.283185307}if(_t===0){let it=0;for(let Z of Mt)it+=Z.dom*n.iw;it=ne(-it*1.5,-.9*r[0],.9*r[0]),X+=y*it,rt+=M*it,ot+=E*it,this.airT+=e}else this.airT>.15&&!this.wet&&(this.lastAir=this.airT),this.airT=0;if(_t<3&&!this.wet&&m>.25){let it=-M,Z=g-ne(h[1]/Math.max(3,b),-.35,.35)*.55,j=_t===0?1:.8,tt=ne(it*62*n.I[2],-3,3)*j,ht=ne(Z*30*n.I[0],-2.4,2.4)*(_t===0?1:.3),dt=u[0]*d+u[1]*g+u[2]*v,O=u[0]*y+u[1]*M+u[2]*E,$=dt*.46*j*r[2],at=O*.42*(_t===0?1:.35)*r[0];X+=d*(-tt-$)+y*(ht-at),rt+=g*(-tt-$)+M*(ht-at)-(_t===0?u[1]*.16*r[1]:0),ot+=v*(-tt-$)+E*(ht-at)}let Wt=0;for(let it of n.body){let Z=o[0]*it[0]+o[1]*it[1]+o[2]*it[2],j=o[3]*it[0]+o[4]*it[1]+o[5]*it[2],tt=o[6]*it[0]+o[7]*it[1]+o[8]*it[2],ht=c[1]+j;if(ht>.75)continue;let dt=tm(c[0]+Z,c[2]+tt,this.hint,f),O=dt.h-ht;if(O<=0)continue;let $=h[0]+u[1]*tt-u[2]*j,at=h[1]+u[2]*Z-u[0]*tt,ct=h[2]+u[0]*j-u[1]*Z,ut,ft,At;if(O>.075&&(dt.t===3||dt.t<2)){let et=Math.hypot($,ct)+1e-4,Nt=Math.min(260,900*O+24*et)*s;ut=-$/et*Nt,At=-ct/et*Nt,ft=0,this.hit=Math.max(this.hit,et*.22)}else{let et=$*dt.nx+at*dt.ny+ct*dt.nz,Nt=ne(2e3*O-40*et,0,dt.t===3?70:170)*s,yt=Math.hypot($,ct)+.05,xt=(dt.t===2?.45:.16)*Nt;ut=dt.nx*Nt-$/yt*xt,ft=dt.ny*Nt,At=dt.nz*Nt-ct/yt*xt,Nt>25*s&&(this.hit=Math.max(this.hit,Nt/(260*s)))}if(Wt++,W+=ut,Q+=ft,st+=At,X+=j*At-tt*ft,rt+=tt*ut-Z*At,ot+=Z*ft-j*ut,dt.f>=0){let et=f[dt.f],Nt=qn[dt.f];et.F+=ft,et.Mx+=ft*(c[0]+Z-Nt.x),et.Mz+=ft*(c[2]+tt-Nt.z),et.Hx-=ut,et.Hz-=At,et.low=Math.min(et.low,dt.h)}}if(this.on=_t,this.rub=Wt,!this.wet&&c[1]<En+.012&&ni(c[0],c[2])&&(this.wet=!0,this.wetT=0,this.sim.event("splash",this)),this.wet){this.wetT+=e;let it=En-.02-.42*So(.9,2.8,this.wetT),Z=it-c[1];Q+=n.m*Qp+(ne(Z*420,-50,75)-h[1]*16)*s,W-=h[0]*9*s,st-=h[2]*9*s;let j=.55*So(.3,1.6,this.wetT)*r[0];X+=y*j*.3,ot+=E*j*.3,X-=u[0]*.16*r[0],rt-=u[1]*.1*r[1],ot-=u[2]*.16*r[0],X+=-_*.22*r[0],ot+=p*.22*r[0]}let Ue=_t>1?1:.15;rt-=u[1]*.055*r[1]*Ue*(1+.1*b);let ge=u[0]*d+u[1]*g+u[2]*v,sn=u[0]*y+u[1]*M+u[2]*E,se=.03*r[2],rn=.05*r[0]*Ue;X-=d*ge*se+y*sn*rn,rt-=g*ge*se+M*sn*rn,ot-=v*ge*se+E*sn*rn,h[0]+=W/n.m*e,h[1]+=Q/n.m*e,h[2]+=st/n.m*e,c[0]+=h[0]*e,c[1]+=h[1]*e,c[2]+=h[2]*e;let ye=n.I,gn=X*y+rt*M+ot*E,wn=X*p+rt*m+ot*_,Tn=X*d+rt*g+ot*v,G=u[0]*y+u[1]*M+u[2]*E,Ke=u[0]*p+u[1]*m+u[2]*_,ue=u[0]*d+u[1]*g+u[2]*v;gn-=Ke*ue*(ye[2]-ye[1]),wn-=ue*G*(ye[0]-ye[2]),Tn-=G*Ke*(ye[1]-ye[0]),G=ne(G+gn/ye[0]*e,-16,16),Ke=ne(Ke+wn/ye[1]*e,-12,12),ue=ne(ue+Tn/ye[2]*e,-18,18),u[0]=y*G+p*Ke+d*ue,u[1]=M*G+m*Ke+g*ue,u[2]=E*G+_*Ke+v*ue;let qt=this.q,mt=u[0]*e*.5,Fe=u[1]*e*.5,Ft=u[2]*e*.5,Ot=qt[0],P=qt[1],w=qt[2],q=qt[3];qt[0]=Ot+mt*q+Fe*w-Ft*P,qt[1]=P+Fe*q+Ft*Ot-mt*w,qt[2]=w+Ft*q+mt*P-Fe*Ot,qt[3]=q-mt*Ot-Fe*P-Ft*w;let lt=1/Math.hypot(qt[0],qt[1],qt[2],qt[3]);qt[0]*=lt,qt[1]*=lt,qt[2]*=lt,qt[3]*=lt,this.rot();let nt=ss(c[0],c[2],this.hint);this.hint=nt.i,this.s=nt.s,this.d=nt.d,this.land*=1-5*e,this.hit*=1-6*e,this.flip=this.R[4]<.3&&!this.wet?this.flip+e:0,this.off=Math.abs(this.d)>4.6+4.5?this.off+e:0}},Jc=class{constructor(t=uf){this.fl=em(),this.car=new Zc(this,t),this.t=0,this.acc=0,this.ev=[],this.reset()}setCar(t){this.car=new Zc(this,t),this.reset()}event(t,e){this.ev.push({k:t,t:this.t,s:this.car?this.car.s:0,d:this.car?this.car.d:0,why:this.why,x:e&&e.p?e.p[0]:0,z:e&&e.p?e.p[2]:0,v:e?e.speed:0})}reset(){this.fl=em(),this.car.place(or-3.2,0),this.lap=0,this.lapT=0,this.total=0,this.best=null,this.last=null,this.prog=-3.2,this.run=!1,this.pen=0,this.falls=0,this.maxV=0,this.jump=0,this.prevS=this.car.s,this.far=0}respawn(t,e=0){Ae(t,Ee.s0)>-1.5&&Ae(t,Ee.s1)<1.5&&(t=Yc,e=0),this.car.place(t,e);let n=Ae(t,this.prevS);this.prog+=n,this.prevS=this.car.s}tick(t){let e=this.car,n=cr;if(this.t+=n,this.pen>0){this.pen-=n,e.wet&&e.step({steer:0,throttle:0,brake:0},n),this.pen<=0&&(this.respawn(Yc,0),this.event("back",e)),nm(this.fl,n,this.t),this.run&&(this.lapT+=n,this.total+=n);return}e.step(this.run?t:{steer:t.steer,throttle:0,brake:0,hold:1},n),nm(this.fl,n,this.t),e.wet&&(this.pen=3,this.falls++,this.event("fall",e)),this.run&&(this.lapT+=n,this.total+=n),this.maxV=Math.max(this.maxV,e.speed);let s=Ae(e.s,this.prevS);Math.abs(s)<6&&(this.prog+=s),this.prevS=e.s;let r=Math.floor(this.prog/pi)+1;r>this.lap&&this.prog>=0&&(this.lap>0?(this.last=this.lapT,(!this.best||this.last<this.best)&&(this.best=this.last),this.event("lap",e)):this.event("go",e),this.lap=r,this.lapT=this.lap===1?this.total:0,this.lap>1&&(this.lapT=0)),(e.flip>.95||e.off>2.2||e.p[1]<-3)&&(this.why=e.flip>.95?"ters":e.off>2.2?"dis":"alt",this.respawn(e.s,0),this.event("back",e)),e.lastAir&&(this.jump=e.lastAir,this.event("air",e),this.ev[this.ev.length-1].a=e.lastAir,e.lastAir=0)}update(t,e){this.acc+=Math.min(t,.1);let n=0;for(;this.acc>=cr&&n<40;)this.tick(e),this.acc-=cr,n++;return n}};function ff(i={}){let t=i.skill??1,e=i.look??.52;return n=>{let s=Math.max(2,n.speed),r=1.6+s*e,a=n.s,l=0,o=Ae(a+r,We.s);o>-16&&o<3&&(l=We.d);let c=Ae(a+r,pn.s);c>-14&&c<1&&(l=pn.d);let h=Ae(a,Ee.s0),u=Ae(a,Ee.s1),f=r,d=99;i.serit!=null?h>-48&&u<1&&(l=i.serit,d=(i.vkirik??11)+4*ne((-h-10)/20,0,1)):h>-18&&u<0&&(f=h>-3?1.1+s*.22:r,l=D1(a+f,n.C.tw));let g=De(a+f,l),v=g.x-n.p[0],p=g.z-n.p[2],m=n.R,_=v*m[0]+p*m[6],y=v*m[2]+p*m[8],M=Math.atan2(_,y),E=30;for(let x=2;x<34;x+=2){let b=De(a+x),I=ss(b.x,b.z).i,A=Math.abs(Un.K[I])+1e-4;E=Math.min(E,Math.sqrt(3.5*t/A+2*2.6*t*Math.max(0,x-2)))}E=Math.min(E,d);let S=E-n.speed;return{steer:ne(M*2.6-n.w[1]*.1,-1,1),throttle:S>0?ne(.35+S*.5,0,1):0,brake:S<-1.2?ne(-S*.25,0,1):0}}}var cf={};function L1(i=uf.tw){let t=Math.round(i*1e3);if(cf[t])return cf[t];let e=.25,n=.1,s=Ee.s0-2,r=Math.ceil((Ae(Ee.s1,Ee.s0)+4)/e),a=69,l=[],o=[],c=d=>(d-34)*n;for(let d=0;d<r;d++){let g=new Float64Array(a);for(let v=0;v<a;v++){let p=0;for(let m of[-i-.038,-i+.022,i-.022,i+.038]){let _=De(s+d*e,c(v)+m);ni(_.x,_.z)&&na(_.x,_.z)<0&&p++}g[v]=p*p*.5+Math.abs(c(v))*.01}l.push(g)}let h=l[r-1].slice();for(let d=r-2;d>=0;d--){let g=new Float64Array(a),v=new Int16Array(a);for(let p=0;p<a;p++){let m=1e9,_=p;for(let y=-1;y<=1;y++){let M=p+y;if(M<0||M>=a)continue;let E=h[M]+Math.abs(y)*.22;E<m&&(m=E,_=M)}g[p]=l[d][p]+m,v[p]=_}o[d]=v,h=g}let u=0;for(let d=0;d<a;d++)h[d]<h[u]&&(u=d);let f=[c(u)];for(let d=0;d<r-1;d++)u=o[d][u],f.push(c(u));return cf[t]={s0:s,ds:e,d:f}}function D1(i,t){let e=L1(t),n=ne(Ae(i,e.s0)/e.ds,0,e.d.length-1.001),s=Math.floor(n);return e.d[s]+(e.d[s+1]-e.d[s])*(n-s)}var Ds=[[-6,[.8,.85,.93]],[0,[.86,.89,.94]],[8,[.76,.83,.95]],[20,[.54,.69,.93]],[35,[.35,.54,.87]],[60,[.2,.37,.72]],[90,[.145,.285,.61]]],mf=i=>{let t=String(+(+i).toFixed(5));return/[.e]/.test(t)?t:t+"."},ra=i=>`vec3(${i.map(mf).join(",")})`,sm=265*Math.PI/180,df=10*Math.PI/180,pf=new H(Math.sin(sm)*Math.cos(df),Math.sin(df),-Math.cos(sm)*Math.cos(df));function N1(i){let t=0;for(;t<Ds.length-2&&i>Ds[t+1][0];)t++;let[e,n]=Ds[t],[s,r]=Ds[t+1],a=Math.min(1,Math.max(0,(i-e)/(s-e)));return n.map((l,o)=>l+(r[o]-l)*a)}var hr=(()=>{let i=[.17,.235,.345],t=[.2,.235,.31],e=[];for(let r of[[0,1],[1,0],[0,-1]]){let a=[0,0,0],l=0;for(let o=0;o<60;o++)for(let c=0;c<40;c++){let h=(o+.5)/30-1,u=(c+.5)/40*6.283,f=Math.sqrt(1-h*h),d=h*r[1]+Math.cos(u)*f*r[0];if(d<=0)continue;let g=Math.asin(h)*57.2958,v=h<0?i:g<17?t:N1(g);for(let p=0;p<3;p++)a[p]+=v[p]*d;l+=d}e.push(a.map(o=>o/l))}let n=[1.3,1.165,1.07],s=[1.2,1.1,1.04];return[e[0].map((r,a)=>r*n[a]),e[1].map((r,a)=>r*n[a]),e[2].map((r,a)=>r*s[a])]})(),Oe=`
#ifndef BUZ_ORTAK
#define BUZ_ORTAK
const vec3 SUN = ${ra([pf.x,pf.y,pf.z])};
vec3 skyCol(vec3 d){
  float e = degrees(asin(clamp(d.y, -1., 1.))); vec3 c = ${ra(Ds[0][1])};
  ${Ds.slice(1).map(([i,t],e)=>`c = mix(c, ${ra(t)}, clamp((e-(${mf(Ds[e][0])}))/${mf(i-Ds[e][0])}, 0., 1.));`).join(`
  `)}
  float s = max(dot(d, SUN), 0.); c += vec3(.34,.20,.07)*pow(s, 9.)*.55 + vec3(.5,.36,.2)*pow(s, 60.)*.35;
  return c;
}
const vec3 AMB_UP = ${ra(hr[0])}, AMB_SD = ${ra(hr[1])}, AMB_DN = ${ra(hr[2])};
vec3 amb(vec3 n){ vec3 c = n.y > 0. ? mix(AMB_SD, AMB_UP, n.y*(.55+.45*n.y)) : mix(AMB_SD, AMB_DN, -n.y); return c + vec3(.045,.028,.012)*max(n.x, 0.); }
vec3 haze(vec3 c, float d){ float k = 1.-exp(-d/7800.); return mix(c, vec3(.52,.64,.86), k); }
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
#endif
`;var Ni={total:1,got:0,cb:null},$c=null;function rm(i){Ni.got+=i,Ni.cb&&Ni.cb(Math.min(1,Ni.got/Ni.total),Ni.got)}var U1=typeof window<"u"&&window.BUZ_V?"?v="+window.BUZ_V:"";async function gf(i){let t=await fetch(i+U1);if(!t.ok)throw new Error(i+" "+t.status);if(!t.body){let l=new Uint8Array(await t.arrayBuffer());return rm(l.length),l}let e=t.body.getReader(),n=[],s=0;for(;;){let{done:l,value:o}=await e.read();if(l)break;n.push(o),s+=o.length,rm(o.length)}let r=new Uint8Array(s),a=0;for(let l of n)r.set(l,a),a+=l.length;return r}async function am(){let i=JSON.parse(new TextDecoder().decode(await gf("veri.json")));$c={};for(let t of i)$c[t.n]=t}function om(i){let t=atob(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return n}async function jc(i){let t=$c&&$c[i];if(!t)return gf(i);let e=om(t.d);return t.d=null,t.z&&(e=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())),e}async function ur(i,t){let e=await jc(i);return new t(e.buffer,e.byteOffset,e.byteLength/t.BYTES_PER_ELEMENT)}async function vf(i){return jc(i)}async function lm(i){let t=JSON.parse(new TextDecoder().decode(await gf(i)));return om(t.d)}async function cm(i){return JSON.parse(new TextDecoder().decode(await jc(i)))}async function Ns(i,t={}){let e=await jc(i),n=i.endsWith(".png")?"image/png":i.endsWith(".webp")?"image/webp":"image/jpeg",s=new Blob([e],{type:n}),r;try{r=await createImageBitmap(s,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{r=await createImageBitmap(s)}let a=new Sn(r);return a.flipY=!1,a.wrapS=t.clampS?Nn:bi,a.wrapT=t.clamp?Nn:bi,a.generateMipmaps=t.mip!==!1,a.minFilter=t.mip===!1?be:fn,a.magFilter=be,a.anisotropy=t.aniso??8,a.colorSpace=ei,a.needsUpdate=!0,a}function xf(i,t,e,n,s,r={}){let a=new Qn(i,t,e,n,s);return a.minFilter=r.near?Se:be,a.magFilter=r.near?Se:be,a.generateMipmaps=!1,a.wrapS=a.wrapT=Nn,a.colorSpace=ei,a.needsUpdate=!0,a}var Ne={C:[-80,10],ny:null,sd:null,shore:null};function hm(i,t,e){Ne.ny=i,Ne.sd=t,Ne.shore=e;let n=e.length/2;Ne.n=n;let s=new Map;for(let r=0;r<n;r++){let a=e[r*2]/50,l=e[r*2+1]/50;for(let o=-1;o<=1;o++)for(let c=-1;c<=1;c++){let h=(Math.floor(a/16)+o)*4096+Math.floor(l/16)+c;s.has(h)||s.set(h,[]),s.get(h).push(r)}}Ne.g=s}function um(i,t){let n=(i-Ne.C[0])/4+199.5,s=(t-Ne.C[1])/4+199.5,r=Math.max(0,Math.min(398,Math.floor(n))),a=Math.max(0,Math.min(398,Math.floor(s))),l=Math.min(1,Math.max(0,n-r)),o=Math.min(1,Math.max(0,s-a)),c=Ne.ny,h=a*400+r;return((c[h]*(1-l)+c[h+1]*l)*(1-o)+(c[h+400]*(1-l)+c[h+400+1]*l)*o)/65535*740-40}function fm(i,t){let n=(i-Ne.C[0])/4+199.5,s=(t-Ne.C[1])/4+199.5;if(n<0||s<0||n>400-1.01||s>400-1.01)return 60;let r=Math.floor(n),a=Math.floor(s),l=n-r,o=s-a,c=Ne.sd,h=a*400+r;return((c[h]*(1-l)+c[h+1]*l)*(1-o)+(c[h+400]*(1-l)+c[h+400+1]*l)*o)/2}function gi(i,t){let e=fm(i,t);if(Math.abs(e)>7)return e;let n=Ne.g.get(Math.floor(i/16)*4096+Math.floor(t/16));if(!n)return e;let s=Ne.shore,r=Ne.n,a=1e18,l=1;for(let c of n){let h=(c+1)%r,u=s[c*2]/50,f=s[c*2+1]/50,d=s[h*2]/50-u,g=s[h*2+1]/50-f,v=((i-u)*d+(t-f)*g)/(d*d+g*g+1e-9);v=v<0?0:v>1?1:v;let p=i-u-v*d,m=t-f-v*g,_=p*p+m*m;_<a&&(a=_,l=d*m-g*p)}let o=Math.sqrt(a);return(l>0?-1:1)*o*Ne.sgn}Ne.sgn=1;function dm(){Ne.sgn=1;let i=Ne.shore;for(let t=0;t<Ne.n;t+=7)for(let[e,n]of[[2.5,0],[-2.5,0],[0,2.5],[0,-2.5]]){let s=i[t*2]/50+e,r=i[t*2+1]/50+n,a=fm(s,r);if(!(Math.abs(a)<1.2||Math.abs(a)>5)){Math.sign(gi(s,r))!==Math.sign(a)&&(Ne.sgn=-1);return}}}var Ui={x0:-210,z0:-150,w:224,h:256,nx:448,nz:512,a:null};function bo(i,t){let e=Ui,n=(i-e.x0)/e.w*e.nx-.5,s=(t-e.z0)/e.h*e.nz-.5;if(n<0||s<0||n>e.nx-1.01||s>e.nz-1.01)return F1;let r=Math.floor(n),a=Math.floor(s),l=n-r,o=s-a,c=e.a,h=(a*e.nx+r)*4,u=e.nx*4;for(let g=0;g<2;g++)aa[g]=((c[h+g]*(1-l)+c[h+4+g]*l)*(1-o)+(c[h+u+g]*(1-l)+c[h+u+4+g]*l)*o)/255;let f=(aa[0]-.4)/.22,d=(aa[1]-.4)/.2;return aa[0]=f<0?0:f>1?1:f*f*(3-2*f),aa[1]=d<0?0:d>1?1:d*d*(3-2*d),aa}var aa=[0,0],F1=[.5,0];var{fbm:Eo,noise:pm,hash:_f,smooth:oa,clamp:nw,rng:Sf}=In,bf=0,nn=1,rs={value:0},wo={type:dn,msaa:4},la=i=>(i.layers.enable(nn),i),Qc=57.29578;function xm(){let i=new ee({side:un,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }",fragmentShader:Oe+"varying vec3 vD; void main(){ vec3 d = normalize(vD); d.y = max(d.y, -.02); gl_FragColor = vec4(skyCol(d), 1.); }"}),t=la(new Kt(new no(100,48,32),i));return t.frustumCulled=!1,t.renderOrder=-10,t}function _m(i,t,e,n,s,r=1){let{nc:a,nr:l,C:o}=e,c=[],h=[];for(let S=0;S<=a;S+=r)c.push(S);for(let S=0;S<l;S+=r)h.push(S);h[h.length-1]!==l-1&&h.push(l-1);let u=c.length,f=h.length,d=new Float32Array(u*f*3),g=new Float32Array(u*f*2),v=new Uint32Array((u-1)*(f-1)*6),p=0,m=0,_=0;for(let S of c)for(let x of h){let b=S%a*l+x,I=Math.exp(i[b]/65535*(Math.log(7300)-Math.log(300))+Math.log(300)),A=t[b]/65535*1960-260,C=S/a*2*Math.PI;d[p++]=o[0]+Math.sin(C)*I,d[p++]=A,d[p++]=o[1]-Math.cos(C)*I,g[m++]=.5+S/a,g[m++]=(37-Math.atan2(A-1,I)*Qc)/40}for(let S=0;S<u-1;S++)for(let x=0;x<f-1;x++){let b=S*f+x,I=b+f;v[_++]=b,v[_++]=b+1,v[_++]=I,v[_++]=I,v[_++]=b+1,v[_++]=I+1}let y=new _e;y.setAttribute("position",new Ht(d,3)),y.setAttribute("uv",new Ht(g,2)),y.setIndex(new Ht(v,1));let M=new ee({side:Te,transparent:!0,uniforms:{t:{value:n},tSD:{value:s},C:{value:new H(o[0],1,o[1])}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Oe+`uniform sampler2D t, tSD; uniform vec3 C; varying vec3 vP;
    void main(){ vec3 d = vP-C; vec2 su = (vP.xz-C.xz)/1600.+.5; if (su.x > 0. && su.y > 0. && su.x < 1. && su.y < 1. && texture2D(tSD, su).r < .492) discard; float r = length(d.xz); vec2 uv = vec2(.5+atan(d.x, -d.z)/6.2831853, (37.-degrees(atan(d.y, r)))/40.);
      vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= floor(dx.x+.5); dy.x -= floor(dy.x+.5); vec4 c = textureGrad(t, uv, dx, dy); if (c.a < .03) discard;
      vec3 q = c.rgb*c.rgb*2.4*vec3(1.15,1.09,1.03); float lm = max(q.r, max(q.g, q.b)); q *= .62+.38*smoothstep(.02, .30, lm); q = haze(q, r); q = mix(q, vec3(.50,.62,.84), .16*exp(-max(d.y, 0.)/60.)*smoothstep(500., 2600., r)); gl_FragColor = vec4(q, c.a); }`}),E=la(new Kt(y,M));return E.frustumCulled=!1,E}var ym=`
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
}`;function Mm(i,t={}){return new ee({side:t.side??Ii,uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"attribute vec2 aux; varying vec3 vP; varying vec3 vN; varying vec2 vA; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vA = aux; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+ym+"void main(){ float d = length(vP-cameraPosition); vec4 c = ground(vP, normalize(vN), vA.x, vA.y, d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"})}function Mf(i,t,e){let n=new _e;return n.setAttribute("position",new Ht(i,3)),n.setAttribute("aux",new Ht(e,2)),n.setIndex(new Ht(t,1)),n.computeVertexNormals(),n}function th(i,t,e){if(e<-1.5)return-.6;let n=ia(i,t)-(e<-.9?.05:0);if(e<5)return n;let s=um(i,t)+.55*(Eo(i*.23,t*.23,3)-.5)*oa(5,14,e),r=oa(5,17,e);return n*(1-r)+Math.max(s,.9)*r}var mm=(i,t,e)=>oa(4,11,e)*(.55+.45*Eo(i*.05,t*.05,2));function Sm(i,t,e=!1){let n=new Qe,s=t.C,r=Mm(i),a=e?360:720,l=e?96:150,o=C=>{let L=(C*Qc%360+360)%360*2,D=Math.floor(L)%720,U=L-Math.floor(L);return t.rn[D]*(1-U)+t.rn[(D+1)%720]*U+10},c=new Float32Array((a+1)*l*3),h=new Float32Array((a+1)*l*2),u=[],f=new Uint8Array((a+1)*l);for(let C=0;C<=a;C++){let L=C%a/a*2*Math.PI,D=o(L),U=Math.sin(L),z=-Math.cos(L);for(let B=0;B<l;B++){let N=50*Math.pow(D/50,B/(l-1)),k=s[0]+U*N,R=s[1]+z*N,F=gi(k,R),W=C*l+B;c[W*3]=k,c[W*3+1]=th(k,R,F)-(F<22?.55:0),c[W*3+2]=R;let Q=mm(k,R,F);h[W*2]=1-.52*Q,h[W*2+1]=Q,f[W]=F>7?1:0}}for(let C=0;C<a;C++)for(let L=0;L<l-1;L++){let D=C*l+L,U=D+l;(f[D]||f[D+1]||f[U]||f[U+1])&&u.push(D,U,D+1,U,U+1,D+1)}n.add(la(new Kt(Mf(c,new Uint32Array(u),h),r)));let d=Ne.shore,g=Ne.n,v=[],p=0,m=(C,L)=>{let D=ss(C,L);return Math.hypot(C-Un.X[D.i],L-Un.Z[D.i])},_=[];for(let C=0;C<g;C++)_.push([d[C*2]/50,d[C*2+1]/50]);for(let C=0;C<g;C++){let L=_[C],D=_[(C+1)%g],U=Math.hypot(D[0]-L[0],D[1]-L[1]),z=m(L[0],L[1])<45?e?.55:.32:e?5:3.4;if(z>U)p+=U,p>=z&&(v.push(L),p=0);else for(let B=0;B<1;B+=z/U)v.push([L[0]+(D[0]-L[0])*B,L[1]+(D[1]-L[1])*B])}let y=v.length,M=[-1.5,-1.1,-.8,-.5,-.25,0,.25,.5,.8,1.15,1.5,1.9,2.4,3,3.7,4.5,5.5,6.8,8.4,10.5,13,16.5,21],E=M.length,S=new Float32Array((y+1)*E*3),x=new Float32Array((y+1)*E*2),b=[],I=v.map((C,L)=>{let D=0,U=0;for(let B of[3,9]){let N=v[(L+y-B)%y],k=v[(L+B)%y];D+=k[1]-N[1],U+=-(k[0]-N[0])}let z=Math.hypot(D,U);return[D/z,U/z]});{let C=I[0],L=v[0];if(gi(L[0]+C[0]*3,L[1]+C[1]*3)<0)for(let D of I)D[0]=-D[0],D[1]=-D[1]}for(let C=0;C<=y;C++){let L=v[C%y],D=I[C%y];for(let U=0;U<E;U++){let z=M[U],B=L[0]+D[0]*z,N=L[1]+D[1]*z,k=gi(B,N),R=C*E+U;S[R*3]=B,S[R*3+1]=th(B,N,k)+(U===0?-.3:0),S[R*3+2]=N;let F=mm(B,N,k);x[R*2]=1-.46*F,x[R*2+1]=F*.8}}for(let C=0;C<y;C++)for(let L=0;L<E-1;L++){let D=C*E+L,U=D+E;b.push(D,D+1,U,U,D+1,U+1)}let A=Mf(S,new Uint32Array(b),x);if(A.attributes.normal.array[1]<0){let C=A.index.array;for(let L=0;L<C.length;L+=3){let D=C[L];C[L]=C[L+1],C[L+1]=D}A.computeVertexNormals()}return n.add(la(new Kt(A,r))),n.userData.mat=r,n}function yf(i,t=4,e=.5){let n=new to(1,t*3),s=n.attributes.position,r=Sf(i),a=[];for(let h=0;h<9;h++){let u=r()*6.283,f=r()*1.7-.8,d=Math.sqrt(Math.max(0,1-f*f));a.push([Math.cos(u)*d,f,Math.sin(u)*d,.52+.34*r()])}let l=.8+r()*.5,o=.62+r()*.35,c=.75+r()*.5;for(let h=0;h<s.count;h++){let u=s.getX(h),f=s.getY(h),d=s.getZ(h),g=1;for(let m of a){let _=u*m[0]+f*m[1]+d*m[2];_>m[3]&&(g=Math.min(g,1+(m[3]/_-1)*(e+.45)))}let v=Eo(u*1.7+i,d*1.7+f*2.1,3)-.5,p=Eo(u*6+f*5+i,d*6-f*4,3)-.5;g*=1+v*.3+p*.085,s.setXYZ(h,u*g*l,f*g*o,d*g*c)}return n.deleteAttribute("uv"),n.computeVertexNormals(),n}function bm(i,t=!1){let e=new Qe,n=[1,2,3,4,5].map(y=>yf(y*13,t?3:4,y%2?.5:.35)),s=n.map(()=>[]),r=Sf(5),a=[],l=t?[1,2,3,4,5].map(y=>yf(y*13,2,y%2?.5:.35)):null,o=t?[1,2,3,4,5].map(y=>yf(y*13,1,y%2?.5:.35)):null,c=n.map(()=>[]),h=n.map(()=>[]),u=new ee({uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"varying vec3 vP; varying vec3 vN; varying vec2 vA; varying float vH; void main(){ vec4 w = modelMatrix*instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*normal); vec3 c = (instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vH = w.y; vA = vec2(1., 0.); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+ym+"varying float vH; void main(){ float d = length(vP-cameraPosition); vec3 n = normalize(vN); float ao = mix(.62, 1., smoothstep(-.1, .9, vH))*(.72+.28*smoothstep(-.7, .6, n.y)); vec4 c = ground(vP, normalize(n+vec3(0., .10, 0.)), ao, 0., d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"}),f=(y,M,E,S=.3,x=null)=>{let b=gi(y,M),I=x??Math.max(0,th(y,M,b));(!t||E>=1.5?s:E>=.6?c:h)[Math.floor(r()*5)].push([y,I+E*(.35-S),M,E,r()*6.283,(r()-.5)*.35]),E>.3&&a.push([y,M,E*.86])},d=Ne.shore,g=Ne.n;for(let y=0;y<g;y++){let M=d[y*2]/50,E=d[y*2+1]/50;if(Math.abs(M+150)>60||Math.abs(E)>190){r()<.1&&f(M+(r()-.5)*6,E+(r()-.5)*6,.6+2.2*r()**2);continue}let S=Eo(E*.045,3.7,2);if(r()<.12+.75*oa(.48,.66,S)){let x=1+Math.floor(r()*3*oa(.45,.7,S));for(let b=0;b<x;b++){let I=r()*6.283,A=r()*2.6,C=M+Math.cos(I)*A-1.2,L=E+Math.sin(I)*A;gi(C,L)>-.6&&f(C,L,.16+1.25*r()**3.2,.22)}}}for(let[y,M,E,S]of[[-147,57,6.4,1.2],[-152,66,7.8,3.2],[-146.5,71,5.2,1],[-143.6,63.5,3.6,.5],[-155,53,5.6,2.6],[-150,79,5.4,1.6],[-160,61,8.6,5.4],[-142.5,76,2.6,.3],[-145,50.5,2.7,.4],[-158,74,7.2,4.6]])f(y,M,E,.22,S);let v=new ae,p=new cn,m=new jn,_=(y,M,E=!0)=>M.forEach((S,x)=>{if(!S.length)return;let b=new bs(y[x],u,S.length);S.forEach((I,A)=>{m.set(I[5],I[4],I[5]*.7),p.setFromEuler(m),v.compose(new H(I[0],I[1],I[2]),p,new H(I[3],I[3],I[3])),b.setMatrixAt(A,v)}),b.frustumCulled=!1,e.add(E?la(b):b)});return _(n,s),t&&(_(l,c),_(o,h,!1)),e.userData.circ=a,e}function B1(i,t=21){let e=Sf(i),n=()=>{let h=0;for(let u=0;u<6;u++)h+=e();return(h-3)*1.41},s=(h,u)=>h+(u-h)*e(),r=[],a=t*s(.118,.15),l=t*s(.035,.08),o=l,c=s(0,6.28);for(;o<t*.985;){let h=(o-l)/(t-l),u=h<.75?6:h<.92?5:4,f=a*(1-h)**.8*(.9+.1*Math.sin(h*21+i))*Math.min(1,.72+h*2.2)+.16;for(let d=0;d<u;d++)r.push([o+n()*.05,c+d*6.283/u+n()*.16,f*s(.74,1.14),-24+20*h+58*Math.max(0,h-.62)**1.15/.33+n()*5,n()*9,Math.floor(e()*3),h]);if(h<.9)for(let d=0;d<3;d++)r.push([o+s(.1,.3),s(0,6.28),f*s(.42,.72),-16+20*h+n()*8,n()*12,Math.floor(e()*3),h]);c+=.55+s(0,.5),o+=(.5-.24*h)*s(.85,1.15)*Math.sqrt(t/21)}return{B:r,H:t}}function gm(i,t=!1){let{B:e,H:n}=B1(i),s=[],r=[],a=[],l=[],o=(f,d,g,v,p,m,_,y,M,E)=>{let S=s.length/3;s.push(...f,...d,...g,...v),r.push(p,m,_,m,_,y,p,y),a.push(M,E,E,M),l.push(S,S+1,S+2,S,S+2,S+3)};for(let[f,d,g,v,p,m,_]of e){let y=v/Qc,M=p/Qc,E=[Math.cos(d)*Math.cos(y),Math.sin(y),Math.sin(d)*Math.cos(y)],S=[-Math.sin(d),0,Math.cos(d)],x=[S[1]*E[2]-S[2]*E[1],S[2]*E[0]-S[0]*E[2],S[0]*E[1]-S[1]*E[0]],b=x[1]<0?-1:1,I=S.map((W,Q)=>W*Math.cos(M)+x[Q]*b*Math.sin(M)),A=x.map((W,Q)=>W*b*Math.cos(M)-S[Q]*Math.sin(M)),C=(W,Q,st)=>[0,1,2].map(X=>(X===1?f:0)+(E[X]*W+I[X]*Q+A[X]*st)*g),L=m/3,D=1/3,U=W=>.05*0-.1*W**1.5+.2*Math.max(0,W-.62)**1.4,z=W=>-.3*Math.abs(W)**1.55,B=.5+.28*_,N=.92+.14*_,k=t?[-.02,.52,1.06]:[-.02,.34,.7,1.06],R=t?[-.54,0,.54]:[-.54,-.27,0,.27,.54],F=W=>B+(N-B)*oa(.05,.8,W);for(let W=0;W<k.length-1;W++)for(let Q=0;Q<R.length-1;Q++){let st=k[W],X=k[W+1],rt=R[Q],ot=R[Q+1],_t=(st+.02)/1.08,pt=(X+.02)/1.08,Pt=(rt+.54)/1.08,te=(ot+.54)/1.08,Mt=s.length/3;s.push(...C(st,rt,U(Math.max(0,st))+z(rt)),...C(X,rt,U(X)+z(rt)),...C(X,ot,U(X)+z(ot)),...C(st,ot,U(Math.max(0,st))+z(ot))),r.push(L+D*_t,.5*(1-Pt),L+D*pt,.5*(1-Pt),L+D*pt,.5*(1-te),L+D*_t,.5*(1-te)),a.push(F(st),F(X),F(X),F(st)),l.push(Mt,Mt+1,Mt+2,Mt,Mt+2,Mt+3)}o(C(-.02,0,-.4),C(1.06,0,-.4),C(1.06,0,.14),C(-.02,0,.14),L,.75,L+D,.5,B*.92,N*.95);for(let[W,Q]of _>.8||t?[[.5,.9]]:[[.34,1],[.66,.82]])o(C(W,-.54*Q,-.4*Q+U(W)),C(W,.54*Q,-.4*Q+U(W)),C(W,.54*Q,.14*Q+U(W)),C(W,-.54*Q,.14*Q+U(W)),L,1,L+D,.75,F(W)*.95,F(W)*.95)}let c=7;[0,.06,.2,.5,.8,1].forEach((f,d)=>{let g=(n*.0105+.05)*(1-f*.985)**.9*(d?1:1.35);for(let v=0;v<=c;v++){let p=v/c*6.283;s.push(Math.cos(p)*g,f*n*.99-(d?0:.6),Math.sin(p)*g),r.push(-1,-1),a.push(.55)}if(d)for(let v=0;v<c;v++){let p=(d-1)*(c+1)+v+(s.length/3-(d+1)*(c+1)),m=p+c+1;l.push(p,m,p+1,p+1,m,m+1)}});let u=new _e;return u.setAttribute("position",new Ht(new Float32Array(s),3)),u.setAttribute("uv",new Ht(new Float32Array(r),2)),u.setAttribute("sh",new Ht(new Float32Array(a),1)),u.setIndex(new Ht(new Uint32Array(l),1)),u.userData.H=n,u}var vm=`uniform sampler2D t; varying vec2 vU; varying float vS; varying vec3 vP;
vec4 leaf(){ if (vU.x < -.5) return vec4(vec3(.085,.062,.050)*amb(vec3(1.,.1,0.))*1.1*vS, 1.); vec4 c = texture2D(t, vU); float w = max(fwidth(c.a), .06); c.a = clamp((c.a-.42)/w+.5, 0., 1.); vec3 q = c.rgb*c.rgb; float sn = smoothstep(.10, .34, q.g); q *= mix(.60, .92, sn); return vec4(q*vS, c.a); }`;function Em(i,t,e,n,s=!1){let r=[21,34,55,89],a=r.map(N=>gm(N)),l=s?r.map(N=>gm(N,!0)):a,o=s?22:34,c=21,h=e.length/3,u=a.map(()=>[]),f=[],d=new ae,g=new cn,v=new H(0,1,0),p=(N,k)=>{let R=1e9;for(let F=0;F<Un.N;F+=8)R=Math.min(R,Math.hypot(N-Un.X[F],k-Un.Z[F]));return R};for(let N=0;N<h;N++){let k=e[N*3]/30-1e3,R=e[N*3+1]/30-1e3,F=e[N*3+2]/1e3,W=gi(k,R),Q=th(k,R,W)-.25,st=_f(N,3),X=Math.floor(_f(N,4)*4),rt=p(k,R),ot=[k,Q,R,F,st*6.283,X,.86+.26*_f(N,6)];rt<o&&u[X].push(ot),f.push([...ot,rt])}let m=new Qe,_="attribute float sh; attribute float tint; varying vec2 vU; varying float vS; varying vec3 vP; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh*tint; gl_Position = projectionMatrix*viewMatrix*w; }",y=new ee({side:Te,alphaToCoverage:!0,uniforms:{t:{value:t}},vertexShader:_,fragmentShader:Oe+vm+"void main(){ vec4 c = leaf(); if (c.a < .02) discard; gl_FragColor = vec4(haze(c.rgb, length(vP-cameraPosition)), c.a); }"});u.forEach((N,k)=>{if(!N.length)return;let R=l[k].clone(),F=new bs(R,y,N.length),W=new Float32Array(N.length);N.forEach((Q,st)=>{g.setFromAxisAngle(v,Q[4]);let X=Q[3]/c;d.compose(new H(Q[0],Q[1],Q[2]),g,new H(X*1.06,X,X*1.06)),F.setMatrixAt(st,d),W[st]=Q[6]}),R.setAttribute("tint",new hn(W,1)),F.frustumCulled=!1,m.add(F)});let M=4,E=256,S=768,x=new Ge(E*16,S,{type:wo.type,generateMipmaps:!0,minFilter:fn,samples:s?0:wo.msaa,anisotropy:4}),b=c*E/S,I=new As(-b/2,b/2,c*1,-0,-50,50),A=new Ai,C=new ee({side:Te,transparent:!0,depthWrite:!0,uniforms:{t:{value:t}},vertexShader:"attribute float sh; varying vec2 vU; varying float vS; varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+vm+"void main(){ vec4 c = leaf(); if (c.a < .5) discard; gl_FragColor = vec4(c.rgb, 1.); }"}),L=i.getRenderTarget(),D=i.autoClear,U=new oe;i.getClearColor(U);let z=i.getClearAlpha();i.setRenderTarget(x),i.setClearColor(0,0),i.autoClear=!1,x.scissorTest=!0,x.scissor.set(0,0,E*16,S),i.clear();for(let N=0;N<4;N++)for(let k=0;k<M;k++){let R=new Kt(a[N],C),F=Math.min(1,b/2/3.35);R.scale.set(1,1,1),R.rotation.y=k/M*6.283,A.add(R),I.left=-b/2,I.right=b/2,I.updateProjectionMatrix(),x.viewport.set((N*M+k)*E,0,E,S),x.scissor.set((N*M+k)*E,0,E,S),i.setRenderTarget(x),i.render(A,I),A.remove(R)}x.scissorTest=!1,x.viewport.set(0,0,E*16,S),i.setRenderTarget(L),i.autoClear=D,i.setClearColor(U,z);let B=(N,k)=>{let R=new di,F=new Float32Array(N.length*4),W=new Float32Array(N.length*3);R.setAttribute("position",new Ht(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),R.setIndex([0,1,2,0,2,3]),N.forEach((X,rt)=>{F.set([X[0],X[1],X[2],X[3]],rt*4),W.set([X[5],X[4],X[6]],rt*3)}),R.setAttribute("a",new hn(F,4)),R.setAttribute("b",new hn(W,3)),R.instanceCount=N.length;let Q=new ee({alphaToCoverage:!0,side:Te,uniforms:{t:{value:x.texture}},vertexShader:`attribute vec4 a; attribute vec3 b; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec3 c = a.xyz; vec2 d = normalize(cameraPosition.xz-c.xz); vec3 r = vec3(d.y, 0., -d.x); vec3 p = c + r*position.x*a.w*${(E/S*1.06).toFixed(4)} + vec3(0., position.y*a.w, 0.); float an = atan(d.x, d.y)+b.y; float k = mod(floor(an/6.2831853*4.+.5), 4.); vU = vec2((b.x*4.+k+position.x+.5)/16., position.y); vP = p; vT = b.z; vK = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:Oe+"uniform sampler2D t; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec4 c = texture2D(t, vU); if (c.a < .10) discard; vec3 q = c.rgb/c.a*vT*mix(.72, 1.06, smoothstep(0., .75, vK)); float w = max(fwidth(c.a), .08); float al = clamp((c.a-.38)/w+.5, 0., 1.); if (al < .02) discard; gl_FragColor = vec4(haze(q, length(vP-cameraPosition)), al); }"}),st=new Kt(R,Q);return st.frustumCulled=!1,st.layers.set(k),st};return m.add(B(f.filter(N=>N[7]>=o),bf)),m.add(B(f,nn)),m.userData={near:u.reduce((N,k)=>N+k.length,0),far:f.length,rt:x},m}function wm(i,t=!1){let e=[-1.05,-.72,-.46,-.26,-.1,.04,.2,.4,.65,.95,1.4],n=Math.round(pi/(t?.4:.22)),s=e.length,r=new Float32Array((n+1)*s*2*3),a=new Float32Array((n+1)*s*2*2),l=[];for(let u of[0,1])for(let f=0;f<=n;f++){let d=f/n*pi;for(let g=0;g<s;g++){let v=e[g],p=(u?1:-1)*(4.6+.45+v),m=De(d,p),_=Mo(d,p),y=(u*(n+1)+f)*s+g,M=gi(m.x,m.z),E=ia(m.x,m.z);r[y*3]=m.x,r[y*3+1]=_+(_>.012?(pm(m.x*5,m.z*5)-.4)*.034+(pm(m.x*13,m.z*13)-.5)*.016:-.02)-(E>_?.12:0)+(g===0||g===s-1?-.03:0),r[y*3+2]=m.z,a[y*2]=.93}}for(let u of[0,1])for(let f=0;f<n;f++)for(let d=0;d<s-1;d++){let g=(u*(n+1)+f)*s+d,v=g+s;r[g*3+1]<-.015&&r[g*3+4]<-.015&&r[v*3+1]<-.015&&r[v*3+4]<-.015||(u?l.push(g,v,g+1,v,v+1,g+1):l.push(g,g+1,v,v,g+1,v+1))}let o=Mf(r,new Uint32Array(l),a),c=o.attributes.normal.array,h=0;for(let u=1;u<c.length;u+=3)h+=c[u];if(h<0){let u=o.index.array;for(let f=0;f<u.length;f+=3){let d=u[f];u[f]=u[f+1],u[f+1]=d}o.computeVertexNormals()}return la(new Kt(o,Mm(i)))}var{hash:Ef,noise:Tm,fbm:rw,rng:eh,smooth:aw,clamp:ow}=In;var wf=`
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
`,Tf=`
uniform sampler2D uGolge; uniform vec4 uCarA[4]; uniform vec4 uCarB[4]; uniform vec4 uCarC[4]; uniform int uCars;   // A: x,z,y\xFCkseklik,g\xFC\xE7  B: ileri x,z, teker lekesi  C: g\xF6vde yar\u0131 en ve boy, teker yar\u0131 iz ve dingil
float carShade(vec2 p){ float s = 1.; for (int i = 0; i < 4; i++){ if (i >= uCars) break; vec4 a = uCarA[i], b = uCarB[i], c = uCarC[i]; vec2 d = p-a.xy; if (dot(d, d) > 1.6) continue; vec2 l = vec2(dot(d, vec2(b.y, -b.x)), dot(d, b.xy)); float h = max(a.z, 0.); if (i == 0){ vec2 q = l/(vec2(.84, 1.04)*(1.+h*1.5)), k = smoothstep(.5, .40, abs(q)); float S = textureLod(uGolge, q+.5, clamp(log2(1.+h*34.), 0., 4.5)).r; s *= mix(1., .07+.93*mix(S, S*S, .55), k.x*k.y*a.w*exp(-h*1.7)); continue; } float so = .055+h*.55;
    vec2 q = abs(l)-c.xy; float e = length(max(q, 0.))+min(max(q.x, q.y), 0.); float k = 1.-smoothstep(-so*1.1, so*1.5, e); float r = .72*k; vec2 w = abs(l)-c.zw; float t = exp(-dot(w, w)/(b.z+h*.05)); r = max(r, t*.86); s *= 1.-r*a.w/(1.+h*5.); } return s; }`;function Cm(i,t){let e=new Wr([[-1400,-1400],[1400,-1400],[1400,1400],[-1400,1400]].map(l=>new bt(l[0],-l[1])));e.holes.push(new js(is.map(l=>new bt(l[0],-l[1]))));let n=new eo(e);n.rotateX(-Math.PI/2);let s=new ee({uniforms:{...t,tA:{value:i.A},tB:{value:i.B},tN:{value:i.N},tBed:{value:i.bed},tMap:{value:i.map},uMap:{value:new Xt(Ui.x0,Ui.z0,Ui.w,Ui.h)},uStart:{value:new Xt}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+wf+Tf+`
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
}`}),r=new Kt(n,s);r.frustumCulled=!1;let a=De(or);return s.uniforms.uStart.value.set(a.x,a.z,a.tx,a.tz),r}function Im(i,t){let e=Kc,n=new Qi(e[2]-e[0]+1,e[3]-e[1]+1);n.rotateX(-Math.PI/2),n.translate((e[0]+e[2])/2,En,(e[1]+e[3])/2);let s=new ee({uniforms:{...t,tN:{value:i.N},tB:{value:i.B},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new Xt(0,0,-99,0))}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+wf+Tf+Pm+"varying vec3 vP; void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 c = water(vP, Vv/dist, dist); gl_FragColor = vec4(haze(c, dist), 1.); }"}),r=new Kt(n,s);return r.renderOrder=1,r}var Pm=`
uniform sampler2D tN, tB; uniform float uT; uniform vec4 uRing[6];
vec2 waves(vec2 p){ vec2 a = texture2D(tN, p*.21+uT*vec2(.013,.007)).rg+texture2D(tN, p*.34-uT*vec2(.009,.015)).rg-1.; vec2 b = texture2D(tN, p*1.3+uT*vec2(-.03,.024)).rg-.5; vec2 s = a*.030+b*.018;
  for (int i = 0; i < 6; i++){ vec4 r = uRing[i]; float t = uT-r.z; if (t < 0. || t > 3.5) continue; vec2 d = p-r.xy; float l = length(d)+1e-3, e = l-t*1.15; s += d/l*sin(e*22.)*exp(-e*e*9.)*r.w*exp(-t*1.1)*.22; } return s; }
vec3 water(vec3 p, vec3 V, float dist){ vec2 s = waves(p.xz); vec3 n = normalize(vec3(-s.x, 1., -s.y)); float ct = max(dot(n, V), .02); float F = .022+.978*pow(1.-ct, 5.); vec3 R = mirror(p, s, .010, V, dist); float c = texture2D(tB, p.xz*.09).r; vec3 body = mix(vec3(.0042,.0165,.0210), vec3(.010,.036,.042), c); return body*(1.-F)+R*F*mix(.72, 1., carShade(p.xz)); }`;function Lm(i,t){let e=[],n=[],s=[],r=[],a=qn.length;qn.forEach((g,v)=>{let p=g.P,m=p.length,_=e.length/3,y=0;for(let b=0;b<m;b++){let I=p[b],A=p[(b+1)%m];y+=I[0]*A[1]-A[0]*I[1]}let M=y>0?p.slice().reverse():p,E=[];for(let b=0;b<m;b++){let I=M[b],A=M[(b+1)%m],C=Math.hypot(A[0]-I[0],A[1]-I[1]),L=Math.max(1,Math.round(C/.13));for(let D=0;D<L;D++){let U=D/L,z=I[0]+(A[0]-I[0])*U,B=I[1]+(A[1]-I[1])*U,N=D?(Ef(v*97+b*13,D)-.75)*.05:-.012,k=(A[1]-I[1])/C,R=-(A[0]-I[0])/C;E.push([z+k*N*-1,B+R*N*-1])}}let S=E.length,x=(b,I,A,C,L)=>{for(let D=0;D<S;D++){let U=E[D],z=Math.hypot(U[0],U[1]),B=Math.max(.2,1-A/z)*b;e.push(U[0]*B,I-(L===1?Ef(v*31+D,5)*.006:0),U[1]*B),n.push(U[0]/z*C[0],C[1],U[1]/z*C[0]),s.push(v,L)}};e.push(0,0,0),n.push(0,1,0),s.push(v,0),x(1,0,.1,[0,1],0),x(1,-.001,.032,[.12,.99],.35),x(1,-.011,.006,[.75,.66],1),x(1,-.03,0,[1,.1],1),x(.965,-sf,0,[.9,-.4],1);for(let b=0;b<S;b++){let I=(b+1)%S;r.push(_,_+1+I,_+1+b);for(let A=0;A<4;A++){let C=_+1+A*S,L=C+S;r.push(C+b,C+I,L+b,L+b,C+I,L+I)}}});let l=new _e;l.setAttribute("position",new Ht(new Float32Array(e),3)),l.setAttribute("normal",new Ht(new Float32Array(n),3)),l.setAttribute("a",new Ht(new Float32Array(s),2)),l.setIndex(new Ht(new Uint32Array(r),1));let o=new Float32Array(a*2*4),c=new Qn(o,2,a,Rn,An);c.minFilter=c.magFilter=Se,c.needsUpdate=!0;let h=g=>new ee({side:Te,uniforms:{...t,tN:{value:i.N},tB:{value:i.B},tS:{value:c},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new Xt(0,0,-99,0))}},vertexShader:"attribute vec2 a; uniform sampler2D tS; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; void main(){ int i = int(a.x+.5); vec4 s = texelFetch(tS, ivec2(0, i), 0), c = texelFetch(tS, ivec2(1, i), 0); vec3 p = position; vec3 w = vec3(c.x+p.x, s.x+p.y+s.y*p.x+s.z*p.z, c.y+p.z); vP = w; vN = normalize(normal+vec3(-s.y, 0., -s.z)*normal.y); vL = p; vE = a.y; vI = a.x; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }",fragmentShader:Oe+(g?`#define YANSIMA
uniform sampler2D tN, tB;
`:wf+Tf+Pm)+`varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; uniform mat4 viewMatrix2, projMatrix2;
void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 V = Vv/dist, n = normalize(vN); vec2 q = vL.xz+vec2(vI*1.37, vI*.71); vec3 b = texture2D(tB, q*.42).rgb, b2 = texture2D(tB, q*1.9).rgb; vec3 h = texture2D(tN, q*1.1).rgb; float r = fract(vI*.6180339);
  float dust = smoothstep(.36, .62, b.r+(r-.5)*.34+(b2.g-.5)*.22); vec3 fr = vec3(.40,.465,.51)*(.72+.6*b2.g)+b2.b*.25, sn = vec3(.86,.875,.90)*(.93+.12*h.b); vec3 top = mix(fr, sn, dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.38*(1.-vE));
  float wet = smoothstep(.018, -.002, vP.y-(${En.toFixed(3)})); vec3 side = mix(vec3(.24,.42,.47), vec3(.50,.66,.70), smoothstep(-.06, -.006, vL.y))*(.75+.5*b2.r); vec3 alb = mix(top, side, smoothstep(.45, .95, vE)); alb = mix(alb, alb*vec3(.42,.52,.56), wet*.85);
  vec3 c = alb*amb(nn); c += vec3(.010,.034,.040)*smoothstep(.4, 1., vE);
#ifdef YANSIMA
  if (vP.y < ${En.toFixed(3)}) discard; gl_FragColor = vec4(haze(c, dist), 1.);
#else
  c *= mix(.30, 1., carShade(vP.xz)); float ct = max(dot(n, V), .02); float F = fresnel(ct, mix(.55, .12, wet))*mix(1.-dust*.9, 1., wet)*(1.-.6*smoothstep(.4, 1., vE)); c = mix(c, mirror(vP, (h.rg-.5)*.05, mix(.10, .02, wet), V, dist), F);
  gl_FragDepth = gl_FragCoord.z; float wy = ${En.toFixed(3)};
  if (vP.y < wy){ float k = (cameraPosition.y-wy)/max(cameraPosition.y-vP.y, 1e-4); vec3 pw = cameraPosition+(vP-cameraPosition)*k; float path = length(vP-pw); vec3 W = water(pw, V, dist); vec2 s = waves(pw.xz); float cw = max(dot(normalize(vec3(-s.x, 1., -s.y)), V), .02), Fw = .022+.978*pow(1.-cw, 5.); vec3 inn = c*exp(-path*vec3(9., 4.2, 3.6)); c = W+inn*(1.-Fw); vec4 cp = projectionMatrix*viewMatrix*vec4(mix(pw, cameraPosition, .0006), 1.); gl_FragDepth = cp.z/cp.w*.5+.5; }
  gl_FragColor = vec4(haze(c, dist), 1.);
#endif
}`.replace("uniform mat4 viewMatrix2, projMatrix2;","uniform mat4 projectionMatrix;")}),u=new Qe,f=new Kt(l,h(!1)),d=new Kt(l,h(!0));return f.renderOrder=2,f.layers.set(bf),d.layers.set(nn),f.frustumCulled=d.frustumCulled=!1,u.add(f,d),u.userData.update=(g,v,p)=>{for(let m=0;m<a;m++){let _=g[m],y=qn[m],M=m*8;o[M]=_.y,o[M+1]=_.sx,o[M+2]=_.sz,o[M+3]=_.sink,o[M+4]=y.x+_.dx,o[M+5]=y.z+_.dz}c.needsUpdate=!0,f.material.uniforms.uT.value=v,p&&(f.material.uniforms.uRing.value=p)},u}function Dm(){let i=is,t=[],e=[],n=[],s=i.length,r=0;for(let c=0;c<s;c++){let h=i[c],u=i[(c+1)%s];r+=h[0]*u[1]-u[0]*h[1]}for(let c=0;c<=s;c++){let h=i[c%s],u=i[(c+1)%s],f=i[(c+s-1)%s],d=u[1]-f[1],g=-(u[0]-f[0]),v=Math.hypot(d,g)*Math.sign(r);d/=v,g/=v;for(let[p,m]of[[.001,.05],[-.006,0],[-.05,0],[-.22,.02]])t.push(h[0]+d*m,p,h[1]+g*m),e.push(-d,p>0?1.5:.15,-g)}for(let c=0;c<s;c++)for(let h=0;h<3;h++){let u=c*4+h,f=u+4;n.push(u,f,u+1,u+1,f,f+1)}let a=new _e;a.setAttribute("position",new Ht(new Float32Array(t),3)),a.setAttribute("normal",new Ht(new Float32Array(e),3)),a.setIndex(n);let l=new ee({side:Te,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Oe+"varying vec3 vP; varying vec3 vN; void main(){ float k = smoothstep(-.10, .0, vP.y); vec3 a = mix(vec3(.10,.26,.30), vec3(.52,.66,.70), k)*(.8+.4*h12(floor(vP.xz*22.))); vec3 c = a*amb(normalize(vN)); gl_FragColor = vec4(haze(c, length(vP-cameraPosition)), 1.); }"}),o=new Kt(a,l);return o.layers.enable(nn),o}var Am=`
uniform sampler2D tB, tN; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK;
vec3 block(vec3 p, vec3 l, vec3 n, float k, vec3 V, float ao){ vec3 b = texture2D(tB, l.xz*.9+l.y*.6+k*3.1).rgb, h = texture2D(tN, l.xz*1.6+l.y*1.1+k).rgb; vec3 nn = normalize(n+(h.rgb-.5)*vec3(.5,.2,.5)); float up = smoothstep(.45, .85, nn.y+(b.r-.5)*.8);
  vec3 ice = mix(vec3(.15,.33,.38), vec3(.46,.62,.68), smoothstep(.35, .68, b.r))*(.8+.5*b.g); ice += b.b*.25; float fr = pow(1.-max(dot(nn, V), 0.), 3.); vec3 c = mix(ice, vec3(.86,.875,.90)*(.93+.1*h.b), up)*amb(nn)*ao; c += (1.-up)*vec3(.006,.030,.036); c = mix(c, amb(reflect(-V, nn))*1.05, fr*.42*(1.-up*.8)); return c; }`;function Nm(i){let t=new Qe,e={tB:{value:i.B},tN:{value:i.N},uMirror:rs},n=new ee({side:Te,uniforms:e,vertexShader:"attribute float e; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; varying float vE; void main(){ vP = position; vN = normal; vL = position; vK = 0.; vE = e; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Oe+Am+`uniform float uMirror; varying float vE; void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d, n = normalize(vN); if (n.y < 0.) n = -n; vec3 c;
      if (vE > .5){ vec3 b = texture2D(tB, vP.xz*.42).rgb, b2 = texture2D(tB, vP.xz*1.9).rgb, h = texture2D(tN, vP.xz*.9).rgb; float s = texture2D(tB, vP.xz*.13+.2).r; float dust = smoothstep(.52, .66, s+(b.r-.5)*.6); vec3 fr = vec3(.36,.43,.47)*(.62+.8*b2.g)+b2.b*.3; vec3 a = mix(fr, vec3(.86,.875,.90), dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.35); c = a*amb(nn); float F = .02+.42*pow(1.-max(dot(n, V), 0.), 4.); c = mix(c, skyCol(reflect(-V, n))*.62, F*(1.-dust)); }
      else c = block(vP, vP, n, 0., V, mix(.5, 1., smoothstep(-.02, .22, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }`}),s=d=>{let p=[],m=[],_=[],y=d.ramp||d.w,M=d.len,E=(N,k)=>{let R=Tm(N*6+d.s,k*5)-.5;return S(d.s-M+N,d.d+k)},S=(N,k)=>De(N,k),x=(N,k)=>(Tm(N*3.1+k,k*7.7)-.5)*.22,b=[],I=[];for(let N=0;N<=22;N++)for(let k=0;k<=22;k++){let R=k/22,F=N/22-.5,W=R*M,Q=F*y*.985;k===22&&(W+=x(F*5,1)*.5-.02),N===0&&(Q+=Math.abs(x(R*6,3))*.5),N===22&&(Q-=Math.abs(x(R*6,5))*.5);let st=ea(d.s-M+Math.min(W,M-.002),d.d+Q),X=st?st.h:0,rt=S(d.s-M+W,d.d+Q);p.push(rt.x,X+.002,rt.z),m.push(1)}for(let N=0;N<22;N++)for(let k=0;k<22;k++){let R=N*23+k,F=R+22+1;_.push(R,R+1,F,F,R+1,F+1)}let A=[];for(let N=0;N<=22;N++)A.push(N);for(let N=1;N<=22;N++)A.push(N*23+22);for(let N=21;N>=0;N--)A.push(506+N);for(let N=21;N>0;N--)A.push(N*23);let C=p.length/3,L=[0,0];for(let N of A)L[0]+=p[N*3]/A.length,L[1]+=p[N*3+2]/A.length;for(let N of A){let k=p[N*3],R=p[N*3+1],F=p[N*3+2];p.push(k,R,F,L[0]+(k-L[0])*.985,Math.max(-.02,R-.1-.03*Ef(N,2)),L[1]+(F-L[1])*.985,L[0]+(k-L[0])*.9,-.02,L[1]+(F-L[1])*.9),m.push(0,0,0)}let D=A.length;for(let N=0;N<D;N++){let k=C+N*3,R=C+(N+1)%D*3;_.push(k,k+1,R,R,k+1,R+1,k+1,k+2,R+1,R+1,k+2,R+2)}let U=new _e;if(U.setAttribute("position",new Ht(new Float32Array(p),3)),U.setAttribute("e",new Ht(new Float32Array(m),1)),U.setIndex(_),U.computeVertexNormals(),U.attributes.normal.array[370]<0){let N=U.index.array;for(let k=0;k<N.length;k+=3){let R=N[k];N[k]=N[k+1],N[k+1]=R}U.computeVertexNormals()}let B=new Kt(U,n);B.layers.enable(nn),t.add(B)};s(We),s(pn);let r=[1,2,3].map(d=>{let g=eh(d*17),v=[];for(let p=0;p<9;p++)v.push(new H((g()-.5)*1.1,(g()-.5)*.62,(g()-.5)*.95));for(let[p,m,_]of[[-.5,-.3,-.42],[.5,-.3,-.42],[.5,-.3,.42],[-.5,-.3,.42],[-.46,.3,-.4],[.44,.27,-.38],[.48,.3,.36],[-.42,.24,.4]])v.push(new H(p+(g()-.5)*.22,m+(g()-.5)*.1,_+(g()-.5)*.22));return z1(v)}),a=r.map(()=>[]),l=eh(23),o=(d,g,v,p,m=.6)=>{let _=De(d,g);a[Math.floor(l()*3)].push([_.x,v,_.z,p*(.7+.6*l()),p*(.55+.5*l()),p*(.7+.6*l()),(l()-.5)*m*2,l()*6.283,(l()-.5)*m*2])};for(let d=0;d<330;d++){let g=(l()-.5)*9,v=We.s+(l()-.5)*.95-.35-.3*Math.sin(g*1.7),p=ea(v,g);p&&p.k===2&&p.h>.02&&o(v,g,p.h*(.35+.55*l()),.09+.17*l()**2)}for(let d of[We,pn]){let g=d.ramp||d.w,v=d===We?.36:.2;for(let p=0;p<(d===We?95:46);p++){let m=d.d+(l()-.5)*g*.98;o(d.s+.08+.42*l()**1.5,m,.02+v*.42*l(),.08+v*.42*l())}for(let p=0;p<34;p++){let m=l()*d.len,_=l()<.5?-1:1;o(d.s-d.len+m,d.d+_*(g/2+.02+.14*l()),.01+.1*m*l(),.05+.05*m)}}for(let d=0;d<60;d++){let g=We.s+(l()-.5)*5,v=(l()-.5)*9.4;o(g,v,.008,.02+.035*l(),1.5)}let c=new ee({uniforms:e,vertexShader:"varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*(normal/vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); vL = position; vK = fract(instanceMatrix[3].x*7.31); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:Oe+Am+"void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d; vec3 c = block(vP, vL*.35, normalize(vN), vK, V, mix(.50, 1., smoothstep(-.02, .20, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }"}),h=new ae,u=new cn,f=new jn;return a.forEach((d,g)=>{let v=new bs(r[g],c,d.length);d.forEach((p,m)=>{f.set(p[6],p[7],p[8]),u.setFromEuler(f),h.compose(new H(p[0],p[1],p[2]),u,new H(p[3],p[4],p[5])),v.setMatrixAt(m,h)}),v.frustumCulled=!1,v.layers.enable(nn),t.add(v)}),t}function z1(i){let t=i.length,e=[],n=new H,s=new H,r=new H;for(let l=0;l<t;l++)for(let o=0;o<t;o++)for(let c=0;c<t;c++){if(l===o||o===c||l===c||l>o||l>c||(n.subVectors(i[o],i[l]),s.subVectors(i[c],i[l]),r.crossVectors(n,s),r.lengthSq()<1e-8))continue;let h=!0;for(let u=0;u<t&&h;u++)u!==l&&u!==o&&u!==c&&n.subVectors(i[u],i[l]).dot(r)>1e-7&&(h=!1);h&&e.push(i[l].x,i[l].y,i[l].z,i[o].x,i[o].y,i[o].z,i[c].x,i[c].y,i[c].z)}let a=new _e;return a.setAttribute("position",new Ht(new Float32Array(e),3)),a.computeVertexNormals(),a}function Um(i){let t=eh(91),e=Kc,n=[];for(let h=0;h<2600&&n.length<420;h++){let u=e[0]+t()*(e[2]-e[0]),f=e[1]+t()*(e[3]-e[1]);!ni(u,f)||na(u,f)>=0||n.push([u,f,.018+.05*t()**2,t()*6.28,t()])}let s=new $s(1,.92,.5,6,1),r=new Float32Array(n.length*4),a=new Float32Array(n.length);n.forEach((h,u)=>{r.set([h[0],h[1],h[2],h[3]],u*4),a[u]=h[4]});let l=new di;l.index=s.index,l.setAttribute("position",s.attributes.position),l.setAttribute("normal",s.attributes.normal),l.setAttribute("a",new hn(r,4)),l.setAttribute("c",new hn(a,1)),l.instanceCount=n.length;let o=new ee({uniforms:{uT:{value:0}},vertexShader:`attribute vec4 a; attribute float c; uniform float uT; varying vec3 vP; varying vec3 vN; varying float vC; void main(){ float s = sin(a.w), k = cos(a.w); vec3 p = position*vec3(a.z*(1.+.5*c), a.z*.55, a.z); p.xz = mat2(k, s, -s, k)*p.xz; vec2 d = .02*vec2(sin(uT*.35+a.w*3.), cos(uT*.29+a.w*5.)); vec3 w = vec3(a.x+d.x, ${(En+.001).toFixed(3)}+p.y*.8+.0025*sin(uT*1.4+a.w*9.), a.y+d.y)+vec3(p.x, 0., p.z); vP = w; vN = normal; vC = c; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,fragmentShader:Oe+"varying vec3 vP; varying vec3 vN; varying float vC; void main(){ vec3 a = mix(vec3(.34,.47,.52), vec3(.80,.84,.88), vC); gl_FragColor = vec4(haze(a*amb(normalize(vN)), length(vP-cameraPosition)), 1.); }"}),c=new Kt(l,o);return c.frustumCulled=!1,c.renderOrder=2,c}function Fm(i=5200){let t=new Float32Array(i*4*3),e=new Float32Array(i*4*3),n=new Uint32Array(i*6);for(let u=0;u<i;u++){let f=u*4;n.set([f,f+2,f+1,f+1,f+2,f+3],u*6)}let s=new _e,r=new Ht(t,3),a=new Ht(e,3);r.setUsage(Jr),a.setUsage(Jr),s.setAttribute("position",r),s.setAttribute("u",a),s.setIndex(new Ht(n,1));let l=new ee({transparent:!0,depthWrite:!1,side:Te,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec3 u; varying vec3 vU; varying vec3 vP; void main(){ vU = u; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Oe+"varying vec3 vU; varying vec3 vP; void main(){ float x = vU.x; vec2 fw = vec2(max(fwidth(vU.x), .001), max(fwidth(vU.y), .001)); float a = 0., w = 0.; for (int i = 0; i < 7; i++){ float k = h12(vec2(float(i), 3.1)), c = (float(i)+.25+.5*k)/7.; float r = h12(vec2(floor(vU.y*9.+k*5.), float(i))); float l = 1.-smoothstep(.028+.02*k, .028+.02*k+fw.x, abs(x-c)); a += l*(.45+.75*r); } a = mix(a, .38, smoothstep(.10, .35, fw.x)); float e = smoothstep(0., .08, x)*smoothstep(1., .92, x); float d = length(vP-cameraPosition); a = clamp(a*e*vU.z, 0., .85); if (a < .01) discard; gl_FragColor = vec4(haze(vec3(.74,.80,.85)*AMB_UP, d), a); }"}),o=new Kt(s,l);o.frustumCulled=!1,o.renderOrder=1;let c=0,h={};return o.userData.add=(u,f,d,g,v,p,m,_)=>{let y=h[u];if(!y){h[u]={x:f,y:d,z:g,dx:v,dz:p,a:_,v:0};return}let M=Math.hypot(f-y.x,g-y.z);if(M<.055)return;if(M>.6){h[u]={x:f,y:d,z:g,dx:v,dz:p,a:_,v:0};return}let E=(f-y.x)/M,S=(g-y.z)/M,x=Math.abs(E*p-S*v),b=(m*(1-x)+.13*x)/2,I=c%i;c++;let A=y.v+M,C=y.px!==void 0?[y.px,y.pz]:[S,-E],L=[S,-E];t.set([y.x+C[0]*b,y.y,y.z+C[1]*b,y.x-C[0]*b,y.y,y.z-C[1]*b,f+L[0]*b,d,g+L[1]*b,f-L[0]*b,d,g-L[1]*b],I*12),e.set([0,y.v,y.a,1,y.v,y.a,0,A,_,1,A,_],I*12),r.addUpdateRange(I*12,12),a.addUpdateRange(I*12,12),r.needsUpdate=!0,a.needsUpdate=!0,h[u]={x:f,y:d,z:g,dx:v,dz:p,a:_,v:A,px:L[0],pz:L[1]}},o.userData.cut=u=>{delete h[u]},o.userData.clear=()=>{t.fill(0),e.fill(0),r.needsUpdate=a.needsUpdate=!0,c=0;for(let u in h)delete h[u]},o}function Om(){let i=[],t=[],e=[],n=eh(3),s=(u,f,d)=>{let g=De(u,f),v=i.length/3,p=.58+.1*n(),m=(n()-.5)*.05,_=(n()-.5)*.05,y=.009,M=g.tx,E=g.tz;for(let[I,A]of[[0,0],[p,1]])for(let[C,L]of[[y,0],[-y*.5,y*.87],[-y*.5,-y*.87]])i.push(g.x+C+m*A,I,g.z+L+_*A),t.push(.05,.05,.055);e.push(v,v+3,v+1,v+1,v+3,v+4,v+1,v+4,v+2,v+2,v+4,v+5,v+2,v+5,v,v,v+5,v+3);let S=i.length/3,x=g.x+m,b=g.z+_;i.push(x,p,b,x,p-.13,b,x-M*.22,p-.065,b-E*.22);for(let I=0;I<3;I++)t.push(...d);e.push(S,S+1,S+2)},r=We,a=[1.5,.34,.04],l=[1.5,.34,.04];for(let u of[-1,1]){s(r.s-r.len-.1,r.d+u*(r.ramp/2+.22),a),s(r.s-r.len-5,r.d+u*(r.ramp/2+.22),a),s(pn.s-pn.len-.1,pn.d+u*(pn.w/2+.2),a);for(let f of[-1.2,-9])s(Ee.s0+f,u*(Rm-.25),l);s(Ee.s1+1,u*(Rm-.25),l)}let o=new _e;o.setAttribute("position",new Ht(new Float32Array(i),3)),o.setAttribute("color",new Ht(new Float32Array(t),3)),o.setIndex(e);let c=new ee({side:Te,vertexColors:!0,vertexShader:"varying vec3 vC; varying vec3 vP; void main(){ vC = color; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:Oe+"varying vec3 vC; varying vec3 vP; void main(){ gl_FragColor = vec4(haze(vC*(AMB_UP*.6+AMB_SD*.5), length(vP-cameraPosition)), 1.); }"}),h=new Kt(o,c);return h.layers.enable(nn),h.frustumCulled=!1,h}var Rm=4.6;var{clamp:dw,hash:V1}=In;function G1(i=1/46,t=8){let{K:e,N:n,ds:s}=Un,r=c=>{let h=0;for(let u=-5;u<=5;u++)h+=e[((c+u)%n+n)%n];return h/11},a=0;for(let c=0;c<n;c++)if(Math.abs(r(c))<i*.5&&Math.abs(r(c+12))<i*.5){a=c;break}let l=[],o=null;for(let c=0;c<=n;c++){let h=(a+c)%n,u=r(h),f=Math.abs(u)>i;f&&o&&Math.sign(u)!==o.sign&&(l.push(o),o=null),f?(o||(o={a:c,b:c,sign:Math.sign(u),kmax:0,apex:c}),o.b=c,Math.abs(u)>o.kmax&&(o.kmax=Math.abs(u),o.apex=c)):o&&c-o.b>8&&(l.push(o),o=null)}return o&&l.push(o),l.filter(c=>(c.b-c.a)*s>=t).map(c=>({a:(a+c.a)%n*s,len:(c.b-c.a)*s,apex:(a+c.a)%n*s+(c.apex-c.a)*s,sign:c.sign,R:1/c.kmax}))}function Af(i){let t=0;for(let e of[-2.6,0,2.6]){let n=De(i,e),s=bo(n.x,n.z);Math.max(s[0],s[1])>.5&&t++}return t>=2}var Rf=(i,t)=>{let e=bo(i,t);return Math.max(e[0],e[1])>.42};function W1(){let i=[],t=[],e=[],n=[],s=[],c=(f,d,g,v,p,m,_)=>{let y=i.length/3;for(let[M,E]of[[f,0],[d,1],[g,2],[v,3]])i.push(...M),t.push(...p),n.push(m),e.push(..._?_[E]:[0,0]);s.push(y,y+1,y+2,y,y+2,y+3)},h=(f,d,g,v,p,m,_,y)=>{c([f,g,m],[d,g,m],[d,v,m],[f,v,m],[0,0,1],y?0:_,[[0,0],[1,0],[1,1],[0,1]]),c([d,g,p],[f,g,p],[f,v,p],[d,v,p],[0,0,-1],_),c([f,v,m],[d,v,m],[d,v,p],[f,v,p],[0,1,0],_,[[0,1],[1,1],[1,1],[0,1]]),c([f,g,p],[d,g,p],[d,g,m],[f,g,m],[0,-1,0],_),c([d,g,m],[d,g,p],[d,v,p],[d,v,m],[1,0,0],_),c([f,g,p],[f,g,m],[f,v,m],[f,v,p],[-1,0,0],_)};h(-.37,.37,.17,.17+.38,-.008,.008,1,!0);for(let f of[-1,1])h(f*.26-.01,f*.26+.01,-.1,.17+.38-.04,-.008-.02,-.008,2,!1);let u=new _e;return u.setAttribute("position",new xe(i,3)),u.setAttribute("normal",new xe(t,3)),u.setAttribute("uv",new xe(e,2)),u.setAttribute("k",new xe(n,1)),u.setIndex(s),u}function X1(){let i=new $s(.017,.02,.44,8,1).translate(0,.14,0),t=i.attributes.position.count;return i.setAttribute("k",new xe(new Float32Array(t).fill(3),1)),i}var q1=`attribute vec4 iA; attribute vec4 iB; attribute float k; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 p = position, n = normal; float ct = cos(iB.y), st = sin(iB.y); p.yz = vec2(p.y*ct+p.z*st, -p.y*st+p.z*ct); n.yz = vec2(n.y*ct+n.z*st, -n.y*st+n.z*ct);
  float c = cos(iA.w), s = sin(iA.w); vec3 w = vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c)+iA.xyz; vN = vec3(n.x*c+n.z*s, n.y, -n.x*s+n.z*c); vP = w; vU = uv; vK = k; vB = iB; vY = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,Y1=Oe+`uniform float uMirror; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; float d = length(vP-cameraPosition); vec3 alb; const vec3 OR = vec3(1.42,.33,.045), WH = vec3(1.02,1.03,1.05);
  if (vK < .5){ vec2 q = vec2(vB.x > 0. ? vU.x : 1.-vU.x, vU.y-.5); float t = q.x*2.55+abs(q.y)*1.5+.18; float f = abs(fract(t)-.5), w = fwidth(t)*.9+.004; float ch = smoothstep(.25-w, .25+w, f);
    alb = mix(OR, WH, ch); vec2 e = min(vU, 1.-vU)*vec2(.58, .31); float fr = 1.-smoothstep(.010, .016, min(e.x, e.y)); alb = mix(alb, WH, fr); alb *= .93+.10*h12(floor(vU*vec2(46., 25.))+vB.z*7.);
    alb = mix(alb, vec3(.92,.94,.97), smoothstep(.93-.05*h12(vec2(floor(vU.x*30.), vB.z)), .985, vU.y)*.9); }               // \xFCst kenarda kar
  else if (vK < 1.5) alb = mix(vec3(.30,.26,.21), vec3(.92,.94,.97), smoothstep(.5, .9, n.y));
  else if (vK < 2.5) alb = vec3(.16,.14,.12);
  else { alb = mix(OR, WH, step(.245, vY)*step(vY, .305)); alb = mix(alb, vec3(.92,.94,.97), smoothstep(.345, .36, vY)); }
  float ao = mix(.62, 1., smoothstep(-.02, .22, vP.y)); gl_FragColor = vec4(haze(alb*amb(n)*ao, d), 1.); }`;function Bm(){let i=G1(),t=[],e=[],n=(l,o)=>V1(l*7+3,o);i.forEach((l,o)=>{let c=-l.sign,h=l.R<17?3.5:4.6,u=l.a-9,f=l.apex+Math.max(4,(l.a+l.len-l.apex)*.45),d=0;for(let g=u;g<=f;g+=h,d++){if(!Af(g))continue;let v=c*(4.6+1.22),p=De(g,v);if(!Rf(p.x,p.z))continue;let m=-p.tx*.8+-c*-p.tz*.6,_=-p.tz*.8+-c*p.tx*.6;t.push([p.x,Ls(p.x,p.z),p.z,Math.atan2(m,_)+(n(o,d)-.5)*.16,l.sign,-.07-.08*n(d,o+9),n(o+31,d),0])}l.s0=u,l.s1=f;for(let g=l.apex-6;g<=l.apex+6.01;g+=3){if(!Af(g))continue;let v=l.sign*(4.6+.42),p=De(g,v);Rf(p.x,p.z)&&e.push([p.x,Ls(p.x,p.z),p.z,n(o,g)*6.28,0,(n(g,o)-.5)*.14,n(o+5,g),0])}});for(let l=4;l<pi;l+=9)if(!(!Af(l)||i.some(o=>Ae(l,o.s0-6)>0&&Ae(l,o.s1+6)<0)||Ae(l,Ee.s0-10)>0&&Ae(l,Ee.s1+6)<0||Math.abs(Ae(l,or))<5))for(let o of[-1,1]){let c=De(l,o*(4.6+.42));Rf(c.x,c.z)&&e.push([c.x,Ls(c.x,c.z),c.z,n(l,o+3)*6.28,0,(n(o+5,l)-.5)*.12,n(l,o+7),0])}let s=new Qe,r=new ee({side:Te,uniforms:{uMirror:rs},vertexShader:q1,fragmentShader:Y1}),a=(l,o)=>{if(!o.length)return;let c=new di;c.index=l.index;for(let d in l.attributes)c.setAttribute(d,l.attributes[d]);let h=new Float32Array(o.length*4),u=new Float32Array(o.length*4);o.forEach((d,g)=>{h.set(d.slice(0,4),g*4),u.set(d.slice(4,8),g*4)}),c.setAttribute("iA",new hn(h,4)),c.setAttribute("iB",new hn(u,4)),c.instanceCount=o.length;let f=new Kt(c,r);f.frustumCulled=!1,f.layers.enable(nn),s.add(f)};return a(W1(),t),a(X1(),e),s.userData={corners:i,boards:t.length,posts:e.length},s}var Be={BOYA:0,SIYAH:1,PSIYAH:2,LASTIK:3,CELIK:4,ALU:5,EKIRMIZI:6,EMAVI:7,EALTIN:8,GRI:9,CAM:10,CAMS:11,LENS:12,LED:13,STOP:14,SINYAL:15,JANT:16,VURGU:17,YAYT:18,KROM:19,KARBON:20,PIRINC:21,KIRMIZI:22,KABLO:23,ETIKET:24,KUMAS:25,TURUNCU:26,SARI:27,AHSAP:28,ICMAT:29,KASK:30,YESIL:31,HARF:32,ZIMPARA:33,MAVIP:34},fr=[[.6,.1,.03,.42,0,1],[.021,.0215,.0235,.5,0,0],[.01,.0105,.012,.2,0,.6],[.03,.03,.0315,.74,0,0],[.46,.455,.45,.3,1,0],[.76,.77,.79,.26,1,0],[.78,.04,.026,.24,1,.2],[.02,.115,.56,.24,1,.2],[1,.44,.058,.24,1,.2],[.115,.12,.13,.36,1,0],[.0045,.006,.008,.06,0,1],[.02,.03,.035,.04,0,1],[.55,.57,.6,.1,0,1],[.95,.95,.92,.2,0,.5],[.36,.008,.006,.12,0,1],[.8,.22,.01,.12,0,1],[.76,.765,.76,.36,0,.35],[.8,.8,.76,.36,0,.6],[.7,.7,.7,.3,0,.7],[.86,.87,.88,.05,1,0],[.017,.0175,.019,.34,0,1],[.74,.52,.22,.28,1,0],[.52,.018,.014,.45,0,.15],[.012,.012,.013,.42,0,.2],[.5,.5,.5,.34,0,.5],[.03,.031,.035,.92,0,0],[.78,.17,.015,.5,0,.1],[.82,.5,.02,.48,0,.1],[.3,.165,.07,.62,0,.1],[.013,.0135,.015,.85,0,0],[.8,.8,.78,.25,0,1],[.045,.2,.06,.5,0,.1],[.56,.56,.54,.62,0,0],[.03,.031,.034,.88,0,0],[.02,.16,.55,.48,0,.1]];var km=i=>{let t=String(+(+i).toFixed(4));return/[.e]/.test(t)?t:t+"."},K1=`
attribute vec2 nr; attribute vec4 tt; attribute vec4 gm;
uniform vec3 uA0, uG, uB0; uniform mat3 uA1, uB1; uniform vec4 uTk; uniform sampler2D uYuva; uniform float uYuvaK;
varying vec3 vP, vN, vL, vLi; varying vec2 vUv; varying float vA; flat varying int vM; flat varying int vE;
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
}`,Z1=Oe+`
uniform samplerCube uEnv; uniform sampler2D uBoya, uKab, uParca, uGolge; uniform vec3 uAcc, uG; uniform float uBrake, uSnow, uMirror, uYer; uniform vec4 uAr; uniform vec4 uTk;
varying vec3 vP, vN, vL, vLi; varying vec2 vUv; varying float vA; flat varying int vM; flat varying int vE; uniform vec4 uLas; uniform vec3 uEks; uniform vec2 uKarY; uniform float uHiz;
#ifdef TEKER
varying vec3 vRd;
#endif
const vec4 MA[${fr.length}] = vec4[${fr.length}](${fr.map(i=>`vec4(${i.slice(0,4).map(km)})`).join(",")});
const vec2 MB[${fr.length}] = vec2[${fr.length}](${fr.map(i=>`vec2(${i.slice(4,6).map(km)})`).join(",")});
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
  vec3 V = normalize(cameraPosition-vP), n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; vec3 l = vL*1000.; int m = vM;
  vec4 a = MA[m]; vec2 b = MB[m]; vec3 alb = a.rgb; float ro = a.a, me = b.x, co = b.y, cr = .035, ao = vA; vec3 em = vec3(0.), nc = n, nv0 = n;
  float fw = length(fwidth(vP))*1000.;                                        // bir pikselin mm kar\u015F\u0131l\u0131\u011F\u0131: ince doku uzakta s\xF6ner
  if (m == ${Be.BOYA} || m == ${Be.CAM}){ vec4 t = texture2D(uBoya, vUv);
#ifdef KABARTI
    if (m == ${Be.BOYA}){ vec2 dx = dFdx(vUv), dy = dFdy(vUv); float h0 = texture2D(uKab, vUv).r, hx = texture2D(uKab, vUv+dx).r-h0, hy = texture2D(uKab, vUv+dy).r-h0; vec3 sx = dFdx(vP), sy = dFdy(vP), r1 = cross(sy, n), r2 = cross(n, sx); float D = dot(sx, r1); n = normalize(abs(D)*n-sign(D)*(hx*r1+hy*r2)*.00115); }
#endif
 if (m == ${Be.BOYA}){ alb = t.rgb*t.rgb; ro = mix(.40, .55, t.a); co = mix(1., .25, t.a); cr = .02+.05*gur(l*.045)*gur(l*.13); float w = smoothstep(6., 1.5, fw)*.016; vec3 q = l*.055; nv0 = n; nc = normalize(n+w*(vec3(gur(q), gur(q+31.), gur(q+67.))-.5)); } }   // vakumla \xE7ekilmi\u015F kabuk: yans\u0131ma hafif\xE7e dalgalan\u0131r
  else if (m == ${Be.ETIKET}){ vec4 t = texture2D(uParca, vUv); alb = t.rgb*t.rgb; }
  else if (m == ${Be.VURGU}) alb = uAcc;
  else if (m == ${Be.SIYAH}){ float q = gur(l*.55)-.5; ro += q*.16*smoothstep(3., .6, fw)+.05*(gur(l*.07)-.5); alb *= .88+.35*gur(l*.09); }
  else if (m == ${Be.LASTIK}){ alb *= .75+.6*gur(l*.12); ro += .08*(gur(l*.4)-.5); }
  else if (m == ${Be.KARBON}){ vec3 an = abs(vN); vec2 q = l.xy; vec2 c = floor(q/2.4); float k = mod(c.x+c.y*1., 4.) < 2. ? 1. : -1.; float s = smoothstep(2.2, .5, fw); alb *= 1.+.75*k*s; n = normalize(n+(k > 0. ? vec3(.10,0,0) : vec3(0,.10,0))*s); }
  else if (m == ${Be.STOP}) em = alb*(.25+uBrake*4.2);
  else if (m == ${Be.LED}) em = vec3(2.3,2.4,2.35);
  vec3 Li = vLi;
#ifdef TEKER
  // d\xF6n\xFC\u015F bulan\u0131kl\u0131\u011F\u0131: h\u0131zl\u0131 d\xF6nen teker \xE7evresel ayr\u0131nt\u0131s\u0131n\u0131 yitirir, yaln\u0131z yar\u0131\xE7apa ve ene ba\u011Fl\u0131 g\xF6r\xFCn\xFCr
  float rr = length(vL.yz)*1000.; { vec3 rd = normalize(vRd), tg = cross(uEks, rd); n = normalize(n-tg*dot(n, tg)*uHiz); nc = n; float lu = max(ao, .05); float dis = smoothstep(uLas.x-uLas.y*1.3, uLas.x-uLas.y*.9, rr); float or_ = mix(lu, .60, uHiz*dis); Li *= or_/lu; ao = or_; if (m == ${Be.HARF}) alb = mix(alb, vec3(.055), min(uHiz*1.08, 1.)); }
#endif
  if (uMirror > .5){      // buzdaki yans\u0131ma: ince ayr\u0131nt\u0131 yok, yaln\u0131z ortalama renk
#ifdef TEKER
    if (m == ${Be.LASTIK}) alb = mix(alb, vec3(.60,.63,.67), .10+.25*uSnow);
#endif
  } else { // kar: tekerin di\u015Fleri aras\u0131na s\u0131k\u0131\u015F\u0131r, g\xF6vdenin alt\u0131na ve arkas\u0131na serpilir
    vec3 kp = l; float kar = 0., q = gur(kp*.055)*.46+gur(kp*.17)*.33+gur(kp*.55)*.21; vec3 kn = n;
#ifdef TEKER
    if (m == ${Be.LASTIK} || m == ${Be.HARF} || m == ${Be.CELIK}){ float ol = 1.-smoothstep(uLas.x-uLas.y*.95, uLas.x-uLas.y*.12, rr), sr = smoothstep(uLas.x-uLas.y*2.6, uLas.x-uLas.y*1.05, rr); float s = mix(.10*ol+.03, .40*ol+.06, sr); float o = smoothstep(.84, 1.06, q*.80+s+uSnow*.50), sb = mix(.09, .24, sr); kar = mix(o, smoothstep(.40, 1.05, sb+uSnow*.62)*.50, min(uHiz*1.08, 1.)); }
    else { float s = smoothstep(uLas.z*.55, uLas.z, rr)*.10+.10*(1.-ao); kar = smoothstep(.86, 1.10, q*.75+s+uSnow*.40)*.85; kar = mix(kar, .12*uSnow, uHiz); }
#else
    { float al = 1.-smoothstep(uKarY.x, uKarY.y, l.y), ar = max(-dot(n, vec3(uAr.z, 0., uAr.w)), 0.), us = smoothstep(.55, .95, n.y);
#ifndef GOVDE
      al = .72; ar = .3;
#endif
      float s = al*(.30+.30*ar)+us*.07*(1.-al); kar = smoothstep(.80, 1.12, q*.80+s*(.55+.45*uSnow)+uSnow*.27)*(.55+.40*al); if (m == ${Be.LED} || m == ${Be.STOP} || m == ${Be.LENS} || m == ${Be.SINYAL}) kar *= .35; if (m == ${Be.ICMAT}) kar *= .5; }
#endif
    if (kar > .004){ float e = gur(kp*.9)*.5+gur(kp*2.1)*.5; alb = mix(alb, vec3(.70,.735,.78)*(.82+.30*e), kar); ro = mix(ro, .78, kar); me *= 1.-kar; co *= 1.-kar; em *= 1.-.6*kar; n = normalize(n+(vec3(gur(kp*.8+9.), gur(kp*.8+27.), gur(kp*.8+51.))-.5)*.5*kar*smoothstep(2.5, .6, fw)); }
  }
  float nv = max(dot(n, V), .02), nvc = max(dot(nc, V), .02); vec3 R = reflect(-V, n), Rc = reflect(-V, nc);
  vec3 F0 = mix(vec3(m == ${Be.BOYA} ? .004 : .04), alb, me), dif = alb*(1.-me)*Li*(1.+.35*alb*(1.-ao)); vec2 E = brdf(ro, nv); float so = clamp(pow(nv+ao, exp2(-16.*ro-1.))-1.+ao, 0., 1.); so = mix(so, 1., .06);
  vec3 c = dif+cevre(vP, R, ro)*(F0*E.x+E.y)*so;
  if (co > 0.){ float f0 = m == ${Be.BOYA} ? .058 : .045, Fc = (f0+(1.-f0)*pow(1.-nvc, 5.))*co, sc = clamp(pow(nvc+ao, exp2(-16.*cr-1.))-1.+ao, 0., 1.); c = c*(1.-Fc)+cevre(vP, Rc, cr)*Fc*mix(sc, 1., .08); }
  c += em;
#ifdef CAMLI
  // saydam cam: yans\u0131ma + kenardan i\xE7eri y\xFCr\xFCyen k\u0131ra\u011F\u0131; kalan\u0131 arkas\u0131n\u0131 g\xF6sterir
  { float Fg = .075+.925*pow(1.-nvc, 5.), k = 1.-vUv.x, d = gur(l*.16)*.55+gur(l*.5)*.3+gur(l*1.3)*.15, b = smoothstep(.70, 1.18, k*(.62+uSnow*.35)+d*.60)*smoothstep(.0, .25, k); vec3 kr = vec3(.72,.76,.82)*vLi*(.55+.6*d); b *= .82; c = cevre(vP, Rc, .03)*Fg*mix(1., .15, b)+kr*b; gl_FragColor = vec4(c, clamp(Fg+b+.13, 0., 1.)); return; }
#endif
  gl_FragColor = vec4(haze(c, length(cameraPosition-vP)), 1.);
}`,zm=i=>i>>1^-(i&1);function J1(i){let t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=t.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),s=4+e,r={};for(let a in n.p){let{o:l,v:o,f:c,s:h,n:u}=n.p[a],f=s+l,d=(C,L)=>{let D=new L(o*C);for(let U=0;U<C;U++){let z=0,B=f+U*2*o,N=B+o;for(let k=0;k<o;k++)z=z+zm(i[B+k]|i[N+k]<<8)|0,D[k*C+U]=z}return f+=2*C*o,D},g=C=>{let L=new Uint8Array(o*C);for(let D=0;D<C;D++){let U=0;for(let z=0;z<o;z++)U=U+zm(i[f+D*o+z])&255,L[z*C+D]=U}return f+=C*o,L},v=d(3,Int16Array),p=d(2,Int16Array),m=d(2,Uint16Array),_=g(2),y=g(5),M=o<65536?new Uint16Array(c*3):new Uint32Array(c*3),E=0;for(let C=0;C<c*3;C++){let L=0,D=0,U;do U=i[f++],L|=(U&127)<<D,D+=7;while(U&128);M[C]=E-L,L||E++}let S=new Float32Array(o*3),x=new Uint8Array(o*4),b=new Uint8Array(o*4),I=h/32767;for(let C=0;C<o*3;C++)S[C]=v[C]*I;for(let C=0;C<o;C++){for(let L=0;L<4;L++)x[C*4+L]=y[C*5+L];b[C*4]=y[C*5+4],b[C*4+1]=_[C*2],b[C*4+2]=_[C*2+1]}let A=new _e;A.setAttribute("position",new Ht(S,3)),A.setAttribute("nr",new Ht(p,2,!0)),A.setAttribute("uv",new Ht(m,2,!0)),A.setAttribute("tt",new Ht(x,4,!0)),A.setAttribute("gm",new Ht(b,4,!1)),A.setIndex(new Ht(M,1)),r[a]=A}return{p:r,h:n,base:s}}async function $1(i){return i[0]===31&&i[1]===139?new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):i}function Hm(i,t,e,n){let r=new ns(24,{type:dn}),a=new Ci(.3,9e3,r);a.layers.mask=e.layers.mask,a.position.copy(e.position);let l=i.autoClear;i.autoClear=!0,a.update(i,t),i.autoClear=l;let o=new Uint16Array(576*4),c=new Float32Array(576*4),h=()=>({A:Array.from({length:4},()=>[0,0,0,0]),b:[[0,0,0],[0,0,0],[0,0,0],[0,0,0]]}),u=h(),f=h(),d=(v,p,m,_)=>{let y=[1,p[0],p[1],p[2]];for(let M=0;M<4;M++){for(let E=0;E<4;E++)v.A[M][E]+=y[M]*y[E]*_;for(let E=0;E<3;E++)v.b[M][E]+=y[M]*m[E]*_}};for(let v=0;v<6;v++){i.readRenderTargetPixels(r,0,0,24,24,o,v);for(let p=0;p<o.length;p++)c[p]=ro.fromHalfFloat(o[p]);for(let p=0;p<24;p++)for(let m=0;m<24;m++){let _=2*(m+.5)/24-1,y=2*(p+.5)/24-1,M=Math.sqrt(1+_*_+y*y),E=1/(M*M*M),x=[[1,-y,-_],[-1,-y,_],[_,1,y],[_,-1,-y],[_,-y,1],[-_,-y,-1]][v].map(A=>A/M),b=(p*24+m)*4,I=[Math.min(c[b],4),Math.min(c[b+1],4),Math.min(c[b+2],4)];x[1]>0?(d(u,x,I,E),d(f,x,I,E)):d(f,x,n,E)}}r.dispose();let g=v=>{let p=v.A.map((m,_)=>[...m,...v.b[_]]);for(let m=0;m<4;m++){let _=m;for(let y=m+1;y<4;y++)Math.abs(p[y][m])>Math.abs(p[_][m])&&(_=y);[p[m],p[_]]=[p[_],p[m]];for(let y=0;y<4;y++)if(y!==m){let M=p[y][m]/p[m][m];for(let E=m;E<7;E++)p[y][E]-=M*p[m][E]}}return p.map((m,_)=>[m[4]/m[_],m[5]/m[_],m[6]/m[_]])};return{u:g(u),b:g(f)}}var To=new H,j1=new H(0,1,0),ke=new H,Fi=new H,Oi=new H,Q1=(i=255,t=255,e=255,n=255)=>{let s=new Qn(new Uint8Array([i,t,e,n]),1,1);return s.needsUpdate=!0,s},tM=()=>{let t=new Uint8Array(32768),e=1234567;for(let s=0;s<t.length;s++)e=Math.imul(e^e>>>15,2246822519)+2654435769|0,t[s]=e>>>13&255;let n=new zr(t,32,32,32);return n.format=es,n.type=Je,n.minFilter=n.magFilter=be,n.wrapS=n.wrapT=n.wrapR=bi,n.unpackAlignment=1,n.generateMipmaps=!1,n.needsUpdate=!0,n},nh=class{constructor(t,e,n,s){this.rn=t,this.getir=s,this.hafif=!!s.hafif,this.arac={},this.bekler={},this.a=null,this.sec=null;let r=o=>new Vt().set(o[1][0],o[2][0],o[3][0],o[1][1],o[2][1],o[3][1],o[1][2],o[2][2],o[3][2]),a=o=>new H(...o);this.U={uEnv:{value:e},uGur:{value:tM()},uAcc:{value:a([.86,.85,.8])},uA0:{value:a(n.u[0])},uA1:{value:r(n.u)},uB0:{value:a(n.b[0])},uB1:{value:r(n.b)},uG:{value:a(n.g)},uBrake:{value:0},uSnow:{value:.35},uHiz:{value:0},uEks:{value:new H(1,0,0)},uMirror:rs,uYer:{value:0},uAr:{value:new Xt(0,0,0,1)},uParca:{value:Q1(120,120,120)}},this.g=new Qe,this.sw=[0,0,0,0],this.q=new cn,this.pv=null,this.boyaS=new Ai,this.boyaC=new As(-1,1,1,-1,0,1),this.boyaU={b:{value:null},c:{value:null},r0:{value:new H},r1:{value:new H}};let l=new Kt(new Qi(2,2),new ee({uniforms:this.boyaU,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D b, c; uniform vec3 r0, r1; varying vec2 v; void main(){ vec3 m = texture2D(b, v).rgb; vec4 s = texture2D(c, v); vec3 k = mix(r0, r1, m.r); k = mix(k, vec3(.0095,.010,.0115), m.g); vec3 t = mix(s.rgb/12.92, pow((s.rgb+.055)/1.055, vec3(2.4)), step(.04045, s.rgb)); k = mix(k, t*.92, s.a); gl_FragColor = vec4(sqrt(k), m.b); }"}));l.frustumCulled=!1,this.boyaS.add(l)}async yukle(t){return this.arac[t]?this.arac[t]:this.bekler[t]?this.bekler[t]:this.bekler[t]=(async()=>{let e=this.hafif?"-h":"",n=h=>this.getir.bin("arac-"+t+h+".json").then($1).then(J1),[s,r,a,l,o]=await Promise.all([n("-h"),this.hafif?null:n(""),...["b","c","y"].map(h=>this.getir.resim(t+"-"+h+e+".webp"))]),c=this.kur(r||s,r&&s,a,l,o);return c.id=t,this.arac[t]=c,c})().finally(()=>{delete this.bekler[t]})}kur({p:t,h:e},n,s,r,a){let l={h:e,b:s,c:r,gv:new Qe,renk:""},o=s.image.width;l.rt=new Ge(o,o,{depthBuffer:!1,generateMipmaps:!0,minFilter:fn,magFilter:be,anisotropy:8});let c=e.golge,h=e.yuva,u=(m,_,y)=>{let M=new Qn(Uint8Array.from(atob(m),E=>E.charCodeAt(0)),_,y,es,Je);return M.minFilter=M.magFilter=be,M.unpackAlignment=1,M.needsUpdate=!0,M};l.golge=u(c.d,c.nx,c.nz),l.golge.generateMipmaps=!0,l.golge.minFilter=fn,l.yuva=u(h.d,h.nf,h.ny),l.yuva.wrapS=bi;let f={...this.U,uBoya:{value:l.rt.texture},uKab:{value:a},uGolge:{value:l.golge},uYuva:{value:l.yuva},uYuvaK:{value:0},uTk:{value:new Xt(1,0,1,1)},uLas:{value:new Xt(e.r,e.dis||5,e.rj||e.r*.6,0)},uKarY:{value:new bt(e.yw-e.r+40,e.yw+e.r*.75)}},d=(m,_={})=>new ee({uniforms:{...f,..._},defines:m,vertexShader:K1,fragmentShader:Z1,side:Te}),g=l.m=d({}),v=d({KABARTI:1,GOVDE:1}),p=(m,_)=>{let y=new Kt(m,_),M=n&&Object.keys(t).find(S=>t[S]===m),E=M&&n.p[M]&&new Kt(n.p[M],_);E?(E.layers.set(nn),E.matrix=y.matrix):!n&&(m===t.govde||m===t.cam||_.defines.TEKER)&&y.layers.enable(nn);for(let S of[y,E])S&&(S.frustumCulled=!1,S.matrixAutoUpdate=!1,l.gv.add(S),_.transparent&&(S.renderOrder=5));return y};if(p(t.govde,v),t.cam){let m=d({CAMLI:1});m.transparent=!0,m.depthWrite=!1,m.blending=Kr,m.blendSrc=nr,m.blendDst=ir,m.blendSrcAlpha=jl,m.blendDstAlpha=nr,p(t.cam,m)}return l.w=[0,1,2,3].map(m=>{let _=m<2?"on":"arka",y={value:new Xt(1,0,m%2?-1:1,e.hw*.001)},M={value:0},E={value:new H(1,0,0)},S=p(t["teker_"+_]||t.teker,d({TEKER:1},{uTk:y,uYuvaK:{value:m<2?0:1},uHiz:M,uEks:E})),x={t:S,tk:y,hz:M,ek:E,e:void 0,iki:{}};t["porya_"+_]&&(x.porya=p(t["porya_"+_],g));for(let b in e.bag[_])!b.startsWith("amor")&&t[b]&&!(e.dingil&&(b==="rot"||b==="saft"))&&(x.iki[b]=p(t[b],g));return x.am=["amor","amor2"].filter(b=>e.bag[_][b]).map(b=>({k:b,o:[p(t["amU_"+_],g),p(t["amA_"+_],g),p(t["yay_"+_],g)]})),x}),e.dingil&&(l.din=["on","arka"].map(m=>{let _=e.bag[m],y={o:p(t["dingil_"+m],g),iki:{}};m==="on"&&t.cekme&&(y.cek=p(t.cekme,g));for(let M of["saft","rot"])_[M]&&t[M]&&(y.iki[M]=p(t[M],g));return y})),l.gv.visible=!1,this.g.add(l.gv),l}boya(t,e,n){let s=[...e,...n].join();if(t.renk===s)return;t.renk=s;let r=this.rn,a=this.boyaU;a.b.value=t.b,a.c.value=t.c,a.r0.value.set(...e),a.r1.value.set(...n);let l=r.getRenderTarget(),o=r.autoClear;r.setRenderTarget(t.rt),r.autoClear=!1,r.render(this.boyaS,this.boyaC),r.setRenderTarget(l),r.autoClear=o}hazir(t){return!!this.arac[t]}kay(t){let e=this.sec,n=this.a&&this.a.fiz;if(!e||!n)return[0,0];let s=e.kayma||(e.kayma=[e.h.tw*.001-n.tw,e.h.wb*.001-n.wb]);return[t%2?-s[0]:s[0],t<2?s[1]:-s[1]]}showAll(t){for(let e in this.arac)this.arac[e].gv.visible=t||this.arac[e]===this.sec}setCar(t,e,n){this.a=t,this.col=e||this.col,this.acc=n||this.acc;let s=this.arac[t.id];if(!s)return this.sec=null,this.showAll(!1),this.yukle(t.id).then(()=>{this.a===t&&(this.setCar(t),this.geldi&&this.geldi(t.id))},r=>{console.warn(r),this.a===t&&this.gelmedi&&this.gelmedi(t.id)}),!1;this.sec=s,this.golgeAl&&this.golgeAl(s.golge),this.showAll(!1),this.boya(s,this.col,this.acc),this.U.uAcc.value.set(...this.acc);for(let r of s.w)r.h=void 0;return this.pv=null,this.sw=[0,0,0,0],!0}_iki(t,e,n,s){ke.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]);let r=ke.length();ke.divideScalar(r),Fi.crossVectors(ke,j1).normalize(),Oi.crossVectors(Fi,ke);let a=r/s;t.matrix.set(ke.x*a,Oi.x,Fi.x,e[0],ke.y*a,Oi.y,Fi.y,e[1],ke.z*a,Oi.z,Fi.z,e[2],0,0,0,1)}update(t,e,n=0){let s=this.sec;if(!s)return;let r=this.g,a=this.a,l=a.fiz,o=s.h,c=.001;r.position.set(t.p[0],t.p[1],t.p[2]),r.quaternion.set(t.q[0],t.q[1],t.q[2],t.q[3]);let h=this.U;h.uBrake.value+=((t.brk>.1?1:0)-h.uBrake.value)*Math.min(1,e*18),h.uYer.value=n,To.set(0,0,1).applyQuaternion(r.quaternion);{let f=Math.hypot(To.x,To.z)||1;h.uAr.value.set(t.p[0],t.p[2],To.x/f,To.z/f)}for(let f=0;f<4;f++){let d=s.w[f],g=t.wh[f].e;d.h=d.h===void 0?g:d.h+(g-d.h)*Math.min(1,e*45)}{let f=0;for(let d of s.w)f=Math.max(f,d.h-l.e0-(o.pay||60)*c);for(let d of s.w)d.e=d.h-f;f>0&&(Oi.set(0,f,0).applyQuaternion(r.quaternion),r.position.add(Oi))}let u=o.dingil?[0,1].map(f=>{let d=l.drop+s.w[f*2].e,g=l.drop+s.w[f*2+1].e,v=Math.atan2(d-g,2*o.tw*c);return{y:(d+g)/2,a:v,c:Math.cos(v),s:Math.sin(v)}}):null;for(let f=0;f<4;f++){let d=s.w[f],g=f%2?-1:1,v=f<2,p=v?"on":"arka",m=o.bag[p],_=(v?o.wb:-o.wb)*c,y=u&&u[v?0:1],M=y?y.y+g*y.s*o.tw*c:l.drop+d.e,E=M-o.yw*c,S=v?t.steer:0,x=Math.cos(S),b=Math.sin(S),I=g*o.tw*c*(y?y.c:1),A=y?y.a:g*-(d.e-l.e0)*(o.kamber||0),C=Math.cos(A),L=Math.sin(A),D=t.wh[f].ang,U=Math.cos(D),z=Math.sin(D),B=[C*x,-L,C*b,L*x,C,L*b,-b,0,x];d.porya&&d.porya.matrix.set(B[0]*g,B[1],B[2],I,B[3]*g,B[4],B[5],M,B[6]*g,B[7],B[8],_,0,0,0,1);{let F=g>0?1:-1,W=U,Q=z*F,st=[F,0,0,0,W,-Q,0,F*Q,F*W];if(d.t.matrix.set(B[0]*st[0]+B[1]*st[3]+B[2]*st[6],B[0]*st[1]+B[1]*st[4]+B[2]*st[7],B[0]*st[2]+B[1]*st[5]+B[2]*st[8],I,B[3]*st[0]+B[4]*st[3]+B[5]*st[6],B[3]*st[1]+B[4]*st[4]+B[5]*st[7],B[3]*st[2]+B[4]*st[5]+B[5]*st[8],M,B[6]*st[0]+B[7]*st[3]+B[8]*st[6],B[6]*st[1]+B[7]*st[4]+B[8]*st[7],B[6]*st[2]+B[7]*st[5]+B[8]*st[8],_,0,0,0,1),d.tk.value.set(W,Q,F,o.hw*c),d.ek.value.set(B[0],B[3],B[6]).applyQuaternion(r.quaternion),e>0){let X=Math.abs(D-(d.a0??D))/e/60,rt=Math.min(1,Math.max(0,(X*(o.nd||20)/6.283-.35)/1.9));d.a0=D,d.hz.value+=(rt*rt*(3-2*rt)*.9-d.hz.value)*Math.min(1,e*14)}}let N=(F,W=g)=>[F[0]*W*c,F[1]*c,F[2]*c],k=(F,W=g)=>{let Q=F[0]*W*c,st=(F[1]-o.yw)*c;return[Q*y.c-st*y.s,y.y+Q*y.s+st*y.c,F[2]*c]},R=F=>{let W=(F[0]-o.tw)*g*c,Q=F[2]*c-_;return[I+W*x+Q*b,F[1]*c+E,_-W*b+Q*x]};for(let F in d.iki){let W=N(m[F][0]),Q=y?k(m[F][1]):F==="rot"?R(m[F][1]):[m[F][1][0]*g*c,m[F][1][1]*c+E,m[F][1][2]*c];F==="rot"&&(W[0]-=S*.022),this._iki(d.iki[F],W,Q,o.boy[F]*c)}for(let{k:F,o:W}of d.am){let Q=m[F],st=N(Q[0]),X=y?k(Q[1]):N(Q[1]);y||(X[1]+=E*(Q[1][0]-m.alt[0][0])/(m.alt[1][0]-m.alt[0][0])),ke.set(st[0]-X[0],st[1]-X[1],st[2]-X[2]);let rt=ke.length();ke.divideScalar(rt),Fi.set(-ke.z*ke.x,-ke.z*ke.y,1-ke.z*ke.z).normalize(),Oi.crossVectors(ke,Fi);let[ot,_t]=o.yay[p].map(Pt=>Pt*c),pt=(Pt,te,Mt)=>Pt.matrix.set(Oi.x,ke.x*Mt,Fi.x,te[0],Oi.y,ke.y*Mt,Fi.y,te[1],Oi.z,ke.z*Mt,Fi.z,te[2],0,0,0,1);pt(W[0],st,1),pt(W[1],X,1),pt(W[2],[X[0]+ke.x*_t,X[1]+ke.y*_t,X[2]+ke.z*_t],Math.max(.2,(rt-ot-_t)/(o.yayL[p]*c))*o.yayL[p])}if(y&&!(f%2)){let F=s.din[v?0:1];F.o.matrix.set(y.c,-y.s,0,0,y.s,y.c,0,y.y,0,0,1,_,0,0,0,1);let W=-.029*b;F.cek&&F.cek.matrix.set(y.c,-y.s,0,W*y.c,y.s,y.c,0,y.y+W*y.s,0,0,1,_,0,0,0,1);for(let Q in F.iki){let st=k(m[Q][1],1);Q==="rot"&&(st[0]+=W*y.c,st[1]+=W*y.s),this._iki(F.iki[Q],N(m[Q][0],1),st,o.boy[Q]*c)}}}}};var Vm={u:[[.3439,.3295,.3192],[.1522,.1413,.1529],[.0455,.2868,.7239],[-.1074,-.1238,-.1478]],b:[[.3299,.4049,.5546],[.0761,.0706,.0764],[.0608,.1379,.2803],[-.0537,-.0619,-.0739]]};var ih=class{constructor(t=2600){this.max=t,this.n=0;let e=()=>new Float32Array(t);this.x=e(),this.y=e(),this.z=e(),this.vx=e(),this.vy=e(),this.vz=e(),this.l=e(),this.L=e(),this.s=e(),this.k=new Uint8Array(t),this.r=e();let n=new di;n.setAttribute("position",new Ht(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(t*4),this.B=new Float32Array(t*4),this.C=new Float32Array(t*3);let s=(a,l)=>{let o=new hn(a,l);return o.setUsage(Jr),o};this.a=s(this.A,4),this.b=s(this.B,4),this.c=s(this.C,3),n.setAttribute("a",this.a),n.setAttribute("b",this.b),n.setAttribute("c",this.c),n.instanceCount=0,this.g=n;let r=new ee({transparent:!0,depthWrite:!1,blending:Kr,blendSrc:nr,blendDst:ir,uniforms:{tB:{value:null}},vertexShader:`attribute vec4 a; attribute vec4 b; attribute vec3 c; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; varying float vY; void main(){ vec4 q = viewMatrix*vec4(a.xyz, 1.); float s = sin(b.y), k = cos(b.y); vec2 e = mat2(k, s, -s, k)*position.xy;
      if (b.z > .5){ vec3 v = mat3(viewMatrix)*c; vec2 d = normalize(v.xy+1e-4); float l = 1.+min(length(v)*b.w, 7.); e = d*position.y*l+vec2(d.y, -d.x)*position.x*.55; } q.xy += e*a.w; vY = a.y+(transpose(mat3(viewMatrix))*vec3(e*a.w, 0.)).y; vU = position.xy; vB = b; vD = -q.z; vH = a.y; gl_Position = projectionMatrix*q; }`,fragmentShader:Oe+`uniform sampler2D tB; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; varying float vY; void main(){ float r = length(vU); if (r > 1.) discard; float a; vec3 c;
        if (vB.z < .5){ vec3 n = texture2D(tB, vU*.13+vB.y*.37).rgb; float d = 1.-r; a = smoothstep(0., .75, d)*(.30+1.1*smoothstep(.32, .70, n.r+(n.g-.5)*.5)); a *= vB.x*smoothstep(-.002, .055, vY); c = vec3(.90,.93,.96)*(AMB_UP*.80+AMB_SD*.32); }
        else if (vB.z < 1.5){ a = smoothstep(1., .6, r)*vB.x; c = vec3(1.05,1.10,1.15)*AMB_UP; }
        else { a = smoothstep(1., .3, r)*vB.x*.75; c = mix(vec3(.10,.17,.20), vec3(.80,.92,1.05)*AMB_UP*1.25, .35+.65*smoothstep(.75, .2, length(vU-vec2(-.25,.3)))); }
        a *= smoothstep(.10, .45, vD); a = clamp(a, 0., 1.); if (a < .004) discard; gl_FragColor = vec4(haze(c, vD)*a, a); }`});this.o=new Kt(n,r),this.o.frustumCulled=!1,this.o.renderOrder=6,this.o.layers.enable(nn),this.acc=[0,0,0,0],this.sun=0}put(t,e,n,s,r,a,l,o,c){let h=this.n;h>=this.max?h=Math.floor(Math.random()*this.max):this.n++,this.x[h]=t,this.y[h]=e,this.z[h]=n,this.vx[h]=s,this.vy[h]=r,this.vz[h]=a,this.s[h]=l,this.l[h]=0,this.L[h]=o,this.k[h]=c,this.r[h]=Math.random()*6.283}wheel(t,e){let n=Math.random;for(let s=0;s<4;s++){let r=t.wh[s];if(!r.on||r.t<0){this.acc[s]=0;continue}let a=r.slip,l=t.speed,o=r.t===2?2.2:r.t===1||r.t===3?1.05:.55,c=(Math.max(0,a-.7)*22+(r.t===2?l*7:l*.9))*o;c=Math.min(c,230),this.acc[s]+=c*e;let h=Math.floor(this.acc[s]);this.acc[s]-=h,h>9&&(h=9);let u=t.R,f=u[2],d=u[8],g=u[0],v=u[6];for(let p=0;p<h;p++){let m=-r.sx*(.1+.34*n()),_=-r.sy*(.12+.3*n()),y=.22+.1*a,M=t.v[0]*.3+f*m+g*_+(n()-.5)*y,E=t.v[2]*.3+d*m+v*_+(n()-.5)*y,S=.25+n()*(.35+.2*Math.min(6,a))*(r.t===2?1.35:1),x=n(),b=(n()-.5)*.06,I=(n()-.5)*.06;x<.68?this.put(r.gx+b,.012+r.gy,r.gz+I,M,S*.75,E,.02+.03*n(),.45+.75*n(),0):this.put(r.gx+b,.012+r.gy,r.gz+I,M*1.35,S*1.5,E*1.35,.0022+.0042*n()**2,.35+.5*n(),1)}}}puff(t,e,n,s,r,a,l){let o=Math.random;for(let c=0;c<a;c++){let h=o()*6.283,u=l*(.4+o());this.put(t+Math.cos(h)*.09,e+.015,n+Math.sin(h)*.09,s*.35+Math.cos(h)*u,.2+o()*l*.55,r*.35+Math.sin(h)*u,.03+.05*o(),.5+.7*o(),0),c%2&&this.put(t,e+.02,n,s*.5+Math.cos(h)*u*1.6,.6+o()*l*1.4,r*.5+Math.sin(h)*u*1.6,.003+.005*o(),.6*o()+.3,1)}}splash(t,e,n,s,r){let a=Math.random;for(let l=0;l<260*Math.min(1.3,r);l++){let o=a()*6.283,c=(.3+1.4*a())*(.6+r*.7),h=a()**.6;this.put(t+Math.cos(o)*.14*a(),En+.01,e+Math.sin(o)*.2*a(),n*.28*a()+Math.cos(o)*c,(1.1+2.6*h)*(.55+.45*r),s*.28*a()+Math.sin(o)*c,.004+.012*a()**2,.5+.8*a(),2)}for(let l=0;l<40;l++){let o=a()*6.283,c=.4+a();this.put(t+Math.cos(o)*.1,En+.03,e+Math.sin(o)*.1,Math.cos(o)*c,.5+1.3*a(),Math.sin(o)*c,.05+.06*a(),.4+.5*a(),0)}}update(t){let{A:e,B:n,C:s}=this,r=0;for(let a=0;a<this.n;a++){let l=this.l[a]+t;if(l>=this.L[a])continue;let o=this.k[a],c=o===0?2.6:o===1?.9:.35,h=o===0?1.5:9.81,u=this.vx[a]*Math.exp(-c*t),f=this.vz[a]*Math.exp(-c*t),d=this.vy[a]*(o===0?Math.exp(-2*t):1)-h*t,g=this.y[a]+d*t,v=this.x[a]+u*t,p=this.z[a]+f*t;if(g<.004){if(o===2&&ni(v,p))continue;g=.004,d=o===1?-d*.35:0,u*=.75,f*=.75}this.x[r]=v,this.y[r]=g,this.z[r]=p,this.vx[r]=u,this.vy[r]=d,this.vz[r]=f,this.l[r]=l,this.L[r]=this.L[a],this.s[r]=this.s[a],this.k[r]=o,this.r[r]=this.r[a];let m=l/this.L[a],_=o===0?this.s[a]*(1+4.2*Math.sqrt(m)):this.s[a];e[r*4]=v,e[r*4+1]=Math.max(g,_*.3),e[r*4+2]=p,e[r*4+3]=_,n[r*4]=o===0?.3*(1-m)**1.3*Math.min(1,l*26):Math.min(1,(1-m)*3),n[r*4+1]=this.r[a],n[r*4+2]=o,n[r*4+3]=o===2?.55:.3,s[r*3]=u,s[r*3+1]=d,s[r*3+2]=f,r++}this.n=r,this.g.instanceCount=r;for(let[a,l]of[[this.a,4],[this.b,4],[this.c,3]])a.clearUpdateRanges(),a.addUpdateRange(0,Math.max(1,r)*l),a.needsUpdate=!0}clear(){this.n=0}};var ca={motor:{ton:2443.8,oran:[.36,.62,1]},disli:4825,loops:{motor2:{a:.14,P:2.141156,dBA:-24},motor1:{a:2.73116,P:2.207313,dBA:-24},motor0:{a:5.38847,P:2.419281,dBA:-24},disli:{a:8.25775,P:2.078031,dBA:-24},aktar:{a:10.78578,P:4,dBA:-24},kayma:{a:15.23578,P:5,dBA:-24},citir:{a:20.68578,P:4,dBA:-25.6},kar:{a:25.13578,P:6,dBA:-26.4},hava:{a:31.58578,P:7,dBA:-24}},ones:{cat0:[39.03578,.304,0],cat1:[39.43978,.344,0],cat2:[39.88378,.364,0],cat3:[40.34778,.404,0],cat4:[40.85178,.51,0],cat5:[41.46178,.43,0],ping0:[41.99178,2.2,0],ping1:[44.29178,2.2,0],ping2:[46.59178,2.4,0],ping3:[49.09178,2.6,0],ping4:[51.79178,2.6,0],gum0:[54.49178,1.2,0],su0:[55.79178,2.4,-9],su1:[58.29178,1.7,-.3],su2:[60.09178,.8361,-.9],su3:[61.02788,1.0507,-4],tok0:[62.17859,.344,-4.4],tok1:[62.62259,.344,-2.5],tok2:[63.06659,.344,-5.1],tok3:[63.51059,.344,-3.1],tok4:[63.95459,.344,-5.2],carp0:[64.39859,.366,-.5],carp1:[64.86459,.606,0],carp2:[65.57059,.486,0],carp3:[66.15659,.486,0],carp4:[66.74259,.666,0],carp5:[67.50859,.266,0],servo0:[67.87459,.13,0],servo1:[68.10456,.17,0],servo2:[68.37456,.1,0],servo3:[68.57456,.21,0],kar0:[68.88456,.3713,0],kar1:[69.35591,.3713,0],kar2:[69.82725,.3713,0],kar3:[70.29859,.3713,-.9],kar4:[70.76994,.3713,0],bip:[71.24128,.4244,0],say:[71.76569,.24,0],basla:[72.10569,.85,0],tur:[73.05569,1.6,0],turiyi:[74.75569,1.8,0],bitis:[76.65569,2.9489,0],rekor:[79.70462,3.3328,0],can:[83.13747,3.1587,0],kab:[86.39619,2.7,0],ters:[89.19619,.47,0],vuu:[89.76619,.4261,0],gum1:[90.29225,.5268,-6.5],gum2:[90.91906,.5413,-9.8],tik:[91.56034,.0971,-.8],sec:[91.75747,.0496,0],cik:[91.90706,.061,0]},ruzgar:{P:40},kaynak:["125401","151470","262770","263913","269251","321412","364700","444017","444018","455105","504585","52143","52146","52147","52148","52149","52150","52151","655958","723999","impact-sounds","interface-sounds","kenney","oga"]};var ze={bpm:143,olcu:1.678321678,blok:8,son:96,fs:48e3,kare:1152,bayt:384,bas:10321,kareler:6732};var vi=ze.olcu,ha=.008,sh=.003,eM=2.5,Gm=5,Cf=i=>Math.pow(10,i/20),nM=vi/4,ah=vi/2,Ao=3*ah,Wm=[0,.5,1],iM=Cf(-5),rh=class{constructor(){this.raw=null,this.c=null,this.par=[],this.blok=new Map,this.sinir=5,this.im={a:40,t:0},this.m="",this.izg=0,this.vurus=-9,this.ikinci=!1,this.islak=!1,this.durak=!1,this.duzey=2,this.sayac=0;try{let t=localStorage.getItem("buzrc.muzik");t!==null&&+t>=0&&+t<=2&&(this.duzey=+t)}catch{}}kur(t,e){let n=(o,c)=>{let h=t.createGain();return h.gain.value=o,h.connect(c),h},s=o=>{let c=t.createBiquadFilter();return c.type="lowpass",c.frequency.value=700,c.Q.value=.55,c.connect(o),c};this.c=t,this.par=[],this.duz=n(Wm[this.duzey],e),this.kisma=n(1,this.duz),this.hal=n(0,this.kisma);let r=s(this.hal),a=s(r);this.f=[a.frequency,r.frequency],this.gir=a,this.tavan=Math.min(2e4,t.sampleRate*.45);let l=this.m;this.m="",l&&this.mod(l)}yukle(t){this.raw=t,this.tik()}kare0(t){return Math.max(0,Math.floor((ze.bas+t*ze.blok*vi*ze.fs)/ze.kare)-Gm)}coz(t){let e=this.blok.get(t);if(e)return e.son=++this.sayac,e.p;if(!this.raw||!this.c)return null;let n=this.kare0(t),s=Math.min(ze.kareler,Math.ceil((ze.bas+(t+1)*ze.blok*vi*ze.fs)/ze.kare)+Gm),r=this.raw.slice(n*ze.bayt,s*ze.bayt);if(e={buf:null,son:++this.sayac,p:null},this.blok.set(t,e),e.p=new Promise((a,l)=>{let o=this.c.decodeAudioData(r,a,l);o&&o.catch&&o.catch(l)}).then(a=>{e.buf=a},a=>{console.warn("m\xFCzik par\xE7as\u0131 \xE7\xF6z\xFClemedi",t,a),e.bozuk=!0}),this.blok.size>this.sinir){let a=null;for(let[l,o]of this.blok)o.buf&&l!==t&&(!a||o.son<a[1].son)&&(a=[l,o]);a&&this.blok.delete(a[0])}return e.p}sonraki(t){return this.m==="menu"||this.m==="bitti"?t>=56||t<40?40:t:this.m==="son"?t>=ze.son?64:t:t===80&&!this.ikinci?(this.ikinci=!0,0):t>=ze.son?0:t}koy(t,e,n,s){let r=this.c,a=Math.floor(t/ze.blok+1e-9),l=r.createBufferSource(),o=r.createGain(),c=n-sh-ha,h=n+(e-t)*vi,u=Math.max(r.currentTime,c),f=(ze.bas+t*vi*ze.fs-this.kare0(a)*ze.kare)/ze.fs+(u-n);l.buffer=s,l.connect(o),o.connect(this.gir),o.gain.setValueAtTime(0,u),o.gain.linearRampToValueAtTime(1,u+ha),o.gain.setValueAtTime(1,h-sh-ha),o.gain.linearRampToValueAtTime(0,h-sh),l.start(u,Math.max(0,f)),this.par.push({a:t,b:e,t:n,te:h,s:l,g:o}),this.izg=n+(Math.ceil(t-1e-9)-t)*vi}kes(t){for(let e of this.par)if(!(e.te<=t+.001)){if(e.t>=t-.001){e.g.disconnect();try{e.s.stop()}catch{}}else{let n=Math.max(this.c.currentTime,t-sh-ha);e.g.gain.cancelScheduledValues(n),e.g.gain.setValueAtTime(1,n),e.g.gain.linearRampToValueAtTime(0,n+ha);try{e.s.stop(n+ha+.01)}catch{}}e.te=Math.min(e.te,t)}this.par=this.par.filter(e=>e.te>e.t)}gecis(t,e){this.kes(e),this.im={a:t,t:e},this.tik()}olcuBasi(t=.05){let e=this.c.currentTime+t;return this.izg+Math.ceil((e-this.izg)/vi-1e-6)*vi}sekizlik(t=.02){if(!this.c||!this.calar())return 0;let e=this.c.currentTime,n=nM/2;return this.izg+Math.ceil((e+t-this.izg)/n)*n-e}calar(){if(!this.c||!this.duzey)return!1;let t=this.c.currentTime;return this.par.some(e=>e.t<=t&&e.te>t)}tik(){let t=this.c;if(!t||!this.raw||!this.m)return;let e=t.currentTime;this.par.length&&this.par[0].te<e-.3&&(this.par=this.par.filter(n=>n.te>e-.3));for(let n=0;n<6&&this.im.t<e+eM;n++){let s=this.im;if(s.t<e+.012){let o=Math.ceil(s.a+1e-9)-s.a||1;s.a+=o,s.t+=o*vi,Math.abs(s.a%ze.blok)<1e-6&&(s.a=this.sonraki(s.a)),n--;continue}let r=Math.floor(s.a/ze.blok+1e-9),a=this.blok.get(r);if(!a||!a.buf){if(a&&a.bozuk){this.raw=null;return}this.coz(r);break}a.son=++this.sayac;let l=(r+1)*ze.blok;this.koy(s.a,l,s.t,a.buf),this.im={a:this.sonraki(l),t:s.t+(l-s.a)*vi}}this.coz(Math.floor(this.im.a/ze.blok+1e-9))}hazirla(...t){for(let e of t)this.coz(e)}renk(t){let e=this.c;if(!e)return;let n=e.currentTime,s=this.m,r=this.durak?[480,-11,.1]:this.islak?[360,0,.05]:s==="menu"?[900,-2,.3]:s==="bitti"?[3200,-2,.5]:s==="say"?[this.tavan,0,.3]:[this.tavan,0,.16];for(let o of this.f){let c=Math.max(60,o.value);o.cancelScheduledValues(n),o.setValueAtTime(c,n),s==="say"&&!this.durak?o.exponentialRampToValueAtTime(r[0],n+(t||.4)):o.setTargetAtTime(r[0],n,r[2])}let a=this.hal.gain,l=a.value;a.cancelScheduledValues(n),a.setValueAtTime(l,n),a.setTargetAtTime(iM*Cf(r[1]),n,s==="say"?.12:r[2])}kis(t,e=.12,n=.22){if(!this.c)return;let s=this.kisma.gain,r=this.c.currentTime;if(s.cancelAndHoldAtTime)s.cancelAndHoldAtTime(r);else{let a=s.value;s.cancelScheduledValues(r),s.setValueAtTime(a,r)}s.setTargetAtTime(Cf(-t),r,.012),s.setTargetAtTime(1,r+e,n)}mod(t){let e=this.m;if(t===e&&t!=="say")return;this.m=t;let n=this.c;if(!n)return;let s=n.currentTime;if(t==="menu")this.islak=!1,this.par.length?this.gecis(40,this.olcuBasi()):this.im={a:40,t:s+.08},this.hazirla(5,6,7,8);else if(t==="say"){let r=s+.04;this.islak=!1,this.ikinci=!1,this.vurus=r+Ao,this.gecis(62.5,r),this.hazirla(7,8)}else t==="yaris"?Math.abs(s-this.vurus)>.6&&this.gecis(64,s+.015):t==="son"?this.gecis(63,this.olcuBasi()):t==="bitti"&&(this.islak=!1,this.kis(10,2.3,.6),this.gecis(40,this.olcuBasi(.4)));this.renk(Ao),this.tik()}sayimYeri(){return this.c&&this.m==="say"&&this.par.length?Ao-(this.vurus-this.c.currentTime):null}su(t){t!==this.islak&&(this.islak=t,this.renk())}dur(t){t!==this.durak&&(this.durak=t,this.renk())}setDuzey(t){this.duzey=t;try{localStorage.setItem("buzrc.muzik",String(t))}catch{}this.c&&this.duz.gain.setTargetAtTime(Wm[t],this.c.currentTime,.06)}};var If=i=>Math.pow(10,i/20),Xe=(i,t,e)=>Math.min(e,Math.max(t,i)),ii=(i,t,e)=>{let n=Xe((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ce=(i,t)=>i+Math.random()*(t-i),oh=[0,.42,1],sM=-24,rM=ca.motor.oran,aM=ca.motor.ton,oM=3.83,lM=.72,Xm={perde:1,motor:1,disli:1,aktar:1,top:17.2,tok:1,alt:.35},lh=class{constructor(){this.level=2,this.ok=!1,this.raw=null,this.err="",this.v=Xm,this.rs=0,this.st=0,this.servoT=0,this.wet=0,this.pingT=14,this.live=!1,this.bik=0,this.th0=0,this.hv=0,this.vu=!1,this.sus=!1,this.uyk=!1,this.muz=new rh;try{let t=localStorage.getItem("buzrc.ses2");t!==null&&+t>=0&&+t<=2&&(this.level=+t)}catch{}}async load(t){try{let[e,n]=await Promise.all([t("ses.mp3"),t("ruzgar.mp3")]);this.raw=[e,n];let s=window.AudioContext||window.webkitAudioContext;if(!s){this.err="taray\u0131c\u0131 ses desteklemiyor";return}await this.build(new s)}catch(e){this.err=String(e&&e.message||e),console.warn("ses y\xFCklenemedi",e)}}async loadMuz(t){try{let e=await t("muzik.mp3");this.muz.yukle(e)}catch(e){console.warn("m\xFCzik y\xFCklenemedi",e)}}decode(t,e){return new Promise((n,s)=>{let r=t.decodeAudioData(e.slice(0),n,s);r&&r.catch&&r.catch(s)})}async build(t){let[e,n]=await Promise.all([this.decode(t,this.raw[0]),this.decode(t,this.raw[1])]);this.ctx=t,this.buf=e,this.wbuf=n;let s=e.getChannelData(0),r=Math.min(s.length,Math.round(e.sampleRate*.13)),a=0,l=0;for(let U=0;U<r;U++){let z=Math.abs(s[U]);z>l&&(l=z,a=U)}this.base=l>.12?a/e.sampleRate:.02;let o=(U,z)=>{let B=t.createGain();return B.gain.value=U,B.connect(z),B},c=(U,z,B,N)=>{let k=t.createBiquadFilter();return k.type=U,k.frequency.value=z,k.Q.value=B,k.connect(N),k},h=t.createWaveShaper(),u=2049,f=new Float32Array(u),d=.72;for(let U=0;U<u;U++){let z=U/(u-1)*2-1,B=Math.abs(z);f[U]=Math.sign(z)*(B<=d?B:d+(1-d)*Math.tanh((B-d)/(1-d)))}h.curve=f,h.connect(t.destination),this.btn=o(oh[this.level]*1.6,h),this.muz.kur(t,h),clearInterval(this.saat),t.startRendering||(this.saat=setInterval(()=>this.muz.tik(),200));let g=t.createDynamicsCompressor();g.threshold.value=-12,g.knee.value=10,g.ratio.value=6,g.attack.value=.005,g.release.value=.18,g.connect(o(If(-oM),h));let v=this.out=o(0,g),p=this.dog=o(0,h);this.fx=o(1.6,v);let m=t.createDelay(.02);m.delayTime.value=Math.floor(.006*t.sampleRate)/t.sampleRate,m.connect(p),this.fx.connect(o(.3,c("highpass",180,.6,m))),this.inc=o(1.6,v),this.sug=o(1,this.fx),this.ui=o(2.4,v),this.amb=o(1,v),this.far=c("lowpass",1700,.5,o(1.5,v));let _=o(0,v),y=c("peaking",1200,1.5,_),M=c("lowpass",2e3,.6,y),E=c("lowpass",2e3,.6,M);this.mg=_.gain,this.mf=[E.frequency,M.frequency],y.gain.value=-10,this.nt=y.frequency,this.mot=["motor0","motor1","motor2"].map(U=>this.loop(U,E)),this.sub=this.loop("motor2",E);let S=o(0,v),x=c("lowpass",3e3,.5,S);this.gg=S.gain,this.gf=x.frequency,this.gear=this.loop("disli",c("highpass",500,.5,x)),this.gear.g.value=this.gear.k;let b=o(0,v);this.dg=b.gain,this.drv=this.loop("aktar",b),this.drv.g.value=this.drv.k;let I=(U,z)=>{if(!t.createStereoPanner)return z;let B=t.createStereoPanner();return B.pan.value=U,B.connect(z),B},A=this.ty=o(1,v),C=c("highpass",300,.5,A);this.scr=[-.6,.6].map(U=>this.loop("kayma",I(U,C)));let L=c("lowpass",1100,.5,A);this.roll=this.loop("kayma",L),this.rollF=L.frequency,this.crk=this.loop("citir",A),this.snw=this.loop("kar",A),this.air=this.loop("hava",this.amb);let D=c("highpass",120,.7,this.amb);this.wind=[0,1].map(U=>{let z=t.createBufferSource();z.buffer=n,z.loop=!0,z.loopStart=.2,z.loopEnd=.2+ca.ruzgar.P;let B=t.createGain();B.gain.value=0,z.connect(B);let N=D;if(t.createStereoPanner){let k=t.createStereoPanner();k.pan.value=U?.75:-.75,k.connect(D),N=k}return B.connect(N),z.start(0,.2+(U?17.3:3.1)),B.gain}),this.ok=!0,this.setLevel(this.level)}loop(t,e){let n=this.ctx,s=ca.loops[t],r=n.createBufferSource(),a=n.createGain();return r.buffer=this.buf,r.loop=!0,r.loopStart=this.base+s.a+.12,r.loopEnd=r.loopStart+s.P,a.gain.value=0,r.connect(a),a.connect(e),r.start(0,r.loopStart+Math.random()*s.P*.9),{g:a.gain,r:r.playbackRate,k:If(sM-s.dBA)}}play(t,e=1,n=1,s=0,r=0,a=this.fx){if(!this.ok||this.level===0)return;a===void 0&&(a=this.fx);let l=ca.ones[t];if(!l)return;let o=this.ctx,c=o.currentTime+r,h=o.createBufferSource(),u=o.createGain();if(h.buffer=this.buf,h.playbackRate.value=n,u.gain.value=e*If(-l[2]),h.connect(u),s&&o.createStereoPanner){let f=o.createStereoPanner();f.pan.value=Xe(s,-1,1),u.connect(f),f.connect(a)}else u.connect(a);h.start(c,Math.max(0,this.base+l[0]-.003),l[1]+.006)}any(t,e){return t+Math.floor(Math.random()*e)}start(){if(this.ok){this.uyk=!1;try{if(this.ctx.state!=="running"&&this.ctx.resume){let t=this.ctx.resume();t&&t.catch&&t.catch(()=>{})}}catch{}}}setCar(t){this.v=Object.assign({},Xm,t||{})}setLevel(t){this.level=t;try{localStorage.setItem("buzrc.ses2",String(t))}catch{}if(this.ok){let e=this.ctx.currentTime;this.sus||this.cikis(oh[t],.05),this.btn.gain.setTargetAtTime(oh[t]*1.6,e,.02)}}next(){return this.setLevel((this.level+2)%3),this.level}pause(t){this.sus=t,this.muz.dur(t),this.ok&&this.cikis(t?0:oh[this.level],.04)}cikis(t,e){for(let n of[this.out,this.dog])n.gain.setTargetAtTime(t,this.ctx.currentTime,e)}uyu(t){if(!this.ok||!this.ctx.suspend||this.ctx.startRendering||t===this.uyk)return;this.uyk=t;let e=this.ctx;if(t)setTimeout(()=>{this.uyk&&e.state==="running"&&e.suspend().catch(()=>{})},90);else if(e.state==="suspended"&&e.currentTime>0){let n=e.resume();n&&n.catch&&n.catch(()=>{})}}update(t,e,n){if(!this.ok)return;let s=this.ctx,r=s.currentTime,a=(R,F,W=.035)=>R.setTargetAtTime(F,r,W),l=this.v,o=t.speed;this.live=n;let c=n?Xe(t.thr+(t.brk>0&&t.vf<.6?.55*t.brk:0),0,1):0,h=Xe(t.rpm/l.top,0,1.3);this.rs+=(h-this.rs)*(1-Math.exp(-e*22));let u=this.rs;this.wet+=((t.wet?1:0)-this.wet)*(1-Math.exp(-e*(t.wet?9:3)));let f=1-this.wet,d=l.perde*(.17+.9*Math.pow(u,.82))*(1-.035*(1-c)),g=Math.log(d),v=ii(Math.log(.4),Math.log(.55),g),p=ii(Math.log(.68),Math.log(.9),g),m=[1-v,v*(1-p),v*p];for(let R=0;R<3;R++)a(this.mot[R].r,Xe(d/rM[R],.25,3),.03),a(this.mot[R].g,Math.sqrt(m[R])*this.mot[R].k,.04);a(this.sub.r,Xe(d*.5,.08,1.5),.03),a(this.sub.g,l.alt*this.sub.k,.05);let _=c>.6&&Math.abs(c-this.th0)<.2;this.th0+=(c-this.th0)*(1-Math.exp(-e*3)),this.bik+=((_?1:0)-this.bik)*(1-Math.exp(-e/(_?2.2:.22)));let y=1-.36*this.bik,M=.26+.74*Math.pow(c,.7),E=this.muz.duzey?.84:1;a(this.mg,n?lM*E*y*l.motor*ii(.012,.11,u)*M*(.55+.45*Math.min(1,u))*(.25+.75*f):0,.045),a(this.nt,Xe(aM*d,120,5e3),.03);let S=(650+4700*Math.min(1.1,u)*(.42+.58*c)+700*c)*(.12+.88*f);a(this.mf[0],S,.05),a(this.mf[1],S*1.25,.05),a(this.gear.r,Xe(d*.92,.2,2.6),.03),a(this.gg,n?.24*E*y*l.disli*ii(.03,.32,u)*(.5+.5*Math.min(1,u))*(.6+.4*c)*f:0,.05),a(this.gf,1500+5e3*Math.min(1,u),.06),a(this.drv.r,Xe(Math.sqrt(l.perde)*(.78+.47*Math.min(1.1,u)),.6,1.5),.05),a(this.dg,n?.72*E*y*l.aktar*ii(.02,.25,u)*(.45+.55*c)*f:0,.05);let x=0,b=0,I=0,A=0,C=0,L=0,D=[0,0];for(let R=0;R<4;R++){let F=t.wh[R];if(!F.on)continue;C++;let W=Math.min(9,F.slip);F.t===2?I+=1:(L+=W,D[R%2]+=W,F.t===3?A+=1:F.t===0?x+=1:b+=1)}let U=L/4,z=(b+A)/4,B=n||o>.5?1:0;for(let R=0;R<2;R++){let F=this.scr[R],W=D[R]/2;a(F.g,B*F.k*1.2*ii(.7,6.5,W)*(.75+.5*z)*f,.05),a(F.r,Xe(.82+.045*W+.008*o+.03*R,.8,1.4),.08)}a(this.roll.g,B*this.roll.k*.55*(C/4)*ii(.8,13,o)*(x+b+A>0?1:.3),.07),a(this.roll.r,Xe(.55+.03*o,.5,1.1),.1),a(this.rollF,500+75*o,.1),a(this.crk.g,B*this.crk.k*(.55*(b/4)*ii(1,10,o)+1.1*(A/4)*(.5+.5*ii(0,5,o))),.06),a(this.crk.r,Xe(.85+.02*o,.8,1.3),.1),a(this.snw.g,B*this.snw.k*1.3*(I/4)*ii(.4,7,o+U),.05),a(this.snw.r,Xe(.85+.025*o,.8,1.35),.1),I>this.sn0&&o>2.5&&n&&this.play(this.any("kar",5),Xe(.25+.05*o,.3,.9),Ce(.9,1.15),Ce(-.3,.3)),this.sn0=I,this.hv=C===0&&!t.wet?this.hv+e:0,C?this.vu=!1:n&&!this.vu&&this.hv>.05&&o>4&&t.v[1]>.8&&(this.vu=!0,this.play("vuu",Xe(.6+.08*o,.7,1.4),Ce(.86,1.04),Ce(-.15,.15))),this.muz.su(n&&!!t.wet),this.muz.tik(),a(this.air.g,this.air.k*.22*ii(2.5,17,o)*(.3+.7*f),.25),a(this.air.r,Xe(.85+.012*o,.8,1.15),.3);let N=.75+.22*Math.sin(r*.13)+.13*Math.sin(r*.31+1);a(this.wind[0],N,.6),a(this.wind[1],N*.9,.6),this.servoT-=e;let k=Math.abs(t.steer-this.st)/Math.max(e,.001);this.st=t.steer,n&&k>2.6&&this.servoT<=0&&!t.wet&&(this.servoT=Ce(.16,.3),this.play(this.any("servo",4),Xe(.14+.03*k,.16,.42)*l.motor,Ce(.92,1.12),0,0,this.inc)),this.pingT-=e*(n?.6+.9*ii(3,14,o):.35),this.pingT<0&&(this.pingT=Ce(11,24),this.sing(Ce(.5,1)))}sing(t=1,e=0){this.play(this.any("ping",5),.3*t,Ce(.72,1.12),Ce(-.7,.7),e,this.far)}kirinti(t){let e=3+Math.floor(4*t),n=.03;for(let s=0;s<e;s++)n+=Ce(.025,.09),this.play(this.any("cat",4),Ce(.1,.26)*(.55+.6*t),Ce(1.7,2.7),Ce(-.6,.6),n)}land(t,e){let n=this.v.tok;this.play(this.any("tok",5),Xe(.82+1.05*t,0,1.9)*n,Ce(.86,1.08)/(.75+.25*n)),t>.4&&this.play(Math.random()<.5?"gum1":"gum2",Xe(.45+.9*t,0,1.4)*n,Ce(.86,1.1)),e?this.play(this.any("kar",5),.7+.5*t,Ce(.85,1.05)):t>.42&&(this.play("gum0",.42+.6*t,Ce(.85,1.1)),this.kirinti(t),t>.6&&Math.random()<.7&&this.sing(1.3,.12)),this.muz.kis(1.5+3*t,.09,.2)}hit(t){this.play(this.any("carp",6),Xe(.36+.38*t,0,.95),Ce(.88,1.12),Ce(-.25,.25)),t>1.4&&this.play("gum1",.7,Ce(.95,1.15)),this.muz.kis(2+2*Math.min(1.5,t),.08,.2)}crack(t=1){this.play(this.any("cat",6),Xe(.5+.5*t,0,1.05),Ce(.82,1.25),Ce(-.35,.35)),Math.random()<.35*t&&this.kirinti(.25)}splash(){if(this.ok){let t=this.sug.gain,e=this.ctx.currentTime;t.cancelScheduledValues(e),t.setValueAtTime(1,e),t.setTargetAtTime(.36,e+.55,.1)}this.play("su0",1.35,1,0,0,this.sug),this.play(Math.random()<.5?"su2":"su3",.75,Ce(.9,1.05),Ce(-.3,.3),.07),this.play(this.any("cat",6),.65,.8,0,.02),this.play("kab",.4,Ce(.94,1.06),0,.5),this.muz.kis(5,.3,.35)}geri(){this.muz.su(!1),this.play("bip",.8,1.12,0,.02,this.ui)}beep(t){this.play(t?"basla":"say",1,1,0,0,this.ui)}arm(){this.play("bip",.9,1,0,0,this.ui)}lap(t,e){this.muz.kis(3,.25,.3),this.play(t?"turiyi":"tur",1.25,1,0,0,this.ui),e&&(this.play("can",.85,1,0,this.muz.sekizlik(.22)||.25),this.muz.mod("son"))}finish(t){this.muz.mod("bitti"),this.play(t?"rekor":"bitis",1.5,1,0,.12,this.ui)}ters(){this.play("ters",1,1,0,0,this.ui)}tikla(t=0,e=0){this.play(t===1?"sec":t===2?"cik":"tik",1,Math.pow(2,[0,2,4,7,9,12,14,16][e%8]/12),0,0,this.btn)}};var Fn=[1,.85,.72,.6,.5,.42,.35],cM=[16.67,13.33,11.11,10,8.33,6.94,6.06];function qm(i,t={}){let e=Fn.length,n=t.budget||42e5,s=m=>{let _=0;for(;_<e-1&&i*Fn[_]*Fn[_]>m*1.06;)_++;return _},r=s(n),a=[],l=0,o=20,c=0,h=0,u=0,f=12,d=-1,g=16.67,v=-1,p=0;return{get scale(){return Fn[r]},get level(){return r},get probing(){return d>=0},get wait(){return f},get ref(){return v},resize(m){let _=i*Fn[r]*Fn[r];i=m,r=s(Math.max(_,1)),a=[],l=0,o=8,c=0,h=0,u=0,d=-1,v=-1},cap(m){return v<0||v>=r||Math.abs(m-33.33)>2.4||Math.abs(p-33.33)>2.4?!1:(r=v,v=-1,a=[],l=0,o=8,c=0,h=0,u=0,d=-1,!0)},feed(m){if(o>0){if(o--,c+=m,c<700)return!1;o=0}a.push(m),l+=m;let _=a.length;if(_<(d>=0?12:30)&&!(l>=1200&&_>=8))return!1;a.sort((S,x)=>S-x);let y=a[_>>1],M=l;a=[],l=0,y<g&&(g=Math.max(6,y));let E=r;if(d>=0)y>Math.max(g*1.13,g+1.6)?(r=d,f=Math.min(300,Math.max(20,f)*3)):f=Math.max(6,f*.5),d=-1,u=0,h=0;else if(y>40&&r<e-1){v<0&&(v=r,p=y);let S=Fn[r]*Fn[r]*15.5/y*1.15,x=Math.min(e-1,r+2);for(;x<e-1&&Fn[x]*Fn[x]>S;)x++;r=x,h=0,u=0}else if(y>19.5&&r<e-1)v<0&&(v=r,p=y),u=0,++h>=2&&(r++,h=0);else{h=0,y<=19.5&&(v=-1);let S=cM.some(x=>Math.abs(g-x)<x*.035);r>0&&S&&y<Math.max(g*1.05,g+.7)?(u+=M/1e3,u>=f&&(d=r,r--,u=0)):u=0}return r!==E?(o=d>=0?6:8,c=0,!0):!1}}}var Pf=new URLSearchParams(location.search),Km=location.hash||"",Ym=Pf.has("tel")?Pf.get("tel"):(/tel=?([01])/.exec(Km)||[])[1],hM=i=>{try{return matchMedia(i).matches}catch{return!1}},uM=(navigator.maxTouchPoints||0)>0&&hM("(pointer:coarse)"),$e=Ym!=null?Ym!=="0":uM,Zm=Pf.has("olc")||/olc/.test(Km);function Jm(i){let t={steer:0,throttle:0,brake:0,hand:0},e=i.querySelector(".dky"),n=e.firstElementChild,s={gaz:i.querySelector("#dkgaz"),fren:i.querySelector("#dkfren"),el:i.querySelector("#dkel")},r=58,a=new Map,l=null,o=0,c=!1,h=(v,p)=>{let m=null,_=30;for(let y in s){let M=s[y].getBoundingClientRect(),E=Math.hypot(v-M.left-M.width/2,p-M.top-M.height/2)-M.width/2;E<_&&(_=E,m=y)}return m},u=()=>{let v=new Set(a.values());t.throttle=v.has("gaz")?1:0,t.brake=v.has("fren")?1:0,t.hand=v.has("el")?1:0;for(let p in s)s[p].classList.toggle("bas",v.has(p))},f=v=>{let p=v/r,m=Math.abs(p);t.steer=m<.08?0:-Math.sign(p)*Math.pow((m-.08)/.92,1.2),n.style.transform="translateX("+v.toFixed(1)+"px)"},d=(v,p)=>{let m=i.getBoundingClientRect();e.style.left=v-m.left+"px",p!=null&&(e.style.top=p-m.top+"px")},g=v=>{v===l?(l=null,f(0),e.classList.remove("tut"),e.style.left=e.style.top=""):a.delete(v)&&u()};i.addEventListener("pointerdown",v=>{if(v.pointerType==="mouse")return;v.preventDefault();try{i.setPointerCapture(v.pointerId)}catch{}let p=v.clientX,m=v.clientY,_=h(p,m);!_&&l===null&&p<innerWidth/2!==c?(l=v.pointerId,o=p,d(p,m),e.classList.add("tut"),f(0)):(a.set(v.pointerId,_),u())}),i.addEventListener("pointermove",v=>{if(v.pointerId===l){let p=v.clientX-o;p>r?(o=v.clientX-r,p=r,d(o)):p<-r&&(o=v.clientX+r,p=-r,d(o)),f(p)}else if(a.has(v.pointerId)){let p=h(v.clientX,v.clientY);p!==a.get(v.pointerId)&&(a.set(v.pointerId,p),u())}});for(let v of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(v,p=>g(p.pointerId));return i.addEventListener("contextmenu",v=>v.preventDefault()),i.addEventListener("touchstart",v=>v.preventDefault(),{passive:!1}),{S:t,reset(){l=null,a.clear(),u(),f(0),e.classList.remove("tut"),e.style.left=e.style.top=""},get ters(){return c},set ters(v){c=!!v}}}var{clamp:ch,smooth:dr}=In,fM=i=>Math.atan2(Math.sin(i),Math.cos(i)),dM=(i,t,e,n)=>{let s=i[0]-t,r=(i[1]+e*s)*n,a=Math.exp(-e*n);return i[0]=t+(s+r)*a,i[1]=(i[1]-e*r)*a,i[0]},pM={yon:4.6,yol:.62,ileri:.3,yer:3.4,bak:5,boy:2.6,uzak:2.6,yan:2.2,yatma:2.2,fov:1.8,kar:7,in:3};function $m(i=pM){let t={},e={p:[0,0,0],l:[0,0,0],fov:62,yatma:0},n=!0;function s(r,{c:a,P:l,K:o,h0:c,blend:h=1,orbit:u=0,aim:f={nx:0,ny:0},en:d=1.6,fovSimdi:g=62}){let v=(Mt,Gt,ie)=>n||!t[Mt]?(t[Mt]=[Gt,0],Gt):dM(t[Mt],Gt,ie,r),p=a.R,m=a.speed,_=a.vf||0,y=ch(m/13,0,1),M=p[2],E=p[8],S=Math.hypot(M,E)||1;M/=S,E/=S;let x=dr(1.2,5,m)*dr(0,2,_)*.72;m>.5&&(M=M*(1-x)+a.v[0]/m*x,E=E*(1-x)+a.v[2]/m*x);let b=Math.hypot(M,E)||1;M/=b,E/=b;let I=De(a.s+1+m*i.ileri),A=dr(.35,.85,M*I.tx+E*I.tz)*dr(2,6,m)*i.yol;M=M*(1-A)+I.tx*A,E=E*(1-A)+I.tz*A;let C=t.yon&&!n?t.yon[0]:Math.atan2(M,E),L=v("yon",C+fM(Math.atan2(M,E)-C),i.yon),D=Math.sin(L),U=Math.cos(L),z=ch(l[1]-c,-.05,3),B=v("yer",z>0?z*.3:z,i.yer),N=v("bak",z>0?z*.72:z,i.bak),k=c+N,R=dr(-24,-8,Ae(a.s,Ee.s0))*(1-dr(-2,5,Ae(a.s,Ee.s1))),F=v("boy",(.37-.06*y)*o.yuk*(1-R)+1.02*R,i.boy),W=v("uzak",(.84+.2*y)*o.uzak+.62*R,i.uzak),Q=v("on",1.25+.5*y+.9*R,i.uzak),st=v("bh",.08*o.yuk*(1-R),i.boy),X=v("yan",ch(-a.w[1]*.075*y,-.2,.2),i.yan),rt=v("fov",62+10*y*y,i.fov),ot=e.p,_t=e.l;ot[0]=l[0]-D*W+U*X,ot[1]=B+F,ot[2]=l[2]-U*W-D*X,_t[0]=l[0]+D*Q,_t[1]=k+st,_t[2]=l[2]+U*Q;let pt=v("nx",f.nx,6),Pt=v("ny",f.ny,6);if(h<1){let Mt=(1.55+.25*Math.sin(u*.7))*o.uzak,Gt=Math.sin(u)*Mt,ie=-c+(.3+.08*Math.sin(u*.43))*o.yuk,Wt=Math.cos(u)*Mt,Ue=Math.hypot(Gt,ie,Wt),ge=Math.tan(g*Math.PI/360),sn=h*h*(3-2*h),se=(rn,ye)=>rn+(ye-rn)*sn;ot[0]=se(l[0]+Gt,ot[0]),ot[1]=se(k+ie,ot[1]),ot[2]=se(l[2]+Wt,ot[2]),_t[0]=se(l[0]-Math.cos(u)*Ue*pt*ge*d,_t[0]),_t[1]=se(k+.04-Ue*Pt*ge,_t[1]),_t[2]=se(l[2]+Math.sin(u)*Ue*pt*ge*d,_t[2]),rt=se(50,rt)}let te=0;if(h>0)for(let Mt=0;Mt<12;Mt++){let Gt=Mt*.5,ie=Ls(ot[0]+D*Gt,ot[2]+U*Gt)+.16-ot[1];ie>0&&(te=Math.max(te,ie*(1-dr(1.2,5.6,Gt))))}else te=Math.max(0,Ls(ot[0],ot[2])+.16-ot[1]);return ot[1]+=v("kar",te,te>(t.kar?t.kar[0]:0)?i.kar:i.in),ot[1]=Math.max(ot[1],Ls(ot[0],ot[2])+.09),e.fov=rt,e.yatma=v("yatma",ch(a.beta*.07*y,-.05,.05),i.yatma)*h,n=!1,e}return{yaz:s,S:t,get init(){return!n},set init(r){n=!r}}}var{clamp:No,smooth:Jw}=In,Dt=i=>document.getElementById(i),ps=new URLSearchParams(location.search),Os=3,vh=location.hash==="#demo"||ps.has("demo"),jm=ps.has("elle"),_a=ps.get("kalite"),fs=i=>{if(i==null||!isFinite(i))return"\u2013";let t=Math.floor(i/60),e=i-t*60;return(t?t+":"+(e<10?"0":""):"")+e.toFixed(2).replace(".",",")},Ye=(i,t)=>{i._t!==t&&(i._t=t,i.textContent=t)},mM=0,Vf=i=>{if(i=String(i&&i.message||i||""),!i||/ResizeObserver/.test(i)||mM++)return;let t=Dt("hata");t&&(t.textContent="Bir hata oldu: "+i.slice(0,200),t.hidden=!1)},l0=(i,t)=>/oyun\.js/.test(String(t||"")+" "+String(i&&i.stack||""));addEventListener("error",i=>{l0(i.error,i.filename)&&Vf(i.error||i.message)});addEventListener("unhandledrejection",i=>{l0(i.reason)&&Vf(i.reason)});var ks=Dt("c"),Re=new Vc({canvas:ks,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});Re.autoClear=!1;Re.outputColorSpace=Ks;Re.toneMapping=ti;Re.setClearColor(10466516,1);var dh=[];Re.debug.onShaderError=(i,t,e,n)=>{let s=i.getShaderInfoLog(n)||i.getShaderInfoLog(e)||i.getProgramInfoLog(t);dh.push(s),console.error("g\xF6lgelendirici hatas\u0131: "+s),Vf("ekran kart\u0131 sahnenin bir par\xE7as\u0131n\u0131 \xE7izemedi ("+String(s).split(`
`)[0].slice(0,120)+")")};ks.addEventListener("webglcontextlost",i=>{i.preventDefault();try{mr(!0)}catch{}let t=Dt("hata");t&&(t.textContent="G\xF6r\xFCnt\xFC ba\u011Flant\u0131s\u0131 koptu. Geri gelmezse sayfay\u0131 yenile.",t.hidden=!1)});ks.addEventListener("webglcontextrestored",()=>location.reload());var Bi=new Ai,he=new Mn(62,1.6,.06,9e3),ls=new Mn;ls.matrixAutoUpdate=!1;ls.matrixWorldAutoUpdate=!1;ls.layers.set(nn);var Ln={uRefl:{value:null},uReflZ:{value:null},uReflM:{value:new ae},uReflK:{value:new Xt},uReflS:{value:new bt},uCarA:{value:[0,1,2,3].map(()=>new Xt(0,0,9,0))},uCarB:{value:[0,1,2,3].map(()=>new Xt(0,1,.003,0))},uCarC:{value:[0,1,2,3].map(()=>new Xt(.115,.235,.152,.172))},uCars:{value:1},uGolge:{value:null}},Gf=ps.get("hdr")!=="0"&&(Re.extensions.has("EXT_color_buffer_half_float")||Re.extensions.has("EXT_color_buffer_float")),Lo=Gf?dn:Je;wo.type=Lo;var Mh=4;try{let i=Re.getContext(),t=i.getInternalformatParameter(i.RENDERBUFFER,Gf?i.RGBA16F:i.RGBA8,i.SAMPLES);Mh=ps.has("msaa")?+ps.get("msaa"):t&&t.length?Math.max(...t):0}catch{}wo.msaa=Math.min(4,Mh);var gM=[4,4,2,2,0,0,0],vM=[.6,.6,.52,.5,.46,.42,.4];$e&&document.documentElement.classList.add("touch");var cs,gr,as,xh,Lf=0,Df=0,ki=1,Qm=0,Bn=null,c0=new _e;c0.setAttribute("position",new Ht(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var Wf=(i,t)=>{let e=new ee({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:i}),n=new Kt(c0,e);n.frustumCulled=!1;let s=new Ai;return s.add(n),{s,u:t,run(r){Re.setRenderTarget(r),Re.render(s,he)}}},Nf=Wf("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++){ vec2 o = vec2(float(i/2)*2.-1., mod(float(i), 2.)*2.-1.)*px; vec3 s = min(texture2D(t, vU+o).rgb, vec3(6.)); float l = max(s.r, max(s.g, s.b)); c += s*smoothstep(.85, 1.35, l); } gl_FragColor = vec4(c*.25, 1.); }",{t:{value:null},px:{value:new bt}}),ua=Wf("uniform sampler2D t; uniform vec2 d; varying vec2 vU; void main(){ vec3 c = texture2D(t, vU).rgb*.227; c += (texture2D(t, vU+d*1.385).rgb+texture2D(t, vU-d*1.385).rgb)*.316; c += (texture2D(t, vU+d*3.231).rgb+texture2D(t, vU-d*3.231).rgb)*.070; gl_FragColor = vec4(c, 1.); }",{t:{value:null},d:{value:new bt}}),vr=Wf(`uniform sampler2D t, b; uniform vec4 k; varying vec2 vU;
  float h(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  void main(){ vec3 c = texture2D(t, vU).rgb+texture2D(b, vU).rgb*.30; c *= k.x; vec2 q = vU-.5; c *= 1.-k.y*dot(q, q)*1.6;
    const float a = .55; c = mix(c, a+(1.-a)*tanh((c-a)/(1.-a)), step(a, c)); c = mix(c*12.92, 1.055*pow(max(c, vec3(1e-5)), vec3(1./2.4))-.055, step(.0031308, c));
    c += (h(gl_FragCoord.xy+k.z)-.5)/255.; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},b:{value:null},k:{value:new Xt(1.12,.16,0,0)}});function h0(){let i=Math.min(window.devicePixelRatio||1,2),t=Math.max(2,Math.round(ks.clientWidth*i)),e=Math.max(2,Math.round(ks.clientHeight*i));if(t===Lf&&e===Df&&cs&&Qm===ki)return;(t!==Lf||e!==Df)&&(_a||(Bn?Bn.resize(t*e):Bn=qm(t*e,$e?{budget:115e4}:{}),ki=Bn.scale));let n=$e?_a?Math.max(0,Fn.findIndex(h=>h<=ki+.001)):Bn.level:0;Lf=t,Df=e,Re.setSize(t,e,!1);let s=Math.max(2,Math.round(t*ki)),r=Math.max(2,Math.round(e*ki));for(let h of[cs,gr,as,xh])h&&h.dispose();cs=new Ge(s,r,{type:Lo,samples:Math.min(Mh,$e?gM[n]:4),depthBuffer:!0}),Qm=ki;let a=$e?vM[n]:.6,l=Math.max(2,Math.round(s*a)),o=Math.max(2,Math.round(r*a));gr=new Ge(l,o,{type:Lo,generateMipmaps:!0,minFilter:fn,magFilter:be,depthTexture:new fi(l,o,Wn)});let c={type:Lo,depthBuffer:!1,minFilter:be,magFilter:be};as=new Ge(s>>2||1,r>>2||1,c),xh=new Ge(s>>2||1,r>>2||1,c),Ln.uRefl.value=gr.texture,Ln.uReflZ.value=gr.depthTexture,Ln.uReflS.value.set(l,o),he.aspect=t/e,he.updateProjectionMatrix()}var Uf=new ae().makeScale(1,-1,1),xM=new ae().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Co(){h0(),he.updateMatrixWorld(),ls.projectionMatrix.copy(he.projectionMatrix),ls.projectionMatrixInverse.copy(he.projectionMatrixInverse),ls.matrixWorld.copy(he.matrixWorld).premultiply(Uf),ls.matrixWorldInverse.copy(he.matrixWorldInverse).multiply(Uf),Ln.uReflM.value.copy(xM).multiply(he.projectionMatrix).multiply(he.matrixWorldInverse).multiply(Uf),Ln.uReflK.value.set(he.near,he.far,.5/Math.tan(he.fov*Math.PI/360),he.aspect),rs.value=1,Re.setRenderTarget(gr),Re.clear(),Re.render(Bi,ls),rs.value=0,Re.setRenderTarget(cs),Re.clear(),Re.render(Bi,he),Nf.u.t.value=cs.texture,Nf.u.px.value.set(1/cs.width,1/cs.height),Nf.run(as),ua.u.t.value=as.texture,ua.u.d.value.set(1/as.width,0),ua.run(xh),ua.u.t.value=xh.texture,ua.u.d.value.set(0,1/as.height),ua.run(as),vr.u.t.value=cs.texture,vr.u.b.value=as.texture,vr.u.k.value.z=performance.now()%1e3*.37,vr.run(null)}var It=new Jc,Ut=new lh,ds=new ih,Yn={},qe,zi,Of,_h,Bf,$t="load",us=!1,da=0,yh=0,u0=0,Us=0,pa=0,ga=[],ya=null,hh=0,Zn=0,mn=null,os={},le=Pn[0],hs=0,kf=[0,1,2,3,4,5].map(()=>new Xt(0,0,-99,0)),_M=0,zf=(i,t,e)=>{kf[_M++%6].set(i,t,Zn,e)},si={p:[0,0,0],q:[0,0,0,1],e:[0,0,0,0],a:[0,0,0,0],st:0},On={p:[0,0,0],q:[0,0,0,1],v:[0,0,0],wh:[0,1,2,3].map(()=>({e:0,ang:0})),steer:0,brk:0},Oo=()=>{let i=It.car;for(let t=0;t<3;t++)si.p[t]=i.p[t];for(let t=0;t<4;t++)si.q[t]=i.q[t],si.e[t]=i.wh[t].e,si.a[t]=i.wh[t].ang;si.st=i.steer};function yM(i){let t=It.car,e=1-i;for(let a=0;a<3;a++)On.p[a]=si.p[a]*e+t.p[a]*i,On.v[a]=t.v[a];let n=0;for(let a=0;a<4;a++)n+=si.q[a]*t.q[a];let s=n<0?-1:1,r=0;for(let a=0;a<4;a++)On.q[a]=si.q[a]*e+t.q[a]*i*s,r+=On.q[a]**2;r=1/Math.sqrt(r);for(let a=0;a<4;a++)On.q[a]*=r;for(let a=0;a<4;a++){On.wh[a].e=si.e[a]*e+t.wh[a].e*i;let l=t.wh[a].ang-si.a[a];l>3.14&&(l-=6.283185307),l<-3.14&&(l+=6.283185307),On.wh[a].ang=si.a[a]+l*i}On.steer=si.st*e+t.steer*i,On.brk=t.brk}var t0=!0,Bs=null;function MM(){if(ya)return ya(It.car);let i=(Yn.ArrowLeft||Yn.KeyA?1:0)-(Yn.ArrowRight||Yn.KeyD?1:0),t=Yn.ArrowUp||Yn.KeyW?1:0,e=Yn.ArrowDown||Yn.KeyS?1:0,n=Yn.Space?1:0,s=null;if(t0&&navigator.getGamepads)try{s=navigator.getGamepads()[0]}catch{t0=!1}if(s&&s.connected){let r=s.axes[0]||0;Math.abs(r)>.08&&(i=-r),t=Math.max(t,s.buttons[7]?s.buttons[7].value:0),e=Math.max(e,s.buttons[6]?s.buttons[6].value:0),s.buttons[0]&&s.buttons[0].pressed&&(n=1)}if(Bs){let r=Bs.S;r.steer&&(i=r.steer),t=Math.max(t,r.throttle),e=Math.max(e,r.brake),r.hand&&(n=1)}return{steer:i,throttle:t,brake:e,hand:n}}var Ma=$m(),SM=new H,Hf={nx:.45,ny:-.1};function Uo(){let i=Dt("menu").hidden?Dt("son").hidden?null:Dt("son"):Dt("menu"),t=ks.clientWidth||1,e=ks.clientHeight||1,n=t*.72,s=e*.56;if(i){let r=i.firstElementChild.getBoundingClientRect();t-r.right>=.34*t?(n=(r.right+t)/2,s=e*.56):r.top>=.2*e?(n=t/2,s=r.top*.62):(n=t/2,s=Math.max(r.top*.6,e*.1))}Hf.nx=n/t*2-1,Hf.ny=1-s/e*2}var bM=i=>he.aspect>=1.45?i:Math.min(98,Math.atan(Math.tan(i*Math.PI/360)*1.45/he.aspect)*360/Math.PI);function f0(i){let t=Ma.yaz(i,{c:It.car,P:On.p,K:le.kam,h0:le.fiz.h0,blend:Us,orbit:u0,aim:Hf,en:he.aspect,fovSimdi:he.fov});he.position.set(t.p[0],t.p[1],t.p[2]),he.up.set(0,1,0),he.lookAt(SM.set(t.l[0],t.l[1],t.l[2])),he.rotateZ(t.yatma);let e=bM(t.fov);Math.abs(he.fov-e)>.01&&(he.fov=e,he.updateProjectionMatrix())}var Kn={lap:Dt("tur"),lt:Dt("turs"),tt:Dt("top"),v:Dt("hiz"),b:Dt("eniyi"),msg:Dt("msg"),big:Dt("say")},ma=0,e0=-9,Do=(i,t=1.6)=>{Ye(Kn.msg,i),Kn.msg.hidden=!i,ma=t};function va(i){for(let t of["yuk","menu","son","dur"])Dt(t).hidden=t!==i;Dt("hud").hidden=!($t==="race"||$t==="count"||$t==="finish"&&i!=="son")}function n0(){$t="menu",qe.U.uSnow.value=.3,Ut.muz.mod("menu"),It.reset(),Oo(),Us=0,Ma.init=!1,ds.clear(),zi.userData.clear(),va("menu"),Xf(),Uo(),$e||Dt("basla").focus()}function pr(i,t=hs){le=lf(i),hs=(t%lr.length+lr.length)%lr.length,It.setCar(le.fiz),Oo(),pa=It.ev.length,qe.setCar(le,lr[hs][1],lr[hs][2]),Ut.setCar(le.ses),Ln.uCarC.value[0].set(le.gor.golge[0],le.gor.golge[1],le.fiz.tw,le.fiz.wb),Ln.uCarB.value[0].z=.003*(le.fiz.r/.078)**2,mn=os[le.id]||null,ds.clear(),zi&&zi.userData.clear(),Ma.init=!1;try{localStorage.setItem("buzrc.arac",le.id),localStorage.setItem("buzrc.renk",String(hs))}catch{}Xf()}var i0=()=>{let i=ps.get("arac");try{i=i||localStorage.getItem("buzrc.arac")}catch{}return lf(i||"buggy").id},s0=i=>"rgb("+i.map(t=>Math.round(255*Math.pow(Math.min(1,t*1.15),1/2.2))).join(",")+")";function Xf(){let i=Dt("araclar"),t=Dt("renkler");i&&(i.childElementCount||(Pn.forEach(e=>{let n=document.createElement("button");n.type="button",n.textContent=e.kisa,n.setAttribute("role","radio"),n.dataset.id=e.id,n.onclick=()=>{$t==="menu"&&(Ut.start(),pr(e.id),Ut.arm())},i.append(n)}),lr.forEach((e,n)=>{let s=document.createElement("button");s.type="button",s.setAttribute("role","radio"),s.setAttribute("aria-label",e[0]),s.title=e[0],s.style.background="linear-gradient(135deg,"+s0(e[1])+" 0 62%,"+s0(e[2])+" 62%)",s.onclick=()=>{$t==="menu"&&(Ut.start(),pr(le.id,n),Ut.tikla(1,n))},t.append(s)}),Dt("guc").replaceChildren(...jp.map(e=>{let n=document.createElement("div"),s=document.createElement("span"),r=document.createElement("i"),a=document.createElement("b");return s.textContent=e,r.append(a),n.append(s,r),n}))),[...i.children].forEach(e=>{let n=e.dataset.id===le.id;e.setAttribute("aria-checked",n),e.tabIndex=n?0:-1}),[...t.children].forEach((e,n)=>{e.setAttribute("aria-checked",n===hs),e.tabIndex=n===hs?0:-1}),Ye(Dt("aracad"),qe&&!qe.hazir(le.id)?le.ad+" iniyor\u2026":le.ad+" \xB7 "+le.tur+" \xB7 "+le.kmh+" km/sa"),[...Dt("guc").children].forEach((e,n)=>{e.lastChild.firstChild.style.width=le.guc[n]*20+"%"}),Ye(Dt("rekor"),mn?le.kisa+" ile en iyi s\xFCren "+fs(mn.t)+" \xB7 en iyi tur "+fs(mn.l):""),Uo())}function ri(){if($t!=="count"){if(Ut.start(),!qe.hazir(le.id)){if(!ri.b){ri.b=!0;let i=le.id;qe.yukle(i).then(()=>{ri.b=!1,le.id===i&&($t==="menu"||$t==="finish")&&ri()},()=>{ri.b=!1})}return}if(v0()){xr=!0,Dt("cevir").hidden=!1;return}xr=!1,Sh=Fo=0,It.reset(),Oo(),ds.clear(),zi.userData.clear(),ga=[],pa=It.ev.length,$t="count",da=Po=0,xa=performance.now(),us=!1,va(""),Kn.big.hidden=!1,Ye(Kn.big,"3"),qe.U.uSnow.value=.3,Ut.pause(!1),Ut.muz.mod("say"),Ut.beep(0),Do("")}}function EM(){$t="finish",yh=0,It.run=!1;let i=It.total,t=It.best,e=!1;!vh&&(!mn||i<mn.t)?(mn={t:i,l:mn?Math.min(mn.l,t):t},e=!0):!vh&&mn&&t<mn.l&&(mn.l=t),mn&&(os[le.id]=mn);try{localStorage.setItem("buzrc.eniyi."+2+"."+le.id,JSON.stringify(mn))}catch{}Ut.finish(e),Ye(Dt("sons"),fs(i)),Ye(Dt("sonr"),le.ad+" \xB7 "+(e?"yeni en iyi s\xFCren":mn?"en iyi s\xFCren "+fs(mn.t):"")),Dt("sont").replaceChildren(...ga.map((n,s)=>{let r=document.createElement("li");return r.textContent="Tur "+(s+1)+"  "+fs(n),n===Math.min(...ga)&&(r.className="iyi"),r})),Ye(Dt("sond"),(It.falls?It.falls+" kez suya d\xFC\u015Ft\xFCn \xB7 ":"Suya hi\xE7 d\xFC\u015Fmedin \xB7 ")+"en y\xFCksek h\u0131z "+Math.round(It.maxV*3.6)+" km/sa"+(Zm&&Fo?" \xB7 "+Math.round(1e3*Fo/Sh)+" kare/sn, kalite "+(Bn&&!_a?Bn.level+1:"\u2013")+"/"+Fn.length+(Fs?", 30 s\u0131n\u0131r\u0131":""):""))}var uh=0,r0=-9;function wM(i){let t=It.car;if($t!=="race"||It.pen>0||t.wet){uh=0;return}let e=De(t.s);uh=t.v[0]*e.tx+t.v[2]*e.tz<-1.2?uh+i:0,uh>1.2&&ma<=.12&&(Do("Ters y\xF6n",.8),Zn-r0>1.5&&(r0=Zn,Ut.ters()))}function TM(){let i=It.car;for(;pa<It.ev.length;pa++){let t=It.ev[pa];if(t.k==="splash")ds.splash(t.x,t.z,i.v[0],i.v[2],No(t.v/8,.5,1.3)),zf(t.x,t.z,1),Ut.splash();else if(t.k==="fall")Do("Suya d\xFC\u015Ft\xFCn \xB7 3 sn",2.6);else if(t.k==="back"){for(let e=0;e<4;e++)zi.userData.cut(e);Ma.init=Us<1?Ma.init:!1,Oo(),Ut.geri()}else t.k==="lap"?(ga.push(It.last),It.lap<=Os&&Ut.lap(ga.length>1&&It.last<=Math.min(...ga),It.lap===Os),It.lap<=Os&&Do("Tur "+(It.lap-1)+" \xB7 "+fs(It.last)+(It.lap===Os?" \xB7 son tur":""),2.4)):t.k==="air"&&t.a>.34&&Do(t.a.toFixed(2).replace(".",",")+" sn havada",1.3)}It.ev.length>400&&(It.ev.length=0,pa=0)}function Io(i){let t=It.car,e=$t==="race"||$t==="count"||$t==="finish";ds.wheel(t,i);{let n=qe.U.uSnow;if(t.wet)n.value=Math.max(.12,n.value-i*.6);else if(e&&$t!=="count"){let s=0;for(let r of t.wh)r.on&&(s+=r.t===2?.02:Math.min(r.slip,4)*.0016);n.value=Math.min(1,n.value+s*i)}}for(let n=0;n<4;n++){let s=t.wh[n];if(!s.on||s.t===3||s.t===4||s.t<0){zi.userData.cut(n);continue}let r=s.t===2?.7:No((s.slip-.6)*.16,0,.6)+(s.t===1?.09:0);if(r<.03){zi.userData.cut(n);continue}let a=n<2?t.R[2]*Math.cos(t.steer)+t.R[0]*Math.sin(t.steer):t.R[2],l=n<2?t.R[8]*Math.cos(t.steer)+t.R[6]*Math.sin(t.steer):t.R[8],o=qe.kay(n),c=s.gx+t.R[0]*o[0]+t.R[2]*o[1],h=s.gz+t.R[6]*o[0]+t.R[8]*o[1];zi.userData.add(n,c,s.gy+.0025,h,a,l,le.gor.iz,r),s.f>=0&&Zn-hh>.09&&It.fl[s.f].load<.25&&(hh=Zn,Ut.crack(.5+Math.random()*.5),Math.random()<.5&&zf(s.gx,s.gz,.25))}for(let n of t.wh)n.on&&n.f>=0&&Zn-hh>.11&&It.fl[n.f].load<.3&&(hh=Zn,Ut.crack(.5+Math.random()*.5),zf(n.gx,n.gz,.3));if(t.land>.5&&!Io.l){let n=0;for(let s of t.wh)s.on&&s.t===2&&n++;ds.puff(t.p[0],Math.max(0,t.p[1]-le.fiz.h0),t.p[2],t.v[0],t.v[2],26,1.1),Ut.land(Math.min(1,t.land),n>1)}Io.l=t.land>.3,t.hit>.9&&!Io.h&&Ut.hit(t.hit),Io.h=t.hit>.5,ds.update(i),Ut.update(t,i,e&&!us)}var ph=0,Po=0;function mh(i,t=!0){let e=ph?Math.min(ph,1.5):i;if(ph=0,Zn+=i,$t==="count"){let l=Math.floor(da/ah),o=Ut.muz.sayimYeri();Po+=e,da=Math.max(da,o===null?Po:Math.max(Math.min(o,Po),Po-.8)),Us=Math.min(1,Us+i/1.7);let c=Math.floor(da/ah);c!==l&&c<3&&(Ye(Kn.big,String(3-c)),Ut.beep(0)),da>=Ao&&($t="race",It.run=!0,Ye(Kn.big,"Ba\u015Fla"),Ut.muz.mod("yaris"),Ut.beep(1),ma=0,setTimeout(()=>{Kn.big.hidden=!0},900))}$t==="finish"&&(yh+=i,Us=Math.max(0,Us-i/2.2),yh>1.6&&Dt("son").hidden&&(va("son"),Uo(),$e||Dt("tekrar").focus())),($t==="menu"||$t==="finish"||Us<1)&&(u0+=i*.2);let n=$t==="race"?MM():{steer:0,throttle:0,brake:0};It.acc+=Math.min(i,.1);let s=0;for(;It.acc>=cr&&s<40;)Oo(),It.tick(ya&&$t==="race"?ya(It.car):n),It.acc-=cr,s++;s===40&&(It.acc=0),TM(),wM(i),yM(No(It.acc/cr,0,1)),$t==="race"&&It.lap>Os&&EM(),$t==="race"&&It.lap===Os-1&&Zn-e0>2&&(e0=Zn,Ut.muz.hazirla(7,8)),Io(i);{let l=0,o=0;for(let c of It.car.wh)c.on&&(l+=c.gy,o++);qe.update(On,i,o?l/o:0)}f0(i);let r=It.car,a=Math.max(0,On.p[1]-le.fiz.h0-(r.wh[0].on||r.wh[2].on?Math.min(r.wh[0].gy||0,r.wh[2].gy||0):0));Ln.uCarA.value[0].set(On.p[0],On.p[2],r.wet?0:a,r.wet?Math.max(0,1-r.wetT):1),Ln.uCarB.value[0].x=r.R[2],Ln.uCarB.value[0].y=r.R[8],Of.userData.update(It.fl,Zn,kf),_h.material.uniforms.uT.value=Zn,_h.material.uniforms.uRing.value=kf,Bf.material.uniforms.uT.value=Zn,$t!=="menu"&&$t!=="load"&&(Ye(Kn.lap,"Tur "+No(It.lap,1,Os)+"/"+Os),Ye(Kn.lt,fs(It.lapT)),Ye(Kn.tt,fs(It.total)),Ye(Kn.v,String(Math.round(r.speed*3.6))),Ye(Kn.b,It.best?"En iyi tur "+fs(It.best):"")),ma>0&&(ma-=i,ma<=0&&(Kn.msg.hidden=!0)),t&&Co()}var xa=0,Fs=!1,gh=!1,AM=0,fh=0,Ff=0,fa=0,Ro=0,Sh=0,Fo=0,d0=0;function p0(i){requestAnimationFrame(p0),m0(i)}function m0(i,t=!0){let e=us||document.hidden;if(Fs&&!e&&i-xa<29){fh++;return}let n=i-xa;if(xa=i,!e){if(d0++,gh&&++Ff>=60&&(fh>=40&&(Fs=gh=!1,fa=Ro=0),fh=Ff=0),n<700&&Bn&&!_a&&(Bn.feed(Math.min(n,250)*(Fs?.5:1))&&(ki=Bn.scale),!Fs))if(Bn.level===Fn.length-1&&n<250){if(fa+=n,Ro++,fa>2500){let s=fa/Ro;if(s>21){let r=Bn.cap(s);r&&(ki=Bn.scale),(r||$e)&&(Fs=!0,gh=r&&AM++===0,fh=Ff=0)}fa=Ro=0}}else fa=Ro=0;$t==="race"&&n<250&&(Sh+=n,Fo++),ph=n/1e3,mh(No(n/1e3,.001,.05),t)}}function mr(i){$t!=="race"&&$t!=="count"||(us=i,Dt("dur").hidden=!i,Ut.pause(i),Bs&&Bs.reset(),i||(xa=performance.now()))}var g0=!1,v0=()=>$e&&!g0&&innerHeight>innerWidth*1.02,xr=!1;function a0(){let i=v0(),t=$t==="race"||$t==="count";i&&t&&!us&&mr(!0),Dt("cevir").hidden=!(i&&(t||xr)),!i&&xr&&(xr=!1,ri())}async function RM(){let i=Dt("cubuk"),t=Dt("yuzde");Ni.total=(window.BUZ_BOY||8e6)+((window.BUZ_ARAC||{})[i0()]||[2e6,7e5])[$e?1:0],Ni.cb=(R,F)=>{i.style.width=(R*100).toFixed(1)+"%",Ye(t,"%"+Math.round(R*100)+" \xB7 "+(F/1048576).toFixed(1).replace(".",",")+" MB")};let e=R=>vf(R).then(F=>F.buffer.slice(F.byteOffset,F.byteOffset+F.byteLength)),n=Promise.race([Ut.load(e),new Promise(R=>setTimeout(R,25e3))]);await am();let[s,r,a,l,o,c,h,u,f,d,g,v,p,m]=await Promise.all([Ns("buzA.png"),Ns("buzB.png"),Ns("egim.png"),Ns("dip.jpg"),Ns("pano.webp",{clamp:!0,aniso:4}),Ns("dal.webp",{clamp:!0,clampS:!0}),ur("uzak_r.bin",Uint16Array),ur("uzak_y.bin",Uint16Array),ur("yakin_y.bin",Uint16Array),ur("kiyi_d.bin",Int8Array),ur("kiyi.bin",Int16Array),ur("agac.bin",Uint16Array),vf("harita.bin"),cm("meta.json")]);await n,Ye(t,"Sahne kuruluyor"),await new Promise(R=>setTimeout(R,30)),hm(f,d,g),dm(),af(gi),Ui.a=p,im(bo);let _=new Uint8Array(d.length);for(let R=0;R<d.length;R++)_[R]=d[R]+128;let y={A:s,B:r,N:a,bed:l,map:xf(p,Ui.nx,Ui.nz,Rn,Je)},M=xf(_,400,400,es,Je);Bi.add(xm(),_m(h,u,m,o,M,$e?2:1),Sm(y,m,$e),bm(y,$e),Em(Re,c,v,m,$e),wm(y,$e)),_h=Im(y,Ln),Of=Lm(y,Ln),Bf=Um(y),zi=Fm(),ds.o.material.uniforms.tB.value=r,Bi.add(Cm(y,Ln),_h,Of,Dm(),Nm(y),Om(),Bm(),Bf,zi,ds.o),Bi.traverse(R=>{R.material&&R.layers.isEnabled(nn)&&(R.material.side=Te)});let E=new ns(256,{type:Lo,generateMipmaps:!0,minFilter:fn}),S=new Ci(.3,9e3,E);S.layers.set(nn),S.position.set(-150,.5,-20),Re.autoClear=!0,S.update(Re,Bi),Re.autoClear=!1;let x=Vm;if(ps.has("isik")){x=Hm(Re,Bi,S,hr[2]);let R=[0,1,2].map(F=>hr[0][F]/(x.u[0][F]+x.u[2][F]*.6667));for(let F of[x.u,x.b])for(let W of F)for(let Q=0;Q<3;Q++)W[Q]*=R[Q];window.ISIK_OLCULEN=JSON.parse(JSON.stringify(x))}x={...x,g:hr[2]},qe=new nh(Re,E.texture,x,{bin:R=>lm(R),resim:R=>Ns(R,{clamp:!0,clampS:!0}),hafif:$e}),Bi.add(qe.g),qe.golgeAl=R=>{Ln.uGolge.value=R};for(let R of Pn){try{let F=JSON.parse(localStorage.getItem("buzrc.eniyi."+2+"."+R.id)),W=os[R.id];F&&F.t>0&&(!W||F.t<W.t)&&(os[R.id]=F)}catch{}os[R.id]&&!(os[R.id].t>0)&&delete os[R.id]}qe.geldi=()=>Xf(),qe.gelmedi=R=>{let F=Pn.find(W=>qe.hazir(W.id));F&&F.id!==R&&(pr(F.id),Ye(Dt("aracad"),"Ara\xE7 indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip yeniden dene."))};{let R=ps.get("renk");try{R=R??localStorage.getItem("buzrc.renk")}catch{}let F=i0();await qe.yukle(F),pr(F,+(R||0)||0)}Ye(t,"Son haz\u0131rl\u0131k"),qe.showAll(!0);try{await Promise.race([Re.compileAsync(Bi,he),new Promise(R=>setTimeout(R,2e4))])}catch(R){console.warn(R)}qe.showAll(!1);let b=document.documentElement,I=()=>{$t==="race"&&!us&&It.pen<=0&&(It.respawn(It.car.s,0),It.ev.push({k:"back",t:It.t,x:0,z:0,v:0}))};Bs=Jm(Dt("dk"));let A=!1;try{A=localStorage.getItem("buzrc.yon")==="sag"}catch{}let C=()=>{b.classList.toggle("ters",A),Bs.ters=A;for(let R of["yon","yon2"])Ye(Dt(R),"Y\xF6n: "+(A?"sa\u011Fda":"solda"))};C();for(let R of["yon","yon2"])Dt(R).onclick=()=>{Ut.start(),Ut.tikla(),A=!A;try{localStorage.setItem("buzrc.yon",A?"sag":"sol")}catch{}C()};let L=R=>{b.classList.contains("touch")!==R&&(b.classList.toggle("touch",R),Bs.reset(),Uo())};addEventListener("touchstart",()=>L(!0),{passive:!0});for(let R of["touchend","click"])addEventListener(R,()=>Ut.start(),{passive:!0});addEventListener("gesturestart",R=>R.preventDefault()),Dt("dkdur").onclick=()=>mr(!0),Dt("dkdon").onclick=I;let D=()=>document.fullscreenElement||document.webkitFullscreenElement;Dt("tam").hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled),Dt("tam").onclick=async()=>{try{if(D())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await(b.requestFullscreen||b.webkitRequestFullscreen).call(b);try{await screen.orientation.lock("landscape")}catch{}}}catch{}},Dt("dikoyna").onclick=()=>{g0=!0,Dt("cevir").hidden=!0,xr&&(xr=!1,ri())},addEventListener("orientationchange",()=>setTimeout(a0,80)),addEventListener("keydown",R=>{if(R.repeat){(R.code.startsWith("Arrow")||R.code==="Space")&&R.preventDefault();return}Yn[R.code]=!0;let F=R.code;if((F.startsWith("Arrow")||F==="Space")&&R.preventDefault(),$e||L(!1),R.target instanceof HTMLButtonElement&&(F==="Enter"||F==="Space")){R.preventDefault(),R.target.click();return}if(F==="KeyP"||F==="Escape")mr(!us);else if(F==="KeyM")Ut.next(),Ut.start(),B(),Ut.tikla();else if(F==="KeyN")Ut.start(),k();else if(F==="KeyR")I();else if($t==="menu"&&(F==="ArrowLeft"||F==="ArrowRight")){let W=Pn.indexOf(le),Q=Pn.length;Ut.start(),pr(Pn[(W+(F==="ArrowRight"?1:Q-1))%Q].id),Ut.arm()}else $t==="menu"&&(F==="ArrowUp"||F==="ArrowDown"||F==="KeyC")?(Ut.start(),pr(le.id,hs+(F==="ArrowUp"?-1:1)),Ut.tikla(1,hs)):(F==="Enter"||F==="Space")&&($t==="menu"||$t==="finish"&&yh>1.6)&&ri()}),addEventListener("keyup",R=>{Yn[R.code]=!1}),addEventListener("blur",()=>{for(let R in Yn)Yn[R]=!1;$t==="race"&&mr(!0),Ut.uyu(!0)}),addEventListener("focus",()=>Ut.uyu(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&mr(!0),Ut.uyu(document.hidden)});let U=["kapal\u0131","az","a\xE7\u0131k"],z=(R,F,W)=>{for(let Q of R){let st=Dt(Q);st.dataset.l=W,st.setAttribute("aria-label",F+": "+U[W]),st.title=F+": "+U[W],Ye(st.lastElementChild,F+": "+U[W])}},B=()=>z(["ses","ses2"],"Ses",Ut.level),N=()=>z(["muz","muz2"],"M\xFCzik",Ut.muz.duzey),k=()=>{Ut.muz.setDuzey((Ut.muz.duzey+2)%3),N(),Ut.tikla()};B(),N(),Dt("ses").onclick=Dt("ses2").onclick=()=>{Ut.next(),Ut.start(),B(),Ut.tikla()},Dt("muz").onclick=Dt("muz2").onclick=()=>{Ut.start(),k()},Dt("basla").onclick=ri,Dt("tekrar").onclick=ri,Dt("devam").onclick=()=>{Ut.tikla(),mr(!1)},Dt("menuye").onclick=Dt("menuye2").onclick=()=>{Ut.tikla(2),us=!1,Ut.pause(!1),n0()},new ResizeObserver(()=>{Uo(),a0(),!jm&&(h0(),us&&(f0(0),Co()))}).observe(ks);try{window.claude?.hot?.snapshot(()=>({bests:os}))}catch{}if(vh&&(ya=ff({skill:1,serit:-1.05})),_a&&(ki=+_a),n0(),va("yuk"),window.buz={sim:It,cam:he,cs:Ma,scene:Bi,renderer:Re,errs:dh,T:In,frame:mh,draw:Co,start:ri,sound:Ut,view:qe,ARACLAR:Pn,arac:(R,F)=>(pr(R,F),le.id),get sc(){return Bn},get scale(){return ki},get state(){return $t},set drv(R){ya=R?ff({skill:+R,serit:-1.05}):null},kare(R,F=1/60){for(let W=0;W<R;W++)mh(F,W===R-1)},bak(R,F,W){he.position.set(...R),he.up.set(0,1,0),he.lookAt(...F),W&&(he.fov=W,he.updateProjectionMatrix()),Co()},info:()=>Re.info.render,PHONE:$e,HDR:Gf,MSMAX:Mh,get dk(){return Bs},get cap30(){return Fs},set cap30(R){Fs=!!R},get capKilit(){return gh},olc:()=>({n:Fo,t:Sh}),tik:m0,get kareN(){return d0},yuk(){let R=Re.info;R.autoReset=!1,R.reset(),Co();let F={ucgen:R.render.triangles,cagri:R.render.calls};return R.autoReset=!0,F},dbg:{U:Ln,mcam:ls,show(){vr.u.t.value=gr.texture,vr.u.b.value=as.texture,vr.run(null)},rt:()=>[cs,gr]}},mh(1/60),dh.length){va("yuk"),Ye(t,"Ekran kart\u0131 sahneyi \xE7izemedi: "+String(dh[0]).split(`
`)[0].slice(0,160));return}va("menu"),$e||Dt("basla").focus(),jm||(xa=performance.now(),requestAnimationFrame(p0),vh&&ri()),Ni.cb=null,(async()=>{for(let R of Pn)try{await qe.yukle(R.id)}catch(F){console.warn("ara\xE7 inmedi",R.id,F)}})(),Ut.loadMuz(e)}var o0=i=>{i&&i.bests&&(os=i.bests),RM().catch(t=>{console.error(t);let e=Dt("yuzde");e&&(e.textContent="A\xE7\u0131lamad\u0131: "+(t&&t.message?t.message:t))})};window.claude?.hot?.ready?window.claude.hot.ready(o0):o0(window.claude?.hot?.data??{});})();
