(()=>{var Pu=0,Tc=1,Iu=2;var Or=1,Lu=2,zs=3,Ni=0,pn=1,Ot=2,is=0,ks=1,Ac=2,Rc=3,Cc=4,Hs=5;var ss=100,Du=101,Nu=102,Fu=103,Uu=104,Ou=200,Vs=201,Bu=202,zu=203,Pc=204,rs=205,ku=206,Hu=207,Vu=208,Gu=209,Wu=210,Xu=211,qu=212,Yu=213,Zu=214,Ha=0,Va=1,Ga=2,Ri=3,Wa=4,Xa=5,qa=6,Ya=7,Ic=0,Ju=1,Ku=2,Nn=0,Lc=1,Dc=2,Nc=3,Fc=4,Uc=5,Oc=6,Bc=7;var zc=300,xi=301,Fi=302,Br=303,zr=304,Tn=1e3,jn=1001,Za=1002,St=1003,Ro=1004;var kc=1005;var Mt=1006,$u=1007;var mn=1008;var jt=1009,kr=1010,Hr=1011,Gs=1012,Co=1013,qn=1014,Bt=1015,Yt=1016,Po=1017,Io=1018,as=1020,Hc=35902,Vc=35899,Gc=1021,Wc=1022,gn=1023,ti=1026,ri=1027,Ui=1028,Lo=1029,Cn=1030,Do=1031;var os=1033,Vr=33776,Gr=33777,Wr=33778,Xr=33779,No=35840,Fo=35841,Uo=35842,Oo=35843,Bo=36196,zo=37492,ko=37496,Ho=37488,Vo=37489,qr=37490,Go=37491,Wo=37808,Xo=37809,qo=37810,Yo=37811,Zo=37812,Jo=37813,Ko=37814,$o=37815,Qo=37816,jo=37817,el=37818,tl=37819,nl=37820,il=37821,sl=36492,rl=36494,al=36495,ol=36283,ll=36284,Yr=36285,cl=36286;var ur=2300,Ja=2301,za=2302,gc=2303,vc=2400,xc=2401,_c=2402;var Qu=3200;var Xc=0,ju=1,_i="",En="srgb",ji="srgb-linear",dr="linear",yt="srgb";var ka=7680;var ed=519,td=512,nd=513,id=514,qc=515,sd=516,rd=517,Yc=518,Zc=519,ad=35044,Zr=35048;var Yn="300 es",Ln=2e3,fr=2001;function xp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var _p={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_p.Float16Array=Float16Array);function yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=pr("canvas");return i.style.display="block",i}var Zh={},Is=null;function Jc(...i){let e="THREE."+i.shift();Is?Is("log",e,...i):console.log(e,...i)}function ld(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=ld(i);let e="THREE."+i.shift();if(Is)Is("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=ld(i);let e="THREE."+i.shift();if(Is)Is("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ei(...i){let e=i.join(" ");e in Zh||(Zh[e]=!0,Ye(...i))}function cd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var hd={[Ha]:Ha,[Ga]:qa,[Wa]:Wa,[Ri]:Xa,[Va]:Va,[qa]:Ga,[Ya]:Ya,[Xa]:Ri},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,Ka=180/Math.PI;function Ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function Mp(i,e){return(i%e+e)%e}function Wl(i,e,t){return(1-t)*i+t*e}function hl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],v=r[a+2],_=r[a+3];if(u!==_||o!==d||c!==f||h!==v){let p=o*d+c*f+h*v+u*_;p<0&&(d=-d,f=-f,v=-v,_=-_,p=-p);let g=1-l;if(p<.9995){let w=Math.acos(p),C=Math.sin(w);g=Math.sin(g*w)/C,l=Math.sin(l*w)/C,o=o*g+d*l,c=c*g+f*l,h=h*g+v*l,u=u*g+_*l}else{o=o*g+d*l,c=c*g+f*l,h=h*g+v*l,u=u*g+_*l;let w=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=w,c*=w,h*=w,u*=w}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return e[t]=l*v+h*u+o*f-c*d,e[t+1]=o*v+h*d+c*u-l*f,e[t+2]=c*v+h*f+l*d-o*u,e[t+3]=h*v-l*u-o*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),d=o(n/2),f=o(s/2),v=o(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],h=t[6],u=t[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,h=t._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*n),h=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+o*c+a*u-l*h,this.y=n+o*h+l*c-r*u,this.z=s+o*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xl.copy(this).projectOnVector(e),this.sub(Xl)}reflect(e){return this.sub(Xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new k,Jh=new ot,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c)}set(e,t,n,s,r,a,l,o,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],v=n[8],_=s[0],p=s[3],g=s[6],w=s[1],C=s[4],M=s[7],T=s[2],y=s[5],m=s[8];return r[0]=a*_+l*w+o*T,r[3]=a*p+l*C+o*y,r[6]=a*g+l*M+o*m,r[1]=c*_+h*w+u*T,r[4]=c*p+h*C+u*y,r[7]=c*g+h*M+u*m,r[2]=d*_+f*w+v*T,r[5]=d*p+f*C+v*y,r[8]=d*g+f*M+v*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8];return t*a*h-t*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=h*a-l*c,d=l*o-h*r,f=c*r-a*o,v=t*u+n*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(l*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*o)*_,e[5]=(s*r-l*t)*_,e[6]=f*_,e[7]=(n*o-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ql=new je,Kh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:e,whitePoint:n,transfer:dr,toXYZ:Kh,fromXYZ:$h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Kh,fromXYZ:$h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var at=wp();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gs,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=pr("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ep=0,Ls=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Yl(s[a].image)):r.push(Yl(s[a]))}else r=Yl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Tp=0,Zl=new k,tn=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=Mt,a=mn,l=gn,o=jt,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ws(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=zc;tn.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,c=o[0],h=o[4],u=o[8],d=o[1],f=o[5],v=o[9],_=o[2],p=o[6],g=o[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(v+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,M=(f+1)/2,T=(g+1)/2,y=(h+d)/4,m=(u+_)/4,x=(v+p)/4;return C>M&&C>T?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=y/n,r=m/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=x/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=x/r),this.set(n,s,r,t),this}let w=Math.sqrt((p-v)*(p-v)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(p-v)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends Qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mi=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,o,c,h,u,d,f,v,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,o,c,h,u,d,f,v,_,p)}set(e,t,n,s,r,a,l,o,c,h,u,d,f,v,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=l,g[13]=o,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=v,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,v=l*h,_=l*u;t[0]=o*h,t[4]=-o*u,t[8]=c,t[1]=f+v*c,t[5]=d-_*c,t[9]=-l*o,t[2]=_-d*c,t[6]=v+f*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*h,f=o*u,v=c*h,_=c*u;t[0]=d+_*l,t[4]=v*l-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-l,t[2]=f*l-v,t[6]=_+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*h,f=o*u,v=c*h,_=c*u;t[0]=d-_*l,t[4]=-a*u,t[8]=v+f*l,t[1]=f+v*l,t[5]=a*h,t[9]=_-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*h,f=a*u,v=l*h,_=l*u;t[0]=o*h,t[4]=v*c-f,t[8]=d*c+_,t[1]=o*u,t[5]=_*c+d,t[9]=f*c-v,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,f=a*c,v=l*o,_=l*c;t[0]=o*h,t[4]=_-d*u,t[8]=v*u+f,t[1]=u,t[5]=a*h,t[9]=-l*h,t[2]=-c*h,t[6]=f*u+v,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*o,f=a*c,v=l*o,_=l*c;t[0]=o*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-v,t[2]=v*u-f,t[6]=l*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ap,e,Rp)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),wi.crossVectors(n,bn),wi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),wi.crossVectors(n,bn)),wi.normalize(),ca.crossVectors(bn,wi),s[0]=wi.x,s[4]=ca.x,s[8]=bn.x,s[1]=wi.y,s[5]=ca.y,s[9]=bn.y,s[2]=wi.z,s[6]=ca.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],v=n[2],_=n[6],p=n[10],g=n[14],w=n[3],C=n[7],M=n[11],T=n[15],y=s[0],m=s[4],x=s[8],I=s[12],E=s[1],L=s[5],R=s[9],A=s[13],U=s[2],D=s[6],O=s[10],F=s[14],G=s[3],V=s[7],Y=s[11],re=s[15];return r[0]=a*y+l*E+o*U+c*G,r[4]=a*m+l*L+o*D+c*V,r[8]=a*x+l*R+o*O+c*Y,r[12]=a*I+l*A+o*F+c*re,r[1]=h*y+u*E+d*U+f*G,r[5]=h*m+u*L+d*D+f*V,r[9]=h*x+u*R+d*O+f*Y,r[13]=h*I+u*A+d*F+f*re,r[2]=v*y+_*E+p*U+g*G,r[6]=v*m+_*L+p*D+g*V,r[10]=v*x+_*R+p*O+g*Y,r[14]=v*I+_*A+p*F+g*re,r[3]=w*y+C*E+M*U+T*G,r[7]=w*m+C*L+M*D+T*V,r[11]=w*x+C*R+M*O+T*Y,r[15]=w*I+C*A+M*F+T*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],v=e[3],_=e[7],p=e[11],g=e[15],w=o*f-c*d,C=l*f-c*u,M=l*d-o*u,T=a*f-c*h,y=a*d-o*h,m=a*u-l*h;return t*(_*w-p*C+g*M)-n*(v*w-p*T+g*y)+s*(v*C-_*T+g*m)-r*(v*M-_*y+p*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],h=e[10];return t*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],v=e[12],_=e[13],p=e[14],g=e[15],w=t*l-n*a,C=t*o-s*a,M=t*c-r*a,T=n*o-s*l,y=n*c-r*l,m=s*c-r*o,x=h*_-u*v,I=h*p-d*v,E=h*g-f*v,L=u*p-d*_,R=u*g-f*_,A=d*g-f*p,U=w*A-C*R+M*L+T*E-y*I+m*x;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/U;return e[0]=(l*A-o*R+c*L)*D,e[1]=(s*R-n*A-r*L)*D,e[2]=(_*m-p*y+g*T)*D,e[3]=(d*y-u*m-f*T)*D,e[4]=(o*E-a*A-c*I)*D,e[5]=(t*A-s*E+r*I)*D,e[6]=(p*M-v*m-g*C)*D,e[7]=(h*m-d*M+f*C)*D,e[8]=(a*R-l*E+c*x)*D,e[9]=(n*E-t*R-r*x)*D,e[10]=(v*y-_*M+g*w)*D,e[11]=(u*M-h*y-f*w)*D,e[12]=(l*I-a*L-o*x)*D,e[13]=(t*L-n*I+s*x)*D,e[14]=(_*C-v*T-p*w)*D,e[15]=(h*T-u*C+d*w)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,o=e.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,h=a+a,u=l+l,d=r*c,f=r*h,v=r*u,_=a*h,p=a*u,g=l*u,w=o*c,C=o*h,M=o*u,T=n.x,y=n.y,m=n.z;return s[0]=(1-(_+g))*T,s[1]=(f+M)*T,s[2]=(v-C)*T,s[3]=0,s[4]=(f-M)*y,s[5]=(1-(d+g))*y,s[6]=(p+w)*y,s[7]=0,s[8]=(v+C)*m,s[9]=(p-w)*m,s[10]=(1-(d+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),l=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,h=1/l,u=1/o;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),n.x=a,n.y=l,n.z=o,this}makePerspective(e,t,n,s,r,a,l=Ln,o=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),v,_;if(o)v=r/(a-r),_=a*r/(a-r);else if(l===Ln)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===fr)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Ln,o=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),v,_;if(o)v=1/(a-r),_=a/(a-r);else if(l===Ln)v=-2/(a-r),_=-(a+r)/(a-r);else if(l===fr)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vs=new k,Bn=new Je,Ap=new k(0,0,0),Rp=new k(1,1,1),wi=new k,ca=new k,bn=new k,Qh=new Je,jh=new ot,ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jh.setFromEuler(this),this.setFromQuaternion(jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cp=0,eu=new k,xs=new ot,li=new Je,ha=new k,tr=new k,Pp=new k,Ip=new ot,tu=new k(1,0,0),nu=new k(0,1,0),iu=new k(0,0,1),su={type:"added"},Lp={type:"removed"},_s={type:"childadded",child:null},Jl={type:"childremoved",child:null},Kl=!0,$l=!0,Gn=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new ln,n=new ot,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new je}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Kl,this.matrixWorldAutoUpdate=$l,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(nu,e)}rotateZ(e){return this.rotateOnAxis(iu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(nu,e)}translateZ(e){return this.translateOnAxis(iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(tr,ha,this.up):li.lookAt(ha,tr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(li),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),_s.child=e,this.dispatchEvent(_s),_s.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lp),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),v=a(e.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$l=e}};Gn.DEFAULT_UP=new k(0,1,0);var Qt=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dp={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function Ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Mp(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ql(a,r,e+1/3),this.g=Ql(a,r,e),this.b=Ql(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return at.workingToColorSpace(on.copy(this),e),Math.round(st(on.r*255,0,255))*65536+Math.round(st(on.g*255,0,255))*256+Math.round(st(on.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let u=a-l;switch(c=h<=.5?u/(a+l):u/(2-a-l),a){case n:o=(s-r)/u+(s<r?6:0);break;case s:o=(r-n)/u+2;break;case r:o=(n-s)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=En){at.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Yi),zn.s===0&&(zn.h=Yi.h),Yi.s===0&&(Yi.h=zn.h);let n=Wl(zn.h,Yi.h,t),s=Wl(zn.s,Yi.s,t),r=Wl(zn.l,Yi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new ft;ft.NAMES=ud;var _n=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new k,ci=new k,jl=new k,hi=new k,ys=new k,Ms=new k,ru=new k,ec=new k,tc=new k,nc=new k,ic=new ut,sc=new ut,rc=new ut,gr=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),ci.subVectors(n,t),jl.subVectors(e,t);let a=kn.dot(kn),l=kn.dot(ci),o=kn.dot(jl),c=ci.dot(ci),h=ci.dot(jl),u=a*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*o-l*h)*d,v=(a*h-l*o)*d;return r.set(1-f-v,v,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,a,l,o){return this.getBarycoord(e,t,n,s,hi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,hi.x),o.addScaledVector(a,hi.y),o.addScaledVector(l,hi.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(e,t),sc.fromBufferAttribute(e,n),rc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ic,r.x),a.addScaledVector(sc,r.y),a.addScaledVector(rc,r.z),a}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),ci.subVectors(e,t),kn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),kn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;ys.subVectors(s,n),Ms.subVectors(r,n),ec.subVectors(e,n);let o=ys.dot(ec),c=Ms.dot(ec);if(o<=0&&c<=0)return t.copy(n);tc.subVectors(e,s);let h=ys.dot(tc),u=Ms.dot(tc);if(h>=0&&u<=h)return t.copy(s);let d=o*u-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),t.copy(n).addScaledVector(ys,a);nc.subVectors(e,r);let f=ys.dot(nc),v=Ms.dot(nc);if(v>=0&&f<=v)return t.copy(r);let _=f*c-o*v;if(_<=0&&c>=0&&v<=0)return l=c/(c-v),t.copy(n).addScaledVector(Ms,l);let p=h*v-f*u;if(p<=0&&u-h>=0&&f-v>=0)return ru.subVectors(r,s),l=(u-h)/(u-h+(f-v)),t.copy(s).addScaledVector(ru,l);let g=1/(p+_+d);return a=_*g,l=d*g,t.copy(n).addScaledVector(ys,a).addScaledVector(Ms,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(nr),da.subVectors(this.max,nr),Ss.subVectors(e.a,nr),bs.subVectors(e.b,nr),ws.subVectors(e.c,nr),!ac(Np,Ss,bs,ws,da)))return!1;Ei.subVectors(bs,Ss),Ti.subVectors(ws,bs),Zi.subVectors(Ss,ws);let t=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Zi.z,Zi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Zi.z,0,-Zi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Zi.y,Zi.x,0];return ac(t,Ss,bs,ws,da)?(fa.crossVectors(Ei,Ti),t=[fa.x,fa.y,fa.z],ac(t,Ss,bs,ws,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new k,new k,new k,new k,new k,new k,new k,new k],Hn=new k,ua=new ii,Ss=new k,bs=new k,ws=new k,Ei=new k,Ti=new k,Zi=new k,nr=new k,da=new k,fa=new k,Ji=new k,Np=[1,0,0,0,1,0,0,0,1];function ac(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let l=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),o=e.dot(Ji),c=t.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var Ht=new k,pa=new Se,Fp=0,mt=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ad,this.updateRanges=[],this.gpuType=Bt,this.version=0,this._normalizationScale=e!==void 0?Kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bp(e,this.array)}};var vr=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xr=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Up=new ii,ir=new k,oc=new k,gi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(oc)),this.expandByPoint(ir.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Op=0,In=new Je,lc=new Gn,Es=new k,wn=new ii,sr=new ii,$n=new k,ma=new k,ga=new k,gt=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xp(e)?xr:vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,wn.min),ga.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];sr.setFromBufferAttribute(l),this.morphTargetsRelative?(ma.addVectors(wn.min,sr.min),ga.addVectors(wn.max,sr.max),wn.expandByPoint(ma),wn.expandByPoint(ga)):(wn.expandByPoint(sr.min),wn.expandByPoint(sr.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$n.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($n));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)$n.fromBufferAttribute(l,c),o&&(Es.fromBufferAttribute(e,c),$n.add(Es)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new k,o[I]=new k;let h=new k,u=new k,d=new k,f=new Se,v=new Se,_=new Se,p=new k,g=new k;function w(I,E,L){c[I]=c[E]=c[L]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,I),v.fromBufferAttribute(r,E),_.fromBufferAttribute(r,L),u.sub(h),d.sub(h),v.sub(f),_.sub(f);let R=1/(v.x*_.y-_.x*v.y);isFinite(R)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-v.y).multiplyScalar(R),g.copy(d).multiplyScalar(v.x).addScaledVector(u,-_.x).multiplyScalar(R),l[I].add(p),l[E].add(p),l[L].add(p),o[I].add(g),o[E].add(g),o[L].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let I=0,E=C.length;I<E;++I){let L=C[I],R=L.start,A=L.count;for(let U=R,D=Math.min(e.count,R+A);U<D;U+=3)w(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new k,T=new k,y=new k,m=new k;function x(I){y.fromBufferAttribute(s,I),m.copy(y);let E=l[I];M.copy(E),M.sub(y.multiplyScalar(y.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),T.crossVectors(m,E);let R=T.dot(o[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,R)}for(let I=0,E=n.count;I<E;++I)c[I]&&x(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,l=new k,o=new k,c=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let v=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,v),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),l.add(h),o.add(h),c.add(h),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(l,o){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(o.length*h),f=0,v=0;for(let _=0,p=o.length;_<p;_++){l.isInterleavedBufferAttribute?f=o[_]*l.data.stride+l.offset:f=o[_]*h;for(let g=0;g<h;g++)d[v++]=c[f++]}return new mt(d,h,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);o.push(f)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[o]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new k,Bp=new k,zp=new je,Vn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cc.subVectors(n,t).cross(Bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zp.getNormalMatrix(e),s=this.coplanarPoint(cc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kp=0,Ci=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=ks,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=rs,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var di=new k,hc=new k,va=new k,xa=new k,_r=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){hc.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(hc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(va),l=xa.dot(this.direction),o=-xa.dot(va),c=xa.lengthSq(),h=Math.abs(1-a*a),u,d,f,v;if(h>0)if(u=a*o-l,d=a*l-o,v=r*h,u>=0)if(d>=-v)if(d<=v){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*l)+d*(a*u+d+2*o)+c}else d=r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d=-r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;else d<=-v?(u=Math.max(0,-(-a*r+l)),d=u>0?-r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-o),r),f=d*(d+2*o)+c):(u=Math.max(0,-(a*r+l)),d=u>0?r:Math.min(Math.max(-r,-o),r),f=-u*u+d*(d+2*o)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+l)),f=-u*u+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hc).addScaledVector(va,d),f}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(l=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,v=t.x-a.x,_=t.y-a.y,p=t.z-a.z,g=n.x-a.x,w=n.y-a.y,C=n.z-a.z,M=Math.abs(o),T=Math.abs(c),y=Math.abs(h),m,x,I,E,L,R,A,U,D,O,F,G;if(M>=T&&M>=y?(I=o,R=u,D=v,G=g,o>=0?(m=c,x=h,E=d,L=f,A=_,U=p,O=w,F=C):(m=h,x=c,E=f,L=d,A=p,U=_,O=C,F=w)):T>=y?(I=c,R=d,D=_,G=w,c>=0?(m=h,x=o,E=f,L=u,A=p,U=v,O=C,F=g):(m=o,x=h,E=u,L=f,A=v,U=p,O=g,F=C)):(I=h,R=f,D=p,G=C,h>=0?(m=o,x=c,E=u,L=d,A=v,U=_,O=g,F=w):(m=c,x=o,E=d,L=u,A=_,U=v,O=w,F=g)),I===0)return null;let V=m/I,Y=x/I,re=1/I,le=E-V*R,me=L-Y*R,H=A-V*D,ae=U-Y*D,J=O-V*G,ne=F-Y*G,te=J*ae-ne*H,ge=le*ne-me*J,qe=H*me-ae*le;if(s){if(te<0||ge<0||qe<0)return null}else if((te<0||ge<0||qe<0)&&(te>0||ge>0||qe>0))return null;let be=te+ge+qe;if(be===0)return null;let Ne=re*(te*R+ge*D+qe*G);return(be>0?Ne<0:Ne>0)?null:this.at(Ne/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},eo=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},au=new Je,Ki=new _r,_a=new gi,ou=new k,ya=new k,Ma=new k,Sa=new k,lu=new k,cu=new k,hu=new k,ba=new Se,wa=new Se,Ea=new Se,uc=new ut,Ta=new ut,uu=new k,Aa=new k,lt=class extends Gn{constructor(e=new gt,t=new eo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Ta.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=o[c];u!==0&&(uc.fromBufferAttribute(a[c],t),l?Ta.addScaledVector(uc,u):Ta.addScaledVector(uc.sub(n),u))}n.add(Ta)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(_a.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(_a,ou)===null||Ki.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(au.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(au),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){let p=d[v],g=a[p.materialIndex],w=Math.max(p.start,f.start),C=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=w,T=C;M<T;M+=3){let y=l.getX(M),m=l.getX(M+1),x=l.getX(M+2);s=Ra(this,g,e,n,c,h,u,y,m,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=v,g=_;p<g;p+=3){let w=l.getX(p),C=l.getX(p+1),M=l.getX(p+2);s=Ra(this,a,e,n,c,h,u,w,C,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){let p=d[v],g=a[p.materialIndex],w=Math.max(p.start,f.start),C=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=w,T=C;M<T;M+=3){let y=M,m=M+1,x=M+2;s=Ra(this,g,e,n,c,h,u,y,m,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=v,g=_;p<g;p+=3){let w=p,C=p+1,M=p+2;s=Ra(this,a,e,n,c,h,u,w,C,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Hp(i,e,t,n,s,r,a,l){let o;if(e.side===pn?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,e.side===Ni,l),o===null)return null;Aa.copy(l),Aa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:i}}function Ra(i,e,t,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,ya),i.getVertexAttribute("position",o,Ma),i.getVertexAttribute("position",c,Sa);let h=Hp(i,e,t,n,ya,Ma,Sa,uu);if(h){let u=new k;gr.getBarycoord(uu,ya,Ma,Sa,u),s&&(i.getVertexAttribute("uv",l,ba),i.getVertexAttribute("uv",o,wa),i.getVertexAttribute("uv",c,Ea),h.uv=new Se().addScaledVector(ba,u.x).addScaledVector(wa,u.y).addScaledVector(Ea,u.z)),r&&(i.getVertexAttribute("uv1",l,ba),i.getVertexAttribute("uv1",o,wa),i.getVertexAttribute("uv1",c,Ea),h.uv1=new Se().addScaledVector(ba,u.x).addScaledVector(wa,u.y).addScaledVector(Ea,u.z)),a&&(i.getVertexAttribute("normal",l,lu),i.getVertexAttribute("normal",o,cu),i.getVertexAttribute("normal",c,hu),h.normal=new k().addScaledVector(lu,u.x).addScaledVector(cu,u.y).addScaledVector(hu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new k,materialIndex:0};gr.getNormal(ya,Ma,Sa,d.normal),h.face=d,h.barycoord=u}return h}var Dn=class extends tn{constructor(e=null,t=1,n=1,s,r,a,l,o,c=St,h=St,u,d){super(null,a,l,o,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class extends mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new Je,du=new Je,Ca=[],fu=new ii,Vp=new Je,rr=new lt,ar=new gi,yr=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),fu.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),ar.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),e.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),du.multiplyMatrices(n,Ts),rr.matrixWorld=du,rr.raycast(e,Ca);for(let a=0,l=Ca.length;a<l;a++){let o=Ca[a];o.instanceId=r,o.object=this,t.push(o)}Ca.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(s*this.count),s,this.count,Ui,Bt));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},$i=new gi,Gp=new Se(.5,.5),Pa=new k,es=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],v=r[8],_=r[9],p=r[10],g=r[11],w=r[12],C=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-v,T-w).normalize(),s[1].setComponents(c+a,f+h,g+v,T+w).normalize(),s[2].setComponents(c+l,f+u,g+_,T+C).normalize(),s[3].setComponents(c-l,f-u,g-_,T-C).normalize(),n)s[4].setComponents(o,d,p,M).normalize(),s[5].setComponents(c-o,f-d,g-p,T-M).normalize();else if(s[4].setComponents(c-o,f-d,g-p,T-M).normalize(),t===Ln)s[5].setComponents(c+o,f+d,g+p,T+M).normalize();else if(t===fr)s[5].setComponents(o,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=Gp.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pa.x=s.normal.x>0?e.max.x:e.min.x,Pa.y=s.normal.y>0?e.max.y:e.min.y,Pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pu=new Je,to=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var no=class extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},io=new k,so=new k,mu=new Je,or=new _r,Ia=new gi,dc=new k,gu=new k,ro=class extends Gn{constructor(e=new gt,t=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)io.fromBufferAttribute(t,s-1),so.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=io.distanceTo(so);e.setAttribute("lineDistance",new dt(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;mu.copy(s).invert(),or.copy(e.ray).applyMatrix4(mu);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let _=f,p=v-1;_<p;_+=c){let g=h.getX(_),w=h.getX(_+1),C=La(this,e,or,o,g,w,_);C&&t.push(C)}if(this.isLineLoop){let _=h.getX(v-1),p=h.getX(f),g=La(this,e,or,o,_,p,v-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let _=f,p=v-1;_<p;_+=c){let g=La(this,e,or,o,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=La(this,e,or,o,v-1,f,v-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function La(i,e,t,n,s,r,a){let l=i.geometry.attributes.position;if(io.fromBufferAttribute(l,s),so.fromBufferAttribute(l,r),t.distanceSqToSegment(io,so,dc,gu)>n)return;dc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(dc);if(!(c<e.near||c>e.far))return{distance:c,point:gu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var vu=new k,xu=new k,Mr=class extends ro{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)vu.fromBufferAttribute(t,s),xu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vu.distanceTo(xu);e.setAttribute("lineDistance",new dt(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sr=class extends tn{constructor(e=[],t=xi,n,s,r,a,l,o,c,h){super(e,t,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},br=class extends tn{constructor(e,t,n,s,r,a,l,o,c){super(e,t,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wn=class extends tn{constructor(e,t,n=qn,s,r,a,l=St,o=St,c,h=ti,u=1){if(h!==ti&&h!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends Wn{constructor(e,t=qn,n=xi,s,r,a=St,l=St,o,c=ti){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Er=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pi=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],u=[],d=0,f=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function v(_,p,g,w,C,M,T,y,m,x,I){let E=M/m,L=T/x,R=M/2,A=T/2,U=y/2,D=m+1,O=x+1,F=0,G=0,V=new k;for(let Y=0;Y<O;Y++){let re=Y*L-A;for(let le=0;le<D;le++){let me=le*E-R;V[_]=me*w,V[p]=re*C,V[g]=U,c.push(V.x,V.y,V.z),V[_]=0,V[p]=0,V[g]=y>0?1:-1,h.push(V.x,V.y,V.z),u.push(le/m),u.push(1-Y/x),F+=1}}for(let Y=0;Y<x;Y++)for(let re=0;re<m;re++){let le=d+re+D*Y,me=d+re+D*(Y+1),H=d+(re+1)+D*(Y+1),ae=d+(re+1)+D*Y;o.push(le,me,ae),o.push(me,H,ae),G+=6}l.addGroup(f,G,I),f+=G,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ns=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],v=0,_=[],p=n/2,g=0;w(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(f,2));function w(){let M=new k,T=new k,y=0,m=(t-e)/n;for(let x=0;x<=r;x++){let I=[],E=x/r,L=E*(t-e)+e;for(let R=0;R<=s;R++){let A=R/s,U=A*o+l,D=Math.sin(U),O=Math.cos(U);T.x=L*D,T.y=-E*n+p,T.z=L*O,u.push(T.x,T.y,T.z),M.set(D,m,O).normalize(),d.push(M.x,M.y,M.z),f.push(A,1-E),I.push(v++)}_.push(I)}for(let x=0;x<s;x++)for(let I=0;I<r;I++){let E=_[I][x],L=_[I+1][x],R=_[I+1][x+1],A=_[I][x+1];(e>0||I!==0)&&(h.push(E,L,A),y+=3),(t>0||I!==r-1)&&(h.push(L,R,A),y+=3)}c.addGroup(g,y,0),g+=y}function C(M){let T=v,y=new Se,m=new k,x=0,I=M===!0?e:t,E=M===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,p*E,0),d.push(0,E,0),f.push(.5,.5),v++;let L=v;for(let R=0;R<=s;R++){let U=R/s*o+l,D=Math.cos(U),O=Math.sin(U);m.x=I*O,m.y=p*E,m.z=I*D,u.push(m.x,m.y,m.z),d.push(0,E,0),y.x=D*.5+.5,y.y=O*.5*E+.5,f.push(y.x,y.y),v++}for(let R=0;R<s;R++){let A=T+R,U=L+R;M===!0?h.push(U,U+1,A):h.push(U+1,U,A),x+=3}c.addGroup(g,x,M===!0?1:2),g+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new Se:new k);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],l=new k,o=new Je;for(let f=0;f<=e;f++){let v=f/e;s[f]=this.getTangentAt(v,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let v=Math.acos(st(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(l,v))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(f=-f);for(let v=1;v<=e;v++)r[v].applyMatrix4(o.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fs=class extends An{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new Se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,f=c-this.aY;o=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ao=class extends Fs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let i=0,e=0,t=0,n=0;function s(r,a,l,o){i=r,e=l,t=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,u){let d=(a-r)/c-(l-r)/(c+h)+(l-a)/h,f=(l-a)/h-(o-a)/(h+u)+(o-l)/u;d*=h,f*=h,s(a,l,d,f)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var _u=new k,yu=new k,fc=new $c,pc=new $c,mc=new $c,oo=class extends An{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(yu.subVectors(s[0],s[1]).add(s[0]),c=yu);let u=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(_u.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_u),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),v<1e-4&&(v=_),p<1e-4&&(p=_),fc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,_,p),pc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,_,p),mc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,_,p)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),pc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),mc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(fc.calc(o),pc.calc(o),mc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,l=i*i,o=i*l;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*l+r*i+t}function Wp(i,e){let t=1-i;return t*t*e}function Xp(i,e){return 2*(1-i)*i*e}function qp(i,e){return i*i*e}function cr(i,e,t,n){return Wp(i,e)+Xp(i,t)+qp(i,n)}function Yp(i,e){let t=1-i;return t*t*t*e}function Zp(i,e){let t=1-i;return 3*t*t*i*e}function Jp(i,e){return 3*(1-i)*i*i*e}function Kp(i,e){return i*i*i*e}function hr(i,e,t,n,s){return Yp(i,e)+Zp(i,t)+Jp(i,n)+Kp(i,s)}var Tr=class extends An{constructor(e=new Se,t=new Se,n=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(hr(e,s.x,r.x,a.x,l.x),hr(e,s.y,r.y,a.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends An{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(hr(e,s.x,r.x,a.x,l.x),hr(e,s.y,r.y,a.y,l.y),hr(e,s.z,r.z,a.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ar=class extends An{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends An{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends An{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(e,s.x,r.x,a.x),cr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends An{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(e,s.x,r.x,a.x),cr(e,s.y,r.y,a.y),cr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Mu(l,o.x,c.x,h.x,u.x),Mu(l,o.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},yc=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:oo,CubicBezierCurve:Tr,CubicBezierCurve3:lo,EllipseCurve:Fs,LineCurve:Ar,LineCurve3:co,QuadraticBezierCurve:Rr,QuadraticBezierCurve3:ho,SplineCurve:Cr}),uo=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new yc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pr=class extends uo{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ar(this.currentPoint.clone(),new Se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Rr(this.currentPoint.clone(),new Se(e,t),new Se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let l=new Tr(this.currentPoint.clone(),new Se(e,t),new Se(n,s),new Se(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Cr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+l,t+o,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,l,o),this}absellipse(e,t,n,s,r,a,l,o){let c=new Fs(e,t,n,s,r,a,l,o);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Us=class extends Pr{constructor(e){super(e),this.uuid=Ws(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Pr().fromJSON(s))}return this}};function $p(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=dd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=nm(i,e,r,t)),i.length>80*t){l=i[0],o=i[1];let h=l,u=o;for(let d=t;d<s;d+=t){let f=i[d],v=i[d+1];f<l&&(l=f),v<o&&(o=v),f>h&&(h=f),v>u&&(u=v)}c=Math.max(h-l,u-o),c=c!==0?32767/c:0}return Ir(r,a,t,l,o,c,0),a}function dd(i,e,t,n,s){let r;if(s===fm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Su(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Su(a/n|0,i[a],i[a+1],r);return r&&Os(r,r.next)&&(Dr(r),r=r.next),r}function ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Os(t,t.next)||It(t.prev,t,t.next)===0)){if(Dr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ir(i,e,t,n,s,r,a){if(!i)return;!a&&r&&om(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?jp(i,n,s,r):Qp(i)){e.push(o.i,i.i,c.i),Dr(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=em(ts(i),e),Ir(i,e,t,n,s,r,2)):a===2&&tm(i,e,t,n,s,r):Ir(ts(i),e,t,n,s,r,1);break}}}function Qp(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,l=e.y,o=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(l,o,c),d=Math.max(s,r,a),f=Math.max(l,o,c),v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=f&&lr(s,l,r,o,a,c,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function jp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(l,o,c),v=Math.min(h,u,d),_=Math.max(l,o,c),p=Math.max(h,u,d),g=Mc(f,v,e,t,n),w=Mc(_,p,e,t,n),C=i.prevZ,M=i.nextZ;for(;C&&C.z>=g&&M&&M.z<=w;){if(C.x>=f&&C.x<=_&&C.y>=v&&C.y<=p&&C!==s&&C!==a&&lr(l,h,o,u,c,d,C.x,C.y)&&It(C.prev,C,C.next)>=0||(C=C.prevZ,M.x>=f&&M.x<=_&&M.y>=v&&M.y<=p&&M!==s&&M!==a&&lr(l,h,o,u,c,d,M.x,M.y)&&It(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;C&&C.z>=g;){if(C.x>=f&&C.x<=_&&C.y>=v&&C.y<=p&&C!==s&&C!==a&&lr(l,h,o,u,c,d,C.x,C.y)&&It(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;M&&M.z<=w;){if(M.x>=f&&M.x<=_&&M.y>=v&&M.y<=p&&M!==s&&M!==a&&lr(l,h,o,u,c,d,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function em(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Os(n,s)&&pd(n,t,t.next,s)&&Lr(n,s)&&Lr(s,n)&&(e.push(n.i,t.i,s.i),Dr(t),Dr(t.next),t=i=s),t=t.next}while(t!==i);return ts(t)}function tm(i,e,t,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&hm(a,l)){let o=md(a,l);a=ts(a,a.next),o=ts(o,o.next),Ir(a,e,t,n,s,r,0),Ir(o,e,t,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function nm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let l=e[r]*n,o=r<a-1?e[r+1]*n:i.length,c=dd(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(cm(c))}s.sort(im);for(let r=0;r<s.length;r++)t=sm(s[r],t);return t}function im(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function sm(i,e){let t=rm(i,e);if(!t)return e;let n=md(t,i);return ts(n,n.next),ts(t,t.next)}function rm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Os(i,t))return t;do{if(Os(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=o&&n!==t.x&&fd(s<c?n:r,s,o,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Lr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&am(a,t)))&&(a=t,h=u)}t=t.next}while(t!==l);return a}function am(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function om(i,e,t,n){let s=i;do s.z===0&&(s.z=Mc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lm(s)}function lm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,l=0;for(let c=0;c<t&&(l++,a=a.nextZ,!!a);c++);let o=t;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Mc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fd(i,e,t,n,s,r,a,l){return(s-a)*(e-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(t-a)*(e-l)&&(t-a)*(r-l)>=(s-a)*(n-l)}function lr(i,e,t,n,s,r,a,l){return!(i===a&&e===l)&&fd(i,e,t,n,s,r,a,l)}function hm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!um(i,e)&&(Lr(i,e)&&Lr(e,i)&&dm(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Os(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Os(i,e){return i.x===e.x&&i.y===e.y}function pd(i,e,t,n){let s=Na(It(i,e,t)),r=Na(It(i,e,n)),a=Na(It(t,n,i)),l=Na(It(t,n,e));return!!(s!==r&&a!==l||s===0&&Da(i,t,e)||r===0&&Da(i,n,e)||a===0&&Da(t,i,n)||l===0&&Da(t,e,n))}function Da(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Na(i){return i>0?1:i<0?-1:0}function um(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lr(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function dm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function md(i,e){let t=Sc(i.i,i.x,i.y),n=Sc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Su(i,e,t,n){let s=Sc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bc=class{static triangulate(e,t,n=2){return $p(e,t,n)}},Qi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];bu(e),wu(n,e);let a=e.length;t.forEach(bu);for(let o=0;o<t.length;o++)s.push(a),a+=t[o].length,wu(n,t[o]);let l=bc.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function bu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Nr=class i extends gt{constructor(e=new Us([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,o=e.length;l<o;l++){let c=e[l];a(c)}this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function a(l){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:pm,C,M=!1,T,y,m,x;if(g){C=g.getSpacedPoints(h),M=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,Q),y=new k,m=new k,x=new k}d||(p=0,f=0,v=0,_=0);let I=l.extractPoints(c),E=I.shape,L=I.holes;!Qi.isClockWise(E)&&(E=E.reverse());for(let Q=0,fe=L.length;Q<fe;Q++){let he=L[Q];Qi.isClockWise(he)&&(L[Q]=he.reverse())}function A(Q){let he=10000000000000001e-36,ve=Q[0];for(let ce=1;ce<=Q.length;ce++){let Oe=ce%Q.length,Re=Q[Oe],He=Re.x-ve.x,et=Re.y-ve.y,We=He*He+et*et,B=Math.max(Math.abs(Re.x),Math.abs(Re.y),Math.abs(ve.x),Math.abs(ve.y)),Dt=he*B*B;if(We<=Dt){Q.splice(Oe,1),ce--;continue}ve=Re}}A(E),L.forEach(A);let U=L.length,D=E;for(let Q=0;Q<U;Q++){let fe=L[Q];E=E.concat(fe)}function O(Q,fe,he){return fe||Ze("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(fe,he)}let F=E.length;function G(Q,fe,he){let ve,ce,Oe,Re=Q.x-fe.x,He=Q.y-fe.y,et=he.x-Q.x,We=he.y-Q.y,B=Re*Re+He*He,Dt=Re*We-He*et;if(Math.abs(Dt)>Number.EPSILON){let we=Math.sqrt(B),Le=Math.sqrt(et*et+We*We),oe=fe.x-He/we,Qe=fe.y+Re/we,ke=he.x-We/Le,Fe=he.y+et/Le,P=((ke-oe)*We-(Fe-Qe)*et)/(Re*We-He*et);ve=oe+Re*P-Q.x,ce=Qe+He*P-Q.y;let S=ve*ve+ce*ce;if(S<=2)return new Se(ve,ce);Oe=Math.sqrt(S/2)}else{let we=!1;Re>Number.EPSILON?et>Number.EPSILON&&(we=!0):Re<-Number.EPSILON?et<-Number.EPSILON&&(we=!0):Math.sign(He)===Math.sign(We)&&(we=!0),we?(ve=-He,ce=Re,Oe=Math.sqrt(B)):(ve=Re,ce=He,Oe=Math.sqrt(B/2))}return new Se(ve/Oe,ce/Oe)}let V=[];for(let Q=0,fe=D.length,he=fe-1,ve=Q+1;Q<fe;Q++,he++,ve++)he===fe&&(he=0),ve===fe&&(ve=0),V[Q]=G(D[Q],D[he],D[ve]);let Y=[],re,le=V.concat();for(let Q=0,fe=U;Q<fe;Q++){let he=L[Q];re=[];for(let ve=0,ce=he.length,Oe=ce-1,Re=ve+1;ve<ce;ve++,Oe++,Re++)Oe===ce&&(Oe=0),Re===ce&&(Re=0),re[ve]=G(he[ve],he[Oe],he[Re]);Y.push(re),le=le.concat(re)}let me;if(p===0)me=Qi.triangulateShape(D,L);else{let Q=[],fe=[];for(let he=0;he<p;he++){let ve=he/p,ce=f*Math.cos(ve*Math.PI/2),Oe=v*Math.sin(ve*Math.PI/2)+_;for(let Re=0,He=D.length;Re<He;Re++){let et=O(D[Re],V[Re],Oe);ge(et.x,et.y,-ce),ve===0&&Q.push(et)}for(let Re=0,He=U;Re<He;Re++){let et=L[Re];re=Y[Re];let We=[];for(let B=0,Dt=et.length;B<Dt;B++){let we=O(et[B],re[B],Oe);ge(we.x,we.y,-ce),ve===0&&We.push(we)}ve===0&&fe.push(We)}}me=Qi.triangulateShape(Q,fe)}let H=me.length,ae=v+_;for(let Q=0;Q<F;Q++){let fe=d?O(E[Q],le[Q],ae):E[Q];M?(m.copy(T.normals[0]).multiplyScalar(fe.x),y.copy(T.binormals[0]).multiplyScalar(fe.y),x.copy(C[0]).add(m).add(y),ge(x.x,x.y,x.z)):ge(fe.x,fe.y,0)}for(let Q=1;Q<=h;Q++)for(let fe=0;fe<F;fe++){let he=d?O(E[fe],le[fe],ae):E[fe];M?(m.copy(T.normals[Q]).multiplyScalar(he.x),y.copy(T.binormals[Q]).multiplyScalar(he.y),x.copy(C[Q]).add(m).add(y),ge(x.x,x.y,x.z)):ge(he.x,he.y,u/h*Q)}for(let Q=p-1;Q>=0;Q--){let fe=Q/p,he=f*Math.cos(fe*Math.PI/2),ve=v*Math.sin(fe*Math.PI/2)+_;for(let ce=0,Oe=D.length;ce<Oe;ce++){let Re=O(D[ce],V[ce],ve);ge(Re.x,Re.y,u+he)}for(let ce=0,Oe=L.length;ce<Oe;ce++){let Re=L[ce];re=Y[ce];for(let He=0,et=Re.length;He<et;He++){let We=O(Re[He],re[He],ve);M?ge(We.x,We.y+C[h-1].y,C[h-1].x+he):ge(We.x,We.y,u+he)}}}J(),ne();function J(){let Q=s.length/3;if(d){let fe=0,he=F*fe;for(let ve=0;ve<H;ve++){let ce=me[ve];qe(ce[2]+he,ce[1]+he,ce[0]+he)}fe=h+p*2,he=F*fe;for(let ve=0;ve<H;ve++){let ce=me[ve];qe(ce[0]+he,ce[1]+he,ce[2]+he)}}else{for(let fe=0;fe<H;fe++){let he=me[fe];qe(he[2],he[1],he[0])}for(let fe=0;fe<H;fe++){let he=me[fe];qe(he[0]+F*h,he[1]+F*h,he[2]+F*h)}}n.addGroup(Q,s.length/3-Q,0)}function ne(){let Q=s.length/3,fe=0;te(D,fe),fe+=D.length;for(let he=0,ve=L.length;he<ve;he++){let ce=L[he];te(ce,fe),fe+=ce.length}n.addGroup(Q,s.length/3-Q,1)}function te(Q,fe){let he=Q.length;for(;--he>=0;){let ve=he,ce=he-1;ce<0&&(ce=Q.length-1);for(let Oe=0,Re=h+p*2;Oe<Re;Oe++){let He=F*Oe,et=F*(Oe+1),We=fe+ve+He,B=fe+ce+He,Dt=fe+ce+et,we=fe+ve+et;be(We,B,Dt,we)}}}function ge(Q,fe,he){o.push(Q),o.push(fe),o.push(he)}function qe(Q,fe,he){Ne(Q),Ne(fe),Ne(he);let ve=s.length/3,ce=w.generateTopUV(n,s,ve-3,ve-2,ve-1);Ue(ce[0]),Ue(ce[1]),Ue(ce[2])}function be(Q,fe,he,ve){Ne(Q),Ne(fe),Ne(ve),Ne(fe),Ne(he),Ne(ve);let ce=s.length/3,Oe=w.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);Ue(Oe[0]),Ue(Oe[1]),Ue(Oe[3]),Ue(Oe[1]),Ue(Oe[2]),Ue(Oe[3])}function Ne(Q){s.push(o[Q*3+0]),s.push(o[Q*3+1]),s.push(o[Q*3+2])}function Ue(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yc[s.type]().fromJSON(s)),new i(n,e.options)}},pm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],l=e[n*3],o=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Se(r,a),new Se(l,o),new Se(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],l=e[t*3+1],o=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],v=e[s*3+2],_=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new Se(a,1-o),new Se(c,1-u),new Se(d,1-v),new Se(_,1-g)]:[new Se(l,1-o),new Se(h,1-u),new Se(f,1-v),new Se(p,1-g)]}};function mm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vi=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,u=e/l,d=t/o,f=[],v=[],_=[],p=[];for(let g=0;g<h;g++){let w=g*d-a;for(let C=0;C<c;C++){let M=C*u-r;v.push(M,-w,0),_.push(0,0,1),p.push(C/l),p.push(1-g/o)}}for(let g=0;g<o;g++)for(let w=0;w<l;w++){let C=w+c*g,M=w+c*(g+1),T=w+1+c*(g+1),y=w+1+c*g;f.push(C,M,y),f.push(M,T,y)}this.setIndex(f),this.setAttribute("position",new dt(v,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Eu(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var gd={clone:ls,merge:cn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ct=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fo=class extends ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var po=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mo=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function As(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},go=class extends Ii{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case xc:r=e,l=2*t-n;break;case _c:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case xc:a=e,o=2*n-t;break;case _c:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,v=(n-t)/(s-t),_=v*v,p=_*v,g=-d*p+2*d*_-d*v,w=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*v+1,C=(-1-f)*p+(1.5+f)*_+.5*v,M=f*p-f*_;for(let T=0;T!==l;++T)r[T]=g*a[h+T]+w*a[c+T]+C*a[o+T]+M*a[u+T];return r}},vo=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==l;++d)r[d]=a[c+d]*u+a[o+d]*h;return r}},xo=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_o=class extends Ii{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let v=(n-t)/(s-t),_=1-v;for(let p=0;p!==l;++p)r[p]=a[c+p]*_+a[o+p]*v;return r}let d=l*2,f=e-1;for(let v=0;v!==l;++v){let _=a[c+v],p=a[o+v],g=f*d+v*2,w=u[g],C=u[g+1],M=e*d+v*2,T=h[M],y=h[M+1],m=ym(n,t,w,T,s);r[v]=vd(m,_,C,y,p)}return r}};function vd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _m(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ym(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=vd(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let o=_m(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fa(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case Ja:t=this.InterpolantFactoryMethodLinear;break;case za:t=this.InterpolantFactoryMethodSmooth;break;case gc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fa(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fa(this.settings)&&(Au(this.settings.inTangents,e),Au(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Ze("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Ze("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&yp(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)o=!0;else{let u=l*n,d=u-n,f=u+n;for(let v=0;v!==n;++v){let _=t[u+v];if(_!==t[d+v]||_!==t[f+v]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let u=l*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Au(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Ja;var Li=class extends Rn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ur;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="color";var Mo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Mo.prototype.ValueTypeName="number";var So=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)ot.slerpFlat(r,0,a,c-l,a,c,o);return r}},Fr=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Rn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ur;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="vector";var wo=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],v=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xd=new wo,Eo=class{constructor(e){this.manager=e!==void 0?e:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ua=new k,Oa=new ot,Qn=new k,Xn=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ua,Oa,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Oa,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ua,Oa,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Oa,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ai=new k,Ru=new Se,Cu=new Se,fn=class extends Xn{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,Ru,Cu),t.subVectors(Cu,Ru)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var To=class extends Xn{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ns=class extends gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rs=-90,Cs=1,Bs=class extends Gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Rs,Cs,e,t);s.layers=this.layers,this.add(s);let r=new fn(Rs,Cs,e,t);r.layers=this.layers,this.add(r);let a=new fn(Rs,Cs,e,t);a.layers=this.layers,this.add(a);let l=new fn(Rs,Cs,e,t);l.layers=this.layers,this.add(l);let o=new fn(Rs,Cs,e,t);o.layers=this.layers,this.add(o);let c=new fn(Rs,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ao=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",Mm=new RegExp("["+jc+"]","g"),eh="[^"+jc+"]",Sm="[^"+jc.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",eh),wm=/(WCOD+)?/.source.replace("WCOD",Sm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),Tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),Am=new RegExp("^"+bm+wm+Em+Tm+"$"),Rm=["material","materials","bones","map"],Ba=["__proto__","constructor","prototype"],wc=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(e){let t=Am.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=n(l.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ba.includes(n)||Ba.includes(t.objectIndex)||Ba.includes(s)||Ba.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=wc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var by=new Float32Array(1);var Ec=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var fi=Cm();function Cm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(n[o]=1024>>-c-14,n[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(n[o]=c+15<<10,n[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function Pm(i){Math.abs(i)>65504&&Ye("DataUtils.toHalfFloat(): Value out of range."),i=st(i,-65504,65504),fi.floatView[0]=i;let e=fi.uint32View[0],t=e>>23&511;return fi.baseTable[t]+((e&8388607)>>fi.shiftTable[t])}function Im(i){let e=i>>10;return fi.uint32View[0]=fi.mantissaTable[fi.offsetTable[e]+(i&1023)]+fi.exponentTable[e],fi.floatView[0]}var Ur=class{static toHalfFloat(e){return Pm(e)}static fromHalfFloat(e){return Im(e)}};function th(i,e,t,n){let s=Lm(n);switch(t){case Gc:return i*e;case Ui:return i*e/s.components*s.byteLength;case Lo:return i*e/s.components*s.byteLength;case Cn:return i*e*2/s.components*s.byteLength;case Do:return i*e*2/s.components*s.byteLength;case Wc:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case os:return i*e*4/s.components*s.byteLength;case Vr:case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:case Oo:return Math.max(i,16)*Math.max(e,8)/4;case No:case Uo:return Math.max(i,8)*Math.max(e,8)/2;case Bo:case zo:case Ho:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case qr:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sl:case rl:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ol:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yr:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lm(i){switch(i){case jt:case kr:return{byteLength:1,components:1};case Gs:case Hr:case Yt:return{byteLength:2,components:1};case Po:case Io:return{byteLength:2,components:4};case qn:case Co:case Bt:return{byteLength:4,components:1};case Hc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nm(i){let e=new WeakMap;function t(o,c){let h=o.array,u=o.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),o.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let v=1;v<d.length;v++){let _=d[f],p=d[v];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let v=0,_=d.length;v<_;v++){let p=d[v];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T0=`#ifdef USE_ANISOTROPY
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,L0=`uniform sampler2D dfgLUT;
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
}`,D0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,ev=`#define NORMAL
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
}`,tv=`#define NORMAL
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
}`,nv=`#define PHONG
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
}`,iv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
}`,av=`#define TOON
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
}`,ov=`#define TOON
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
}`,lv=`uniform float size;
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 color;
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
}`,dv=`uniform float rotation;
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
}`,fv=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Fm,alphahash_pars_fragment:Um,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:km,aomap_fragment:Hm,aomap_pars_fragment:Vm,batching_pars_vertex:Gm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:jm,color_fragment:e0,color_pars_fragment:t0,color_pars_vertex:n0,color_vertex:i0,common:s0,defaultnormal_vertex:r0,displacementmap_pars_vertex:a0,displacementmap_vertex:o0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:h0,colorspace_pars_fragment:u0,envmap_fragment:d0,envmap_common_pars_fragment:f0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:T0,envmap_vertex:g0,fog_vertex:v0,fog_pars_vertex:x0,fog_fragment:_0,fog_pars_fragment:y0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:S0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:w0,lights_pars_begin:E0,lights_toon_fragment:A0,lights_toon_pars_fragment:R0,lights_phong_fragment:C0,lights_phong_pars_fragment:P0,lights_physical_fragment:I0,lights_physical_pars_fragment:L0,lights_fragment_begin:D0,lights_fragment_maps:N0,lights_fragment_end:F0,lightprobes_pars_fragment:U0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:k0,map_fragment:H0,map_pars_fragment:V0,map_particle_fragment:G0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:K0,morphtarget_vertex:$0,normal_fragment_begin:Q0,normal_fragment_maps:j0,normal_pars_fragment:eg,normal_pars_vertex:tg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:ag,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:vg,shadowmap_vertex:xg,shadowmask_pars_fragment:_g,skinbase_vertex:yg,skinning_pars_vertex:Mg,skinning_vertex:Sg,skinnormal_vertex:bg,specularmap_fragment:wg,specularmap_pars_fragment:Eg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Ig,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ng,background_frag:Fg,backgroundCube_vert:Ug,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:zg,depth_vert:kg,depth_frag:Hg,distance_vert:Vg,distance_frag:Gg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:Kg,meshlambert_frag:$g,meshmatcap_vert:Qg,meshmatcap_frag:jg,meshnormal_vert:ev,meshnormal_frag:tv,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:av,meshtoon_frag:ov,points_vert:lv,points_frag:cv,shadow_vert:hv,shadow_frag:uv,sprite_vert:dv,sprite_frag:fv},$r=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new ct({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:is});r.uniforms.tEquirect.value=t;let a=new lt(s,r),l=t.minFilter;return t.minFilter===mn&&(t.minFilter=Mt),new Bs(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},fl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new lt(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===xi||e.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pl(i,e,t){return new $r(i,{minFilter:mn,generateMipmaps:e,type:Yt,colorSpace:ji,depthBuffer:t})}function qs(i,e,t){return new ct({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:pn,blending:is,depthTest:!1,depthWrite:!1})}function _d(i){return qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yd(i){return qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pv=256,Md=256,mv=512,sh=class{constructor(e){this._cubeMapGenerator=new fl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(hl(6/r),16),pv),l=Math.min(2*a,Md),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pl(a,!1,!1),n.texture.minFilter=Mt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===xi||e.mapping===Fi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hl(s),Md),mv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gv(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},oi={basic:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:cn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:cn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ft(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:cn([Ie.points,Ie.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:cn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:cn([Ie.common,Ie.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:cn([Ie.sprite,Ie.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:cn([Ie.common,Ie.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:cn([Ie.lights,Ie.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};oi.physical={uniforms:cn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ul={r:0,b:0,g:0},vv=new Je,Hd=new je;Hd.set(-1,0,0,0,1,0,0,0,1);function xv(i,e,t,n,s,r){let a=new ft(0),l=s===!0?0:1,o,c,h=null,u=0,d=null,f=new WeakMap,v=null;function _(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let m=y.mapping;(m===xi||m===Fi||m===Br||m===zr)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(T):y=e.get(y)}return y}function p(T){let y=T.background,m=f.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m));let x=T.backgroundBlurriness;if(m.texture!==y||m.version!==y.pmremVersion||m.blurriness!==x){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;v===null&&(v=new sh(i)),m.renderTarget=v.fromTexture(y,x,m.renderTarget),m.texture!==y&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),y.addEventListener("dispose",m.onTextureDispose),m.texture=y),m.version=y.pmremVersion,m.blurriness=x}return m.renderTarget.texture}function g(T){let y=!1,m=_(T);m===null?C(a,l):m&&m.isColor&&(C(m,1),y=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(T,y){let m=_(y);m&&m.isCubeTexture?(c===void 0&&(c=new lt(new Pi(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:ls(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vv.makeRotationFromEuler(y.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hd),c.material.toneMapped=at.getTransfer(m.colorSpace)!==yt,(h!==m||u!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new lt(new vi(2,2),new ct({name:"BackgroundMaterial",uniforms:ls(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,o.material.toneMapped=at.getTransfer(m.colorSpace)!==yt,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==i.toneMapping)&&(o.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function C(T,y){T.getRGB(ul,Qc(i)),t.buffers.color.setClear(ul.r,ul.g,ul.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),l=y,C(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,C(a,l)},render:g,addToRenderList:w,dispose:M}}function _v(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function l(L,R,A,U,D){let O=!1,F=u(L,U,A,R);r!==F&&(r=F,c(r.object)),O=f(L,U,A,D),O&&v(L,U,A,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(L,R,A,U),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function o(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,R,A,U){let D=U.wireframe===!0,O=n[R.id];O===void 0&&(O={},n[R.id]=O);let F=L.isInstancedMesh===!0?L.id:0,G=O[F];G===void 0&&(G={},O[F]=G);let V=G[A.id];V===void 0&&(V={},G[A.id]=V);let Y=V[D];return Y===void 0&&(Y=d(o()),V[D]=Y),Y}function d(L){let R=[],A=[],U=[];for(let D=0;D<t;D++)R[D]=0,A[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:A,attributeDivisors:U,object:L,attributes:{},index:null}}function f(L,R,A,U){let D=r.attributes,O=R.attributes,F=0,G=A.getAttributes();for(let V in G)if(G[V].location>=0){let re=D[V],le=O[V];if(le===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(le=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(le=L.instanceColor)),re===void 0||re.attribute!==le||le&&re.data!==le.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function v(L,R,A,U){let D={},O=R.attributes,F=0,G=A.getAttributes();for(let V in G)if(G[V].location>=0){let re=O[V];re===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(re=L.instanceColor));let le={};le.attribute=re,re&&re.data&&(le.data=re.data),D[V]=le,F++}r.attributes=D,r.attributesNum=F,r.index=U}function _(){let L=r.newAttributes;for(let R=0,A=L.length;R<A;R++)L[R]=0}function p(L){g(L,0)}function g(L,R){let A=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;A[L]=1,U[L]===0&&(i.enableVertexAttribArray(L),U[L]=1),D[L]!==R&&(i.vertexAttribDivisor(L,R),D[L]=R)}function w(){let L=r.newAttributes,R=r.enabledAttributes;for(let A=0,U=R.length;A<U;A++)R[A]!==L[A]&&(i.disableVertexAttribArray(A),R[A]=0)}function C(L,R,A,U,D,O,F){F===!0?i.vertexAttribIPointer(L,R,A,D,O):i.vertexAttribPointer(L,R,A,U,D,O)}function M(L,R,A,U){_();let D=U.attributes,O=A.getAttributes(),F=R.defaultAttributeValues;for(let G in O){let V=O[G];if(V.location>=0){let Y=D[G];if(Y===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let re=Y.normalized,le=Y.itemSize,me=e.get(Y);if(me===void 0)continue;let H=me.buffer,ae=me.type,J=me.bytesPerElement,ne=ae===i.INT||ae===i.UNSIGNED_INT||Y.gpuType===Co;if(Y.isInterleavedBufferAttribute){let te=Y.data,ge=te.isInterleavedBuffer===!0?te.stride:te.itemSize,qe=Y.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let be=0;be<V.locationSize;be++)g(V.location+be,te.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let be=0;be<V.locationSize;be++)p(V.location+be);i.bindBuffer(i.ARRAY_BUFFER,H);for(let be=0;be<V.locationSize;be++)C(V.location+be,le/V.locationSize,ae,re,ge*J,(qe+le/V.locationSize*be)*J,ne)}else{if(Y.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)g(V.location+te,Y.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let te=0;te<V.locationSize;te++)p(V.location+te);i.bindBuffer(i.ARRAY_BUFFER,H);for(let te=0;te<V.locationSize;te++)C(V.location+te,le/V.locationSize,ae,re,le*J,le/V.locationSize*te*J,ne)}}else if(F!==void 0){let re=F[G];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(V.location,re);break;case 3:i.vertexAttrib3fv(V.location,re);break;case 4:i.vertexAttrib4fv(V.location,re);break;default:i.vertexAttrib1fv(V.location,re)}}}}w()}function T(){I();for(let L in n){let R=n[L];for(let A in R){let U=R[A];for(let D in U){let O=U[D];for(let F in O)h(O[F].object),delete O[F];delete U[D]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let R=n[L.id];for(let A in R){let U=R[A];for(let D in U){let O=U[D];for(let F in O)h(O[F].object),delete O[F];delete U[D]}}delete n[L.id]}function m(L){for(let R in n){let A=n[R];for(let U in A){let D=A[U];if(D[L.id]===void 0)continue;let O=D[L.id];for(let F in O)h(O[F].object),delete O[F];delete D[L.id]}}}function x(L){for(let R in n){let A=n[R],U=L.isInstancedMesh===!0?L.id:0,D=A[U];if(D!==void 0){for(let O in D){let F=D[O];for(let G in F)h(F[G].object),delete F[G];delete D[O]}delete A[U],Object.keys(A).length===0&&delete n[R]}}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:x,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:p,disableUnusedAttributes:w}}function yv(i,e,t){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),t.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),t.update(c,n,h))}function l(o,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Mv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==gn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let x=m===Yt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==jt&&m!==Bt&&!x&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=o(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:C,maxFragmentUniforms:M,maxSamples:T,samples:y}}function Sv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vn,l=new je,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let v=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,C=w*4,M=g.clippingState||null;o.value=M,M=h(v,d,C,f);for(let T=0;T!==C;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,v){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=o.value,v!==!0||p===null){let g=f+_*4,w=d.matrixWorldInverse;l.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let C=0,M=f;C!==_;++C,M+=4)a.copy(u[C]).applyMatrix4(w,l),a.normal.toArray(p,M),p[M+3]=a.constant}o.value=p,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Sd=256,bv=3,wv=20,Vd=256,Gd=16,Ev=3,Tv=new k,Av=new ft,ml=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Tv}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,d=o.autoClearColor,f=o.autoClearDepth,v=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(Av));let p=new Bs(n,s,h);return p.position.copy(l),p.update(o,e),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=f,o.autoClearStencil=v,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sd,hl(e))}_fromTexture(e,t){e.mapping===xi||e.mapping===Fi?this._setSize(e.image.length===0?Sd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pl(e,!1,!1),n=Math.log2(e)-bv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rv(),this._integrationMaterial=Cv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Gd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Ev)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(Vd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Rv(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vd}u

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
	`)}function Cv(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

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
	`)}function Pv(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wv}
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
	`)}function Iv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Br||f===zr)if(e.has(d)){let v=e.get(d).texture;return l(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let _=new $r(v.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),l(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,v=f===Br||f===zr,_=f===xi||f===Fi;if(v||_){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ml(i)),p=v?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let w=d.image;return v&&w&&w.height>0||_&&w&&o(w)?(n===null&&(n=new ml(i)),p=v?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function l(d,f){return f===Br?d.mapping=xi:f===zr&&(d.mapping=Fi),d}function o(d){let f=0,v=6;for(let _=0;_<v;_++)d[_]!==void 0&&f++;return f===v}function c(d){let f=d.target;f.removeEventListener("dispose",c);let v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Lv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function Dv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function l(v){o(v.target)}function o(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",l),delete s[v.id],a.unregister(v);let _=r.get(v);_&&(e.remove(_),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(v){let _=v.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function u(v){let _=v.index,p=v.attributes.position,g=0;if(p===void 0)return;let w=_!==null?_.count:p.count-1,C=p.count>=65535?xr:vr,M=new C(Math.ceil(w/3)*6,1),T=M.array;if(_!==null){let m=_.array;g=_.version;for(let x=0,I=0;x<w;x+=3){let E=m[x+0],L=m[x+1],R=m[x+2];T[I++]=E,T[I++]=L,T[I++]=L,T[I++]=R,T[I++]=R,T[I++]=E}}else{g=p.version;for(let m=0,x=0;m<w;m+=3){let I=m+0,E=m+1,L=m+2;T[x++]=I,T[x++]=E,T[x++]=E,T[x++]=L,T[x++]=L,T[x++]=I}}M.version=g;let y=r.get(v);y&&e.remove(y),r.set(v,M)}function d(v){let _=r.get(v);if(_){let p=v.index;p!==null&&_.version<p.version&&u(v)}else u(v);return r.get(v)}function f(){for(let v in s){let _=s[v].deref();_!==void 0&&o(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Nv(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function o(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Fv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Uv(i,e,t){let n=new WeakMap,s=new ut;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let I=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],w=l.morphAttributes.color||[],C=0;f===!0&&(C=1),v===!0&&(C=2),_===!0&&(C=3);let M=l.attributes.position.count*C,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*T*4*u),m=new mi(y,M,T,u);m.type=Bt,m.needsUpdate=!0;let x=C*4;for(let E=0;E<u;E++){let L=p[E],R=g[E],A=w[E],U=M*T*4*E;for(let D=0;D<L.count;D++){let O=D*x;f===!0&&(s.fromBufferAttribute(L,D),y[U+O+0]=s.x,y[U+O+1]=s.y,y[U+O+2]=s.z,y[U+O+3]=0),v===!0&&(s.fromBufferAttribute(R,D),y[U+O+4]=s.x,y[U+O+5]=s.y,y[U+O+6]=s.z,y[U+O+7]=0),_===!0&&(s.fromBufferAttribute(A,D),y[U+O+8]=s.x,y[U+O+9]=s.y,y[U+O+10]=s.z,y[U+O+11]=A.itemSize===4?s.w:1)}}d={count:u,texture:m,size:new Se(M,T)},n.set(l,d),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let v=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",v),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ov(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var Bv={[Lc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Uc]:"CUSTOM_TONE_MAPPING"};function zv(i,e,t,n,s,r){let a=new Ft(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new gt;h.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dt([0,2,0,0,2,0],2));let u=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new lt(h,u),f=new To(-1,1,1,-1,0,1),v=null,_=null,p=!1,g,w=null,C=[],M=!1,T=performance.now();this.setSize=function(y,m){a.setSize(y,m),l!==null&&l.setSize(y,m),o!==null&&o.setSize(y,m);for(let x=0;x<C.length;x++){let I=C[x];I.setSize&&I.setSize(y,m)}},this.setEffects=function(y){C=y,M=C.length>0&&C[0].isRenderPass===!0;let m=a.width,x=a.height;C.length>0&&l===null&&(l=new Ft(m,x,{type:Yt,depthBuffer:!1,stencilBuffer:!1}),o=new Ft(m,x,{type:Yt,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&C.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Wn(m,x),r===!0&&(c.format=ri,c.type=as)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<C.length;E++){let L=C[E];L.setSize&&L.setSize(m,x),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,m){if(p||y.toneMapping===Nn&&C.length===0)return!1;if(w=m,m!==null){let x=m.width,I=m.height;(a.width!==x||a.height!==I)&&this.setSize(x,I)}return M===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Nn,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=g,p=!0;let m=performance.now(),x=(m-T)/1e3;T=m;let I=a,E=l;for(let L=0;L<C.length;L++){let R=C[L];R.enabled!==!1&&(R.render(y,E,I,x),R.needsSwap!==!1&&(I=E,E=E===l?o:l))}if(v!==y.outputColorSpace||_!==y.toneMapping){v=y.outputColorSpace,_=y.toneMapping,u.defines={},at.getTransfer(v)===yt&&(u.defines.SRGB_TRANSFER="");let L=Bv[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(w),y.render(d,f),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Wd=new tn,Xd=new Wn(1,1),qd=new wr(1),Yd=new mi,Zd=new ja,Jd=new Sr,bd=[],wd=[],Ed=new Float32Array(16),Td=new Float32Array(9),Ad=new Float32Array(4);function Ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bd[s];if(r===void 0&&(r=new Float32Array(s),bd[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vl(i,e){let t=wd[e];t===void 0&&(t=new Int32Array(e),wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Ad.set(n),i.uniformMatrix2fv(this.addr,!1,Ad),Jt(t,n)}}function Xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Td.set(n),i.uniformMatrix3fv(this.addr,!1,Td),Jt(t,n)}}function qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Ed.set(n),i.uniformMatrix4fv(this.addr,!1,Ed),Jt(t,n)}}function Yv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function xl(i){return i.version===0&&(i.compareFunction=Zc,i.needsUpdate=!0),i}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xl(Xd):r=Wd,t.setTexture2D(e||r,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zd,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xl(qd):r=Jd,t.setTextureCube(e||r,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yd,s)}function rx(i){switch(i){case 5126:return kv;case 35664:return Hv;case 35665:return Vv;case 35666:return Gv;case 35674:return Wv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return Kv;case 5125:return $v;case 36294:return Qv;case 36295:return jv;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ax(i,e){i.uniform1fv(this.addr,e)}function ox(i,e){let t=Ys(e,this.size,2);i.uniform2fv(this.addr,t)}function lx(i,e){let t=Ys(e,this.size,3);i.uniform3fv(this.addr,t)}function cx(i,e){let t=Ys(e,this.size,4);i.uniform4fv(this.addr,t)}function hx(i,e){let t=Ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ux(i,e){let t=Ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dx(i,e){let t=Ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fx(i,e){i.uniform1iv(this.addr,e)}function px(i,e){i.uniform2iv(this.addr,e)}function mx(i,e){i.uniform3iv(this.addr,e)}function gx(i,e){i.uniform4iv(this.addr,e)}function vx(i,e){i.uniform1uiv(this.addr,e)}function xx(i,e){i.uniform2uiv(this.addr,e)}function _x(i,e){i.uniform3uiv(this.addr,e)}function yx(i,e){i.uniform4uiv(this.addr,e)}function Mx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xl(Xd):a=Wd;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Sx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zd,r[a])}function bx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xl(qd):a=Jd;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function wx(i,e,t){let n=this.cache,s=e.length,r=vl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yd,r[a])}function Ex(i){switch(i){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return vx;case 36294:return xx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return wx}}var rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ex(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},nh=/(\w+)(\])?(\[|\.)?/g;function Rd(i,e){i.seq.push(e),i.map[e.id]=e}function Tx(i,e,t){let n=i.name,s=n.length;for(nh.lastIndex=0;;){let r=nh.exec(n),a=nh.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Rd(t,c===void 0?new rh(l,i,e):new ah(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new oh(l),Rd(t,u)),t=u}}}var Xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);Tx(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Cd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ax=37297,Rx=0;function Cx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Pd=new je;function Px(i){at._getMatrix(Pd,at.workingColorSpace,i);let e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case dr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Id(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cx(i.getShaderSource(e),l)}else return r}function Ix(i,e){let t=Px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[Lc]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[Fc]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Uc]:"Custom"};function Dx(i,e){let t=Lx[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new k;function Nx(){at.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function Ux(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ox(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Kr(i){return i!==""}function Ld(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(i){return i.replace(Bx,zx)}function zx(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lh(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(kx,Hx)}function Hx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Vx={[Or]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function Gx(i){return Vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[Fi]:"ENVMAP_MODE_REFRACTION"};function Xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function Yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qx[i.combine]||"ENVMAP_BLENDING_NONE"}function Zx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=Gx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xx(t),u=Yx(t),d=Fx(t),f=Ux(r),v=s.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Kr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Kr).join(`
`),p.length>0&&(p+=`
`)):(_=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),p=[Fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?it.tonemapping_pars_fragment:"",t.toneMapping!==Nn?Dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Ix("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),a=lh(a),a=Ld(a,t),a=Dd(a,t),l=lh(l),l=Ld(l,t),l=Dd(l,t),a=Nd(a),l=Nd(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Yn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=g+_+a,C=g+p+l,M=Cd(s,s.VERTEX_SHADER,w),T=Cd(s,s.FRAGMENT_SHADER,C);s.attachShader(v,M),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function y(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(T)||"",U=L.trim(),D=R.trim(),O=A.trim(),F=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,T);else{let V=Id(s,M,"vertex"),Y=Id(s,T,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+V+`
`+Y)}else U!==""?Ye("WebGLProgram: Program Info Log:",U):(D===""||O==="")&&(G=!1);G&&(E.diagnostics={runnable:F,programLog:U,vertexShader:{log:D,prefix:_},fragmentShader:{log:O,prefix:p}})}s.deleteShader(M),s.deleteShader(T),m=new Xs(s,v),x=Ox(s,v)}let m;this.getUniforms=function(){return m===void 0&&y(this),m};let x;this.getAttributes=function(){return x===void 0&&y(this),x};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,Ax)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=T,this}var Jx=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hh(e),t.set(e,n)),n}},hh=class{constructor(e){this.id=Jx++,this.code=e,this.usedTimes=0}};function Kx(i){return i===Cn||i===qr||i===Yr}function $x(i,e,t,n,s,r){let a=new mr,l=new ch,o=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return o.add(m),m===0?"uv":`uv${m}`}function v(m,x,I,E,L,R){let A=E.fog,U=L.geometry,D=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,O=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||D,O),G=d[m.type],V=n.precision;m.precision!==null&&(V=n.getMaxPrecision(m.precision),V!==m.precision&&Ye("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,re=Y!==void 0?Y.length:0,le=0;U.morphAttributes.position!==void 0&&(le=1),U.morphAttributes.normal!==void 0&&(le=2),U.morphAttributes.color!==void 0&&(le=3);let me,H,ae,J;if(G){let Pe=oi[G];me=Pe.vertexShader,H=Pe.fragmentShader}else{me=m.vertexShader,H=m.fragmentShader;let Pe=l.getVertexShaderStage(m),nt=l.getFragmentShaderStage(m);l.update(m,Pe,nt),ae=Pe.id,J=nt.id}let ne=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),ge=L.isInstancedMesh===!0,qe=L.isBatchedMesh===!0,be=!!m.map,Ne=!!m.matcap,Ue=!!F,Q=Ue&&F.isPMREMTexture===!0,fe=!!m.aoMap,he=!!m.lightMap,ve=!!m.bumpMap&&m.wireframe===!1,ce=!!m.normalMap,Oe=!!m.displacementMap,Re=!!m.emissiveMap,He=!!m.metalnessMap,et=!!m.roughnessMap,We=m.anisotropy>0,B=m.clearcoat>0,Dt=m.diffuseRoughness>0,we=m.dispersion>0,Le=m.retroreflectivity>0,oe=m.iridescence>0,Qe=m.sheen>0,ke=m.transmission>0,Fe=We&&!!m.anisotropyMap,P=B&&!!m.clearcoatMap,S=B&&!!m.clearcoatNormalMap,W=B&&!!m.clearcoatRoughnessMap,ue=Dt&&!!m.diffuseRoughnessMap,ie=oe&&!!m.iridescenceMap,_e=oe&&!!m.iridescenceThicknessMap,ye=Qe&&!!m.sheenColorMap,j=Qe&&!!m.sheenRoughnessMap,ee=!!m.specularMap,Me=!!m.specularColorMap,K=!!m.specularIntensityMap,N=ke&&!!m.transmissionMap,$=ke&&!!m.thicknessMap,de=!!m.gradientMap,xe=!!m.alphaMap,Ae=m.alphaTest>0,Ce=!!m.alphaHash,Ke=!!m.extensions,pe=Nn;m.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(pe=i.toneMapping);let tt=Q?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ge={shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:me,fragmentShader:H,defines:m.defines,customVertexShaderID:ae,customFragmentShaderID:J,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:qe,batchingColor:qe&&L._colorsTexture!==null,instancing:ge,instancingColor:ge&&L.instanceColor!==null,instancingMorph:ge&&L.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:be,matcap:Ne,envMap:Ue,envMapMode:Ue&&F.mapping,envMapPMREM:Q,envMapMaxLod:Q?tt.length-1:null,envMapSize:Q?tt[0].width:null,aoMap:fe,lightMap:he,bumpMap:ve,normalMap:ce,displacementMap:Oe,emissiveMap:Re,normalMapObjectSpace:ce&&m.normalMapType===ju,normalMapTangentSpace:ce&&m.normalMapType===Xc,packedNormalMap:ce&&m.normalMapType===Xc&&Kx(m.normalMap.format),metalnessMap:He,roughnessMap:et,anisotropy:We,anisotropyMap:Fe,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Dt,diffuseRoughnessMap:ue,dispersion:we,retroreflection:Le,iridescence:oe,iridescenceMap:ie,iridescenceThicknessMap:_e,sheen:Qe,sheenColorMap:ye,sheenRoughnessMap:j,specularMap:ee,specularColorMap:Me,specularIntensityMap:K,transmission:ke,transmissionMap:N,thicknessMap:$,gradientMap:de,opaque:m.transparent===!1&&m.blending===ks&&m.alphaToCoverage===!1,alphaMap:xe,alphaTest:Ae,alphaHash:Ce,combine:m.combine,mapUv:be&&f(m.map.channel),aoMapUv:fe&&f(m.aoMap.channel),lightMapUv:he&&f(m.lightMap.channel),bumpMapUv:ve&&f(m.bumpMap.channel),normalMapUv:ce&&f(m.normalMap.channel),displacementMapUv:Oe&&f(m.displacementMap.channel),emissiveMapUv:Re&&f(m.emissiveMap.channel),metalnessMapUv:He&&f(m.metalnessMap.channel),roughnessMapUv:et&&f(m.roughnessMap.channel),anisotropyMapUv:Fe&&f(m.anisotropyMap.channel),clearcoatMapUv:P&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(m.sheenRoughnessMap.channel),specularMapUv:ee&&f(m.specularMap.channel),specularColorMapUv:Me&&f(m.specularColorMap.channel),specularIntensityMapUv:K&&f(m.specularIntensityMap.channel),transmissionMapUv:N&&f(m.transmissionMap.channel),thicknessMapUv:$&&f(m.thicknessMap.channel),alphaMapUv:xe&&f(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ce||We),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(be||xe),fog:!!A,useFog:m.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&ce===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:le,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:be&&m.map.isVideoTexture===!0&&at.getTransfer(m.map.colorSpace)===yt,decodeVideoTextureEmissive:Re&&m.emissiveMap.isVideoTexture===!0&&at.getTransfer(m.emissiveMap.colorSpace)===yt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ot,flipSided:m.side===pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ke&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&m.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ge.vertexUv1s=o.has(1),Ge.vertexUv2s=o.has(2),Ge.vertexUv3s=o.has(3),o.clear(),Ge}function _(m){let x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)x.push(I),x.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(p(x,m),g(x,m)),x.push(m.customProgramCacheKey),x.join()}function p(m,x){m.push(x.precision),m.push(x.outputColorSpace),m.push(x.envMapMode),m.push(x.envMapPMREM),m.push(x.envMapMaxLod),m.push(x.envMapSize),m.push(x.mapUv),m.push(x.alphaMapUv),m.push(x.lightMapUv),m.push(x.aoMapUv),m.push(x.bumpMapUv),m.push(x.normalMapUv),m.push(x.displacementMapUv),m.push(x.emissiveMapUv),m.push(x.metalnessMapUv),m.push(x.roughnessMapUv),m.push(x.anisotropyMapUv),m.push(x.clearcoatMapUv),m.push(x.clearcoatNormalMapUv),m.push(x.clearcoatRoughnessMapUv),m.push(x.diffuseRoughnessMapUv),m.push(x.iridescenceMapUv),m.push(x.iridescenceThicknessMapUv),m.push(x.sheenColorMapUv),m.push(x.sheenRoughnessMapUv),m.push(x.specularMapUv),m.push(x.specularColorMapUv),m.push(x.specularIntensityMapUv),m.push(x.transmissionMapUv),m.push(x.thicknessMapUv),m.push(x.combine),m.push(x.fogExp2),m.push(x.sizeAttenuation),m.push(x.morphTargetsCount),m.push(x.numSunLights),m.push(x.numDirLights),m.push(x.numPointLights),m.push(x.numSpotLights),m.push(x.numSpotLightMaps),m.push(x.numHemiLights),m.push(x.numRectAreaLights),m.push(x.numSunLightShadows),m.push(x.numDirLightShadows),m.push(x.numPointLightShadows),m.push(x.numSpotLightShadows),m.push(x.numSpotLightShadowsWithMaps),m.push(x.numLightProbeGrids),m.push(x.shadowMapType),m.push(x.toneMapping),m.push(x.numClippingPlanes),m.push(x.numClipIntersection),m.push(x.depthPacking)}function g(m,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function w(m){let x=d[m.type],I;if(x){let E=oi[x];I=gd.clone(E.uniforms)}else I=m.uniforms;return I}function C(m,x){let I=h.get(x);return I!==void 0?++I.usedTimes:(I=new Zx(i,x,m,s),c.push(I),h.set(x,I)),I}function M(m){if(--m.usedTimes===0){let x=c.indexOf(m);c[x]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){l.remove(m)}function y(){l.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:w,acquireProgram:C,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:y}}function Qx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ud(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,v,_,p,g){let w=i[e];return w===void 0?(w={id:d.id,object:d,geometry:f,material:v,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[e]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=v,w.materialVariant=a(d),w.groupOrder=_,w.renderOrder=d.renderOrder,w.z=p,w.group=g),e++,w}function o(d,f,v,_,p,g,w){w.reversedDepth===!0&&(p=-p);let C=l(d,f,v,_,p,g);v.transmission>0?n.push(C):v.transparent===!0?s.push(C):t.push(C)}function c(d,f,v,_,p,g){let w=l(d,f,v,_,p,g);v.transmission>0?n.unshift(w):v.transparent===!0?s.unshift(w):t.unshift(w)}function h(d,f){t.length>1&&t.sort(d||jx),n.length>1&&n.sort(f||Ud),s.length>1&&s.sort(f||Ud)}function u(){for(let d=e,f=i.length;d<f;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function e_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Od,i.set(n,[a])):s>=r.length?(a=new Od,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function t_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new ft};break;case"SpotLight":t={position:new k,direction:new k,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function n_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var i_=0;function s_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r_(i){let e=new t_,t=n_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Je,a=new Je;function l(c){let h=0,u=0,d=0,f=0,v=0,_=0,p=0,g=0,w=0,C=0,M=0,T=0,y=0,m=0,x=0,I=0;c.sort(s_);for(let L=0,R=c.length;L<R;L++){let A=c[L],U=A.color,D=A.intensity,O=A.distance,F=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Cn?F=A.shadow.map.texture:F=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=U.r*D,u+=U.g*D,d+=U.b*D;else if(A.isSunLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,Y=t.get(A);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[v]=Y,n.sunShadowMap[v]=F;let re=V.getViewportCount();for(let le=0;le<re;le++)n.sunShadowMatrix[_+le]=V.getMatrix(le),n.sunShadowCascade[_+le]=V._cascadeData[le];_+=re,v++}n.sun[f]=G,f++}else if(A.isDirectionalLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,Y=t.get(A);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=A.shadow.matrix,T++}n.directional[p]=G,p++}else if(A.isSpotLight){let G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(U).multiplyScalar(D),G.distance=O,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[w]=G;let V=A.shadow;if(A.map&&(n.spotLightMap[x]=A.map,x++,V.updateMatrices(A),A.castShadow&&I++),n.spotLightMatrix[w]=V.matrix,A.castShadow){let Y=t.get(A);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.spotShadow[w]=Y,n.spotShadowMap[w]=F,m++}w++}else if(A.isRectAreaLight){let G=e.get(A);G.color.copy(U).multiplyScalar(D),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[C]=G,C++}else if(A.isPointLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let V=A.shadow,Y=t.get(A);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=A.shadow.matrix,y++}n.point[g]=G,g++}else if(A.isHemisphereLight){let G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(D),G.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[M]=G,M++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==w||E.rectAreaLength!==C||E.hemiLength!==M||E.numSunShadows!==v||E.numDirectionalShadows!==T||E.numPointShadows!==y||E.numSpotShadows!==m||E.numSpotMaps!==x)&&(n.sun.length=f,n.directional.length=p,n.spot.length=w,n.rectArea.length=C,n.point.length=g,n.hemi.length=M,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+x-I,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=I,E.sunLength=f,E.directionalLength=p,E.pointLength=g,E.spotLength=w,E.rectAreaLength=C,E.hemiLength=M,E.numSunShadows=v,E.numDirectionalShadows=T,E.numPointShadows=y,E.numSpotShadows=m,E.numSpotMaps=x,n.version=i_++)}function o(c,h){let u=0,d=0,f=0,v=0,_=0,p=0,g=h.matrixWorldInverse;for(let w=0,C=c.length;w<C;w++){let M=c[w];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(M.isSpotLight){let T=n.spot[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),v++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:l,setupView:o,state:n}}function Bd(i){let e=new r_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function o(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function a_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Bd(i),e.set(s,[l])):r>=a.length?(l=new Bd(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`,c_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],h_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],zd=new Je,Jr=new k,ih=new k;function u_(i,e,t){let n=new es,s=new Se,r=new Se,a=new ut,l=new po,o=new mo,c={},h=t.maxTextureSize,u={[Ni]:pn,[pn]:Ni,[Ot]:Ot},d=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:o_,fragmentShader:l_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let v=new gt;v.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new lt(v,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let g=this.type;this.render=function(y,m,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Lu&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),R=i.state;R.setBlending(is),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=g!==this.type;A&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(D=>D.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,D=y.length;U<D;U++){let O=y[U],F=O.shadow;if(F===void 0){Ye("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let G=F.getFrameExtents();s.multiply(G),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,F.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||A===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===zs){if(O.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ft(s.x,s.y,{format:Cn,type:Yt,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new Wn(s.x,s.y,Bt),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=ti,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=St,F.map.depthTexture.magFilter=St}else O.isPointLight?(F.map=new $r(s.x),F.map.depthTexture=new wr(s.x,qn)):(F.map=new Ft(s.x,s.y),F.map.depthTexture=new Wn(s.x,s.y,qn)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=ti,this.type===Or?(F.map.depthTexture.compareFunction=V?Yc:qc,F.map.depthTexture.minFilter=Mt,F.map.depthTexture.magFilter=Mt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=St,F.map.depthTexture.magFilter=St);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();O.isPointLight!==!0&&F.updateMatrices(O,x);let re=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:x.layers;for(let le=0;le<Y;le++){let me=F.getCamera(le);if(O.isPointLight){let H=F.camera,ae=F.matrix,J=O.distance||H.far;J!==H.far&&(H.far=J,H.updateProjectionMatrix()),Jr.setFromMatrixPosition(O.matrixWorld),H.position.copy(Jr),ih.copy(H.position),ih.add(c_[le]),H.up.copy(h_[le]),H.lookAt(ih),H.updateMatrixWorld(),ae.makeTranslation(-Jr.x,-Jr.y,-Jr.z),zd.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),F._frustum.setFromProjectionMatrix(zd,H.coordinateSystem,H.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,le),i.clear();else{le===0&&(i.setRenderTarget(F.map),i.clear());let H=F.getViewport(le);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),R.viewport(a)}n=F.getFrustum(le),M(m,x,me,O,re,this.type)}F.isPointLightShadow!==!0&&this.type===zs&&w(F,x),F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,E,L)};function w(y,m){let x=e.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ft(s.x,s.y,{format:Cn,type:Yt}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(m,null,x,d,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(m,null,x,f,_,null)}function C(y,m,x,I){let E=null,L=x.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)E=L;else if(E=x.isPointLight===!0?o:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let R=E.uuid,A=m.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let D=U[A];D===void 0&&(D=E.clone(),U[A]=D,m.addEventListener("dispose",T)),E=D}if(E.visible=m.visible,E.wireframe=m.wireframe,I===zs?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:u[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,x.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=i.properties.get(E);R.light=x}return E}function M(y,m,x,I,E,L){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===zs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,y.matrixWorld);let U=e.update(y),D=y.material;if(Array.isArray(D)){let O=U.groups;for(let F=0,G=O.length;F<G;F++){let V=O[F],Y=D[V.materialIndex];if(Y&&Y.visible){let re=C(y,Y,I,L);y.onBeforeShadow(i,y,m,x,U,re,V),i.renderBufferDirect(x,null,U,re,y,V),y.onAfterShadow(i,y,m,x,U,re,V)}}}else if(D.visible){let O=C(y,D,I,L);y.onBeforeShadow(i,y,m,x,U,O,null),i.renderBufferDirect(x,null,U,O,y,null),y.onAfterShadow(i,y,m,x,U,O,null)}}let A=y.children;for(let U=0,D=A.length;U<D;U++)M(A[U],m,x,I,E,L)}function T(y){y.target.removeEventListener("dispose",T);for(let x in c){let I=c[x],E=y.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function d_(i,e){function t(){let N=!1,$=new ut,de=null,xe=new ut(0,0,0,0);return{setMask:function(Ae){de!==Ae&&!N&&(i.colorMask(Ae,Ae,Ae,Ae),de=Ae)},setLocked:function(Ae){N=Ae},setClear:function(Ae,Ce,Ke,pe,tt){tt===!0&&(Ae*=pe,Ce*=pe,Ke*=pe),$.set(Ae,Ce,Ke,pe),xe.equals($)===!1&&(i.clearColor(Ae,Ce,Ke,pe),xe.copy($))},reset:function(){N=!1,de=null,xe.set(-1,0,0,0)}}}function n(){let N=!1,$=!1,de=null,xe=null,Ae=null;return{setReversed:function(Ce){if($!==Ce){let Ke=e.get("EXT_clip_control");Ce?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),$=Ce;let pe=Ae;Ae=null,this.setClear(pe)}},getReversed:function(){return $},setTest:function(Ce){Ce?te(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(Ce){de!==Ce&&!N&&(i.depthMask(Ce),de=Ce)},setFunc:function(Ce){if($&&(Ce=hd[Ce]),xe!==Ce){switch(Ce){case Ha:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Ga:i.depthFunc(i.LESS);break;case Ri:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Ce}},setLocked:function(Ce){N=Ce},setClear:function(Ce){Ae!==Ce&&(Ae=Ce,$&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){N=!1,de=null,xe=null,Ae=null,$=!1}}}function s(){let N=!1,$=null,de=null,xe=null,Ae=null,Ce=null,Ke=null,pe=null,tt=null;return{setTest:function(Ge){N||(Ge?te(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(Ge){$!==Ge&&!N&&(i.stencilMask(Ge),$=Ge)},setFunc:function(Ge,Pe,nt){(de!==Ge||xe!==Pe||Ae!==nt)&&(i.stencilFunc(Ge,Pe,nt),de=Ge,xe=Pe,Ae=nt)},setOp:function(Ge,Pe,nt){(Ce!==Ge||Ke!==Pe||pe!==nt)&&(i.stencilOp(Ge,Pe,nt),Ce=Ge,Ke=Pe,pe=nt)},setLocked:function(Ge){N=Ge},setClear:function(Ge){tt!==Ge&&(i.clearStencil(Ge),tt=Ge)},reset:function(){N=!1,$=null,de=null,xe=null,Ae=null,Ce=null,Ke=null,pe=null,tt=null}}}let r=new t,a=new n,l=new s,o={},c=new WeakMap,h={},u={},d={},f=new WeakMap,v=[],_=null,p=!1,g=null,w=null,C=null,M=null,T=null,y=null,m=null,x=new ft(0,0,0),I=0,E=!1,L=null,R=null,A=null,U=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=G>=2);let Y=null,re={},le=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),H=new ut().fromArray(le),ae=new ut().fromArray(me);function J(N,$,de,xe){let Ae=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(N,Ce),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<de;Ke++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D($+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Ce}let ne={};ne[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),te(i.DEPTH_TEST),a.setFunc(Ri),ce(!1),Oe(Tc),te(i.CULL_FACE),he(is);function te(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ge(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function qe(N,$){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[N]===$?!1:(i.bindFramebuffer(N,$),d[N]=$,!0)}function be(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Ne(N,$){let de=v,xe=!1;if(N){de=f.get($),de===void 0&&(de=[],f.set($,de));let Ae=N.textures;if(de.length!==Ae.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Ke=Ae.length;Ce<Ke;Ce++)de[Ce]=i.COLOR_ATTACHMENT0+Ce;de.length=Ae.length,xe=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,xe=!0);xe&&i.drawBuffers(de)}function Ue(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Q={[ss]:i.FUNC_ADD,[Du]:i.FUNC_SUBTRACT,[Nu]:i.FUNC_REVERSE_SUBTRACT};Q[Fu]=i.MIN,Q[Uu]=i.MAX;let fe={[Ou]:i.ZERO,[Vs]:i.ONE,[Bu]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[Wu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[ku]:i.DST_ALPHA,[zu]:i.ONE_MINUS_SRC_COLOR,[rs]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[Hu]:i.ONE_MINUS_DST_ALPHA,[Xu]:i.CONSTANT_COLOR,[qu]:i.ONE_MINUS_CONSTANT_COLOR,[Yu]:i.CONSTANT_ALPHA,[Zu]:i.ONE_MINUS_CONSTANT_ALPHA};function he(N,$,de,xe,Ae,Ce,Ke,pe,tt,Ge){if(N===is){p===!0&&(ge(i.BLEND),p=!1);return}if(p===!1&&(te(i.BLEND),p=!0),N!==Hs){if(N!==g||Ge!==E){if((w!==ss||T!==ss)&&(i.blendEquation(i.FUNC_ADD),w=ss,T=ss),Ge)switch(N){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",N);break}else switch(N){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",N);break}C=null,M=null,y=null,m=null,x.set(0,0,0),I=0,g=N,E=Ge}return}Ae=Ae||$,Ce=Ce||de,Ke=Ke||xe,($!==w||Ae!==T)&&(i.blendEquationSeparate(Q[$],Q[Ae]),w=$,T=Ae),(de!==C||xe!==M||Ce!==y||Ke!==m)&&(i.blendFuncSeparate(fe[de],fe[xe],fe[Ce],fe[Ke]),C=de,M=xe,y=Ce,m=Ke),(pe.equals(x)===!1||tt!==I)&&(i.blendColor(pe.r,pe.g,pe.b,tt),x.copy(pe),I=tt),g=N,E=!1}function ve(N,$){N.side===Ot?ge(i.CULL_FACE):te(i.CULL_FACE);let de=N.side===pn;$&&(de=!de),ce(de),N.blending===ks&&N.transparent===!1?he(is):he(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xe=N.stencilWrite;l.setTest(xe),xe&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),He(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function Oe(N){N!==Pu?(te(i.CULL_FACE),N!==R&&(N===Tc?i.cullFace(i.BACK):N===Iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),R=N}function Re(N){N!==A&&(F&&i.lineWidth(N),A=N)}function He(N,$,de){N?(te(i.POLYGON_OFFSET_FILL),(U!==$||D!==de)&&(U=$,D=de,a.getReversed()&&($=-$,de=-de),i.polygonOffset($,de))):ge(i.POLYGON_OFFSET_FILL)}function et(N){N?te(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function We(N){N===void 0&&(N=i.TEXTURE0+O-1),Y!==N&&(i.activeTexture(N),Y=N)}function B(N,$,de){de===void 0&&(Y===null?de=i.TEXTURE0+O-1:de=Y);let xe=re[de];xe===void 0&&(xe={type:void 0,texture:void 0},re[de]=xe),(xe.type!==N||xe.texture!==$)&&(Y!==de&&(i.activeTexture(de),Y=de),i.bindTexture(N,$||ne[N]),xe.type=N,xe.texture=$)}function Dt(){let N=re[Y];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function oe(){try{i.texSubImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function Qe(){try{i.texSubImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function P(){try{i.texStorage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function S(){try{i.texStorage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function ue(){try{i.texImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function ie(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function _e(N,$){u[N]!==$&&(i.pixelStorei(N,$),u[N]=$)}function ye(N){H.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),H.copy(N))}function j(N){ae.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function ee(N,$){let de=c.get($);de===void 0&&(de=new WeakMap,c.set($,de));let xe=de.get(N);xe===void 0&&(xe=i.getUniformBlockIndex($,N.name),i.uniformBlockBinding($,xe,xe),de.set(N,xe))}function Me(N,$,de){let Ae=c.get($).get(N);o[Ae]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,de),o[Ae]=de)}function K(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,re={},d={},o={},f=new WeakMap,v=[],_=null,p=!1,g=null,w=null,C=null,M=null,T=null,y=null,m=null,x=new ft(0,0,0),I=0,E=!1,L=null,R=null,A=null,U=null,D=null,H.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:te,disable:ge,bindFramebuffer:qe,getBoundFramebuffer:be,drawBuffers:Ne,useProgram:Ue,setBlending:he,setMaterial:ve,setFlipSided:ce,setCullFace:Oe,setLineWidth:Re,setPolygonOffset:He,setScissorTest:et,activeTexture:We,bindTexture:B,unbindTexture:Dt,compressedTexImage2D:we,compressedTexImage3D:Le,texImage2D:W,texImage3D:ue,pixelStorei:_e,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:Me,texStorage2D:P,texStorage3D:S,texSubImage2D:oe,texSubImage3D:Qe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Fe,scissor:ye,viewport:j,reset:K}}function f_(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u=new Set,d,f=new WeakMap,v=new Set,_=new FinalizationRegistry(P=>v.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return p?new OffscreenCanvas(P,S):pr("canvas")}function w(P,S,W){let ue=1,ie=Fe(P);if((ie.width>W||ie.height>W)&&(ue=W/Math.max(ie.width,ie.height)),ue<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _e=Math.floor(ue*ie.width),ye=Math.floor(ue*ie.height);d===void 0&&(d=g(_e,ye));let j=S?g(_e,ye):d;return j.width=_e,j.height=ye,j.getContext("2d").drawImage(P,0,0,_e,ye),Ye("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+_e+"x"+ye+")."),j}else return"data"in P&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function C(P){return P.type===Bt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,S,W,ue,ie,_e=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ye;ue&&(ye=e.get("EXT_texture_norm16"),ye||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&ye&&(j=ye.R16_EXT),W===i.SHORT&&ye&&(j=ye.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),S===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&ye&&(j=ye.RG16_EXT),W===i.SHORT&&ye&&(j=ye.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&ye&&(j=ye.RGB16_EXT),W===i.SHORT&&ye&&(j=ye.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){let ee=_e?dr:at.getTransfer(ie);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=ee===yt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ye&&(j=ye.RGBA16_EXT),W===i.SHORT&&ye&&(j=ye.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function m(P,S){let W;return P?S===null||S===qn||S===as?W=i.DEPTH24_STENCIL8:S===Bt?W=i.DEPTH32F_STENCIL8:S===Gs&&(W=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===qn||S===as?W=i.DEPTH_COMPONENT24:S===Bt?W=i.DEPTH_COMPONENT32F:S===Gs&&(W=i.DEPTH_COMPONENT16),W}function x(P,S){return C(P)===!0||P.isFramebufferTexture&&P.minFilter!==St&&P.minFilter!==Mt?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function I(P){let S=new WeakRef(P);n.get(P).__ref=S,v.add(S),_.register(P,S,S)}function E(P){let S=n.get(P).__ref;S!==void 0&&(v.delete(S),_.unregister(S))}function L(P){A(P.target)}function R(P){U(P.target)}function A(P){P.removeEventListener("dispose",L),E(P),O(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function U(P){P.removeEventListener("dispose",R),E(P),G(P)}function D(){for(let P of v){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):A(S))}v.clear(),u.clear()}function O(P){let S=n.get(P);if(S.__webglInit===void 0)return;let W=P.source,ue=f.get(W);if(ue){let ie=ue[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&F(P),Object.keys(ue).length===0&&f.delete(W)}n.remove(P)}function F(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let W=P.source,ue=f.get(W);delete ue[S.__cacheKey],a.memory.textures--}function G(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&A(W),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let _e=0;_e<S.__webglFramebuffer[ie].length;_e++)i.deleteFramebuffer(S.__webglFramebuffer[ie][_e]);else i.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)i.deleteFramebuffer(S.__webglFramebuffer[ie]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ue=P.textures;for(let ie=0,_e=ue.length;ie<_e;ie++){let ye=n.get(ue[ie]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(ue[ie])}n.remove(P)}let V=0;function Y(){V=0}function re(){return V}function le(P){V=P}function me(){let P=V;return P>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function H(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function ae(P,S){let W=n.get(P);if(P.isVideoTexture&&Qe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ue=P.image;if(ue===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{he(W,P,S);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function J(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){he(W,P,S);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function ne(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){he(W,P,S);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function te(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){ve(W,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let ge={[Tn]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Za]:i.MIRRORED_REPEAT},qe={[St]:i.NEAREST,[Ro]:i.NEAREST_MIPMAP_NEAREST,[kc]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[$u]:i.LINEAR_MIPMAP_NEAREST,[mn]:i.LINEAR_MIPMAP_LINEAR},be={[td]:i.NEVER,[Zc]:i.ALWAYS,[nd]:i.LESS,[qc]:i.LEQUAL,[id]:i.EQUAL,[Yc]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function Ne(P,S){let W=S.magFilter,ue=S.minFilter;if(S.type===Bt&&S.format!==ti&&S.format!==ri&&e.has("OES_texture_float_linear")===!1&&((W!==St||ue!==St&&ue!==Ro)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=St,ue=ue!==St&&ue!==Mt&&S.mipmaps.length>0?Ro:St),i.texParameteri(P,i.TEXTURE_WRAP_S,ge[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ge[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ge[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,qe[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,qe[ue]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===St||S.minFilter!==kc&&S.minFilter!==mn||S.type===Bt&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ue(P,S){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",L),I(S));let ue=S.source,ie=f.get(ue);ie===void 0&&(ie={},f.set(ue,ie));let _e=H(S);if(_e!==P.__cacheKey){ie[_e]===void 0&&(ie[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ie[_e].usedTimes++;let ye=ie[P.__cacheKey];ye!==void 0&&(ie[P.__cacheKey].usedTimes--,ye.usedTimes===0&&F(S)),P.__cacheKey=_e,P.__webglTexture=ie[_e].texture}return W}function Q(P,S,W){return Math.floor(Math.floor(P/W)/S)}function fe(P,S,W,ue){let _e=P.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,ue,S.data);else{_e.sort((K,N)=>K.start-N.start);let ye=0;for(let K=1;K<_e.length;K++){let N=_e[ye],$=_e[K],de=N.start+N.count,xe=Q($.start,S.width,4),Ae=Q(N.start,S.width,4);$.start<=de+1&&xe===Ae&&Q($.start+$.count-1,S.width,4)===xe?N.count=Math.max(N.count,$.start+$.count-N.start):(++ye,_e[ye]=$)}_e.length=ye+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let K=0,N=_e.length;K<N;K++){let $=_e[K],de=Math.floor($.start/4),xe=Math.ceil($.count/4),Ae=de%S.width,Ce=Math.floor(de/S.width),Ke=xe,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Ce,Ke,pe,W,ue,S.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function he(P,S,W){let ue=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=i.TEXTURE_3D);let ie=Ue(P,S),_e=S.source;t.bindTexture(ue,P.__webglTexture,i.TEXTURE0+W);let ye=n.get(_e);if(_e.version!==ye.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let pe=at.getPrimaries(at.workingColorSpace),tt=S.colorSpace===_i?null:at.getPrimaries(S.colorSpace),Ge=S.colorSpace===_i||pe===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ee=w(S.image,!1,s.maxTextureSize);ee=ke(S,ee);let Me=r.convert(S.format,S.colorSpace),K=r.convert(S.type),N=y(S.internalFormat,Me,K,S.normalized,S.colorSpace,S.isVideoTexture);Ne(ue,S);let $,de=S.mipmaps,xe=S.isVideoTexture!==!0,Ae=ye.__version===void 0||ie===!0,Ce=_e.dataReady,Ke=x(S,ee);if(S.isDepthTexture)N=m(S.format===ri,S.type),Ae&&(xe?t.texStorage2D(i.TEXTURE_2D,1,N,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,N,ee.width,ee.height,0,Me,K,null));else if(S.isDataTexture)if(de.length>0){xe&&Ae&&t.texStorage2D(i.TEXTURE_2D,Ke,N,de[0].width,de[0].height);for(let pe=0,tt=de.length;pe<tt;pe++)$=de[pe],xe?Ce&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,$.width,$.height,Me,K,$.data):t.texImage2D(i.TEXTURE_2D,pe,N,$.width,$.height,0,Me,K,$.data);S.generateMipmaps=!1}else xe?(Ae&&t.texStorage2D(i.TEXTURE_2D,Ke,N,ee.width,ee.height),Ce&&fe(S,ee,Me,K)):t.texImage2D(i.TEXTURE_2D,0,N,ee.width,ee.height,0,Me,K,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xe&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,N,de[0].width,de[0].height,ee.depth);for(let pe=0,tt=de.length;pe<tt;pe++)if($=de[pe],S.format!==gn)if(Me!==null)if(xe){if(Ce)if(S.layerUpdates.size>0){let Ge=th($.width,$.height,S.format,S.type);for(let Pe of S.layerUpdates){let nt=$.data.subarray(Pe*Ge/$.data.BYTES_PER_ELEMENT,(Pe+1)*Ge/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Pe,$.width,$.height,1,Me,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,ee.depth,Me,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,N,$.width,$.height,ee.depth,0,$.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,ee.depth,Me,K,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,N,$.width,$.height,ee.depth,0,Me,K,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xe&&Ae&&t.texStorage2D(i.TEXTURE_2D,Ke,N,de[0].width,de[0].height);for(let pe=0,tt=de.length;pe<tt;pe++)$=de[pe],S.format!==gn?Me!==null?xe?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,$.width,$.height,Me,$.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,N,$.width,$.height,0,$.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ce&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,$.width,$.height,Me,K,$.data):t.texImage2D(i.TEXTURE_2D,pe,N,$.width,$.height,0,Me,K,$.data)}else if(S.isDataArrayTexture)if(xe){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,N,ee.width,ee.height,ee.depth),Ce)if(S.layerUpdates.size>0){let pe=th(ee.width,ee.height,S.format,S.type);for(let tt of S.layerUpdates){let Ge=ee.data.subarray(tt*pe/ee.data.BYTES_PER_ELEMENT,(tt+1)*pe/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ee.width,ee.height,1,Me,K,Ge)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,Me,K,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ee.width,ee.height,ee.depth,0,Me,K,ee.data);else if(S.isData3DTexture)xe?(Ae&&t.texStorage3D(i.TEXTURE_3D,Ke,N,ee.width,ee.height,ee.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,Me,K,ee.data)):t.texImage3D(i.TEXTURE_3D,0,N,ee.width,ee.height,ee.depth,0,Me,K,ee.data);else if(S.isFramebufferTexture){if(Ae)if(xe)t.texStorage2D(i.TEXTURE_2D,Ke,N,ee.width,ee.height);else{let pe=ee.width,tt=ee.height;for(let Ge=0;Ge<Ke;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,N,pe,tt,0,Me,K,null),pe>>=1,tt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==pe){pe.appendChild(ee),u.add(S),pe.onpaint=nt=>{let kt=nt.changedElements;for(let Un of u)kt.includes(Un.image)&&(Un.needsUpdate=!0)},pe.requestPaint();return}let tt;try{tt=pe.getElementImageDefaultSize(ee)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;pe.requestPaint();return}let Ge=Math.ceil(tt.width),Pe=Math.ceil(tt.height);if(Ge===0||Pe===0)return;(Ae||P.__width!==Ge||P.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Ge,P.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:Ge,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(xe&&Ae){let pe=Fe(de[0]);t.texStorage2D(i.TEXTURE_2D,Ke,N,pe.width,pe.height)}for(let pe=0,tt=de.length;pe<tt;pe++)$=de[pe],xe?Ce&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Me,K,$):t.texImage2D(i.TEXTURE_2D,pe,N,Me,K,$);S.generateMipmaps=!1}else if(xe){if(Ae){let pe=Fe(ee);t.texStorage2D(i.TEXTURE_2D,Ke,N,pe.width,pe.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,K,ee)}else t.texImage2D(i.TEXTURE_2D,0,N,Me,K,ee);C(S)&&S.mipmapsAutoUpdate===!0&&M(ue),ye.__version=_e.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ve(P,S,W){if(S.image.length!==6)return;let ue=Ue(P,S),ie=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let _e=n.get(ie);if(ie.version!==_e.__version||ue===!0){t.activeTexture(i.TEXTURE0+W);let ye=at.getPrimaries(at.workingColorSpace),j=S.colorSpace===_i?null:at.getPrimaries(S.colorSpace),ee=S.colorSpace===_i||ye===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Me=S.isCompressedTexture||S.image[0].isCompressedTexture,K=S.image[0]&&S.image[0].isDataTexture,N=[];for(let Pe=0;Pe<6;Pe++)!Me&&!K?N[Pe]=w(S.image[Pe],!0,s.maxCubemapSize):N[Pe]=K?S.image[Pe].image:S.image[Pe],N[Pe]=ke(S,N[Pe]);let $=N[0],de=r.convert(S.format,S.colorSpace),xe=r.convert(S.type),Ae=y(S.internalFormat,de,xe,S.normalized,S.colorSpace),Ce=S.isVideoTexture!==!0,Ke=_e.__version===void 0||ue===!0,pe=ie.dataReady,tt=x(S,$);Ne(i.TEXTURE_CUBE_MAP,S);let Ge;if(S.isDepthTexture){if(Ae=m(S.format===ri,S.type),Ke)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,$.width,$.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,$.width,$.height,0,de,xe,null)}else if(Me){Ce&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Ae,$.width,$.height);for(let Pe=0;Pe<6;Pe++){Ge=N[Pe].mipmaps;for(let nt=0;nt<Ge.length;nt++){let kt=Ge[nt];S.format!==gn?de!==null?Ce?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,0,0,kt.width,kt.height,de,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,Ae,kt.width,kt.height,0,kt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,0,0,kt.width,kt.height,de,xe,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,Ae,kt.width,kt.height,0,de,xe,kt.data)}}}else{if(Ge=S.mipmaps,Ce&&Ke){Ge.length>0&&tt++;let Pe=Fe(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Ae,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(K){Ce?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,N[Pe].width,N[Pe].height,de,xe,N[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,N[Pe].width,N[Pe].height,0,de,xe,N[Pe].data);for(let nt=0;nt<Ge.length;nt++){let Un=Ge[nt].image[Pe].image;Ce?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,0,0,Un.width,Un.height,de,xe,Un.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,Ae,Un.width,Un.height,0,de,xe,Un.data)}}else{Ce?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,de,xe,N[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,de,xe,N[Pe]);for(let nt=0;nt<Ge.length;nt++){let kt=Ge[nt];Ce?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,0,0,de,xe,kt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,Ae,de,xe,kt.image[Pe])}}}C(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),_e.__version=ie.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ce(P,S,W,ue,ie,_e){let ye=r.convert(W.format,W.colorSpace),j=r.convert(W.type),ee=y(W.internalFormat,ye,j,W.normalized,W.colorSpace),Me=n.get(S),K=n.get(W);if(K.__renderTarget=S,!Me.__hasExternalTextures){let N=Math.max(1,S.width>>_e),$=Math.max(1,S.height>>_e);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,_e,ee,N,$,S.depth,0,ye,j,null):t.texImage2D(ie,_e,ee,N,$,0,ye,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),oe(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ie,K.__webglTexture,0,Le(S)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ie,K.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(P,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let ue=S.depthTexture,ie=ue&&ue.isDepthTexture?ue.type:null,_e=m(S.stencilBuffer,ie),ye=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(S),_e,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(S),_e,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_e,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,P)}else{let ue=S.textures;for(let ie=0;ie<ue.length;ie++){let _e=ue[ie],ye=r.convert(_e.format,_e.colorSpace),j=r.convert(_e.type),ee=y(_e.internalFormat,ye,j,_e.normalized,_e.colorSpace);oe(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(S),ee,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(S),ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(P,S,W){let ue=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(S.depthTexture);ie.__renderTarget=S;let _e=ue?S.depthTexture.image[0]:S.depthTexture.image;(!ie.__webglTexture||_e.width!==S.width||_e.height!==S.height)&&(_e.width=S.width,_e.height=S.height,S.depthTexture.needsUpdate=!0),ue?te(S.depthTexture,0):ae(S.depthTexture,0);let ye=ie.__webglTexture,j=Le(S),ee=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Me=S.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ti)oe(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ee,ye,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ee,ye,0);else if(S.depthTexture.format===ri)oe(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ee,ye,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ee,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(P){let S=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ue=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){let ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",ie)};ue.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=ue}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ue=0;ue<6;ue++)Re(S.__webglFramebuffer[ue],P,ue);else P.texture.mipmaps.length>0?Re(S.__webglFramebuffer[0],P,0):Re(S.__webglFramebuffer,P,0);else if(W){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=i.createRenderbuffer(),Oe(S.__webglDepthbuffer[ue],P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Oe(S.__webglDepthbuffer,P,!1);else{let ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(P,S,W){let ue=n.get(P);S!==void 0&&ce(ue.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&He(P)}function We(P){let S=P.texture,W=n.get(P),ue=n.get(S);P.addEventListener("dispose",R),I(P);let ie=P.textures,_e=P.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(ye||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=S.version,a.memory.textures++),_e){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let ee=0;ee<S.mipmaps.length;ee++)W.__webglFramebuffer[j][ee]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ye)for(let j=0,ee=ie.length;j<ee;j++){let Me=n.get(ie[j]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&oe(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<ie.length;j++){let ee=ie[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let Me=r.convert(ee.format,ee.colorSpace),K=r.convert(ee.type),N=y(ee.internalFormat,Me,K,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),$=Le(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,N,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ce(W.__webglFramebuffer[j][ee],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else ce(W.__webglFramebuffer[j],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);C(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let j=0,ee=ie.length;j<ee;j++){let Me=ie[j],K=n.get(Me),N=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,K.__webglTexture),Ne(N,Me),ce(W.__webglFramebuffer,P,Me,i.COLOR_ATTACHMENT0+j,N,0),C(Me)&&M(N)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ue.__webglTexture),Ne(j,S),S.mipmaps.length>0)for(let ee=0;ee<S.mipmaps.length;ee++)ce(W.__webglFramebuffer[ee],P,S,i.COLOR_ATTACHMENT0,j,ee);else ce(W.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,j,0);C(S)?M(j):S.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&He(P)}function B(P){let S=P.textures;for(let W=0,ue=S.length;W<ue;W++){let ie=S[W];if(C(ie)&&ie.mipmapsAutoUpdate===!0){let _e=T(P),ye=n.get(ie).__webglTexture;t.bindTexture(_e,ye),M(_e),t.unbindTexture()}}}let Dt=[];function we(P){if(P.samples>0){if(oe(P)===!1){let S=P.textures,W=P.width,ue=P.height,ie=i.COLOR_BUFFER_BIT,_e=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(P),j=S.length>1;if(j)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Me]);let K=n.get(S[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,W,ue,0,0,W,ue,ie,i.NEAREST),o===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+Me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Dt.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Me]);let K=n.get(S[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,K,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&o){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Le(P){return Math.min(s.maxSamples,P.samples)}function oe(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Qe(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function ke(P,S){let W=P.colorSpace,ue=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==ji&&W!==_i&&(at.getTransfer(W)===yt?(ue!==gn||ie!==jt)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",W)),S}function Fe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=Y,this.getTextureUnits=re,this.setTextureUnits=le,this.setTexture2D=ae,this.setTexture2DArray=J,this.setTexture3D=ne,this.setTextureCube=te,this.rebindTextures=et,this.setupRenderTarget=We,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=oe,this.dispose=D}function p_(i,e){function t(n,s=_i){let r,a=at.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Io)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kr)return i.BYTE;if(n===Hr)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Co)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===Bt)return i.FLOAT;if(n===Yt)return i.HALF_FLOAT;if(n===Gc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===gn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===Ui)return i.RED;if(n===Lo)return i.RED_INTEGER;if(n===Cn)return i.RG;if(n===Do)return i.RG_INTEGER;if(n===os)return i.RGBA_INTEGER;if(n===Vr||n===Gr||n===Wr||n===Xr)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===Fo||n===Uo||n===Oo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bo||n===zo||n===ko||n===Ho||n===Vo||n===qr||n===Go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bo||n===zo)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ko)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ho)return r.COMPRESSED_R11_EAC;if(n===Vo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qr)return r.COMPRESSED_RG11_EAC;if(n===Go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===Ko||n===$o||n===Qo||n===jo||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===ll||n===Yr||n===cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Er(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ct({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,u=null,d=null,f=null,v=null,_=typeof XRWebGLBinding<"u",p=new uh,g={},w=t.getContextAttributes(),C=null,M=null,T=[],y=[],m=new Se,x=null,I=null,E=new fn;E.viewport=new ut;let L=new fn;L.viewport=new ut;let R=[E,L],A=new Ao,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ae=T[H];return ae===void 0&&(ae=new Ds,T[H]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(H){let ae=T[H];return ae===void 0&&(ae=new Ds,T[H]=ae),ae.getGripSpace()},this.getHand=function(H){let ae=T[H];return ae===void 0&&(ae=new Ds,T[H]=ae),ae.getHandSpace()};function O(H){let ae=y.indexOf(H.inputSource);if(ae===-1)return;let J=T[ae];J!==void 0&&(J.update(H.inputSource,H.frame,c||a),J.dispatchEvent({type:H.type,data:H.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let H=0;H<T.length;H++){let ae=y[H];ae!==null&&(y[H]=null,T[H].disconnect(ae))}U=null,D=null,p.reset();for(let H in g)delete g[H];if(e.setRenderTarget(C),f=null,d=null,u=null,s=null,M=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(m.width,m.height,!1),I!==null){let H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){l=H,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),w.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ne=null,te=null;w.depth&&(te=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=w.stencil?ri:ti,ne=w.stencil?as:qn);let ge={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ft(d.textureWidth,d.textureHeight,{format:gn,type:jt,depthTexture:new Wn(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ft(f.framebufferWidth,f.framebufferHeight,{format:gn,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(H){for(let ae=0;ae<H.removed.length;ae++){let J=H.removed[ae],ne=y.indexOf(J);ne>=0&&(y[ne]=null,T[ne].disconnect(J))}for(let ae=0;ae<H.added.length;ae++){let J=H.added[ae],ne=y.indexOf(J);if(ne===-1){for(let ge=0;ge<T.length;ge++)if(ge>=y.length){y.push(J),ne=ge;break}else if(y[ge]===null){y[ge]=J,ne=ge;break}if(ne===-1)break}let te=T[ne];te&&te.connect(J)}}function V(H,ae){ae===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ae.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ae=H.near,J=H.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(J=p.depthFar)),A.near=L.near=E.near=ae,A.far=L.far=E.far=J,(U!==A.near||D!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),U=A.near,D=A.far),A.layers.mask=H.layers.mask|6,E.layers.mask=A.layers.mask&-5,L.layers.mask=A.layers.mask&-3;let ne=H.parent,te=A.cameras;V(A,ne);for(let ge=0;ge<te.length;ge++)V(te[ge],ne);A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),Y(H,A,ne)};function Y(H,ae,J){J===null?H.matrix.copy(ae.matrixWorld):(H.matrix.copy(J.matrixWorld),H.matrix.invert(),H.matrix.multiply(ae.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ae.projectionMatrix),H.projectionMatrixInverse.copy(ae.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ka*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(H){o=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(A)},this.getCameraTexture=function(H){return g[H]};let re=null;function le(H,ae){if(h=ae.getViewerPose(c||a),v=ae,h!==null){let J=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ne=!1;J.length!==A.cameras.length&&(A.cameras.length=0,ne=!0);for(let be=0;be<J.length;be++){let Ne=J[be],Ue=null;if(f!==null)Ue=f.getViewport(Ne);else{let fe=u.getViewSubImage(d,Ne);Ue=fe.viewport,be===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let Q=R[be];Q===void 0&&(Q=new fn,Q.layers.enable(be),Q.viewport=new ut,R[be]=Q),Q.matrix.fromArray(Ne.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ne.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),be===0&&(A.matrix.copy(Q.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ne===!0&&A.cameras.push(Q)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let be=u.getDepthInformation(J[0]);be&&be.isValid&&be.texture&&p.init(be,s.renderState)}if(te&&te.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let be=0;be<J.length;be++){let Ne=J[be].camera;if(Ne){let Ue=g[Ne];Ue||(Ue=new Er,g[Ne]=Ue);let Q=u.getCameraImage(Ne);Ue.sourceTexture=Q}}}}for(let J=0;J<T.length;J++){let ne=y[J],te=T[J];ne!==null&&te!==void 0&&te.update(ne,ae,c||a)}re&&re(H,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),v=null}let me=new kd;me.setAnimationLoop(le),this.setAnimationLoop=function(H){re=H},this.dispose=function(){}}},v_=new Je,Kd=new je;Kd.set(-1,0,0,0,1,0,0,0,1);function x_(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Qc(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,w,C,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),v(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?o(p,g,w,C):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===pn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===pn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let w=e.get(g),C=w.envMap,M=w.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(M)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Kd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function o(p,g,w,C){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=C*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,w){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let w=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function __(i,e,t,n){let s={},r={};function a(w,C){let M=C.program;n.uniformBlockBinding(w,M,s[w.id])}function l(w,C){let M=s[w.id];M===void 0&&(v(w),M=o(w),s[w.id]=M,w.addEventListener("dispose",p));let T=C.program;n.updateUBOMapping(w,T);let y=e.render.frame;r[w.id]!==y&&(c(w),r[w.id]=y)}function o(w){let C=i.createBuffer(),M=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(w){let C=s[w.id],M=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let y=0,m=M.length;y<m;y++){let x=M[y];if(Array.isArray(x))for(let I=0,E=x.length;I<E;I++)h(x[I],y,I,T);else h(x,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,C,M,T){if(d(w,C,M,T)===!0){let y=w.__offset,m=w.value;if(Array.isArray(m)){let x=0;for(let I=0;I<m.length;I++){let E=m[I],L=_(E,!0);u(E,w.__data,x),x+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,w.__data)}}function u(w,C,M){typeof w=="number"||typeof w=="boolean"?C[M]=w:w.isMatrix3?(C[M]=w.elements[0],C[M+1]=w.elements[1],C[M+2]=w.elements[2],C[M+3]=0,C[M+4]=w.elements[3],C[M+5]=w.elements[4],C[M+6]=w.elements[5],C[M+7]=0,C[M+8]=w.elements[6],C[M+9]=w.elements[7],C[M+10]=w.elements[8],C[M+11]=0):ArrayBuffer.isView(w)?C.set(w.subarray(0,C.length-M),M):w.toArray(C,M)}function d(w,C,M,T){let y=w.value,m=C+"_"+M;if(Array.isArray(y)){T[m]===void 0&&(T[m]=[]);let x=T[m],I=!1;for(let E=0;E<y.length;E++)f(y[E],x,E)===!0&&(I=!0);return I}return f(y,T,m)}function f(w,C,M){if(C[M]===void 0)return typeof w=="number"||typeof w=="boolean"?C[M]=w:ArrayBuffer.isView(w)?C[M]=w.slice():C[M]=w.clone(),!0;{let T=C[M];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return C[M]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(T.equals(w)===!1)return T.copy(w),!0}}return!1}function v(w){let C=w.uniforms,M=0,T=16;for(let m=0,x=C.length;m<x;m++){let I=Array.isArray(C[m])?C[m]:[C[m]];for(let E=0,L=I.length;E<L;E++){let R=I[E],A=Array.isArray(R.value)?R.value:[R.value],U=Array.isArray(C[m])||Array.isArray(R.value),D=M;for(let F=0,G=A.length;F<G;F++){let V=A[F],Y=_(V,U),re=M%T,le=re%Y.boundary,me=re+le;M+=le,me!==0&&T-me<Y.storage&&(M+=T-me),F===0&&(D=M),M+=Y.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((M-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let y=M%T;return y>0&&(M+=T-y),w.__size=M,w.__cache={},this}function _(w,C){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=16,M.storage=48):w.isMatrix4?(M.boundary=16,M.storage=64):w.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(M.boundary=16,M.storage=w.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",w),C===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(w){let C=w.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:l,dispose:g}}var y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function M_(){return ai===null&&(ai=new Dn(y_,16,16,Cn,Yt),ai.name="DFG_LUT",ai.minFilter=Mt,ai.magFilter=Mt,ai.wrapS=jn,ai.wrapT=jn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var gl=class{constructor(e={}){let{canvas:t=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=jt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let _=f,p=new Set([os,Do,Lo]),g=new Set([jt,qn,Gs,as,Po,Io]),w=new Uint32Array(4),C=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,m=[],x=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,R=null,A=null,U=null,D=null;this._outputColorSpace=En;let O=0,F=0,G=null,V=-1,Y=null,re=new ut,le=new ut,me=null,H=new ft(0),ae=0,J=t.width,ne=t.height,te=1,ge=null,qe=null,be=new ut(0,0,J,ne),Ne=new ut(0,0,J,ne),Ue=!1,Q=new es,fe=new to,he=!1,ve=!1,ce=new Je,Oe=new k,Re=new ut,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function We(){return G===null?te:1}let B=n;function Dt(b,z){return t.getContext(b,z)}let we,Le,oe,Qe,ke,Fe,P,S,W,ue,ie,_e,ye,j,ee,Me,K,N,$,de,xe,Ae,Ce;try{let b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),B===null){let z="webgl2";if(B=Dt(z,b),B===null)throw Dt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(b){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Ze("WebGLRenderer: "+b.message),b}function Ke(){we=new Lv(B),we.init(),xe=new p_(B,we),Le=new Mv(B,we,e,xe),oe=new d_(B,we),Le.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),A=B.createFramebuffer(),U=B.createFramebuffer(),D=B.createFramebuffer(),Qe=new Fv(B),ke=new Qx,Fe=new f_(B,we,oe,ke,Le,xe,Qe),P=new Iv(E),S=new Nm(B),Ae=new _v(B,S),W=new Dv(B,S,Qe,Ae),ue=new Ov(B,W,S,Ae,Qe),N=new Uv(B,Le,Fe),ee=new Sv(ke),ie=new $x(E,P,we,Le,Ae,ee),_e=new x_(E,ke),ye=new e_,j=new a_(we),K=new xv(E,P,oe,ue,v,o),Me=new u_(E,ue,Le),Ce=new __(B,Qe,Le,oe),$=new yv(B,we,Qe),de=new Nv(B,we,Qe),Qe.programs=ie.programs,E.capabilities=Le,E.extensions=we,E.properties=ke,E.renderLists=ye,E.shadowMap=Me,E.state=oe,E.info=Qe}_!==jt&&(I=new zv(_,t.width,t.height,l,s,r));let pe=new dh(E,B);this.xr=pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=we.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=we.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(b){b===void 0||b===te||(te=b,this.setSize(J,ne,!1))},this.getSize=function(b){return b.set(J,ne)},this.setSize=function(b,z,Z=!0){if(pe.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}J=b,ne=z,t.width=Math.floor(b*te),t.height=Math.floor(z*te),Z===!0&&(t.style.width=b+"px",t.style.height=z+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(J*te,ne*te).floor()},this.setDrawingBufferSize=function(b,z,Z){J=b,ne=z,te=Z,t.width=Math.floor(b*Z),t.height=Math.floor(z*Z),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(_===jt){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(re)},this.getViewport=function(b){return b.copy(be)},this.setViewport=function(b,z,Z,X){b.isVector4?be.set(b.x,b.y,b.z,b.w):be.set(b,z,Z,X),oe.viewport(re.copy(be).multiplyScalar(We()).round())},this.getScissor=function(b){return b.copy(Ne)},this.setScissor=function(b,z,Z,X){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,z,Z,X),oe.scissor(le.copy(Ne).multiplyScalar(We()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(b){oe.setScissorTest(Ue=b)},this.setOpaqueSort=function(b){ge=b},this.setTransparentSort=function(b){qe=b},this.getClearColor=function(b){return b.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,Z=!0){let X=0;if(b){let q=!1;if(G!==null){let Ee=G.texture.format;q=p.has(Ee)}if(q){let Ee=G.texture.type,Be=g.has(Ee),Te=K.getClearColor(),De=K.getClearAlpha(),Xe=Te.r,$e=Te.g,ht=Te.b;Be?(w[0]=Xe,w[1]=$e,w[2]=ht,w[3]=De,B.clearBufferuiv(B.COLOR,0,w)):(C[0]=Xe,C[1]=$e,C[2]=ht,C[3]=De,B.clearBufferiv(B.COLOR,0,C))}else X|=B.COLOR_BUFFER_BIT}z&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),R=b},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),I!==null&&I.dispose(),K.dispose(),ye.dispose(),j.dispose(),Fe.dispose(),ke.dispose(),P.dispose(),ue.dispose(),W.dispose(),Ae.dispose(),Ce.dispose(),ie.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Bh),pe.removeEventListener("sessionend",zh),Wi.stop()};function tt(b){b.preventDefault(),Jc("WebGLRenderer: Context Lost."),L=!0}function Ge(){Jc("WebGLRenderer: Context Restored."),L=!1;let b=Qe.autoReset,z=Me.enabled,Z=Me.autoUpdate,X=Me.needsUpdate,q=Me.type;Ke(),Qe.autoReset=b,Me.enabled=z,Me.autoUpdate=Z,Me.needsUpdate=X,Me.type=q}function Pe(b){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nt(b){let z=b.target;z.removeEventListener("dispose",nt),kt(z)}function kt(b){Un(b),ke.remove(b)}function Un(b){let z=ke.get(b).programs;z!==void 0&&(z.forEach(function(Z){ie.releaseProgram(Z)}),(b.isShaderMaterial||b.isNodeMaterial)&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,Z,X,q,Ee){z===null&&(z=He);let Be=q.isMesh&&q.matrixWorld.determinantAffine()<0,Te=mp(b,z,Z,X,q);oe.setMaterial(X,Be);let De=Z.index,Xe=1;if(X.wireframe===!0){if(De=W.getWireframeAttribute(Z),De===void 0)return;Xe=2}let $e=Z.drawRange,ht=Z.attributes.position,Ve=$e.start*Xe,rt=($e.start+$e.count)*Xe;Ee!==null&&(Ve=Math.max(Ve,Ee.start*Xe),rt=Math.min(rt,(Ee.start+Ee.count)*Xe)),De!==null?(Ve=Math.max(Ve,0),rt=Math.min(rt,De.count)):ht!=null&&(Ve=Math.max(Ve,0),rt=Math.min(rt,ht.count));let Nt=rt-Ve;if(Nt<0||Nt===1/0)return;Ae.setup(q,X,Te,Z,De);let Et,wt=$;if(De!==null&&(Et=S.get(De),wt=de,wt.setIndex(Et)),q.isMesh)X.wireframe===!0?(oe.setLineWidth(X.wireframeLinewidth*We()),wt.setMode(B.LINES)):wt.setMode(B.TRIANGLES);else if(q.isLine){let sn=X.linewidth;sn===void 0&&(sn=1),oe.setLineWidth(sn*We()),q.isLineSegments?wt.setMode(B.LINES):q.isLineLoop?wt.setMode(B.LINE_LOOP):wt.setMode(B.LINE_STRIP)}else q.isPoints?wt.setMode(B.POINTS):q.isSprite&&wt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(we.get("WEBGL_multi_draw"))wt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let sn=q._multiDrawStarts,ze=q._multiDrawCounts,dn=q._multiDrawCount,vt=De?S.get(De).bytesPerElement:1,Xi=ke.get(X).currentProgram.getUniforms();for(let rn=0;rn<dn;rn++)Xi.setValue(B,"_gl_DrawID",rn),wt.render(sn[rn]/vt,ze[rn])}else if(q.isInstancedMesh)wt.renderInstances(Ve,Nt,q.count);else if(Z.isInstancedBufferGeometry){let sn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ze=Math.min(Z.instanceCount,sn);wt.renderInstances(Ve,Nt,ze)}else wt.render(Ve,Nt)};function Oh(b,z,Z,X){R!==null&&b.isNodeMaterial&&R.setObject(X,b),he===!0&&ee.setState(b,Z,!1),b.transparent===!0&&b.side===Ot&&b.forceSinglePass===!1?(b.side=pn,b.needsUpdate=!0,er(b,z,X),b.side=Ni,b.needsUpdate=!0,er(b,z,X),b.side=Ot):er(b,z,X)}this.compile=function(b,z,Z=null){Z===null&&(Z=b),R!==null&&R.renderStart(b,z,Z),y=j.get(Z),y.init(z),x.push(y),Z.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),b!==Z&&b.traverseVisible(function(q){q.isLight&&q.layers.test(z.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),R!==null&&R.updateLights(y.state.lightsArray),ve=this.localClippingEnabled,he=ee.init(this.clippingPlanes,ve),he===!0&&ee.setGlobalState(this.clippingPlanes,z),R!==null&&Me.render(y.state.shadowsArray,Z,z);let X=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ee=q.material;if(Ee)if(Array.isArray(Ee))for(let Be=0;Be<Ee.length;Be++){let Te=Ee[Be];Oh(Te,Z,z,q),X.add(Te)}else Oh(Ee,Z,z,q),X.add(Ee)}),y=x.pop(),R!==null&&R.renderEnd(),X},this.compileAsync=function(b,z,Z=null){let X=this.compile(b,z,Z);return new Promise(q=>{function Ee(){if(X.forEach(function(Be){let De=ke.get(Be).currentProgram;(De===void 0||De.isReady())&&X.delete(Be)}),X.size===0){q(b);return}setTimeout(Ee,10)}we.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Hl=null;function fp(b){Hl&&Hl(b)}function Bh(){Wi.stop()}function zh(){Wi.start()}let Wi=new kd;Wi.setAnimationLoop(fp),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(b){Hl=b,pe.setAnimationLoop(b),b===null?Wi.stop():Wi.start()},pe.addEventListener("sessionstart",Bh),pe.addEventListener("sessionend",zh),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;R!==null&&R.renderStart(b,z);let Z=pe.enabled===!0&&pe.isPresenting===!0,X=I!==null&&(G===null||Z)&&I.begin(E,G);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(z),z=pe.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,z,G),y=j.get(b,x.length),y.init(z),y.state.textureUnits=Fe.getTextureUnits(),x.push(y),ce.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?fe.setFromArrayCamera(z):Q.setFromProjectionMatrix(ce,Ln,z.reversedDepth),ve=this.localClippingEnabled,he=ee.init(this.clippingPlanes,ve),T=ye.get(b,m.length),T.init(),m.push(T),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Be=E.xr.getDepthSensingMesh();Be!==null&&Vl(Be,z,-1/0,E.sortObjects)}Vl(b,z,0,E.sortObjects),T.finish(),R!==null&&R.updateLights(y.state.lightsArray),E.sortObjects===!0&&T.sort(ge,qe),et=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,et&&K.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),he===!0&&ee.beginShadows();let q=y.state.shadowsArray;if(Me.render(q,b,z),he===!0&&ee.endShadows(),(X&&I.hasRenderPass())===!1){let Be=T.opaque,Te=T.transmissive;if(y.setupLights(),z.isArrayCamera){let De=z.cameras;if(Te.length>0)for(let Xe=0,$e=De.length;Xe<$e;Xe++){let ht=De[Xe];Hh(Be,Te,b,ht)}et&&K.render(b);for(let Xe=0,$e=De.length;Xe<$e;Xe++){let ht=De[Xe];kh(T,b,ht,ht.viewport)}}else Te.length>0&&Hh(Be,Te,b,z),et&&K.render(b),kh(T,b,z)}G!==null&&F===0&&(Fe.updateMultisampleRenderTarget(G),Fe.updateRenderTargetMipmap(G)),X&&I.end(E),b.isScene===!0&&b.onAfterRender(E,b,z),Ae.resetDefaultState(),V=-1,Y=null,x.pop(),x.length>0?(y=x[x.length-1],Fe.setTextureUnits(y.state.textureUnits),he===!0&&ee.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,R!==null&&R.renderEnd()};function Vl(b,z,Z,X){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)y.pushLight(b),b.castShadow&&y.pushShadow(b);else if(b.isSprite){let Be=z.isArrayCamera?fe:Q;if(!b.frustumCulled||b.intersectsFrustum(Be)){X&&Re.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ce);let Te=ue.update(b),De=b.material;De.visible&&T.push(b,Te,De,Z,Re.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){let Be=z.isArrayCamera?fe:Q;if(!b.frustumCulled||b.intersectsFrustum(Be)){let Te=ue.update(b),De=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Re.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Re.copy(Te.boundingSphere.center)),Re.applyMatrix4(b.matrixWorld).applyMatrix4(ce)),Array.isArray(De)){let Xe=Te.groups;for(let $e=0,ht=Xe.length;$e<ht;$e++){let Ve=Xe[$e],rt=De[Ve.materialIndex];rt&&rt.visible&&T.push(b,Te,rt,Z,Re.z,Ve,z)}}else De.visible&&T.push(b,Te,De,Z,Re.z,null,z)}}}let Ee=b.children;for(let Be=0,Te=Ee.length;Be<Te;Be++)Vl(Ee[Be],z,Z,X)}function kh(b,z,Z,X){let{opaque:q,transmissive:Ee,transparent:Be}=b;y.setupLightsView(Z),he===!0&&ee.setGlobalState(E.clippingPlanes,Z),X&&oe.viewport(re.copy(X)),q.length>0&&oa(q,z,Z),Ee.length>0&&oa(Ee,z,Z),Be.length>0&&oa(Be,z,Z),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Hh(b,z,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[X.id]===void 0){let Ve=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[X.id]=new Ft(1,1,{generateMipmaps:!0,type:Ve?Yt:jt,minFilter:mn,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Ee=y.state.transmissionRenderTarget[X.id],Be=X.viewport||re;Ee.setSize(Be.z*E.transmissionResolutionScale,Be.w*E.transmissionResolutionScale);let Te=E.getRenderTarget(),De=E.getActiveCubeFace(),Xe=E.getActiveMipmapLevel();E.setRenderTarget(Ee),E.getClearColor(H),ae=E.getClearAlpha(),ae<1&&E.setClearColor(16777215,.5),E.clear(),et&&K.render(Z);let $e=E.toneMapping;E.toneMapping=Nn;let ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),y.setupLightsView(X),he===!0&&ee.setGlobalState(E.clippingPlanes,X),oa(b,Z,X),Fe.updateMultisampleRenderTarget(Ee),Fe.updateRenderTargetMipmap(Ee),we.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let rt=0,Nt=z.length;rt<Nt;rt++){let Et=z[rt],{object:wt,geometry:sn,material:ze,group:dn}=Et;if(ze.side===Ot&&wt.layers.test(X.layers)){let vt=ze.side;ze.side=pn,ze.needsUpdate=!0,Vh(wt,Z,X,sn,ze,dn),ze.side=vt,ze.needsUpdate=!0,Ve=!0}}Ve===!0&&(Fe.updateMultisampleRenderTarget(Ee),Fe.updateRenderTargetMipmap(Ee))}E.setRenderTarget(Te,De,Xe),E.setClearColor(H,ae),ht!==void 0&&(X.viewport=ht),E.toneMapping=$e}function oa(b,z,Z){let X=z.isScene===!0?z.overrideMaterial:null;for(let q=0,Ee=b.length;q<Ee;q++){let Be=b[q],{object:Te,geometry:De,group:Xe}=Be,$e=Be.material;$e.allowOverride===!0&&X!==null&&($e=X),Te.layers.test(Z.layers)&&Vh(Te,z,Z,De,$e,Xe)}}function Vh(b,z,Z,X,q,Ee){R!==null&&q.isNodeMaterial&&R.setObject(b,q),b.onBeforeRender(E,z,Z,X,q,Ee),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(E,z,Z,X,b,Ee),q.transparent===!0&&q.side===Ot&&q.forceSinglePass===!1?(q.side=pn,q.needsUpdate=!0,E.renderBufferDirect(Z,z,X,q,b,Ee),q.side=Ni,q.needsUpdate=!0,E.renderBufferDirect(Z,z,X,q,b,Ee),q.side=Ot):E.renderBufferDirect(Z,z,X,q,b,Ee),b.onAfterRender(E,z,Z,X,q,Ee)}function Gh(b){let z=0;for(let Z of b)Z.texture!==null&&z++;return z}function er(b,z,Z){z.isScene!==!0&&(z=He);let X=ke.get(b),q=y.state.lights,Ee=y.state.shadowsArray,Be=q.state.version,Te=ie.getParameters(b,q.state,Ee,z,Z,y.state.lightProbeGridArray),De=ie.getProgramCacheKey(Te),Xe=X.programs;X.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let $e=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;X.envMap=P.get(b.envMap||X.environment,$e),X.envMapRotation=X.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Xe===void 0&&(b.addEventListener("dispose",nt),Xe=new Map,X.programs=Xe,X.programVariants=new Map);let ht=Xe.get(De);if(ht!==void 0){if(X.currentProgram===ht&&X.lightsStateVersion===Be)return Xh(b,Te),ht}else Te.uniforms=ie.getUniforms(b),R!==null&&b.isNodeMaterial&&R.build(b,Z,Te),b.onBeforeCompile(Te,E),ht=ie.acquireProgram(Te,De),Xe.set(De,ht),X.uniforms=Te.uniforms;let Ve=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ve.clippingPlanes=ee.uniform),Xh(b,Te),X.needsLights=vp(b),X.lightsStateVersion=Be,X.needsLights&&(Ve.ambientLightColor.value=q.state.ambient,Ve.sunLights.value=q.state.sun,Ve.sunLightShadows.value=q.state.sunShadow,Ve.directionalLights.value=q.state.directional,Ve.directionalLightShadows.value=q.state.directionalShadow,Ve.spotLights.value=q.state.spot,Ve.spotLightShadows.value=q.state.spotShadow,Ve.rectAreaLights.value=q.state.rectArea,Ve.ltc_1.value=q.state.rectAreaLTC1,Ve.ltc_2.value=q.state.rectAreaLTC2,Ve.pointLights.value=q.state.point,Ve.pointLightShadows.value=q.state.pointShadow,Ve.hemisphereLights.value=q.state.hemi,Ve.sunShadowMatrix.value=q.state.sunShadowMatrix,Ve.sunShadowCascade.value=q.state.sunShadowCascade,Ve.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ve.spotLightMatrix.value=q.state.spotLightMatrix,Ve.spotLightMap.value=q.state.spotLightMap,Ve.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Gh(y.state.lightProbeGridArray),X.currentProgram=ht,X.uniformsList=null,ht}function pp(b,z,Z,X,q){let Ee=ke.get(b),Be=Ee.currentProgram.id+","+X+","+q,Te=Ee.programVariants.get(Be);return Te===void 0?(Te=er(b,z,Z),Ee.programVariants.set(Be,Te)):(Ee.currentProgram=Te,Ee.uniformsList=null,Ee.outputColorSpace=X,Ee.toneMapping=q),Te}function Wh(b){if(b.uniformsList===null){let z=b.currentProgram.getUniforms();b.uniformsList=Xs.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Xh(b,z){let Z=ke.get(b);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function mp(b,z,Z,X,q){z.isScene!==!0&&(z=He),Fe.resetTextureUnits();let Ee=z.fog,Be=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,Te=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:at.workingColorSpace,De=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xe=P.get(X.envMap||Be,De),$e=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ht=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ve=!!Z.morphAttributes.position,rt=!!Z.morphAttributes.normal,Nt=!!Z.morphAttributes.color,Et=Nn;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Et=E.toneMapping);let wt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,sn=wt!==void 0?wt.length:0,ze=ke.get(X),dn=y.state.lights;if(he===!0&&(ve===!0||b!==Y)){let Tt=b===Y&&X.id===V;ee.setState(X,b,Tt)}let vt=!1,Xi=!1;X.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==dn.state.version||q.isBatchedMesh&&ze.batching===!1||!q.isBatchedMesh&&ze.batching===!0||q.isBatchedMesh&&ze.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&ze.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&ze.instancing===!1||!q.isInstancedMesh&&ze.instancing===!0||q.isSkinnedMesh&&ze.skinning===!1||!q.isSkinnedMesh&&ze.skinning===!0||q.isInstancedMesh&&ze.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ze.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ze.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ze.instancingMorph===!1&&q.morphTexture!==null||ze.envMap!==Xe||X.fog===!0&&ze.fog!==Ee||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ee.numPlanes||ze.numIntersection!==ee.numIntersection)||ze.vertexAlphas!==$e||ze.vertexTangents!==ht||ze.morphTargets!==Ve||ze.morphNormals!==rt||ze.morphColors!==Nt||ze.morphTargetsCount!==sn||ze.numLightProbeGrids!==Gh(y.state.lightProbeGridArray)?vt=!0:(ze.outputColorSpace!==Te||ze.toneMapping!==Et)&&(Xi=!0):(vt=!0,ze.__version=X.version);let rn=ze.currentProgram;(vt===!0||Xi===!0)&&(rn=Xi===!0?pp(X,z,q,Te,Et):er(X,z,q),R&&X.isNodeMaterial&&R.onUpdateProgram(X,rn,ze));let la=!1,bi=!1,qi=!1,pt=rn.getUniforms(),$t=ze.uniforms;if(oe.useProgram(rn.program)&&(la=!0,bi=!0,qi=!0),X.id!==V&&(V=X.id,bi=!0),la||Y!==b){oe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pt.setValue(B,"projectionMatrix",b.projectionMatrix),pt.setValue(B,"viewMatrix",b.matrixWorldInverse);let qt=pt.map.cameraPosition;qt!==void 0&&qt.setValue(B,Oe.setFromMatrixPosition(b.matrixWorld)),Le.logarithmicDepthBuffer&&pt.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pt.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),Y!==b&&(Y=b,bi=!0,qi=!0)}if(ze.needsLights&&(dn.state.sunShadowMap.length>0&&pt.setValue(B,"sunShadowMap",dn.state.sunShadowMap,Fe),dn.state.directionalShadowMap.length>0&&pt.setValue(B,"directionalShadowMap",dn.state.directionalShadowMap,Fe),dn.state.spotShadowMap.length>0&&pt.setValue(B,"spotShadowMap",dn.state.spotShadowMap,Fe),dn.state.pointShadowMap.length>0&&pt.setValue(B,"pointShadowMap",dn.state.pointShadowMap,Fe)),q.isSkinnedMesh){pt.setOptional(B,q,"bindMatrix"),pt.setOptional(B,q,"bindMatrixInverse");let Tt=q.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),pt.setValue(B,"boneTexture",Tt.boneTexture,Fe))}q.isBatchedMesh&&(pt.setOptional(B,q,"batchingTexture"),pt.setValue(B,"batchingTexture",q._matricesTexture,Fe),pt.setOptional(B,q,"batchingIdTexture"),pt.setValue(B,"batchingIdTexture",q._indirectTexture,Fe),pt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&pt.setValue(B,"batchingColorTexture",q._colorsTexture,Fe));let On=Z.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&N.update(q,Z,rn),(bi||ze.receiveShadow!==q.receiveShadow)&&(ze.receiveShadow=q.receiveShadow,pt.setValue(B,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&($t.envMapIntensity.value=z.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=M_()),bi){if(pt.setValue(B,"toneMappingExposure",E.toneMappingExposure),ze.needsLights&&gp($t,qi),Ee&&X.fog===!0&&_e.refreshFogUniforms($t,Ee),_e.refreshMaterialUniforms($t,X,te,ne,y.state.transmissionRenderTarget[b.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Tt=M,qt=0;for(let Kn of y.state.lightProbeGridArray)Kn.texture!==null&&(Tt.textures[qt]=Kn.texture,Tt.min[qt]=Kn.boundingBox.min,Tt.max[qt]=Kn.boundingBox.max,Tt.resolution[qt]=Kn.resolution,Tt.intensity[qt]=Kn.intensity,qt++);for(let Kn in Tt)Tt[Kn].length=qt;$t.probesSH.value=Tt.textures,$t.probesMin.value=Tt.min,$t.probesMax.value=Tt.max,$t.probesResolution.value=Tt.resolution,$t.probesIntensity.value=Tt.intensity}Xs.upload(B,Wh(ze),$t,Fe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Xs.upload(B,Wh(ze),$t,Fe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pt.setValue(B,"center",q.center),pt.setValue(B,"modelViewMatrix",q.modelViewMatrix),pt.setValue(B,"normalMatrix",q.normalMatrix),pt.setValue(B,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let Tt=X.uniformsGroups;for(let qt=0,Kn=Tt.length;qt<Kn;qt++){let Yh=Tt[qt];Ce.update(Yh,rn),Ce.bind(Yh,rn)}}return rn}function gp(b,z){b.ambientLightColor.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function vp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(b,z,Z){let X=ke.get(b);X.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ke.get(b.texture).__webglTexture=z,ke.get(b.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){let Z=ke.get(b);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,Z=0){G=b,O=z,F=Z;let X=null,q=!1,Ee=!1;if(b){let Te=ke.get(b);if(Te.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(B.FRAMEBUFFER,Te.__webglFramebuffer),re.copy(b.viewport),le.copy(b.scissor),me=b.scissorTest,oe.viewport(re),oe.scissor(le),oe.setScissorTest(me),V=-1;return}else if(Te.__webglFramebuffer===void 0)Fe.setupRenderTarget(b);else if(Te.__hasExternalTextures)Fe.rebindTextures(b,ke.get(b.texture).__webglTexture,ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let $e=b.depthTexture;if(Te.__boundDepthTexture!==$e){if($e!==null&&ke.has($e)&&(b.width!==$e.image.width||b.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(b)}}let De=b.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ee=!0);let Xe=ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[z])?X=Xe[z][Z]:X=Xe[z],q=!0):b.samples>0&&Fe.useMultisampledRTT(b)===!1?X=ke.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?X=Xe[Z]:X=Xe,re.copy(b.viewport),le.copy(b.scissor),me=b.scissorTest}else re.copy(be).multiplyScalar(te).round(),le.copy(Ne).multiplyScalar(te).round(),me=Ue;if(Z!==0&&(X=A),oe.bindFramebuffer(B.FRAMEBUFFER,X)&&oe.drawBuffers(b,X),oe.viewport(re),oe.scissor(le),oe.setScissorTest(me),q){let Te=ke.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Te.__webglTexture,Z)}else if(Ee){let Te=z;for(let De=0;De<b.textures.length;De++){let Xe=ke.get(b.textures[De]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+De,Xe.__webglTexture,Z,Te)}}else if(b!==null&&Z!==0){let Te=ke.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,Z)}V=-1};function qh(b){let z=ke.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Le.textureFormatReadable(b.format),z.__typeReadable=Le.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,Z,X,q,Ee,Be,Te=0){if(!(b&&b.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be]),Array.isArray(De)&&(De=De[0]),De){let Xe=oe.getBoundFramebuffer(B.READ_FRAMEBUFFER);oe.bindFramebuffer(B.READ_FRAMEBUFFER,De);try{let $e=b.textures[Te],ht=$e.format,Ve=$e.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);let rt=qh($e);if(rt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-X&&Z>=0&&Z<=b.height-q&&B.readPixels(z,Z,X,q,xe.convert(ht),xe.convert(Ve),Ee)}finally{oe.bindFramebuffer(B.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(b,z,Z,X,q,Ee,Be,Te=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be]),Array.isArray(De)&&(De=De[0]),De)if(z>=0&&z<=b.width-X&&Z>=0&&Z<=b.height-q){let Xe=oe.getBoundFramebuffer(B.READ_FRAMEBUFFER);oe.bindFramebuffer(B.READ_FRAMEBUFFER,De);let $e=b.textures[Te],ht=$e.format,Ve=$e.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);let rt=qh($e);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Nt),B.bufferData(B.PIXEL_PACK_BUFFER,Ee.byteLength,B.STREAM_READ),B.readPixels(z,Z,X,q,xe.convert(ht),xe.convert(Ve),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(B.READ_FRAMEBUFFER,Xe);let Et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await cd(B,Et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Nt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ee),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Nt),B.deleteSync(Et),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,Z=0){let X=Math.pow(2,-Z),q=Math.floor(b.image.width*X),Ee=Math.floor(b.image.height*X),Be=z!==null?z.x:0,Te=z!==null?z.y:0;Fe.setTexture2D(b,0),oe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Be,Te,q,Ee),oe.unbindTexture()},this.copyTextureToTexture=function(b,z,Z=null,X=null,q=0,Ee=0){let Be,Te,De,Xe,$e,ht,Ve,rt,Nt,Et=b.isCompressedTexture?b.mipmaps[Ee]:b.image;if(Z!==null)Be=Z.max.x-Z.min.x,Te=Z.max.y-Z.min.y,De=Z.isBox3?Z.max.z-Z.min.z:1,Xe=Z.min.x,$e=Z.min.y,ht=Z.isBox3?Z.min.z:0;else{let pt=Math.pow(2,-q);Be=Math.floor(b.width*pt),Te=Math.floor(b.height*pt),b.isDataArrayTexture?De=Et.depth:b.isData3DTexture?De=Math.floor(Et.depth*pt):De=1,Xe=0,$e=0,ht=0}X!==null?(Ve=X.x,rt=X.y,Nt=X.z):(Ve=0,rt=0,Nt=0);let wt=xe.convert(z.format),sn=xe.convert(z.type),ze;z.isData3DTexture?(Fe.setTexture3D(z,0),ze=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Fe.setTexture2DArray(z,0),ze=B.TEXTURE_2D_ARRAY):(Fe.setTexture2D(z,0),ze=B.TEXTURE_2D),oe.activeTexture(B.TEXTURE0),oe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),oe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),oe.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let dn=oe.getParameter(B.UNPACK_ROW_LENGTH),vt=oe.getParameter(B.UNPACK_IMAGE_HEIGHT),Xi=oe.getParameter(B.UNPACK_SKIP_PIXELS),rn=oe.getParameter(B.UNPACK_SKIP_ROWS),la=oe.getParameter(B.UNPACK_SKIP_IMAGES);oe.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),oe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),oe.pixelStorei(B.UNPACK_SKIP_PIXELS,Xe),oe.pixelStorei(B.UNPACK_SKIP_ROWS,$e),oe.pixelStorei(B.UNPACK_SKIP_IMAGES,ht);let bi=b.isDataArrayTexture||b.isData3DTexture,qi=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){let pt=ke.get(b),$t=ke.get(z),On=ke.get(pt.__renderTarget),Tt=ke.get($t.__renderTarget);oe.bindFramebuffer(B.READ_FRAMEBUFFER,On.__webglFramebuffer),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let qt=0;qt<De;qt++)bi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(b).__webglTexture,q,ht+qt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(z).__webglTexture,Ee,Nt+qt)),B.blitFramebuffer(Xe,$e,Xe+Be,$e+Te,Ve,rt,Ve+Be,rt+Te,B.DEPTH_BUFFER_BIT,B.NEAREST);oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||ke.has(b)){let pt=ke.get(b),$t=ke.get(z);oe.bindFramebuffer(B.READ_FRAMEBUFFER,U),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let On=0;On<De;On++)bi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pt.__webglTexture,q,ht+On):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pt.__webglTexture,q),qi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.__webglTexture,Ee,Nt+On):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,$t.__webglTexture,Ee),q!==0?B.blitFramebuffer(Xe,$e,Xe+Be,$e+Te,Ve,rt,Ve+Be,rt+Te,B.COLOR_BUFFER_BIT,B.NEAREST):qi?B.copyTexSubImage3D(ze,Ee,Ve,rt,Nt+On,Xe,$e,Be,Te):B.copyTexSubImage2D(ze,Ee,Ve,rt,Xe,$e,Be,Te);oe.bindFramebuffer(B.READ_FRAMEBUFFER,null),oe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else qi?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(ze,Ee,Ve,rt,Nt,Be,Te,De,wt,sn,Et.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(ze,Ee,Ve,rt,Nt,Et.width,Et.height,De,wt,Et.data):B.texSubImage3D(ze,Ee,Ve,rt,Nt,Be,Te,De,wt,sn,Et):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ee,Ve,rt,Be,Te,wt,sn,Et.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ee,Ve,rt,Et.width,Et.height,wt,Et.data):B.texSubImage2D(B.TEXTURE_2D,Ee,Ve,rt,Be,Te,wt,sn,Et);oe.pixelStorei(B.UNPACK_ROW_LENGTH,dn),oe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt),oe.pixelStorei(B.UNPACK_SKIP_PIXELS,Xi),oe.pixelStorei(B.UNPACK_SKIP_ROWS,rn),oe.pixelStorei(B.UNPACK_SKIP_IMAGES,la),Ee===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(ze),oe.unbindTexture()},this.initRenderTarget=function(b){ke.get(b).__webglFramebuffer===void 0&&Fe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Fe.setTextureCube(b,0):b.isData3DTexture?Fe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Fe.setTexture2DArray(b,0):Fe.setTexture2D(b,0),oe.unbindTexture()},this.resetState=function(){O=0,F=0,G=null,oe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var $d=()=>window.__A,_l=new Map,S_=i=>({jpg:"image/jpeg",webp:"image/webp"})[i.split(".").pop()]||"application/octet-stream";function b_(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n}async function Qd(i,e){let t=window.__F?.[i],n=await fetch("assets/"+(t?`${t.file}?v=${t.v}`:i));if(!n.ok)throw new Error(i+" "+n.status);if(!e||!n.body)return n.arrayBuffer();let s=n.body.getReader(),r=[],a=0;for(;;){let{done:c,value:h}=await s.read();if(c)break;r.push(h),a+=h.length,e(h.length)}let l=new Uint8Array(a),o=0;for(let c of r)l.set(c,o),o+=c.length;return l.buffer}async function jd(i){let e=window.__F;if(!e)return;let t=Object.values(e).reduce((a,l)=>a+l.size,0),n=0,s=Object.keys(e).sort((a,l)=>e[l].size-e[a].size),r=async()=>{for(let a;a=s.shift();)for(let l=0;;l++){let o=0;try{_l.set(a,await Qd(a,c=>{o+=c,n+=c,i(Math.min(1,n/t))}));break}catch(c){if(n-=o,l>1)throw c;await new Promise(h=>setTimeout(h,800*(l+1)))}}};return await Promise.all([1,2,3,4,5,6].map(r)),!0}async function Zs(i){if($d())return b_($d()[i]).buffer;if(_l.has(i)){let e=_l.get(i);return _l.delete(i),e}return Qd(i)}async function yl(i){return JSON.parse(new TextDecoder().decode(await Zs(i)))}async function fh(i){let e=new Blob([await Zs(i)],{type:S_(i)});return createImageBitmap(e,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})}var w_={load:["Yol haz\u0131rlan\u0131yor\u2026 %{}","Getting the road ready\u2026 {}%"],fail:["Oyun a\xE7\u0131lamad\u0131. Bu sayfay\u0131 bilgisayarda g\xFCncel Chrome, Edge ya da Safari ile a\xE7.","The game could not open. Try a current Chrome, Edge or Safari on a computer."],back:["\u2190 Projeler","\u2190 Projects"],title:["Karl\u0131 Yol","Snow Road"],lead:["70 saniye i\xE7inde biti\u015Fe ula\u015F. Gri asfalt tutar ve h\u0131zland\u0131r\u0131r, beyaz kar kayd\u0131r\u0131r.","Reach the finish within 70 seconds. Grey asphalt grips and is fast, white snow slides."],play:["Ba\u015Fla","Start"],lang:["English","T\xFCrk\xE7e"],phone:["Bu oyun klavyeyle oynan\u0131yor. Bilgisayarda a\xE7.","This game is played with a keyboard. Open it on a computer."],any:["Klavyem var, a\xE7","I have a keyboard, open it"],k1:["Y\xF6n ver","Steer"],k2:["Yava\u015Fken it, h\u0131zl\u0131yken \xE7\xF6mel","Push when slow, tuck when fast"],k3:["Kayarak fren","Slide to brake"],k4:["Ba\u015Ftan, duraklat, ses","Restart, pause, sound"],credit:["Yol, da\u011Flar ve renkler Rv52 Hemsedal videolar\u0131ndan. Arazi: Kartverket (CC BY 4.0). Yol \xE7izgisi: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, mountains and colours come from videos of Rv52, Hemsedal. Terrain: Kartverket (CC BY 4.0). Road line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],lic:["Lisanslar","Licences"],tleft:["saniye kald\u0131","seconds left"],kmh:["km/sa","km/h"],s0:["A\xE7\u0131k vadi","Open valley"],s1:["Plato","Plateau"],s2:["Tipi","Blizzard"],gust:["yan r\xFCzg\xE2r","side wind"],grip:["Asfalt tutuyor","Asphalt grips"],ice:["Kar kayd\u0131r\u0131yor","Snow slides"],deep:["Derin kar","Deep snow"],go:["BA\u015ELA","GO"],start:["BA\u015ELANGI\xC7","START"],finish:["B\u0130T\u0130\u015E","FINISH"],paused:["Duraklat\u0131ld\u0131","Paused"],resume:["Devam et","Resume"],son:["Ses a\xE7\u0131k","Sound on"],soff:["Ses kapal\u0131","Sound off"],rec:["Yeni en iyi s\xFCre","New best time"],done:["Biti\u015Fe ula\u015Ft\u0131n","You reached the finish"],late:["S\xFCre doldu","Time is up"],sec:["{} sn","{} s"],left:["{} m kald\u0131","{} m to go"],pc:["%{}","{}%"],best:["En iyi s\xFCren {} sn","Your best {} s"],e1:["Ortalama h\u0131z","Average speed"],e2:["D\xFC\u015F\xFC\u015F","Falls"],e3:["Karda ge\xE7en s\xFCre","Time on snow"],e4:["En iyi s\xFCre","Best time"],again:["Tekrar s\xFCr","Ride again"]},Oi=new URLSearchParams(location.search).get("lang");try{Oi||=localStorage.getItem("karliyol.dil")}catch{}Oi!=="tr"&&Oi!=="en"&&(Oi=(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en");var ph=()=>Oi,Vt=(i,e)=>w_[i][Oi==="tr"?0:1].replace("{}",e),Qr=i=>{let e=i.toFixed(1);return Oi==="tr"?e.replace(".",","):e};function ef(i){Oi=i;try{localStorage.setItem("karliyol.dil",i)}catch{}}var hn=(i,e,t)=>Math.min(Math.max(i,e),t),Kt=(i,e,t)=>i+(e-i)*t,yn=(i,e,t)=>(t=hn((t-i)/(e-i),0,1),t*t*(3-2*t));var Ml={get(i){try{return localStorage.getItem("karliyol."+i)}catch{return null}},set(i,e){try{localStorage.setItem("karliyol."+i,String(e))}catch{}}};var nf=70,Bi=14,cs=1056,hs=[466.6,846.3],us=i=>i<hs[0]?0:i<hs[1]?1:2,tf={s:Bi,d:.55,v:0,psi:0,phi:0,steer:0,time:nf,tuck:0,push:0,ph:0,brake:0,fall:0,slip:0,vib:0,inv:0,falls:0,snow:0,wasSnow:0,deep:0,gust:0,windV:0,wob:0,shake:0,snowT:0,runT:0};function sf(i,e){let t={...tf,mode:"load",t:0,roll:0,fdir:1,stand:1,count:0},n={l:0,r:0,u:0,d:0},s=4.9;function r(u){t.inv>0||t.fall>0||(t.fall=1e-4,t.fdir=u||1,t.falls++,t.shake=.35,e.thud(),e.spray(46,2.6))}function a(u,d,f){if(t.fall+=u/1.75,t.v=Math.max(0,t.v-8.5*u),t.s+=t.v*u,t.d=Kt(t.d,hn(t.d,d+.5,f-.5),Math.min(1,u*2.2)),t.phi*=1-u*3,t.psi*=1-u*3,Math.random()<t.v*u*5&&e.spray(2,1.2),t.fall<1)return;t.fall=0,t.inv=1.4,t.v=3.2,t.psi=t.phi=t.slip=0;let v=0,_=9;for(let p=d+.5;p<f-.4;p+=.15){let g=i.snowAt(t.s+3,p)+i.snowAt(t.s+8,p)+Math.abs(p-t.d)*.25;g<_&&(_=g,v=p)}t.d=Kt(t.d,v,.8)}function l(u){let d=i.scenes[us(t.s-s)],f=t.mode==="run";t.t+=u,t.inv>0&&(t.inv-=u);let[v,_]=i.edges(t.s),p=Math.max(v-t.d,t.d-_),g=t.deep=hn((p-.12)/.75,0,1);t.snow+=((p>0?1:i.snowAt(t.s,t.d))-t.snow)*Math.min(1,u*14);let w=t.snow;if(t.fall>0){a(u,v,_);return}let C=f?n.r-n.l:0;t.steer+=hn(C-t.steer,-u*5.5,u*5.5);let M=f&&n.u,T=f&&n.d,y=M&&!T&&t.v<9.5;t.brake+=((T&&t.v>.4?1:0)-t.brake)*Math.min(1,u*7),t.push+=((y?1:0)-t.push)*Math.min(1,u*6),t.tuck+=((M&&!y&&!T?1:0)-t.tuck)*Math.min(1,u*4.5),t.push>.05?t.ph+=u*1.28:t.ph=.7;let m=Kt(.42,.185,hn(t.v/14,0,1))*Kt(1,2.1,w)*(1-.25*t.tuck),x=t.wob>0?Math.sin(t.t*38)*.05*t.wob:0;t.wob=Math.max(0,t.wob-u*1.4),t.phi+=(t.steer*m+x-t.phi)*Math.min(1,u*Kt(5.2,3,w)),t.psi+=(t.phi-t.psi)*Math.min(1,u*Kt(7.5,1.05,w)*(.35+.65*Math.min(1,9/Math.max(3,t.v)))),t.psi-=d.kappa(t.s)*t.v*u*Kt(.12,.85,w);let I=t.slip;t.slip=t.phi-t.psi,Math.abs(I)>.2&&w<.35&&t.wasSnow>.6&&t.v>9&&(t.wob=Math.min(1.4,Math.abs(I)*4),t.shake=Math.max(t.shake,.12),t.v*=.95,Math.abs(I)>.37&&r(Math.sign(I))),t.wasSnow=Kt(t.wasSnow,w,Math.min(1,u*6));let E=yn(800,880,t.s),L=yn(480,540,t.s)*(1-E);t.gust=(E+L*.32)*yn(.25,.85,.5+.5*Math.sin(t.t*.95+1.2)*Math.sin(t.t*.37+.4)),t.windV+=((f?t.gust*Kt(.35,1.9,w):0)-t.windV)*Math.min(1,u*3);let R=(Kt(17.4,12.2,w)+2.3*t.tuck)*(1-.7*g),A=(R-t.v)*(t.v<R?.075+.05*t.tuck:.42);if(f||(A=t.mode==="end"?-t.v*.55:0),t.push>.3){let U=t.ph%1;U>.06&&U<.56&&(A+=Kt(5.6,3,w)*t.push)}if(A-=t.brake*Kt(6.8,3,w)*(t.v>.2?1:0)+g*(2.5+t.v*.75),t.v=Math.max(0,t.v+A*u),f&&t.v<.6&&!M&&!T&&(t.v+=.5*u),t.s+=t.v*Math.cos(t.psi)*u,t.d+=(t.v*Math.sin(t.psi)+t.windV)*u,t.roll+=t.v*u/.037,t.vib=hn(t.v/18,0,1)*Kt(1,.35,w),g>.62&&t.v>6.5&&r(Math.sign(t.d)),p>1.05&&(t.d+=(t.d>0?-1:1)*(p-1.05),t.psi*=.6,t.v>4&&(t.v*=1-u*3)),f&&(t.time-=u,t.runT+=u,w>.5&&(t.snowT+=u),t.s>=cs?o(!0):t.time<=0&&o(!1)),w>.45&&t.v>4||g>.1||t.brake>.5&&t.v>2){let U=t.v*u*(w*3.2+g*8+t.brake*3+Math.abs(t.slip)*14);e.spray(Math.floor(U)+(Math.random()<U%1?1:0),0)}}function o(u){t.mode="end";let d=nf-Math.max(0,t.time);e.end({ok:u,t:d,falls:t.falls,snow:t.runT?t.snowT/t.runT:0,avg:(Math.min(t.s,cs)-Bi)/Math.max(1,d)*3.6,left:Math.max(0,cs-t.s)})}let c={aim:.4,next:0};function h(){if(n.u=1,t.t>c.next){c.next=t.t+.25;let[d,f]=i.edges(t.s+t.v*.8),v=1e9;for(let _=d+.35;_<f-.35;_+=.12){let p=Math.abs(_-t.d)*.35+Math.max(0,.7-(_-d))*2+Math.max(0,.7-(f-_))*2;for(let g of[.35,.7,1.1,1.6])p+=i.snowAt(t.s+t.v*g,_);p<v&&(v=p,c.aim=_)}}let u=c.aim-t.d-Math.sin(t.psi)*t.v*.4;n.r=u>.1?1:0,n.l=u<-.1?1:0}return{G:t,K:n,step:l,demo:h,restart(){Object.assign(t,tf,{count:3.2,mode:"count"}),c.next=0},release(){n.l=n.r=n.u=n.d=0},setBack(u){s=u}}}var mh=[[[190,52,-.5,.5,11,6,2.7,1],[206,60,-.5,.5,7,5,2.4,0],[430,-50,1.1,-.2,14,5,2.3,0],[560,-26,0,.15,11,6,2.6,1],[585,-36,0,.1,8,5,2.4,0],[640,24,0,-.2,10,6,2.6,0]],[[720,-120,0,.4,9,6,2.5,0]],[]];async function rf(){let i=await yl("world.json"),e=await Zs("world.bin"),t=([y,m])=>new Float32Array(e,y,m),n=([y,m])=>new Int16Array(e,y,m),s=([y,m])=>new Int8Array(e,y,m),r=t(i.edge),a=new Uint8Array(e,i.snowData[0],i.snowData[1]),l=i.L,o=y=>(y=Math.abs(y),y>l&&(y=2*l-y),Math.min(Math.max(y,0),l-.3)),c=(y,m)=>{let x=Math.min(Math.max(Math.floor(m),0),y.length-2),I=Math.min(Math.max(m-x,0),1);return y[x]+(y[x+1]-y[x])*I},h=y=>{let m=o(y)/i.edgeStep,x=Math.min(Math.floor(m),r.length/2-2),I=m-x;return[r[x*2]*(1-I)+r[x*2+2]*I,r[x*2+1]*(1-I)+r[x*2+3]*I]},[u,d,f]=i.snow,v=(y,m)=>{let x=Math.min(Math.max(o(y)/f,0),d-1.01),I=Math.min(Math.max((m/i.half*.5+.5)*u-.5,0),u-1.01),E=x|0,L=I|0,R=I-L,A=x-E,U=(D,O)=>a[D*u+O];return((U(E,L)*(1-R)+U(E,L+1)*R)*(1-A)+(U(E+1,L)*(1-R)+U(E+1,L+1)*R)*A)/255},_=[[150,9,1,1.9],[214,10,-1,2.3],[286,9,1,2.2],[352,11,-1,2.7],[418,10,1,2.4],[520,12,-1,3],[572,11,1,2.6],[628,12,-1,2.6],[684,12,1,3],[738,11,-1,3.1],[790,12,1,2.8],[874,12,-1,3.3],[909,11,1,2.7],[944,12,-1,2.9],[978,11,1,3.2],[1010,11,-1,3],[1038,9,1,2.4],[1085,12,-1,2.6]],p=(y,m)=>{let x=-1,I=0;for(let[E,L,R,A]of _){let U=(y-E)/(L*1.3);if(Math.abs(U)>=1)continue;let D=h(y)[R<0?0:1],O=A*(1-U*U)**1.7*(1-.35*U),F=O-(m-D)*-R;F>x&&(x=F,I=O)}return[Math.min(x,3),I]},g=(y,m)=>Math.min(1,Math.max(0,p(y,m)[0]/.45)),w=(y,m)=>{let x=(v(y,m)-.14)/.42;return x=Math.min(Math.max(x,0),1),Math.max(x*x*(3-2*x),g(y,m))},C=[null,null,{u0:260,c:2.9,w:45}],M=i.scenes.map((y,m)=>{let x={k:m,meta:y,m:y.m,s0:y.s0,step:y.step,n:y.n,px:t(y.px),pz:t(y.pz),th:t(y.th),yr:t(y.yr),rel:t(y.rel),hf:n(y.hf),nxf:s(y.nxf),nzf:s(y.nzf),lap:s(y.lap),cam:y.cam,warp:C[m]};return x.warpZ=I=>{if(!x.warp)return I;let{u0:E,c:L,w:R}=x.warp,A=(-I-E)/R,U=A>30?A:Math.log(1+Math.exp(A));return I+(1-1/L)*U*R},x.path=I=>{let E=(I-x.s0)/x.step;return{x:c(x.px,E),z:c(x.pz,E),th:c(x.th,E),y:c(x.yr,E)}},x.kappa=I=>{let E=(I-x.s0)/x.step;return(c(x.th,E+3)-c(x.th,E-3))/(6*x.step)},x.relAt=(I,E)=>{let L=i.cols,R=Math.min(Math.max((I-x.s0)/x.step,0),x.n-1.01),A=R|0,U=R-A,D=0;for(;D<L.length-2&&L[D+1]<E;)D++;let O=Math.min(Math.max((E-L[D])/(L[D+1]-L[D]),0),1),F=L.length,G=(V,Y)=>x.rel[V*F+Y];return(G(A,D)*(1-O)+G(A,D+1)*O)*(1-U)+(G(A+1,D)*(1-O)+G(A+1,D+1)*O)*U},x.bank=(I,E)=>{let[L,R]=h(I),A=Math.max(L-E,E-R,0),U=(D,O,F)=>(F=Math.min(Math.max((F-D)/(O-D),0),1),F*F*(3-2*F));return U(0,.8,A)*.13+U(.7,3.2,A)*.12*(1-U(5,14,A))+U(.1,1.5,A)*.05*Math.sin(I*.9+E)*Math.sin(I*.37-E*1.3)},x.at=(I,E=0,L=0,R=new k)=>{let A=x.path(I),U=A.x+E*Math.cos(A.th),D=A.z+E*Math.sin(A.th),O=A.y+x.relAt(I,E)+x.bank(I,E)+L;return R.set(U,O+x.m*D,x.warpZ(D))},T(x,mh[m]),x});function T(y,m){let x=i.cols,I=(R,A)=>{let U=y.path(R);return U.y+y.relAt(R,A)+y.m*(U.z+A*Math.sin(U.th))},E=m.map(([R,A,U])=>[R,A,I(R,A)+U]),L=[];for(let R=0;R<y.n;R++)x.forEach((A,U)=>{let D=y.s0+R*y.step,O=0,F=0;for(let[G,V,Y]of E){let re=1-yn(6.5,16,Math.hypot(D-G,A-V));re>0&&(O+=re,F+=re*(Y-I(D,A)))}O&&L.push([R*x.length+U,F/Math.max(1,O)])});for(let[R,A]of L)y.rel[R]+=A}return{meta:i,scenes:M,edges:h,edge:r,tongueField:p,snowAt:w,half:i.half}}function af(i){let[e,t]=i.meta.fr,n=new Float32Array(e*t*3),s=new Float32Array(e*t*3),r=new Float32Array(e*t),a=new Uint32Array((e-1)*(t-1)*6);for(let c=0;c<e;c++){let h=Math.exp(Math.log(90)+(Math.log(6800)-Math.log(90))*c/(e-1));for(let u=0;u<t;u++){let d=(-64+128*u/(t-1))*Math.PI/180,f=c*t+u;n[f*3]=h*Math.sin(d),n[f*3+1]=i.hf[f]/20,n[f*3+2]=-h*Math.cos(d);let v=i.nxf[f]/127,_=i.nzf[f]/127;s[f*3]=v,s[f*3+2]=_,s[f*3+1]=Math.sqrt(Math.max(.02,1-v*v-_*_)),r[f]=i.lap[f]/60}}let l=0;for(let c=0;c<e-1;c++)for(let h=0;h<t-1;h++){let u=c*t+h;a[l++]=u,a[l++]=u+1,a[l++]=u+t,a[l++]=u+1,a[l++]=u+t+1,a[l++]=u+t}let o=new gt;return o.setAttribute("position",new mt(n,3)),o.setAttribute("normal",new mt(s,3)),o.setAttribute("aLap",new mt(r,1)),o.setIndex(new mt(a,1)),o}var jr=`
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
`,E_=jr+`
void main() { vec2 u = vUv; float n1 = fb(u, 24, 4, 11), n2 = vn(u, 900, 5), n3 = vn(u, 420, 6);
  float h = .16 + .12 * n3 + .06 * n2, al = .115 + .05 * n3 + .05 * n2; vec3 id; vec2 w = u + (vec2(vn(u, 300, 1), vn(u, 300, 2)) - .5) * .0016;
  for (int L = 0; L < 3; L++) { int per = L == 0 ? 430 : L == 1 ? 215 : 128; float den = L == 0 ? .85 : L == 1 ? .80 : .66; float m = chip(w, per, 100 + L * 9, den, L == 2 ? vec2(.36, .62) : vec2(.34, .60), id); float k = smoothstep(1.04, .86, m); if (k <= 0.) continue;
    float tone = .20 + .15 * id.z + .035 * (n1 - .5); if (id.x > .90) tone = .46 + .18 * id.y; if (id.y < .12) tone = .11; tone *= .90 + .20 * n2; float top = (L == 0 ? .40 : L == 1 ? .58 : .78) + .16 * (id.y - .5) - .10 * pow(min(m, 1.), 4.) + .05 * (n2 - .5);
    h = mix(h, top, k); al = mix(al, tone, k); al *= 1. - .45 * smoothstep(.10, .0, abs(m - 1.03)) * step(1., float(L) + .5); }
  oC = vec4(h, al, 0., 1.); }`,T_=jr+`
float ridge(vec2 u, int px, int py, int seed) { float a = 0., t = 0., w = .55; for (int i = 0; i < 4; i++) { vec2 q = u; int per = px; vec2 p = q * vec2(float(px), float(py)), I = floor(p), f = p - I; f = f * f * (3. - 2. * f); ivec2 c = ivec2(I);
    #define H(o) h3(ivec2((c.x + o.x) - px * ((c.x + o.x) / px), (c.y + o.y) - py * ((c.y + o.y) / py)), 4096, seed + i).x
    float v = mix(mix(H(ivec2(0)), H(ivec2(1, 0)), f.x), mix(H(ivec2(0, 1)), H(ivec2(1)), f.x), f.y); v = 1. - abs(2. * v - 1.); a += w * v * v; t += w; w *= .5; px *= 2; py *= 2; } return a / t; }
void main() { vec2 u = vUv; vec2 wv = (vec2(fb(u, 5, 3, 3), fb(u, 5, 3, 4)) - .5); float big = fb(u, 4, 4, 21); vec2 q = fract(u + wv * .045);
  float sas = ridge(q, 5, 14, 40), rip = ridge(fract(q + .37), 12, 46, 60); float soft = fb(u + wv * .02, 22, 4, 30), rough = fb(u, 150, 4, 33), patchy = smoothstep(.42, .62, fb(u, 6, 3, 50));
  float h = .30 * big + .30 * sas * (.35 + .65 * (1. - patchy)) + .10 * rip * (1. - .5 * patchy) + .16 * soft + .075 * rough * (.35 + patchy) ; vec3 id; float c = chip(u, 46, 300, .10 + .10 * patchy, vec2(.10, .34), id); h += .10 * sqrt(max(0., 1. - min(c, 1.) * min(c, 1.))) * (.5 + .5 * id.z);
  oC = vec4(h, 1., 0., 1.); }`,A_=jr+`
void main() { vec2 u = vUv; float h = 0.; vec2 w = u + (vec2(fb(u, 40, 3, 1), fb(u, 40, 3, 2)) - .5) * .020; vec3 id; float gate = smoothstep(.40, .60, fb(u, 5, 3, 9));
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 13 : L == 1 ? 29 : L == 2 ? 62 : 130; float sz = L == 0 ? 1. : L == 1 ? .52 : L == 2 ? .27 : .13; float den = (L == 0 ? .30 : L == 1 ? .42 : L == 2 ? .52 : .60) * (.25 + .75 * gate);
    float m = chip(w + float(L) * .137, per, 400 + L * 17, den, vec2(.16, .52), id); float b = sqrt(max(0., 1. - min(m, 1.) * min(m, 1.))); float n = fb(u, per * 5, 3, 500 + L); b *= .72 + .5 * n; h = max(h, h * .45 + sz * b * (.45 + .55 * id.z)); }
  h += .05 * fb(u, 160, 3, 77); oC = vec4(h, 1., 0., 1.); }`,R_=jr+`
void main() { vec2 u = vUv; vec3 id; float c = chip(u, 96, 5, .9, vec2(.35, .62), id); float c2 = chip(u, 190, 8, .9, vec2(.35, .62), id); float h = .42 * fb(u, 34, 4, 3) + .30 * (1. - min(c, 1.)) + .22 * (1. - min(c2, 1.)) + .06 * vn(u, 256, 2); oC = vec4(h, 1., 0., 1.); }`,C_=jr+`
void main() { vec2 u = vUv, w = u + (vec2(fb(u, 60, 4, 1), fb(u, 60, 4, 2)) - .5) * .030; float h = 0., fine = fb(u, 170, 3, 40), fib = vn(u, 420, 41); vec3 id;
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 9 : L == 1 ? 17 : L == 2 ? 33 : 61; float m = chip(w + float(L) * .211, per, 600 + L * 13, L == 0 ? .55 : .62, vec2(.30, .72), id); float b = max(0., 1. - m * m) * (.35 + .65 * id.z) * (L == 0 ? 1. : L == 1 ? .92 : L == 2 ? .80 : .66); h = max(h, b); }
  h = clamp(h * (.72 + .56 * fine) + (fib - .5) * .16 * smoothstep(.02, .2, h), 0., 1.); oC = vec4(h, clamp(.10 + .55 * fine * fine + .55 * fib * fib, 0., 1.), 0., 1.); }`,P_=`
precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tH; uniform float uStr, uMode; uniform vec2 uCav;
void main() { ivec2 s = textureSize(tH, 0), p = ivec2(gl_FragCoord.xy); 
  #define T(x, y) texelFetch(tH, (p + ivec2(x, y) + s) % s, 0).r
  float l = T(-1, 0), r = T(1, 0), d = T(0, -1), u = T(0, 1), a = T(-1, -1), b = T(1, -1), c = T(-1, 1), e = T(1, 1); vec2 g = vec2((r - l) * 2. + (b + e - a - c), (u - d) * 2. + (c + e - a - b)) / 8. * uStr; vec3 n = normalize(vec3(-g, 1.));
  vec2 ha = texelFetch(tH, p, 0).rg; float cav = 0.; for (int i = 0; i < 4; i++) { float L = uCav.x + float(i) * uCav.y; cav += textureLod(tH, vUv, L).r - ha.x; } cav *= .25; oC = vec4(n.xy * .5 + .5, ha.x, uMode > .5 ? ha.y : clamp(1. - max(cav, 0.) * 4.5 + min(cav, 0.) * -.6 - .12, 0., 1.)); }`,of="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }";function lf(i){let e=new lt(new gt().setAttribute("position",new dt([-1,-1,0,3,-1,0,-1,3,0],3))),t=new _n,n=new Xn;e.frustumCulled=!1,t.add(e);let s=(c,h)=>{e.material=c,i.setRenderTarget(h),i.render(t,n)},r=new ct({glslVersion:Yn,vertexShader:of,fragmentShader:P_,uniforms:{tH:{value:null},uStr:{value:1},uMode:{value:0},uCav:{value:new Se(3,1)}},depthTest:!1,depthWrite:!1}),a=(c,h,u,d,f,v)=>{let _={wrapS:Tn,wrapT:Tn,depthBuffer:!1},p=new Ft(h,h,{..._,type:Yt,minFilter:mn,generateMipmaps:!0}),g=new Ft(h,h,{..._,minFilter:mn,generateMipmaps:!0,anisotropy:v}),w=new ct({glslVersion:Yn,vertexShader:of,fragmentShader:c,depthTest:!1,depthWrite:!1});return s(w,p),r.uniforms.tH.value=p.texture,r.uniforms.uStr.value=u,r.uniforms.uMode.value=d,r.uniforms.uCav.value.set(...f),s(r,g),w.dispose(),p.dispose(),g.texture},l=c=>Math.min(c,i.capabilities.getMaxAnisotropy()),o={asphalt:a(E_,2048,.0035*2048/1.6,1,[2,1],l(8)),crust:a(T_,2048,.085*2048/6,0,[4,1.2],l(6)),clods:a(A_,1024,.11*1024/3,0,[3,1],l(4)),grain:a(R_,512,.0045*512/.4,0,[2,1],l(4)),scrub:a(C_,1024,.25*1024/12,1,[2,1],l(4))};return i.setRenderTarget(null),r.dispose(),e.geometry.dispose(),o}var xt=`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray;
uniform vec3 uCam; uniform float uTime; uniform sampler2D uNoise, uPano;
uniform vec3 uSkyTop, uSkyMid, uSkyLow, uCloud, uLit, uShade, uNearSnow, uSun;
uniform vec4 uAtm;    // x haze per metre, y squall, z blowing snow, w cloud in front of the peaks
uniform vec4 uCl;     // x cloud top (elevation), y softness, z mottling, w height where the light starts
uniform float uShear; uniform vec3 uWarp; // z warp: start, factor, width (factor 0 = none)
const float PI = 3.14159265;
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
vec3 atmos(vec3 c, vec3 wp, float real) {
  vec3 v = wp - uCam; float D = length(v); vec4 hz = textureLod(uPano, panoUV(v / D), 0.);
  c = mix(c, mix(uSkyLow, hz.rgb, .5), 1. - exp(-real * uAtm.x));
  float sq = 1. - exp(-min(max(D - 3., 0.), 280.) * uAtm.y * .05 * (.7 + .6 * hz.a));
  return mix(c, uSkyLow * 1.02, sat(sq));
}
// world bend: the road's long slope, and the compressed distance of the long-lens third video
vec3 warpP(vec3 p) {
  p.y += uShear * p.z;
  if (uWarp.y > 0.) { float x = (-p.z - uWarp.x) / uWarp.z, sp = x > 30. ? x : log(1. + exp(x)); p.z += (1. - 1. / uWarp.y) * sp * uWarp.z; }
  return p;
}
// Light on a surface with normal n, relative to flat open snow (= 1). Overcast dome, a brighter side where the sun hides, and snow bounce from below.
vec3 domeLight(vec3 n, float ao) {
  float up = n.y * .5 + .5, key = max(dot(n, uSun), 0.) / max(uSun.y, .2);
  float e = mix(.42, 1., up) * .66 + key * .34;
  vec3 tint = mix(vec3(.86, .94, 1.08), vec3(1.), sat(e)); // shade is bluer
  return tint * e * mix(vec3(.45, .52, .64), vec3(1.), ao);
}
`,ea=`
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
`,Sl=`
float drift(vec2 sd, float h) {
  const float ca = .98723, sa = .15932; vec2 w = vec2(sd.y * ca + sd.x * sa, sd.x * ca - sd.y * sa); float t = uTime;
  vec4 n = N2(vec2(w.x * .006 - t * .055, w.y * .017 + .1 * sin(t * .13))); float g = smoothstep(.42, .72, n.a); w.y += (n.g - .5) * 4.2 + (n.b - .5) * 1.6; // gusts, and the streaks snake along
  float s1 = N2(vec2(w.x * .011 - t * .135, w.y * .105 + h * .9)).g, s2 = N2(vec2(w.x * .027 - t * .30, w.y * .31 + .37 + h * 1.7)).b;
  float s3 = N2(vec2(w.x * .06 - t * .62, w.y * .83 + .11 + h * 2.9)).g;
  float s = smoothstep(.50, .88, s1 * .56 + s2 * .34 + s3 * .16); return s * (.25 + .95 * g);
}
`,bl=`
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`;var bt=512,cf=null;function hf(){let i=cf=new Uint8Array(bt*bt*4),e=1234567,t=()=>(e=e*48271%2147483647)/2147483647;[[4,5],[8,5],[16,5]].forEach(([s,r],a)=>{let l=new Float32Array(bt*bt),o=1,c=9,h=-9;for(let u=0,d=s;u<r;u++,d*=2,o*=.55){let f=Float32Array.from({length:d*d},t);for(let v=0;v<bt;v++){let _=v/bt*d,p=_|0,g=_-p,w=g*g*(3-2*g),C=(p+1)%d;for(let M=0;M<bt;M++){let T=M/bt*d,y=T|0,m=T-y,x=m*m*(3-2*m),I=(y+1)%d;l[v*bt+M]+=o*((f[p*d+y]*(1-x)+f[p*d+I]*x)*(1-w)+(f[C*d+y]*(1-x)+f[C*d+I]*x)*w)}}}for(let u of l)u<c&&(c=u),u>h&&(h=u);for(let u=0;u<bt*bt;u++)i[u*4+a]=(l[u]-c)/(h-c)*255});for(let s=0;s<bt;s++)for(let r=0;r<bt;r++){let a=(l,o)=>i[((s*l+o)%bt*bt+(r*l+o)%bt)*4];i[(s*bt+r)*4+3]=a(1,0)*.55+a(2,87)*.27+a(4,210)*.18}let n=new Dn(i,bt,bt);return n.wrapS=n.wrapT=Tn,n.minFilter=mn,n.magFilter=Mt,n.generateMipmaps=!0,n.needsUpdate=!0,n}function gh(i,e,t){i=i*bt-.5,e=e*bt-.5;let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,l=(o,c)=>cf[((c%bt+bt)%bt*bt+(o%bt+bt)%bt)*4+t];return((l(n,s)*(1-r)+l(n+1,s)*r)*(1-a)+(l(n,s+1)*(1-r)+l(n+1,s+1)*r)*a)/255}var uf=(i,e)=>gh(i,e,3);var df=`
// x: dense patches (scrub belt, straw), y: scattered growth. 0..1
vec2 growth(int k, vec2 sd) {
  float d = sd.y, a = abs(d), m = fbm(sd * vec2(.0085, .026) + .6), n = N2(sd * vec2(.021, .034) + .13).g, belt = 0., loose = 0.;
  if (k == 0) { belt = d > 0. ? smoothstep(8., 12., d) * smoothstep(50., 26., d) * smoothstep(.50, .62, m) : smoothstep(11., 17., a) * smoothstep(80., 34., a) * smoothstep(.555, .64, m); loose = smoothstep(13., 34., a) * smoothstep(.40, .72, n * .7 + m * .3) * .62; }
  else if (k == 1) { belt = smoothstep(8.5, 11.5, d) * smoothstep(48., 28., d) * smoothstep(.43, .53, m); loose = smoothstep(9., 26., a) * smoothstep(.36, .70, n * .7 + m * .3) * (d > 0. ? .74 : .60); }
  else loose = smoothstep(9., 24., a) * smoothstep(.38, .74, n * .65 + m * .35) * .66;
  return vec2(belt, loose);
}
`;function ff(i,e,t){let n=Math.abs(t),s=uf(e*.0085+.6,t*.026+.6),r=gh(e*.021+.13,t*.034+.13,1),a=0,l=0,o=(c,h,u)=>c<h?yn(c,h,u):1-yn(h,c,u);return i===0?(a=t>0?o(8,12,t)*o(50,26,t)*o(.5,.62,s):o(11,17,n)*o(80,34,n)*o(.555,.64,s),l=o(13,34,n)*o(.4,.72,r*.7+s*.3)*.62):i===1?(a=o(8.5,11.5,t)*o(48,28,t)*o(.43,.53,s),l=o(9,26,n)*o(.36,.7,r*.7+s*.3)*(t>0?.74:.6)):l=o(9,24,n)*o(.38,.74,r*.65+s*.35)*.66,[a,l]}var ds=16.5,vh=.3,Js=64,wl=8,mf=`
uniform sampler2D tDrift; uniform float uL; varying vec4 vR; // s, d, left edge, right edge
float mapS(float s) { s = abs(s); return s > uL ? 2. * uL - s : s; }
vec2 tongue(vec2 sd) { return textureLod(tDrift, vec2((sd.y + ${wl}.) / ${wl*2}., (sd.x / ${vh} + .5) / float(textureSize(tDrift, 0).y)), 0.).rg; } // metres inside the drift, drift length there
// where the plough left its clods: a broken band beside the asphalt
float clodBand(float s, float o, float side) { float g = N2(vec2(s * .0061, side * .21 + .4)).r * .6 + N2(vec2(s * .023, side * .37 + .1)).g * .4; return smoothstep(.12, .45, o) * smoothstep(3.0, 1.0, o) * smoothstep(.40, .62, g) + smoothstep(1.5, 4., o) * smoothstep(.62, .74, g) * .35; }
`,I_=xt+mf+`
attribute vec3 aG; // metres ahead of the grid origin, d, column in the terrain table
uniform float uS0; uniform vec3 uPT; uniform sampler2D tPath, tRel, tEdge, tCr, tCl;
varying vec3 vW, vN; varying vec2 vT; varying float vReal;
vec4 pathAt(float s) { float x = clamp((s - uPT.x) / uPT.y, 0., uPT.z - 1.01); int i = int(x); return mix(texelFetch(tPath, ivec2(i, 0), 0), texelFetch(tPath, ivec2(i + 1, 0), 0), x - float(i)); }
float relAt(float s, float c) { float x = clamp((s - uPT.x) / uPT.y, 0., uPT.z - 1.01); int i = int(x), j = int(c); vec2 f = vec2(c - float(j), x - float(i)); return mix(mix(texelFetch(tRel, ivec2(j, i), 0).r, texelFetch(tRel, ivec2(j + 1, i), 0).r, f.x), mix(texelFetch(tRel, ivec2(j, i + 1), 0).r, texelFetch(tRel, ivec2(j + 1, i + 1), 0).r, f.x), f.y); }
vec2 edgeAt(float s) { float x = min(mapS(s), uL - .6) * 2.; int i = int(x), W = textureSize(tEdge, 0).x; ivec2 a = ivec2(i % W, i / W), b = ivec2((i + 1) % W, (i + 1) / W); return mix(texelFetch(tEdge, a, 0).rg, texelFetch(tEdge, b, 0).rg, x - float(i)); }
float bank(float s, float d, vec2 e) { float o = max(max(e.x - d, d - e.y), 0.); return smoothstep(0., .8, o) * .13 + smoothstep(.7, 3.2, o) * .12 * (1. - smoothstep(5., 14., o)) + smoothstep(.1, 1.5, o) * .05 * sin(s * .9 + d) * sin(s * .37 - d * 1.3); }
float pile(vec2 sd) { return smoothstep(-.05, 1.1, tongue(vec2(mapS(sd.x), sd.y)).x) * .045; }
void main() {
  float s = uS0 + aG.x, d = aG.y; vec4 p = pathAt(s); vec2 e = edgeAt(s); float cs = cos(p.z), sn = sin(p.z); vR = vec4(s, d, e); vT = vec2(cs, sn);
  float h = relAt(s, aG.z) + bank(s, d, e) + pile(vec2(s, d));
  // slope of the big shapes; the small ones get theirs from the textures in the fragment shader
  float q = .12, ss = .5, dd = (bank(s, d + q, e) + pile(vec2(s, d + q)) - bank(s, d - q, e) - pile(vec2(s, d - q))) / (2. * q) + (relAt(s, min(aG.z + .5, 60.9)) - relAt(s, max(aG.z - .5, 0.))) / max(.4, abs(d) * .16);
  float dl = (pathAt(s + ss).w + relAt(s + ss, aG.z) + bank(s + ss, d, edgeAt(s + ss)) + pile(vec2(s + ss, d)) - pathAt(s - ss).w - relAt(s - ss, aG.z) - bank(s - ss, d, edgeAt(s - ss)) - pile(vec2(s - ss, d))) / (2. * ss);
  vN = vec3(-dd * cs - dl * sn, 1., -dd * sn + dl * cs);
  float o = max(e.x - d, d - e.y), far = 1. - smoothstep(24., 90., aG.x), lod = clamp(log2(max(aG.x, 6.) / 6.) , 0., 5.); vec2 w = vec2(d * .98723 + s * .15932, s * .98723 - d * .15932);
  float edge = 1. - smoothstep(${(ds-3).toFixed(1)}, ${ds.toFixed(1)}, abs(d)), off = smoothstep(.05, .7, o);
  h += far * edge * off * ((textureLod(tCr, w / 6., 3.5 + lod).b - .45) * .085 + (textureLod(tCr, w.yx / 17.3 + .31, 3.5 + lod).b - .45) * .16 * smoothstep(.8, 3., o));
  h += far * edge * textureLod(tCl, vec2(s, d) / 3., 2.5 + lod).b * .11 * clodBand(s, o, d < 0. ? 0. : 1.);
  vec3 P = vec3(p.x + d * cs, p.w + h, p.y + d * sn); P = warpP(P); vW = P; vReal = length(P - uCam); gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
}`,L_=xt+`
attribute vec4 aR; attribute vec2 aT; varying vec4 vR; varying vec3 vW, vN; varying vec2 vT; varying float vReal;
void main() { vR = aR; vT = aT; vN = normal; vec3 p = warpP(position); vW = p; vReal = length(p - uCam); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,pf=xt+Sl+mf+df+`
uniform sampler2DArray tRoad; uniform sampler2D tAs, tCr, tCl, tGr, tSc; uniform float uHalf, uBias; uniform int uScene; uniform vec3 uAsp, uPaint;
varying vec3 vW, vN; varying vec2 vT; varying float vReal;
void main() {
  float s = vR.x, d = vR.y, ss = mapS(s); vec2 sd = vec2(s, d); vec3 V = uCam - vW; float D = length(V); V /= D;
  vec2 gx = dFdx(sd), gy = dFdy(sd); float px = min(length(gx), length(gy)); // smallest side of a pixel on the ground, metres
  vec2 w = vec2(d * .98723 + s * .15932, s * .98723 - d * .15932);           // across the wind / along it
  float n1 = fbm(sd * .021), side = d < 0. ? 0. : 1.;
  float o = max(vR.z - d, d - vR.w) + (N2(vec2(s * .045, .3 + side * .4)).r - .5) * .34 + (N2(vec2(s * .31, .7 + side * .4)).g - .5) * .16; // metres outside the asphalt
  float bias = exp2(uBias), close = smoothstep(.030, .004, px), verge = smoothstep(-.10, .55, o); // close: 1 where stones and grains are larger than a pixel
  vec3 lat = vec3(vT.x, 0., vT.y), fwd = vec3(vT.y, 0., -vT.x), N0 = normalize(vN), sBase = lin(uNearSnow) * 1.07 * (1. + (n1 - .5) * .20);

  // ---- snow surface: calm on the road's edge, rougher outside
  vec4 cr = texture(tCr, w / 6., uBias), gr = texture(tGr, sd / .4, uBias); vec2 q1 = cr.xy * 2. - 1., q4 = gr.xy * 2. - 1.;
  float open = smoothstep(.2, 1.4, o), cm = 0., clb = 0., ao = mix(1., cr.a, .55) * mix(1., .55 + .45 * gr.a, close * .8);
  vec2 sl = vec2(q1.x * .98723 - q1.y * .15932, q1.x * .15932 + q1.y * .98723) * mix(.45, 1.15, open) + q4.yx * .55 * close; // x across, y along
  if (o > -.10) {
    vec2 wx = vec2(gx.x * .98723 - gx.y * .15932, gx.y * .98723 + gx.x * .15932) * bias / 17.3, wy = vec2(gy.x * .98723 - gy.y * .15932, gy.y * .98723 + gy.x * .15932) * bias / 17.3;
    vec4 cb = textureGrad(tCr, w.yx / 17.3 + .31, wx, wy), cl = textureGrad(tCl, sd / 3., gx / 3. * bias, gy / 3. * bias); vec2 q2 = cb.xy * 2. - 1., q3 = cl.xy * 2. - 1.;
    cm = clodBand(s, o, side) * smoothstep(.05, .30, cl.b + (gr.b - .5) * .1); clb = cl.b; ao *= mix(1., cb.a, .45 * open) * mix(1., .35 + .65 * cl.a, cm);
    sl += vec2(-q2.x * .15932 + q2.y * .98723, q2.x * .98723 + q2.y * .15932) * 1.5 * open + q3.yx * 1.15 * cm; }
  vec3 snow = sBase * domeLight(normalize(N0 + lat * sl.x + fwd * sl.y), sat(ao * 1.12)), c = mix(snow, snow * 1.10 + .02, cm * smoothstep(.25, .8, clb));

  // ---- road
  if (verge < 1.) {
    float lay = floor(ss / 82.); vec3 ru = vec3(d / uHalf * .5 + .5, (ss - lay * 82. + 1.6667) / 85.3333, lay); vec2 k2 = vec2(.5 / uHalf, 1. / 85.3333) * bias; float dir = (s < 0. ? -1. : 1.) * (abs(s) > uL ? -1. : 1.);
    vec3 R = textureGrad(tRoad, ru, vec2(gx.y, gx.x * dir) * k2, vec2(gy.y, gy.x * dir) * k2).rgb; vec4 as = textureGrad(tAs, sd / 1.6, gx / 1.6 * bias, gy / 1.6 * bias);
    vec2 tg = tongue(vec2(ss, d)); float te = (N2(vec2(s * .021, d * .10)).g - .5) * 1.3 + (N2(vec2(s * .09, d * .33)).b - .5) * .7 + (cr.b - .45) * 1.5;
    float tongueK = smoothstep(-.02, .10, tg.y) * smoothstep(-.12, .34, tg.x + te * .50 * tg.y), loose = max(verge, tongueK), fill = max(R.r, loose); // how much snow lies here
    float t = fill + (.5 - as.b) * .50 * close * (1. - verge) + (gr.b - .5) * .30 * close + (cr.b - .45) * .22, wd = mix(.34, .10, close);
    float cov = max(smoothstep(.56 - wd, .56 + wd, t), smoothstep(.80, 1., loose));
    vec2 na = as.xy * 2. - 1.; vec3 Nr = normalize(N0 + (lat * na.y + fwd * na.x) * .85 * close);
    vec3 asph = lin(uAsp) * mix(1., .35 + as.a * 2.55, .85 * close + .10) * mix(1., R.b * 2., .9) * (domeLight(Nr, mix(1., .55 + .6 * as.b, close)) * .9 + .1);
    asph = mix(asph, lin(uPaint) * (.75 + .5 * as.b), R.g * smoothstep(.12, .40, as.b + .25 - R.r * .5) * .92);
    vec3 packed_ = sBase * mix(vec3(1.), domeLight(normalize(N0 + (lat * sl.x + fwd * sl.y) * .6), sat(ao * 1.1)), .8) * mix(.86, .97, smoothstep(.5, 1., fill)); // driven-over snow is a little greyer
    asph = mix(asph, packed_, .10 + .42 * smoothstep(.12, .62, fill) * (1. - cov)); // frost between the stones
    float nv = max(dot(Nr, V), 0.); vec3 rf = reflect(-V, Nr); asph += lin(textureLod(uPano, panoUV(normalize(vec3(rf.x, max(rf.y, .06), rf.z))), 0.).rgb) * (.03 + .55 * pow(1. - nv, 5.)) * .55;
    c = mix(asph, mix(packed_, c, loose), cov); }

  // ---- heather and grass on the snow (the bigger plants stand on the same spots, plants.js)
  if (o > 2.) {
    vec2 gw = growth(uScene, sd); float amt = max(gw.x, gw.y * .74);
    if (amt > .02) {
      vec4 v1 = textureGrad(tSc, sd / 12., gx / 12. * bias, gy / 12. * bias), v2 = textureGrad(tSc, sd.yx / 31. + .37, gx.yx / 31. * bias, gy.yx / 31. * bias); float tone = N2(sd * vec2(.12, .21) + .2).g, bit = N2(sd * vec2(.61, .83)).b;
      float f = v1.b * .62 + v2.b * .42, th = mix(1.02, uScene == 0 ? .34 : .16, amt) - .08 * (1. - V.y) * amt, speck = (bit - .5) * .40 + (tone - .5) * .22 + (N2(sd * vec2(1.7, 2.3) + .4).g - .5) * .22 * smoothstep(.10, .02, px), vm = smoothstep(th - .03, th + .14, f + speck) * smoothstep(.02, .12, amt) * (uScene == 0 ? .82 : .94);
      vec3 v = uScene == 0 ? (d > 0. ? mix(vec3(.30, .25, .24), vec3(.56, .465, .375), gw.x) : vec3(.27, .225, .23)) : uScene == 1 ? mix(vec3(.30, .26, .28), vec3(.235, .155, .155), gw.x) : vec3(.245, .245, .275);
      c *= 1. - .22 * smoothstep(th - .34, th, f) * smoothstep(.02, .12, amt); c = mix(c, lin(v) * (.55 + .9 * tone) * (.45 + 1.5 * mix(v2.a * .5 + bit * .3, v1.a, .35 + .65 * smoothstep(.05, .01, px))), vm * smoothstep(2., 5., o)); } }
  c = dis(c);

  float dr = drift(sd, 0.) * uAtm.z, dz = smoothstep(150., 30., D); c = mix(c, uNearSnow * 1.10 + .02, sat(dr * (.62 * dz + .30)) * mix(.25, 1., 1. - verge));
  gl_FragColor = vec4(atmos(c, vW, vReal), 1.);
}`;function gf(i,e,t,n){let s=i.meta,r=s.cols,a=St,l=(R,A,U,D,O)=>{let F=new Dn(R,A,U,D,O);return F.minFilter=F.magFilter=a,F.needsUpdate=!0,F},o=Math.ceil((s.L+40)/vh),c=new Uint16Array(o*Js*2),h=Ur.toHalfFloat;for(let R=0;R<o;R++)for(let A=0;A<Js;A++){let[U,D]=i.tongueField(R*vh,-wl+(A+.5)*wl*2/Js);c[(R*Js+A)*2]=h(U),c[(R*Js+A)*2+1]=h(D)}let u=new Dn(c,Js,o,Cn,Yt);u.minFilter=u.magFilter=Mt,u.needsUpdate=!0;let d=i.edge.length/2,f=1024,v=Math.ceil(d/f),_=new Float32Array(f*v*2);_.set(i.edge);let p=l(_,f,v,Cn,Bt),g=[];{let R=0,A=[];for(;R<ds;){let D=R<2.2?.275:R<5?.07:R<8.5?.125:.25;A.push(D),R+=D}for(;A.length%8;)A.push(.25);R=0,g.push(0);for(let D of A)R+=D,g.push(R);let U=ds/R;for(let D=0;D<g.length;D++)g[D]*=U}let w=[...g.slice(1).reverse().map(R=>-R),...g],C=R=>{let A=0;for(;A<r.length-2&&r[A+1]<R;)A++;return A+Math.min(1,Math.max(0,(R-r[A])/(r[A+1]-r[A])))},M=[[1.6,12.8,.05,1],[12.8,32,.1,2],[32,64,.2,4],[64,128,.4,8],[128,256,.8,8]],T=[],y=[];M.forEach(([R,A,U,D],O)=>{let F=Math.round((A-R)/U),G=O+1<M.length?M[O+1][3]:D,V=T.length/3,Y=[];for(let le=0;le<w.length;le+=D)Y.push(le);let re=Y.length;for(let le=0;le<=F;le++)for(let me of Y){let H=le===F&&me%G?me-me%G:me;T.push(R+le*U,w[H],C(w[H]))}for(let le=0;le<F;le++)for(let me=0;me<re-1;me++){let H=V+le*re+me;y.push(H,H+1,H+re,H+1,H+re+1,H+re)}});let m=new gt;m.setAttribute("aG",new mt(new Float32Array(T),3)),m.setAttribute("position",m.getAttribute("aG")),m.setIndex(new mt(new Uint32Array(y),1));let x=256,I=new k(.6,.42,.28),E=[[.315,.372,.437],[.33,.388,.452],[.325,.4,.462]];return{scenes:i.scenes.map((R,A)=>{let U=new Float32Array(R.n*4);for(let H=0;H<R.n;H++)U.set([R.px[H],R.pz[H],R.th[H],R.yr[H]],H*4);let D={...e,tDrift:{value:u},uL:{value:s.L},uHalf:{value:i.half},uScene:{value:A},tRoad:{value:n},tAs:{value:t.asphalt},tCr:{value:t.crust},tCl:{value:t.clods},tGr:{value:t.grain},tSc:{value:t.scrub},uAsp:{value:new k(...E[A])},uPaint:{value:I}},O={value:0},F=new ct({vertexShader:I_,fragmentShader:pf,uniforms:{...D,uS0:O,uPT:{value:new k(R.s0,R.step,R.n)},tPath:{value:l(U,R.n,1,gn,Bt)},tRel:{value:l(R.rel,r.length,R.n,Ui,Bt)},tEdge:{value:p}}}),G=new ct({vertexShader:L_,fragmentShader:pf,uniforms:D}),V=new Qt,Y=new lt(m,F);Y.frustumCulled=!1,V.add(Y);let re=[r.map((H,ae)=>[H,ae]).filter(H=>Math.abs(H[0])<=ds),r.map((H,ae)=>[H,ae]).filter(H=>H[0]<=-ds),r.map((H,ae)=>[H,ae]).filter(H=>H[0]>=ds)].map((H,ae)=>{let J=H.length,ne=new Float32Array(R.n*J*3),te=new Float32Array(R.n*J*4),ge=new Float32Array(R.n*J*2),qe=[];for(let Ue=0;Ue<R.n;Ue++){let Q=R.s0+Ue*R.step,fe=R.th[Ue],[he,ve]=i.edges(Q);H.forEach(([ce,Oe],Re)=>{let He=Ue*J+Re;ne.set([R.px[Ue]+ce*Math.cos(fe),R.yr[Ue]+R.rel[Ue*r.length+Oe]+R.bank(Q,ce)-(ae===0?.012:0),R.pz[Ue]+ce*Math.sin(fe)],He*3),te.set([Q,ce,he,ve],He*4),ge.set([Math.cos(fe),Math.sin(fe)],He*2),Ue<R.n-1&&Re<J-1&&qe.push(He,He+1,He+J,He+1,He+J+1,He+J)})}let be=new gt;be.setAttribute("position",new mt(ne,3)),be.setAttribute("aR",new mt(te,4)),be.setAttribute("aT",new mt(ge,2)),be.setIndex(qe),be.computeVertexNormals();let Ne=new lt(be,G);return Ne.frustumCulled=!1,V.add(Ne),{me:Ne,row:(J-1)*6}}),le=(H,ae,J)=>{ae=Math.min(Math.max(Math.floor(ae),0),R.n-1),J=Math.min(Math.max(Math.ceil(J),ae),R.n-1),H.me.geometry.setDrawRange(ae*H.row,(J-ae)*H.row)};return{group:V,update:(H,ae)=>{O.value=Math.floor(H/.8)*.8;let J=ne=>(ne-R.s0)/R.step;le(re[0],J(O.value+x-.1),J(H+ae)),le(re[1],J(H-6),J(H+ae)),le(re[2],J(H-6),J(H+ae))},mats:[F,G]}}),verts:T.length/3,tris:y.length/3}}var D_=xt+ea+`varying vec2 vNdc; uniform mat4 uInv;
void main() { vec4 a = uInv * vec4(vNdc, 1., 1.); vec3 d = normalize(a.xyz / a.w - uCam); float sq = 1. - exp(-uAtm.y * 4.); gl_FragColor = vec4(mix(skyCol(d), uSkyLow * 1.02, sat(sq)), 1.); }`,N_=xt.replace("uNoise, uPano","uNoise").replace(/vec3 atmos\([\s\S]*?\n}\n/,"")+ea+`varying vec2 vNdc;
void main() { float az = vNdc.x * PI, w = vNdc.y, el = sign(w) * w * w * PI * .5; vec3 d = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)); vec3 h = normalize(vec3(d.x, max(d.y, .03), d.z));
  gl_FragColor = vec4(skyCol(h), fbm(vec2(az * 1.4 - uTime * .35, d.y * 3. + uTime * .05))); }`,vf=i=>`varying vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, ${i}, 1.); }`;function xf(i){let e=new gt().setAttribute("position",new dt([-1,-1,0,3,-1,0,-1,3,0],3)),t={value:new Je},n=new lt(e,new ct({vertexShader:vf(".99999"),fragmentShader:D_,uniforms:{...i,uInv:t},depthWrite:!1,depthFunc:Ri}));n.frustumCulled=!1,n.renderOrder=4,n.onBeforeRender=(h,u,d)=>t.value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse).invert();let{uPano:s,...r}=i,a=new Ft(512,192,{type:Yt,minFilter:Mt,magFilter:Mt,wrapS:Tn,depthBuffer:!1});s.value=a.texture;let l=new lt(e,new ct({vertexShader:vf("0."),fragmentShader:N_,uniforms:r,depthTest:!1,depthWrite:!1})),o=new _n,c=new Xn;return l.frustumCulled=!1,o.add(l),{mesh:n,update(h){h.setRenderTarget(a),h.render(o,c)}}}var F_="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",U_=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tC, tH, tD; uniform mat4 uM; uniform vec2 uIn, uOut, uJ; uniform float uReset;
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
    int x = i == 1 ? -1 : i == 2 ? 1 : 0, y = i == 3 ? -1 : i == 4 ? 1 : 0; ivec2 q = clamp(c0 + ivec2(x, y), ivec2(0), hi); vec3 c = ycc(texelFetch(tC, q, 0).rgb); vec2 d = vec2(c0 + ivec2(x, y)) + .5 - uJ - P; float w = exp(-dot(d, d) * k) + 1e-4;
    sum += c * w; ws += w; best = max(best, w); m1 += c; m2 += c * c; lo = min(lo, c); up = max(up, c); z = min(z, texelFetch(tD, q, 0).r); }
  vec3 cur = sum / ws; vec4 h = uM * vec4(vUv * 2. - 1., z * 2. - 1., 1.); vec2 pu = h.xy / h.w * .5 + .5; float vel = length((vUv - pu) * uOut);
  bool ok = uReset < .5 && h.w > 0. && all(greaterThan(pu, vec2(0.))) && all(lessThan(pu, vec2(1.)));
  if (!ok) { oC = vec4(max(rgb(cur), 0.), best); return; }
  vec4 H = cubic(pu); vec3 hy = ycc(max(H.rgb, 0.)); m1 /= 5.; vec3 sd = sqrt(max(m2 / 5. - m1 * m1, 0.)); float g = mix(1.9, 1.25, clamp(vel / 24., 0., 1.));
  vec3 a = max(m1 - sd * g - .002, lo - .004), b = min(m1 + sd * g + .002, up + .004), ce = (a + b) * .5, ex = (b - a) * .5 + 1e-5, v = hy - ce, u = abs(v / ex); float mu = max(u.x, max(u.y, u.z)); if (mu > 1.) hy = ce + v / mu;
  float cap = mix(18., 3.5, clamp(vel / 40., 0., 1.)), n = min(H.a / (1. + .25 * clamp(mu - 1., 0., 4.)) + best, cap);
  oC = vec4(max(rgb(mix(hy, cur, clamp(best / n, 0., 1.))), 0.), n);
}`,O_=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tT, tD, tS; uniform mat4 uM; uniform vec2 uOut, uSkFit; uniform vec4 uBox; uniform float uShut, uFr, uSharp;
${bl}
float h1(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main() {
  float z = texture(tD, vUv).r; vec4 q = uM * vec4(vec3(vUv, z) * 2. - 1., 1.); vec2 v = q.w > 0. ? (vUv - (q.xy / q.w * .5 + .5)) * uShut : vec2(0.); float l = length(v * uOut); float cap = uOut.y * .085; if (l > cap) { v *= cap / l; l = cap; }
  vec3 c; int n = int(clamp(l * .40, 0., 16.));
  if (n < 2) { // still enough to be sharp: restore the crispness the collecting took away
    vec2 e = 1. / uOut; c = texture(tT, vUv).rgb; vec3 a = texture(tT, vUv + vec2(e.x, 0.)).rgb, b = texture(tT, vUv - vec2(e.x, 0.)).rgb, d = texture(tT, vUv + vec2(0., e.y)).rgb, f = texture(tT, vUv - vec2(0., e.y)).rgb;
    vec3 mn = min(c, min(min(a, b), min(d, f))), mx = max(c, max(max(a, b), max(d, f))); c = clamp(c + (c * 4. - a - b - d - f) * uSharp * (1. - l * .25 * step(1., l)), mn, mx); }
  else { float j = ign(gl_FragCoord.xy + uFr * 5.588) - .5; c = vec3(0.); for (int i = 0; i < n; i++) c += texture(tT, vUv + v * ((float(i) + .5 + j) / float(n) - .5)).rgb; c /= float(n); }
  vec2 s = gl_FragCoord.xy - uBox.xy; if (s.x > 0. && s.y > 0. && s.x < uBox.z && s.y < uBox.w) { vec4 k = texture(tS, s * uSkFit); c = c * (1. - k.a) + k.rgb; }
  vec2 w = vUv - .5; c *= 1. - dot(w, w) * .20; float L = dot(c, vec3(.3, .59, .11)); c = mix(vec3(L), c, 1.07); c = mix(c, c * c * (3. - 2. * c), .16);
  c += (h1(gl_FragCoord.xy + fract(uFr * .137) * 91.) - .5) * .014; oC = vec4(c, 1.);
}`;function _f(i){let e=new gt().setAttribute("position",new dt([-1,-1,0,3,-1,0,-1,3,0],3)),t=new lt(e),n=new _n,s=new Xn;t.frustumCulled=!1,n.add(t);let r=()=>new Se,a=(E,L)=>new ct({glslVersion:Yn,vertexShader:F_,fragmentShader:E,uniforms:L,depthTest:!1,depthWrite:!1}),l=a(U_,{tC:{value:null},tH:{value:null},tD:{value:null},uM:{value:new Je},uIn:{value:r()},uOut:{value:r()},uJ:{value:r()},uReset:{value:1}}),o=a(O_,{tT:{value:null},tD:{value:null},tS:{value:null},uM:{value:new Je},uOut:{value:r()},uSkFit:{value:r()},uBox:{value:new ut},uShut:{value:.5},uFr:{value:0},uSharp:{value:.22}}),c={minFilter:Mt,magFilter:Mt,type:Yt,generateMipmaps:!1},h=1,u=1,d=1,f,v=[],_,p=0,g=!0,w=new Je,C=new Je,M=new Je,T=new ut,y=r(),m=(E,L)=>{let R=1,A=0;for(;E>0;)R/=L,A+=R*(E%L),E=Math.floor(E/L);return A},x=(E,L)=>{t.material=E,i.setRenderTarget(L),i.render(n,s)},I={get scale(){return d},get width(){return h},get height(){return u},get inner(){return[f.width,f.height]},final:o,gather:l,resize(E,L,R){h=E,u=L;for(let A of v)A.dispose();_?.dispose(),v=[0,1].map(()=>new Ft(h,u,{...c,depthBuffer:!1})),_=new Ft(Math.min(h,Math.ceil(u*.64)),Math.ceil(u*.6),{...c,type:jt,samples:4}),g=!0,I.setScale(R??d)},setScale(E){d=E,f?.dispose();let L=Math.max(16,Math.round(h*d)),R=Math.max(16,Math.round(u*d));f=new Ft(L,R,c),f.depthTexture=new Wn(L,R,Bt)},cut(){g=!0},render({cam:E,dt:L,shutter:R,worldScene:A,skaterScene:U,overlay:D,balls:O}){E.updateMatrixWorld(),w.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),C.copy(w).invert(),g&&M.copy(w),p++;let F=f.width,G=f.height,V=Math.max(8,Math.min(32,Math.round(8/(d*d)))),Y=p%V+1,re=m(Y,2)-.5,le=m(Y,3)-.5,me=E.projectionMatrix.elements,H=me[8],ae=me[9];me[8]=H-2*re/F,me[9]=ae-2*le/G,i.setRenderTarget(f),i.clear(),i.render(A,E),me[8]=H,me[9]=ae;let J=l.uniforms,ne=o.uniforms,te=v[p&1],ge=v[1-(p&1)];J.tC.value=f.texture,J.tD.value=f.depthTexture,J.tH.value=ge.texture,J.uM.value.multiplyMatrices(M,C),J.uIn.value.set(F,G),J.uOut.value.set(h,u),J.uJ.value.set(re,le),J.uReset.value=g?1:0,x(l,te);let qe=9,be=9,Ne=-9,Ue=-9;for(let ce of O){T.set(ce.x,ce.y,ce.z,1).applyMatrix4(w);let Oe=Math.max(T.w,.2),Re=ce.w*me[0]/Oe,He=ce.w*me[5]/Oe;qe=Math.min(qe,T.x/Oe-Re),Ne=Math.max(Ne,T.x/Oe+Re),be=Math.min(be,T.y/Oe-He),Ue=Math.max(Ue,T.y/Oe+He)}let Q=Math.max(0,Math.floor((qe*.5+.5)*h)-8),fe=Math.max(0,Math.floor((be*.5+.5)*u)-8),he=Math.min(h,Math.ceil((Ne*.5+.5)*h)+8)-Q,ve=Math.min(u,Math.ceil((Ue*.5+.5)*u)+8)-fe;if(he>0&&ve>0){let ce=Math.min(1,_.width/he,_.height/ve),Oe=Math.min(_.width,Math.ceil(he*ce)),Re=Math.min(_.height,Math.ceil(ve*ce));E.setViewOffset(h*ce,u*ce,Q*ce,u*ce-fe*ce-Re,Oe,Re),_.viewport.set(0,0,Oe,Re),_.scissor.set(0,0,Oe,Re),_.scissorTest=!0,i.setRenderTarget(_),i.setClearColor(0,0),i.clear(),i.render(U,E),E.clearViewOffset(),ne.uBox.value.set(Q,fe,he,ve),ne.uSkFit.value.set(ce/_.width,ce/_.height)}else ne.uBox.value.set(0,0,0,0);ne.tT.value=te.texture,ne.tD.value=f.depthTexture,ne.tS.value=_.texture,ne.uM.value.copy(J.uM.value),ne.uOut.value.set(h,u),ne.uShut.value=L>0&&!g?Math.min(1,R/L):0,ne.uFr.value=p%1024,x(o,null),D&&i.render(D,E),M.copy(w),g=!1}};return I}var yi=[[.5,.6],[.6,.6],[.75,.6],[1,.5],[1,.6],[1,.7],[1,.78],[1,.88],[1,1]],B_=3,yf=6,Mf=i=>yi[i][0]**2*(4.5+3.9*yi[i][1]**2);function Sf(i,e){let t=i.getContext(),n=t.getExtension("EXT_disjoint_timer_query_webgl2"),s=[],r=[],a=[],l=null,o=yf,c=0,h=60,u=0,d=0,f=0,v=!1,_=!1,p=0,g=yi.length,w=0,C=T=>{o=T,h=40,u=d=p=0,r.length=0,e(...yi[T])},M=()=>{g=o,o>(f<13&&!v?B_:0)?C(o-1):!v&&f<13&&(v=!0,g=yi.length,w=0,C(yf+1))};return{get info(){return{level:o,scale:yi[o],gpu:+u.toFixed(2),refresh:+f.toFixed(2),half:v,timer:!!n}},get now(){return yi[o]},measure(T){a.length=0,c=T},measuring(T){if(!c)return!1;if(a.push(T)<=c)return!0;let y=a.slice(1).sort((m,x)=>m-x)[c/3|0];return c=0,h=Math.max(h,20),y>45||Math.abs(y-f)<f*.15||(f=Math.max(4,y),v=!1,g=yi.length,w=r.length=0),!1},skip(){return v&&(_=!_)},begin(){n&&!l&&s.length<4&&(l=t.createQuery(),t.beginQuery(n.TIME_ELAPSED_EXT,l))},end(){l&&(t.endQuery(n.TIME_ELAPSED_EXT),s.push(l),l=null)},update(T,y){if(n)for(;s.length&&t.getQueryParameter(s[0],t.QUERY_RESULT_AVAILABLE);){let L=s.shift();if(!t.getParameter(n.GPU_DISJOINT_EXT)){let R=t.getQueryParameter(L,t.QUERY_RESULT)/1e6;u=d?u+(R-u)*.06:R,d++}t.deleteQuery(L)}if(h>0){h--;return}if(!f||T<3||T>120)return;let m=f*(v?2:1);r.push(T>m*1.45),r.length>60&&r.shift();let x=r.filter(Boolean).length;if(p=x<2?p+1:0,r.length>40&&x>7){M();return}if(o>=yi.length-1||p<90)return;let I=n&&d>20&&u*Mf(o+1)/Mf(o)<m*.7,E=y&&p>150&&w<5;(I||E)&&(o+1<g||p>1500)&&(I||w++,C(o+1))},pause(){r.length=0,h=Math.max(h,40),p=0}}}var fs=k,bf=()=>{let i=new ns;return i.setAttribute("position",new dt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i},xh={transparent:!0,depthWrite:!1,depthTest:!1,blending:Hs,blendSrc:Vs,blendDst:rs,side:Ot},z_=xt+`
attribute vec4 aB; uniform vec3 uRel, uBox, uFlow; uniform float uShut, uAsp, uCount; varying float vA, vS; varying vec2 vQ;
void main() {
  vec3 p = mod(aB.xyz * uBox + uFlow - uCam, uBox) - uBox * .5; p.z -= uBox.z * .36; p.y += 1.2;
  vec3 w0 = uCam + p; w0.xy += vec2(sin(uTime * 1.7 + aB.w * 40.), cos(uTime * 1.3 + aB.w * 23.)) * .12; vec3 w1 = w0 - uRel * uShut;
  vec4 a = projectionMatrix * viewMatrix * vec4(w0, 1.), b = projectionMatrix * viewMatrix * vec4(w1, 1.);
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), dir = B - A; float L = length(dir); dir = L > 1e-5 ? dir / L : vec2(1., 0.); vec2 nn = vec2(-dir.y, dir.x);
  float D = length(p), r = (.0036 + .0034 * aB.w) * 1.7 / max(D, 1.2) * 2.2; r = max(r, .0010); vec2 q = position.xy, o = (q.x > 0. ? B : A) + dir * q.x * r + nn * q.y * r; vQ = q; vS = L / r;
  vA = smoothstep(uBox.z * .8, uBox.z * .3, D) * smoothstep(1.4, 3.2, D) * (.35 + .65 * aB.w) * clamp(r * 2.4 / (L + r * 2.), .10, 1.);
  if (a.w < .3 || b.w < .3 || float(gl_InstanceID) > uCount) vA = 0.; gl_Position = vec4(vA > 0. ? o / vec2(uAsp, 1.) : vec2(9.), 0., 1.); }`,k_=`precision highp float; varying float vA, vS; varying vec2 vQ; uniform vec3 uSkyLow;
void main() { float a = vA * smoothstep(1., .15, abs(vQ.y)) * smoothstep(1., .55, abs(vQ.x)); gl_FragColor = vec4(mix(uSkyLow, vec3(1.), .72) * a, a); }`,H_=xt+`
attribute vec4 aP, aV, aS; uniform vec3 uCamV; uniform float uShut, uAsp; varying vec2 vQ; varying float vA, vK, vR, vH;
void main() {
  vQ = position.xy; vA = aV.w; vK = aS.x; vR = aS.y; vH = aS.z; float D = length(aP.xyz - uCam);
  vec4 a = projectionMatrix * viewMatrix * vec4(aP.xyz, 1.), b = projectionMatrix * viewMatrix * vec4(aP.xyz - (aV.xyz - uCamV) * uShut, 1.);
  if (vA <= 0. || a.w < .35 || b.w < .35) { gl_Position = vec4(9., 9., 0., 1.); return; }
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), m = (A + B) * .5, d = B - A; float L = length(d); d = L > 1e-5 ? d / L : vec2(1., 0.);
  float r = aP.w * projectionMatrix[1][1] / a.w; vA *= smoothstep(.5, 1.7, D) * r / (r + L * mix(.35, .8, vK));
  vec2 o = m + d * position.x * (r + L * .5) + vec2(-d.y, d.x) * position.y * r; gl_Position = vec4(o / vec2(uAsp, 1.), 0., 1.); }`,V_=xt+`
varying vec2 vQ; varying float vA, vK, vR, vH; uniform vec3 uCol;
void main() {
  float r = dot(vQ, vQ); if (r > 1.) discard; float a;
  if (vK > .5) a = smoothstep(1., .35, r);
  else { float c = cos(vR * 6.28), s = sin(vR * 6.28); vec2 q = mat2(c, -s, s, c) * vQ; float n = N2(q * .11 + vR).r * .55 + N2(q * .27 + vR * 1.7).g * .30 + N2(q * .7 + vR * 2.3).b * .15; a = (1. - r) * (1. - r) * smoothstep(.22, .72, n + (1. - r) * .22); }
  a *= vA; vec3 col = uCol * mix(.90, 1.06, smoothstep(-.7, .8, vQ.y * .5 + vH)); gl_FragColor = vec4(min(col, 1.) * a, a); }`,G_=xt+"attribute vec2 aE; varying vec2 vE; varying vec3 vW; void main() { vE = aE; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",W_=xt+`varying vec2 vE; varying vec3 vW;
void main() { float x = abs(vE.x), n = N2(vW.xz * vec2(1.9, 1.7)).b, m = N2(vW.xz * .43 + .3).g, deep = smoothstep(.75, .25, x + (n - .5) * .5) * smoothstep(.15, .65, m + n * .4), rim = smoothstep(.55, .80, x) * smoothstep(1., .85, x) * n * .55; float a = vE.y * max(deep * .52, rim);
  gl_FragColor = vec4(mix(uNearSnow * 1.12, uNearSnow * vec3(.66, .73, .82), step(rim, deep)) * a, a); }`,El=4,Ks=80,X_=.07;function wf(i,e){let t=new _n,n=2600,s=bf();s.setAttribute("aB",new si(new Float32Array(n*4).map(()=>Math.random()),4)),s.instanceCount=n;let r=new ct({vertexShader:z_,fragmentShader:k_,uniforms:{...e,uRel:{value:new fs},uFlow:{value:new fs},uBox:{value:new fs(26,11,30)},uShut:{value:1/60},uAsp:{value:1},uCount:{value:300}},...xh}),a=new lt(s,r);a.frustumCulled=!1,a.renderOrder=2,t.add(a);let l=900,o=bf(),c=E=>{let L=new si(new Float32Array(l*4),4);return L.setUsage(Zr),o.setAttribute(E,L),L},h=c("aP"),u=c("aV"),d=c("aS");o.instanceCount=0;let f=new ct({vertexShader:H_,fragmentShader:V_,uniforms:{...e,uCamV:{value:new fs},uShut:{value:1/90},uAsp:{value:1},uCol:{value:new fs}},...xh}),v=new lt(o,f);v.frustumCulled=!1,v.renderOrder=1,t.add(v);let _=Array.from({length:l},()=>({x:new fs,v:new fs,l:0,m:1,r:.1,g:1,a:0,k:0,q:0,h:0})),p=0;function g(E,L,R,A){let U=A.path(R.s).th+R.phi,D=Math.sin(U),O=Math.cos(U),F=Math.min(1,Math.abs(R.slip)*2.2+R.brake*.9+R.deep*.7+L*.3);for(let G=0;G<E*2;G++){let V=_[p=(p+1)%l],Y=Math.random()<.34,re=Math.random()<.4?.36:-.38,le=Math.random()<.5?-.1:.1;A.at(R.s,R.d,.02,V.x),V.x.x+=D*re+O*le,V.x.z+=-O*re+D*le;let me=(Math.sign(le)*(.5+Math.random()*1.1)-R.slip*6.5)*(.5+F)+(Math.random()-.5)*L*2.4,H=R.v*(.3+Math.random()*.42),ae=(.35+Math.random()*(Y?2.2:1.3))*(.5+F*.9);V.v.set(D*H+O*me,ae,-O*H+D*me),V.k=Y?1:0,V.q=Math.random(),V.h=Math.random()-.3,V.m=V.l=Y?.3+Math.random()*.35:.45+Math.random()*.75+L*.1,V.r=Y?.003+Math.random()*Math.random()*.011:.05+Math.random()*.09,V.g=Y?0:.22+F*.55+L*.1,V.a=Y?.95:(.13+Math.random()*.2)*(.45+.75*F)}}function w(E,L,R,A,U){let D=L.aspect;r.uniforms.uAsp.value=f.uniforms.uAsp.value=D,r.uniforms.uCount.value=Math.min(n,U),E>0&&r.uniforms.uFlow.value.addScaledVector(A,E),r.uniforms.uRel.value.copy(A).sub(R),f.uniforms.uCamV.value.copy(R),f.uniforms.uCol.value.copy(e.uNearSnow.value).multiplyScalar(1.15);let O=0;for(let F of _){if(F.l<=0||(F.l-=E,F.l<=0))continue;let G=1-F.l/F.m;if(F.k)F.v.y-=9.8*E,F.v.multiplyScalar(1-.9*E);else{let V=Math.min(1,3.4*E);F.v.x+=(A.x*.35-F.v.x)*V,F.v.z-=F.v.z*V*.8,F.v.y+=(.1-F.v.y)*V*.7}F.x.addScaledVector(F.v,E),h.array.set([F.x.x,F.x.y,F.x.z,F.r+F.g*Math.sqrt(G)],O*4),u.array.set([F.v.x,F.v.y,F.v.z,F.a*(F.k?1-G*G:(1-G)*(1-G)*Math.min(1,G*14))],O*4),d.array.set([F.k,F.q,F.h,0],O*4),O++}o.instanceCount=O,v.visible=O>0,h.needsUpdate=u.needsUpdate=d.needsUpdate=!0}let C=new gt,M=new mt(new Float32Array(El*Ks*6),3),T=new mt(new Float32Array(El*Ks*4),2),y=[];M.setUsage(Zr),T.setUsage(Zr);for(let E=0;E<El;E++)for(let L=0;L<Ks-1;L++){let R=(E*Ks+L)*2;y.push(R,R+1,R+2,R+1,R+3,R+2)}C.setAttribute("position",M),C.setAttribute("aE",T),C.setIndex(y);let m=new lt(C,new ct({vertexShader:G_,fragmentShader:W_,uniforms:e,...xh}));m.frustumCulled=!1,m.renderOrder=4.3;let x=Array.from({length:El},()=>[]);function I(E,L){let R=0;E.forEach((A,U)=>{let D=x[U],O=D[1];(!O||Math.hypot(A.x-O.x,A.z-O.z)>X_)&&(O&&Math.hypot(A.x-O.x,A.z-O.z)>2.5&&(D.length=0),D.unshift({x:A.x,y:A.y,z:A.z,a:0}),D.length>Ks&&D.pop()),D[0].x=A.x,D[0].y=A.y,D[0].z=A.z,D[0].a=L[U];for(let F=0;F<Ks;F++,R++){let G=D[Math.min(F,D.length-1)],V=D[Math.min(F+1,D.length-1)],Y=D[Math.max(0,Math.min(F,D.length-1)-1)],re=Y.x-V.x,le=Y.z-V.z,me=Math.hypot(re,le)||1,H=.03;re*=H/me,le*=H/me;let ae=F<D.length?G.a*Math.min(1,(D.length-1-F)/12):0;M.array.set([G.x-le,G.y+.012,G.z+re,G.x+le,G.y+.012,G.z-re],R*6),T.array.set([-1,ae,1,ae],R*4)}}),M.needsUpdate=T.needsUpdate=!0}return{overlay:t,tracks:m,roll:I,emit:g,update:w,clear(){for(let E of _)E.l=0;for(let E of x)E.length=0}}}var Gt=(i,e,t)=>new k(i,e,t),zi=Math.PI/180;var ta=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),yh=(i,e=0,t=0)=>new ot().setFromEuler(new ln(e*zi,i*zi,t*zi,"YXZ")),_h=(i,e=0,t=0)=>new ot().setFromAxisAngle(Gt(0,0,1),-t*zi).multiply(yh(i,e,0)),Rt=21.8,Ef={ride:{hip:[-9,74,0],P:[104,12,0],C:[128,24,0],H:[168,4,0],fL:[-3,Rt,-25,128,0],fR:[-5,Rt,23,96,0],k:[-34,24],hL:[2,-30,-50],hR:[16,-30,46],e:[5,-10],c:.35},stand:{hip:[-1,86,4],P:[158,4,0],C:[168,8,0],H:[180,2,0],fL:[-3,Rt,-20,160,0],fR:[22,10.2,14,160,0],k:[-17,-5],hL:[-27,-44,-8],hR:[27,-45,-4],e:[18,-30],c:.45},tuck:{hip:[-3,62,16],P:[158,62,0],C:[170,84,0],H:[180,34,0],fL:[-1,Rt,-20,150,0],fR:[1,Rt+6,14,158,34],k:[-15,-6],hL:[-8,5,38],hR:[9,8,40],e:[83,-85],c:.5},carveR:{hip:[18,70,0],P:[108,10,26],C:[132,14,30],H:[172,4,12],fL:[-3,Rt,-25,126,0],fR:[-5,Rt,23,96,0],k:[-23,33],hL:[-34,22,-34],hR:[34,-26,26],e:[-50,-30],c:.25},carveL:{hip:[-36,64,2],P:[106,26,-22],C:[132,34,-20],H:[170,6,-8],fL:[-3,Rt,-25,126,0],fR:[-5,Rt,23,96,0],k:[-41,23],hL:[10,-22,-52],hR:[42,-2,34],e:[0,-10],c:.25},lowR:{hip:[34,50,4],P:[112,26,40],C:[140,34,44],H:[174,0,14],fL:[-3,Rt,-26,124,0],fR:[-5,Rt,24,94,0],k:[-45,45],hL:[-44,26,-16],hR:[96,9,6,"w"],e:[-70,-46],c:.1},lowL:{hip:[-50,42,6],P:[118,34,-34],C:[146,46,-36],H:[172,2,-10],fL:[-3,Rt,-26,124,0],fR:[-5,Rt,24,94,0],k:[-18,40],hL:[-104,9,-4,"w"],hR:[42,12,18],e:[-10,0],c:.1},slide:{hip:[-24,44,18],P:[150,40,-14],C:[172,50,-16],H:[178,4,-4],fL:[27,Rt,-8,168,0],fR:[-18,Rt,4,176,0],k:[33,-45],hL:[-88,8,14,"w"],hR:[54,4,-10],e:[18,-30],c:.08,board:[62,6]},push0:{hip:[1,78,-6],P:[172,20,2],C:[176,26,0],H:[180,6,0],fL:[-2,Rt,-20,172,0],fR:[21,12,-30,176,-8],k:[-8,1],hL:[-26,-34,-26],hR:[30,-34,16],e:[17,-40],c:.5},push1:{hip:[3,74,-4],P:[174,24,3],C:[174,28,0],H:[180,6,0],fL:[-2,Rt,-20,172,0],fR:[22,10.2,6,176,4],k:[-7,6],hL:[-28,-38,-8],hR:[30,-38,-8],e:[20,-30],c:.5},push2:{hip:[1,75,-8],P:[178,32,2],C:[170,36,0],H:[180,8,0],fL:[-2,Rt,-20,172,0],fR:[21,20,52,176,48],k:[-1,15],hL:[-28,-30,20],hR:[26,-30,-30],e:[32,-21],c:.5},push3:{hip:[0,77,-8],P:[178,28,0],C:[173,32,0],H:[180,8,0],fL:[-2,Rt,-20,172,0],fR:[19,38,40,176,62],k:[-2,27],hL:[-28,-34,4],hR:[27,-34,-16],e:[23,-26],c:.5},half:{hip:[-6,68,8],P:[132,36,0],C:[150,54,0],H:[176,18,0],fL:[-2,Rt,-22,140,0],fR:[-2,Rt+2.4,19,126,13],k:[-24,12],hL:[-36,-9,20],hR:[36,-7,30],e:[75,-85],c:.42},tuckR:{hip:[12,59,15],P:[154,60,13],C:[168,81,18],H:[180,34,8],fL:[-1,Rt,-20,150,0],fR:[1,Rt+6,14,158,34],k:[-17,-8],hL:[-6,8,38],hR:[10,6,40],e:[94,-78],c:.5},tuckL:{hip:[-19,57,15],P:[160,62,-13],C:[172,82,-18],H:[180,34,-8],fL:[-1,Rt,-20,150,0],fR:[1,Rt+6,14,158,34],k:[-20,-12],hL:[-10,4,38],hR:[7,11,40],e:[77,-96],c:.5},fall0:{hip:[10,62,-34],P:[160,58,14],C:[178,66,10],H:[180,10,0],fL:[-14,44,10,160,50],fR:[26,40,24,176,60],k:[-22,42],hL:[-34,-6,-56],hR:[34,-10,-54],e:[1,-14],c:.05},fall1:{hip:[14,20,-40],P:[205,84,30],C:[196,86,24],H:[186,40,10],fL:[-12,26,34,170,70],fR:[34,15,42,196,76],k:[-40,60],hL:[-30,9,-104,"w"],hR:[52,9,-84,"w"],e:[40,-10],c:.1}},Jn=Object.keys(Ef);var Tl=Jn.map(i=>{let e=Ef[i],t=e.board||[0,0];return{hip:Gt(...e.hip),P:_h(...e.P),C:_h(...e.C),H:_h(...e.H),fL:Gt(...e.fL),fR:Gt(...e.fR),qL:yh(e.fL[3],e.fL[4]),qR:yh(e.fR[3],e.fR[4]),k:e.k,e:e.e,r:e.r||[0,0],hL:Gt(...e.hL),hR:Gt(...e.hR),wL:e.hL[3]==="w"?1:0,wR:e.hR[3]==="w"?1:0,c:e.c,by:t[0],br:t[1]}});function q_(i,e){let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=new k().crossVectors(n,t);return new Je().makeBasis(t,s,n)}function Tf(i){let e=i.map(D=>Gt(D.w[12],D.w[13],D.w[14])),t=i.map(D=>D.p),n=Object.fromEntries(i.map((D,O)=>[D.n.replace("Bip01_",""),O])),s=i.length,r=i.map(()=>new ot),a=i.map(()=>Gt(0,0,0)),l=new Array(s).fill(!1),o=D=>n[D],c=new Je,h=[];{let D=new Set,O=F=>{D.has(F)||(t[F]>=0&&O(t[F]),D.add(F),h.push(F))};for(let F=0;F<s;F++)O(F)}let u=D=>{let O=t[D];a[D].copy(e[D]).sub(e[O]).applyQuaternion(r[O]).add(a[O])};function d(D,O,F,G,V,Y,re,le){let me=o(D),H=o(O),ae=o(F),J=r[o(G)];u(me);let ne=e[H].clone().sub(e[me]),te=e[ae].clone().sub(e[H]),ge=ne.length(),qe=te.length(),be=V.clone().sub(a[me]),Ne=Math.max(Math.min(le||be.length(),(ge+qe)*.996),Math.abs(ge-qe)+1);be.normalize();let Ue=(ge*ge+Ne*Ne-qe*qe)/(2*ge*Ne),Q=ge*Math.sqrt(Math.max(0,1-Ue*Ue)),fe=e[ae].clone().sub(e[me]).normalize(),he=Y.clone().addScaledVector(fe,-Y.dot(fe)).normalize().applyQuaternion(f.setFromUnitVectors(fe,_.copy(be).applyQuaternion(v.copy(J).invert()))).applyQuaternion(J).applyAxisAngle(be,re*zi),ve=he.clone().cross(be),ce=a[me].clone().addScaledVector(be,Ue*ge).addScaledVector(he,Q),Oe=a[me].clone().addScaledVector(be,Ne),Re=(He,et,We)=>{let B=et.normalize();c.makeBasis(B,ve,new k().crossVectors(B,ve)).multiply(q_(We,Y).transpose()),r[He].setFromRotationMatrix(c),l[He]=!0};Re(me,ce.clone().sub(a[me]),ne),u(H),Re(H,Oe.sub(ce),te),u(ae)}let f=new ot,v=new ot,_=Gt(0,0,0),p=Gt(0,0,0),g=[0,0],w=[0,0],C=[0,0],M=new ot,T=new ot,y=Gt(0,0,1),m=Gt(0,-.25,-1),x={by:0,br:0},I={hip:Gt(),hL:Gt(),hR:Gt(),fL:Gt(),fR:Gt(),P:new ot,C:new ot,H:new ot,qL:new ot,qR:new ot};function E(D,O){let F=0;for(let J of["hip","hL","hR","fL","fR"])I[J].set(0,0,0);g.fill(0),w.fill(0),C.fill(0);let G=0,V=0,Y=0,re=0,le=0,me=(J,ne,te)=>{F===0?J.copy(ne):J.slerp(ne,te/(F+te))};for(let J=0;J<Tl.length;J++){let ne=D[J];if(ne<1e-4)continue;let te=Tl[J];for(let ge of["hip","fL","fR"])I[ge].addScaledVector(te[ge],ne);for(let ge=0;ge<2;ge++)g[ge]+=te.k[ge]*ne,w[ge]+=te.e[ge]*ne,C[ge]+=te.r[ge]*ne;me(I.P,te.P,ne),me(I.C,te.C,ne),me(I.H,te.H,ne),me(I.qL,te.qL,ne),me(I.qR,te.qR,ne),F+=ne,G+=te.c*ne,V+=te.wL*ne,Y+=te.wR*ne,re+=te.by*ne,le+=te.br*ne}l.fill(!1),x.by=re,x.br=le,M.copy(I.H),O&&(I.hip.add(O.hip),I.P.premultiply(O.P),I.C.premultiply(O.C),I.H.premultiply(O.H),M.premultiply(O.C));let H=o("Pelvis");a[H].copy(I.hip),r[H].copy(I.P),l[H]=!0,["Spine","Spine1","Spine2"].forEach((J,ne)=>{let te=o(J);u(te),r[te].copy(I.P).slerp(I.C,[.3,.7,1][ne]),l[te]=!0});{let J=o("Neck");u(J),r[J].copy(I.C).slerp(I.H,.5),l[J]=!0;let ne=o("Head");u(ne),r[ne].copy(I.H),l[ne]=!0}d("L_Thigh","L_Calf","L_Foot","Pelvis",I.fL,y,g[0]),d("R_Thigh","R_Calf","R_Foot","Pelvis",I.fR,y,g[1]);for(let[J,ne]of[["L_Foot",I.qL],["R_Foot",I.qR]]){let te=o(J);u(te),r[te].copy(ne),l[te]=!0}let ae=a[o("Spine2")];for(let J=0;J<Tl.length;J++){let ne=D[J];if(ne<1e-4)continue;let te=Tl[J];for(let[ge,qe,be]of[[I.hL,te.hL,te.wL],[I.hR,te.hR,te.wR]])p.copy(qe),be||(O&&p.applyQuaternion(O.C),p.add(ae)),ge.addScaledVector(p,ne)}for(let[J,ne,te,ge,qe]of[["L",I.hL,w[0],1,C[0]],["R",I.hR,w[1],-1,C[1]]]){let be=o(J+"_UpperArm"),Ne=o(J+"_Clavicle"),Ue=ve=>{let ce=a[o("Spine2")].clone().add(e[be].clone().sub(e[o("Spine2")]).applyQuaternion(I.C)),Oe=ve.clone().sub(ce).normalize(),Re=Gt(ge,0,0).applyQuaternion(I.C),He=new k().crossVectors(Re,Gt(0,1,0).applyQuaternion(I.C)).normalize();r[Ne].copy(I.C).premultiply(new ot().setFromAxisAngle(He,(Oe.y*14+4)*zi)),u(be)};a[Ne].copy(e[Ne]).sub(e[t[Ne]]).applyQuaternion(T.copy(I.C).slerp(M,.5)).add(a[t[Ne]]),l[Ne]=!0,Ue(ne);let Q=ne.distanceTo(a[be]);O&&Ue(ne.add(ge>0?O.hL:O.hR)),d(J+"_UpperArm",J+"_Forearm",J+"_Hand",J+"_Clavicle",ne,m,te,Q);let fe=o(J+"_Forearm"),he=o(J+"_Hand");u(he),r[he].copy(r[fe]).multiply(f.setFromAxisAngle(_.copy(e[he]).sub(e[fe]).normalize(),qe*zi)),l[he]=!0}for(let J of h){if(l[J]||t[J]<0)continue;u(J);let ne=/^Bip01_([LR])_Finger(\d)(\d?)$/.exec(i[J].n);if(r[J].copy(r[t[J]]),ne){let te=ne[1]==="L",ge=+ne[2],qe=ne[3]===""?0:+ne[3];if(ge>0){let be=e[o(ne[1]+"_Finger"+ge+"1")].clone().sub(e[o(ne[1]+"_Finger"+ge)]).normalize(),Ne=e[o(ne[1]+"_Finger4")].clone().sub(e[o(ne[1]+"_Finger1")]).normalize(),Ue=Ne.addScaledVector(be,-Ne.dot(be)).normalize(),Q=(G*(qe===0?62:qe===1?78:48)+(ge-2.5)*3*G)*zi*(te?1:-1);r[J].multiply(new ot().setFromAxisAngle(Ue,Q))}}}return x.wl=V,x.wr=Y,x}let L=Gt(1,1,1),R=new Je,A=new Je;return{solve:E,mats:D=>{for(let O=0;O<s;O++)R.makeTranslation(-e[O].x,-e[O].y,-e[O].z),A.compose(a[O],r[O],L).multiply(R),A.toArray(D,O*16);return D},X:a,Q:r,rest:e,id:n,par:t,N:s,out:x}}var Fn=Object.fromEntries(Jn.map((i,e)=>[i,e]));function Af(i,e){e.fill(0);let t=i.fall,n=1;if(t>0){let p=ta(0,.11,t),g=ta(.1,.3,t);e[Fn.fall0]=p*(1-g),e[Fn.fall1]=p*g,n=1-p}let s=i.brake;e[Fn.slide]=n*s,n*=1-s;let r=i.push;if(r>0){let p=(i.ph%1+1)%1,g=[.05,.3,.56,.8,1.05],w=0,C=p<.05?p+1:p;for(;w<3&&C>=g[w+1];)w++;let M=ta(0,1,(C-g[w])/(g[w+1]-g[w]));e[Fn["push"+w]]+=n*r*(1-M),e[Fn["push"+(w+1)%4]]+=n*r*M,n*=1-r}e[Fn.stand]=n*i.stand,n*=1-i.stand;let a=Math.abs(i.lean),l=i.lean>0,o=ta(.03,.62,a),c=ta(.62,1.02,a+Math.abs(i.slip)*1.15),h=i.tuck,u=1-Math.abs(2*h-1),d=Math.max(0,2*h-1),f=Math.max(0,1-2*h),v=l?"carveR":"carveL",_=l?"tuckR":"tuckL";return e[Fn.half]=n*u*(1-o),e[Fn.tuck]=n*d*(1-o),e[Fn[_]]=n*o*(d+u*.5),e[Fn.ride]=n*f*(1-o),e[Fn[v]]=n*o*(f*(1-c)+u*.5),e[Fn[l?"lowR":"lowL"]]=n*o*f*c,e}var Rf=xt+`
attribute float aLap; varying vec3 vW,vP,vN; varying float vLap;
void main(){ vP=position; vN=normal; vLap=aLap; vec3 p=warpP(position); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,Cf=xt+ea+`
uniform sampler2D uRock,uPhoto; uniform vec4 uPC,uPQ; // photo cam pos+yaw ; hy f roll yLimit
uniform vec4 uPC2; uniform int uScene; varying vec3 vW,vP,vN; varying float vLap;
vec3 R(vec2 p){return texture(uRock,p).rgb;}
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
  gl_FragColor=vec4(col,1.); }`,Pf=xt+"attribute vec2 aSD; uniform float uH; varying vec2 vSD; varying vec3 vW; varying float vE; void main(){ vSD=aSD; vec3 p=position; p.y+=uH; p=warpP(p); vW=p; vE=smoothstep(17.,9.,abs(aSD.y)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",If=xt+Sl+`varying vec2 vSD; varying vec3 vW; varying float vE; uniform float uH; void main(){ float D=length(vW-uCam); float g=abs(dot(normalize(cross(dFdx(vW),dFdy(vW))),(vW-uCam)/D)); // seen edge-on a layer would show as a line
 float a=drift(vSD+vec2(uH*3.,uH*7.),uH)*uAtm.z*vE*exp(-uH*5.2)*.42*smoothstep(1.5,7.,D)*smoothstep(190.,90.,D)*smoothstep(.003,.030,g); vec3 c=uNearSnow*1.12+.03; gl_FragColor=vec4(atmos(c,vW,D),a); }`,Lf="precision highp isampler2DArray;"+xt+`
in float aMat; in vec4 aSI,aSW; uniform isampler2DArray tD,tF; uniform sampler2DArray tS; uniform sampler2D tB; uniform int uK[8]; uniform float uWk[8]; uniform vec2 uFl; uniform int uNG; uniform float uDS;
out vec2 vUv; out vec3 vN,vW,vL; out vec2 vSG; flat out float vM;
vec3 octD(vec2 e){ vec3 v=vec3(e,1.-abs(e.x)-abs(e.y)); if(v.z<0.) v.xy=(1.-abs(v.yx))*vec2(v.x>=0.?1.:-1.,v.y>=0.?1.:-1.); return normalize(v); }
vec3 qr(vec4 q,vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
void main(){ vUv=uv; vL=position; vM=aMat; int id=gl_VertexID; ivec2 c=ivec2(id&1023,id>>10); vec4 r0=vec4(0.),r1=vec4(0.),r2=vec4(0.),q=vec4(0.),qa=vec4(0.);
 for(int i=0;i<4;i++){ float w=aSW[i]; if(w<=0.) continue; int b=int(aSI[i]+.5); r0+=texelFetch(tB,ivec2(b,0),0)*w; r1+=texelFetch(tB,ivec2(b,1),0)*w; r2+=texelFetch(tB,ivec2(b,2),0)*w; vec4 k=texelFetch(tB,ivec2(b,3),0); if(i==0) qa=k; q+=k*w*(dot(k,qa)<0.?-1.:1.); } q=normalize(q);
 vec4 p=vec4(position,1.); vec3 P=vec3(dot(r0,p),dot(r1,p),dot(r2,p)); vec3 d=vec3(0.),n=vec3(0.); vec2 sg=vec2(0.);
 for(int i=0;i<8;i++){ float w=uWk[i]; if(w==0.) break; sg+=texelFetch(tS,ivec3(c,uK[i]),0).rg*w; if(id<uNG){ ivec4 t=texelFetch(tD,ivec3(c,uK[i]),0); d+=vec3(t.xyz)*uDS*w; n+=octD(vec2(float((t.w&255)-128),float(((t.w>>8)&255)-128))/127.)*w; } }
 if(id<uNG){ d+=vec3(texelFetch(tF,ivec3(c,0),0).xyz)*(uFl.x/60.)+vec3(texelFetch(tF,ivec3(c,1),0).xyz)*(uFl.y/60.); n=normalize(n)+vec3(texelFetch(tF,ivec3(c,2),0).xyz)*(uFl.x/90.)+vec3(texelFetch(tF,ivec3(c,3),0).xyz)*(uFl.y/90.); } else {
  n=normal; if(aMat>4.5&&aMat<5.5&&position.y<55.) d-=n*2.2*(1.-smoothstep(.02,.14,sg.x+sg.y)); } // socks: whatever the trousers cover draws in, or it would show through between two poses
 P+=qr(q,d); vSG=max(sg,0.); vN=mat3(modelMatrix)*qr(q,n); vec4 w=modelMatrix*vec4(P,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,Df=xt+`in vec2 vUv; in vec3 vN,vW,vL; in vec2 vSG; flat in float vM; out vec4 oC; uniform sampler2D aA,aN,bA,bN; uniform vec3 uGc; uniform float uSnowy;
void main(){
 // where two blended poses make cloth layers cross, the inner side and the covered parts step back a little, so no holes show
 float zv=1./gl_FragCoord.w, push=vM<2.5?(gl_FrontFacing?0.:.055)+(1.-smoothstep(.02,.20,vSG.x+vSG.y))*.022:0.; gl_FragDepth=gl_FragCoord.z+.12*(1./zv-1./(zv+push));
 vec3 n=normalize(vN); float bk=gl_FrontFacing?1.:-1.; n*=bk; bool A=vM<2.5; vec3 al=lin(A?texture(aA,vUv).rgb:texture(bA,vUv).rgb), nm=A?texture(aN,vUv).rgb:texture(bN,vUv).rgb; float ro=nm.b; al*=vM<1.5?vec3(1.0,.70,.70):(vM<2.5?vec3(1.32,1.34,1.38):(vM>3.5&&vM<4.5?vec3(1.35):(vM>5.5&&vM<6.5?vec3(1.15):vec3(1.)))); vec2 m=(nm.rg*2.-1.)*(A?1.15:1.); vec3 ng=n;
 vec3 dp1=dFdx(vW),dp2=dFdy(vW); vec2 du1=dFdx(vUv),du2=dFdy(vUv); vec3 p2=cross(dp2,n),p1=cross(n,dp1); vec3 T=p2*du1.x+p1*du2.x,B=p2*du1.y+p1*du2.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20)); n=normalize(T*iv*m.x-B*iv*m.y+n*sqrt(max(.05,1.-dot(m,m))));
 vec3 V=normalize(uCam-vW); if(dot(n,V)<.02) n=normalize(n+V*(.02-dot(n,V)));
 float S=vSG.x,G=vSG.y; { float t=S+G, k=vM>5.5?min(1.6,1.25+.0*t):pow(t,.55)*1.02; S*=k; G*=k; if(vM>5.5){ S=S*1.2+.04; G=G*1.25+.07; } if(vM>8.5) G+=.05; } if(bk<0.){ S*=.30; G*=.45; } float occ=sat(1.-S-G);
 // light: overcast dome + snow bounce, both already traced per vertex for this pose; the normal map only redistributes it
 vec3 sky=lin(mix(uSkyLow,uSkyTop,.45)), gr=uGc; float up=n.y-ng.y; float s=S*max(.0,1.+up*1.05), g=G*max(.0,1.-up*.95); float key=pow(sat(dot(n,normalize(uSun+vec3(-.55,-.15,.25)))*.66+.34),2.);
 vec3 L=sky*s*.92+gr*g*.66+lin(uLit)*key*.74*smoothstep(.02,.50,S); vec3 bounce=mix(sky,gr,.5)*occ*.55; vec3 c=al*(L+bounce*(al*1.6+.05));
 // reflections: glossy shell fabric, wheels, trucks; soft fuzz on wool and denim
 float metal=(vM>7.5&&vM<8.5)?1.:0.; float nv=mix(sat(dot(ng,V)),sat(dot(n,V)),vM<2.5?.15:.6); vec3 r=reflect(-V,n); float rs=mix(.18,.75,ro); vec3 env=mix(gr*.62,sky*.95,smoothstep(-rs,rs,r.y+.05)); env+=lin(uLit)*pow(sat(dot(r,uSun)),mix(26.,3.,ro))*.35; float F=.035+.7*pow(1.-nv,5.)*(1.-ro*.85)*.8; float so=sat((S+G)*1.35-.12); so*=so*(1.-.75*smoothstep(.18,.55,length(m))); c+=env*so*mix(vec3(F*(1.25-ro*.75)*(vM<1.5?1.55:1.)),al*1.35,metal); c*=1.-metal*.45;
 float fz=(vM<2.5&&vM>1.5)?.10:((vM>3.5&&vM<5.5)?.12:.03); c+=mix(gr,sky,.5)*(al*.6+.02)*pow(1.-nv,2.5)*fz*4.*(S+G);
 // a few flakes that settled on hood, shoulders and cap
 float up2=smoothstep(.70,.98,ng.y)*smoothstep(.34,.52,S); vec3 q=vL*.55; float f1=N2(q.xz*.021+q.y*.013).b, f2=N2(q.xz*.36+q.yx*.29).g, f3=N2(q.zx*.93+q.yz*.61).r; float sn=smoothstep(.60,.86,f1*.34+f2*.36+f3*.36+uSnowy*.08)*up2*uSnowy*step(vM,4.5)*step(.5,abs(vM-3.)); c=mix(c,(sky*S*1.2+gr*G)*.80,sn*.55);
 c=pow(max(c,0.),vec3(1./2.2)); oC=vec4(atmos(c,vW,0.),1.); }`,Nf=xt+"out vec2 vU; void main(){ vU=vec2(position.x,position.z)*.5+.5; vec4 w=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }",Ff="precision highp float; precision highp sampler2DArray; in vec2 vU; out vec4 oC; uniform sampler2DArray tG; uniform int uK[8]; uniform float uWk[8]; void main(){ float g=0.; for(int i=0;i<8;i++) if(uWk[i]!=0.) g+=texture(tG,vec3(vU,float(uK[i]))).r*uWk[i]; float e=max(abs(vU.x-.5),abs(vU.y-.5))*2.; float a=(1.-pow(clamp(g,0.,1.),.85))*smoothstep(1.,.72,e); oC=vec4(vec3(.012,.016,.024)*a,a); }",Uf=xt+"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Of=xt+"varying vec3 vW; void main(){ float D=length(vW-uCam); float a=.45*exp(-D*uAtm.y*.09)*smoothstep(420.,120.,D); gl_FragColor=vec4(.50,.56,.63,a); }",Bf=xt+"varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uTime*5.+uv.x*9.)*.07*(1.-abs(uv.x*2.-1.)); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",zf=xt+"varying vec2 vUv; varying vec3 vW; uniform sampler2D uFl; void main(){ vec3 c=texture(uFl,vUv).rgb*(.86+.10*sin(uTime*5.+vUv.x*9.+.8)); gl_FragColor=vec4(atmos(c*mix(vec3(1.),uCloud*1.1,.4),vW,length(vW-uCam)),1.); }";var ki=(i=0,e=0,t=0)=>new k(i,e,t),Mi=Math.PI/180,Al=8,Z_={int8:Int8Array,uint8:Uint8Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array};async function J_(i){let e=new Uint8Array(await new Response(new Blob([await Zs("sk.gz")]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t={},n=0;for(let[s,[r,a]]of Object.entries(i)){let l=Z_[r],o=l.BYTES_PER_ELEMENT,c=a[0],h=a.slice(1).reduce((d,f)=>d*f,1),u=new l(c*h);for(let d=0;d<h;d++){let f=0;for(let v=0;v<c;v++){let _=0;for(let p=0;p<o;p++)_|=e[n+(d*o+p)*c+v]<<8*p;f=f+_|0,u[v*h+d]=f}}n+=c*h*o,t[s]=u}return t}function Mh(i,e,t){let n=t.length;t.forEach((s,r)=>{if(!s.includes("+"))return;let[a,l]=s.split("+").map(o=>t.indexOf(o));for(let o=0;o<i.length;o+=n*e)for(let c=0;c<e;c++)i[o+r*e+c]+=i[o+a*e+c]+i[o+l*e+c]>>1})}function K_(i,e){let t=new Float32Array(e*3);for(let n=0;n<e;n++){let s=i[n*2]/127,r=i[n*2+1]/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let o=(1-Math.abs(r))*(s>=0?1:-1),c=(1-Math.abs(s))*(r>=0?1:-1);s=o,r=c}let l=Math.hypot(s,r,a);t.set([s/l,r/l,a/l],n*3)}return t}function Rl(i,e,t,n,s){let r=new mi(i,e,t,n);return Object.assign(r,{minFilter:St,magFilter:St,generateMipmaps:!1,unpackAlignment:1},s),r.needsUpdate=!0,r}async function kf(i,e){let t=await yl("sk.json"),n=await J_(t.parts),s=t.n,r=t.ng,a=t.keys.length;Mh(n.d,3,t.keys),Mh(n.dn,2,t.keys),Mh(n.sg,2,t.keys);let l=new gt,o=(we,Le,oe,Qe)=>l.setAttribute(we,new mt(Le,oe,Qe));o("position",Float32Array.from(n.pos,we=>we/150),3),o("normal",K_(n.nor,s),3),o("uv",n.uv,2,!0),o("aMat",Float32Array.from(n.mat),1),o("aSI",Float32Array.from(n.si),4),o("aSW",n.sw,4,!0),l.setIndex(new mt(n.idx,1));let c=1024,h=Math.ceil(r/c),u=Math.ceil(s/c),d=new Int16Array(c*h*a*4),f=new Uint8Array(c*u*a*2),v=new Int8Array(c*h*4*4);for(let we=0;we<a;we++){for(let Le=0,oe=we*c*h*4;Le<r;Le++,oe+=4){let Qe=Le*a+we;d[oe]=n.d[Qe*3],d[oe+1]=n.d[Qe*3+1],d[oe+2]=n.d[Qe*3+2],d[oe+3]=n.dn[Qe*2]+128|n.dn[Qe*2+1]+128<<8}for(let Le=0,oe=we*c*u*2;Le<s;Le++,oe+=2){let Qe=Le*a+we;f[oe]=n.sg[Qe*2],f[oe+1]=n.sg[Qe*2+1]}}for(let we=0;we<4;we++)for(let Le=0;Le<r;Le++)for(let oe=0;oe<3;oe++)v[(we*c*h+Le)*4+oe]=n.fl[Le*12+we*3+oe];let _=Rl(d,c,h,a,{format:os,type:Hr,internalFormat:"RGBA16I"}),p=Rl(f,c,u,a,{format:Cn,type:jt}),g=Rl(v,c,h,4,{format:os,type:kr,internalFormat:"RGBA8I"}),w=Rl(n.ga,t.gn,t.gn,a,{format:Ui,type:jt,minFilter:Mt,magFilter:Mt}),C=t.bones,M=new Float32Array(C*4*4),T=new Dn(M,C,4,gn,Bt),[y,m,x,I]=await Promise.all(["A_alb.jpg","A_nor.jpg","B_alb.jpg","B_nor.jpg"].map(we=>i(we))),E={value:new Int32Array(Al)},L={value:new Float32Array(Al)},R={value:new Se},A=we=>({value:we}),U=new ct({glslVersion:Yn,vertexShader:Lf,fragmentShader:Df,side:Ot,uniforms:{...e,tD:A(_),tS:A(p),tF:A(g),tB:A(T),uK:E,uWk:L,uFl:R,uNG:A(r),uDS:A(t.ds),aA:A(y),aN:A(m),bA:A(x),bN:A(I),uGc:A(ki(.3,.33,.38)),uSnowy:A(.5)}}),D=new lt(l,U),O=new Qt;D.frustumCulled=!1,D.matrixAutoUpdate=O.matrixAutoUpdate=!1,O.add(D);let F=new lt(new vi(2,2).rotateX(-Math.PI/2),new ct({glslVersion:Yn,vertexShader:Nf,fragmentShader:Ff,uniforms:{...e,tG:A(w),uK:E,uWk:L},transparent:!0,depthWrite:!1,depthTest:!1,blending:Hs,blendSrc:Vs,blendDst:rs}));F.matrixAutoUpdate=!1,F.renderOrder=4.5,F.frustumCulled=!1;let G=Tf(t.names.map((we,Le)=>({n:we,p:t.parent[Le],w:[1,0,0,0,0,1,0,0,0,0,1,0,...t.rest[Le],1]}))),V=Jn.map(we=>t.keys.indexOf(we)),Y=["tuck","tuckL","tuckR"].map(we=>Jn.indexOf(we)),re=t.keys.flatMap((we,Le)=>we.includes("+")?[[...we.split("+").map(oe=>Jn.indexOf(oe)),Le]]:[]),le=new Float32Array(Jn.length),me=new Float32Array(Jn.length),H=new Float32Array(a),ae=!0,J=0,ne=0,te=0,ge=0,qe={hip:ki(),P:new ot,C:new ot,H:new ot,hL:ki(),hR:ki()},be=new ln(0,0,0,"YXZ"),Ne=new Je,Ue=new Je,Q=new Je,fe=new Je,he=new ot,ve=ki(),ce=ki(1,1,1),Oe=ki(),Re=[["Pelvis",.36],["Spine2",.38],["Head",.38],["L_Hand",.26],["R_Hand",.26],["L_Forearm",.2],["R_Forearm",.2],["L_Calf",.22],["R_Calf",.22],["L_Foot",.28],["R_Foot",.28]].map(([we,Le])=>[G.id[we],Le]),He=Array.from({length:Re.length+4},()=>new ut),et=t.wheels.map(()=>ki()),We=(we,Le,oe,Qe)=>Math.sin(we*Le+Qe)*.6+Math.sin(we*oe+Qe*1.7)*.4;function B(we,Le,oe){let Qe=Le.elements;for(let ke=0;ke<3;ke++)M.set([Qe[ke],Qe[4+ke],Qe[8+ke],Qe[12+ke]],(ke*C+we)*4);M.set([oe.x,oe.y,oe.z,oe.w],(3*C+we)*4)}function Dt(we,Le,oe){let Qe=Math.min(.05,Math.max(0,Le.t-J)),ke=ae||Le.snap,Fe=Le.t,P=Math.min(1,Le.speed/17),S=1-Math.min(1,Le.fall*8);if(J=Le.t,te+=((Le.lean-ne)*95-te*13.5)*Qe,ne+=te*Qe,ke&&(ne=Le.lean,te=0),Af(Le.fall>0?Le:{...Le,lean:Math.max(-1.1,Math.min(1.1,ne))},le),Le.force){le.fill(0);for(let[K,N]of Object.entries(Le.force))le[Jn.indexOf(K)]=N}let W=0;for(let K=0;K<le.length;K++){let N=Le.fall>0?26:Jn[K].startsWith("push")?30:11;me[K]=ke?le[K]:me[K]+(le[K]-me[K])*Math.min(1,Qe*N),me[K]<.002&&(me[K]=0),W+=me[K]}for(let K=0;K<me.length;K++)me[K]/=W;ae=!1,ge+=((Le.look||0)-ge)*Math.min(1,Qe*5);let ue=Le.vib*(Math.sin(Fe*58)*.22+Math.sin(Fe*31+1)*.3+Math.sin(Fe*11.3)*.5);qe.hip.set(We(Fe,1.7,3.9,0)*1.1*P,(We(Fe,1.35,2.9,2)+ue)*S,We(Fe,1.1,2.3,4)*1.2*P),qe.P.setFromEuler(be.set(We(Fe,1.5,3.3,1)*1.2*Mi,0,We(Fe,1.9,4.1,3)*1.4*P*Mi)),qe.C.setFromEuler(be.set((We(Fe,1.4,3.1,5)*1.5+ue*.5)*Mi,We(Fe,.9,2.1,1)*2.2*Mi,We(Fe,1.6,3.7,6)*1.8*P*Mi)),qe.H.setFromEuler(be.set(We(Fe,.8,1.9,2)*1.6*Mi,(We(Fe,.5,1.3,8)*3-ge*13)*Mi*S,0));let ie=1-.8*Y.reduce((K,N)=>K+me[N],0);qe.hL.set(We(Fe,2.1,4.7,1)*2.4,We(Fe,1.8,5.1,2)*3*(.4+P)+ue,We(Fe,1.3,3.8,3)*2.2).multiplyScalar(ie),qe.hR.set(We(Fe,1.9,4.3,7)*2.4,We(Fe,2.2,4.9,5)*3*(.4+P)+ue,We(Fe,1.5,3.4,9)*2.2).multiplyScalar(ie);let _e=G.solve(me,qe);for(let K=0;K<G.N;K++)Ne.makeTranslation(-G.rest[K].x,-G.rest[K].y,-G.rest[K].z),Ue.compose(G.X[K],G.Q[K],ce).multiply(Ne),B(K,Ue,G.Q[K]);Ne.makeRotationFromEuler(be.set(0,-_e.by*Mi,-_e.br*Mi)),fe.copy(we).invert().multiply(oe).multiply(Ne),fe.decompose(ve,he,Oe),B(G.N,fe,he),t.wheels.forEach((K,N)=>{Ne.makeTranslation(K[0],K[1],K[2]).multiply(Ue.makeRotationX(Le.roll)).multiply(Q.makeTranslation(-K[0],-K[1],-K[2])),Ue.multiplyMatrices(fe,Ne),Ue.decompose(ve,he,Oe),B(G.N+1+N,Ue,he)}),T.needsUpdate=!0,H.fill(0);for(let K=0;K<me.length;K++)H[V[K]]=me[K];for(let[K,N,$]of re){let de=4*me[K]*me[N];de&&(H[$]+=de,H[V[K]]-=de/2,H[V[N]]-=de/2)}let ye=[...H].map((K,N)=>[K,N]).filter(K=>Math.abs(K[0])>.004).sort((K,N)=>Math.abs(N[0])-Math.abs(K[0])).slice(0,Al),j=ye.reduce((K,N)=>K+N[0],0);for(let K=0;K<Al;K++)E.value[K]=ye[K]?ye[K][1]:0,L.value[K]=ye[K]?ye[K][0]/j:0;let ee=(.1+.62*P*P)*S+(Le.gust||0)*.3,Me=.45*We(Fe,6.1,9.7,2);R.value.set(ee*(We(Fe,23,37,0)*.6+Me),ee*(We(Fe,27,33,3)*.6-Me)),O.matrix.copy(we),O.matrixWorldNeedsUpdate=!0,Re.forEach(([K,N],$)=>{ve.copy(G.X[K]).applyMatrix4(we),He[$].set(ve.x,ve.y,ve.z,N)}),Ne.copy(we).multiply(fe),t.wheels.forEach((K,N)=>et[N].set(K[0],0,K[2]).applyMatrix4(Ne));for(let K=0;K<4;K++)ve.set(K&1?14:-14,8,K&2?52:-52).applyMatrix4(Ne),He[Re.length+K].set(ve.x,ve.y,ve.z,.16)}return{group:O,mesh:D,shadow:F,update:Dt,balls:He,wheels:et,weights:()=>Object.fromEntries(Jn.map((we,Le)=>[we,+me[Le].toFixed(2)]).filter(we=>we[1])),meta:t}}var $_=[.66,.69,.72,1],na=[.6,.635,.665,1],Hf=[.4,.43,.46,1],Pl=[.93,.17,.15,0],ps=[.98,.98,.98,0],Vf=[.43,.39,.37,2],Q_=[.4,.4,.41,5],Sh=[.29,.32,.35,0],Gf=[.09,.1,.12,0],j_=xt+`
attribute vec4 color; varying vec4 vC; varying vec3 vW, vN, vO;
void main() {
  vC = color; vO = position; vec4 w = vec4(position, 1.); mat3 m = mat3(modelMatrix);
  #ifdef USE_INSTANCING
    w = instanceMatrix * w; m = m * mat3(instanceMatrix);
  #endif
  vN = m * normal; w = modelMatrix * w; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,ey=xt+`
varying vec4 vC; varying vec3 vW, vN, vO;
void main() {
  vec3 N = normalize(vN), V = uCam - vW; float D = length(V), k = vC.a; V /= D; vec3 sun = lin(uNearSnow) * 1.07;
  if (k > 3.5 && k < 4.5) { gl_FragColor = vec4(atmos(vC.rgb, vW, D), 1.); return; }
  vec2 q = vec2(vW.x * 1.3 + vW.z * 1.1, vW.y); float n1 = N2(q * vec2(.9, .11)).r, n2 = N2(q * vec2(2.7, .9) + .3).g, n3 = N2(q * vec2(6.1, 5.3) + .7).b; vec3 al = lin(vC.rgb);
  if (k > .5 && k < 1.5) al *= .80 + .26 * n1 + .22 * (n3 - .5);                 // zinc: long stains, fine crystals
  else if (k > 1.5 && k < 2.5) al *= .55 + .95 * N2(q * vec2(4.3, .06)).g;        // weathered grain
  else if (k > 4.5) al *= (.72 + .5 * n1) * mix(1., smoothstep(.0, .22, abs(fract(vO.y * 5.) - .5)), smoothstep(90., 25., D)); // boards
  vec3 c = al * domeLight(N, .9) * sun * 1.18;
  if (k > .5 && k < 1.5) { vec3 r = reflect(-V, N); c = mix(c, lin(textureLod(uPano, panoUV(normalize(vec3(r.x, max(r.y, .02), r.z))), 0.).rgb) * (.5 + .5 * n1), .16 + .5 * pow(1. - max(dot(N, V), 0.), 4.)); }
  // snow blown against the windward side, lying on top and splashed round the foot
  float wind = dot(N, vec3(-.985, .05, -.16)) + (n1 - .5) * .9 + (n2 - .5) * .8 + (n3 - .5) * .5 + uAtm.z * .22, s = smoothstep(.72, 1.02, wind) * (k > 4.5 ? 0. : k > 1.5 ? .35 : .92);
  s = max(s, smoothstep(.55, .82, N.y + (n3 - .5) * .3)); s = max(s, smoothstep(.42, .05, vO.y + (n2 - .5) * .5) * step(-.45, vO.y) * step(k, 4.5) * .9); if (k > 2.5 && k < 3.5) s = 1.;
  c = mix(c, sun * domeLight(N, .92) * (.94 + .12 * n3), s);
  gl_FragColor = vec4(atmos(dis(c), vW, D), 1.); }`,Cl=(i=0,e=0,t=0)=>new k(i,e,t),ty=i=>()=>(i=i*16807%2147483647)/2147483647,Il=(i,e)=>{let t=i.attributes.position.count,n=new Float32Array(t*4);for(let s=0;s<t;s++)n.set(e,s*4);return i.setAttribute("color",new mt(n,4)),i},un=(i,e,t,n,s,r=10)=>{let a=new Ns(e,i,t,r,1);return a.translate(0,n+t/2,0),Il(a,s)},vn=(i,e,t,n,s,r,a)=>{let l=new Pi(i,e,t);return l.translate(n,s,r),Il(l,a)},Wf=(i,e,t,n)=>{let s=new Ns(i,i,.012,18);return s.rotateX(Math.PI/2),s.translate(0,e,t),Il(s,n)};function ia(i){let e=0,t=0;for(let o of i)e+=o.attributes.position.count,t+=o.index?o.index.count:o.attributes.position.count;let n={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*4)},s=new Uint32Array(t),r=0,a=0;for(let o of i){let c=o.attributes.position.count;for(let h in n)n[h].set(o.attributes[h].array,r*(h==="color"?4:3));if(o.index)for(let h of o.index.array)s[a++]=h+r;else for(let h=0;h<c;h++)s[a++]=h+r;r+=c}let l=new gt;for(let o in n)l.setAttribute(o,new mt(n[o],o==="color"?4:3));return l.setIndex(new mt(s,1)),l}var qf=i=>new ct({vertexShader:j_,fragmentShader:ey,uniforms:{...i}}),ny=i=>ia([un(.112,.105,.06,-.02,na,16),un(.092,.082,4.62,-.4,$_,16),un(.082,.064,.1,4.22,na,16),un(.064,.048,3.9,4.3,na,14),vn(.1,.36,.05,i*.02,.98,.075,na),vn(.62,.045,.05,i*.3,8.15,0,na),vn(.5,.055,.21,i*.66,8.145,0,Hf),vn(.34,.05,.15,i*.6,8.19,0,Hf),vn(.4,.012,.16,i*.68,8.112,0,[.8,.82,.8,0]),un(.095,.095,.1,.55,ps,16)]),iy=()=>ia([un(.021,.021,.78,-.1,Pl,8),un(.0225,.0225,.07,.68,ps,8),un(.02,.02,.62,.75,Pl,8),un(.0215,.0215,.07,1.37,ps,8),un(.018,.016,.36,1.44,Pl,8)]),Xf=i=>ia([un(.032,.03,2.75,-.3,Sh),un(.036,.036,.1,.46,ps),...i?[vn(.17,.46,.03,0,2.6,.045,Gf),Wf(.052,2.71,.064,ps),Wf(.052,2.49,.064,ps)]:[vn(.17,.5,.03,0,2.62,.045,Gf),vn(.082,.36,.012,0,2.62,.064,ps)]]);function sy(i,e,t,n){let s=[.23,.195,.19,5],r=[.78,.78,.76,0],a=[.4,.46,.53,0],l=[1.02,.76,.44,4],o=e*.24,c=[vn(i,t+.15,e,0,t/2-.075,0,s),vn(i-.3,6,e-.3,0,-3.1,0,Q_),vn(.5,1.2,.5,i*.2,t+o+.1,0,[.3,.28,.29,0])],h=(v,_,p)=>{let g=new Us(v.map(([w,C])=>new Se(w,C)));c.push(Il(new Nr(g,{depth:_,bevelEnabled:!1}).translate(0,t,-_/2).rotateY(Math.PI/2),p))},u=e/2+.45,d=-.45*(o/(e/2));h([[-e/2,0],[0,o],[e/2,0]],i,s),h([[-u,d],[0,o],[u,d],[u,d+.12],[0,o+.12],[-u,d+.12]],i+.9,s),h([[-u-.06,d+.1],[0,o+.1],[u+.06,d+.1],[u,d+.4],[0,o+.46],[-u,d+.4]],i+1,[.85,.9,.95,3]);let f=(v,_,p,g)=>{for(let w of[vn(1.16,1.12,.05,0,0,0,r),vn(.96,.92,.07,0,0,0,g?l:a),vn(.06,.92,.09,0,0,0,r)])c.push(w.rotateY(p).translate(v,t*.55,_))};for(let v=-i/2+1.4;v<i/2-1;v+=2.6)for(let _ of[-e/2,e/2])f(v,_,0,n&&v<-i/2+3);return f(-i/2,0,Math.PI/2,n),ia(c)}function Yf(i,e,t){let n=new Qt,s=ty(77+e.k*991),r=qf(t),a=Cl(),l=e.s0+4,o=e.s0+(e.n-4)*e.step,c=(p,g,w=0,C=0,M=0)=>(e.at(p,g,w,a),new Je().compose(a,new ot().setFromEuler(new ln(0,C-e.path(p).th,0)).multiply(new ot().setFromAxisAngle(Cl(0,0,1),M)),Cl(1,1,1))),h=(p,g)=>{if(!g.length)return;let w=new yr(p,r,g.length);g.forEach((C,M)=>w.setMatrixAt(M,C)),w.frustumCulled=!1,n.add(w)},u=(p,g,w)=>{for(let C=Math.ceil(l/p)*p+g;C<o;C+=p)w(C,i.edges(C))},d=[],f=[],v=[],_=[];if(e.k<2?(u(43,12,(p,g)=>d.push(c(p,e.k===0?Math.max(g[1],2.6)+2.15:Math.min(g[0],-2.9)-1.7))),u(20.5,0,(p,g)=>{let w=(s()-.5)*2;f.push(c(p+w,Math.max(g[1],2.5)+.85+s()*.25,0,0,-.1-s()*.1),c(p+6+w,Math.min(g[0],-2.6)-.95-s()*.3,0,0,.13+s()*.13))})):(u(25,0,(p,g)=>{s()>.55&&f.push(c(p+s()*6,Math.min(i.edges(p)[0],-2.6)-1.5,0,0,.05+s()*.16))}),u(12.5,0,(p,g)=>{v.push(c(p,Math.max(g[1],2.8)+.95,0,0,(s()-.5)*.02)),_.push(c(p+4,Math.min(g[0],-2.8)-1.05,0,0,(s()-.5)*.03))})),h(ny(e.k===0?-1:1),d),h(iy(),f),h(Xf(!1),v),h(Xf(!0),_),e.k===0){let p=[],g=[],w=[];for(let M=-40;M<o;M+=46){let T=33+3*Math.sin(M*.02);p.push(c(M,T)),g.push(e.at(M,T,6.75,Cl()))}h(ia([un(.11,.08,7.4,-.4,Vf,9),vn(1.5,.1,.1,0,6.7,0,Vf),un(.03,.03,.16,6.75,Sh,6).translate(-.65,0,0),un(.03,.03,.16,6.75,Sh,6).translate(.65,0,0)]),p);for(let M=0;M<g.length-1;M++)for(let T of[-.65,.65])for(let y=0;y<8;y++)for(let m of[y,y+1]){let x=m/8,I=g[M].clone().lerp(g[M+1],x);w.push(I.x+T,I.y+.12-4*x*(1-x)*.9,I.z)}let C=new gt;C.setAttribute("position",new dt(w,3)),n.add(new Mr(C,new ct({vertexShader:Uf,fragmentShader:Of,uniforms:{...t},transparent:!0,depthWrite:!1})))}for(let[p,g,w,C,M,T,y,m]of mh[e.k])h(sy(M,T,y,m),[c(p,g,-.12,C)]);return n}function Zf(i,e,t,n,s){let r=new Qt,a=i.edges(n),l=a[0]-1.3,o=a[1]+1.3,c=o-l,h=qf(t),u=un(.06,.06,4.6,-.3,Pl,12);for(let g of[l,o]){let w=new lt(u,h);e.at(n,g,0,w.position),r.add(w)}let d=document.createElement("canvas");d.width=1024,d.height=160;let f=d.getContext("2d"),v=new br(d);v.anisotropy=8;let _=()=>{f.fillStyle="#b3202a",f.fillRect(0,0,1024,160),f.fillStyle="#f3f6fa",f.font='700 118px "Barlow Condensed","Arial Narrow",Arial,sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillText(Vt(s),512,86);for(let g=0;g<6;g++)for(let w=0;w<4;w++)(g+w)%2&&(f.fillRect(g*27,w*40,27,40),f.fillRect(1024-(g+1)*27,w*40,27,40));v.needsUpdate=!0};_();let p=new lt(new vi(c,c*.155,40,1),new ct({vertexShader:Bf,fragmentShader:zf,uniforms:{...t,uFl:{value:v}},side:Ot}));return e.at(n,(l+o)/2,3.85,p.position),p.rotation.y=-e.path(n).th,r.add(p),r.userData.relabel=_,r}var ry=xt+`
attribute vec4 aI, aJ, aK; // foot + size | picture (x, y, w, h) | ground slope x, z, phase, width
varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.1 + aK.z * 40.) * .6 + sin(uTime * 5.3 + aK.z * 90.) * .4; q.x += sway * (.006 + .010 * uAtm.z) * q.y * q.y;
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .12; // a little towards the viewer, so snow bumps do not cut it
  vW = w; float u = fract(aK.z * 7.3) < .5 ? position.x + .5 : .5 - position.x; vUv = aJ.xy + vec2(u, position.y) * aJ.zw; vFade = smoothstep(260., 170., D) * smoothstep(1.2, 2.6, D); vTone = .84 + .32 * fract(aK.z * 13.1);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,ay=xt+bl+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard;
  vec3 c = lin(t.rgb) * lin(uNearSnow) * 1.12 * vTone; gl_FragColor = vec4(atmos(dis(c), vW, length(vW - uCam)), 1.); }`,oy=i=>()=>(i=i*16807%2147483647)/2147483647,bh=(i,e)=>[i*512,e*256,512,256],ly={scrub:[[0,0],[1,0],[2,0],[3,0]].map(i=>[...bh(...i),1.7,.85]),heather:[[0,1],[1,1],[2,1],[3,1]].map(i=>[...bh(...i),1.4,.7]),straw:[[0,2],[1,2],[2,2],[3,2]].map(i=>[...bh(...i),1.2,.6]),belt:[[0,768,1024,256,3.4,.85],[1024,768,1024,256,3.4,.85]],birch:[0,1,2,3].map(i=>[i*512,1024,512,512,2.4,2.4])};function Jf(i,e,t,n){let s=oy(131+e.k*77),r=[],a=new k,l=new k,o=new k,c=2048,h=1536,u=e.s0+2,d=e.s0+(e.n-4)*e.step,f=(M,T,y,m,x=.02)=>{let I=ly[M],E=I[s()*I.length|0];e.at(T,y,-x*m,a),e.at(T,y-.6,0,l),e.at(T,y+.6,0,o);let L=e.path(T).th,R=(o.y-l.y)/1.2;e.at(T-.6,y,0,l),e.at(T+.6,y,0,o);let A=(o.y-l.y)/1.2,U=Math.cos(L),D=Math.sin(L);r.push([T,a.x,a.y,a.z,E[5]*m,E[0]/c,(E[1]+E[3])/h,E[2]/c,-E[3]/h,R*U+A*D,R*D-A*U,s(),E[4]*m])},v=(M,T,y,m)=>{for(let x=u;x<d;x+=M)for(let I=T;I<y;I+=M){let E=x+s()*M,L=I+s()*M;m(E,L,ff(e.k,E,L),s())}};if(e.k===0){v(1.25,8,52,(M,T,[y,m],x)=>{x<y*.78?f(s()<.8?"straw":"heather",M,T,.62+s()*.75):x<m*.16&&f("heather",M,T,.6+s()*.5,.06)}),v(1.5,-84,-11,(M,T,[y,m],x)=>{x<y*.8?f(s()<.3?"scrub":"heather",M,T,.7+s()*.6):x<m*.14&&f("heather",M,T,.55+s()*.5,.06)});for(let M=u;M<d;M+=9)s()<.16&&f("birch",M,-(9+s()*34),.55+s()*.45),s()<.1&&f("birch",M,14+s()*30,.5+s()*.4)}else if(e.k===1){v(1.55,8,50,(M,T,[y,m],x)=>{x<y*.95?f(s()<.55?"belt":"scrub",M,T,.72+s()*.5):x<m*.3&&f(s()<.4?"scrub":"heather",M,T,.5+s()*.5,.07)}),v(1.7,-72,-8.5,(M,T,[,y],m)=>{m<y*.26&&f(s()<.25?"scrub":"heather",M,T,.55+s()*.6,.07)});for(let M=u;M<d;M+=8)s()<.34&&f("birch",M,15+s()*46,.6+s()*.6),s()<.12&&f("birch",M,-(12+s()*40),.5+s()*.4)}else{v(1.7,-70,70,(M,T,[,y],m)=>{Math.abs(T)>8&&m<y*.24&&f(s()<.4?"scrub":"heather",M,T,.55+s()*.65,.05)});for(let M=u;M<d;M+=8)s()<.24&&f("birch",M,(s()<.55?1:-1)*(8+s()*34),.5+s()*.5)}let _=40,p=[],g=new Qt,w={value:0},C=new ct({vertexShader:ry,fragmentShader:ay,uniforms:{...t,uPl:{value:n},uFrame:w},side:Ot});for(let M of r)(p[Math.floor((M[0]-e.s0)/_)]??=[]).push(M);return p.forEach((M,T)=>{M.sort((I,E)=>I[0]-E[0]);let y=M.length,m=new ns;m.setAttribute("position",new dt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.instanceCount=y,[["aI",1],["aJ",5],["aK",9]].forEach(([I,E])=>m.setAttribute(I,new si(Float32Array.from({length:y*4},(L,R)=>M[R>>2][E+(R&3)]),4)));let x=new lt(m,C);x.frustumCulled=!1,x.renderOrder=1+T*.01,x.userData.s=e.s0+T*_,g.add(x)}),{group:g,count:r.length,update(M){w.value=(w.value+1)%1024;for(let T of g.children)T.visible=T.userData.s+_>M+1&&T.userData.s<M+262}}}var Wt=null,Qs,$s=null,sa=!0,Eh=null,Kf=4,Th=48e3;function $f(){let i=Kf*Th,e=new Float32Array(i),t=Th*.2,n=0;for(let s=0;s<i;s++)n=n*.6+(Math.random()*2-1)*.4,e[s]=n;for(let s=0;s<t;s++){let r=s/t;e[s]=e[s]*r+e[i-t+s]*(1-r)}Eh=e}function Ll(i,e,t,n){let s=Wt.createBuffer(1,Eh.length,Th);s.copyToChannel(Eh,0);let r=Wt.createBufferSource(),a=Wt.createBiquadFilter(),l=Wt.createGain();return r.buffer=s,r.loop=!0,r.loopEnd=Kf-.2,a.type=i,a.frequency.value=e,a.Q.value=t,l.gain.value=0,r.connect(a).connect(l).connect(Qs),r.start(0,n),{filter:a,gain:l}}function wh(i,e,t,n,s,r,a=0){if(!Wt)return;let l=Wt.createOscillator(),o=Wt.createGain(),c=Wt.currentTime+a;l.type=i,l.frequency.setValueAtTime(e,c),t!==e&&l.frequency.exponentialRampToValueAtTime(t,c+r*.6),o.gain.setValueAtTime(0,c),o.gain.linearRampToValueAtTime(n,c+s),o.gain.exponentialRampToValueAtTime(.001,c+r),l.connect(o).connect(Qs),l.start(c),l.stop(c+r+.1)}var Si={start(){if(Wt){Wt.resume();return}try{Wt=new(window.AudioContext||window.webkitAudioContext),Qs=Wt.createGain(),Qs.gain.value=sa?.8:0,Qs.connect(Wt.destination),$s={wind:Ll("bandpass",420,.6,0),roll:Ll("bandpass",180,.8,.9),grit:Ll("bandpass",900,1.2,1.7),hiss:Ll("highpass",2600,.4,2.6)}}catch{Wt=null}},toggle(){return sa=!sa,Wt&&Qs.gain.setTargetAtTime(sa?.8:0,Wt.currentTime,.05),sa},quiet(){if(Wt)for(let i of Object.values($s))i.gain.gain.setTargetAtTime(0,Wt.currentTime,.1)},update({v:i,snow:e,wind:t,brake:n,fall:s,on:r}){if(!Wt)return;let a=Wt.currentTime,l=i/18,o=s>0?0:1,c=.75+.25*Math.sin(a*.7)*Math.sin(a*1.9),h=(u,d,f,v=.1)=>{u.gain.gain.setTargetAtTime(r?d:0,a,v),f&&u.filter.frequency.setTargetAtTime(f,a,v)};h($s.wind,(.05+t*.13+l*l*.2)*c,260+t*260+l*420+120*Math.sin(a*.9),.2),h($s.roll,l*(1-e)*.62*o,90+l*210),h($s.grit,l*(1-e)*.13*o,500+l*900),h($s.hiss,(l*e*.2+n*l*.22)*o+(s>0?l*.3:0))},beep(i){wh("sine",i?880:520,i?880:520,.22,.01,i?.5:.18)},thud(){wh("sine",130,38,.6,.004,.35)},win(){[523,659,784].forEach((i,e)=>wh("triangle",i,i,.18,.02,.7,e*.13))}};var _t=i=>document.getElementById(i),cy=["load","menu","pause","end"];function Qf(){let i={},e="",t=!1,n=null,s=0,r=0,a=0;for(let[c,h]of[["go","start"],["resume","resume"],["again","again"],["snd","mute"]])_t(c).addEventListener("click",u=>{i[h]?.(),u.currentTarget.blur()});let l={on(c,h){i[c]=h},gate:()=>matchMedia("(hover:none) and (pointer:coarse)").matches?new Promise(c=>{_t("load").classList.add("gate"),_t("any").addEventListener("click",()=>{_t("load").classList.remove("gate"),c()},{once:!0})}):null,progress(c){_t("bar").style.width=Math.round(c*100)+"%",_t("pct").textContent=Vt("load",Math.round(c*100))},fail(){_t("pct").textContent=Vt("fail")},show(c){clearTimeout(s),clearTimeout(r);let h=_t("load"),u=c==="menu"&&!h.hidden;for(let d of cy)_t(d).hidden=d!==c;h.classList.toggle("out",u),u&&(h.hidden=!1,r=setTimeout(()=>h.hidden=!0,700)),_t("hud").hidden=c==="load"||c==="menu",_t("bl").hidden=c==="end"||c==="pause",c==="menu"&&_t("go").focus({preventScroll:!0})},best(c){n=c,_t("best").textContent=c?Vt("best",Qr(c)):""},mute(c){t=!c,_t("snd").textContent=Vt(c?"son":"soff"),_t("snd").setAttribute("aria-pressed",String(!c))},toast(c){let h=_t("toast");h.textContent=c,h.classList.add("on"),clearTimeout(a),a=setTimeout(()=>h.classList.remove("on"),1300)},count(c){if(c===e)return;e=c;let h=_t("count");h.textContent=c,h.classList.remove("pop"),h.offsetWidth,c&&h.classList.add("pop")},hud(c){let h=Math.max(0,c.time),u=c.deep>.1?"deep":c.snow>.5?"ice":"grip",d=(f,v)=>{let _=_t(f);_.textContent!==v&&(_.textContent=v)};d("time",Qr(h)),_t("time").classList.toggle("low",h<12),d("spd",String(Math.round(c.v))),d("grip",Vt(u)),_t("grip").className=u,d("where",Vt("s"+c.scene)+(c.gust>.45?" \xB7 "+Vt("gust"):"")),_t("fill").style.width=Math.min(100,Math.max(0,c.s*100)).toFixed(1)+"%",_t("j1").style.left=c.joins[0]*100+"%",_t("j2").style.left=c.joins[1]*100+"%"},end(c){_t("etitle").textContent=Vt(c.ok?c.rec?"rec":"done":"late"),_t("ebig").textContent=c.ok?Vt("sec",Qr(c.t)):Vt("left",Math.round(c.left)),_t("e1").textContent=Math.round(c.avg)+" "+Vt("kmh"),_t("e2").textContent=String(c.falls),_t("e3").textContent=Vt("pc",Math.round(c.snow*100)),_t("e4").textContent=c.best?Vt("sec",Qr(c.best)):"\u2013",s=setTimeout(()=>{l.show("end"),_t("again").focus({preventScroll:!0})},c.ok?1100:300)}},o=()=>{document.documentElement.lang=ph();for(let c of document.querySelectorAll("[data-t]"))c.textContent=Vt(c.dataset.t);l.mute(!t),l.best(n)};return o(),_t("lang").addEventListener("click",c=>{ef(ph()==="tr"?"en":"tr"),o(),i.lang?.(),c.currentTarget.blur()}),l}var Ut=k,zt=(i,e,t)=>new Ut(i/255,e/255,t/255),Lh=window.__dbgMode|0,hy=1/180,uy=3840*2400,Dh=[{top:zt(150,189,228),mid:zt(141,181,220),low:zt(182,204,228),cloud:zt(184,206,230),lit:zt(214,226,240),shade:zt(172,191,214),near:zt(168,191,219),sun:new Ut(.45,.72,.28),cl:[.165,.035,.05,170],fog:1/11e3,drift:.16,hide:1,flakes:160,wind:3},{top:zt(163,185,214),mid:zt(172,193,220),low:zt(182,201,225),cloud:zt(178,198,224),lit:zt(217,230,244),shade:zt(168,187,213),near:zt(160,181,208),sun:new Ut(-.25,.8,.3),cl:[.9,.3,.15,150],fog:1/13e3,drift:.42,hide:0,flakes:420,wind:6},{top:zt(127,153,178),mid:zt(130,157,182),low:zt(134,161,186),cloud:zt(130,157,182),lit:zt(168,190,211),shade:zt(144,169,194),near:zt(138,164,190),sun:new Ut(-.15,.85,.35),cl:[.9,.3,.05,190],fog:1/11e3,drift:1,hide:0,flakes:1500,wind:12}],op=document.getElementById("c"),Pt=Qf(),Xt=new fn(36,1,.12,9e3),Fl=new _n,lp=new _n,Mn,Ct,Sn,Gi,se,Ol,nn,Vi,Nh,aa,Pn,xn,Bl=[],cp=[];async function dy(){let i=await jd(h=>Pt.progress(h*.9))?.9:0,e=0,t=()=>Pt.progress(i+(1-i)*++e/25);Mn=new gl({canvas:op,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1}),Mn.autoClear=!1,Mn.toneMapping=Nn,at.enabled=!1,Mn.outputColorSpace=ji;let n=Math.min(16,Mn.capabilities.getMaxAnisotropy()),s=h=>({value:h});Ct={uCam:s(new Ut),uTime:s(0),uNoise:s(hf()),uPano:s(null),uSkyTop:s(new Ut),uSkyMid:s(new Ut),uSkyLow:s(new Ut),uCloud:s(new Ut),uLit:s(new Ut),uShade:s(new Ut),uNearSnow:s(new Ut),uSun:s(new Ut(0,1,0)),uAtm:s(new ut),uCl:s(new ut),uShear:s(0),uWarp:s(new Ut),uBias:s(-.5)};let r=async(h,u)=>{let d=new tn(await fh(h));return d.flipY=!1,d.generateMipmaps=!0,d.minFilter=mn,d.anisotropy=n,u&&(d.wrapS=d.wrapT=Tn),d.needsUpdate=!0,t(),d};Sn=await rf(),Gi=sf(Sn,{spray:(h,u)=>Vi.emit(h,u,se,Sn.scenes[us(se.s-Lt.back)]),thud:()=>Si.thud(),end:yy}),{G:se,K:Ol}=Gi,t(),Nh=xf(Ct),Fl.add(Nh.mesh),Vi=wf(Sn,Ct),Pn=_f(Mn),xn=Sf(Mn,kl),aa=gf(Sn,Ct,lf(Mn),await fy(t,n)),t();let a=await r("rock.jpg",!0),l=await Promise.all(["photo_1680_500.jpg","photo_1685_1180.jpg","photo_1692_250.jpg"].map(h=>r(h))),o=[1851,1330,1538],c=await r("bitki.webp");Sn.scenes.forEach((h,u)=>{let d=aa.scenes[u].group,f=h.cam,v=new lt(af(h),new ct({vertexShader:Rf,fragmentShader:Cf,side:Ot,uniforms:{...Ct,uRock:s(a),uPhoto:s(l[u]),uPC:s(new ut(f.x,f.y,f.z,f.yaw)),uPQ:s(new ut(f.hy,f.f,f.roll,o[u]/2048)),uScene:s(u)}}));if(v.frustumCulled=!1,v.renderOrder=3,Bl[u]=Jf(Sn,h,Ct,c),d.add(v,Yf(Sn,h,Ct),Bl[u].group),u!==1){let _=Zf(Sn,h,Ct,u?cs:Bi+9,u?"finish":"start");cp.push(_),d.add(_)}d.add(py(h)),d.visible=!1,Fl.add(d)}),nn=await kf(h=>r(h),Ct),lp.add(nn.group),Fl.add(nn.shadow,Vi.tracks),$f();for(let h of[...l,a])Mn.initTexture(h)}async function fy(i,e){let t=Sn.meta.tiles,n=1024,s=2048,r=new Uint8Array(n*s*4*t),a=document.createElement("canvas");a.width=n,a.height=s;let l=a.getContext("2d",{willReadFrequently:!0});for(let c=0;c<t;c++){let h=await fh(`yol${String(c).padStart(2,"0")}.jpg`);l.drawImage(h,0,0),h.close(),r.set(l.getImageData(0,0,n,s).data,c*n*s*4),i()}let o=new mi(r,n,s,t);return o.generateMipmaps=!0,o.minFilter=mn,o.magFilter=Mt,o.anisotropy=e,o.needsUpdate=!0,o}function py(i){let e=[-16,-11,-7,-4.5,-2.5,0,2.5,4.5,7,11,16],t=e.length,n=[],s=[],r=[],a=new Qt;for(let o=0;o<i.n;o++){let c=i.s0+o*i.step;for(let h of e)n.push(i.px[o]+h*Math.cos(i.th[o]),i.yr[o]+i.relAt(c,h)+i.bank(c,h),i.pz[o]+h*Math.sin(i.th[o])),s.push(c,h)}for(let o=0;o<i.n-1;o++)for(let c=0;c<t-1;c++){let h=o*t+c;r.push(h,h+1,h+t,h+1,h+t+1,h+t)}let l=new gt;return l.setAttribute("position",new dt(n,3)),l.setAttribute("aSD",new dt(s,2)),l.setIndex(r),i.shell=l,i.shellRow=(t-1)*6,i.layers=[],[.03,.08,.15,.24,.36,.52].forEach((o,c)=>{let h=new lt(l,new ct({vertexShader:Pf,fragmentShader:If,uniforms:{...Ct,uH:{value:o}},transparent:!0,depthWrite:!1,side:Ot}));h.frustumCulled=!1,h.renderOrder=5+c,h.userData.k=Math.exp(-o*5.2),i.layers.push(h),a.add(h)}),a}function my(i){let e=hs.map(c=>yn(c-45,c+45,i)),t=e[1]>0?1:0,n=e[t],s=Dh[t],r=Dh[t+1],a=c=>Kt(s[c],r[c],n);for(let[c,h]of[["uSkyTop","top"],["uSkyMid","mid"],["uSkyLow","low"],["uCloud","cloud"],["uLit","lit"],["uShade","shade"],["uNearSnow","near"],["uSun","sun"]])Ct[c].value.copy(s[h]).lerp(r[h],n);Ct.uSun.value.normalize();let l=Math.max(...hs.map(c=>Math.exp(-(((i-c+2)/34)**4)))),o=Math.max(...hs.map(c=>Math.exp(-(((i-c)/80)**2))));return Ct.uAtm.value.set(a("fog"),l*1.45+o*.022,Math.min(1.15,a("drift")+o*.6),a("hide")),Ct.uCl.value.set(...s.cl.map((c,h)=>Kt(c,r.cl[h],n))),{flakes:a("flakes")+o*1300,wind:a("wind")+o*7}}var Lt={back:4.9,d:.4,yaw:0,roll:0,fov:36},en=new Ut,Hi=new Ut,Dl=new Ut,Ah=new Ut,jf=new Ut(.01,.01,.01),Nl=new ot,Rh=new ot,gy=new ot,Ch=new ln(0,0,0,"YXZ"),ep=new Je,tp=new Je,Ph=new Ut,ra=new Ut,np=new Ut,ip=-1,ms=null;function vy(i,e){let t=(c,h,u)=>c+(h-c)*Math.min(1,i*u),n=se.fall>0;Lt.d=t(Lt.d,se.d*.72+.06,3.6);let s=se.mode==="end";Lt.back=t(Lt.back,4.75+.55*hn(se.v/18,0,1)-.25*se.tuck+(n?.5:0)+(s?2:0),s?1:1.8),Lt.yaw=t(Lt.yaw,se.psi*.55,3),Lt.roll=t(Lt.roll,-se.phi*.16*(n?.7:1),3),Lt.fov=t(Lt.fov,37+hn(se.v-8,0,14)*.5,2),se.shake=Math.max(0,se.shake-i*.5),Gi.setBack(Lt.back);let r=se.t,a=.0016*(se.v/17)+se.shake*.035,l=ms?.h??1.56,o=se.s-Lt.back;if(e.at(o,Lt.d,0,en),en.y=Math.max(en.y,e.at(o,0,0,Hi).y)+l,e.at(o+30,Lt.d*.55+se.d*.2,0,Hi),Hi.y+=l-1.08,Xt.position.copy(en),Xt.up.set(0,1,0),Xt.lookAt(Hi),Xt.rotateY(-Lt.yaw*.5+(Math.sin(r*7.3)+Math.sin(r*12.7+1))*a),Xt.rotateX((Math.sin(r*8.9+2)+Math.sin(r*15.1))*a),Xt.rotateZ(Lt.roll),Xt.aspect=Pn.width/Pn.height,Xt.fov=ms?.fov??(Xt.aspect<1.2?Lt.fov*1.25:Lt.fov),ms?.free){let c=ms.free;e.at(se.s,se.d,0,en),Xt.position.set(en.x+c[0],en.y+c[1],en.z+c[2]),Xt.lookAt(en.x+c[3],en.y+c[4],en.z+c[5])}Xt.updateProjectionMatrix(),Xt.updateMatrixWorld(!0)}function xy(i){let e=se.fall>0,t=i.path(se.s).th+se.phi,n=hn(se.steer*.55*hn(se.v/9,.2,1)+se.slip*.5,-1,1)*(e?0:1);i.at(se.s,se.d,0,en),i.at(se.s+.5,se.d,0,Hi),Hi.sub(en).normalize();let s=Math.asin(hn(Hi.y,-1,1));if(Nl.setFromEuler(Ch.set(s,-t,-n*.1)),ep.compose(en,Nl,jf),Dl.copy(en),Rh.copy(Nl),e){let l=Math.min(1,se.fall*1.25);i.at(se.s+5.5*l*l,se.d+1.1*l*se.fdir,0,Dl),Dl.y+=.1*yn(0,.3,l),Rh.multiply(gy.setFromEuler(Ch.set(0,l*2.2*se.fdir,yn(0,.3,l)*Math.PI*.96)))}tp.compose(Dl,Rh,jf),nn.update(ep,{tuck:se.tuck,push:se.push,ph:se.ph,brake:se.brake,lean:n,t:se.t,fall:se.fall,fdir:se.fdir,slip:se.slip,vib:se.vib,roll:-se.roll,speed:se.v,stand:se.stand,gust:se.gust,look:se.steer,snap:ms?.snap,force:ms?.force},tp);let r=Ct.uNearSnow.value,a=Kt(.8,.98,se.snow);nn.mesh.material.uniforms.uGc.value.set((r.x*a)**2.2,(r.y*a)**2.2,(r.z*a)**2.2);{let l=i.path(se.s).th,o=Math.sin(l),c=Math.cos(l),[h,u]=Sn.edges(se.s);Vi.roll(nn.wheels,nn.wheels.map(d=>{let f=d.x-en.x,v=d.z-en.z,_=se.s+o*f-c*v,p=se.d+c*f+o*v;return e||se.mode==="menu"?0:p<h||p>u?1:Sn.snowAt(_,p)}))}nn.mesh.material.uniforms.uSnowy.value=Kt(.35,.95,yn(500,1e3,se.s)),nn.mesh.visible=!(se.inv>0&&se.mode==="run"&&Math.sin(se.t*26)>.55),nn.shadow.visible=nn.mesh.visible,Ah.copy(en),Ah.y+=.012,nn.shadow.matrix.compose(Ah,Nl.setFromEuler(Ch.set(s,-t,0)),Hi.set(nn.meta.gr/100,1,nn.meta.gr/100)),nn.shadow.matrixWorldNeedsUpdate=!0}function zl(i){let e=se.s-Lt.back,t=us(e),n=Sn.scenes[t],s=my(e);aa.scenes.forEach((a,l)=>{a.group.visible=l===t}),aa.scenes[t].update(e,t===2?640:560),Bl[t].update(e),Ct.uShear.value=n.m,n.warp?Ct.uWarp.value.set(n.warp.u0,n.warp.c,n.warp.w):Ct.uWarp.value.set(0,0,1);let r=hn(Math.floor((e-4-n.s0)/n.step),0,n.n-2);n.shell.setDrawRange(r*n.shellRow,Math.min(n.n-1-r,68)*n.shellRow);for(let a of n.layers)a.visible=a.userData.k*Ct.uAtm.value.z>.055;vy(i,n),xy(n),Ct.uCam.value.copy(Xt.position),Ct.uTime.value=se.t,Ct.uBias.value=Math.log2(Pn.scale)-.35,t!==ip&&(Pn.cut(),Ph.copy(Xt.position),ip=t),np.set(s.wind*(.8+.5*se.gust),-.9,1.2),i>0?ra.copy(Xt.position).sub(Ph).divideScalar(i):ra.set(0,0,0),ra.length()>40&&ra.set(0,0,0),Ph.copy(Xt.position),Vi.update(i,Xt,ra,np,s.flakes),Nh.update(Mn),Pn.render({cam:Xt,dt:i,shutter:hy,worldScene:Fl,skaterScene:lp,overlay:Vi.overlay,balls:nn.balls})}function kl(i=xn.now[0],e=xn.now[1]){let t=Math.max(320,innerWidth)*(devicePixelRatio||1),n=Math.max(240,innerHeight)*(devicePixelRatio||1),s=i*Math.min(1,Math.sqrt(uy/(t*n)),Mn.capabilities.maxTextureSize/Math.max(t,n));t=Math.round(t*s),n=Math.round(n*s),t!==Pn.width||n!==Pn.height?(Mn.setPixelRatio(1),Mn.setSize(t,n,!1),Pn.resize(t,n,e),xn.pause()):e!==Pn.scale&&Pn.setScale(e)}function hp(){kl(),se.mode==="pause"&&zl(0)}var Uh=null,up=0;function js(){Si.start(),clearTimeout(up),Gi.restart(),Vi.clear(),Lt.d=.4,Uh=null,Pt.show("hud"),Pn.cut(),xn.measure(9)}function sp(){se.mode!=="run"&&se.mode!=="count"||(Uh=se.mode,se.mode="pause",Pt.show("pause"),Si.quiet())}function _y(){let i=Si.toggle();Pt.mute(i),Pt.toast(Vt(i?"son":"soff"))}function Ih(){se.mode==="pause"&&(se.mode=Uh,xn.pause(),xn.measure(9),Pt.show("hud"))}function yy(i){let e=parseFloat(Ml.get("best"))||null,t=i.ok&&(!e||i.t<e);t&&Ml.set("best",i.t),i.ok&&Si.win(),Pt.end({...i,rec:t,best:t?i.t:e})}var rp={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d"};function My(){addEventListener("keydown",e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;let t=rp[e.code],n=e.code==="Enter"||e.code==="Space";if(!(n&&e.target.closest?.("a, button"))){if(t){Ol[t]=1,e.preventDefault(),se.mode==="menu"&&t==="u"&&!e.repeat&&js();return}e.repeat||(n?(e.preventDefault(),se.mode==="menu"||se.mode==="end"?js():se.mode==="pause"&&Ih()):e.code==="KeyR"?js():e.code==="KeyM"?_y():(e.code==="Escape"||e.code==="KeyP")&&(se.mode==="pause"?Ih():sp()))}}),addEventListener("keyup",e=>{let t=rp[e.code];t&&(Ol[t]=0)});let i=()=>{Gi.release(),Lh!==1&&sp()};addEventListener("blur",i),document.addEventListener("visibilitychange",()=>{document.hidden&&i()}),Pt.on("lang",()=>cp.forEach(e=>e.userData.relabel())),Pt.on("start",js),Pt.on("again",js),Pt.on("resume",Ih),Pt.on("mute",()=>Pt.mute(Si.toggle())),addEventListener("resize",hp),op.addEventListener("webglcontextlost",e=>{e.preventDefault(),se.mode="load",Pt.show("load"),Pt.fail()})}var Sy=location.hash==="#demo",Fh=()=>`${screen.width},${screen.height},${screen.availLeft},${screen.availTop},${devicePixelRatio}`,Ul=0,ap=Fh();function dp(i){requestAnimationFrame(dp);let e=i-Ul;if(Fh()!==ap&&(ap=Fh(),hp(),xn.measure(9)),se.mode==="pause"||se.mode==="load"||xn.measuring(e)){Ul=i;return}if(xn.update(e,se.mode!=="run"),xn.skip())return;Ul=i;let t=hn(e/1e3,.001,.05);if(se.mode==="count"){let n=Math.ceil(se.count);se.count-=t;let s=Math.ceil(se.count);s!==n&&(s<=0&&(se.mode="run"),Si.beep(s<=0)),Pt.count(se.mode==="run"?Vt("go"):String(hn(s,1,3))),se.mode==="run"&&(up=setTimeout(()=>Pt.count(""),700)),se.t+=t}else se.mode==="menu"&&(se.t+=t,se.s=118,se.d=.9,se.v=0);if(se.stand+=((se.v<.5&&se.push<.2&&!(se.fall>0)?1:0)-se.stand)*Math.min(1,t*5),Sy&&se.mode==="run"&&Gi.demo(),se.mode==="run"||se.mode==="end")for(let n=t;n>1e-5;){let s=Math.min(n,.011111111111111112);Gi.step(s),n-=s}xn.begin(),zl(t),xn.end(),se.mode!=="menu"&&Pt.hud({time:se.time,v:se.v*3.6,s:(se.s-Bi)/(cs-Bi),joins:hs.map(n=>(n-Bi)/(cs-Bi)),snow:se.snow,deep:se.deep,gust:se.s>800?se.gust:0,scene:us(se.s)}),Si.update({v:se.v,snow:Math.max(se.snow,se.deep),wind:Dh[us(se.s)].wind/12+Ct.uAtm.value.y*.4+se.gust*.4,brake:se.brake,fall:se.fall,on:se.mode!=="menu"})}(async()=>{await Pt.gate();let i=!1;try{await dy(),kl(),se.mode="menu",se.s=118,se.d=.9,Object.assign(Lt,{back:4.75,d:se.d*.72+.06,fov:37});for(let e=0;e<12;e++)se.t+=1/60,zl(1/60);Pt.best(parseFloat(Ml.get("best"))||null),My(),Pt.show("menu"),i=!0}catch(e){console.error(e),Pt.fail(e)}i&&(Lh&&(window.__g={G:se,K:Ol,W:Sn,U:Ct,view:Lt,plants:Bl,frame:zl,game:Gi,begin:js,resize:kl,ui:Pt,pipe:Pn,quality:xn,cam:Xt,gl:Mn,SK:nn,fx:Vi,ground:aa,set:e=>{ms=e},sceneIdx:us},window.__ready=!0),Lh!==1&&(xn.measure(26),requestAnimationFrame(e=>{Ul=e,dp(e)})))})();})();
