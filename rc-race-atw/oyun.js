(()=>{var kx=Object.defineProperty;var Wr=(i,t)=>{for(var e in t)kx(i,e,{get:t[e],enumerable:!0})};var Jm=0,nd=1,jm=2;var Il=1,Qm=2,ro=3,bs=0,dn=1,ae=2,ia=0,ao=1,id=2,sd=3,rd=4,Di=5;var sa=100,t0=101,e0=102,n0=103,i0=104,oo=200,ji=201,s0=202,r0=203,ad=204,Qi=205,a0=206,o0=207,Cu=208,l0=209,c0=210,u0=211,h0=212,f0=213,d0=214,Yc=0,Kc=1,Zc=2,Za=3,$c=4,Jc=5,jc=6,Qc=7,od=0,p0=1,m0=2,ki=0,ld=1,cd=2,ud=3,hd=4,fd=5,dd=6,pd=7;var md=300,$s=301,_r=302,Dl=303,kl=304,vs=1e3,ui=1001,tu=1002,Ke=1003,Pu=1004;var gd=1005;var Re=1006,g0=1007;var je=1008;var pn=1009,vd=1010,xd=1011,lo=1012,Iu=1013,Nn=1014,ti=1015,on=1016,Du=1017,ku=1018,ra=1020,yd=35902,_d=35899,Md=1021,bd=1022,Fn=1023,xs=1026,Ss=1027,Li=1028,Lu=1029,Es=1030,Uu=1031;var Nu=1033,Ll=33776,Ul=33777,Nl=33778,Fl=33779,Fu=35840,zu=35841,Bu=35842,Ou=35843,Hu=36196,Gu=37492,Vu=37496,Wu=37488,qu=37489,zl=37490,Xu=37491,Yu=37808,Ku=37809,Zu=37810,$u=37811,Ju=37812,ju=37813,Qu=37814,th=37815,eh=37816,nh=37817,ih=37818,sh=37819,rh=37820,ah=37821,oh=36492,lh=36494,ch=36495,uh=36283,hh=36284,Bl=36285,fh=36286;var ll=2300,eu=2301,qc=2302,Yf=2303,Kf=2400,Zf=2401,$f=2402;var v0=3200;var Sd=0,x0=1,Ui="",Jn="srgb",$r="srgb-linear",cl="linear",Ve="srgb";var Xc=7680;var y0=519,_0=512,M0=513,b0=514,Ol=515,S0=516,E0=517,Ed=518,wd=519,w0=35044,qn=35048;var Td="300 es",Ci=2e3,ul=2001;function Lx(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ux={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ux.Float16Array=Float16Array);function Nx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function T0(){let i=hl("canvas");return i.style.display="block",i}var xm={},$a=null;function Ad(...i){let t="THREE."+i.shift();$a?$a("log",t,...i):console.log(t,...i)}function A0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=A0(i);let t="THREE."+i.shift();if($a)$a("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=A0(i);let t="THREE."+i.shift();if($a)$a("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function gs(...i){let t=i.join(" ");t in xm||(xm[t]=!0,se(...i))}function R0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var C0={[Yc]:Yc,[Zc]:jc,[$c]:$c,[Za]:Jc,[Kc]:Kc,[jc]:Zc,[Qc]:Qc,[Jc]:Za},ys=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mf=Math.PI/180,nu=180/Math.PI;function co(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Fx(i,t){return(i%t+t)%t}function bf(i,t,e){return(1-e)*i+e*t}function dh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bx(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ld=class Ld{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ld.prototype.isVector2=!0;var wt=Ld,jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(h!==v||l!==d||c!==f||u!==p){let m=l*d+c*f+u*p+h*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,o=Math.sin(o*_)/b,l=l*g+d*o,c=c*g+f*o,u=u*g+p*o,h=h*g+v*o}else{l=l*g+d*o,c=c*g+f*o,u=u*g+p*o,h=h*g+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-o*f,t[e+2]=c*p+u*f+o*d-l*h,t[e+3]=u*p-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ud=class Ud{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ym.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ym.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sf.copy(this).projectOnVector(t),this.sub(Sf)}reflect(t){return this.sub(Sf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ud.prototype.isVector3=!0;var V=Ud,Sf=new V,ym=new jn,Nd=class Nd{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],b=s[4],x=s[7],M=s[2],S=s[5],y=s[8];return r[0]=a*v+o*_+l*M,r[3]=a*m+o*b+l*S,r[6]=a*g+o*x+l*y,r[1]=c*v+u*_+h*M,r[4]=c*m+u*b+h*S,r[7]=c*g+u*x+h*y,r[2]=d*v+f*_+p*M,r[5]=d*m+f*b+p*S,r[8]=d*g+f*x+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=e*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ef.makeScale(t,e)),this}rotate(t){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ef.makeRotation(-t)),this}translate(t,e){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ef.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nd.prototype.isMatrix3=!0;var de=Nd,Ef=new de,_m=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mm=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ox(){let i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ve&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ve&&(s.r=Ya(s.r),s.g=Ya(s.g),s.b=Ya(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?cl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:t,whitePoint:n,transfer:cl,toXYZ:_m,fromXYZ:Mm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:_m,fromXYZ:Mm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),i}var Pe=Ox();function Ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ya(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ka,iu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ka===void 0&&(ka=hl("canvas")),ka.width=t.width,ka.height=t.height;let s=ka.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ka}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ys(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ys(e[n]/255)*255):e[n]=Ys(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hx=0,Ja=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=co(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wf(s[a].image)):r.push(wf(s[a]))}else r=wf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?iu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Gx=0,Tf=new V,Un=class i extends ys{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,s=ui,r=Re,a=je,o=Fn,l=pn,c=i.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=co(),this.name="",this.source=new Ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tf).x}get height(){return this.source.getSize(Tf).y}get depth(){return this.source.getSize(Tf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==md)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vs:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case tu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vs:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case tu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=md;Un.DEFAULT_ANISOTROPY=1;var Fd=class Fd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,x=(f+1)/2,M=(g+1)/2,S=(u+d)/4,y=(h+v)/4,E=(p+m)/4;return b>x&&b>M?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=y/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=y/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-v)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fd.prototype.isVector4=!0;var re=Fd,su=class extends ys{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ja(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends su{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jr=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ru=class Ru{constructor(t,e,n,s,r,a,o,l,c,u,h,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,f,p,v,m)}set(t,e,n,s,r,a,o,l,c,u,h,d,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ru().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/La.setFromMatrixColumn(t,0).length(),r=1/La.setFromMatrixColumn(t,1).length(),a=1/La.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*u,f=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,v=c*h;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,v=c*h;e[0]=d-v*o,e[4]=-a*h,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,f=a*h,p=o*u,v=o*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-d*h,e[8]=p*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-v*h}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=a*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=o*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vx,t,Wx)}lookAt(t,e,n){let s=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),hr.crossVectors(n,gi),hr.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),hr.crossVectors(n,gi)),hr.normalize(),vc.crossVectors(gi,hr),s[0]=hr.x,s[4]=vc.x,s[8]=gi.x,s[1]=hr.y,s[5]=vc.y,s[9]=gi.y,s[2]=hr.z,s[6]=vc.z,s[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],b=n[7],x=n[11],M=n[15],S=s[0],y=s[4],E=s[8],w=s[12],T=s[1],R=s[5],P=s[9],A=s[13],D=s[2],B=s[6],U=s[10],k=s[14],N=s[3],F=s[7],H=s[11],Y=s[15];return r[0]=a*S+o*T+l*D+c*N,r[4]=a*y+o*R+l*B+c*F,r[8]=a*E+o*P+l*U+c*H,r[12]=a*w+o*A+l*k+c*Y,r[1]=u*S+h*T+d*D+f*N,r[5]=u*y+h*R+d*B+f*F,r[9]=u*E+h*P+d*U+f*H,r[13]=u*w+h*A+d*k+f*Y,r[2]=p*S+v*T+m*D+g*N,r[6]=p*y+v*R+m*B+g*F,r[10]=p*E+v*P+m*U+g*H,r[14]=p*w+v*A+m*k+g*Y,r[3]=_*S+b*T+x*D+M*N,r[7]=_*y+b*R+x*B+M*F,r[11]=_*E+b*P+x*U+M*H,r[15]=_*w+b*A+x*k+M*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*f-c*d,b=o*f-c*h,x=o*d-l*h,M=a*f-c*u,S=a*d-l*u,y=a*h-o*u;return e*(v*_-m*b+g*x)-n*(p*_-m*M+g*S)+s*(p*b-v*M+g*y)-r*(p*x-v*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,b=e*l-s*a,x=e*c-r*a,M=n*l-s*o,S=n*c-r*o,y=s*c-r*l,E=u*v-h*p,w=u*m-d*p,T=u*g-f*p,R=h*m-d*v,P=h*g-f*v,A=d*g-f*m,D=_*A-b*P+x*R+M*T-S*w+y*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return t[0]=(o*A-l*P+c*R)*B,t[1]=(s*P-n*A-r*R)*B,t[2]=(v*y-m*S+g*M)*B,t[3]=(d*S-h*y-f*M)*B,t[4]=(l*T-a*A-c*w)*B,t[5]=(e*A-s*T+r*w)*B,t[6]=(m*x-p*y-g*b)*B,t[7]=(u*y-d*x+f*b)*B,t[8]=(a*P-o*T+c*E)*B,t[9]=(n*T-e*P-r*E)*B,t[10]=(p*S-v*x+g*_)*B,t[11]=(h*x-u*S-f*_)*B,t[12]=(o*w-a*R-l*E)*B,t[13]=(e*R-n*w+s*E)*B,t[14]=(v*b-p*M-m*_)*B,t[15]=(u*M-h*b+d*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,v=a*u,m=a*h,g=o*h,_=l*c,b=l*u,x=l*h,M=n.x,S=n.y,y=n.z;return s[0]=(1-(v+g))*M,s[1]=(f+x)*M,s[2]=(p-b)*M,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(d+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(p+b)*y,s[9]=(m-_)*y,s[10]=(1-(d+v))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=La.set(s[0],s[1],s[2]).length(),o=La.set(s[4],s[5],s[6]).length(),l=La.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qi.copy(this);let c=1/a,u=1/o,h=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=u,qi.elements[5]*=u,qi.elements[6]*=u,qi.elements[8]*=h,qi.elements[9]*=h,qi.elements[10]*=h,e.setFromRotationMatrix(qi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ci,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Ci)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ul)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ci,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Ci)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ul)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ru.prototype.isMatrix4=!0;var _e=Ru,La=new V,qi=new _e,Vx=new V(0,0,0),Wx=new V(1,1,1),hr=new V,vc=new V,gi=new V,bm=new _e,Sm=new jn,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sm.setFromEuler(this),this.setFromQuaternion(Sm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var fl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qx=0,Em=new V,Ua=new jn,Hs=new _e,xc=new V,Qo=new V,Xx=new V,Yx=new jn,wm=new V(1,0,0),Tm=new V(0,1,0),Am=new V(0,0,1),Rm={type:"added"},Kx={type:"removed"},Na={type:"childadded",child:null},Af={type:"childremoved",child:null},Rf=!0,Cf=!0,_s=class i extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Pi,n=new jn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new de}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Rf,this.matrixWorldAutoUpdate=Cf,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ua.setFromAxisAngle(t,e),this.quaternion.multiply(Ua),this}rotateOnWorldAxis(t,e){return Ua.setFromAxisAngle(t,e),this.quaternion.premultiply(Ua),this}rotateX(t){return this.rotateOnAxis(wm,t)}rotateY(t){return this.rotateOnAxis(Tm,t)}rotateZ(t){return this.rotateOnAxis(Am,t)}translateOnAxis(t,e){return Em.copy(t).applyQuaternion(this.quaternion),this.position.add(Em.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wm,t)}translateY(t){return this.translateOnAxis(Tm,t)}translateZ(t){return this.translateOnAxis(Am,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xc.copy(t):xc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(Qo,xc,this.up):Hs.lookAt(xc,Qo,this.up),this.quaternion.setFromRotationMatrix(Hs),s&&(Hs.extractRotation(s.matrixWorld),Ua.setFromRotationMatrix(Hs),this.quaternion.premultiply(Ua.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rm),Na.child=t,this.dispatchEvent(Na),Na.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kx),Af.child=t,this.dispatchEvent(Af),Af.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rm),Na.child=t,this.dispatchEvent(Na),Na.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,t,Xx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,Yx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cf=t}};_s.DEFAULT_UP=new V(0,1,0);var Ye=class extends _s{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zx={type:"move"},Qa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function Pf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=Fx(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Pf(a,r,t+1/3),this.g=Pf(a,r,t),this.b=Pf(a,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Jn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jn){let n=P0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}copyLinearToSRGB(t){return this.r=Ya(t.r),this.g=Ya(t.g),this.b=Ya(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jn){return Pe.workingToColorSpace(Vn.copy(this),t),Math.round(Ee(Vn.r*255,0,255))*65536+Math.round(Ee(Vn.g*255,0,255))*256+Math.round(Ee(Vn.b*255,0,255))}getHexString(t=Jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(Vn.copy(this),e);let n=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=Jn){Pe.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,n=Vn.g,s=Vn.b;return t!==Jn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(qr),Xi.s===0&&(Xi.h=qr.h),qr.s===0&&(qr.h=Xi.h);let n=bf(Xi.h,qr.h,e),s=bf(Xi.s,qr.s,e),r=bf(Xi.l,qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Ie;Ie.NAMES=P0;var xi=class extends _s{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new V,Gs=new V,If=new V,Vs=new V,Fa=new V,za=new V,Cm=new V,Df=new V,kf=new V,Lf=new V,Uf=new re,Nf=new re,Ff=new re,dl=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yi.subVectors(t,e),s.cross(Yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yi.subVectors(s,e),Gs.subVectors(n,e),If.subVectors(t,e);let a=Yi.dot(Yi),o=Yi.dot(Gs),l=Yi.dot(If),c=Gs.dot(Gs),u=Gs.dot(If),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vs.x),l.addScaledVector(a,Vs.y),l.addScaledVector(o,Vs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Uf.setScalar(0),Nf.setScalar(0),Ff.setScalar(0),Uf.fromBufferAttribute(t,e),Nf.fromBufferAttribute(t,n),Ff.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Uf,r.x),a.addScaledVector(Nf,r.y),a.addScaledVector(Ff,r.z),a}static isFrontFacing(t,e,n,s){return Yi.subVectors(n,e),Gs.subVectors(t,e),Yi.cross(Gs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),Yi.cross(Gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Fa.subVectors(s,n),za.subVectors(r,n),Df.subVectors(t,n);let l=Fa.dot(Df),c=za.dot(Df);if(l<=0&&c<=0)return e.copy(n);kf.subVectors(t,s);let u=Fa.dot(kf),h=za.dot(kf);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Fa,a);Lf.subVectors(t,r);let f=Fa.dot(Lf),p=za.dot(Lf);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(za,o);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Cm.subVectors(r,s),o=(h-u)/(h-u+(f-p)),e.copy(s).addScaledVector(Cm,o);let g=1/(m+v+d);return a=v*g,o=d*g,e.copy(n).addScaledVector(Fa,a).addScaledVector(za,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ms=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ki):Ki.fromBufferAttribute(r,a),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yc.copy(n.boundingBox)),yc.applyMatrix4(t.matrixWorld),this.union(yc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(tl),_c.subVectors(this.max,tl),Ba.subVectors(t.a,tl),Oa.subVectors(t.b,tl),Ha.subVectors(t.c,tl),!zf($x,Ba,Oa,Ha,_c)))return!1;fr.subVectors(Oa,Ba),dr.subVectors(Ha,Oa),Xr.subVectors(Ba,Ha);let e=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-Xr.z,Xr.y,fr.z,0,-fr.x,dr.z,0,-dr.x,Xr.z,0,-Xr.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-Xr.y,Xr.x,0];return zf(e,Ba,Oa,Ha,_c)?(Mc.crossVectors(fr,dr),e=[Mc.x,Mc.y,Mc.z],zf(e,Ba,Oa,Ha,_c)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ws),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ws=[new V,new V,new V,new V,new V,new V,new V,new V],Ki=new V,yc=new Ms,Ba=new V,Oa=new V,Ha=new V,fr=new V,dr=new V,Xr=new V,tl=new V,_c=new V,Mc=new V,Yr=new V,$x=[1,0,0,0,1,0,0,0,1];function zf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yr.fromArray(i,r);let o=s.x*Math.abs(Yr.x)+s.y*Math.abs(Yr.y)+s.z*Math.abs(Yr.z),l=t.dot(Yr),c=e.dot(Yr),u=n.dot(Yr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Mn=new V,bc=new wt,Jx=0,kt=class extends ys{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=w0,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?Rd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bc.fromBufferAttribute(this,e),bc.applyMatrix3(t),this.setXY(e,bc.x,bc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zx(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bx(t,this.array)}};var pl=class extends kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ml=class extends kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},jx=new Ms,el=new V,Bf=new V,mr=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;el.subVectors(t,this.center);let e=el.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(el,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(el.copy(t.center).add(Bf)),this.expandByPoint(el.copy(t.center).sub(Bf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qx=0,Ri=new _e,Of=new _s,Ga=new V,vi=new Ms,nl=new Ms,ps=new V,Sc=new V,Ec=new V,pe=class i extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lx(t)?ml:pl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,n){return Ri.makeTranslation(t,e,n),this.applyMatrix4(Ri),this}scale(t,e,n){return Ri.makeScale(t,e,n),this.applyMatrix4(Ri),this}lookAt(t){return Of.lookAt(t),Of.updateMatrix(),this.applyMatrix4(Of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ga).negate(),this.translate(Ga.x,Ga.y,Ga.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Sc.addVectors(this.boundingBox.min,vi.min),Ec.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Sc),this.boundingBox.expandByPoint(Ec)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];nl.setFromBufferAttribute(o),this.morphTargetsRelative?(Sc.addVectors(vi.min,nl.min),Ec.addVectors(vi.max,nl.max),vi.expandByPoint(Sc),vi.expandByPoint(Ec)):(vi.expandByPoint(nl.min),vi.expandByPoint(nl.max))}vi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ps.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ps));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ps.fromBufferAttribute(o,c),l&&(Ga.fromBufferAttribute(t,c),ps.add(Ga)),s=Math.max(s,n.distanceToSquared(ps))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new V,l[w]=new V;let u=new V,h=new V,d=new V,f=new wt,p=new wt,v=new wt,m=new V,g=new V;function _(w,T,R){c[w]=c[T]=c[R]=1,u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,R),h.sub(u),d.sub(u),p.sub(f),v.sub(f);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(P),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(P),o[w].add(m),o[T].add(m),o[R].add(m),l[w].add(g),l[T].add(g),l[R].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let w=0,T=b.length;w<T;++w){let R=b[w],P=R.start,A=R.count;for(let D=P,B=Math.min(t.count,P+A);D<B;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new V,M=new V,S=new V,y=new V;function E(w){S.fromBufferAttribute(s,w),y.copy(S);let T=o[w];x.copy(T),x.sub(S.multiplyScalar(S.dot(T))).normalize(),x.lengthSq()===0&&(Math.abs(y.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(y,x).normalize()),M.crossVectors(y,T);let P=M.dot(l[w])<0?-1:1;a.setXYZW(w,x.x,x.y,x.z,P)}for(let w=0,T=n.count;w<T;++w)c[w]&&E(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,h=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ps.fromBufferAttribute(t,e),ps.normalize(),t.setXYZ(e,ps.x,ps.y,ps.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new kt(d,u,h)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hf=new V,t1=new V,e1=new de,Zi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hf.subVectors(n,e).cross(t1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||e1.getNormalMatrix(t),s=this.coplanarPoint(Hf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},n1=0,jr=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=co(),this.name="",this.type="Material",this.blending=ao,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ad,this.blendDst=Qi,this.blendEquation=sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xc,this.stencilZFail=Xc,this.stencilZPass=Xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qs=new V,Gf=new V,wc=new V,Tc=new V,ru=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qs.copy(this.origin).addScaledVector(this.direction,e),qs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Gf.copy(t).add(e).multiplyScalar(.5),wc.copy(e).sub(t).normalize(),Tc.copy(this.origin).sub(Gf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wc),o=Tc.dot(this.direction),l=-Tc.dot(wc),c=Tc.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gf).addScaledVector(wc,d),f}intersectSphere(t,e){if(t.radius<0)return null;qs.subVectors(t.center,this.origin);let n=qs.dot(this.direction),s=qs.dot(qs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,b=n.z-a.z,x=Math.abs(l),M=Math.abs(c),S=Math.abs(u),y,E,w,T,R,P,A,D,B,U,k,N;if(x>=M&&x>=S?(w=l,P=h,B=p,N=g,l>=0?(y=c,E=u,T=d,R=f,A=v,D=m,U=_,k=b):(y=u,E=c,T=f,R=d,A=m,D=v,U=b,k=_)):M>=S?(w=c,P=d,B=v,N=_,c>=0?(y=u,E=l,T=f,R=h,A=m,D=p,U=b,k=g):(y=l,E=u,T=h,R=f,A=p,D=m,U=g,k=b)):(w=u,P=f,B=m,N=b,u>=0?(y=l,E=c,T=h,R=d,A=p,D=v,U=g,k=_):(y=c,E=l,T=d,R=h,A=v,D=p,U=_,k=g)),w===0)return null;let F=y/w,H=E/w,Y=1/w,W=T-F*P,tt=R-H*P,q=A-F*B,O=D-H*B,Z=U-F*N,rt=k-H*N,it=Z*O-rt*q,ht=W*rt-tt*Z,Gt=q*tt-O*W;if(s){if(it<0||ht<0||Gt<0)return null}else if((it<0||ht<0||Gt<0)&&(it>0||ht>0||Gt>0))return null;let xt=it+ht+Gt;if(xt===0)return null;let mt=Y*(it*P+ht*B+Gt*N);return(xt>0?mt<0:mt>0)?null:this.at(mt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},to=class extends jr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pm=new _e,Kr=new ru,Ac=new mr,Im=new V,Rc=new V,Cc=new V,Pc=new V,Dm=new V,km=new V,Lm=new V,Ic=new wt,Dc=new wt,kc=new wt,Vf=new re,Lc=new re,Um=new V,Uc=new V,Lt=class extends _s{constructor(t=new pe,e=new to){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Lc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Vf.fromBufferAttribute(a[c],e),o?Lc.addScaledVector(Vf,h):Lc.addScaledVector(Vf.sub(n),h))}n.add(Lc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(r),Kr.copy(t.ray).recast(t.near),!(Ac.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(Ac,Im)===null||Kr.origin.distanceToSquared(Im)>(t.far-t.near)**2))&&(Pm.copy(r).invert(),Kr.copy(t.ray).applyMatrix4(Pm),!(n.boundingBox!==null&&Kr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Kr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,M=b;x<M;x+=3){let S=o.getX(x),y=o.getX(x+1),E=o.getX(x+2);s=Nc(this,g,t,n,c,u,h,S,y,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);s=Nc(this,a,t,n,c,u,h,_,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,M=b;x<M;x+=3){let S=x,y=x+1,E=x+2;s=Nc(this,g,t,n,c,u,h,S,y,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,b=m+1,x=m+2;s=Nc(this,a,t,n,c,u,h,_,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function i1(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===bs,o),l===null)return null;Uc.copy(o),Uc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Uc);return c<e.near||c>e.far?null:{distance:c,point:Uc.clone(),object:i}}function Nc(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Rc),i.getVertexAttribute("position",l,Cc),i.getVertexAttribute("position",c,Pc);let u=i1(i,t,e,n,Rc,Cc,Pc,Um);if(u){let h=new V;dl.getBarycoord(Um,Rc,Cc,Pc,h),s&&(i.getVertexAttribute("uv",o,Ic),i.getVertexAttribute("uv",l,Dc),i.getVertexAttribute("uv",c,kc),u.uv=new wt().addScaledVector(Ic,h.x).addScaledVector(Dc,h.y).addScaledVector(kc,h.z)),r&&(i.getVertexAttribute("uv1",o,Ic),i.getVertexAttribute("uv1",l,Dc),i.getVertexAttribute("uv1",c,kc),u.uv1=new wt().addScaledVector(Ic,h.x).addScaledVector(Dc,h.y).addScaledVector(kc,h.z)),a&&(i.getVertexAttribute("normal",o,Dm),i.getVertexAttribute("normal",l,km),i.getVertexAttribute("normal",c,Lm),u.normal=new V().addScaledVector(Dm,h.x).addScaledVector(km,h.y).addScaledVector(Lm,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};dl.getNormal(Rc,Cc,Pc,d.normal),u.face=d,u.barycoord=h}return u}var wn=class extends Un{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ke,u=Ke,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Be=class extends kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Va=new _e,Nm=new _e,Fc=[],Fm=new Ms,s1=new _e,il=new Lt,sl=new mr,gr=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Be(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Va),Fm.copy(t.boundingBox).applyMatrix4(Va),this.boundingBox.union(Fm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Va),sl.copy(t.boundingSphere).applyMatrix4(Va),this.boundingSphere.union(sl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(il.geometry=this.geometry,il.material=this.material,il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(n),t.ray.intersectsSphere(sl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Va),Nm.multiplyMatrices(n,Va),il.matrixWorld=Nm,il.raycast(t,Fc);for(let a=0,o=Fc.length;a<o;a++){let l=Fc[a];l.instanceId=r,l.object=this,e.push(l)}Fc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Be(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wn(new Float32Array(s*this.count),s,this.count,Li,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zr=new mr,r1=new wt(.5,.5),zc=new V,Qr=class{constructor(t=new Zi,e=new Zi,n=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],b=r[13],x=r[14],M=r[15];if(s[0].setComponents(c-a,f-u,g-p,M-_).normalize(),s[1].setComponents(c+a,f+u,g+p,M+_).normalize(),s[2].setComponents(c+o,f+h,g+v,M+b).normalize(),s[3].setComponents(c-o,f-h,g-v,M-b).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,g-m,M-x).normalize();else if(s[4].setComponents(c-l,f-d,g-m,M-x).normalize(),e===Ci)s[5].setComponents(c+l,f+d,g+m,M+x).normalize();else if(e===ul)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(t){Zr.center.set(0,0,0);let e=r1.distanceTo(t.center);return Zr.radius=.7071067811865476+e,Zr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zc.x=s.normal.x>0?t.max.x:t.min.x,zc.y=s.normal.y>0?t.max.y:t.min.y,zc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zm=new _e,au=class i{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qr),n[s].setFromProjectionMatrix(zm,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var gl=class extends Un{constructor(t=[],e=$s,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vl=class extends Un{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Un{constructor(t,e,n=Nn,s,r,a,o=Ke,l=Ke,c,u=xs,h=1){if(u!==xs&&u!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ja(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xl=class extends Qn{constructor(t,e=Nn,n=$s,s,r,a=Ke,o=Ke,l,c=xs){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yl=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},eo=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(h,2));function p(v,m,g,_,b,x,M,S,y,E,w){let T=x/y,R=M/E,P=x/2,A=M/2,D=S/2,B=y+1,U=E+1,k=0,N=0,F=new V;for(let H=0;H<U;H++){let Y=H*R-A;for(let W=0;W<B;W++){let tt=W*T-P;F[v]=tt*_,F[m]=Y*b,F[g]=D,c.push(F.x,F.y,F.z),F[v]=0,F[m]=0,F[g]=S>0?1:-1,u.push(F.x,F.y,F.z),h.push(W/y),h.push(1-H/E),k+=1}}for(let H=0;H<E;H++)for(let Y=0;Y<y;Y++){let W=d+Y+B*H,tt=d+Y+B*(H+1),q=d+(Y+1)+B*(H+1),O=d+(Y+1)+B*H;l.push(W,tt,O),l.push(tt,q,O),N+=6}o.addGroup(f,N,w),f+=N,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ks=class i extends pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new V,u=new wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ta=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,v=[],m=n/2,g=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new fe(h,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function _(){let x=new V,M=new V,S=0,y=(e-t)/n;for(let E=0;E<=r;E++){let w=[],T=E/r,R=T*(e-t)+t;for(let P=0;P<=s;P++){let A=P/s,D=A*l+o,B=Math.sin(D),U=Math.cos(D);M.x=R*B,M.y=-T*n+m,M.z=R*U,h.push(M.x,M.y,M.z),x.set(B,y,U).normalize(),d.push(x.x,x.y,x.z),f.push(A,1-T),w.push(p++)}v.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){let T=v[w][E],R=v[w+1][E],P=v[w+1][E+1],A=v[w][E+1];(t>0||w!==0)&&(u.push(T,R,A),S+=3),(e>0||w!==r-1)&&(u.push(R,P,A),S+=3)}c.addGroup(g,S,0),g+=S}function b(x){let M=p,S=new wt,y=new V,E=0,w=x===!0?t:e,T=x===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),p++;let R=p;for(let P=0;P<=s;P++){let D=P/s*l+o,B=Math.cos(D),U=Math.sin(D);y.x=w*U,y.y=m*T,y.z=w*B,h.push(y.x,y.y,y.z),d.push(0,T,0),S.x=B*.5+.5,S.y=U*.5*T+.5,f.push(S.x,S.y),p++}for(let P=0;P<s;P++){let A=M+P,D=R+P;x===!0?u.push(D,D+1,A):u.push(D+1,D,A),E+=3}c.addGroup(g,E,x===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ou=class i extends pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new V,x=new V,M=new V;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],x),f(e[S+2],M),l(b,x,M,_)}function l(_,b,x,M){let S=M+1,y=[];for(let E=0;E<=S;E++){y[E]=[];let w=_.clone().lerp(x,E/S),T=b.clone().lerp(x,E/S),R=S-E;for(let P=0;P<=R;P++)P===0&&E===S?y[E][P]=w:y[E][P]=w.clone().lerp(T,P/R)}for(let E=0;E<S;E++)for(let w=0;w<2*(S-E)-1;w++){let T=Math.floor(w/2);w%2===0?(d(y[E][T+1]),d(y[E+1][T]),d(y[E][T])):(d(y[E][T+1]),d(y[E+1][T+1]),d(y[E+1][T]))}}function c(_){let b=new V;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(_),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function u(){let _=new V;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let x=m(_)/2/Math.PI+.5,M=g(_)/Math.PI+.5;a.push(x,1-M)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let b=a[_+0],x=a[_+2],M=a[_+4],S=Math.max(b,x,M),y=Math.min(b,x,M);S>.9&&y<.1&&(b<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),M<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let x=_*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function p(){let _=new V,b=new V,x=new V,M=new V,S=new wt,y=new wt,E=new wt;for(let w=0,T=0;w<r.length;w+=9,T+=6){_.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),S.set(a[T+0],a[T+1]),y.set(a[T+2],a[T+3]),E.set(a[T+4],a[T+5]),M.copy(_).add(b).add(x).divideScalar(3);let R=m(M);v(S,T+0,_,R),v(y,T+2,b,R),v(E,T+4,x,R)}}function v(_,b,x,M){M<0&&_.x===1&&(a[b]=_.x-1),x.x===0&&x.z===0&&(a[b]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new wt:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],a=[],o=new V,l=new _e;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},no=class extends yi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lu=class extends no{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Bm=new V,Om=new V,Wf=new Cd,qf=new Cd,Xf=new Cd,cu=class extends yi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Om.subVectors(s[0],s[1]).add(s[0]),c=Om);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Bm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Bm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Wf.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,v,m),qf.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,v,m),Xf.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Wf.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),qf.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Xf.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Wf.calc(l),qf.calc(l),Xf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hm(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function a1(i,t){let e=1-i;return e*e*t}function o1(i,t){return 2*(1-i)*i*t}function l1(i,t){return i*i*t}function al(i,t,e,n){return a1(i,t)+o1(i,e)+l1(i,n)}function c1(i,t){let e=1-i;return e*e*e*t}function u1(i,t){let e=1-i;return 3*e*e*i*t}function h1(i,t){return 3*(1-i)*i*i*t}function f1(i,t){return i*i*i*t}function ol(i,t,e,n,s){return c1(i,t)+u1(i,e)+h1(i,n)+f1(i,s)}var _l=class extends yi{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ol(t,s.x,r.x,a.x,o.x),ol(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uu=class extends yi{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ol(t,s.x,r.x,a.x,o.x),ol(t,s.y,r.y,a.y,o.y),ol(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends yi{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hu=class extends yi{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends yi{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(al(t,s.x,r.x,a.x),al(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fu=class extends yi{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(al(t,s.x,r.x,a.x),al(t,s.y,r.y,a.y),al(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Hm(o,l.x,c.x,u.x,h.x),Hm(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},Gm=Object.freeze({__proto__:null,ArcCurve:lu,CatmullRomCurve3:cu,CubicBezierCurve:_l,CubicBezierCurve3:uu,EllipseCurve:no,LineCurve:Ml,LineCurve3:hu,QuadraticBezierCurve:bl,QuadraticBezierCurve3:fu,SplineCurve:Sl}),du=class extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gm[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Gm[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ea=class extends du{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ml(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new bl(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new _l(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Sl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new no(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},io=class extends ea{constructor(t){super(t),this.uuid=co(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ea().fromJSON(s))}return this}};function d1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=I0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=x1(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,h=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return El(r,a,e,o,l,c,0),a}function I0(i,t,e,n,s){let r;if(s===C1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Vm(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Vm(a/n|0,i[a],i[a+1],r);return r&&so(r,r.next)&&(Tl(r),r=r.next),r}function na(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(so(e,e.next)||fn(e.prev,e,e.next)===0)){if(Tl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function El(i,t,e,n,s,r,a){if(!i)return;!a&&r&&S1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?m1(i,n,s,r):p1(i)){t.push(l.i,i.i,c.i),Tl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=g1(na(i),t),El(i,t,e,n,s,r,2)):a===2&&v1(i,t,e,n,s,r):El(na(i),t,e,n,s,r,1);break}}}function p1(i){let t=i.prev,e=i,n=i.next;if(fn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&rl(s,o,r,l,a,c,p.x,p.y)&&fn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function m1(i,t,e,n){let s=i.prev,r=i,a=i.next;if(fn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(u,h,d),v=Math.max(o,l,c),m=Math.max(u,h,d),g=Jf(f,p,t,e,n),_=Jf(v,m,t,e,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=g&&x&&x.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&rl(o,u,l,h,c,d,b.x,b.y)&&fn(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&rl(o,u,l,h,c,d,x.x,x.y)&&fn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&rl(o,u,l,h,c,d,b.x,b.y)&&fn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&rl(o,u,l,h,c,d,x.x,x.y)&&fn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function g1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!so(n,s)&&k0(n,e,e.next,s)&&wl(n,s)&&wl(s,n)&&(t.push(n.i,e.i,s.i),Tl(e),Tl(e.next),e=i=s),e=e.next}while(e!==i);return na(e)}function v1(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&T1(a,o)){let l=L0(a,o);a=na(a,a.next),l=na(l,l.next),El(a,t,e,n,s,r,0),El(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function x1(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=I0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(w1(c))}s.sort(y1);for(let r=0;r<s.length;r++)e=_1(s[r],e);return e}function y1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _1(i,t){let e=M1(i,t);if(!e)return t;let n=L0(e,i);return na(n,n.next),na(e,e.next)}function M1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(so(i,e))return e;do{if(so(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&D0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);wl(e,i)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&b1(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function b1(i,t){return fn(i.prev,i,t.prev)<0&&fn(t.next,i,i.next)<0}function S1(i,t,e,n){let s=i;do s.z===0&&(s.z=Jf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,E1(s)}function E1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Jf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function w1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function D0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function rl(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&D0(i,t,e,n,s,r,a,o)}function T1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!A1(i,t)&&(wl(i,t)&&wl(t,i)&&R1(i,t)&&(fn(i.prev,i,t.prev)||fn(i,t.prev,t))||so(i,t)&&fn(i.prev,i,i.next)>0&&fn(t.prev,t,t.next)>0)}function fn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function so(i,t){return i.x===t.x&&i.y===t.y}function k0(i,t,e,n){let s=Oc(fn(i,t,e)),r=Oc(fn(i,t,n)),a=Oc(fn(e,n,i)),o=Oc(fn(e,n,t));return!!(s!==r&&a!==o||s===0&&Bc(i,e,t)||r===0&&Bc(i,n,t)||a===0&&Bc(e,i,n)||o===0&&Bc(e,t,n))}function Bc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oc(i){return i>0?1:i<0?-1:0}function A1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&k0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wl(i,t){return fn(i.prev,i,i.next)<0?fn(i,t,i.next)>=0&&fn(i,i.prev,t)>=0:fn(i,t,i.prev)<0||fn(i,i.next,t)<0}function R1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function L0(i,t){let e=jf(i.i,i.x,i.y),n=jf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vm(i,t,e,n){let s=jf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Qf=class{static triangulate(t,e,n=2){return d1(t,e,n)}},Ka=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wm(t),qm(n,t);let a=t.length;e.forEach(Wm);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,qm(n,e[l]);let o=Qf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Al=class i extends ou{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var $i=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*d-a;for(let b=0;b<c;b++){let x=b*h-r;p.push(x,-_,0),v.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let b=_+c*g,x=_+c*(g+1),M=_+1+c*(g+1),S=_+1+c*g;f.push(b,x,S),f.push(x,M,S)}this.setIndex(f),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Rl=class i extends pe{constructor(t=new io([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function c(u){let h=s.length/3,d=u.extractPoints(e),f=d.shape,p=d.holes;Ka.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];Ka.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=Ka.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],b=_[0]+h,x=_[1]+h,M=_[2]+h;n.push(b,x,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return P1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function P1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ji=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new V,d=new V,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],b=g/n,x=a+b*o,M=t*Math.cos(x),S=Math.sqrt(t*t-M*M),y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let w=E/e,T=s+w*r;h.x=-S*Math.cos(T),h.y=M,h.z=S*Math.sin(T),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(w+y,1-b),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let b=u[g][_+1],x=u[g][_],M=u[g+1][_],S=u[g+1][_+1];(g!==0||a>0)&&f.push(b,x,S),(g!==n-1||l<Math.PI)&&f.push(x,M,S)}this.setIndex(f),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function aa(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xm(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xn(i){let t={};for(let e=0;e<i.length;e++){let n=aa(i[e]);for(let s in n)t[s]=n[s]}return t}function Xm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function I1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Pd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var U0={clone:aa,merge:Xn},D1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends jr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D1,this.fragmentShader=k1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=aa(t.uniforms),this.uniformsGroups=I1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pu=class extends Nt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var mu=class extends jr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gu=class extends jr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vu=class extends vr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kf,endingEnd:Kf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zf:r=t,o=2*e-n;break;case $f:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zf:a=t,l=2*n-e;break;case $f:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*v+.5*p,x=f*m-f*v;for(let M=0;M!==o;++M)r[M]=g*a[u+M]+_*a[c+M]+b*a[l+M]+x*a[h+M];return r}},xu=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},yu=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_u=class extends vr{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*d+p*2,_=h[g],b=h[g+1],x=t*d+p*2,M=u[x],S=u[x+1],y=U1(n,e,_,M,s);r[p]=N0(y,v,b,S,m)}return r}};function N0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function L1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function U1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=N0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=L1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wa(e,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wa(t.times,Array),values:Wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Hc(t.settings)&&(n.settings={inTangents:Wa(t.settings.inTangents,Array),outTangents:Wa(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _u(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ll:e=this.InterpolantFactoryMethodDiscrete;break;case eu:e=this.InterpolantFactoryMethodLinear;break;case qc:e=this.InterpolantFactoryMethodSmooth;break;case Yf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ll;case this.InterpolantFactoryMethodLinear:return eu;case this.InterpolantFactoryMethodSmooth:return qc;case this.InterpolantFactoryMethodBezier:return Yf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Hc(this.settings)&&(Ym(this.settings.inTangents,t),Ym(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Hc(this.settings)&&(Km(this.settings.inTangents,t),Km(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){le("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Nx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Hc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ym(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Km(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=eu;var xr=class extends _i{constructor(t,e,n){super(t,e,n)}};xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=ll;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mu=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};Mu.prototype.ValueTypeName="color";var bu=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};bu.prototype.ValueTypeName="number";var Su=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Cl=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Su(this.times,this.values,this.getValueSize(),t)}};Cl.prototype.ValueTypeName="quaternion";Cl.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends _i{constructor(t,e,n){super(t,e,n)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=ll;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};Eu.prototype.ValueTypeName="vector";var wu=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},F0=new wu,Tu=class{constructor(t){this.manager=t!==void 0?t:F0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gc=new V,Vc=new jn,ms=new V,Pl=class extends _s{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gc,Vc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Vc,ms.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Gc,Vc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gc,Vc,ms.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pr=new V,Zm=new wt,$m=new wt,Wn=class extends Pl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nu*2*Math.atan(Math.tan(Mf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pr.x,pr.y).multiplyScalar(-t/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pr.x,pr.y).multiplyScalar(-t/pr.z)}getViewSize(t,e){return this.getViewBounds(t,Zm,$m),e.subVectors($m,Zm)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mf*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ii=class extends Pl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var mn=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qa=-90,Xa=1,hi=class extends _s{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(qa,Xa,t,e);s.layers=this.layers,this.add(s);let r=new Wn(qa,Xa,t,e);r.layers=this.layers,this.add(r);let a=new Wn(qa,Xa,t,e);a.layers=this.layers,this.add(a);let o=new Wn(qa,Xa,t,e);o.layers=this.layers,this.add(o);let l=new Wn(qa,Xa,t,e);l.layers=this.layers,this.add(l);let c=new Wn(qa,Xa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ul)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Au=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Id="\\[\\]\\.:\\/",N1=new RegExp("["+Id+"]","g"),Dd="[^"+Id+"]",F1="[^"+Id.replace("\\.","")+"]",z1=/((?:WC+[\/:])*)/.source.replace("WC",Dd),B1=/(WCOD+)?/.source.replace("WCOD",F1),O1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dd),H1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dd),G1=new RegExp("^"+z1+B1+O1+H1+"$"),V1=["material","materials","bones","map"],Wc=["__proto__","constructor","prototype"],td=class{constructor(t,e,n){let s=n||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},sn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N1,"")}static parseTrackName(t){let e=G1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);V1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wc.includes(n)||Wc.includes(e.objectIndex)||Wc.includes(s)||Wc.includes(r)){le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=td;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hw=new Float32Array(1);var zd=class zd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};zd.prototype.isMatrix2=!0;var ed=zd;var Xs=W1();function W1(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function q1(i){Math.abs(i)>65504&&se("DataUtils.toHalfFloat(): Value out of range."),i=Ee(i,-65504,65504),Xs.floatView[0]=i;let t=Xs.uint32View[0],e=t>>23&511;return Xs.baseTable[e]+((t&8388607)>>Xs.shiftTable[e])}function X1(i){let t=i>>10;return Xs.uint32View[0]=Xs.mantissaTable[Xs.offsetTable[t]+(i&1023)]+Xs.exponentTable[t],Xs.floatView[0]}var Zs=class{static toHalfFloat(t){return q1(t)}static fromHalfFloat(t){return X1(t)}};function kd(i,t,e,n){let s=Y1(n);switch(e){case Md:return i*t;case Li:return i*t/s.components*s.byteLength;case Lu:return i*t/s.components*s.byteLength;case Es:return i*t*2/s.components*s.byteLength;case Uu:return i*t*2/s.components*s.byteLength;case bd:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case Nu:return i*t*4/s.components*s.byteLength;case Ll:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nl:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zu:case Ou:return Math.max(i,16)*Math.max(t,8)/4;case Fu:case Bu:return Math.max(i,8)*Math.max(t,8)/2;case Hu:case Gu:case Wu:case qu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vu:case zl:case Xu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ku:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $u:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ju:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ju:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oh:case lh:case ch:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uh:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bl:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y1(i){switch(i){case pn:case vd:return{byteLength:1,components:1};case lo:case xd:case on:return{byteLength:2,components:1};case Du:case ku:return{byteLength:2,components:4};case Nn:case Iu:case ti:return{byteLength:4,components:1};case yd:case _d:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rg(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Z1(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let v=d[f],m=d[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let m=d[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var $1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J1=`#ifdef USE_ALPHAHASH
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
#endif`,j1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ty=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ey=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ny=`#ifdef USE_AOMAP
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
#endif`,iy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sy=`#ifdef USE_BATCHING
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
#endif`,ry=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ly=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cy=`#ifdef USE_IRIDESCENCE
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
#endif`,uy=`#ifdef USE_BUMPMAP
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
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,my=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yy=`#define PI 3.141592653589793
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
} // validated`,_y=`vec3 transformedNormal = objectNormal;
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
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,by=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ey=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ty=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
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
#endif`,Dy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ky=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ny=`#ifdef USE_GRADIENTMAP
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
}`,Fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,By=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Oy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hy=`#ifdef USE_ANISOTROPY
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
#endif`,Gy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xy=`PhysicalMaterial material;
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
#endif`,Yy=`uniform sampler2D dfgLUT;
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
}`,Ky=`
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
#endif`,Zy=`#if defined( RE_IndirectDiffuse )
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
#endif`,$y=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r_=`#if defined( USE_POINTS_UV )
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
#endif`,a_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c_=`#if defined( USE_MORPHCOLORS )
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
#endif`,u_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`#ifdef USE_MORPHTARGETS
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
#endif`,f_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x_=`#ifdef USE_NORMALMAP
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
#endif`,y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,__=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L_=`float getShadowMask() {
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
}`,U_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,F_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,B_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform float backgroundBlurriness;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`#include <common>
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
}`,nM=`#if DEPTH_PACKING == 3200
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
}`,iM=`#define DISTANCE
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
}`,sM=`#define DISTANCE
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oM=`uniform float scale;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,uM=`uniform vec3 diffuse;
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
}`,hM=`#define LAMBERT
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
}`,fM=`#define LAMBERT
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
}`,dM=`#define MATCAP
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
}`,pM=`#define MATCAP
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
}`,mM=`#define NORMAL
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
}`,gM=`#define NORMAL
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
}`,vM=`#define PHONG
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
}`,xM=`#define PHONG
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
}`,yM=`#define STANDARD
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
}`,_M=`#define STANDARD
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
}`,MM=`#define TOON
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
}`,bM=`#define TOON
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
}`,SM=`uniform float size;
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
}`,EM=`uniform vec3 diffuse;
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
}`,wM=`#include <common>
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
}`,TM=`uniform vec3 color;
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
}`,AM=`uniform float rotation;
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
}`,RM=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:$1,alphahash_pars_fragment:J1,alphamap_fragment:j1,alphamap_pars_fragment:Q1,alphatest_fragment:ty,alphatest_pars_fragment:ey,aomap_fragment:ny,aomap_pars_fragment:iy,batching_pars_vertex:sy,batching_vertex:ry,begin_vertex:ay,beginnormal_vertex:oy,bsdfs:ly,iridescence_fragment:cy,bumpmap_pars_fragment:uy,clipping_planes_fragment:hy,clipping_planes_pars_fragment:fy,clipping_planes_pars_vertex:dy,clipping_planes_vertex:py,color_fragment:my,color_pars_fragment:gy,color_pars_vertex:vy,color_vertex:xy,common:yy,defaultnormal_vertex:_y,displacementmap_pars_vertex:My,displacementmap_vertex:by,emissivemap_fragment:Sy,emissivemap_pars_fragment:Ey,colorspace_fragment:wy,colorspace_pars_fragment:Ty,envmap_fragment:Ay,envmap_common_pars_fragment:Ry,envmap_pars_fragment:Cy,envmap_pars_vertex:Py,envmap_physical_pars_fragment:Hy,envmap_vertex:Iy,fog_vertex:Dy,fog_pars_vertex:ky,fog_fragment:Ly,fog_pars_fragment:Uy,gradientmap_pars_fragment:Ny,lightmap_pars_fragment:Fy,lights_lambert_fragment:zy,lights_lambert_pars_fragment:By,lights_pars_begin:Oy,lights_toon_fragment:Gy,lights_toon_pars_fragment:Vy,lights_phong_fragment:Wy,lights_phong_pars_fragment:qy,lights_physical_fragment:Xy,lights_physical_pars_fragment:Yy,lights_fragment_begin:Ky,lights_fragment_maps:Zy,lights_fragment_end:$y,lightprobes_pars_fragment:Jy,logdepthbuf_fragment:jy,logdepthbuf_pars_fragment:Qy,logdepthbuf_pars_vertex:t_,logdepthbuf_vertex:e_,map_fragment:n_,map_pars_fragment:i_,map_particle_fragment:s_,map_particle_pars_fragment:r_,metalnessmap_fragment:a_,metalnessmap_pars_fragment:o_,morphinstance_vertex:l_,morphcolor_vertex:c_,morphnormal_vertex:u_,morphtarget_pars_vertex:h_,morphtarget_vertex:f_,normal_fragment_begin:d_,normal_fragment_maps:p_,normal_pars_fragment:m_,normal_pars_vertex:g_,normal_vertex:v_,normalmap_pars_fragment:x_,clearcoat_normal_fragment_begin:y_,clearcoat_normal_fragment_maps:__,clearcoat_pars_fragment:M_,iridescence_pars_fragment:b_,opaque_fragment:S_,packing:E_,premultiplied_alpha_fragment:w_,project_vertex:T_,dithering_fragment:A_,dithering_pars_fragment:R_,roughnessmap_fragment:C_,roughnessmap_pars_fragment:P_,shadowmap_pars_fragment:I_,shadowmap_pars_vertex:D_,shadowmap_vertex:k_,shadowmask_pars_fragment:L_,skinbase_vertex:U_,skinning_pars_vertex:N_,skinning_vertex:F_,skinnormal_vertex:z_,specularmap_fragment:B_,specularmap_pars_fragment:O_,tonemapping_fragment:H_,tonemapping_pars_fragment:G_,transmission_fragment:V_,transmission_pars_fragment:W_,uv_pars_fragment:q_,uv_pars_vertex:X_,uv_vertex:Y_,worldpos_vertex:K_,background_vert:Z_,background_frag:$_,backgroundCube_vert:J_,backgroundCube_frag:j_,cube_vert:Q_,cube_frag:tM,depth_vert:eM,depth_frag:nM,distance_vert:iM,distance_frag:sM,equirect_vert:rM,equirect_frag:aM,linedashed_vert:oM,linedashed_frag:lM,meshbasic_vert:cM,meshbasic_frag:uM,meshlambert_vert:hM,meshlambert_frag:fM,meshmatcap_vert:dM,meshmatcap_frag:pM,meshnormal_vert:mM,meshnormal_frag:gM,meshphong_vert:vM,meshphong_frag:xM,meshphysical_vert:yM,meshphysical_frag:_M,meshtoon_vert:MM,meshtoon_frag:bM,points_vert:SM,points_frag:EM,shadow_vert:wM,shadow_frag:TM,sprite_vert:AM,sprite_frag:RM},Mi=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new eo(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:aa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:ia});r.uniforms.tEquirect.value=e;let a=new Lt(s,r),o=e.minFilter;return e.minFilter===je&&(e.minFilter=Re),new hi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},gh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hi(1,10,null),this._boxMesh=new Lt(new eo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$s||t.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=z0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vh(i,t,e){return new Mi(i,{minFilter:je,generateMipmaps:t,type:on,colorSpace:$r,depthBuffer:e})}function ho(i,t,e){return new Nt({name:i,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:dn,blending:ia,depthTest:!1,depthWrite:!1})}function z0(i){return ho(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function B0(i){return ho(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var CM=256,O0=256,PM=512,Hd=class{constructor(t){this._cubeMapGenerator=new gh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dh(6/r),16),CM),o=Math.min(2*a,O0),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vh(a,!1,!1),n.texture.minFilter=Re);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=IM());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$s||t.mapping===_r?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dh(s),O0),PM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function IM(){return ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ts={basic:{uniforms:Xn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:Xn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:Xn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:Xn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:Xn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:Xn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:Xn([Pt.points,Pt.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:Xn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:Xn([Pt.common,Pt.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:Xn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:Xn([Pt.sprite,Pt.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:Xn([Pt.common,Pt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:Xn([Pt.lights,Pt.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Ts.physical={uniforms:Xn([Ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var ph={r:0,b:0,g:0},DM=new _e,ag=new de;ag.set(-1,0,0,0,1,0,0,0,1);function kM(i,t,e,n,s,r){let a=new Ie(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,f=new WeakMap,p=null;function v(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let y=S.mapping;(y===$s||y===_r||y===Dl||y===kl)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(M):S=t.get(S)}return S}function m(M){let S=M.background,y=f.get(M);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(M,y));let E=M.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==E){let w=S.image;if(!(w&&(S.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;p===null&&(p=new Hd(i)),y.renderTarget=p.fromTexture(S,E,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=E}return y.renderTarget.texture}function g(M){let S=!1,y=v(M);y===null?b(a,o):y&&y.isColor&&(b(y,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,S){let y=v(S);y&&y.isCubeTexture?(c===void 0&&(c=new Lt(new eo(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:aa(Ts.backgroundCube.uniforms),vertexShader:Ts.backgroundCube.vertexShader,fragmentShader:Ts.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(DM.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ag),c.material.toneMapped=Pe.getTransfer(y.colorSpace)!==Ve,(u!==y||h!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Lt(new $i(2,2),new Nt({name:"BackgroundMaterial",uniforms:aa(Ts.background.uniforms),vertexShader:Ts.background.vertexShader,fragmentShader:Ts.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(y.colorSpace)!==Ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function b(M,S){M.getRGB(ph,Pd(i)),e.buffers.color.setClear(ph.r,ph.g,ph.b,S,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,b(a,o)},render:g,addToRenderList:_,dispose:x}}function LM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(R,P,A,D,B){let U=!1,k=h(R,D,A,P);r!==k&&(r=k,c(r.object)),U=f(R,D,A,B),U&&p(R,D,A,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,x(R,P,A,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,P,A,D){let B=D.wireframe===!0,U=n[P.id];U===void 0&&(U={},n[P.id]=U);let k=R.isInstancedMesh===!0?R.id:0,N=U[k];N===void 0&&(N={},U[k]=N);let F=N[A.id];F===void 0&&(F={},N[A.id]=F);let H=F[B];return H===void 0&&(H=d(l()),F[B]=H),H}function d(R){let P=[],A=[],D=[];for(let B=0;B<e;B++)P[B]=0,A[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:A,attributeDivisors:D,object:R,attributes:{},index:null}}function f(R,P,A,D){let B=r.attributes,U=P.attributes,k=0,N=A.getAttributes();for(let F in N)if(N[F].location>=0){let Y=B[F],W=U[F];if(W===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),Y===void 0||Y.attribute!==W||W&&Y.data!==W.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function p(R,P,A,D){let B={},U=P.attributes,k=0,N=A.getAttributes();for(let F in N)if(N[F].location>=0){let Y=U[F];Y===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor));let W={};W.attribute=Y,Y&&Y.data&&(W.data=Y.data),B[F]=W,k++}r.attributes=B,r.attributesNum=k,r.index=D}function v(){let R=r.newAttributes;for(let P=0,A=R.length;P<A;P++)R[P]=0}function m(R){g(R,0)}function g(R,P){let A=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;A[R]=1,D[R]===0&&(i.enableVertexAttribArray(R),D[R]=1),B[R]!==P&&(i.vertexAttribDivisor(R,P),B[R]=P)}function _(){let R=r.newAttributes,P=r.enabledAttributes;for(let A=0,D=P.length;A<D;A++)P[A]!==R[A]&&(i.disableVertexAttribArray(A),P[A]=0)}function b(R,P,A,D,B,U,k){k===!0?i.vertexAttribIPointer(R,P,A,B,U):i.vertexAttribPointer(R,P,A,D,B,U)}function x(R,P,A,D){v();let B=D.attributes,U=A.getAttributes(),k=P.defaultAttributeValues;for(let N in U){let F=U[N];if(F.location>=0){let H=B[N];if(H===void 0&&(N==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),N==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),H!==void 0){let Y=H.normalized,W=H.itemSize,tt=t.get(H);if(tt===void 0)continue;let q=tt.buffer,O=tt.type,Z=tt.bytesPerElement,rt=O===i.INT||O===i.UNSIGNED_INT||H.gpuType===Iu;if(H.isInterleavedBufferAttribute){let it=H.data,ht=it.isInterleavedBuffer===!0?it.stride:it.itemSize,Gt=H.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let xt=0;xt<F.locationSize;xt++)g(F.location+xt,it.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let xt=0;xt<F.locationSize;xt++)m(F.location+xt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let xt=0;xt<F.locationSize;xt++)b(F.location+xt,W/F.locationSize,O,Y,ht*Z,(Gt+W/F.locationSize*xt)*Z,rt)}else{if(H.isInstancedBufferAttribute){for(let it=0;it<F.locationSize;it++)g(F.location+it,H.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let it=0;it<F.locationSize;it++)m(F.location+it);i.bindBuffer(i.ARRAY_BUFFER,q);for(let it=0;it<F.locationSize;it++)b(F.location+it,W/F.locationSize,O,Y,W*Z,W/F.locationSize*it*Z,rt)}}else if(k!==void 0){let Y=k[N];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(F.location,Y);break;case 3:i.vertexAttrib3fv(F.location,Y);break;case 4:i.vertexAttrib4fv(F.location,Y);break;default:i.vertexAttrib1fv(F.location,Y)}}}}_()}function M(){w();for(let R in n){let P=n[R];for(let A in P){let D=P[A];for(let B in D){let U=D[B];for(let k in U)u(U[k].object),delete U[k];delete D[B]}}delete n[R]}}function S(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let A in P){let D=P[A];for(let B in D){let U=D[B];for(let k in U)u(U[k].object),delete U[k];delete D[B]}}delete n[R.id]}function y(R){for(let P in n){let A=n[P];for(let D in A){let B=A[D];if(B[R.id]===void 0)continue;let U=B[R.id];for(let k in U)u(U[k].object),delete U[k];delete B[R.id]}}}function E(R){for(let P in n){let A=n[P],D=R.isInstancedMesh===!0?R.id:0,B=A[D];if(B!==void 0){for(let U in B){let k=B[U];for(let N in k)u(k[N].object),delete k[N];delete B[U]}delete A[D],Object.keys(A).length===0&&delete n[P]}}}function w(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function UM(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function NM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Fn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==pn&&y!==ti&&!E&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(se("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:x,maxSamples:M,samples:S}}function FM(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Zi,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,b=_*4,x=g.clippingState||null;l.value=x,x=u(p,d,b,f);for(let M=0;M!==b;++M)x[M]=e[M];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,x=f;b!==v;++b,x+=4)a.copy(h[b]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var H0=256,zM=3,BM=20,og=256,lg=16,OM=3,HM=new V,GM=new Ie,xh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=HM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(GM));let m=new hi(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(H0,dh(t))}_fromTexture(t,e){t.mapping===$s||t.mapping===_r?this._setSize(t.image.length===0?H0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vh(t,!1,!1),n=Math.log2(t)-zM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=VM(),this._integrationMaterial=WM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-OM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(og*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function VM(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${og}u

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
	`)}function WM(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lg}},`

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
	`)}function qM(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${BM}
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
	`)}function XM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Dl||f===kl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new Mi(p.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Dl||f===kl,v=f===$s||f===_r;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new xh(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new xh(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===Dl?d.mapping=$s:f===kl&&(d.mapping=_r),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function YM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gs("WebGLRenderer: "+n+" extension not supported."),s}}}function KM(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,b=m.count>=65535?ml:pl,x=new b(Math.ceil(_/3)*6,1),M=x.array;if(v!==null){let y=v.array;g=v.version;for(let E=0,w=0;E<_;E+=3){let T=y[E+0],R=y[E+1],P=y[E+2];M[w++]=T,M[w++]=R,M[w++]=R,M[w++]=P,M[w++]=P,M[w++]=T}}else{g=m.version;for(let y=0,E=0;y<_;y+=3){let w=y+0,T=y+1,R=y+2;M[E++]=w,M[E++]=T,M[E++]=T,M[E++]=R,M[E++]=R,M[E++]=w}}x.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,x)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function ZM(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function $M(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function JM(i,t,e){let n=new WeakMap,s=new re;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let w=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let x=o.attributes.position.count*b,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*M*4*h),y=new Jr(S,x,M,h);y.type=ti,y.needsUpdate=!0;let E=b*4;for(let T=0;T<h;T++){let R=m[T],P=g[T],A=_[T],D=x*M*4*T;for(let B=0;B<R.count;B++){let U=B*E;f===!0&&(s.fromBufferAttribute(R,B),S[D+U+0]=s.x,S[D+U+1]=s.y,S[D+U+2]=s.z,S[D+U+3]=0),p===!0&&(s.fromBufferAttribute(P,B),S[D+U+4]=s.x,S[D+U+5]=s.y,S[D+U+6]=s.z,S[D+U+7]=0),v===!0&&(s.fromBufferAttribute(A,B),S[D+U+8]=s.x,S[D+U+9]=s.y,S[D+U+10]=s.z,S[D+U+11]=A.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new wt(x,M)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function jM(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var QM={[ld]:"LINEAR_TONE_MAPPING",[cd]:"REINHARD_TONE_MAPPING",[ud]:"CINEON_TONE_MAPPING",[hd]:"ACES_FILMIC_TONE_MAPPING",[dd]:"AGX_TONE_MAPPING",[pd]:"NEUTRAL_TONE_MAPPING",[fd]:"CUSTOM_TONE_MAPPING"};function t2(i,t,e,n,s,r){let a=new $e(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new pe;u.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new fe([0,2,0,0,2,0],2));let h=new pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Lt(u,h),f=new Ii(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,b=[],x=!1,M=performance.now();this.setSize=function(S,y){a.setSize(S,y),o!==null&&o.setSize(S,y),l!==null&&l.setSize(S,y);for(let E=0;E<b.length;E++){let w=b[E];w.setSize&&w.setSize(S,y)}},this.setEffects=function(S){b=S,x=b.length>0&&b[0].isRenderPass===!0;let y=a.width,E=a.height;b.length>0&&o===null&&(o=new $e(y,E,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new $e(y,E,{type:on,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(T=>T.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Qn(y,E),r===!0&&(c.format=Ss,c.type=ra)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let T=0;T<b.length;T++){let R=b[T];R.setSize&&R.setSize(y,E),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,y){if(m||S.toneMapping===ki&&b.length===0)return!1;if(_=y,y!==null){let E=y.width,w=y.height;(a.width!==E||a.height!==w)&&this.setSize(E,w)}return x===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=ki,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=g,m=!0;let y=performance.now(),E=(y-M)/1e3;M=y;let w=a,T=o;for(let R=0;R<b.length;R++){let P=b[R];P.enabled!==!1&&(P.render(S,T,w,E),P.needsSwap!==!1&&(w=T,T=T===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,h.defines={},Pe.getTransfer(p)===Ve&&(h.defines.SRGB_TRANSFER="");let R=QM[v];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,S.setRenderTarget(_),S.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var cg=new Un,ug=new Qn(1,1),hg=new xl(1),fg=new Jr,dg=new ja,pg=new gl,G0=[],V0=[],W0=new Float32Array(16),q0=new Float32Array(9),X0=new Float32Array(4);function fo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=G0[s];if(r===void 0&&(r=new Float32Array(s),G0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function An(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _h(i,t){let e=V0[t];e===void 0&&(e=new Int32Array(t),V0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2fv(this.addr,t),An(e,t)}}function i2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;i.uniform3fv(this.addr,t),An(e,t)}}function s2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4fv(this.addr,t),An(e,t)}}function r2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;X0.set(n),i.uniformMatrix2fv(this.addr,!1,X0),An(e,n)}}function a2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;q0.set(n),i.uniformMatrix3fv(this.addr,!1,q0),An(e,n)}}function o2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),An(e,t)}else{if(Tn(e,n))return;W0.set(n),i.uniformMatrix4fv(this.addr,!1,W0),An(e,n)}}function l2(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2iv(this.addr,t),An(e,t)}}function u2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3iv(this.addr,t),An(e,t)}}function h2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4iv(this.addr,t),An(e,t)}}function f2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function d2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;i.uniform2uiv(this.addr,t),An(e,t)}}function p2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;i.uniform3uiv(this.addr,t),An(e,t)}}function m2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;i.uniform4uiv(this.addr,t),An(e,t)}}function Mh(i){return i.version===0&&(i.compareFunction=wd,i.needsUpdate=!0),i}function g2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mh(ug):r=cg,e.setTexture2D(t||r,s)}function v2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dg,s)}function x2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mh(hg):r=pg,e.setTextureCube(t||r,s)}function y2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fg,s)}function _2(i){switch(i){case 5126:return e2;case 35664:return n2;case 35665:return i2;case 35666:return s2;case 35674:return r2;case 35675:return a2;case 35676:return o2;case 5124:case 35670:return l2;case 35667:case 35671:return c2;case 35668:case 35672:return u2;case 35669:case 35673:return h2;case 5125:return f2;case 36294:return d2;case 36295:return p2;case 36296:return m2;case 35678:case 36198:case 36298:case 36306:case 35682:return g2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return x2;case 36289:case 36303:case 36311:case 36292:return y2}}function M2(i,t){i.uniform1fv(this.addr,t)}function b2(i,t){let e=fo(t,this.size,2);i.uniform2fv(this.addr,e)}function S2(i,t){let e=fo(t,this.size,3);i.uniform3fv(this.addr,e)}function E2(i,t){let e=fo(t,this.size,4);i.uniform4fv(this.addr,e)}function w2(i,t){let e=fo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function T2(i,t){let e=fo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function A2(i,t){let e=fo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R2(i,t){i.uniform1iv(this.addr,t)}function C2(i,t){i.uniform2iv(this.addr,t)}function P2(i,t){i.uniform3iv(this.addr,t)}function I2(i,t){i.uniform4iv(this.addr,t)}function D2(i,t){i.uniform1uiv(this.addr,t)}function k2(i,t){i.uniform2uiv(this.addr,t)}function L2(i,t){i.uniform3uiv(this.addr,t)}function U2(i,t){i.uniform4uiv(this.addr,t)}function N2(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mh(ug):a=cg;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function F2(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dg,r[a])}function z2(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mh(hg):a=pg;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function B2(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);Tn(n,r)||(i.uniform1iv(this.addr,r),An(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fg,r[a])}function O2(i){switch(i){case 5126:return M2;case 35664:return b2;case 35665:return S2;case 35666:return E2;case 35674:return w2;case 35675:return T2;case 35676:return A2;case 5124:case 35670:return R2;case 35667:case 35671:return C2;case 35668:case 35672:return P2;case 35669:case 35673:return I2;case 5125:return D2;case 36294:return k2;case 36295:return L2;case 36296:return U2;case 35678:case 36198:case 36298:case 36306:case 35682:return N2;case 35679:case 36299:case 36307:return F2;case 35680:case 36300:case 36308:case 36293:return z2;case 36289:case 36303:case 36311:case 36292:return B2}}var Gd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_2(e.type)}},Vd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O2(e.type)}},Wd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bd=/(\w+)(\])?(\[|\.)?/g;function Y0(i,t){i.seq.push(t),i.map[t.id]=t}function H2(i,t,e){let n=i.name,s=n.length;for(Bd.lastIndex=0;;){let r=Bd.exec(n),a=Bd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Y0(e,c===void 0?new Gd(o,i,t):new Vd(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Wd(o),Y0(e,h)),e=h}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);H2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function K0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G2=37297,V2=0;function W2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Z0=new de;function q2(i){Pe._getMatrix(Z0,Pe.workingColorSpace,i);let t=`mat3( ${Z0.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case cl:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+W2(i.getShaderSource(t),o)}else return r}function X2(i,t){let e=q2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y2={[ld]:"Linear",[cd]:"Reinhard",[ud]:"Cineon",[hd]:"ACESFilmic",[dd]:"AgX",[pd]:"Neutral",[fd]:"Custom"};function K2(i,t){let e=Y2[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mh=new V;function Z2(){Pe.getLuminanceCoefficients(mh);let i=mh.x.toFixed(4),t=mh.y.toFixed(4),e=mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gl).join(`
`)}function J2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gl(i){return i!==""}function J0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function j0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q2=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(i){return i.replace(Q2,tb)}function tb(i,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qd(e)}var eb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q0(i){return i.replace(eb,nb)}function nb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tg(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ib={[Il]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function sb(i){return ib[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rb={[_r]:"ENVMAP_MODE_REFRACTION"};function ab(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ob={[od]:"ENVMAP_BLENDING_MULTIPLY",[p0]:"ENVMAP_BLENDING_MIX",[m0]:"ENVMAP_BLENDING_ADD"};function lb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ob[i.combine]||"ENVMAP_BLENDING_NONE"}function cb(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ab(e),h=lb(e),d=$2(e),f=J2(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Gl).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Gl).join(`
`),m.length>0&&(m+=`
`)):(v=[tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gl).join(`
`),m=[tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Se.tonemapping_pars_fragment:"",e.toneMapping!==ki?K2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,X2("linearToOutputTexel",e.outputColorSpace),Z2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gl).join(`
`)),a=qd(a),a=J0(a,e),a=j0(a,e),o=qd(o),o=J0(o,e),o=j0(o,e),a=Q0(a),o=Q0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,b=g+m+o,x=K0(s,s.VERTEX_SHADER,_),M=K0(s,s.FRAGMENT_SHADER,b);s.attachShader(p,x),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(x)||"",A=s.getShaderInfoLog(M)||"",D=R.trim(),B=P.trim(),U=A.trim(),k=!0,N=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,x,M);else{let F=$0(s,x,"vertex"),H=$0(s,M,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+F+`
`+H)}else D!==""?se("WebGLProgram: Program Info Log:",D):(B===""||U==="")&&(N=!1);N&&(T.diagnostics={runnable:k,programLog:D,vertexShader:{log:B,prefix:v},fragmentShader:{log:U,prefix:m}})}s.deleteShader(x),s.deleteShader(M),y=new uo(s,p),E=j2(s,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(p,G2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=M,this}var ub=0,Xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yd(t),e.set(t,n)),n}},Yd=class{constructor(t){this.id=ub++,this.code=t,this.usedTimes=0}};function hb(i){return i===Es||i===zl||i===Bl}function fb(i,t,e,n,s,r){let a=new fl,o=new Xd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,E,w,T,R,P){let A=T.fog,D=R.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||B,U),N=d[y.type],F=n.precision;y.precision!==null&&(F=n.getMaxPrecision(y.precision),F!==y.precision&&se("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Y=H!==void 0?H.length:0,W=0;D.morphAttributes.position!==void 0&&(W=1),D.morphAttributes.normal!==void 0&&(W=2),D.morphAttributes.color!==void 0&&(W=3);let tt,q,O,Z;if(N){let St=Ts[N];tt=St.vertexShader,q=St.fragmentShader}else{tt=y.vertexShader,q=y.fragmentShader;let St=o.getVertexShaderStage(y),xe=o.getFragmentShaderStage(y);o.update(y,St,xe),O=St.id,Z=xe.id}let rt=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),ht=R.isInstancedMesh===!0,Gt=R.isBatchedMesh===!0,xt=!!y.map,mt=!!y.matcap,Dt=!!k,Tt=Dt&&k.isPMREMTexture===!0,Rt=!!y.aoMap,Xt=!!y.lightMap,te=!!y.bumpMap&&y.wireframe===!1,It=!!y.normalMap,ee=!!y.displacementMap,qt=!!y.emissiveMap,Ae=!!y.metalnessMap,We=!!y.roughnessMap,Yt=y.anisotropy>0,G=y.clearcoat>0,ye=y.diffuseRoughness>0,ne=y.dispersion>0,jt=y.retroreflectivity>0,dt=y.iridescence>0,ve=y.sheen>0,Bt=y.transmission>0,Ot=Yt&&!!y.anisotropyMap,L=G&&!!y.clearcoatMap,C=G&&!!y.clearcoatNormalMap,K=G&&!!y.clearcoatRoughnessMap,ct=ye&&!!y.diffuseRoughnessMap,at=dt&&!!y.iridescenceMap,ot=dt&&!!y.iridescenceThicknessMap,J=ve&&!!y.sheenColorMap,et=ve&&!!y.sheenRoughnessMap,j=!!y.specularMap,pt=!!y.specularColorMap,vt=!!y.specularIntensityMap,z=Bt&&!!y.transmissionMap,nt=Bt&&!!y.thicknessMap,ut=!!y.gradientMap,ft=!!y.alphaMap,yt=y.alphaTest>0,_t=!!y.alphaHash,Vt=!!y.extensions,lt=ki;y.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let Qt=Tt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,At={shaderID:N,shaderType:y.type,shaderName:y.name,vertexShader:tt,fragmentShader:q,defines:y.defines,customVertexShaderID:O,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:Gt,batchingColor:Gt&&R._colorsTexture!==null,instancing:ht,instancingColor:ht&&R.instanceColor!==null,instancingMorph:ht&&R.morphTexture!==null,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:xt,matcap:mt,envMap:Dt,envMapMode:Dt&&k.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?Qt.length-1:null,envMapSize:Tt?Qt[0].width:null,aoMap:Rt,lightMap:Xt,bumpMap:te,normalMap:It,displacementMap:ee,emissiveMap:qt,normalMapObjectSpace:It&&y.normalMapType===x0,normalMapTangentSpace:It&&y.normalMapType===Sd,packedNormalMap:It&&y.normalMapType===Sd&&hb(y.normalMap.format),metalnessMap:Ae,roughnessMap:We,anisotropy:Yt,anisotropyMap:Ot,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:K,diffuseRoughness:ye,diffuseRoughnessMap:ct,dispersion:ne,retroreflection:jt,iridescence:dt,iridescenceMap:at,iridescenceThicknessMap:ot,sheen:ve,sheenColorMap:J,sheenRoughnessMap:et,specularMap:j,specularColorMap:pt,specularIntensityMap:vt,transmission:Bt,transmissionMap:z,thicknessMap:nt,gradientMap:ut,opaque:y.transparent===!1&&y.blending===ao&&y.alphaToCoverage===!1,alphaMap:ft,alphaTest:yt,alphaHash:_t,combine:y.combine,mapUv:xt&&f(y.map.channel),aoMapUv:Rt&&f(y.aoMap.channel),lightMapUv:Xt&&f(y.lightMap.channel),bumpMapUv:te&&f(y.bumpMap.channel),normalMapUv:It&&f(y.normalMap.channel),displacementMapUv:ee&&f(y.displacementMap.channel),emissiveMapUv:qt&&f(y.emissiveMap.channel),metalnessMapUv:Ae&&f(y.metalnessMap.channel),roughnessMapUv:We&&f(y.roughnessMap.channel),anisotropyMapUv:Ot&&f(y.anisotropyMap.channel),clearcoatMapUv:L&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:J&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(y.sheenRoughnessMap.channel),specularMapUv:j&&f(y.specularMap.channel),specularColorMapUv:pt&&f(y.specularColorMap.channel),specularIntensityMapUv:vt&&f(y.specularIntensityMap.channel),transmissionMapUv:z&&f(y.transmissionMap.channel),thicknessMapUv:nt&&f(y.thicknessMap.channel),alphaMapUv:ft&&f(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(It||Yt),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(xt||ft),fog:!!A,useFog:y.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&It===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:it,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:W,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:xt&&y.map.isVideoTexture===!0&&Pe.getTransfer(y.map.colorSpace)===Ve,decodeVideoTextureEmissive:qt&&y.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(y.emissiveMap.colorSpace)===Ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ae,flipSided:y.side===dn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Vt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&y.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function v(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)E.push(w),E.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(m(E,y),g(E,y)),E.push(y.customProgramCacheKey),E.join()}function m(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function g(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let E=d[y.type],w;if(E){let T=Ts[E];w=U0.clone(T.uniforms)}else w=y.uniforms;return w}function b(y,E){let w=u.get(E);return w!==void 0?++w.usedTimes:(w=new cb(i,E,y,s),c.push(w),u.set(E,w)),w}function x(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:x,releaseShaderCache:M,programs:c,dispose:S}}function db(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pb(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ng(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let b=o(d,f,p,v,m,g);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(d,f,p,v,m,g){let _=o(d,f,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(d,f){e.length>1&&e.sort(d||pb),n.length>1&&n.sort(f||eg),s.length>1&&s.sort(f||eg)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function mb(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ng,i.set(n,[a])):s>=r.length?(a=new ng,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function gb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Ie};break;case"SpotLight":e={position:new V,direction:new V,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":e={color:new Ie,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function vb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xb=0;function yb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _b(i){let t=new gb,e=vb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new _e,a=new _e;function o(c){let u=0,h=0,d=0,f=0,p=0,v=0,m=0,g=0,_=0,b=0,x=0,M=0,S=0,y=0,E=0,w=0;c.sort(yb);for(let R=0,P=c.length;R<P;R++){let A=c[R],D=A.color,B=A.intensity,U=A.distance,k=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Es?k=A.shadow.map.texture:k=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=D.r*B,h+=D.g*B,d+=D.b*B;else if(A.isSunLight){let N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let F=A.shadow,H=e.get(A);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[p]=H,n.sunShadowMap[p]=k;let Y=F.getViewportCount();for(let W=0;W<Y;W++)n.sunShadowMatrix[v+W]=F.getMatrix(W),n.sunShadowCascade[v+W]=F._cascadeData[W];v+=Y,p++}n.sun[f]=N,f++}else if(A.isDirectionalLight){let N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let F=A.shadow,H=e.get(A);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=A.shadow.matrix,M++}n.directional[m]=N,m++}else if(A.isSpotLight){let N=t.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(D).multiplyScalar(B),N.distance=U,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,n.spot[_]=N;let F=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,F.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[_]=F.matrix,A.castShadow){let H=e.get(A);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=k,y++}_++}else if(A.isRectAreaLight){let N=t.get(A);N.color.copy(D).multiplyScalar(B),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),n.rectArea[b]=N,b++}else if(A.isPointLight){let N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let F=A.shadow,H=e.get(A);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,H.shadowCameraNear=F.camera.near,H.shadowCameraFar=F.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=A.shadow.matrix,S++}n.point[g]=N,g++}else if(A.isHemisphereLight){let N=t.get(A);N.skyColor.copy(A.color).multiplyScalar(B),N.groundColor.copy(A.groundColor).multiplyScalar(B),n.hemi[x]=N,x++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==b||T.hemiLength!==x||T.numSunShadows!==p||T.numDirectionalShadows!==M||T.numPointShadows!==S||T.numSpotShadows!==y||T.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=g,n.hemi.length=x,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,T.sunLength=f,T.directionalLength=m,T.pointLength=g,T.spotLength=_,T.rectAreaLength=b,T.hemiLength=x,T.numSunShadows=p,T.numDirectionalShadows=M,T.numPointShadows=S,T.numSpotShadows=y,T.numSpotMaps=E,n.version=xb++)}function l(c,u){let h=0,d=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let x=c[_];if(x.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),h++}else if(x.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(x.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function ig(i){let t=new _b(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mb(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ig(i),t.set(s,[o])):r>=a.length?(o=new ig(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var bb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sb=`uniform sampler2D shadow_pass;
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
}`,Eb=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],wb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],sg=new _e,Hl=new V,Od=new V;function Tb(i,t,e){let n=new Qr,s=new wt,r=new wt,a=new re,o=new mu,l=new gu,c={},u=e.maxTextureSize,h={[bs]:dn,[dn]:bs,[ae]:ae},d=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:bb,fragmentShader:Sb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new pe;p.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Lt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Il;let g=this.type;this.render=function(S,y,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Qm&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Il);let w=i.getRenderTarget(),T=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ia),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let A=g!==this.type;A&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=S.length;D<B;D++){let U=S[D],k=U.shadow;if(k===void 0){se("WebGLShadowMap:",U,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let N=k.getFrameExtents();s.multiply(N),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/N.x),s.x=r.x*N.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/N.y),s.y=r.y*N.y,k.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=F,k.map===null||A===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ro){if(U.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new $e(s.x,s.y,{format:Es,type:on,minFilter:Re,magFilter:Re,generateMipmaps:!1}),k.map.texture.name=U.name+".shadowMap",k.map.depthTexture=new Qn(s.x,s.y,ti),k.map.depthTexture.name=U.name+".shadowMapDepth",k.map.depthTexture.format=xs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ke,k.map.depthTexture.magFilter=Ke}else U.isPointLight?(k.map=new Mi(s.x),k.map.depthTexture=new xl(s.x,Nn)):(k.map=new $e(s.x,s.y),k.map.depthTexture=new Qn(s.x,s.y,Nn)),k.map.depthTexture.name=U.name+".shadowMap",k.map.depthTexture.format=xs,this.type===Il?(k.map.depthTexture.compareFunction=F?Ed:Ol,k.map.depthTexture.minFilter=Re,k.map.depthTexture.magFilter=Re):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ke,k.map.depthTexture.magFilter=Ke);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let H=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();U.isPointLight!==!0&&k.updateMatrices(U,E);let Y=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let W=0;W<H;W++){let tt=k.getCamera(W);if(U.isPointLight){let q=k.camera,O=k.matrix,Z=U.distance||q.far;Z!==q.far&&(q.far=Z,q.updateProjectionMatrix()),Hl.setFromMatrixPosition(U.matrixWorld),q.position.copy(Hl),Od.copy(q.position),Od.add(Eb[W]),q.up.copy(wb[W]),q.lookAt(Od),q.updateMatrixWorld(),O.makeTranslation(-Hl.x,-Hl.y,-Hl.z),sg.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(sg,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,W),i.clear();else{W===0&&(i.setRenderTarget(k.map),i.clear());let q=k.getViewport(W);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),P.viewport(a)}n=k.getFrustum(W),x(y,E,tt,U,Y,this.type)}k.isPointLightShadow!==!0&&this.type===ro&&_(k,E),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(w,T,R)};function _(S,y){let E=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new $e(s.x,s.y,{format:Es,type:on}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,E,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,E,f,v,null)}function b(S,y,E,w){let T=null,R=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)T=R;else if(T=E.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=T.uuid,A=y.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let B=D[A];B===void 0&&(B=T.clone(),D[A]=B,y.addEventListener("dispose",M)),T=B}if(T.visible=y.visible,T.wireframe=y.wireframe,w===ro?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:h[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=E}return T}function x(S,y,E,w,T,R){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===ro)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let D=t.update(S),B=S.material;if(Array.isArray(B)){let U=D.groups;for(let k=0,N=U.length;k<N;k++){let F=U[k],H=B[F.materialIndex];if(H&&H.visible){let Y=b(S,H,w,R);S.onBeforeShadow(i,S,y,E,D,Y,F),i.renderBufferDirect(E,null,D,Y,S,F),S.onAfterShadow(i,S,y,E,D,Y,F)}}}else if(B.visible){let U=b(S,B,w,R);S.onBeforeShadow(i,S,y,E,D,U,null),i.renderBufferDirect(E,null,D,U,S,null),S.onAfterShadow(i,S,y,E,D,U,null)}}let A=S.children;for(let D=0,B=A.length;D<B;D++)x(A[D],y,E,w,T,R)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let w=c[E],T=S.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function Ab(i,t){function e(){let z=!1,nt=new re,ut=null,ft=new re(0,0,0,0);return{setMask:function(yt){ut!==yt&&!z&&(i.colorMask(yt,yt,yt,yt),ut=yt)},setLocked:function(yt){z=yt},setClear:function(yt,_t,Vt,lt,Qt){Qt===!0&&(yt*=lt,_t*=lt,Vt*=lt),nt.set(yt,_t,Vt,lt),ft.equals(nt)===!1&&(i.clearColor(yt,_t,Vt,lt),ft.copy(nt))},reset:function(){z=!1,ut=null,ft.set(-1,0,0,0)}}}function n(){let z=!1,nt=!1,ut=null,ft=null,yt=null;return{setReversed:function(_t){if(nt!==_t){let Vt=t.get("EXT_clip_control");_t?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),nt=_t;let lt=yt;yt=null,this.setClear(lt)}},getReversed:function(){return nt},setTest:function(_t){_t?it(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(_t){ut!==_t&&!z&&(i.depthMask(_t),ut=_t)},setFunc:function(_t){if(nt&&(_t=C0[_t]),ft!==_t){switch(_t){case Yc:i.depthFunc(i.NEVER);break;case Kc:i.depthFunc(i.ALWAYS);break;case Zc:i.depthFunc(i.LESS);break;case Za:i.depthFunc(i.LEQUAL);break;case $c:i.depthFunc(i.EQUAL);break;case Jc:i.depthFunc(i.GEQUAL);break;case jc:i.depthFunc(i.GREATER);break;case Qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=_t}},setLocked:function(_t){z=_t},setClear:function(_t){yt!==_t&&(yt=_t,nt&&(_t=1-_t),i.clearDepth(_t))},reset:function(){z=!1,ut=null,ft=null,yt=null,nt=!1}}}function s(){let z=!1,nt=null,ut=null,ft=null,yt=null,_t=null,Vt=null,lt=null,Qt=null;return{setTest:function(At){z||(At?it(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(At){nt!==At&&!z&&(i.stencilMask(At),nt=At)},setFunc:function(At,St,xe){(ut!==At||ft!==St||yt!==xe)&&(i.stencilFunc(At,St,xe),ut=At,ft=St,yt=xe)},setOp:function(At,St,xe){(_t!==At||Vt!==St||lt!==xe)&&(i.stencilOp(At,St,xe),_t=At,Vt=St,lt=xe)},setLocked:function(At){z=At},setClear:function(At){Qt!==At&&(i.clearStencil(At),Qt=At)},reset:function(){z=!1,nt=null,ut=null,ft=null,yt=null,_t=null,Vt=null,lt=null,Qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,x=null,M=null,S=null,y=null,E=new Ie(0,0,0),w=0,T=!1,R=null,P=null,A=null,D=null,B=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,N=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=N>=1):F.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=N>=2);let H=null,Y={},W=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),q=new re().fromArray(W),O=new re().fromArray(tt);function Z(z,nt,ut,ft){let yt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(z,_t),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<ut;Vt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(nt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return _t}let rt={};rt[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(Za),It(!1),ee(nd),it(i.CULL_FACE),Xt(ia);function it(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function ht(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Gt(z,nt){return z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===nt&&d[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),d[i.DRAW_FRAMEBUFFER]=nt,d[i.READ_FRAMEBUFFER]=nt,!0):d[z]===nt?!1:(i.bindFramebuffer(z,nt),d[z]=nt,!0)}function xt(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),d[z]||null}function mt(z,nt){let ut=p,ft=!1;if(z){ut=f.get(nt),ut===void 0&&(ut=[],f.set(nt,ut));let yt=z.textures;if(ut.length!==yt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Vt=yt.length;_t<Vt;_t++)ut[_t]=i.COLOR_ATTACHMENT0+_t;ut.length=yt.length,ft=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ut)}function Dt(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let Tt={[sa]:i.FUNC_ADD,[t0]:i.FUNC_SUBTRACT,[e0]:i.FUNC_REVERSE_SUBTRACT};Tt[n0]=i.MIN,Tt[i0]=i.MAX;let Rt={[oo]:i.ZERO,[ji]:i.ONE,[s0]:i.SRC_COLOR,[ad]:i.SRC_ALPHA,[c0]:i.SRC_ALPHA_SATURATE,[Cu]:i.DST_COLOR,[a0]:i.DST_ALPHA,[r0]:i.ONE_MINUS_SRC_COLOR,[Qi]:i.ONE_MINUS_SRC_ALPHA,[l0]:i.ONE_MINUS_DST_COLOR,[o0]:i.ONE_MINUS_DST_ALPHA,[u0]:i.CONSTANT_COLOR,[h0]:i.ONE_MINUS_CONSTANT_COLOR,[f0]:i.CONSTANT_ALPHA,[d0]:i.ONE_MINUS_CONSTANT_ALPHA};function Xt(z,nt,ut,ft,yt,_t,Vt,lt,Qt,At){if(z===ia){m===!0&&(ht(i.BLEND),m=!1);return}if(m===!1&&(it(i.BLEND),m=!0),z!==Di){if(z!==g||At!==T){if((_!==sa||M!==sa)&&(i.blendEquation(i.FUNC_ADD),_=sa,M=sa),At)switch(z){case ao:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case id:i.blendFunc(i.ONE,i.ONE);break;case sd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",z);break}else switch(z){case ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case id:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sd:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rd:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",z);break}b=null,x=null,S=null,y=null,E.set(0,0,0),w=0,g=z,T=At}return}yt=yt||nt,_t=_t||ut,Vt=Vt||ft,(nt!==_||yt!==M)&&(i.blendEquationSeparate(Tt[nt],Tt[yt]),_=nt,M=yt),(ut!==b||ft!==x||_t!==S||Vt!==y)&&(i.blendFuncSeparate(Rt[ut],Rt[ft],Rt[_t],Rt[Vt]),b=ut,x=ft,S=_t,y=Vt),(lt.equals(E)===!1||Qt!==w)&&(i.blendColor(lt.r,lt.g,lt.b,Qt),E.copy(lt),w=Qt),g=z,T=!1}function te(z,nt){z.side===ae?ht(i.CULL_FACE):it(i.CULL_FACE);let ut=z.side===dn;nt&&(ut=!ut),It(ut),z.blending===ao&&z.transparent===!1?Xt(ia):Xt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ft=z.stencilWrite;o.setTest(ft),ft&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ae(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(z){R!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),R=z)}function ee(z){z!==Jm?(it(i.CULL_FACE),z!==P&&(z===nd?i.cullFace(i.BACK):z===jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),P=z}function qt(z){z!==A&&(k&&i.lineWidth(z),A=z)}function Ae(z,nt,ut){z?(it(i.POLYGON_OFFSET_FILL),(D!==nt||B!==ut)&&(D=nt,B=ut,a.getReversed()&&(nt=-nt,ut=-ut),i.polygonOffset(nt,ut))):ht(i.POLYGON_OFFSET_FILL)}function We(z){z?it(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Yt(z){z===void 0&&(z=i.TEXTURE0+U-1),H!==z&&(i.activeTexture(z),H=z)}function G(z,nt,ut){ut===void 0&&(H===null?ut=i.TEXTURE0+U-1:ut=H);let ft=Y[ut];ft===void 0&&(ft={type:void 0,texture:void 0},Y[ut]=ft),(ft.type!==z||ft.texture!==nt)&&(H!==ut&&(i.activeTexture(ut),H=ut),i.bindTexture(z,nt||rt[z]),ft.type=z,ft.texture=nt)}function ye(){let z=Y[H];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(z){le("WebGLState:",z)}}function jt(){try{i.compressedTexImage3D(...arguments)}catch(z){le("WebGLState:",z)}}function dt(){try{i.texSubImage2D(...arguments)}catch(z){le("WebGLState:",z)}}function ve(){try{i.texSubImage3D(...arguments)}catch(z){le("WebGLState:",z)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){le("WebGLState:",z)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(z){le("WebGLState:",z)}}function L(){try{i.texStorage2D(...arguments)}catch(z){le("WebGLState:",z)}}function C(){try{i.texStorage3D(...arguments)}catch(z){le("WebGLState:",z)}}function K(){try{i.texImage2D(...arguments)}catch(z){le("WebGLState:",z)}}function ct(){try{i.texImage3D(...arguments)}catch(z){le("WebGLState:",z)}}function at(z){return h[z]!==void 0?h[z]:i.getParameter(z)}function ot(z,nt){h[z]!==nt&&(i.pixelStorei(z,nt),h[z]=nt)}function J(z){q.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),q.copy(z))}function et(z){O.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),O.copy(z))}function j(z,nt){let ut=c.get(nt);ut===void 0&&(ut=new WeakMap,c.set(nt,ut));let ft=ut.get(z);ft===void 0&&(ft=i.getUniformBlockIndex(nt,z.name),i.uniformBlockBinding(nt,ft,ft),ut.set(z,ft))}function pt(z,nt,ut){let yt=c.get(nt).get(z);l[yt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,ut),l[yt]=ut)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,Y={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,x=null,M=null,S=null,y=null,E=new Ie(0,0,0),w=0,T=!1,R=null,P=null,A=null,D=null,B=null,q.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:ht,bindFramebuffer:Gt,getBoundFramebuffer:xt,drawBuffers:mt,useProgram:Dt,setBlending:Xt,setMaterial:te,setFlipSided:It,setCullFace:ee,setLineWidth:qt,setPolygonOffset:Ae,setScissorTest:We,activeTexture:Yt,bindTexture:G,unbindTexture:ye,compressedTexImage2D:ne,compressedTexImage3D:jt,texImage2D:K,texImage3D:ct,pixelStorei:ot,getParameter:at,updateUBOMapping:j,uniformBlockBinding:pt,texStorage2D:L,texStorage3D:C,texSubImage2D:dt,texSubImage3D:ve,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ot,scissor:J,viewport:et,reset:vt}}function Rb(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,C){return m?new OffscreenCanvas(L,C):hl("canvas")}function _(L,C,K){let ct=1,at=Ot(L);if((at.width>K||at.height>K)&&(ct=K/Math.max(at.width,at.height)),ct<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ot=Math.floor(ct*at.width),J=Math.floor(ct*at.height);d===void 0&&(d=g(ot,J));let et=C?g(ot,J):d;return et.width=ot,et.height=J,et.getContext("2d").drawImage(L,0,0,ot,J),se("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+ot+"x"+J+")."),et}else return"data"in L&&se("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),L;return L}function b(L){return L.type===ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function x(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,C,K,ct,at,ot=!1){if(L!==null){if(i[L]!==void 0)return i[L];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J;ct&&(J=t.get("EXT_texture_norm16"),J||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=C;if(C===i.RED&&(K===i.FLOAT&&(et=i.R32F),K===i.HALF_FLOAT&&(et=i.R16F),K===i.UNSIGNED_BYTE&&(et=i.R8),K===i.UNSIGNED_SHORT&&J&&(et=J.R16_EXT),K===i.SHORT&&J&&(et=J.R16_SNORM_EXT)),C===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.R8UI),K===i.UNSIGNED_SHORT&&(et=i.R16UI),K===i.UNSIGNED_INT&&(et=i.R32UI),K===i.BYTE&&(et=i.R8I),K===i.SHORT&&(et=i.R16I),K===i.INT&&(et=i.R32I)),C===i.RG&&(K===i.FLOAT&&(et=i.RG32F),K===i.HALF_FLOAT&&(et=i.RG16F),K===i.UNSIGNED_BYTE&&(et=i.RG8),K===i.UNSIGNED_SHORT&&J&&(et=J.RG16_EXT),K===i.SHORT&&J&&(et=J.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RG8UI),K===i.UNSIGNED_SHORT&&(et=i.RG16UI),K===i.UNSIGNED_INT&&(et=i.RG32UI),K===i.BYTE&&(et=i.RG8I),K===i.SHORT&&(et=i.RG16I),K===i.INT&&(et=i.RG32I)),C===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RGB8UI),K===i.UNSIGNED_SHORT&&(et=i.RGB16UI),K===i.UNSIGNED_INT&&(et=i.RGB32UI),K===i.BYTE&&(et=i.RGB8I),K===i.SHORT&&(et=i.RGB16I),K===i.INT&&(et=i.RGB32I)),C===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),K===i.UNSIGNED_INT&&(et=i.RGBA32UI),K===i.BYTE&&(et=i.RGBA8I),K===i.SHORT&&(et=i.RGBA16I),K===i.INT&&(et=i.RGBA32I)),C===i.RGB&&(K===i.UNSIGNED_SHORT&&J&&(et=J.RGB16_EXT),K===i.SHORT&&J&&(et=J.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),C===i.RGBA){let j=ot?cl:Pe.getTransfer(at);K===i.FLOAT&&(et=i.RGBA32F),K===i.HALF_FLOAT&&(et=i.RGBA16F),K===i.UNSIGNED_BYTE&&(et=j===Ve?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&J&&(et=J.RGBA16_EXT),K===i.SHORT&&J&&(et=J.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(L,C){let K;return L?C===null||C===Nn||C===ra?K=i.DEPTH24_STENCIL8:C===ti?K=i.DEPTH32F_STENCIL8:C===lo&&(K=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Nn||C===ra?K=i.DEPTH_COMPONENT24:C===ti?K=i.DEPTH_COMPONENT32F:C===lo&&(K=i.DEPTH_COMPONENT16),K}function E(L,C){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ke&&L.minFilter!==Re?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function w(L){let C=new WeakRef(L);n.get(L).__ref=C,p.add(C),v.register(L,C,C)}function T(L){let C=n.get(L).__ref;C!==void 0&&(p.delete(C),v.unregister(C))}function R(L){A(L.target)}function P(L){D(L.target)}function A(L){L.removeEventListener("dispose",R),T(L),U(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function D(L){L.removeEventListener("dispose",P),T(L),N(L)}function B(){for(let L of p){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?D(C):A(C))}p.clear(),h.clear()}function U(L){let C=n.get(L);if(C.__webglInit===void 0)return;let K=L.source,ct=f.get(K);if(ct){let at=ct[C.__cacheKey];at.usedTimes--,at.usedTimes===0&&k(L),Object.keys(ct).length===0&&f.delete(K)}n.remove(L)}function k(L){let C=n.get(L);i.deleteTexture(C.__webglTexture);let K=L.source,ct=f.get(K);delete ct[C.__cacheKey],a.memory.textures--}function N(L){let C=n.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let K=L.depthTexture;if(K&&K.renderTarget===L&&A(K),L.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(C.__webglFramebuffer[at]))for(let ot=0;ot<C.__webglFramebuffer[at].length;ot++)i.deleteFramebuffer(C.__webglFramebuffer[at][ot]);else i.deleteFramebuffer(C.__webglFramebuffer[at]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[at])}else{if(Array.isArray(C.__webglFramebuffer))for(let at=0;at<C.__webglFramebuffer.length;at++)i.deleteFramebuffer(C.__webglFramebuffer[at]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let at=0;at<C.__webglColorRenderbuffer.length;at++)C.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[at]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ct=L.textures;for(let at=0,ot=ct.length;at<ot;at++){let J=n.get(ct[at]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(ct[at])}n.remove(L)}let F=0;function H(){F=0}function Y(){return F}function W(L){F=L}function tt(){let L=F;return L>=s.maxTextures&&se("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,L}function q(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function O(L,C){let K=n.get(L);if(L.isVideoTexture&&ve(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let ct=L.image;if(ct===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(K,L,C);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+C)}function Z(L,C){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Xt(K,L,C);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+C)}function rt(L,C){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Xt(K,L,C);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+C)}function it(L,C){let K=n.get(L);if(L.version>0&&K.__version!==L.version){te(K,L,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+C)}let ht={[vs]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[tu]:i.MIRRORED_REPEAT},Gt={[Ke]:i.NEAREST,[Pu]:i.NEAREST_MIPMAP_NEAREST,[gd]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[g0]:i.LINEAR_MIPMAP_NEAREST,[je]:i.LINEAR_MIPMAP_LINEAR},xt={[_0]:i.NEVER,[wd]:i.ALWAYS,[M0]:i.LESS,[Ol]:i.LEQUAL,[b0]:i.EQUAL,[Ed]:i.GEQUAL,[S0]:i.GREATER,[E0]:i.NOTEQUAL};function mt(L,C){let K=C.magFilter,ct=C.minFilter;if(C.type===ti&&C.format!==xs&&C.format!==Ss&&t.has("OES_texture_float_linear")===!1&&((K!==Ke||ct!==Ke&&ct!==Pu)&&gs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ke,ct=ct!==Ke&&ct!==Re&&C.mipmaps.length>0?Pu:Ke),i.texParameteri(L,i.TEXTURE_WRAP_S,ht[C.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ht[C.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ht[C.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Gt[K]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Gt[ct]),C.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,xt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ke||C.minFilter!==gd&&C.minFilter!==je||C.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Dt(L,C){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",R),w(C));let ct=C.source,at=f.get(ct);at===void 0&&(at={},f.set(ct,at));let ot=q(C);if(ot!==L.__cacheKey){at[ot]===void 0&&(at[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),at[ot].usedTimes++;let J=at[L.__cacheKey];J!==void 0&&(at[L.__cacheKey].usedTimes--,J.usedTimes===0&&k(C)),L.__cacheKey=ot,L.__webglTexture=at[ot].texture}return K}function Tt(L,C,K){return Math.floor(Math.floor(L/K)/C)}function Rt(L,C,K,ct){let ot=L.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,K,ct,C.data);else{ot.sort((vt,z)=>vt.start-z.start);let J=0;for(let vt=1;vt<ot.length;vt++){let z=ot[J],nt=ot[vt],ut=z.start+z.count,ft=Tt(nt.start,C.width,4),yt=Tt(z.start,C.width,4);nt.start<=ut+1&&ft===yt&&Tt(nt.start+nt.count-1,C.width,4)===ft?z.count=Math.max(z.count,nt.start+nt.count-z.start):(++J,ot[J]=nt)}ot.length=J+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let vt=0,z=ot.length;vt<z;vt++){let nt=ot[vt],ut=Math.floor(nt.start/4),ft=Math.ceil(nt.count/4),yt=ut%C.width,_t=Math.floor(ut/C.width),Vt=ft,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,yt,_t,Vt,lt,K,ct,C.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function Xt(L,C,K){let ct=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ct=i.TEXTURE_3D);let at=Dt(L,C),ot=C.source;e.bindTexture(ct,L.__webglTexture,i.TEXTURE0+K);let J=n.get(ot);if(ot.version!==J.__version||at===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let lt=Pe.getPrimaries(Pe.workingColorSpace),Qt=C.colorSpace===Ui?null:Pe.getPrimaries(C.colorSpace),At=C.colorSpace===Ui||lt===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let j=_(C.image,!1,s.maxTextureSize);j=Bt(C,j);let pt=r.convert(C.format,C.colorSpace),vt=r.convert(C.type),z=S(C.internalFormat,pt,vt,C.normalized,C.colorSpace,C.isVideoTexture);mt(ct,C);let nt,ut=C.mipmaps,ft=C.isVideoTexture!==!0,yt=J.__version===void 0||at===!0,_t=ot.dataReady,Vt=E(C,j);if(C.isDepthTexture)z=y(C.format===Ss,C.type),yt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,z,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,z,j.width,j.height,0,pt,vt,null));else if(C.isDataTexture)if(ut.length>0){ft&&yt&&e.texStorage2D(i.TEXTURE_2D,Vt,z,ut[0].width,ut[0].height);for(let lt=0,Qt=ut.length;lt<Qt;lt++)nt=ut[lt],ft?_t&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,nt.width,nt.height,pt,vt,nt.data):e.texImage2D(i.TEXTURE_2D,lt,z,nt.width,nt.height,0,pt,vt,nt.data);C.generateMipmaps=!1}else ft?(yt&&e.texStorage2D(i.TEXTURE_2D,Vt,z,j.width,j.height),_t&&Rt(C,j,pt,vt)):e.texImage2D(i.TEXTURE_2D,0,z,j.width,j.height,0,pt,vt,j.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ft&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,z,ut[0].width,ut[0].height,j.depth);for(let lt=0,Qt=ut.length;lt<Qt;lt++)if(nt=ut[lt],C.format!==Fn)if(pt!==null)if(ft){if(_t)if(C.layerUpdates.size>0){let At=kd(nt.width,nt.height,C.format,C.type);for(let St of C.layerUpdates){let xe=nt.data.subarray(St*At/nt.data.BYTES_PER_ELEMENT,(St+1)*At/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,St,nt.width,nt.height,1,pt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,nt.width,nt.height,j.depth,pt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,z,nt.width,nt.height,j.depth,0,nt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,nt.width,nt.height,j.depth,pt,vt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,z,nt.width,nt.height,j.depth,0,pt,vt,nt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ft&&yt&&e.texStorage2D(i.TEXTURE_2D,Vt,z,ut[0].width,ut[0].height);for(let lt=0,Qt=ut.length;lt<Qt;lt++)nt=ut[lt],C.format!==Fn?pt!==null?ft?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,nt.width,nt.height,pt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,z,nt.width,nt.height,0,nt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?_t&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,nt.width,nt.height,pt,vt,nt.data):e.texImage2D(i.TEXTURE_2D,lt,z,nt.width,nt.height,0,pt,vt,nt.data)}else if(C.isDataArrayTexture)if(ft){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,z,j.width,j.height,j.depth),_t)if(C.layerUpdates.size>0){let lt=kd(j.width,j.height,C.format,C.type);for(let Qt of C.layerUpdates){let At=j.data.subarray(Qt*lt/j.data.BYTES_PER_ELEMENT,(Qt+1)*lt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,j.width,j.height,1,pt,vt,At)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pt,vt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,j.width,j.height,j.depth,0,pt,vt,j.data);else if(C.isData3DTexture)ft?(yt&&e.texStorage3D(i.TEXTURE_3D,Vt,z,j.width,j.height,j.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pt,vt,j.data)):e.texImage3D(i.TEXTURE_3D,0,z,j.width,j.height,j.depth,0,pt,vt,j.data);else if(C.isFramebufferTexture){if(yt)if(ft)e.texStorage2D(i.TEXTURE_2D,Vt,z,j.width,j.height);else{let lt=j.width,Qt=j.height;for(let At=0;At<Vt;At++)e.texImage2D(i.TEXTURE_2D,At,z,lt,Qt,0,pt,vt,null),lt>>=1,Qt>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==lt){lt.appendChild(j),h.add(C),lt.onpaint=xe=>{let Oe=xe.changedElements;for(let On of h)Oe.includes(On.image)&&(On.needsUpdate=!0)},lt.requestPaint();return}let Qt;try{Qt=lt.getElementImageDefaultSize(j)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;lt.requestPaint();return}let At=Math.ceil(Qt.width),St=Math.ceil(Qt.height);if(At===0||St===0)return;(yt||L.__width!==At||L.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,St,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=At,L.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:At,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ft&&yt){let lt=Ot(ut[0]);e.texStorage2D(i.TEXTURE_2D,Vt,z,lt.width,lt.height)}for(let lt=0,Qt=ut.length;lt<Qt;lt++)nt=ut[lt],ft?_t&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,pt,vt,nt):e.texImage2D(i.TEXTURE_2D,lt,z,pt,vt,nt);C.generateMipmaps=!1}else if(ft){if(yt){let lt=Ot(j);e.texStorage2D(i.TEXTURE_2D,Vt,z,lt.width,lt.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,vt,j)}else e.texImage2D(i.TEXTURE_2D,0,z,pt,vt,j);b(C)&&C.mipmapsAutoUpdate===!0&&x(ct),J.__version=ot.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function te(L,C,K){if(C.image.length!==6)return;let ct=Dt(L,C),at=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);let ot=n.get(at);if(at.version!==ot.__version||ct===!0){e.activeTexture(i.TEXTURE0+K);let J=Pe.getPrimaries(Pe.workingColorSpace),et=C.colorSpace===Ui?null:Pe.getPrimaries(C.colorSpace),j=C.colorSpace===Ui||J===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let pt=C.isCompressedTexture||C.image[0].isCompressedTexture,vt=C.image[0]&&C.image[0].isDataTexture,z=[];for(let St=0;St<6;St++)!pt&&!vt?z[St]=_(C.image[St],!0,s.maxCubemapSize):z[St]=vt?C.image[St].image:C.image[St],z[St]=Bt(C,z[St]);let nt=z[0],ut=r.convert(C.format,C.colorSpace),ft=r.convert(C.type),yt=S(C.internalFormat,ut,ft,C.normalized,C.colorSpace),_t=C.isVideoTexture!==!0,Vt=ot.__version===void 0||ct===!0,lt=at.dataReady,Qt=E(C,nt);mt(i.TEXTURE_CUBE_MAP,C);let At;if(C.isDepthTexture){if(yt=y(C.format===Ss,C.type),Vt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,nt.width,nt.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,nt.width,nt.height,0,ut,ft,null)}else if(pt){_t&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,yt,nt.width,nt.height);for(let St=0;St<6;St++){At=z[St].mipmaps;for(let xe=0;xe<At.length;xe++){let Oe=At[xe];C.format!==Fn?ut!==null?_t?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Oe.width,Oe.height,ut,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,yt,Oe.width,Oe.height,0,Oe.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,0,0,Oe.width,Oe.height,ut,ft,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe,yt,Oe.width,Oe.height,0,ut,ft,Oe.data)}}}else{if(At=C.mipmaps,_t&&Vt){At.length>0&&Qt++;let St=Ot(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(vt){_t?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,z[St].width,z[St].height,ut,ft,z[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,z[St].width,z[St].height,0,ut,ft,z[St].data);for(let xe=0;xe<At.length;xe++){let On=At[xe].image[St].image;_t?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,On.width,On.height,ut,ft,On.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,yt,On.width,On.height,0,ut,ft,On.data)}}else{_t?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ut,ft,z[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,ut,ft,z[St]);for(let xe=0;xe<At.length;xe++){let Oe=At[xe];_t?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,0,0,ut,ft,Oe.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,xe+1,yt,ut,ft,Oe.image[St])}}}b(C)&&C.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ot.__version=at.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function It(L,C,K,ct,at,ot){let J=r.convert(K.format,K.colorSpace),et=r.convert(K.type),j=S(K.internalFormat,J,et,K.normalized,K.colorSpace),pt=n.get(C),vt=n.get(K);if(vt.__renderTarget=C,!pt.__hasExternalTextures){let z=Math.max(1,C.width>>ot),nt=Math.max(1,C.height>>ot);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,ot,j,z,nt,C.depth,0,J,et,null):e.texImage2D(at,ot,j,z,nt,0,J,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),dt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,at,vt.__webglTexture,0,jt(C)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,at,vt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(L,C,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),C.depthBuffer){let ct=C.depthTexture,at=ct&&ct.isDepthTexture?ct.type:null,ot=y(C.stencilBuffer,at),J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(C),ot,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(C),ot,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ot,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,L)}else{let ct=C.textures;for(let at=0;at<ct.length;at++){let ot=ct[at],J=r.convert(ot.format,ot.colorSpace),et=r.convert(ot.type),j=S(ot.internalFormat,J,et,ot.normalized,ot.colorSpace);dt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(C),j,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(C),j,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,j,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(L,C,K){let ct=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(C.depthTexture);at.__renderTarget=C;let ot=ct?C.depthTexture.image[0]:C.depthTexture.image;(!at.__webglTexture||ot.width!==C.width||ot.height!==C.height)&&(ot.width=C.width,ot.height=C.height,C.depthTexture.needsUpdate=!0),ct?it(C.depthTexture,0):O(C.depthTexture,0);let J=at.__webglTexture,et=jt(C),j=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,pt=C.depthTexture.format===Ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===xs)dt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,j,J,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,pt,j,J,0);else if(C.depthTexture.format===Ss)dt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,j,J,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,pt,j,J,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(L){let C=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let ct=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ct){let at=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ct.removeEventListener("dispose",at)};ct.addEventListener("dispose",at),C.__depthDisposeCallback=at}C.__boundDepthTexture=ct}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(K)for(let ct=0;ct<6;ct++)qt(C.__webglFramebuffer[ct],L,ct);else L.texture.mipmaps.length>0?qt(C.__webglFramebuffer[0],L,0):qt(C.__webglFramebuffer,L,0);else if(K){C.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ct]),C.__webglDepthbuffer[ct]===void 0)C.__webglDepthbuffer[ct]=i.createRenderbuffer(),ee(C.__webglDepthbuffer[ct],L,!1);else{let at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=C.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ot)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ee(C.__webglDepthbuffer,L,!1);else{let at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function We(L,C,K){let ct=n.get(L);C!==void 0&&It(ct.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ae(L)}function Yt(L){let C=L.texture,K=n.get(L),ct=n.get(C);L.addEventListener("dispose",P),w(L);let at=L.textures,ot=L.isWebGLCubeRenderTarget===!0,J=at.length>1;if(J||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=C.version,a.memory.textures++),ot){K.__webglFramebuffer=[];for(let et=0;et<6;et++)if(C.mipmaps.length>0){K.__webglFramebuffer[et]=[];for(let j=0;j<C.mipmaps.length;j++)K.__webglFramebuffer[et][j]=i.createFramebuffer()}else K.__webglFramebuffer[et]=i.createFramebuffer()}else{if(C.mipmaps.length>0){K.__webglFramebuffer=[];for(let et=0;et<C.mipmaps.length;et++)K.__webglFramebuffer[et]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(J)for(let et=0,j=at.length;et<j;et++){let pt=n.get(at[et]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&dt(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let et=0;et<at.length;et++){let j=at[et];K.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[et]);let pt=r.convert(j.format,j.colorSpace),vt=r.convert(j.type),z=S(j.internalFormat,pt,vt,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),nt=jt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,z,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,K.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(K.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),mt(i.TEXTURE_CUBE_MAP,C);for(let et=0;et<6;et++)if(C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)It(K.__webglFramebuffer[et][j],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,j);else It(K.__webglFramebuffer[et],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);b(C)?x(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(J){for(let et=0,j=at.length;et<j;et++){let pt=at[et],vt=n.get(pt),z=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,vt.__webglTexture),mt(z,pt),It(K.__webglFramebuffer,L,pt,i.COLOR_ATTACHMENT0+et,z,0),b(pt)&&x(z)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ct.__webglTexture),mt(et,C),C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)It(K.__webglFramebuffer[j],L,C,i.COLOR_ATTACHMENT0,et,j);else It(K.__webglFramebuffer,L,C,i.COLOR_ATTACHMENT0,et,0);b(C)?x(et):C.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ae(L)}function G(L){let C=L.textures;for(let K=0,ct=C.length;K<ct;K++){let at=C[K];if(b(at)&&at.mipmapsAutoUpdate===!0){let ot=M(L),J=n.get(at).__webglTexture;e.bindTexture(ot,J),x(ot),e.unbindTexture()}}}let ye=[];function ne(L){if(L.samples>0){if(dt(L)===!1){let C=L.textures,K=L.width,ct=L.height,at=i.COLOR_BUFFER_BIT,ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(L),et=C.length>1;if(et)for(let pt=0;pt<C.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let pt=0;pt<C.length;pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[pt]);let vt=n.get(C[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,K,ct,0,0,K,ct,at,i.NEAREST),l===!0&&(ye.length=0,ye.push(i.COLOR_ATTACHMENT0+pt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ye.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let pt=0;pt<C.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,J.__webglColorRenderbuffer[pt]);let vt=n.get(C[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function jt(L){return Math.min(s.maxSamples,L.samples)}function dt(L){let C=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ve(L){let C=a.render.frame;u.get(L)!==C&&(u.set(L,C),L.update())}function Bt(L,C){let K=L.colorSpace,ct=L.format,at=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==$r&&K!==Ui&&(Pe.getTransfer(K)===Ve?(ct!==Fn||at!==pn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",K)),C}function Ot(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=H,this.getTextureUnits=Y,this.setTextureUnits=W,this.setTexture2D=O,this.setTexture2DArray=Z,this.setTexture3D=rt,this.setTextureCube=it,this.rebindTextures=We,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=It,this.useMultisampledRTT=dt,this.dispose=B}function Cb(i,t){function e(n,s=Ui){let r,a=Pe.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Du)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ku)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_d)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vd)return i.BYTE;if(n===xd)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===Iu)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===Md)return i.ALPHA;if(n===bd)return i.RGB;if(n===Fn)return i.RGBA;if(n===xs)return i.DEPTH_COMPONENT;if(n===Ss)return i.DEPTH_STENCIL;if(n===Li)return i.RED;if(n===Lu)return i.RED_INTEGER;if(n===Es)return i.RG;if(n===Uu)return i.RG_INTEGER;if(n===Nu)return i.RGBA_INTEGER;if(n===Ll||n===Ul||n===Nl||n===Fl)if(a===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ul)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fu||n===zu||n===Bu||n===Ou)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ou)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hu||n===Gu||n===Vu||n===Wu||n===qu||n===zl||n===Xu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hu||n===Gu)return a===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vu)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wu)return r.COMPRESSED_R11_EAC;if(n===qu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zl)return r.COMPRESSED_RG11_EAC;if(n===Xu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yu||n===Ku||n===Zu||n===$u||n===Ju||n===ju||n===Qu||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yu)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ku)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zu)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$u)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ju)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ju)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qu)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===th)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ih)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ah)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oh||n===lh||n===ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oh)return a===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===hh||n===Bl||n===fh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ra?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ib=`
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

}`,Kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new yl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nt({vertexShader:Pb,fragmentShader:Ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new $i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends ys{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Kd,g={},_=e.getContextAttributes(),b=null,x=null,M=[],S=[],y=new wt,E=null,w=null,T=new Wn;T.viewport=new re;let R=new Wn;R.viewport=new re;let P=[T,R],A=new Au,D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let O=M[q];return O===void 0&&(O=new Qa,M[q]=O),O.getTargetRaySpace()},this.getControllerGrip=function(q){let O=M[q];return O===void 0&&(O=new Qa,M[q]=O),O.getGripSpace()},this.getHand=function(q){let O=M[q];return O===void 0&&(O=new Qa,M[q]=O),O.getHandSpace()};function U(q){let O=S.indexOf(q.inputSource);if(O===-1)return;let Z=M[O];Z!==void 0&&(Z.update(q.inputSource,q.frame,c||a),Z.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",N);for(let q=0;q<M.length;q++){let O=S[q];O!==null&&(S[q]=null,M[q].disconnect(O))}D=null,B=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(b),f=null,d=null,h=null,s=null,x=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),w!==null){let q=w.camera;q.fov=w.fov,q.zoom=w.zoom,q.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,rt=null,it=null;_.depth&&(it=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=_.stencil?Ss:xs,rt=_.stencil?ra:Nn);let ht={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new $e(d.textureWidth,d.textureHeight,{format:Fn,type:pn,depthTexture:new Qn(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new $e(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(q){for(let O=0;O<q.removed.length;O++){let Z=q.removed[O],rt=S.indexOf(Z);rt>=0&&(S[rt]=null,M[rt].disconnect(Z))}for(let O=0;O<q.added.length;O++){let Z=q.added[O],rt=S.indexOf(Z);if(rt===-1){for(let ht=0;ht<M.length;ht++)if(ht>=S.length){S.push(Z),rt=ht;break}else if(S[ht]===null){S[ht]=Z,rt=ht;break}if(rt===-1)break}let it=M[rt];it&&it.connect(Z)}}function F(q,O){O===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(O.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let O=q.near,Z=q.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),A.near=R.near=T.near=O,A.far=R.far=T.far=Z,(D!==A.near||B!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),D=A.near,B=A.far),A.layers.mask=q.layers.mask|6,T.layers.mask=A.layers.mask&-5,R.layers.mask=A.layers.mask&-3;let rt=q.parent,it=A.cameras;F(A,rt);for(let ht=0;ht<it.length;ht++)F(it[ht],rt);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&q.isPerspectiveCamera&&(w={camera:q,fov:q.fov,zoom:q.zoom}),H(q,A,rt)};function H(q,O,Z){Z===null?q.matrix.copy(O.matrixWorld):(q.matrix.copy(Z.matrixWorld),q.matrix.invert(),q.matrix.multiply(O.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(O.projectionMatrix),q.projectionMatrixInverse.copy(O.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=nu*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(q){return g[q]};let Y=null;function W(q,O){if(u=O.getViewerPose(c||a),p=O,u!==null){let Z=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let rt=!1;Z.length!==A.cameras.length&&(A.cameras.length=0,rt=!0);for(let xt=0;xt<Z.length;xt++){let mt=Z[xt],Dt=null;if(f!==null)Dt=f.getViewport(mt);else{let Rt=h.getViewSubImage(d,mt);Dt=Rt.viewport,xt===0&&(t.setRenderTargetTextures(x,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(x))}let Tt=P[xt];Tt===void 0&&(Tt=new Wn,Tt.layers.enable(xt),Tt.viewport=new re,P[xt]=Tt),Tt.matrix.fromArray(mt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(mt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),xt===0&&(A.matrix.copy(Tt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),rt===!0&&A.cameras.push(Tt)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let xt=h.getDepthInformation(Z[0]);xt&&xt.isValid&&xt.texture&&m.init(xt,s.renderState)}if(it&&it.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let xt=0;xt<Z.length;xt++){let mt=Z[xt].camera;if(mt){let Dt=g[mt];Dt||(Dt=new yl,g[mt]=Dt);let Tt=h.getCameraImage(mt);Dt.sourceTexture=Tt}}}}for(let Z=0;Z<M.length;Z++){let rt=S[Z],it=M[Z];rt!==null&&it!==void 0&&it.update(rt,O,c||a)}Y&&Y(q,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),p=null}let tt=new rg;tt.setAnimationLoop(W),this.setAnimationLoop=function(q){Y=q},this.dispose=function(){}}},Db=new _e,mg=new de;mg.set(-1,0,0,0,1,0,0,0,1);function kb(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Pd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,b,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,x=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Db.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(mg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lb(i,t,e,n){let s={},r={};function a(_,b){let x=b.program;n.uniformBlockBinding(_,x,s[_.id])}function o(_,b){let x=s[_.id];x===void 0&&(p(_),x=l(_),s[_.id]=x,_.addEventListener("dispose",m));let M=b.program;n.updateUBOMapping(_,M);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let b=i.createBuffer(),x=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,x,M),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],x=_.uniforms,M=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,y=x.length;S<y;S++){let E=x[S];if(Array.isArray(E))for(let w=0,T=E.length;w<T;w++)u(E[w],S,w,M);else u(E,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,b,x,M){if(d(_,b,x,M)===!0){let S=_.__offset,y=_.value;if(Array.isArray(y)){let E=0;for(let w=0;w<y.length;w++){let T=y[w],R=v(T,!0);h(T,_.__data,E),E+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function h(_,b,x){typeof _=="number"||typeof _=="boolean"?b[x]=_:_.isMatrix3?(b[x]=_.elements[0],b[x+1]=_.elements[1],b[x+2]=_.elements[2],b[x+3]=0,b[x+4]=_.elements[3],b[x+5]=_.elements[4],b[x+6]=_.elements[5],b[x+7]=0,b[x+8]=_.elements[6],b[x+9]=_.elements[7],b[x+10]=_.elements[8],b[x+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-x),x):_.toArray(b,x)}function d(_,b,x,M){let S=_.value,y=b+"_"+x;if(Array.isArray(S)){M[y]===void 0&&(M[y]=[]);let E=M[y],w=!1;for(let T=0;T<S.length;T++)f(S[T],E,T)===!0&&(w=!0);return w}return f(S,M,y)}function f(_,b,x){if(b[x]===void 0)return typeof _=="number"||typeof _=="boolean"?b[x]=_:ArrayBuffer.isView(_)?b[x]=_.slice():b[x]=_.clone(),!0;{let M=b[x];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return b[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function p(_){let b=_.uniforms,x=0,M=16;for(let y=0,E=b.length;y<E;y++){let w=Array.isArray(b[y])?b[y]:[b[y]];for(let T=0,R=w.length;T<R;T++){let P=w[T],A=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(b[y])||Array.isArray(P.value),B=x;for(let k=0,N=A.length;k<N;k++){let F=A[k],H=v(F,D),Y=x%M,W=Y%H.boundary,tt=Y+W;x+=W,tt!==0&&M-tt<H.storage&&(x+=M-tt),k===0&&(B=x),x+=H.storage}let U=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new U((x-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let S=x%M;return S>0&&(x+=M-S),_.__size=x,_.__cache={},this}function v(_,b){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):se("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(_){let b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ub=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function Nb(){return ws===null&&(ws=new wn(Ub,16,16,Es,on),ws.name="DFG_LUT",ws.minFilter=Re,ws.magFilter=Re,ws.wrapS=ui,ws.wrapT=ui,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var yh=class{constructor(t={}){let{canvas:e=T0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([Nu,Uu,Lu]),g=new Set([pn,Nn,lo,ra,Du,ku]),_=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,y=[],E=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,P=null,A=null,D=null,B=null;this._outputColorSpace=Jn;let U=0,k=0,N=null,F=-1,H=null,Y=new re,W=new re,tt=null,q=new Ie(0),O=0,Z=e.width,rt=e.height,it=1,ht=null,Gt=null,xt=new re(0,0,Z,rt),mt=new re(0,0,Z,rt),Dt=!1,Tt=new Qr,Rt=new au,Xt=!1,te=!1,It=new _e,ee=new V,qt=new re,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function Yt(){return N===null?it:1}let G=n;function ye(I,X){return e.getContext(I,X)}let ne,jt,dt,ve,Bt,Ot,L,C,K,ct,at,ot,J,et,j,pt,vt,z,nt,ut,ft,yt,_t;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",St,!1),G===null){let X="webgl2";if(G=ye(X,I),G===null)throw ye(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(I){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",St,!1),le("WebGLRenderer: "+I.message),I}function Vt(){ne=new YM(G),ne.init(),ft=new Cb(G,ne),jt=new NM(G,ne,t,ft),dt=new Ab(G,ne),jt.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),A=G.createFramebuffer(),D=G.createFramebuffer(),B=G.createFramebuffer(),ve=new $M(G),Bt=new db,Ot=new Rb(G,ne,dt,Bt,jt,ft,ve),L=new XM(T),C=new Z1(G),yt=new LM(G,C),K=new KM(G,C,ve,yt),ct=new jM(G,K,C,yt,ve),z=new JM(G,jt,Ot),j=new FM(Bt),at=new fb(T,L,ne,jt,yt,j),ot=new kb(T,Bt),J=new mb,et=new Mb(ne),vt=new kM(T,L,dt,ct,p,l),pt=new Tb(T,ct,jt),_t=new Lb(G,ve,jt,dt),nt=new UM(G,ne,ve),ut=new ZM(G,ne,ve),ve.programs=at.programs,T.capabilities=jt,T.extensions=ne,T.properties=Bt,T.renderLists=J,T.shadowMap=pt,T.state=dt,T.info=ve}v!==pn&&(w=new t2(v,e.width,e.height,o,s,r));let lt=new Zd(T,G);this.xr=lt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=ne.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ne.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(I){I===void 0||I===it||(it=I,this.setSize(Z,rt,!1))},this.getSize=function(I){return I.set(Z,rt)},this.setSize=function(I,X,st=!0){if(lt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=I,rt=X,e.width=Math.floor(I*it),e.height=Math.floor(X*it),st===!0&&(e.style.width=I+"px",e.style.height=X+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(Z*it,rt*it).floor()},this.setDrawingBufferSize=function(I,X,st){Z=I,rt=X,it=st,e.width=Math.floor(I*st),e.height=Math.floor(X*st),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,I,X)},this.setEffects=function(I){if(v===pn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let X=0;X<I.length;X++)if(I[X].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(Y)},this.getViewport=function(I){return I.copy(xt)},this.setViewport=function(I,X,st,$){I.isVector4?xt.set(I.x,I.y,I.z,I.w):xt.set(I,X,st,$),dt.viewport(Y.copy(xt).multiplyScalar(Yt()).round())},this.getScissor=function(I){return I.copy(mt)},this.setScissor=function(I,X,st,$){I.isVector4?mt.set(I.x,I.y,I.z,I.w):mt.set(I,X,st,$),dt.scissor(W.copy(mt).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(I){dt.setScissorTest(Dt=I)},this.setOpaqueSort=function(I){ht=I},this.setTransparentSort=function(I){Gt=I},this.getClearColor=function(I){return I.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,st=!0){let $=0;if(I){let Q=!1;if(N!==null){let Mt=N.texture.format;Q=m.has(Mt)}if(Q){let Mt=N.texture.type,zt=g.has(Mt),bt=vt.getClearColor(),Ct=vt.getClearAlpha(),Jt=bt.r,ie=bt.g,me=bt.b;zt?(_[0]=Jt,_[1]=ie,_[2]=me,_[3]=Ct,G.clearBufferuiv(G.COLOR,0,_)):(b[0]=Jt,b[1]=ie,b[2]=me,b[3]=Ct,G.clearBufferiv(G.COLOR,0,b))}else $|=G.COLOR_BUFFER_BIT}X&&($|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),P=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",St,!1),w!==null&&w.dispose(),vt.dispose(),J.dispose(),et.dispose(),Ot.dispose(),Bt.dispose(),L.dispose(),ct.dispose(),K.dispose(),yt.dispose(),_t.dispose(),at.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",gc),lt.removeEventListener("sessionend",Hn),hn.stop()};function Qt(I){I.preventDefault(),Ad("WebGLRenderer: Context Lost."),R=!0}function At(){Ad("WebGLRenderer: Context Restored."),R=!1;let I=ve.autoReset,X=pt.enabled,st=pt.autoUpdate,$=pt.needsUpdate,Q=pt.type;Vt(),ve.autoReset=I,pt.enabled=X,pt.autoUpdate=st,pt.needsUpdate=$,pt.type=Q}function St(I){le("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function xe(I){let X=I.target;X.removeEventListener("dispose",xe),Oe(X)}function Oe(I){On(I),Bt.remove(I)}function On(I){let X=Bt.get(I).programs;X!==void 0&&(X.forEach(function(st){at.releaseProgram(st)}),(I.isShaderMaterial||I.isNodeMaterial)&&at.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,st,$,Q,Mt){X===null&&(X=Ae);let zt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,bt=or(I,X,st,$,Q);dt.setMaterial($,zt);let Ct=st.index,Jt=1;if($.wireframe===!0){if(Ct=K.getWireframeAttribute(st),Ct===void 0)return;Jt=2}let ie=st.drawRange,me=st.attributes.position,Wt=ie.start*Jt,be=(ie.start+ie.count)*Jt;Mt!==null&&(Wt=Math.max(Wt,Mt.start*Jt),be=Math.min(be,(Mt.start+Mt.count)*Jt)),Ct!==null?(Wt=Math.max(Wt,0),be=Math.min(be,Ct.count)):me!=null&&(Wt=Math.max(Wt,0),be=Math.min(be,me.count));let en=be-Wt;if(en<0||en===1/0)return;yt.setup(Q,$,bt,st,Ct);let Fe,ze=nt;if(Ct!==null&&(Fe=C.get(Ct),ze=ut,ze.setIndex(Fe)),Q.isMesh)$.wireframe===!0?(dt.setLineWidth($.wireframeLinewidth*Yt()),ze.setMode(G.LINES)):ze.setMode(G.TRIANGLES);else if(Q.isLine){let xn=$.linewidth;xn===void 0&&(xn=1),dt.setLineWidth(xn*Yt()),Q.isLineSegments?ze.setMode(G.LINES):Q.isLineLoop?ze.setMode(G.LINE_LOOP):ze.setMode(G.LINE_STRIP)}else Q.isPoints?ze.setMode(G.POINTS):Q.isSprite&&ze.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))ze.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let xn=Q._multiDrawStarts,Ut=Q._multiDrawCounts,_n=Q._multiDrawCount,he=Ct?C.get(Ct).bytesPerElement:1,ci=Bt.get($).currentProgram.getUniforms();for(let Dn=0;Dn<_n;Dn++)ci.setValue(G,"_gl_DrawID",Dn),ze.render(xn[Dn]/he,Ut[Dn])}else if(Q.isInstancedMesh)ze.renderInstances(Wt,en,Q.count);else if(st.isInstancedBufferGeometry){let xn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Ut=Math.min(st.instanceCount,xn);ze.renderInstances(Wt,en,Ut)}else ze.render(Wt,en)};function Jo(I,X,st,$){P!==null&&I.isNodeMaterial&&P.setObject($,I),Xt===!0&&j.setState(I,st,!1),I.transparent===!0&&I.side===ae&&I.forceSinglePass===!1?(I.side=dn,I.needsUpdate=!0,ar(I,X,$),I.side=bs,I.needsUpdate=!0,ar(I,X,$),I.side=ae):ar(I,X,$)}this.compile=function(I,X,st=null){st===null&&(st=I),P!==null&&P.renderStart(I,X,st),S=et.get(st),S.init(X),E.push(S),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),I!==st&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),te=this.localClippingEnabled,Xt=j.init(this.clippingPlanes,te),Xt===!0&&j.setGlobalState(this.clippingPlanes,X),P!==null&&pt.render(S.state.shadowsArray,st,X);let $=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Mt=Q.material;if(Mt)if(Array.isArray(Mt))for(let zt=0;zt<Mt.length;zt++){let bt=Mt[zt];Jo(bt,st,X,Q),$.add(bt)}else Jo(Mt,st,X,Q),$.add(Mt)}),S=E.pop(),P!==null&&P.renderEnd(),$},this.compileAsync=function(I,X,st=null){let $=this.compile(I,X,st);return new Promise(Q=>{function Mt(){if($.forEach(function(zt){let Ct=Bt.get(zt).currentProgram;(Ct===void 0||Ct.isReady())&&$.delete(zt)}),$.size===0){Q(I);return}setTimeout(Mt,10)}ne.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Aa=null;function li(I){Aa&&Aa(I)}function gc(){hn.stop()}function Hn(){hn.start()}let hn=new rg;hn.setAnimationLoop(li),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(I){Aa=I,lt.setAnimationLoop(I),I===null?hn.stop():hn.start()},lt.addEventListener("sessionstart",gc),lt.addEventListener("sessionend",Hn),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(I,X);let st=lt.enabled===!0&&lt.isPresenting===!0,$=w!==null&&(N===null||st)&&w.begin(T,N);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(X),X=lt.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,X,N),S=et.get(I,E.length),S.init(X),S.state.textureUnits=Ot.getTextureUnits(),E.push(S),It.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Rt.setFromArrayCamera(X):Tt.setFromProjectionMatrix(It,Ci,X.reversedDepth),te=this.localClippingEnabled,Xt=j.init(this.clippingPlanes,te),M=J.get(I,y.length),M.init(),y.push(M),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let zt=T.xr.getDepthSensingMesh();zt!==null&&tn(zt,X,-1/0,T.sortObjects)}tn(I,X,0,T.sortObjects),M.finish(),P!==null&&P.updateLights(S.state.lightsArray),T.sortObjects===!0&&M.sort(ht,Gt),We=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,We&&vt.addToRenderList(M,I),this.info.autoReset===!0&&this.info.reset(),Xt===!0&&j.beginShadows();let Q=S.state.shadowsArray;if(pt.render(Q,I,X),Xt===!0&&j.endShadows(),($&&w.hasRenderPass())===!1){let zt=M.opaque,bt=M.transmissive;if(S.setupLights(),X.isArrayCamera){let Ct=X.cameras;if(bt.length>0)for(let Jt=0,ie=Ct.length;Jt<ie;Jt++){let me=Ct[Jt];hs(zt,bt,I,me)}We&&vt.render(I);for(let Jt=0,ie=Ct.length;Jt<ie;Jt++){let me=Ct[Jt];Ra(M,I,me,me.viewport)}}else bt.length>0&&hs(zt,bt,I,X),We&&vt.render(I),Ra(M,I,X)}N!==null&&k===0&&(Ot.updateMultisampleRenderTarget(N),Ot.updateRenderTargetMipmap(N)),$&&w.end(T),I.isScene===!0&&I.onAfterRender(T,I,X),yt.resetDefaultState(),F=-1,H=null,E.pop(),E.length>0?(S=E[E.length-1],Ot.setTextureUnits(S.state.textureUnits),Xt===!0&&j.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,P!==null&&P.renderEnd()};function tn(I,X,st,$){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)st=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){let zt=X.isArrayCamera?Rt:Tt;if(!I.frustumCulled||I.intersectsFrustum(zt)){$&&qt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(It);let bt=ct.update(I),Ct=I.material;Ct.visible&&M.push(I,bt,Ct,st,qt.z,null,X)}}else if(I.isMesh||I.isLine||I.isPoints){let zt=X.isArrayCamera?Rt:Tt;if(!I.frustumCulled||I.intersectsFrustum(zt)){let bt=ct.update(I),Ct=I.material;if($&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),qt.copy(I.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),qt.copy(bt.boundingSphere.center)),qt.applyMatrix4(I.matrixWorld).applyMatrix4(It)),Array.isArray(Ct)){let Jt=bt.groups;for(let ie=0,me=Jt.length;ie<me;ie++){let Wt=Jt[ie],be=Ct[Wt.materialIndex];be&&be.visible&&M.push(I,bt,be,st,qt.z,Wt,X)}}else Ct.visible&&M.push(I,bt,Ct,st,qt.z,null,X)}}}let Mt=I.children;for(let zt=0,bt=Mt.length;zt<bt;zt++)tn(Mt[zt],X,st,$)}function Ra(I,X,st,$){let{opaque:Q,transmissive:Mt,transparent:zt}=I;S.setupLightsView(st),Xt===!0&&j.setGlobalState(T.clippingPlanes,st),$&&dt.viewport(Y.copy($)),Q.length>0&&Os(Q,X,st),Mt.length>0&&Os(Mt,X,st),zt.length>0&&Os(zt,X,st),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function hs(I,X,st,$){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Wt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new $e(1,1,{generateMipmaps:!0,type:Wt?on:pn,minFilter:je,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let Mt=S.state.transmissionRenderTarget[$.id],zt=$.viewport||Y;Mt.setSize(zt.z*T.transmissionResolutionScale,zt.w*T.transmissionResolutionScale);let bt=T.getRenderTarget(),Ct=T.getActiveCubeFace(),Jt=T.getActiveMipmapLevel();T.setRenderTarget(Mt),T.getClearColor(q),O=T.getClearAlpha(),O<1&&T.setClearColor(16777215,.5),T.clear(),We&&vt.render(st);let ie=T.toneMapping;T.toneMapping=ki;let me=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),Xt===!0&&j.setGlobalState(T.clippingPlanes,$),Os(I,st,$),Ot.updateMultisampleRenderTarget(Mt),Ot.updateRenderTargetMipmap(Mt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let be=0,en=X.length;be<en;be++){let Fe=X[be],{object:ze,geometry:xn,material:Ut,group:_n}=Fe;if(Ut.side===ae&&ze.layers.test($.layers)){let he=Ut.side;Ut.side=dn,Ut.needsUpdate=!0,Gr(ze,st,$,xn,Ut,_n),Ut.side=he,Ut.needsUpdate=!0,Wt=!0}}Wt===!0&&(Ot.updateMultisampleRenderTarget(Mt),Ot.updateRenderTargetMipmap(Mt))}T.setRenderTarget(bt,Ct,Jt),T.setClearColor(q,O),me!==void 0&&($.viewport=me),T.toneMapping=ie}function Os(I,X,st){let $=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,Mt=I.length;Q<Mt;Q++){let zt=I[Q],{object:bt,geometry:Ct,group:Jt}=zt,ie=zt.material;ie.allowOverride===!0&&$!==null&&(ie=$),bt.layers.test(st.layers)&&Gr(bt,X,st,Ct,ie,Jt)}}function Gr(I,X,st,$,Q,Mt){P!==null&&Q.isNodeMaterial&&P.setObject(I,Q),I.onBeforeRender(T,X,st,$,Q,Mt),I.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(T,X,st,$,I,Mt),Q.transparent===!0&&Q.side===ae&&Q.forceSinglePass===!1?(Q.side=dn,Q.needsUpdate=!0,T.renderBufferDirect(st,X,$,Q,I,Mt),Q.side=bs,Q.needsUpdate=!0,T.renderBufferDirect(st,X,$,Q,I,Mt),Q.side=ae):T.renderBufferDirect(st,X,$,Q,I,Mt),I.onAfterRender(T,X,st,$,Q,Mt)}function Ca(I){let X=0;for(let st of I)st.texture!==null&&X++;return X}function ar(I,X,st){X.isScene!==!0&&(X=Ae);let $=Bt.get(I),Q=S.state.lights,Mt=S.state.shadowsArray,zt=Q.state.version,bt=at.getParameters(I,Q.state,Mt,X,st,S.state.lightProbeGridArray),Ct=at.getProgramCacheKey(bt),Jt=$.programs;$.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?X.environment:null,$.fog=X.fog;let ie=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;$.envMap=L.get(I.envMap||$.environment,ie),$.envMapRotation=$.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,Jt===void 0&&(I.addEventListener("dispose",xe),Jt=new Map,$.programs=Jt,$.programVariants=new Map);let me=Jt.get(Ct);if(me!==void 0){if($.currentProgram===me&&$.lightsStateVersion===zt)return Pa(I,bt),me}else bt.uniforms=at.getUniforms(I),P!==null&&I.isNodeMaterial&&P.build(I,st,bt),I.onBeforeCompile(bt,T),me=at.acquireProgram(bt,Ct),Jt.set(Ct,me),$.uniforms=bt.uniforms;let Wt=$.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Wt.clippingPlanes=j.uniform),Pa(I,bt),$.needsLights=cr(I),$.lightsStateVersion=zt,$.needsLights&&(Wt.ambientLightColor.value=Q.state.ambient,Wt.sunLights.value=Q.state.sun,Wt.sunLightShadows.value=Q.state.sunShadow,Wt.directionalLights.value=Q.state.directional,Wt.directionalLightShadows.value=Q.state.directionalShadow,Wt.spotLights.value=Q.state.spot,Wt.spotLightShadows.value=Q.state.spotShadow,Wt.rectAreaLights.value=Q.state.rectArea,Wt.ltc_1.value=Q.state.rectAreaLTC1,Wt.ltc_2.value=Q.state.rectAreaLTC2,Wt.pointLights.value=Q.state.point,Wt.pointLightShadows.value=Q.state.pointShadow,Wt.hemisphereLights.value=Q.state.hemi,Wt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Wt.sunShadowCascade.value=Q.state.sunShadowCascade,Wt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Wt.spotLightMatrix.value=Q.state.spotLightMatrix,Wt.spotLightMap.value=Q.state.spotLightMap,Wt.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=Ca(S.state.lightProbeGridArray),$.currentProgram=me,$.uniformsList=null,me}function jo(I,X,st,$,Q){let Mt=Bt.get(I),zt=Mt.currentProgram.id+","+$+","+Q,bt=Mt.programVariants.get(zt);return bt===void 0?(bt=ar(I,X,st),Mt.programVariants.set(zt,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=$,Mt.toneMapping=Q),bt}function fs(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=uo.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function Pa(I,X){let st=Bt.get(I);st.outputColorSpace=X.outputColorSpace,st.batching=X.batching,st.batchingColor=X.batchingColor,st.instancing=X.instancing,st.instancingColor=X.instancingColor,st.instancingMorph=X.instancingMorph,st.skinning=X.skinning,st.morphTargets=X.morphTargets,st.morphNormals=X.morphNormals,st.morphColors=X.morphColors,st.morphTargetsCount=X.morphTargetsCount,st.numClippingPlanes=X.numClippingPlanes,st.numIntersection=X.numClipIntersection,st.vertexAlphas=X.vertexAlphas,st.vertexTangents=X.vertexTangents,st.toneMapping=X.toneMapping}function or(I,X,st,$,Q){X.isScene!==!0&&(X=Ae),Ot.resetTextureUnits();let Mt=X.fog,zt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?X.environment:null,bt=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Pe.workingColorSpace,Ct=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Jt=L.get($.envMap||zt,Ct),ie=$.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,me=!!st.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Wt=!!st.morphAttributes.position,be=!!st.morphAttributes.normal,en=!!st.morphAttributes.color,Fe=ki;$.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Fe=T.toneMapping);let ze=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,xn=ze!==void 0?ze.length:0,Ut=Bt.get($),_n=S.state.lights;if(Xt===!0&&(te===!0||I!==H)){let nn=I===H&&$.id===F;j.setState($,I,nn)}let he=!1,ci=!1;$.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==_n.state.version||Q.isBatchedMesh&&Ut.batching===!1||!Q.isBatchedMesh&&Ut.batching===!0||Q.isBatchedMesh&&Ut.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ut.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ut.instancing===!1||!Q.isInstancedMesh&&Ut.instancing===!0||Q.isSkinnedMesh&&Ut.skinning===!1||!Q.isSkinnedMesh&&Ut.skinning===!0||Q.isInstancedMesh&&Ut.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ut.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ut.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ut.instancingMorph===!1&&Q.morphTexture!==null||Ut.envMap!==Jt||$.fog===!0&&Ut.fog!==Mt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==j.numPlanes||Ut.numIntersection!==j.numIntersection)||Ut.vertexAlphas!==ie||Ut.vertexTangents!==me||Ut.morphTargets!==Wt||Ut.morphNormals!==be||Ut.morphColors!==en||Ut.morphTargetsCount!==xn||Ut.numLightProbeGrids!==Ca(S.state.lightProbeGridArray)?he=!0:(Ut.outputColorSpace!==bt||Ut.toneMapping!==Fe)&&(ci=!0):(he=!0,Ut.__version=$.version);let Dn=Ut.currentProgram;(he===!0||ci===!0)&&(Dn=ci===!0?jo($,X,Q,bt,Fe):ar($,X,Q),P&&$.isNodeMaterial&&P.onUpdateProgram($,Dn,Ut));let Da=!1,ur=!1,Vr=!1,Le=Dn.getUniforms(),kn=Ut.uniforms;if(dt.useProgram(Dn.program)&&(Da=!0,ur=!0,Vr=!0),$.id!==F&&(F=$.id,ur=!0),Da||H!==I){dt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Le.setValue(G,"projectionMatrix",I.projectionMatrix),Le.setValue(G,"viewMatrix",I.matrixWorldInverse);let En=Le.map.cameraPosition;En!==void 0&&En.setValue(G,ee.setFromMatrixPosition(I.matrixWorld)),jt.logarithmicDepthBuffer&&Le.setValue(G,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Le.setValue(G,"isOrthographic",I.isOrthographicCamera===!0),H!==I&&(H=I,ur=!0,Vr=!0)}if(Ut.needsLights&&(_n.state.sunShadowMap.length>0&&Le.setValue(G,"sunShadowMap",_n.state.sunShadowMap,Ot),_n.state.directionalShadowMap.length>0&&Le.setValue(G,"directionalShadowMap",_n.state.directionalShadowMap,Ot),_n.state.spotShadowMap.length>0&&Le.setValue(G,"spotShadowMap",_n.state.spotShadowMap,Ot),_n.state.pointShadowMap.length>0&&Le.setValue(G,"pointShadowMap",_n.state.pointShadowMap,Ot)),Q.isSkinnedMesh){Le.setOptional(G,Q,"bindMatrix"),Le.setOptional(G,Q,"bindMatrixInverse");let nn=Q.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Le.setValue(G,"boneTexture",nn.boneTexture,Ot))}Q.isBatchedMesh&&(Le.setOptional(G,Q,"batchingTexture"),Le.setValue(G,"batchingTexture",Q._matricesTexture,Ot),Le.setOptional(G,Q,"batchingIdTexture"),Le.setValue(G,"batchingIdTexture",Q._indirectTexture,Ot),Le.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Le.setValue(G,"batchingColorTexture",Q._colorsTexture,Ot));let Wi=st.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&z.update(Q,st,Dn),(ur||Ut.receiveShadow!==Q.receiveShadow)&&(Ut.receiveShadow=Q.receiveShadow,Le.setValue(G,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&X.environment!==null&&(kn.envMapIntensity.value=X.environmentIntensity),kn.dfgLUT!==void 0&&(kn.dfgLUT.value=Nb()),ur){if(Le.setValue(G,"toneMappingExposure",T.toneMappingExposure),Ut.needsLights&&lr(kn,Vr),Mt&&$.fog===!0&&ot.refreshFogUniforms(kn,Mt),ot.refreshMaterialUniforms(kn,$,it,rt,S.state.transmissionRenderTarget[I.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let nn=x,En=0;for(let ds of S.state.lightProbeGridArray)ds.texture!==null&&(nn.textures[En]=ds.texture,nn.min[En]=ds.boundingBox.min,nn.max[En]=ds.boundingBox.max,nn.resolution[En]=ds.resolution,nn.intensity[En]=ds.intensity,En++);for(let ds in nn)nn[ds].length=En;kn.probesSH.value=nn.textures,kn.probesMin.value=nn.min,kn.probesMax.value=nn.max,kn.probesResolution.value=nn.resolution,kn.probesIntensity.value=nn.intensity}uo.upload(G,fs(Ut),kn,Ot)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(uo.upload(G,fs(Ut),kn,Ot),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Le.setValue(G,"center",Q.center),Le.setValue(G,"modelViewMatrix",Q.modelViewMatrix),Le.setValue(G,"normalMatrix",Q.normalMatrix),Le.setValue(G,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let nn=$.uniformsGroups;for(let En=0,ds=nn.length;En<ds;En++){let vm=nn[En];_t.update(vm,Dn),_t.bind(vm,Dn)}}return Dn}function lr(I,X){I.ambientLightColor.needsUpdate=X,I.sunLights.needsUpdate=X,I.sunLightShadows.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function cr(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(I,X,st){let $=Bt.get(I);$.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Bt.get(I.texture).__webglTexture=X,Bt.get(I.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:st,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let st=Bt.get(I);st.__webglFramebuffer=X,st.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,st=0){N=I,U=X,k=st;let $=null,Q=!1,Mt=!1;if(I){let bt=Bt.get(I);if(bt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(G.FRAMEBUFFER,bt.__webglFramebuffer),Y.copy(I.viewport),W.copy(I.scissor),tt=I.scissorTest,dt.viewport(Y),dt.scissor(W),dt.setScissorTest(tt),F=-1;return}else if(bt.__webglFramebuffer===void 0)Ot.setupRenderTarget(I);else if(bt.__hasExternalTextures)Ot.rebindTextures(I,Bt.get(I.texture).__webglTexture,Bt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ie=I.depthTexture;if(bt.__boundDepthTexture!==ie){if(ie!==null&&Bt.has(ie)&&(I.width!==ie.image.width||I.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(I)}}let Ct=I.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Mt=!0);let Jt=Bt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Jt[X])?$=Jt[X][st]:$=Jt[X],Q=!0):I.samples>0&&Ot.useMultisampledRTT(I)===!1?$=Bt.get(I).__webglMultisampledFramebuffer:Array.isArray(Jt)?$=Jt[st]:$=Jt,Y.copy(I.viewport),W.copy(I.scissor),tt=I.scissorTest}else Y.copy(xt).multiplyScalar(it).round(),W.copy(mt).multiplyScalar(it).round(),tt=Dt;if(st!==0&&($=A),dt.bindFramebuffer(G.FRAMEBUFFER,$)&&dt.drawBuffers(I,$),dt.viewport(Y),dt.scissor(W),dt.setScissorTest(tt),Q){let bt=Bt.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,bt.__webglTexture,st)}else if(Mt){let bt=X;for(let Ct=0;Ct<I.textures.length;Ct++){let Jt=Bt.get(I.textures[Ct]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ct,Jt.__webglTexture,st,bt)}}else if(I!==null&&st!==0){let bt=Bt.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bt.__webglTexture,st)}F=-1};function Ia(I){let X=Bt.get(I);return(X.__readFormat!==I.format||X.__readType!==I.type)&&(X.__readFormat=I.format,X.__readType=I.type,X.__formatReadable=jt.textureFormatReadable(I.format),X.__typeReadable=jt.textureTypeReadable(I.type)),X}this.readRenderTargetPixels=function(I,X,st,$,Q,Mt,zt,bt=0){if(!(I&&I.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Jt=dt.getBoundFramebuffer(G.READ_FRAMEBUFFER);dt.bindFramebuffer(G.READ_FRAMEBUFFER,Ct);try{let ie=I.textures[bt],me=ie.format,Wt=ie.type;I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+bt);let be=Ia(ie);if(be.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-$&&st>=0&&st<=I.height-Q&&G.readPixels(X,st,$,Q,ft.convert(me),ft.convert(Wt),Mt)}finally{dt.bindFramebuffer(G.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(I,X,st,$,Q,Mt,zt,bt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&zt!==void 0&&(Ct=Ct[zt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(X>=0&&X<=I.width-$&&st>=0&&st<=I.height-Q){let Jt=dt.getBoundFramebuffer(G.READ_FRAMEBUFFER);dt.bindFramebuffer(G.READ_FRAMEBUFFER,Ct);let ie=I.textures[bt],me=ie.format,Wt=ie.type;I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+bt);let be=Ia(ie);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,en),G.bufferData(G.PIXEL_PACK_BUFFER,Mt.byteLength,G.STREAM_READ),G.readPixels(X,st,$,Q,ft.convert(me),ft.convert(Wt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(G.READ_FRAMEBUFFER,Jt);let Fe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await R0(G,Fe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,en),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Mt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(en),G.deleteSync(Fe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,st=0){let $=Math.pow(2,-st),Q=Math.floor(I.image.width*$),Mt=Math.floor(I.image.height*$),zt=X!==null?X.x:0,bt=X!==null?X.y:0;Ot.setTexture2D(I,0),dt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,st,0,0,zt,bt,Q,Mt),dt.unbindTexture()},this.copyTextureToTexture=function(I,X,st=null,$=null,Q=0,Mt=0){let zt,bt,Ct,Jt,ie,me,Wt,be,en,Fe=I.isCompressedTexture?I.mipmaps[Mt]:I.image;if(st!==null)zt=st.max.x-st.min.x,bt=st.max.y-st.min.y,Ct=st.isBox3?st.max.z-st.min.z:1,Jt=st.min.x,ie=st.min.y,me=st.isBox3?st.min.z:0;else{let Le=Math.pow(2,-Q);zt=Math.floor(I.width*Le),bt=Math.floor(I.height*Le),I.isDataArrayTexture?Ct=Fe.depth:I.isData3DTexture?Ct=Math.floor(Fe.depth*Le):Ct=1,Jt=0,ie=0,me=0}$!==null?(Wt=$.x,be=$.y,en=$.z):(Wt=0,be=0,en=0);let ze=ft.convert(X.format),xn=ft.convert(X.type),Ut;X.isData3DTexture?(Ot.setTexture3D(X,0),Ut=G.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ot.setTexture2DArray(X,0),Ut=G.TEXTURE_2D_ARRAY):(Ot.setTexture2D(X,0),Ut=G.TEXTURE_2D),dt.activeTexture(G.TEXTURE0),dt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),dt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),dt.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let _n=dt.getParameter(G.UNPACK_ROW_LENGTH),he=dt.getParameter(G.UNPACK_IMAGE_HEIGHT),ci=dt.getParameter(G.UNPACK_SKIP_PIXELS),Dn=dt.getParameter(G.UNPACK_SKIP_ROWS),Da=dt.getParameter(G.UNPACK_SKIP_IMAGES);dt.pixelStorei(G.UNPACK_ROW_LENGTH,Fe.width),dt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe.height),dt.pixelStorei(G.UNPACK_SKIP_PIXELS,Jt),dt.pixelStorei(G.UNPACK_SKIP_ROWS,ie),dt.pixelStorei(G.UNPACK_SKIP_IMAGES,me);let ur=I.isDataArrayTexture||I.isData3DTexture,Vr=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Le=Bt.get(I),kn=Bt.get(X),Wi=Bt.get(Le.__renderTarget),nn=Bt.get(kn.__renderTarget);dt.bindFramebuffer(G.READ_FRAMEBUFFER,Wi.__webglFramebuffer),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let En=0;En<Ct;En++)ur&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Bt.get(I).__webglTexture,Q,me+En),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Bt.get(X).__webglTexture,Mt,en+En)),G.blitFramebuffer(Jt,ie,Jt+zt,ie+bt,Wt,be,Wt+zt,be+bt,G.DEPTH_BUFFER_BIT,G.NEAREST);dt.bindFramebuffer(G.READ_FRAMEBUFFER,null),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||I.isRenderTargetTexture||Bt.has(I)){let Le=Bt.get(I),kn=Bt.get(X);dt.bindFramebuffer(G.READ_FRAMEBUFFER,D),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,B);for(let Wi=0;Wi<Ct;Wi++)ur?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Le.__webglTexture,Q,me+Wi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Le.__webglTexture,Q),Vr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,kn.__webglTexture,Mt,en+Wi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,kn.__webglTexture,Mt),Q!==0?G.blitFramebuffer(Jt,ie,Jt+zt,ie+bt,Wt,be,Wt+zt,be+bt,G.COLOR_BUFFER_BIT,G.NEAREST):Vr?G.copyTexSubImage3D(Ut,Mt,Wt,be,en+Wi,Jt,ie,zt,bt):G.copyTexSubImage2D(Ut,Mt,Wt,be,Jt,ie,zt,bt);dt.bindFramebuffer(G.READ_FRAMEBUFFER,null),dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Vr?I.isDataTexture||I.isData3DTexture?G.texSubImage3D(Ut,Mt,Wt,be,en,zt,bt,Ct,ze,xn,Fe.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(Ut,Mt,Wt,be,en,Fe.width,Fe.height,Ct,ze,Fe.data):G.texSubImage3D(Ut,Mt,Wt,be,en,zt,bt,Ct,ze,xn,Fe):I.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Mt,Wt,be,zt,bt,ze,xn,Fe.data):I.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Mt,Wt,be,Fe.width,Fe.height,ze,Fe.data):G.texSubImage2D(G.TEXTURE_2D,Mt,Wt,be,zt,bt,ze,xn,Fe);dt.pixelStorei(G.UNPACK_ROW_LENGTH,_n),dt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,he),dt.pixelStorei(G.UNPACK_SKIP_PIXELS,ci),dt.pixelStorei(G.UNPACK_SKIP_ROWS,Dn),dt.pixelStorei(G.UNPACK_SKIP_IMAGES,Da),Mt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&G.generateMipmap(Ut),dt.unbindTexture()},this.initRenderTarget=function(I){Bt.get(I).__webglFramebuffer===void 0&&Ot.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ot.setTextureCube(I,0):I.isData3DTexture?Ot.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ot.setTexture2DArray(I,0):Ot.setTexture2D(I,0),dt.unbindTexture()},this.resetState=function(){U=0,k=0,N=null,dt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var vn={};Wr(vn,{BROKEN:()=>we,FREE:()=>yg,HALF:()=>Qe,HOLE:()=>Js,HOLE_BOX:()=>Eh,KICK:()=>gn,LEN:()=>qe,MU:()=>Sr,RETRY:()=>Xl,RIDGE:()=>Ze,RULES:()=>Sh,SERIT:()=>Qs,START:()=>bn,THICK:()=>jd,TUTUS:()=>la,WATER:()=>Yn,at:()=>ue,bank:()=>go,berm:()=>Yl,clamp:()=>js,fbm:()=>xg,feature:()=>po,floeAt:()=>mo,floes:()=>Ei,hash:()=>Si,inHole:()=>Ni,line:()=>Rn,names:()=>qb,noise:()=>oa,project:()=>ts,rng:()=>Fi,sDiff:()=>De,setShore:()=>tp,smooth:()=>br});var Mr=Math.PI/180,bh={buz:{id:"buz",ad:"Buz g\xF6l\xFC",kural:2,tutus:1,pist:{half:4.6,start:[-153.5,-26],cp:[[-161,-62],[-156,-36],[-149,-6],[-140,23],[-125,46],[-104,56],[-85,50],[-75,34],[-73,12],[-74,-12],[-73,-36],[-66,-57],[-65,-76],[-77,-90],[-95,-87],[-112,-82],[-131,-91],[-149,-86]],ridge:{yer:[-142,18],ramp:3.4,len:2.7,ang:9.2*Mr,d:.2},kick:{sonra:21,len:2,ang:6.8*Mr,w:3.2,d:-.9},zor:{bas:[-73.2,17],son:[-73.6,-8],out:3.2,geri:24,serit:[-1,1.38,-3.45]}},gunes:[265,10]},col:{id:"col",ad:"\xC7\xF6l",deneme:!0,kural:1,tutus:1.5,pist:{half:4.2,start:[-15,12],cp:[[-13.5,30],[-14.5,16],[-15.5,2],[-16.5,-12],[-14.5,-25.5],[-7,-35],[4,-37.5],[13,-32],[15,-21.5],[11.5,-10.5],[12.5,1],[18,12],[18.5,24],[12,34],[1,38.5],[-8.5,37.5]],ridge:{yer:[-16,-5],ramp:8.4,len:3.6,ang:7*Mr,d:0},kick:{yer:[6,37],len:2.6,ang:6*Mr,w:8.4,d:0},zor:{bas:[11.6,-7],son:[16.2,9],out:2.2,geri:19,serit:[-1.75,1.95]}},gunes:[221.16,32.74],yazi:{yuk:"Kum, kayalar ve da\u011Flar y\xFCkleniyor.",giris:"3 tur. Teker izlerinin i\xE7i tutar, gev\u015Fek kum yava\u015Flat\u0131r. Yumu\u015Fak kumda ta\u015F \u015Feritlerden birinden ge\xE7, yoksa g\xF6m\xFCl\xFCrs\xFCn.",ridge:"Kumul",zor:"Yumu\u015Fak kum",kick:"K\xFC\xE7\xFCk kumul",dustu:"Kuma g\xF6m\xFCld\xFCn",hic:"Kuma hi\xE7 g\xF6m\xFClmedin"},haritaRenk:[242,214,176],kapi:[40,78,122,158],zemin:{mu:[.62,.57,.47,.74],rr:[.03,.085,.66,.014]},gun:[1.62,1.5,1.3],ortam:[[.215,.195,.2],[.3,.235,.205],[.46,.262,.146]],kir:[.66,.4,.24],toz:[.8,.49,.29],pus:9e3,pusRenk:[.62,.68,.8]},orman:{id:"orman",ad:"Orman",deneme:!0,kural:1,tutus:1.5,pist:{half:3,start:[15.4,13],cp:[[14.5,29],[15.3,16],[15.6,3],[14.2,-9],[14.6,-22],[8.5,-33.5],[-3,-37.5],[-13,-33],[-15.5,-21.5],[-10.8,-11],[-11.2,1],[-17,12.5],[-16,25.5],[-8,34.5],[3.5,38.5],[11,36.5]],ridge:{yer:[14.5,-5],ramp:6,len:3.2,ang:7*Mr,d:0},kick:{yer:[-5,36.5],len:2.4,ang:6*Mr,w:6,d:0},zor:{bas:[-11.6,-8],son:[-14.2,7],out:1.6,geri:18,serit:[-1.35,1.35]}},gunes:[62,46],su:-.0526,tozPay:.3,sesDosya:"orman/ortam.mp3",dereSes:[40.7,12],yazi:{yuk:"A\u011Fa\xE7lar, yapraklar ve dere y\xFCkleniyor.",giris:"3 tur. K\u0131z\u0131l toprak yol tutar, kenardaki yapraklar kayd\u0131r\u0131r. Dereyi ta\u015Flar\u0131n \xFCst\xFCnden ge\xE7, yoksa motor su al\u0131r.",ridge:"T\xFCmsek",zor:"Dere",kick:"K\xFC\xE7\xFCk t\xFCmsek",dustu:"Dereye d\xFC\u015Ft\xFCn",hic:"Dereye hi\xE7 d\xFC\u015Fmedin"},haritaRenk:[226,190,160],kapi:[40,78,122,158],zemin:{mu:[.64,.5,.44,.66],rr:[.026,.075,.62,.014]},gun:[3,2.68,2.05],ortam:[[.305,.32,.285],[.185,.215,.145],[.12,.078,.055]],kir:[.235,.135,.092],toz:[.42,.27,.195],pus:210,pusRenk:[.235,.3,.165],leke:20,lekeKay:[.0557,.1475]},koy:{id:"koy",ad:"K\xF6y",deneme:!0,kural:1,tutus:1.5,pist:{half:3,start:[-20.2,13],cp:[[-20,23.5],[-20.6,12.5],[-20.2,1.5],[-18.8,-10.5],[-19.8,-21.5],[-14.2,-31],[-3.8,-33],[5,-28],[13.3,-25.3],[19.8,-17.2],[20.8,-5.5],[18.8,6],[18.4,17.2],[18.8,28],[12.3,35.6],[2,35.6],[-7.5,34.6],[-16,32]],ridge:{yer:[-19.4,-6],ramp:6,len:3.2,ang:7*Mr,d:0},kick:{yer:[1,36.5],len:2.4,ang:6*Mr,w:6,d:0},zor:{bas:[19.2,4],son:[18.5,17],out:1.6,geri:17,serit:[-1.3,1.3]}},gunes:[228,50],su:-.24,tozPay:.55,sesDosya:"koy/ortam.mp3",dereSes:[40.7,12],yazi:{yuk:"G\xF6l, otlar ve a\u011Fa\xE7lar y\xFCkleniyor.",giris:"3 tur. Turuncu toprak yol tutar, kenardaki otlar yava\u015Flat\u0131r. G\xF6l\xFCn aya\u011F\u0131n\u0131 s\u0131r\u0131k k\xF6pr\xFClerden ge\xE7, yoksa motor su al\u0131r.",ridge:"T\xFCmsek",zor:"K\xF6pr\xFC",kick:"K\xFC\xE7\xFCk t\xFCmsek",dustu:"Suya d\xFC\u015Ft\xFCn",hic:"Suya hi\xE7 d\xFC\u015Fmedin"},haritaRenk:[236,176,122],kapi:[40,78,122,158],zemin:{mu:[.64,.46,.44,.68],rr:[.027,.11,.62,.016]},gun:[1.5,1.36,1.1],ortam:[[.5,.55,.62],[.33,.34,.33],[.23,.145,.085]],kir:[.46,.235,.115],toz:[.74,.42,.24],pus:420,pusRenk:[.56,.64,.72],acik:!0}},Fb=()=>{let i=globalThis;if(i.BUZ_HARITA)return i.BUZ_HARITA;if(i.process&&i.process.env&&i.process.env.HARITA)return i.process.env.HARITA;try{let t=new URLSearchParams(i.location.search).get("h")||(/[#&]h=(\w+)/.exec(i.location.hash)||[])[1];if(t)return t}catch{}try{return i.localStorage.getItem("buzrc.harita")}catch{return null}},ce=bh[Fb()]||bh.buz,Zt=ce.id==="buz";var fi=ce.pist,Sh=ce.kural,Qe=fi.half,la=ce.tutus,Vl=fi.cp;function Si(i,t=0){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var gg=i=>i*i*(3-2*i);function oa(i,t){let e=Math.floor(i),n=Math.floor(t),s=gg(i-e),r=gg(t-n),a=Si(e,n),o=Si(e+1,n),l=Si(e,n+1),c=Si(e+1,n+1);return a+(o-a)*s+(l-a)*r+(a-o-l+c)*s*r}var xg=(i,t,e=4)=>{let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=s*oa(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r},js=(i,t,e)=>i<t?t:i>e?e:i,br=(i,t,e)=>{let n=js((e-i)/(t-i),0,1);return n*n*(3-2*n)};function Fi(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var zb=.5;function Bb(){let i=Vl.length,t=[];for(let h=0;h<i;h++){let d=Vl[(h+i-1)%i],f=Vl[h],p=Vl[(h+1)%i],v=Vl[(h+2)%i];for(let m=0;m<60;m++){let g=m/60,_=g*g,b=_*g;t.push([0,1].map(x=>.5*(2*f[x]+(p[x]-d[x])*g+(2*d[x]-5*f[x]+4*p[x]-v[x])*_+(3*f[x]-d[x]-3*p[x]+v[x])*b)))}}let e=[0];for(let h=0;h<t.length;h++){let d=t[h],f=t[(h+1)%t.length];e.push(e[h]+Math.hypot(f[0]-d[0],f[1]-d[1]))}let n=e[t.length],s=Math.round(n/zb),r=new Float32Array(s),a=new Float32Array(s),o=0;for(let h=0;h<s;h++){let d=h*n/s;for(;e[o+1]<d;)o++;let f=(d-e[o])/(e[o+1]-e[o]),p=t[o],v=t[(o+1)%t.length];r[h]=p[0]+(v[0]-p[0])*f,a[h]=p[1]+(v[1]-p[1])*f}for(let h=0;h<30;h++)for(let d of[r,a]){let f=d.slice();for(let p=0;p<s;p++)d[p]=f[p]*.5+.25*(f[(p+s-1)%s]+f[(p+1)%s])}let l=new Float32Array(s),c=new Float32Array(s),u=new Float32Array(s);for(let h=0;h<s;h++){let d=(h+s-1)%s,f=(h+1)%s,p=r[f]-r[d],v=a[f]-a[d],m=Math.hypot(p,v);l[h]=p/m,c[h]=v/m}for(let h=0;h<s;h++){let d=(h+s-2)%s,f=(h+2)%s;u[h]=(l[d]*c[f]-c[d]*l[f])/(4*n/s)}return{X:r,Z:a,TX:l,TZ:c,K:u,N:s,L:n,ds:n/s}}var Rn=Bb(),qe=Rn.L;function ts(i,t,e=-1){let{X:n,Z:s,TX:r,TZ:a,N:o,ds:l}=Rn,c=0,u=1e18;if(e>=0)for(let p=-14;p<=14;p++){let v=(e+p+o)%o,m=(n[v]-i)**2+(s[v]-t)**2;m<u&&(u=m,c=v)}if(e<0||u>900){u=1e18;for(let p=0;p<o;p++){let v=(n[p]-i)**2+(s[p]-t)**2;v<u&&(u=v,c=p)}}let h=i-n[c],d=t-s[c],f=h*r[c]+d*a[c];return{i:c,s:c*l+f,d:h*-a[c]+d*r[c]}}function ue(i,t=0){let{X:e,Z:n,TX:s,TZ:r,N:a,ds:o}=Rn,l=(i/o%a+a)%a,c=Math.floor(l),u=(c+1)%a,h=l-c,d=s[c]+(s[u]-s[c])*h,f=r[c]+(r[u]-r[c])*h;return{x:e[c]+(e[u]-e[c])*h-f*t,z:n[c]+(n[u]-n[c])*h+d*t,tx:d,tz:f}}var Wl=(i,t)=>ts(i,t).s,bn=Wl(...fi.start),Ze={...fi.ridge,s:Wl(...fi.ridge.yer)},we={s0:Wl(...fi.zor.bas),s1:Wl(...fi.zor.son),out:fi.zor.out},gn={...fi.kick,s:fi.kick.yer?Wl(...fi.kick.yer):we.s1+fi.kick.sonra},Xl=we.s0-fi.zor.geri,Qs=fi.zor.serit,Ob=(i,t)=>(i%t+t)%t,De=(i,t)=>{let e=Ob(i-t,qe);return e>qe/2?e-qe:e};function Yl(i,t){if(!Zt)return 0;let e=Math.abs(t)-Qe-.45,n=t>0?7:3;if(e<-.7||e>1.1)return 0;let s=.55+.9*oa(i*.55,n)*(.55+.9*oa(i*1.9,n+5)),r=Math.min(De(i,we.s0-1.5),De(we.s1+1.5,i)),a=r>-2?1-br(-2,0,r):1;return .155*s*a*Math.exp(-((e/(e<0?.2:.34))**2))}function vg(i,t,e,n,s,r){if(i<0||i>e+.55||Math.abs(t)>s/2+r)return 0;let a=.55,o=u=>n*(u-a*(1-Math.exp(-u/a))),l=i<=e?o(i):o(e)*(1-(i-e)/.55),c=Math.abs(t)-s/2;return c>0&&(l*=1-c/r),Math.max(0,l)}var Hb=Math.tan(Ze.ang),Gb=Math.tan(gn.ang);function po(i,t){if(!Zt)return null;let e=De(i,Ze.s);if(e>-4&&e<2.4){let n=vg(e+Ze.len,t-Ze.d+.22*Math.sin(e*1.3),Ze.len,Hb,Ze.ramp,.34),s=Math.abs(t-Ze.d),r=e+.35+.3*Math.sin(t*1.7)+.16*Math.sin(t*4.1),o=.2*(br(Ze.ramp/2+.05,Ze.ramp/2+.5,s)*(1-br(4,4.5,Math.abs(t)-0))*(.75+.6*oa(t*2.3+31,4)))*Math.exp(-((r/.42)**2));if(n>o)return{h:n,k:1};if(o>.004)return{h:o,k:2}}if(e=De(i,gn.s),e>-3&&e<1.2){let n=vg(e+gn.len,t-gn.d,gn.len,Gb,gn.w,.3);if(n>0)return{h:n,k:1}}return null}function Vb(){let i=[],t=we.s0,e=De(we.s1,t),n=Qe+we.out,s=Fi(41),r=(a,o)=>(Si(a,o)-.5)*.8;for(let a=0;a<=26;a++){let o=a/26;i.push([t+r(a,1)*.5+.12*Math.sin(o*9),-n+2*n*o])}for(let a=1;a<46;a++){let o=a/46;i.push([t+e*o,n+r(a,2)*1.5])}for(let a=0;a<=26;a++){let o=a/26;i.push([t+e+r(a,3)*.5+.12*Math.sin(o*8),n-2*n*o])}for(let a=1;a<46;a++){let o=a/46;i.push([t+e*(1-o),-n+r(a,4)*1.5])}return i.map(([a,o])=>{let l=ue(a,o);return[l.x,l.z]})}var Js=Zt?Vb():[],ei=Js.reduce((i,t)=>[Math.min(i[0],t[0]),Math.min(i[1],t[1]),Math.max(i[2],t[0]),Math.max(i[3],t[1])],[1e9,1e9,-1e9,-1e9]),Eh=ei;function Ni(i,t){if(i<ei[0]||t<ei[1]||i>ei[2]||t>ei[3])return!1;let e=!1;for(let n=0,s=Js.length-1;n<Js.length;s=n++){let r=Js[n],a=Js[s];r[1]>t!=a[1]>t&&i<(a[0]-r[0])*(t-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}function $d(i,t,e,n){let s=[];for(let r=0;r<i.length;r++){let a=i[r],o=i[(r+1)%i.length],l=t*a[0]+e*a[1]-n,c=t*o[0]+e*o[1]-n;if(l<=0&&s.push(a),l<0&&c>0||l>0&&c<0){let u=l/(l-c);s.push([a[0]+(o[0]-a[0])*u,a[1]+(o[1]-a[1])*u])}}return s}var yg=.024,jd=.085,Yn=-.03;function Wb(){let i=Fi(77),t=we.s0,e=De(we.s1,t),n=Qe+we.out,s=[],r=(c,u)=>{let h=Math.min(c,e-c)/(e/2);return .92+.62*(1-br(0,.55,h))+.25*br(2.5,5,Math.abs(u))};for(let c=0;c<6e3;c++){let u=i()*e,h=(i()*2-1)*(n+.3),d=r(u,h)*(.8+.55*Si(c,9)),f=!0;for(let p of s)if(Math.hypot(p[0]-u,p[1]-h)<(d+p[2])*.5){f=!1;break}f&&s.push([u,h,d])}let a=s.map(([c,u,h])=>{let d=ue(t+c,u);return{x:d.x,z:d.z,s:c,d:u,k:h}}),o=[],l=new Set;return a.forEach((c,u)=>{let h=Math.abs(c.d)<Qe-.4;if(!(Si(u,21)>(h?.42:.26)||h&&c.k>.92||c.s<3||c.s>e-3)){for(let d of l)if(Math.hypot(a[d].s-c.s,a[d].d-c.d)<(h?2.3:1.7))return;l.add(u)}}),a.forEach((c,u)=>{if(l.has(u))return;let h=[[c.x-3,c.z-3],[c.x+3,c.z-3],[c.x+3,c.z+3],[c.x-3,c.z+3]];a.forEach((g,_)=>{if(u===_)return;let b=g.x-c.x,x=g.z-c.z,M=Math.hypot(b,x);if(M>5)return;b/=M,x/=M;let S=.045+.1*Si(Math.min(u,_),Math.max(u,_));h=$d(h,b,x,b*(c.x+g.x)/2+x*(c.z+g.z)/2-S)});for(let[g,_,b]of[[.1,0,-1],[e-.1,0,1],[e/2,n-.15,2],[e/2,-n+.15,-2]]){let x=ue(t+g,_),M=Math.abs(b)===1?x.tx*b:-x.tz*Math.sign(b),S=Math.abs(b)===1?x.tz*b:x.tx*Math.sign(b);h=$d(h,M,S,M*x.x+S*x.z)}if(!Ni(c.x,c.z)||h.length<3)return;for(let g=0;g<16;g++){let _=!0;for(let b=0;b<h.length&&_;b++){let x=h[b],M=h[(b+1)%h.length];for(let S of[0,.33,.66])if(!Ni(x[0]+(M[0]-x[0])*S,x[1]+(M[1]-x[1])*S)){_=!1;break}}if(_)break;if(g===15)return;h=h.map(b=>[c.x+(b[0]-c.x)*.955,c.z+(b[1]-c.z)*.955])}for(let g=0;g<3;g++){let _=i()*6.283,b=Math.cos(_),x=Math.sin(_),M=-1e9;for(let S of h)M=Math.max(M,b*S[0]+x*S[1]);h=$d(h,b,x,M-.05-.12*i())}if(h.length<3)return;let d=0,f=0,p=0;if(h.forEach((g,_)=>{let b=h[(_+1)%h.length],x=g[0]*b[1]-b[0]*g[1];d+=x,f+=(g[0]+b[0])*x,p+=(g[1]+b[1])*x}),d/=2,Math.abs(d)<.16)return;f/=6*d,p/=6*d;let v=0,m=0;h.forEach(g=>{let _=Math.hypot(g[0]-f,g[1]-p);v+=_*_,m=Math.max(m,_)}),o.push({x:f,z:p,P:h.map(g=>[g[0]-f,g[1]-p]),A:Math.abs(d),R:m,r2:v/h.length*.5,y0:Yn+yg*(.8+.5*Si(u,5)),t:[(Si(u,6)-.5)*.03,(Si(u,7)-.5)*.03],seed:Si(u,8)})}),o}var Ei=Zt?Wb():[],ql=Zt?Math.ceil(ei[2]-ei[0])+2:0,Qd=Zt?Math.ceil(ei[3]-ei[1])+2:0,_g=Array.from({length:ql*Qd},()=>[]);Ei.forEach((i,t)=>{for(let e=Math.floor(i.z-i.R-ei[1]-.3);e<=i.z+i.R-ei[1]+.3;e++)for(let n=Math.floor(i.x-i.R-ei[0]-.3);n<=i.x+i.R-ei[0]+.3;n++)n>=0&&e>=0&&n<ql&&e<Qd&&_g[e*ql+n].push(t)});function mo(i,t,e){let n=Math.floor(i-ei[0]),s=Math.floor(t-ei[1]);if(n<0||s<0||n>=ql||s>=Qd)return-1;for(let r of _g[s*ql+n]){let a=Ei[r],o=e&&e[r],l=i-a.x-(o?o.dx:0),c=t-a.z-(o?o.dz:0);if(l*l+c*c>a.R*a.R)continue;let u=!0,h=a.P,d=0;for(let f=0;f<h.length;f++){let p=h[f],v=h[(f+1)%h.length],m=(v[0]-p[0])*(c-p[1])-(v[1]-p[1])*(l-p[0]);if(m!==0){if(d===0)d=Math.sign(m);else if(Math.sign(m)!==d){u=!1;break}}}if(u)return r}return-1}var Jd=null;function tp(i){Jd=i}function go(i,t){if(!Zt)return 0;let e=Jd?Jd(i,t):-99;return e<-1.2?0:.1*br(-1.2,.4,e)+Math.max(0,e)*.32+.16*xg(i*.9,t*.9,2)*br(-.6,1.5,e)}var Sr=[.36,.5,.56,.54,.62],qb=["saydam","beyaz","kar","par\xE7a","plaka"];var ep=(i,t,e,n,s,r,a,o,l)=>[[0,n+.03,t],[i,n+.035,t-.022],[-i,n+.035,t-.022],[i*.9,n+.045,-e],[-i*.9,n+.045,-e],[r,s,o],[-r,s,o],[r,s,a],[-r,s,a],[0,n,0],[0,n+.005,t*.55],[0,n+.005,-e*.55],[l+.02,n+.07,0],[-l-.02,n+.07,0]],Sn=[{id:"buggy",ad:"Buggy",kisa:"Buggy",kmh:47,tur:"Hafif ve dengeli",guc:[4,4,3,3],fiz:{m:3.4,I:[.085,.115,.05],r:.078,wb:.172,tw:.152,drop:-.0475,travel:.062,k:430,c:20,creb:34,bump:4200,fmax:33,vmax:17.2,iw:.0013,split:.42,steer0:.56,steer1:.235,counter:.8,drag:.026,mu:1,cap:[80,36],body:[[0,-.015,.285],[.115,-.01,.262],[-.115,-.01,.262],[.09,0,-.272],[-.09,0,-.272],[.125,.15,-.255],[-.125,.15,-.255],[.075,.135,.02],[-.075,.135,.02],[0,-.05,0],[0,-.045,.15],[0,-.045,-.15],[.17,.02,0],[-.17,.02,0]]},gor:{golge:[.115,.235],iz:.062},kam:{uzak:1,yuk:1},ses:{perde:1,motor:1,disli:.8,aktar:1,tok:1,alt:.35}},{id:"arazi",ad:"Arazi 4x4",kisa:"Arazi 4x4",kmh:43,tur:"Kutu g\xF6vde, iri teker",guc:[3,3.5,4,4],fiz:{m:4.3,I:[.12,.15,.075],r:.089,wb:.158,tw:.15,drop:-.064,travel:.072,k:540,c:25,creb:42,bump:5200,fmax:41,vmax:14.8,iw:.0022,split:.5,steer0:.54,steer1:.25,counter:.8,drag:.031,mu:1.06,cap:[100,45],body:ep(.105,.262,.264,-.052,.15,.084,-.222,.044,.15)},gor:{golge:[.118,.255],iz:.068},kam:{uzak:1.1,yuk:1.16},ses:{perde:.8,motor:1,disli:1.3,aktar:1.2,tok:1.15,alt:.55}},{id:"canavar",ad:"Canavar kamyonet",kisa:"Canavar",kmh:41,tur:"Dev teker, yumu\u015Fak s\xFCspansiyon",guc:[2.5,3,4.5,5],fiz:{m:5.6,I:[.2,.245,.13],r:.108,wb:.178,tw:.182,drop:-.082,travel:.092,k:520,c:27,creb:46,bump:6e3,fmax:52,vmax:13.8,iw:.0048,split:.5,steer0:.5,steer1:.26,counter:.8,drag:.036,mu:1.1,cap:[130,58],body:ep(.112,.285,.29,-.048,.206,.086,-.058,.066,.182)},gor:{golge:[.13,.285],iz:.094},kam:{uzak:1.26,yuk:1.34},ses:{perde:.66,motor:1.1,disli:1.5,aktar:1.3,tok:1.35,alt:.75}},{id:"ralli",ad:"Ralli",kisa:"Ralli",kmh:53,tur:"Al\xE7ak ve h\u0131zl\u0131, k\u0131r\u0131k buzda zor",guc:[5,4.5,2.5,1.5],fiz:{m:3,I:[.068,.096,.038],r:.06,wb:.166,tw:.146,drop:-.036,travel:.044,k:560,c:23,creb:36,bump:4200,fmax:34,vmax:19.6,iw:7e-4,split:.48,steer0:.54,steer1:.215,counter:.82,drag:.0215,mu:.97,cap:[72,32],body:ep(.128,.266,.262,-.032,.128,.09,-.15,.02,.146)},gor:{golge:[.132,.262],iz:.052},kam:{uzak:.96,yuk:.92},ses:{perde:1.16,motor:.95,disli:.7,aktar:.85,tok:.9,alt:.25}}],Mg=["H\u0131z","\u0130vme","Tutu\u015F","Engebe"],es=[["Turuncu",[.8,.085,.022],[.86,.85,.8]],["Mavi",[.02,.16,.62],[.9,.9,.88]],["Sar\u0131",[.86,.52,.02],[.03,.03,.035]],["Ye\u015Fil",[.03,.42,.11],[.9,.88,.8]],["Beyaz",[.8,.81,.82],[.72,.05,.03]],["Mor",[.3,.04,.52],[.88,.8,.3]]];for(let i of Sn){let t=i.fiz,e=t.m*9.81/4,n=e/t.k;for(let a=0;a<20;a++){let o=t.k*n*(1+.9*(n/t.travel)**2)-e,l=t.k*(1+2.7*(n/t.travel)**2);n-=o/l}t.e0=n,t.h0=t.r-t.drop-n,i.ses.top=t.vmax;let s=t.tw+i.gor.iz/2,r=Math.max(...t.body.map(a=>Math.abs(a[2])));t.kutu=[s,r,Math.max(...t.body.map(a=>a[1])),Math.hypot(s,r)]}var np=i=>Sn.find(t=>t.id===i)||Sn[0];var{clamp:Me,smooth:Kl}=vn,ca=1/240,bg=9.81,rp=Sn[0].fiz,Xb=[-.82,-.45,0,.45,.82],sp=null;function Ag(i){sp=i}var ns=null,Zl=null,ap=null;function Rg(i,t,e=null){ns=i,Zl=t,ap=e&&e.length?e:null}var Ue={h:0,t:0,f:-1,mu:.4,rr:.012,nx:0,ny:1,nz:0};function vo(i,t,e){let n=ts(i,t,e),s=0,r=-1,a=po(n.s,n.d);a&&(s=a.h,r=a.k===1?4:2);let o=Yl(n.s,n.d);o>s&&(s=o,o>.012&&(r=2));let l=go(i,t);return l>s&&(s=l,r=2),Ue.h=s,Ue.t=r,s}function Sg(i,t,e,n){if(ns)return ns(i,t,e,Ue);Ue.f=-1,Ue.nx=0,Ue.nz=0,Ue.ny=1;let s=vo(i,t,e);if(s<.02&&Ni(i,t)){let a=mo(i,t,n);if(a<0)return Ue.h=-9,Ue.t=-2,Ue;let o=n[a],l=Ei[a];Ue.h=o.y+o.sx*(i-l.x-o.dx)+o.sz*(t-l.z-o.dz),Ue.t=3,Ue.f=a;let c=1/Math.hypot(o.sx,1,o.sz);return Ue.nx=-o.sx*c,Ue.ny=c,Ue.nz=-o.sz*c,Ue.mu=Sr[3],Ue.rr=.03,Ue}let r=Ue.t;if(s>.004){let o=vo(i+.035,t,e)-vo(i-.035,t,e),l=vo(i,t+.035,e)-vo(i,t-.035,e),c=Me(o/(2*.035),-1.2,1.2),u=Me(l/(2*.035),-1.2,1.2),h=1/Math.hypot(c,1,u);Ue.nx=-c*h,Ue.ny=h,Ue.nz=-u*h,Ue.h=s}if(r>=0)Ue.t=r,Ue.mu=Sr[r],Ue.rr=r===2?.16:.02;else{let a=sp?sp(i,t):[.5,0],o=a[0],l=a[1];Ue.t=l>.5?2:o>.5?1:0,Ue.mu=Sr[0]+(Sr[1]-Sr[0])*o,Ue.mu+=(Sr[2]-Ue.mu)*l,Ue.rr=.012+.055*l}return Ue}function ni(i,t){if(Zl)return Zl(i,t);let e=vo(i,t,-1);return e<.02&&Ni(i,t)?Yn:e}function Eg(){return Ei.map(i=>({y:i.y0,vy:0,sx:i.t[0],sz:i.t[1],wx:0,wz:0,dx:0,dz:0,vx:0,vz:0,sink:0,load:0,F:0,Mx:0,Mz:0,Hx:0,Hz:0,low:0}))}function Yb(i,t,e){for(let n=0;n<i.length;n++){let s=i[n],r=Ei[n],a=r.A,o=30*a+5,l=o*r.r2*.62+.25,c=1-s.sink,u=.0022*Math.sin(e*1.3+r.seed*40)+.0016*Math.sin(e*2.1+r.seed*91),h=960*a*(.06+.94*c),d=h*r.r2*1.05,f=r.y0+u-.19*s.sink,p=(h*(f-s.y)-s.F)/o-s.vy*3.4;s.vy+=p*t,s.y+=s.vy*t,s.wx+=((-d*(s.sx-r.t[0])-s.Mx)/l-s.wx*3.6)*t,s.wz+=((-d*(s.sz-r.t[1])-s.Mz)/l-s.wz*3.6)*t,s.sx=Me(s.sx+s.wx*t,-.55,.55),s.sz=Me(s.sz+s.wz*t,-.55,.55),s.vx+=(s.Hx/(o*1.6)-s.vx*1.2-s.dx*1.1)*t,s.vz+=(s.Hz/(o*1.6)-s.vz*1.2-s.dz*1.1)*t,s.dx=Me(s.dx+s.vx*t,-.1,.1),s.dz=Me(s.dz+s.vz*t,-.1,.1),s.F>1?s.load=Math.min(1,s.load+t*6):s.load=Math.max(0,s.load-t*3),s.F>4&&s.low<Yn+.006?s.sink=Math.min(1,s.sink+t/(.5+.34*Math.min(2.4,a))):s.sink=Math.max(0,s.sink-t/(s.load>.2?9:1.7)),s.F=s.Mx=s.Mz=s.Hx=s.Hz=0,s.low=9}}var $l=class{constructor(t,e=rp){this.sim=t,this.C=e,this.kM=e.m/3.4,this.kI=[e.I[0]/.085,e.I[1]/.115,e.I[2]/.05],this.kW=e.iw/.0013,this.kB=e.m*e.r/(3.4*.078),this.p=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.R=new Float64Array(9),this.wh=[0,1,2,3].map(n=>({lx:n%2?-e.tw:e.tw,lz:n<2?e.wb:-e.wb,front:n<2,e:0,om:0,ang:0,on:!1,t:-1,N:0,slip:0,sx:0,sy:0,x:0,y:0,z:0,f:-1,air:0})),this.steer=0,this.sin=0,this.thr=0,this.brk=0,this.hb=0,this.hint=-1,this.s=0,this.d=0,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.land=0,this.hit=0,this.speed=0,this.beta=0,this.rpm=0,this.off=0}place(t,e=0,n=0){let s=this.C,r=ue(t,e),a=Math.atan2(r.tx,r.tz);this.p=[r.x,Zl?s.h0+Zl(r.x,r.z)+.015:s.h0,r.z],this.gom=0,this.kaz=0,this.q=[0,Math.sin(a/2),0,Math.cos(a/2)],this.v=[r.tx*n,0,r.tz*n],this.w=[0,0,0];for(let l of this.wh)l.e=s.e0,l.om=n/s.r,l.on=!0,l.air=0;this.steer=0,this.hint=-1,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.off=0,this.land=0,this.hit=0,this.lastAir=0,this.sin=0,this.thr=0,this.rot();let o=ts(r.x,r.z);this.hint=o.i,this.s=o.s,this.d=o.d}rot(){let[t,e,n,s]=this.q,r=this.R;r[0]=1-2*(e*e+n*n),r[1]=2*(t*e-n*s),r[2]=2*(t*n+e*s),r[3]=2*(t*e+n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n-t*s),r[6]=2*(t*n-e*s),r[7]=2*(e*n+t*s),r[8]=1-2*(t*t+e*e)}step(t,e){let n=this.C,s=this.kM,r=this.kI,a=this.kW,o=this.kB,l=this.R,c=this.p,u=this.v,h=this.w,d=this.sim.fl,f=l[2],p=l[5],v=l[8],m=l[1],g=l[4],_=l[7],b=l[0],x=l[3],M=l[6],S=u[0]*f+u[1]*p+u[2]*v,y=u[0]*b+u[1]*x+u[2]*M,E=Math.hypot(u[0],u[2]);this.speed=E,this.vf=S;let w=1/Math.max(.2,Math.hypot(f,v)),T=(u[0]*f+u[2]*v)*w,R=(u[0]*v-u[2]*f)*w;this.beta=E>1.2?Math.atan2(R,Math.abs(T)):0;let P=Me(t.steer,-1,1),A=Math.abs(P)>Math.abs(this.sin)||P*this.sin<0?7.5:10;this.sin+=Me(P-this.sin,-A*e,A*e);let D=n.steer0+(n.steer1-n.steer0)*Kl(1.5,13,Math.abs(S)),B=S>1.5&&this.on>1?Me(this.beta*n.counter,-.42,.42)*Kl(1.5,4,S):0,U=Me(this.sin*D+B,-.66,.66);this.steer+=Me(U-this.steer,-9*e,9*e);let k=Me(t.throttle,0,1),N=Me(t.brake,0,1),F=!1;this.wet&&(k=N=0);let H=!!t.hold;H?(k=0,N=1):N>0&&k===0&&S<.6&&(F=!0),this.thr+=Me(k-this.thr,-9*e,6.5*e),this.brk=N,this.hb=t.hand?1:0;let Y=0,W=-n.m*bg,tt=0,q=0,O=0,Z=0,rt=0,it=Math.cos(this.steer),ht=Math.sin(this.steer),Gt=n.drag*Math.hypot(u[0],u[1],u[2]);Y-=Gt*u[0],W-=Gt*u[1],tt-=Gt*u[2];for(let ot=0;ot<4;ot++){let J=this.wh[ot],et=n.drop,j=l[0]*J.lx+l[1]*et+l[2]*J.lz,pt=l[3]*J.lx+l[4]*et+l[5]*J.lz,vt=l[6]*J.lx+l[7]*et+l[8]*J.lz,z=c[0]+j,nt=c[1]+pt,ut=c[2]+vt,ft=f,yt=p,_t=v;J.front&&(ft=f*it+b*ht,yt=p*it+x*ht,_t=v*it+M*ht);let Vt=-9,lt=0,Qt=null,At=null,St=0;for(let Hn=0;Hn<5;Hn++){let hn=Xb[Hn]*n.r,tn=Sg(z+ft*hn,ut+_t*hn,this.hint,d),Ra=nt+yt*hn-Math.sqrt(n.r*n.r-hn*hn),hs=tn.h-Ra-(Hn===2?0:tn.t===3?.013:.007)-(ns&&tn.yum?.045*this.kaz:0);hs>Vt&&(Vt=hs,lt=hn,At=[tn.nx,tn.ny,tn.nz,tn.mu,tn.rr,tn.t,tn.f,tn.h],ns&&(St=tn.yum))}let xe=J.e,Oe=Me(Vt/Math.max(.45,g),0,n.travel),On=Math.max(0,Vt/Math.max(.45,g)-n.travel);(Vt<=0||!At||At[7]<-5)&&(Oe=0,On=0);let Jo=Vt>n.r*1.75;Jo&&(On=Math.min(On,.01)),J.yum=Oe>0?St:0,J.e=Oe;let Aa=Me((Oe-xe)/e,-2.2,2.6),li=0;Oe>0&&(li=Math.max(0,n.k*Oe*(1+.9*(Oe/n.travel)**2)+(Aa<0?n.creb:n.c)*Aa+n.bump*Math.min(On,.03))),J.N=li,J.x=z+m*Oe,J.y=nt+g*Oe,J.z=ut+_*Oe;let gc=J.on;if(J.on=li>0,J.f=-1,J.slip=0,li>0){rt++;let Hn=At[0],hn=At[1],tn=At[2],Ra=lt/n.r;if(lt!==0){let he=Ra*.42;Hn-=ft*he,hn-=yt*he,tn-=_t*he;let ci=1/Math.hypot(Hn,hn,tn);Hn*=ci,hn*=ci,tn*=ci}li=Math.min(li,At[5]===3?n.cap[1]:n.cap[0]);let hs=J.x+ft*lt-m*n.r*.97-c[0],Os=J.y+yt*lt-g*n.r*.97-c[1],Gr=J.z+_t*lt-_*n.r*.97-c[2],Ca=u[0]+h[1]*Gr-h[2]*Os,ar=u[1]+h[2]*hs-h[0]*Gr,jo=u[2]+h[0]*Os-h[1]*hs,fs=At[6];fs>=0&&(Ca-=d[fs].vx,jo-=d[fs].vz);let Pa=ft*Hn+yt*hn+_t*tn,or=ft-Hn*Pa,lr=yt-hn*Pa,cr=_t-tn*Pa,Ia=1/Math.max(1e-6,Math.hypot(or,lr,cr));or*=Ia,lr*=Ia,cr*=Ia;let I=hn*cr-tn*lr,X=tn*or-Hn*cr,st=Hn*lr-hn*or,$=Ca*or+ar*lr+jo*cr,Q=Ca*I+ar*X+jo*st,Mt=J.om*n.r-$,zt=-Q,bt=.5+.09*Math.abs($),Ct=.42+.15*Math.abs($),Jt=Mt/bt,ie=zt/Ct,me=Math.hypot(Jt,ie)+1e-6,Wt=me<1?1.5*me-.5*me*me*me:1-.24*(1-1/(1+(me-1)*.45)),be=At[3]*n.mu,en=be*li*Wt/me,Fe=en*Jt,ze=en*ie;Fe-=At[4]*(J.yum?1.3-.5*Math.min(1,Math.abs($)/8):1)*li*Me($*3,-1,1),At[5]===2&&(ze-=.1*li*Me(Q,-1,1)),J.fx=Fe,J.slip=Math.hypot(Mt,zt),J.sx=Mt,J.sy=zt,J.t=At[5],J.f=fs,J.gx=J.x+ft*lt-m*n.r,J.gy=At[7],J.gz=J.z+_t*lt-_*n.r;let xn=Hn*li+or*Fe+I*ze,Ut=hn*li+lr*Fe+X*ze,_n=tn*li+cr*Fe+st*ze;if(Y+=xn,W+=Ut,tt+=_n,q+=Os*_n-Gr*Ut,O+=Gr*xn-hs*_n,Z+=hs*Ut-Os*xn,Jo){let he=Math.min(1,30*e);Y-=n.m*S*f*he/e*.35,tt-=n.m*S*v*he/e*.35,this.hit=Math.max(this.hit,Math.abs(S)*.2)}if(fs>=0){let he=d[fs],ci=Ei[fs],Dn=J.gx-ci.x-he.dx,Da=J.gz-ci.z-he.dz;he.F+=Ut,he.Mx+=Ut*Dn,he.Mz+=Ut*Da,he.Hx-=xn,he.Hz-=_n,he.low=Math.min(he.low,At[7])}!gc&&J.air>.16&&(this.land=Math.max(this.land,Me(-u[1]*.4,.1,1))),J.air=0}else J.air+=e,J.fx=0,J.t=-1}let xt=this.wh,mt=new Float64Array(4),Dt=0;for(let ot of xt)Dt+=ot.om;Dt*=.25,this.rpm=Math.abs(Dt)*n.r;for(let ot=0;ot<4;ot++){let J=xt[ot],et=(J.front?n.split:1-n.split)*.5,j=J.om*n.r,pt=0;if(F)pt=-n.fmax*.55*N*et*n.r*Me(1+j/4.5,0,1);else if(this.thr>0){let nt=1-Kl(2.6+.1*Math.max(0,S),6.2+.1*Math.max(0,S),j-Math.max(0,S));pt=n.fmax*this.thr*et*n.r*Me(1-j/n.vmax,-.3,1)*nt}pt-=(22e-5*J.om+(this.thr===0&&!F?9e-4*Me(J.om,-40,40):0))*a,pt+=(xt[ot^1].om-J.om)*.0016*a;let vt=J.om+(pt-J.fx*n.r)/n.iw*e;mt[ot]=pt;let z=0;if(N>0&&!F&&(z=N*(J.front?.62:.48)),this.hb&&!J.front&&(z=Math.max(z,1.1)),H&&(z=1.3),this.wet&&(z=.02),z>0){let nt=z*o/n.iw*e;vt=Math.abs(vt)<=nt?0:vt-Math.sign(vt)*nt}J.dom=(vt-J.om)/e,J.om=Me(vt,-140,320),J.ang=(J.ang+J.om*e)%6.283185307}if(rt===0){let ot=0;for(let J of xt)ot+=J.dom*n.iw;ot=Me(-ot*1.5,-.9*r[0],.9*r[0]),q+=b*ot,O+=x*ot,Z+=M*ot,this.airT+=e}else this.airT>.15&&!this.wet&&(this.lastAir=this.airT),this.airT=0;if(rt<3&&!this.wet&&g>.25){let ot=-x,J=p-Me(u[1]/Math.max(3,E),-.35,.35)*.55,et=rt===0?1:.8,j=Me(ot*62*n.I[2],-3,3)*et*(ns?1:-1),pt=Me(J*30*n.I[0],-2.4,2.4)*(rt===0?1:.3),vt=h[0]*f+h[1]*p+h[2]*v,z=h[0]*b+h[1]*x+h[2]*M,nt=vt*.46*et*r[2],ut=z*.42*(rt===0?1:.35)*r[0];q+=f*(j-nt)+b*(pt-ut),O+=p*(j-nt)+x*(pt-ut)-(rt===0?h[1]*.16*r[1]:0),Z+=v*(j-nt)+M*(pt-ut)}if(ns&&rt&&!this.wet&&g>.05){let ot=Math.abs(x)-.24;if(ot>0){let J=h[0]*f+h[1]*p+h[2]*v,et=-Math.sign(x)*Math.min(ot*260,60)*n.I[2]-J*6*n.I[2];q+=f*et,O+=p*et,Z+=v*et}}let Tt=0;for(let ot of n.body){let J=l[0]*ot[0]+l[1]*ot[1]+l[2]*ot[2],et=l[3]*ot[0]+l[4]*ot[1]+l[5]*ot[2],j=l[6]*ot[0]+l[7]*ot[1]+l[8]*ot[2],pt=c[1]+et;if(pt>.75)continue;let vt=Sg(c[0]+J,c[2]+j,this.hint,d),z=vt.h-pt;if(z<=0)continue;let nt=u[0]+h[1]*j-h[2]*et,ut=u[1]+h[2]*J-h[0]*j,ft=u[2]+h[0]*et-h[1]*J,yt,_t,Vt;if(z>.075&&(vt.t===3||vt.t<2||ns&&z>.16)){let lt=Math.hypot(nt,ft)+1e-4,Qt=Math.min(260,900*z+24*lt)*s;yt=-nt/lt*Qt,Vt=-ft/lt*Qt,_t=0,this.hit=Math.max(this.hit,lt*.22)}else{let lt=nt*vt.nx+ut*vt.ny+ft*vt.nz,Qt=Me(2e3*z-40*lt,0,vt.t===3?70:170)*s,At=Math.hypot(nt,ft)+.05,St=(vt.t===2?.45:.16)*Qt;yt=vt.nx*Qt-nt/At*St,_t=vt.ny*Qt,Vt=vt.nz*Qt-ft/At*St,Qt>25*s&&(this.hit=Math.max(this.hit,Qt/(260*s)))}if(Tt++,Y+=yt,W+=_t,tt+=Vt,q+=et*Vt-j*_t,O+=j*yt-J*Vt,Z+=J*_t-et*yt,vt.f>=0){let lt=d[vt.f],Qt=Ei[vt.f];lt.F+=_t,lt.Mx+=_t*(c[0]+J-Qt.x),lt.Mz+=_t*(c[2]+j-Qt.z),lt.Hx-=yt,lt.Hz-=Vt,lt.low=Math.min(lt.low,vt.h)}}if(this.on=rt,this.rub=Tt,ns){let ot=0,J=0;for(let et of xt)et.yum&&(ot++,J=Math.max(J,et.slip));this.kaz=ot>=2?Me(this.kaz+(J>1.2?.55:-.25-E*.25)*e,0,1):Math.max(0,this.kaz-3*e),this.gom=ot>=3&&E<.75?this.gom+e:Math.max(0,this.gom-e*2)}if(Zt&&!this.wet&&c[1]<Yn+.012&&Ni(c[0],c[2])&&(this.wet=!0,this.wetT=0,this.sim.event("splash",this)),this.wet){this.wetT+=e;let ot=Yn-.02-.42*Kl(.9,2.8,this.wetT),J=ot-c[1];W+=n.m*bg+(Me(J*420,-50,75)-u[1]*16)*s,Y-=u[0]*9*s,tt-=u[2]*9*s;let et=.55*Kl(.3,1.6,this.wetT)*r[0];q+=b*et*.3,Z+=M*et*.3,q-=h[0]*.16*r[0],O-=h[1]*.1*r[1],Z-=h[2]*.16*r[0],q+=-_*.22*r[0],Z+=m*.22*r[0]}let Rt=rt>1?1:.15;O-=h[1]*.055*r[1]*Rt*(1+.1*E);let Xt=h[0]*f+h[1]*p+h[2]*v,te=h[0]*b+h[1]*x+h[2]*M,It=.03*r[2],ee=.05*r[0]*Rt;q-=f*Xt*It+b*te*ee,O-=p*Xt*It+x*te*ee,Z-=v*Xt*It+M*te*ee,u[0]+=Y/n.m*e,u[1]+=W/n.m*e,u[2]+=tt/n.m*e,c[0]+=u[0]*e,c[1]+=u[1]*e,c[2]+=u[2]*e;let qt=n.I,Ae=q*b+O*x+Z*M,We=q*m+O*g+Z*_,Yt=q*f+O*p+Z*v,G=h[0]*b+h[1]*x+h[2]*M,ye=h[0]*m+h[1]*g+h[2]*_,ne=h[0]*f+h[1]*p+h[2]*v;Ae-=ye*ne*(qt[2]-qt[1]),We-=ne*G*(qt[0]-qt[2]),Yt-=G*ye*(qt[1]-qt[0]),G=Me(G+Ae/qt[0]*e,-16,16),ye=Me(ye+We/qt[1]*e,-12,12),ne=Me(ne+Yt/qt[2]*e,-18,18),h[0]=b*G+m*ye+f*ne,h[1]=x*G+g*ye+p*ne,h[2]=M*G+_*ye+v*ne;let jt=this.q,dt=h[0]*e*.5,ve=h[1]*e*.5,Bt=h[2]*e*.5,Ot=jt[0],L=jt[1],C=jt[2],K=jt[3];jt[0]=Ot+dt*K+ve*C-Bt*L,jt[1]=L+ve*K+Bt*Ot-dt*C,jt[2]=C+Bt*K+dt*L-ve*Ot,jt[3]=K-dt*Ot-ve*L-Bt*C;let ct=1/Math.hypot(jt[0],jt[1],jt[2],jt[3]);jt[0]*=ct,jt[1]*=ct,jt[2]*=ct,jt[3]*=ct,this.rot();let at=ts(c[0],c[2],this.hint);this.hint=at.i,this.s=at.s,this.d=at.d,this.land*=1-5*e,this.hit*=1-6*e,this.flip=this.R[4]<.3&&!this.wet?this.flip+e:0,this.off=Math.abs(this.d)>Qe+4.5?this.off+e:0}},Kb=.22,wg=.22,Tg=2.1;function Zb(i,t){for(let e of i)e.icte=!1;for(let e=0;e<i.length;e++)for(let n=e+1;n<i.length;n++){let s=i[e],r=i[n],a=s.car,o=r.car,l=a.C.kutu,c=o.C.kutu,u=o.p[0]-a.p[0],h=o.p[2]-a.p[2],d=l[3]+c[3];if(u*u+h*h>d*d||a.p[1]-a.C.h0>o.p[1]+c[2]||o.p[1]-o.C.h0>a.p[1]+l[2])continue;let f=1/(Math.hypot(a.R[2],a.R[8])||1),p=a.R[2]*f,v=a.R[8]*f;f=1/(Math.hypot(o.R[2],o.R[8])||1);let m=o.R[2]*f,g=o.R[8]*f,_=9,b=0,x=0,M=!1;for(let[W,tt]of[[p,v],[v,-p],[m,g],[g,-m]]){let q=u*W+h*tt,O=l[1]*Math.abs(p*W+v*tt)+l[0]*Math.abs(v*W-p*tt)+c[1]*Math.abs(m*W+g*tt)+c[0]*Math.abs(g*W-m*tt)-Math.abs(q);if(O<=0){M=!0;break}if(O<_){_=O;let Z=q<0?-1:1;b=W*Z,x=tt*Z}}if(M||(s.icte=r.icte=!0,s.hayalet>0||r.hayalet>0))continue;let S=0,y=0,E=0,w=(W,tt,q,O,Z,rt,it,ht)=>{for(let[Gt,xt]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let mt=W.p[0]+q*tt[1]*Gt+O*tt[0]*xt,Dt=W.p[2]+O*tt[1]*Gt-q*tt[0]*xt,Tt=mt-Z.p[0],Rt=Dt-Z.p[2];Math.abs(Tt*it+Rt*ht)<=rt[1]+.012&&Math.abs(Tt*ht-Rt*it)<=rt[0]+.012&&(S+=mt,y+=Dt,E++)}};w(a,l,p,v,o,c,m,g),w(o,c,m,g,a,l,p,v),E?(S/=E,y/=E):(S=(a.p[0]+o.p[0])/2,y=(a.p[2]+o.p[2])/2);let T=1/a.C.m,R=1/o.C.m,P=1/(a.C.I[1]*Tg),A=1/(o.C.I[1]*Tg),D=S-a.p[0],B=y-a.p[2],U=S-o.p[0],k=y-o.p[2],N=o.v[0]+o.w[1]*k-a.v[0]-a.w[1]*B,F=o.v[2]-o.w[1]*U-a.v[2]+a.w[1]*D,H=N*b+F*x;if(H<0){let W=B*b-D*x,tt=k*b-U*x,q=-(1+(H<-.6?Kb:0))*H/(T+R+W*W*P+tt*tt*A),O=-x,Z=b,rt=N*O+F*Z,it=B*O-D*Z,ht=k*O-U*Z,Gt=Math.min(wg*q,Math.max(-wg*q,-rt/(T+R+it*it*P+ht*ht*A))),xt=b*q+O*Gt,mt=x*q+Z*Gt;a.v[0]-=xt*T,a.v[2]-=mt*T,o.v[0]+=xt*R,o.v[2]+=mt*R,a.w[1]-=(B*xt-D*mt)*P,o.w[1]+=(k*xt-U*mt)*A,t&&t(s,r,S,y,-H)}let Y=Math.min(.01,Math.max(0,_-.004)*.35)/(T+R);a.p[0]-=b*Y*T,a.p[2]-=x*Y*T,o.p[0]+=b*Y*R,o.p[2]+=x*Y*R}}function $b(i){let t=i.C.kutu;for(let[e,n,s]of ap){let r=e-i.p[0],a=n-i.p[2],o=t[3]+s;if(r*r+a*a>o*o)continue;let l=1/(Math.hypot(i.R[2],i.R[8])||1),c=i.R[2]*l,u=i.R[8]*l,h=r*c+a*u,d=r*u-a*c,f=Me(h,-t[1],t[1]),p=Me(d,-t[0],t[0]),v=h-f,m=d-p,g=Math.hypot(v,m),_;if(g>s)continue;if(g<1e-5){let A=t[1]-Math.abs(h),D=t[0]-Math.abs(d);A<D?(v=h<0?-1:1,m=0,_=A+s):(v=0,m=d<0?-1:1,_=D+s)}else v/=g,m/=g,_=s-g;let b=c*v+u*m,x=u*v-c*m,M=c*f+u*p,S=u*f-c*p,y=1/i.C.m,E=1/(i.C.I[1]*1.6),w=i.v[0]+i.w[1]*S,T=i.v[2]-i.w[1]*M,R=w*b+T*x;if(R>0){let A=S*b-M*x,D=(1+(R>.6?.24:0))*R/(y+A*A*E),B=-x,U=b,k=w*B+T*U,N=S*B-M*U,F=Me(k/(y+N*N*E),-.25*D,.25*D),H=b*D+B*F,Y=x*D+U*F;i.v[0]-=H*y,i.v[2]-=Y*y,i.w[1]-=(S*H-M*Y)*E,R>.5&&(i.hit=Math.max(i.hit,R*.34))}let P=Math.min(.012,_*.4);i.p[0]-=b*P,i.p[2]-=x*P}}var Jl=class{constructor(t,e,n=null){this.alan=t,this.ev=[],this.sur=n,this.yer=[3.2,0],this.hayalet=0,this.icte=!1,this.bitti=0,t&&(this.car=new $l(this,e),this.bas())}get fl(){return this.alan.fl}event(t,e){this.ev.push({k:t,t:this.alan.t,s:this.car?this.car.s:0,d:this.car?this.car.d:0,why:this.why,x:e&&e.p?e.p[0]:0,z:e&&e.p?e.p[2]:0,v:e?e.speed:0})}bas(){let[t,e]=this.yer;this.car.place(bn-t,e),this.lap=0,this.lapT=0,this.total=0,this.best=null,this.last=null,this.prog=-t,this.run=!1,this.pen=0,this.falls=0,this.maxV=0,this.jump=0,this.prevS=this.car.s,this.far=0,this.hayalet=0,this.icte=!1,this.bitti=0}respawn(t,e=0){De(t,we.s0)>-1.5&&De(t,we.s1)<1.5&&(t=Xl,e=0),ns&&t===Xl&&(e=Qs.reduce((s,r)=>Math.abs(r-this.car.d)<Math.abs(s-this.car.d)?r:s)),this.alan.rakip.length&&(e=this.alan.bosYer(this,t,e),this.hayalet=1.6),this.car.place(t,e);let n=De(t,this.prevS);this.prog+=n,this.prevS=this.car.s}adim(t,e){let n=this.car;if(this.hayalet>0&&(this.hayalet-=e,this.hayalet<=0&&this.icte&&(this.hayalet=.05)),this.ceza=this.pen>0,this.ceza){this.pen-=e,n.wet&&n.step({steer:0,throttle:0,brake:0},e),this.pen<=0&&(this.respawn(Xl,0),this.event("back",n));return}n.step(this.run?t:{steer:t.steer,throttle:0,brake:0,hold:1},e),ap&&$b(n)}say(t){let e=this.car;if(this.ceza){this.run&&(this.lapT+=t,this.total+=t);return}if(e.wet&&(this.pen=3,this.falls++,this.event("fall",e)),ns&&this.run&&e.gom>1.3){this.pen=3,this.falls++,e.gom=0;for(let r of e.wh)r.slip=r.om=0;e.v[0]=e.v[1]=e.v[2]=0,e.speed=0,this.event("gomul",e),this.event("fall",e)}this.run&&(this.lapT+=t,this.total+=t),this.maxV=Math.max(this.maxV,e.speed);let n=De(e.s,this.prevS);Math.abs(n)<6&&(this.prog+=n),this.prevS=e.s;let s=Math.floor(this.prog/qe)+1;s>this.lap&&this.prog>=0&&(this.lap>0?(this.last=this.lapT,(!this.best||this.last<this.best)&&(this.best=this.last),this.event("lap",e)):this.event("go",e),this.lap=s,this.lapT=this.lap===1?this.total:0,this.lap>1&&(this.lapT=0)),(e.flip>.95||e.off>2.2||e.p[1]<-3)&&(this.why=e.flip>.95?"ters":e.off>2.2?"dis":"alt",this.respawn(e.s,0),this.event("back",e)),e.lastAir&&(this.jump=e.lastAir,this.event("air",e),this.ev[this.ev.length-1].a=e.lastAir,e.lastAir=0)}},wh=class extends Jl{constructor(t=rp){super(null),this.alan=this,this.rakip=[],this.carpma=[],this.flo=Eg(),this.car=new $l(this,t),this.t=0,this.acc=0,this.reset()}get fl(){return this.flo}setCar(t){this.car=new $l(this,t),this.reset()}reset(){this.flo=Eg(),this.carpma.length=0,this.bas();for(let t of this.rakip)t.bas()}get rakip(){return this._r}set rakip(t){this._r=t,this.hepsi=[this,...t]}bosYer(t,e,n){let s=n,r=-1;for(let a of[0,1.3,-1.3,2.6,-2.6]){let o=ue(e,n+a),l=9;for(let c of this.hepsi)c!==t&&(l=Math.min(l,Math.hypot(c.car.p[0]-o.x,c.car.p[2]-o.z)));if(l>1.1)return n+a;l>r&&(r=l,s=n+a)}return s}sirala(){return this.hepsi.slice().sort((t,e)=>t.bitti&&e.bitti?t.bitti-e.bitti:t.bitti?-1:e.bitti?1:e.prog-t.prog)}tick(t){let e=ca,n=this.rakip;if(this.t+=e,this.adim(t,e),n.length){for(let s of n)s.adim(s.sur?s.sur(s.car):Jb,e);Zb(this.hepsi,(s,r,a,o,l)=>{l>.3&&this.carpma.length<40&&this.carpma.push({a:s,b:r,x:a,z:o,v:l})})}Yb(this.fl,e,this.t),this.say(e);for(let s of n)s.say(e)}update(t,e){this.acc+=Math.min(t,.1);let n=0;for(;this.acc>=ca&&n<40;)this.tick(e),this.acc-=ca,n++;return n}},Jb={steer:0,throttle:0,brake:0};function op(i={}){let t=i.skill??1,e=i.look??.52;return n=>{let s=Math.max(2,n.speed),r=1.6+s*e,a=n.s,o=0,l=De(a+r,Ze.s);l>-16&&l<3&&(o=Ze.d);let c=De(a+r,gn.s);c>-14&&c<1&&(o=gn.d),!Zt&&i.serit==null&&(i.serit=Qs[0]);let u=De(a,we.s0),h=De(a,we.s1),d=r,f=99;i.serit!=null?u>-48&&h<1&&(o=i.serit,f=(i.vkirik??11)*(Zt?1:.73)+4*Me((-u-10)/20,0,1)):u>-18&&h<0&&(d=u>-3?1.1+s*.22:r,o=Qb(a+d,n.C.tw));let p=ue(a+d,o),v=p.x-n.p[0],m=p.z-n.p[2],g=n.R,_=v*g[0]+m*g[6],b=v*g[2]+m*g[8],x=Math.atan2(_,b),M=30;for(let y=2;y<34;y+=2){let E=ue(a+y),w=ts(E.x,E.z).i,T=Math.abs(Rn.K[w])+1e-4;M=Math.min(M,Math.sqrt(3.5*la*t/T+2*2.6*la*t*Math.max(0,y-2)))}M=Math.min(M,f);let S=M-n.speed;return{steer:Me(x*2.6-n.w[1]*.1,-1,1),throttle:S>0?Me(.35+S*.5,0,1):0,brake:S<-1.2?Me(-S*.25,0,1):0}}}var ip={};function jb(i=rp.tw){let t=Math.round(i*1e3);if(ip[t])return ip[t];let e=.25,n=.1,s=we.s0-2,r=Math.ceil((De(we.s1,we.s0)+4)/e),a=69,o=[],l=[],c=f=>(f-34)*n;for(let f=0;f<r;f++){let p=new Float64Array(a);for(let v=0;v<a;v++){let m=0;for(let g of[-i-.038,-i+.022,i-.022,i+.038]){let _=ue(s+f*e,c(v)+g);Ni(_.x,_.z)&&mo(_.x,_.z)<0&&m++}p[v]=m*m*.5+Math.abs(c(v))*.01}o.push(p)}let u=o[r-1].slice();for(let f=r-2;f>=0;f--){let p=new Float64Array(a),v=new Int16Array(a);for(let m=0;m<a;m++){let g=1e9,_=m;for(let b=-1;b<=1;b++){let x=m+b;if(x<0||x>=a)continue;let M=u[x]+Math.abs(b)*.22;M<g&&(g=M,_=x)}p[m]=o[f][m]+g,v[m]=_}l[f]=v,u=p}let h=0;for(let f=0;f<a;f++)u[f]<u[h]&&(h=f);let d=[c(h)];for(let f=0;f<r-1;f++)h=l[f][h],d.push(c(h));return ip[t]={s0:s,ds:e,d}}function Qb(i,t){let e=jb(t),n=Me(De(i,e.s0)/e.ds,0,e.d.length-1.001),s=Math.floor(n);return e.d[s]+(e.d[s+1]-e.d[s])*(n-s)}var Th={};Wr(Th,{BANT:()=>jl,GOK:()=>tS,KAYA:()=>xo,UFUK_KUM:()=>lp,ZEMIN:()=>is});var tS=[[-1.87333,3.7737,-1.89314,-4.02603,1.20089,2.01244,-.7451,-1.68274,-4.00895,.56898,1.51434],[-.78957,2.73247,-2.20223,-4.09249,1.01973,1.50675,-.80741,-1.426,-3.30093,.50059,1.11418],[.18151,1.41935,-1.86767,-3.62485,.80327,1.03301,-.72105,-1.10963,-2.39479,.33816,.55244]],jl=[-1,23.5],xo={ust:[.39149999618530273,.20399999618530273,.13249999284744263],yan:[.7390999794006348,.506600022315979,.3716000020503998]},lp=[[.932,.586,.387],[1.018,.635,.401],[1.009,.606,.363],[1.017,.634,.397],[1.004,.594,.345],[.893,.534,.307],[.924,.55,.311],[1.008,.581,.332],[1.012,.536,.295],[.914,.498,.282],[1.012,.553,.307],[.975,.503,.276],[.427,.186,.097],[.807,.354,.189],[.528,.24,.127],[.878,.33,.151],[.735,.331,.17],[.775,.309,.153],[.737,.307,.141],[.482,.245,.137],[.553,.275,.154],[.623,.298,.176],[.665,.338,.176],[.874,.449,.233],[.668,.371,.218],[.14,.069,.042],[.498,.27,.152],[.567,.287,.167],[.299,.161,.095],[.017,.013,.016],[.015,.012,.015],[.016,.013,.013],[.052,.032,.026],[.015,.011,.013],[.148,.101,.071],[.135,.091,.072],[.029,.021,.019],[.041,.028,.024],[.271,.179,.141],[.173,.115,.092],[.078,.051,.038],[.085,.059,.042],[.107,.069,.049],[.423,.26,.182],[.017,.013,.013],[.013,.01,.012],[.331,.192,.116],[.684,.399,.249],[.198,.117,.07],[.552,.288,.177],[.619,.326,.191],[.585,.313,.187],[.381,.216,.144],[.397,.218,.149],[.259,.12,.068],[.235,.111,.078],[.277,.134,.089],[.415,.198,.128],[.348,.164,.104],[.141,.06,.039],[.561,.276,.16],[.495,.25,.152],[.673,.344,.208],[.806,.494,.293]],is={nx:1280,nz:2048,h:.05,x0:-32,z0:-51.2,lo:-.5535073178395823,k:4e-4,lo2:-.5414206819394952,k2:5e-4};var cp={};Wr(cp,{DERE:()=>sS,ENGEL:()=>rS,GOK:()=>eS,SU:()=>iS,ZEMIN:()=>nS});var eS=null,nS={nx:1280,nz:2048,h:.05,x0:-32,z0:-51.2,lo:-.6362383961677551,k:4e-4,lo2:-.6097170345328888,k2:5e-4},iS=-.0526,sS={sm:122.55,w:7.7},rS=[[6.46,32.55,.087],[-6.25,-32,.16],[10.05,-17.43,.05],[19.95,-11.73,.06],[10.53,-8.56,.078],[-4.95,30.85,.094],[18.96,21.76,.071],[20.05,3.76,.049],[-7.95,-18.53,.143],[19.36,26.09,.096],[10.42,29.57,.065],[8.31,33.52,.073],[-21.14,13.94,.076],[8.97,29.04,.048],[-8.04,-42.46,.275],[-1.45,-41.53,.081],[19.37,1.17,.067],[20.26,17.01,.171],[7.66,-26.01,.077],[16.28,39.06,.062],[-14.78,-38.44,.054],[9.67,15.49,.047],[-2.67,-31.73,.27],[-9.6,-21.41,.061],[-8.85,-20.28,.084],[-16.92,-13.24,.072],[-6.07,40.5,.05],[-9.67,25.59,.074],[-10.32,10.86,.151],[-12.59,-40.35,.063],[-12.87,20.75,.061],[-23.24,19.18,.067],[20.61,-3.99,.08],[5.05,34.18,.087],[-18.37,-32.02,.146],[-9.69,8.82,.055],[-9.34,-26.75,.082],[19.48,-22.82,.084],[-21.05,-24.16,.047],[-4.64,-31.47,.068],[6.72,-27.44,.053],[-20.35,27.11,.062],[18.38,-29.2,.149],[19.06,33.73,.046],[8.56,-8.62,.106],[-.52,-43.11,.075],[-19.45,-24.21,.058],[18.26,-23.04,.08],[18.6,27.08,.076],[5.25,42.59,.106],[-12.31,23.23,.063],[-19.34,-26.25,.073],[20.73,13.3,.064],[-11.52,-22.16,.047],[-21.87,20.97,.056],[17.61,-26.25,.165],[10.03,-9.51,.082],[-11.69,24.64,.163],[-8.77,40,.082],[7.8,42.19,.071],[-15.84,-10.01,.105],[-10.79,-27.75,.074],[-14.8,-9.83,.076],[-7.99,-14.55,.055],[5.86,33.56,.078],[-19.41,-15.94,.085],[-13.46,-38.64,.178],[-8.61,-16.48,.143],[10.1,18.27,.056],[-14.2,34.53,.073],[-7.51,-13.37,.057],[-6.11,-8.64,.079],[4.2,42.84,.054],[20.14,11.77,.166],[-.76,-31.78,.144],[-10.11,-24.47,.062],[-9.66,27.49,.053],[-4.85,-33.01,.084],[10.3,28.22,.06],[18.09,-9.63,.062],[15.61,-29.93,.053],[18.45,-4.66,.061],[6.55,-26.21,.085],[-12.88,37.4,.145],[-10.62,23.57,.097],[-12.09,14.77,.097],[-6.54,30.31,.052],[7.37,31.27,.242],[-21.17,-20.83,.08],[-20.86,-27.64,.266]];var up={};Wr(up,{DERE:()=>cS,ENGEL:()=>uS,GOK:()=>aS,SU:()=>lS,ZEMIN:()=>oS});var aS=null,oS={nx:1280,nz:2048,h:.05,x0:-32,z0:-51.2,lo:-.8421776294708252,k:4e-4,lo2:-.8174249976873398,k2:5e-4},lS=-.24,cS={sm:124.791,w:5.6},uS=[[-25.86,17.68,.319],[-24.08,-13.59,.243],[-4.63,-38.08,.315],[3.94,-24.06,.221],[18.43,-28.74,.298],[26.25,-8.04,.251],[20.59,35.14,.249],[-3.43,30.95,.276],[-14.43,38.59,.311]];var Ql={col:Th,orman:cp,koy:up}[ce.id]||Th,Ht=Ql.ZEMIN,ss=Ql.GOK,Cg=Ql.ENGEL||null,Cn=Ql.SU||0,tr=Ql.DERE||null;var Ah=new wn(new Uint8Array([255,255,255,255]),1,1);Ah.needsUpdate=!0;var oe=ce.gun?{uGolD:{value:null},uGolM:{value:new _e},uZem:{value:Ah},uYuk:{value:Ah},uZemK:{value:new re(0,0,1,1)},...ce.leke?{uLeke:{value:Ah}}:{}}:{},hS="vec3 ters(vec3 c){ const float a = .55; vec3 x = min((c-a)/(1.-a), vec3(.985)); return mix(c, a+(1.-a)*atanh(max(x, vec3(0.))), step(a, c))/1.12; }",fS=i=>`vec3 skyHam(vec3 d){ float z = clamp(d.y, 0., 1.), u = exp(-z*7.), m = dot(d, SUN), a = exp((m-1.)*9.), b = exp((m-1.)*45.);
  return exp(${[0,1,2].map(t=>`vec3(${ss.map(e=>i(e[t])).join(",")})${["","*u","*u*u"][t]}`).join("+")}+vec3(${ss.map(t=>i(t[3])).join(",")})*z+(vec3(${ss.map(t=>i(t[4])).join(",")})+(vec3(${ss.map(t=>i(t[5])).join(",")})+vec3(${ss.map(t=>i(t[6])).join(",")})*m)*m)*m+(vec3(${ss.map(t=>i(t[7])).join(",")})+vec3(${ss.map(t=>i(t[8])).join(",")})*m)*m*u+vec3(${ss.map(t=>i(t[9])).join(",")})*a*.8+vec3(${ss.map(t=>i(t[10])).join(",")})*b*.6); }
vec3 skyCol(vec3 d){ vec3 h = skyHam(d), c = ters(mix(h, .62+.35*(1.-exp((.62-h)/.35)), step(.62, h)));      // parlama yumu\u015Fak doyar: g\xFCne\u015Fin \xE7evresinde renk s\u0131n\u0131r\u0131 g\xF6r\xFCnmesin
  float m = max(dot(d, SUN), 0.); return c+vec3(1.,.93,.80)*(.35*pow(m, 220.)+14.*smoothstep(.99990, .99996, m)); }`,dS=(i,t,e,n)=>{let s=[n.z,0,-n.x],r=Math.hypot(s[0],s[2]);s[0]/=r,s[2]/=r;let a=[n.y*s[2]-n.z*s[1],n.z*s[0]-n.x*s[2],n.x*s[1]-n.y*s[0]];return`
uniform sampler2D uLeke; vec2 lekeK(vec3 p){ return vec2(dot(p, ${e(s)}), dot(p, ${e(a)}))*${t(1/i.leke)}+vec2(${t(i.lekeKay[0])}, ${t(i.lekeKay[1])}); }
vec3 skyCol(vec3 d){ return mix(vec3(.16,.22,.10), vec3(.85,1.,1.), smoothstep(.15, .95, d.y)); }`},Pg=({f:i,v3:t,SUN:e,AMB:n,H:s})=>`
#ifndef BUZ_ORTAK
#define BUZ_ORTAK
#define GUNESLI
#define ISARET .56
precision highp sampler2DShadow;
const vec3 SUN = ${t([e.x,e.y,e.z])}, GUN = ${t(s.gun)}, KIR = ${t(s.kir)};
uniform sampler2DShadow uGolD; uniform mat4 uGolM; uniform sampler2D uZem, uYuk; uniform vec4 uZemK;
${hS}
${s.leke?dS(s,i,t,e):ss?fS(i):"vec3 skyCol(vec3 d){ return mix(vec3(.66,.72,.79), vec3(.38,.49,.67), smoothstep(0., .8, d.y)); }"}
const vec3 AMB_UP = ${t(n[0])}, AMB_SD = ${t(n[1])}, AMB_DN = ${t(n[2])};
vec3 amb(vec3 n){ return n.y > 0. ? mix(AMB_SD, AMB_UP, n.y*(.55+.45*n.y)) : mix(AMB_SD, AMB_DN, -n.y); }
vec3 haze(vec3 c, float d){ float k = 1.-exp(-d/${i(s.pus)}); return mix(c, ${t(s.pusRenk)}, k); }
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
// ara\xE7lar\u0131n g\xF6lgesi: oyuncunun \xE7evresindeki birka\xE7 metre
float golgeArac(vec3 p){ vec3 q = (uGolM*vec4(p, 1.)).xyz; vec2 a = abs(q.xy-.5); if (max(a.x, a.y) > .495 || q.z > 1.) return 1.; const float e = ${i(1/1280)}; q.z -= .0016;
  return (texture(uGolD, q)*2.+texture(uGolD, q+vec3(e, e*.4, 0.))+texture(uGolD, q+vec3(-e*.4, e, 0.))+texture(uGolD, q+vec3(-e, -e*.4, 0.))+texture(uGolD, q+vec3(e*.4, -e, 0.)))/6.; }
float yerY(vec2 p){ vec2 u = (p-uZemK.xy)*uZemK.zw; if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) return 0.; return textureLod(uYuk, u, 1.).r; }
// kayalar\u0131n ve \xE7al\u0131lar\u0131n g\xF6lgesi: noktadan ge\xE7en \u0131\u015F\u0131n\u0131n yere de\u011Fdi\u011Fi yerdeki pay
float golgeSabit(vec3 p){ float t = max(p.y-yerY(p.xz), 0.)/SUN.y; vec2 u = (p.xz-SUN.xz*t-uZemK.xy)*uZemK.zw; if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) return 1.; return textureLod(uZem, u, 1.6).r${s.leke?"*textureLod(uLeke, lekeK(p), .6).r":""}; }
vec3 gunes(vec3 p, vec3 n){ float c = dot(n, SUN); if (c <= 0.) return vec3(0.); return GUN*(c*golgeSabit(p)*golgeArac(p+n*.006)); }
#endif
`,Rh=class{constructor(t=1280,e=3.4){this.yari=e,this.boy=t;let n=new Qn(t,t,Nn);n.compareFunction=Ol,n.minFilter=n.magFilter=Re,this.rt=new $e(t,t,{depthTexture:n,depthBuffer:!0}),oe.uGolD.value=n,this.cam=new Ii(-e,e,e,-e,.1,14),this.mat=new to({colorWrite:!1,side:ae}),this.v=new V;let s=ce.gunes[0]*Math.PI/180,r=ce.gunes[1]*Math.PI/180;this.S=new V(Math.sin(s)*Math.cos(r),Math.sin(r),-Math.cos(s)*Math.cos(r))}ciz(t,e,n,s,r){let a=this.cam,o=this.S,l=this.v.set(n[0]+s*1.2,n[1],n[2]+r*1.2);a.up.set(0,1,0),a.position.copy(l).addScaledVector(o,6),a.lookAt(l),a.updateMatrixWorld();let c=this.boy/(2*this.yari),u=a.matrixWorld.elements,h=l.x*u[0]+l.y*u[1]+l.z*u[2],d=l.x*u[4]+l.y*u[5]+l.z*u[6],f=Math.round(h*c)/c-h,p=Math.round(d*c)/c-d;a.position.x+=u[0]*f+u[4]*p,a.position.y+=u[1]*f+u[5]*p,a.position.z+=u[2]*f+u[6]*p,a.updateMatrixWorld(),a.matrixWorldInverse.copy(a.matrixWorld).invert(),oe.uGolM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse);let v=e.overrideMaterial,m=a.layers.mask;a.layers.set(2),e.overrideMaterial=this.mat,t.setRenderTarget(this.rt),t.clear(!0,!0,!1),t.render(e,a),e.overrideMaterial=v,a.layers.mask=m}};var Er=[[-6,[.8,.85,.93]],[0,[.86,.89,.94]],[8,[.76,.83,.95]],[20,[.54,.69,.93]],[35,[.35,.54,.87]],[60,[.2,.37,.72]],[90,[.145,.285,.61]]],Ph=i=>{let t=String(+(+i).toFixed(5));return/[.e]/.test(t)?t:t+"."},As=i=>`vec3(${i.map(Ph).join(",")})`,Ig=ce.gunes[0]*Math.PI/180,hp=ce.gunes[1]*Math.PI/180,Ch=new V(Math.sin(Ig)*Math.cos(hp),Math.sin(hp),-Math.cos(Ig)*Math.cos(hp));function pS(i){let t=0;for(;t<Er.length-2&&i>Er[t+1][0];)t++;let[e,n]=Er[t],[s,r]=Er[t+1],a=Math.min(1,Math.max(0,(i-e)/(s-e)));return n.map((o,l)=>o+(r[l]-o)*a)}var wr=ce.ortam||(()=>{let i=[.17,.235,.345],t=[.2,.235,.31],e=[];for(let r of[[0,1],[1,0],[0,-1]]){let a=[0,0,0],o=0;for(let l=0;l<60;l++)for(let c=0;c<40;c++){let u=(l+.5)/30-1,h=(c+.5)/40*6.283,d=Math.sqrt(1-u*u),f=u*r[1]+Math.cos(h)*d*r[0];if(f<=0)continue;let p=Math.asin(u)*57.2958,v=u<0?i:p<17?t:pS(p);for(let m=0;m<3;m++)a[m]+=v[m]*f;o+=f}e.push(a.map(l=>l/o))}let n=[1.3,1.165,1.07],s=[1.2,1.1,1.04];return[e[0].map((r,a)=>r*n[a]),e[1].map((r,a)=>r*n[a]),e[2].map((r,a)=>r*s[a])]})(),$t=ce.gun?Pg({f:Ph,v3:As,SUN:Ch,AMB:wr,H:ce}):`
#ifndef BUZ_ORTAK
#define BUZ_ORTAK
const vec3 SUN = ${As([Ch.x,Ch.y,Ch.z])};
vec3 skyCol(vec3 d){
  float e = degrees(asin(clamp(d.y, -1., 1.))); vec3 c = ${As(Er[0][1])};
  ${Er.slice(1).map(([i,t],e)=>`c = mix(c, ${As(t)}, clamp((e-(${Ph(Er[e][0])}))/${Ph(i-Er[e][0])}, 0., 1.));`).join(`
  `)}
  float s = max(dot(d, SUN), 0.); c += vec3(.34,.20,.07)*pow(s, 9.)*.55 + vec3(.5,.36,.2)*pow(s, 60.)*.35;
  return c;
}
const vec3 AMB_UP = ${As(wr[0])}, AMB_SD = ${As(wr[1])}, AMB_DN = ${As(wr[2])};
vec3 amb(vec3 n){ vec3 c = n.y > 0. ? mix(AMB_SD, AMB_UP, n.y*(.55+.45*n.y)) : mix(AMB_SD, AMB_DN, -n.y); return c + vec3(.045,.028,.012)*max(n.x, 0.); }
vec3 haze(vec3 c, float d){ float k = 1.-exp(-d/7800.); return mix(c, vec3(.52,.64,.86), k); }
#define KIR vec3(.92,.94,.97)
#define ISARET 1.
#define gunes(p, n) vec3(0.)
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
#endif
`;var Rs={total:1,got:0,cb:null},tc=null;function Dg(i){Rs.got+=i,Rs.cb&&Rs.cb(Math.min(1,Rs.got/Rs.total),Rs.got)}var mS=typeof window<"u"&&window.BUZ_V?"?v="+window.BUZ_V:"";async function fp(i){let t=await fetch(i+mS);if(!t.ok)throw new Error(i+" "+t.status);if(!t.body){let o=new Uint8Array(await t.arrayBuffer());return Dg(o.length),o}let e=t.body.getReader(),n=[],s=0;for(;;){let{done:o,value:l}=await e.read();if(o)break;n.push(l),s+=l.length,Dg(l.length)}let r=new Uint8Array(s),a=0;for(let o of n)r.set(o,a),a+=o.length;return r}async function dp(i="veri.json"){let t=JSON.parse(new TextDecoder().decode(await fp(i)));tc=tc||{};for(let e of t)tc[e.n]=e}function kg(i){let t=atob(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return n}async function Ih(i){let t=tc&&tc[i];if(!t)return fp(i);let e=kg(t.d);return t.d=null,t.z&&(e=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())),e}async function ua(i,t){let e=await Ih(i);return new t(e.buffer,e.byteOffset,e.byteLength/t.BYTES_PER_ELEMENT)}async function Ln(i){return Ih(i)}async function Lg(i){let t=JSON.parse(new TextDecoder().decode(await fp(i)));return kg(t.d)}async function Ug(i){return JSON.parse(new TextDecoder().decode(await Ih(i)))}async function Te(i,t={}){let e=await Ih(i),n=i.endsWith(".png")?"image/png":i.endsWith(".webp")?"image/webp":"image/jpeg",s=new Blob([e],{type:n}),r;try{r=await createImageBitmap(s,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{r=await createImageBitmap(s)}let a=new Un(r);return a.flipY=!1,a.wrapS=t.clampS?ui:vs,a.wrapT=t.clamp?ui:vs,a.generateMipmaps=t.mip!==!1,a.minFilter=t.mip===!1?Re:je,a.magFilter=Re,a.anisotropy=t.aniso??8,a.colorSpace=Ui,a.needsUpdate=!0,a}function pp(i,t,e,n,s,r={}){let a=new wn(i,t,e,n,s);return a.minFilter=r.near?Ke:Re,a.magFilter=r.near?Ke:Re,a.generateMipmaps=!1,a.wrapS=a.wrapT=ui,a.colorSpace=Ui,a.needsUpdate=!0,a}var rn={C:[-80,10],ny:null,sd:null,shore:null};function Ng(i,t,e){rn.ny=i,rn.sd=t,rn.shore=e;let n=e.length/2;rn.n=n;let s=new Map;for(let r=0;r<n;r++){let a=e[r*2]/50,o=e[r*2+1]/50;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let u=(Math.floor(a/16)+l)*4096+Math.floor(o/16)+c;s.has(u)||s.set(u,[]),s.get(u).push(r)}}rn.g=s}function Fg(i,t){let n=(i-rn.C[0])/4+199.5,s=(t-rn.C[1])/4+199.5,r=Math.max(0,Math.min(398,Math.floor(n))),a=Math.max(0,Math.min(398,Math.floor(s))),o=Math.min(1,Math.max(0,n-r)),l=Math.min(1,Math.max(0,s-a)),c=rn.ny,u=a*400+r;return((c[u]*(1-o)+c[u+1]*o)*(1-l)+(c[u+400]*(1-o)+c[u+400+1]*o)*l)/65535*740-40}function zg(i,t){let n=(i-rn.C[0])/4+199.5,s=(t-rn.C[1])/4+199.5;if(n<0||s<0||n>400-1.01||s>400-1.01)return 60;let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a,c=rn.sd,u=a*400+r;return((c[u]*(1-o)+c[u+1]*o)*(1-l)+(c[u+400]*(1-o)+c[u+400+1]*o)*l)/2}function rs(i,t){let e=zg(i,t);if(Math.abs(e)>7)return e;let n=rn.g.get(Math.floor(i/16)*4096+Math.floor(t/16));if(!n)return e;let s=rn.shore,r=rn.n,a=1e18,o=1;for(let c of n){let u=(c+1)%r,h=s[c*2]/50,d=s[c*2+1]/50,f=s[u*2]/50-h,p=s[u*2+1]/50-d,v=((i-h)*f+(t-d)*p)/(f*f+p*p+1e-9);v=v<0?0:v>1?1:v;let m=i-h-v*f,g=t-d-v*p,_=m*m+g*g;_<a&&(a=_,o=f*g-p*m)}let l=Math.sqrt(a);return(o>0?-1:1)*l*rn.sgn}rn.sgn=1;function Bg(){rn.sgn=1;let i=rn.shore;for(let t=0;t<rn.n;t+=7)for(let[e,n]of[[2.5,0],[-2.5,0],[0,2.5],[0,-2.5]]){let s=i[t*2]/50+e,r=i[t*2+1]/50+n,a=zg(s,r);if(!(Math.abs(a)<1.2||Math.abs(a)>5)){Math.sign(rs(s,r))!==Math.sign(a)&&(rn.sgn=-1);return}}}var Cs={x0:-210,z0:-150,w:224,h:256,nx:448,nz:512,a:null};function ha(i,t){if(!Zt)return vS;let e=Cs,n=(i-e.x0)/e.w*e.nx-.5,s=(t-e.z0)/e.h*e.nz-.5;if(n<0||s<0||n>e.nx-1.01||s>e.nz-1.01)return gS;let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a,c=e.a,u=(a*e.nx+r)*4,h=e.nx*4;for(let p=0;p<2;p++)yo[p]=((c[u+p]*(1-o)+c[u+4+p]*o)*(1-l)+(c[u+h+p]*(1-o)+c[u+h+4+p]*o)*l)/255;let d=(yo[0]-.4)/.22,f=(yo[1]-.4)/.2;return yo[0]=d<0?0:d>1?1:d*d*(3-2*d),yo[1]=f<0?0:f>1?1:f*f*(3-2*f),yo}var yo=[0,0],gS=[.5,0],vS=[1,0];var{fbm:ec,noise:Og,hash:mp,smooth:_o,clamp:YA,rng:xp}=vn,Tr=0,Pn=1,Ps={value:0},nc={type:on,msaa:4},Mo=i=>(i.layers.enable(Pn),i),kh=57.29578;function Wg(){let i=new Nt({side:dn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }",fragmentShader:$t+"varying vec3 vD; void main(){ vec3 d = normalize(vD); d.y = max(d.y, -.02); gl_FragColor = vec4(skyCol(d), 1.); }"}),t=Mo(new Lt(new Ji(100,48,32),i));return t.frustumCulled=!1,t.renderOrder=-10,t}function qg(i,t,e,n,s,r=1){let{nc:a,nr:o,C:l}=e,c=[],u=[];for(let S=0;S<=a;S+=r)c.push(S);for(let S=0;S<o;S+=r)u.push(S);u[u.length-1]!==o-1&&u.push(o-1);let h=c.length,d=u.length,f=new Float32Array(h*d*3),p=new Float32Array(h*d*2),v=new Uint32Array((h-1)*(d-1)*6),m=0,g=0,_=0;for(let S of c)for(let y of u){let E=S%a*o+y,w=Math.exp(i[E]/65535*(Math.log(7300)-Math.log(300))+Math.log(300)),T=t[E]/65535*1960-260,R=S/a*2*Math.PI;f[m++]=l[0]+Math.sin(R)*w,f[m++]=T,f[m++]=l[1]-Math.cos(R)*w,p[g++]=.5+S/a,p[g++]=(37-Math.atan2(T-1,w)*kh)/40}for(let S=0;S<h-1;S++)for(let y=0;y<d-1;y++){let E=S*d+y,w=E+d;v[_++]=E,v[_++]=E+1,v[_++]=w,v[_++]=w,v[_++]=E+1,v[_++]=w+1}let b=new pe;b.setAttribute("position",new kt(f,3)),b.setAttribute("uv",new kt(p,2)),b.setIndex(new kt(v,1));let x=new Nt({side:ae,transparent:!0,uniforms:{t:{value:n},tSD:{value:s},C:{value:new V(l[0],1,l[1])}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:$t+`uniform sampler2D t, tSD; uniform vec3 C; varying vec3 vP;
    void main(){ vec3 d = vP-C; vec2 su = (vP.xz-C.xz)/1600.+.5; if (su.x > 0. && su.y > 0. && su.x < 1. && su.y < 1. && texture2D(tSD, su).r < .492) discard; float r = length(d.xz); vec2 uv = vec2(.5+atan(d.x, -d.z)/6.2831853, (37.-degrees(atan(d.y, r)))/40.);
      vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= floor(dx.x+.5); dy.x -= floor(dy.x+.5); vec4 c = textureGrad(t, uv, dx, dy); if (c.a < .03) discard;
      vec3 q = c.rgb*c.rgb*2.4*vec3(1.15,1.09,1.03); float lm = max(q.r, max(q.g, q.b)); q *= .62+.38*smoothstep(.02, .30, lm); q = haze(q, r); q = mix(q, vec3(.50,.62,.84), .16*exp(-max(d.y, 0.)/60.)*smoothstep(500., 2600., r)); gl_FragColor = vec4(q, c.a); }`}),M=Mo(new Lt(b,x));return M.frustumCulled=!1,M}var Xg=`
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
}`;function Yg(i,t={}){return new Nt({side:t.side??bs,uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"attribute vec2 aux; varying vec3 vP; varying vec3 vN; centroid varying vec2 vA; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vA = aux; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:$t+Xg+"void main(){ float d = length(vP-cameraPosition); vec4 c = ground(vP, normalize(vN), vA.x, vA.y, d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"})}function vp(i,t,e){let n=new pe;return n.setAttribute("position",new kt(i,3)),n.setAttribute("aux",new kt(e,2)),n.setIndex(new kt(t,1)),n.computeVertexNormals(),n}function Lh(i,t,e){if(e<-1.5)return-.6;let n=go(i,t)-(e<-.9?.05:0);if(e<5)return n;let s=Fg(i,t)+.55*(ec(i*.23,t*.23,3)-.5)*_o(5,14,e),r=_o(5,17,e);return n*(1-r)+Math.max(s,.9)*r}var Hg=(i,t,e)=>_o(4,11,e)*(.55+.45*ec(i*.05,t*.05,2));function Kg(i,t,e=!1){let n=new Ye,s=t.C,r=Yg(i),a=e?360:720,o=e?96:150,l=R=>{let P=(R*kh%360+360)%360*2,A=Math.floor(P)%720,D=P-Math.floor(P);return t.rn[A]*(1-D)+t.rn[(A+1)%720]*D+10},c=new Float32Array((a+1)*o*3),u=new Float32Array((a+1)*o*2),h=[],d=new Uint8Array((a+1)*o);for(let R=0;R<=a;R++){let P=R%a/a*2*Math.PI,A=l(P),D=Math.sin(P),B=-Math.cos(P);for(let U=0;U<o;U++){let k=50*Math.pow(A/50,U/(o-1)),N=s[0]+D*k,F=s[1]+B*k,H=rs(N,F),Y=R*o+U;c[Y*3]=N,c[Y*3+1]=Lh(N,F,H)-(H<22?.55:0),c[Y*3+2]=F;let W=Hg(N,F,H);u[Y*2]=1-.52*W,u[Y*2+1]=W,d[Y]=H>7?1:0}}for(let R=0;R<a;R++)for(let P=0;P<o-1;P++){let A=R*o+P,D=A+o;(d[A]||d[A+1]||d[D]||d[D+1])&&h.push(A,D,A+1,D,D+1,A+1)}n.add(Mo(new Lt(vp(c,new Uint32Array(h),u),r)));let f=rn.shore,p=rn.n,v=[],m=0,g=(R,P)=>{let A=ts(R,P);return Math.hypot(R-Rn.X[A.i],P-Rn.Z[A.i])},_=[];for(let R=0;R<p;R++)_.push([f[R*2]/50,f[R*2+1]/50]);for(let R=0;R<p;R++){let P=_[R],A=_[(R+1)%p],D=Math.hypot(A[0]-P[0],A[1]-P[1]),B=g(P[0],P[1])<45?e?.55:.32:e?5:3.4;if(B>D)m+=D,m>=B&&(v.push(P),m=0);else for(let U=0;U<1;U+=B/D)v.push([P[0]+(A[0]-P[0])*U,P[1]+(A[1]-P[1])*U])}let b=v.length,x=[-1.5,-1.1,-.8,-.5,-.25,0,.25,.5,.8,1.15,1.5,1.9,2.4,3,3.7,4.5,5.5,6.8,8.4,10.5,13,16.5,21],M=x.length,S=new Float32Array((b+1)*M*3),y=new Float32Array((b+1)*M*2),E=[],w=v.map((R,P)=>{let A=0,D=0;for(let U of[3,9]){let k=v[(P+b-U)%b],N=v[(P+U)%b];A+=N[1]-k[1],D+=-(N[0]-k[0])}let B=Math.hypot(A,D);return[A/B,D/B]});{let R=w[0],P=v[0];if(rs(P[0]+R[0]*3,P[1]+R[1]*3)<0)for(let A of w)A[0]=-A[0],A[1]=-A[1]}for(let R=0;R<=b;R++){let P=v[R%b],A=w[R%b];for(let D=0;D<M;D++){let B=x[D],U=P[0]+A[0]*B,k=P[1]+A[1]*B,N=rs(U,k),F=R*M+D;S[F*3]=U,S[F*3+1]=Lh(U,k,N)+(D===0?-.3:0),S[F*3+2]=k;let H=Hg(U,k,N);y[F*2]=1-.46*H,y[F*2+1]=H*.8}}for(let R=0;R<b;R++)for(let P=0;P<M-1;P++){let A=R*M+P,D=A+M;E.push(A,A+1,D,D,A+1,D+1)}let T=vp(S,new Uint32Array(E),y);if(T.attributes.normal.array[1]<0){let R=T.index.array;for(let P=0;P<R.length;P+=3){let A=R[P];R[P]=R[P+1],R[P+1]=A}T.computeVertexNormals()}return n.add(Mo(new Lt(T,r))),n.userData.mat=r,n}function gp(i,t=4,e=.5){let n=new Al(1,t*3),s=n.attributes.position,r=xp(i),a=[];for(let u=0;u<9;u++){let h=r()*6.283,d=r()*1.7-.8,f=Math.sqrt(Math.max(0,1-d*d));a.push([Math.cos(h)*f,d,Math.sin(h)*f,.52+.34*r()])}let o=.8+r()*.5,l=.62+r()*.35,c=.75+r()*.5;for(let u=0;u<s.count;u++){let h=s.getX(u),d=s.getY(u),f=s.getZ(u),p=1;for(let g of a){let _=h*g[0]+d*g[1]+f*g[2];_>g[3]&&(p=Math.min(p,1+(g[3]/_-1)*(e+.45)))}let v=ec(h*1.7+i,f*1.7+d*2.1,3)-.5,m=ec(h*6+d*5+i,f*6-d*4,3)-.5;p*=1+v*.3+m*.085,s.setXYZ(u,h*p*o,d*p*l,f*p*c)}return n.deleteAttribute("uv"),n.computeVertexNormals(),n}function Zg(i,t=!1){let e=new Ye,n=[1,2,3,4,5].map(b=>gp(b*13,t?3:4,b%2?.5:.35)),s=n.map(()=>[]),r=xp(5),a=[],o=t?[1,2,3,4,5].map(b=>gp(b*13,2,b%2?.5:.35)):null,l=t?[1,2,3,4,5].map(b=>gp(b*13,1,b%2?.5:.35)):null,c=n.map(()=>[]),u=n.map(()=>[]),h=new Nt({uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"varying vec3 vP; varying vec3 vN; centroid varying vec2 vA; varying float vH; void main(){ vec4 w = modelMatrix*instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*normal); vec3 c = (instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vH = w.y; vA = vec2(1., 0.); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:$t+Xg+"varying float vH; void main(){ float d = length(vP-cameraPosition); vec3 n = normalize(vN); float ao = mix(.62, 1., smoothstep(-.1, .9, vH))*(.72+.28*smoothstep(-.7, .6, n.y)); vec4 c = ground(vP, normalize(n+vec3(0., .10, 0.)), ao, 0., d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"}),d=(b,x,M,S=.3,y=null)=>{let E=rs(b,x),w=y??Math.max(0,Lh(b,x,E));(!t||M>=1.5?s:M>=.6?c:u)[Math.floor(r()*5)].push([b,w+M*(.35-S),x,M,r()*6.283,(r()-.5)*.35]),M>.3&&a.push([b,x,M*.86])},f=rn.shore,p=rn.n;for(let b=0;b<p;b++){let x=f[b*2]/50,M=f[b*2+1]/50;if(Math.abs(x+150)>60||Math.abs(M)>190){r()<.1&&d(x+(r()-.5)*6,M+(r()-.5)*6,.6+2.2*r()**2);continue}let S=ec(M*.045,3.7,2);if(r()<.12+.75*_o(.48,.66,S)){let y=1+Math.floor(r()*3*_o(.45,.7,S));for(let E=0;E<y;E++){let w=r()*6.283,T=r()*2.6,R=x+Math.cos(w)*T-1.2,P=M+Math.sin(w)*T;rs(R,P)>-.6&&d(R,P,.16+1.25*r()**3.2,.22)}}}for(let[b,x,M,S]of[[-147,57,6.4,1.2],[-152,66,7.8,3.2],[-146.5,71,5.2,1],[-143.6,63.5,3.6,.5],[-155,53,5.6,2.6],[-150,79,5.4,1.6],[-160,61,8.6,5.4],[-142.5,76,2.6,.3],[-145,50.5,2.7,.4],[-158,74,7.2,4.6]])d(b,x,M,.22,S);let v=new _e,m=new jn,g=new Pi,_=(b,x,M=!0)=>x.forEach((S,y)=>{if(!S.length)return;let E=new gr(b[y],h,S.length);S.forEach((w,T)=>{g.set(w[5],w[4],w[5]*.7),m.setFromEuler(g),v.compose(new V(w[0],w[1],w[2]),m,new V(w[3],w[3],w[3])),E.setMatrixAt(T,v)}),E.frustumCulled=!1,e.add(M?Mo(E):E)});return _(n,s),t&&(_(o,c),_(l,u,!1)),e.userData.circ=a,e}function xS(i,t=21){let e=xp(i),n=()=>{let u=0;for(let h=0;h<6;h++)u+=e();return(u-3)*1.41},s=(u,h)=>u+(h-u)*e(),r=[],a=t*s(.118,.15),o=t*s(.035,.08),l=o,c=s(0,6.28);for(;l<t*.985;){let u=(l-o)/(t-o),h=u<.75?6:u<.92?5:4,d=a*(1-u)**.8*(.9+.1*Math.sin(u*21+i))*Math.min(1,.72+u*2.2)+.16;for(let f=0;f<h;f++)r.push([l+n()*.05,c+f*6.283/h+n()*.16,d*s(.74,1.14),-24+20*u+58*Math.max(0,u-.62)**1.15/.33+n()*5,n()*9,Math.floor(e()*3),u]);if(u<.9)for(let f=0;f<3;f++)r.push([l+s(.1,.3),s(0,6.28),d*s(.42,.72),-16+20*u+n()*8,n()*12,Math.floor(e()*3),u]);c+=.55+s(0,.5),l+=(.5-.24*u)*s(.85,1.15)*Math.sqrt(t/21)}return{B:r,H:t}}function Gg(i,t=!1){let{B:e,H:n}=xS(i),s=[],r=[],a=[],o=[],l=(d,f,p,v,m,g,_,b,x,M)=>{let S=s.length/3;s.push(...d,...f,...p,...v),r.push(m,g,_,g,_,b,m,b),a.push(x,M,M,x),o.push(S,S+1,S+2,S,S+2,S+3)};for(let[d,f,p,v,m,g,_]of e){let b=v/kh,x=m/kh,M=[Math.cos(f)*Math.cos(b),Math.sin(b),Math.sin(f)*Math.cos(b)],S=[-Math.sin(f),0,Math.cos(f)],y=[S[1]*M[2]-S[2]*M[1],S[2]*M[0]-S[0]*M[2],S[0]*M[1]-S[1]*M[0]],E=y[1]<0?-1:1,w=S.map((Y,W)=>Y*Math.cos(x)+y[W]*E*Math.sin(x)),T=y.map((Y,W)=>Y*E*Math.cos(x)-S[W]*Math.sin(x)),R=(Y,W,tt)=>[0,1,2].map(q=>(q===1?d:0)+(M[q]*Y+w[q]*W+T[q]*tt)*p),P=g/3,A=1/3,D=Y=>.05*0-.1*Y**1.5+.2*Math.max(0,Y-.62)**1.4,B=Y=>-.3*Math.abs(Y)**1.55,U=.5+.28*_,k=.92+.14*_,N=t?[-.02,.52,1.06]:[-.02,.34,.7,1.06],F=t?[-.54,0,.54]:[-.54,-.27,0,.27,.54],H=Y=>U+(k-U)*_o(.05,.8,Y);for(let Y=0;Y<N.length-1;Y++)for(let W=0;W<F.length-1;W++){let tt=N[Y],q=N[Y+1],O=F[W],Z=F[W+1],rt=(tt+.02)/1.08,it=(q+.02)/1.08,ht=(O+.54)/1.08,Gt=(Z+.54)/1.08,xt=s.length/3;s.push(...R(tt,O,D(Math.max(0,tt))+B(O)),...R(q,O,D(q)+B(O)),...R(q,Z,D(q)+B(Z)),...R(tt,Z,D(Math.max(0,tt))+B(Z))),r.push(P+A*rt,.5*(1-ht),P+A*it,.5*(1-ht),P+A*it,.5*(1-Gt),P+A*rt,.5*(1-Gt)),a.push(H(tt),H(q),H(q),H(tt)),o.push(xt,xt+1,xt+2,xt,xt+2,xt+3)}l(R(-.02,0,-.4),R(1.06,0,-.4),R(1.06,0,.14),R(-.02,0,.14),P,.75,P+A,.5,U*.92,k*.95);for(let[Y,W]of _>.8||t?[[.5,.9]]:[[.34,1],[.66,.82]])l(R(Y,-.54*W,-.4*W+D(Y)),R(Y,.54*W,-.4*W+D(Y)),R(Y,.54*W,.14*W+D(Y)),R(Y,-.54*W,.14*W+D(Y)),P,1,P+A,.75,H(Y)*.95,H(Y)*.95)}let c=7;[0,.06,.2,.5,.8,1].forEach((d,f)=>{let p=(n*.0105+.05)*(1-d*.985)**.9*(f?1:1.35);for(let v=0;v<=c;v++){let m=v/c*6.283;s.push(Math.cos(m)*p,d*n*.99-(f?0:.6),Math.sin(m)*p),r.push(-1,-1),a.push(.55)}if(f)for(let v=0;v<c;v++){let m=(f-1)*(c+1)+v+(s.length/3-(f+1)*(c+1)),g=m+c+1;o.push(m,g,m+1,m+1,g,g+1)}});let h=new pe;return h.setAttribute("position",new kt(new Float32Array(s),3)),h.setAttribute("uv",new kt(new Float32Array(r),2)),h.setAttribute("sh",new kt(new Float32Array(a),1)),h.setIndex(new kt(new Uint32Array(o),1)),h.userData.H=n,h}var Vg=`uniform sampler2D t; varying vec2 vU; centroid varying float vS; varying vec3 vP;
vec4 leaf(){ if (vU.x < -.5) return vec4(vec3(.085,.062,.050)*amb(vec3(1.,.1,0.))*1.1*vS, 1.); vec4 c = texture2D(t, vU); float w = max(fwidth(c.a), .06); c.a = clamp((c.a-.42)/w+.5, 0., 1.); vec3 q = c.rgb*c.rgb; float sn = smoothstep(.10, .34, q.g); q *= mix(.60, .92, sn); return vec4(q*vS, c.a); }`;function $g(i,t,e,n,s=!1){let r=[21,34,55,89],a=r.map(k=>Gg(k)),o=s?r.map(k=>Gg(k,!0)):a,l=s?22:34,c=21,u=e.length/3,h=a.map(()=>[]),d=[],f=new _e,p=new jn,v=new V(0,1,0),m=(k,N)=>{let F=1e9;for(let H=0;H<Rn.N;H+=8)F=Math.min(F,Math.hypot(k-Rn.X[H],N-Rn.Z[H]));return F};for(let k=0;k<u;k++){let N=e[k*3]/30-1e3,F=e[k*3+1]/30-1e3,H=e[k*3+2]/1e3,Y=rs(N,F),W=Lh(N,F,Y)-.25,tt=mp(k,3),q=Math.floor(mp(k,4)*4),O=m(N,F),Z=[N,W,F,H,tt*6.283,q,.86+.26*mp(k,6)];O<l&&h[q].push(Z),d.push([...Z,O])}let g=new Ye,_="attribute float sh; attribute float tint; varying vec2 vU; centroid varying float vS; varying vec3 vP; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh*tint; gl_Position = projectionMatrix*viewMatrix*w; }",b=new Nt({side:ae,alphaToCoverage:!0,uniforms:{t:{value:t}},vertexShader:_,fragmentShader:$t+Vg+"void main(){ vec4 c = leaf(); if (c.a < .02) discard; gl_FragColor = vec4(haze(c.rgb, length(vP-cameraPosition)), c.a); }"});h.forEach((k,N)=>{if(!k.length)return;let F=o[N].clone(),H=new gr(F,b,k.length),Y=new Float32Array(k.length);k.forEach((W,tt)=>{p.setFromAxisAngle(v,W[4]);let q=W[3]/c;f.compose(new V(W[0],W[1],W[2]),p,new V(q*1.06,q,q*1.06)),H.setMatrixAt(tt,f),Y[tt]=W[6]}),F.setAttribute("tint",new Be(Y,1)),H.frustumCulled=!1,g.add(H)});let x=4,M=256,S=768,y=new $e(M*16,S,{type:nc.type,generateMipmaps:!0,minFilter:je,samples:s?0:nc.msaa,anisotropy:4}),E=c*M/S,w=new Ii(-E/2,E/2,c*1,-0,-50,50),T=new xi,R=new Nt({side:ae,transparent:!0,depthWrite:!0,uniforms:{t:{value:t}},vertexShader:"attribute float sh; varying vec2 vU; centroid varying float vS; varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:$t+Vg+"void main(){ vec4 c = leaf(); if (c.a < .5) discard; gl_FragColor = vec4(c.rgb, 1.); }"}),P=i.getRenderTarget(),A=i.autoClear,D=new Ie;i.getClearColor(D);let B=i.getClearAlpha();i.setRenderTarget(y),i.setClearColor(0,0),i.autoClear=!1,y.scissorTest=!0,y.scissor.set(0,0,M*16,S),i.clear();for(let k=0;k<4;k++)for(let N=0;N<x;N++){let F=new Lt(a[k],R),H=Math.min(1,E/2/3.35);F.scale.set(1,1,1),F.rotation.y=N/x*6.283,T.add(F),w.left=-E/2,w.right=E/2,w.updateProjectionMatrix(),y.viewport.set((k*x+N)*M,0,M,S),y.scissor.set((k*x+N)*M,0,M,S),i.setRenderTarget(y),i.render(T,w),T.remove(F)}for(let k of a)k.dispose();R.dispose(),y.scissorTest=!1,y.viewport.set(0,0,M*16,S),i.setRenderTarget(P),i.autoClear=A,i.setClearColor(D,B);let U=(k,N)=>{let F=new mn,H=new Float32Array(k.length*4),Y=new Float32Array(k.length*3);F.setAttribute("position",new kt(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),F.setIndex([0,1,2,0,2,3]),k.forEach((q,O)=>{H.set([q[0],q[1],q[2],q[3]],O*4),Y.set([q[5],q[4],q[6]],O*3)}),F.setAttribute("a",new Be(H,4)),F.setAttribute("b",new Be(Y,3)),F.instanceCount=k.length;let W=new Nt({alphaToCoverage:!0,side:ae,uniforms:{t:{value:y.texture}},vertexShader:`attribute vec4 a; attribute vec3 b; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec3 c = a.xyz; vec2 d = normalize(cameraPosition.xz-c.xz); vec3 r = vec3(d.y, 0., -d.x); vec3 p = c + r*position.x*a.w*${(M/S*1.06).toFixed(4)} + vec3(0., position.y*a.w, 0.); float an = atan(d.x, d.y)+b.y; float k = mod(floor(an/6.2831853*4.+.5), 4.); vU = vec2((b.x*4.+k+position.x+.5)/16., position.y); vP = p; vT = b.z; vK = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:$t+"uniform sampler2D t; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec4 c = texture2D(t, vU); if (c.a < .10) discard; vec3 q = c.rgb/c.a*vT*mix(.72, 1.06, smoothstep(0., .75, vK)); float w = max(fwidth(c.a), .08); float al = clamp((c.a-.38)/w+.5, 0., 1.); if (al < .02) discard; gl_FragColor = vec4(haze(q, length(vP-cameraPosition)), al); }"}),tt=new Lt(F,W);return tt.frustumCulled=!1,tt.layers.set(N),tt};return g.add(U(d.filter(k=>k[7]>=l),Tr)),g.add(U(d,Pn)),g.userData={near:h.reduce((k,N)=>k+N.length,0),far:d.length,rt:y},g}function Jg(i,t=!1){let e=[-1.05,-.72,-.46,-.26,-.1,.04,.2,.4,.65,.95,1.4],n=Math.round(qe/(t?.4:.22)),s=e.length,r=new Float32Array((n+1)*s*2*3),a=new Float32Array((n+1)*s*2*2),o=[];for(let h of[0,1])for(let d=0;d<=n;d++){let f=d/n*qe;for(let p=0;p<s;p++){let v=e[p],m=(h?1:-1)*(Qe+.45+v),g=ue(f,m),_=Yl(f,m),b=(h*(n+1)+d)*s+p,x=rs(g.x,g.z),M=go(g.x,g.z);r[b*3]=g.x,r[b*3+1]=_+(_>.012?(Og(g.x*5,g.z*5)-.4)*.034+(Og(g.x*13,g.z*13)-.5)*.016:-.02)-(M>_?.12:0)+(p===0||p===s-1?-.03:0),r[b*3+2]=g.z,a[b*2]=.93}}for(let h of[0,1])for(let d=0;d<n;d++)for(let f=0;f<s-1;f++){let p=(h*(n+1)+d)*s+f,v=p+s;r[p*3+1]<-.015&&r[p*3+4]<-.015&&r[v*3+1]<-.015&&r[v*3+4]<-.015||(h?o.push(p,v,p+1,v,v+1,p+1):o.push(p,p+1,v,v,p+1,v+1))}let l=vp(r,new Uint32Array(o),a),c=l.attributes.normal.array,u=0;for(let h=1;h<c.length;h+=3)u+=c[h];if(u<0){let h=l.index.array;for(let d=0;d<h.length;d+=3){let f=h[d];h[d]=h[d+1],h[d+1]=f}l.computeVertexNormals()}return Mo(new Lt(l,Yg(i)))}var{hash:yp,noise:jg,fbm:$A,rng:Uh,smooth:JA,clamp:jA}=vn;var _p=`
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
`,Mp=`
uniform highp sampler2DArray uGolge; uniform vec4 uCarA[4]; uniform vec4 uCarB[4]; uniform int uCars;   // A: x,z,y\xFCkseklik,g\xFC\xE7  B: ileri x,z, g\xF6lge katman\u0131
float carShade(vec2 p){ float s = 1.; for (int i = 0; i < 4; i++){ if (i >= uCars) break; vec4 a = uCarA[i], b = uCarB[i]; vec2 d = p-a.xy; if (dot(d, d) > 1.6) continue; vec2 l = vec2(dot(d, vec2(b.y, -b.x)), dot(d, b.xy)); float h = max(a.z, 0.);
    vec2 q = l/(vec2(.84, 1.04)*(1.+h*1.5)), k = smoothstep(.5, .40, abs(q)); float S = textureLod(uGolge, vec3(q+.5, b.z), clamp(log2(1.+h*34.), 0., 4.5)).r; s *= mix(1., .07+.93*mix(S, S*S, .55), k.x*k.y*a.w*exp(-h*1.7)); } return s; }`;function ev(i,t){let e=new io([[-1400,-1400],[1400,-1400],[1400,1400],[-1400,1400]].map(o=>new wt(o[0],-o[1])));e.holes.push(new ea(Js.map(o=>new wt(o[0],-o[1]))));let n=new Rl(e);n.rotateX(-Math.PI/2);let s=new Nt({uniforms:{...t,tA:{value:i.A},tB:{value:i.B},tN:{value:i.N},tBed:{value:i.bed},tMap:{value:i.map},uMap:{value:new re(Cs.x0,Cs.z0,Cs.w,Cs.h)},uStart:{value:new re}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:$t+_p+Mp+`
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
}`}),r=new Lt(n,s);r.frustumCulled=!1;let a=ue(bn);return s.uniforms.uStart.value.set(a.x,a.z,a.tx,a.tz),r}function nv(i,t){let e=Eh,n=new $i(e[2]-e[0]+1,e[3]-e[1]+1);n.rotateX(-Math.PI/2),n.translate((e[0]+e[2])/2,Yn,(e[1]+e[3])/2);let s=new Nt({uniforms:{...t,tN:{value:i.N},tB:{value:i.B},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new re(0,0,-99,0))}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:$t+_p+Mp+iv+"varying vec3 vP; void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 c = water(vP, Vv/dist, dist); gl_FragColor = vec4(haze(c, dist), 1.); }"}),r=new Lt(n,s);return r.renderOrder=1,r}var iv=`
uniform sampler2D tN, tB; uniform float uT; uniform vec4 uRing[6];
vec2 waves(vec2 p){ vec2 a = texture2D(tN, p*.21+uT*vec2(.013,.007)).rg+texture2D(tN, p*.34-uT*vec2(.009,.015)).rg-1.; vec2 b = texture2D(tN, p*1.3+uT*vec2(-.03,.024)).rg-.5; vec2 s = a*.030+b*.018;
  for (int i = 0; i < 6; i++){ vec4 r = uRing[i]; float t = uT-r.z; if (t < 0. || t > 3.5) continue; vec2 d = p-r.xy; float l = length(d)+1e-3, e = l-t*1.15; s += d/l*sin(e*22.)*exp(-e*e*9.)*r.w*exp(-t*1.1)*.22; } return s; }
vec3 water(vec3 p, vec3 V, float dist){ vec2 s = waves(p.xz); vec3 n = normalize(vec3(-s.x, 1., -s.y)); float ct = max(dot(n, V), .02); float F = .022+.978*pow(1.-ct, 5.); vec3 R = mirror(p, s, .010, V, dist); float c = texture2D(tB, p.xz*.09).r; vec3 body = mix(vec3(.0042,.0165,.0210), vec3(.010,.036,.042), c); return body*(1.-F)+R*F*mix(.72, 1., carShade(p.xz)); }`;function sv(i,t){let e=[],n=[],s=[],r=[],a=Ei.length;Ei.forEach((p,v)=>{let m=p.P,g=m.length,_=e.length/3,b=0;for(let E=0;E<g;E++){let w=m[E],T=m[(E+1)%g];b+=w[0]*T[1]-T[0]*w[1]}let x=b>0?m.slice().reverse():m,M=[];for(let E=0;E<g;E++){let w=x[E],T=x[(E+1)%g],R=Math.hypot(T[0]-w[0],T[1]-w[1]),P=Math.max(1,Math.round(R/.13));for(let A=0;A<P;A++){let D=A/P,B=w[0]+(T[0]-w[0])*D,U=w[1]+(T[1]-w[1])*D,k=A?(yp(v*97+E*13,A)-.75)*.05:-.012,N=(T[1]-w[1])/R,F=-(T[0]-w[0])/R;M.push([B+N*k*-1,U+F*k*-1])}}let S=M.length,y=(E,w,T,R,P)=>{for(let A=0;A<S;A++){let D=M[A],B=Math.hypot(D[0],D[1]),U=Math.max(.2,1-T/B)*E;e.push(D[0]*U,w-(P===1?yp(v*31+A,5)*.006:0),D[1]*U),n.push(D[0]/B*R[0],R[1],D[1]/B*R[0]),s.push(v,P)}};e.push(0,0,0),n.push(0,1,0),s.push(v,0),y(1,0,.1,[0,1],0),y(1,-.001,.032,[.12,.99],.35),y(1,-.011,.006,[.75,.66],1),y(1,-.03,0,[1,.1],1),y(.965,-jd,0,[.9,-.4],1);for(let E=0;E<S;E++){let w=(E+1)%S;r.push(_,_+1+w,_+1+E);for(let T=0;T<4;T++){let R=_+1+T*S,P=R+S;r.push(R+E,R+w,P+E,P+E,R+w,P+w)}}});let o=new pe;o.setAttribute("position",new kt(new Float32Array(e),3)),o.setAttribute("normal",new kt(new Float32Array(n),3)),o.setAttribute("a",new kt(new Float32Array(s),2)),o.setIndex(new kt(new Uint32Array(r),1));let l=new Float32Array(a*2*4),c=new wn(l,2,a,Fn,ti);c.minFilter=c.magFilter=Ke,c.needsUpdate=!0;let u=p=>new Nt({side:ae,uniforms:{...t,tN:{value:i.N},tB:{value:i.B},tS:{value:c},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new re(0,0,-99,0))}},vertexShader:"attribute vec2 a; uniform sampler2D tS; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; void main(){ int i = int(a.x+.5); vec4 s = texelFetch(tS, ivec2(0, i), 0), c = texelFetch(tS, ivec2(1, i), 0); vec3 p = position; vec3 w = vec3(c.x+p.x, s.x+p.y+s.y*p.x+s.z*p.z, c.y+p.z); vP = w; vN = normalize(normal+vec3(-s.y, 0., -s.z)*normal.y); vL = p; vE = a.y; vI = a.x; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }",fragmentShader:$t+(p?`#define YANSIMA
uniform sampler2D tN, tB;
`:_p+Mp+iv)+`varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; uniform mat4 viewMatrix2, projMatrix2;
void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 V = Vv/dist, n = normalize(vN); vec2 q = vL.xz+vec2(vI*1.37, vI*.71); vec3 b = texture2D(tB, q*.42).rgb, b2 = texture2D(tB, q*1.9).rgb; vec3 h = texture2D(tN, q*1.1).rgb; float r = fract(vI*.6180339);
  float dust = smoothstep(.36, .62, b.r+(r-.5)*.34+(b2.g-.5)*.22); vec3 fr = vec3(.40,.465,.51)*(.72+.6*b2.g)+b2.b*.25, sn = vec3(.86,.875,.90)*(.93+.12*h.b); vec3 top = mix(fr, sn, dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.38*(1.-vE));
  float wet = smoothstep(.018, -.002, vP.y-(${Yn.toFixed(3)})); vec3 side = mix(vec3(.24,.42,.47), vec3(.50,.66,.70), smoothstep(-.06, -.006, vL.y))*(.75+.5*b2.r); vec3 alb = mix(top, side, smoothstep(.45, .95, vE)); alb = mix(alb, alb*vec3(.42,.52,.56), wet*.85);
  vec3 c = alb*amb(nn); c += vec3(.010,.034,.040)*smoothstep(.4, 1., vE);
#ifdef YANSIMA
  if (vP.y < ${Yn.toFixed(3)}) discard; gl_FragColor = vec4(haze(c, dist), 1.);
#else
  c *= mix(.30, 1., carShade(vP.xz)); float ct = max(dot(n, V), .02); float F = fresnel(ct, mix(.55, .12, wet))*mix(1.-dust*.9, 1., wet)*(1.-.6*smoothstep(.4, 1., vE)); c = mix(c, mirror(vP, (h.rg-.5)*.05, mix(.10, .02, wet), V, dist), F);
  gl_FragDepth = gl_FragCoord.z; float wy = ${Yn.toFixed(3)};
  if (vP.y < wy){ float k = (cameraPosition.y-wy)/max(cameraPosition.y-vP.y, 1e-4); vec3 pw = cameraPosition+(vP-cameraPosition)*k; float path = length(vP-pw); vec3 W = water(pw, V, dist); vec2 s = waves(pw.xz); float cw = max(dot(normalize(vec3(-s.x, 1., -s.y)), V), .02), Fw = .022+.978*pow(1.-cw, 5.); vec3 inn = c*exp(-path*vec3(9., 4.2, 3.6)); c = W+inn*(1.-Fw); vec4 cp = projectionMatrix*viewMatrix*vec4(mix(pw, cameraPosition, .0006), 1.); gl_FragDepth = cp.z/cp.w*.5+.5; }
  gl_FragColor = vec4(haze(c, dist), 1.);
#endif
}`.replace("uniform mat4 viewMatrix2, projMatrix2;","uniform mat4 projectionMatrix;")}),h=new Ye,d=new Lt(o,u(!1)),f=new Lt(o,u(!0));return d.renderOrder=2,d.layers.set(Tr),f.layers.set(Pn),d.frustumCulled=f.frustumCulled=!1,h.add(d,f),h.userData.update=(p,v,m)=>{for(let g=0;g<a;g++){let _=p[g],b=Ei[g],x=g*8;l[x]=_.y,l[x+1]=_.sx,l[x+2]=_.sz,l[x+3]=_.sink,l[x+4]=b.x+_.dx,l[x+5]=b.z+_.dz}c.needsUpdate=!0,d.material.uniforms.uT.value=v,m&&(d.material.uniforms.uRing.value=m)},h}function rv(){let i=Js,t=[],e=[],n=[],s=i.length,r=0;for(let c=0;c<s;c++){let u=i[c],h=i[(c+1)%s];r+=u[0]*h[1]-h[0]*u[1]}for(let c=0;c<=s;c++){let u=i[c%s],h=i[(c+1)%s],d=i[(c+s-1)%s],f=h[1]-d[1],p=-(h[0]-d[0]),v=Math.hypot(f,p)*Math.sign(r);f/=v,p/=v;for(let[m,g]of[[.001,.05],[-.006,0],[-.05,0],[-.22,.02]])t.push(u[0]+f*g,m,u[1]+p*g),e.push(-f,m>0?1.5:.15,-p)}for(let c=0;c<s;c++)for(let u=0;u<3;u++){let h=c*4+u,d=h+4;n.push(h,d,h+1,h+1,d,d+1)}let a=new pe;a.setAttribute("position",new kt(new Float32Array(t),3)),a.setAttribute("normal",new kt(new Float32Array(e),3)),a.setIndex(n);let o=new Nt({side:ae,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:$t+"varying vec3 vP; varying vec3 vN; void main(){ float k = smoothstep(-.10, .0, vP.y); vec3 a = mix(vec3(.10,.26,.30), vec3(.52,.66,.70), k)*(.8+.4*h12(floor(vP.xz*22.))); vec3 c = a*amb(normalize(vN)); gl_FragColor = vec4(haze(c, length(vP-cameraPosition)), 1.); }"}),l=new Lt(a,o);return l.layers.enable(Pn),l}var Qg=`
uniform sampler2D tB, tN; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK;
vec3 block(vec3 p, vec3 l, vec3 n, float k, vec3 V, float ao){ vec3 b = texture2D(tB, l.xz*.9+l.y*.6+k*3.1).rgb, h = texture2D(tN, l.xz*1.6+l.y*1.1+k).rgb; vec3 nn = normalize(n+(h.rgb-.5)*vec3(.5,.2,.5)); float up = smoothstep(.45, .85, nn.y+(b.r-.5)*.8);
  vec3 ice = mix(vec3(.15,.33,.38), vec3(.46,.62,.68), smoothstep(.35, .68, b.r))*(.8+.5*b.g); ice += b.b*.25; float fr = pow(1.-max(dot(nn, V), 0.), 3.); vec3 c = mix(ice, vec3(.86,.875,.90)*(.93+.1*h.b), up)*amb(nn)*ao; c += (1.-up)*vec3(.006,.030,.036); c = mix(c, amb(reflect(-V, nn))*1.05, fr*.42*(1.-up*.8)); return c; }`;function av(i){let t=new Ye,e={tB:{value:i.B},tN:{value:i.N},uMirror:Ps},n=new Nt({side:ae,uniforms:e,vertexShader:"attribute float e; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; varying float vE; void main(){ vP = position; vN = normal; vL = position; vK = 0.; vE = e; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:$t+Qg+`uniform float uMirror; varying float vE; void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d, n = normalize(vN); if (n.y < 0.) n = -n; vec3 c;
      if (vE > .5){ vec3 b = texture2D(tB, vP.xz*.42).rgb, b2 = texture2D(tB, vP.xz*1.9).rgb, h = texture2D(tN, vP.xz*.9).rgb; float s = texture2D(tB, vP.xz*.13+.2).r; float dust = smoothstep(.52, .66, s+(b.r-.5)*.6); vec3 fr = vec3(.36,.43,.47)*(.62+.8*b2.g)+b2.b*.3; vec3 a = mix(fr, vec3(.86,.875,.90), dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.35); c = a*amb(nn); float F = .02+.42*pow(1.-max(dot(n, V), 0.), 4.); c = mix(c, skyCol(reflect(-V, n))*.62, F*(1.-dust)); }
      else c = block(vP, vP, n, 0., V, mix(.5, 1., smoothstep(-.02, .22, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }`}),s=f=>{let m=[],g=[],_=[],b=f.ramp||f.w,x=f.len,M=(k,N)=>{let F=jg(k*6+f.s,N*5)-.5;return S(f.s-x+k,f.d+N)},S=(k,N)=>ue(k,N),y=(k,N)=>(jg(k*3.1+N,N*7.7)-.5)*.22,E=[],w=[];for(let k=0;k<=22;k++)for(let N=0;N<=22;N++){let F=N/22,H=k/22-.5,Y=F*x,W=H*b*.985;N===22&&(Y+=y(H*5,1)*.5-.02),k===0&&(W+=Math.abs(y(F*6,3))*.5),k===22&&(W-=Math.abs(y(F*6,5))*.5);let tt=po(f.s-x+Math.min(Y,x-.002),f.d+W),q=tt?tt.h:0,O=S(f.s-x+Y,f.d+W);m.push(O.x,q+.002,O.z),g.push(1)}for(let k=0;k<22;k++)for(let N=0;N<22;N++){let F=k*23+N,H=F+22+1;_.push(F,F+1,H,H,F+1,H+1)}let T=[];for(let k=0;k<=22;k++)T.push(k);for(let k=1;k<=22;k++)T.push(k*23+22);for(let k=21;k>=0;k--)T.push(506+k);for(let k=21;k>0;k--)T.push(k*23);let R=m.length/3,P=[0,0];for(let k of T)P[0]+=m[k*3]/T.length,P[1]+=m[k*3+2]/T.length;for(let k of T){let N=m[k*3],F=m[k*3+1],H=m[k*3+2];m.push(N,F,H,P[0]+(N-P[0])*.985,Math.max(-.02,F-.1-.03*yp(k,2)),P[1]+(H-P[1])*.985,P[0]+(N-P[0])*.9,-.02,P[1]+(H-P[1])*.9),g.push(0,0,0)}let A=T.length;for(let k=0;k<A;k++){let N=R+k*3,F=R+(k+1)%A*3;_.push(N,N+1,F,F,N+1,F+1,N+1,N+2,F+1,F+1,N+2,F+2)}let D=new pe;if(D.setAttribute("position",new kt(new Float32Array(m),3)),D.setAttribute("e",new kt(new Float32Array(g),1)),D.setIndex(_),D.computeVertexNormals(),D.attributes.normal.array[370]<0){let k=D.index.array;for(let N=0;N<k.length;N+=3){let F=k[N];k[N]=k[N+1],k[N+1]=F}D.computeVertexNormals()}let U=new Lt(D,n);U.layers.enable(Pn),t.add(U)};s(Ze),s(gn);let r=[1,2,3].map(f=>{let p=Uh(f*17),v=[];for(let m=0;m<9;m++)v.push(new V((p()-.5)*1.1,(p()-.5)*.62,(p()-.5)*.95));for(let[m,g,_]of[[-.5,-.3,-.42],[.5,-.3,-.42],[.5,-.3,.42],[-.5,-.3,.42],[-.46,.3,-.4],[.44,.27,-.38],[.48,.3,.36],[-.42,.24,.4]])v.push(new V(m+(p()-.5)*.22,g+(p()-.5)*.1,_+(p()-.5)*.22));return _S(v)}),a=r.map(()=>[]),o=Uh(23),l=(f,p,v,m,g=.6)=>{let _=ue(f,p);a[Math.floor(o()*3)].push([_.x,v,_.z,m*(.7+.6*o()),m*(.55+.5*o()),m*(.7+.6*o()),(o()-.5)*g*2,o()*6.283,(o()-.5)*g*2])};for(let f=0;f<330;f++){let p=(o()-.5)*9,v=Ze.s+(o()-.5)*.95-.35-.3*Math.sin(p*1.7),m=po(v,p);m&&m.k===2&&m.h>.02&&l(v,p,m.h*(.35+.55*o()),.09+.17*o()**2)}for(let f of[Ze,gn]){let p=f.ramp||f.w,v=f===Ze?.36:.2;for(let m=0;m<(f===Ze?95:46);m++){let g=f.d+(o()-.5)*p*.98;l(f.s+.08+.42*o()**1.5,g,.02+v*.42*o(),.08+v*.42*o())}for(let m=0;m<34;m++){let g=o()*f.len,_=o()<.5?-1:1;l(f.s-f.len+g,f.d+_*(p/2+.02+.14*o()),.01+.1*g*o(),.05+.05*g)}}for(let f=0;f<60;f++){let p=Ze.s+(o()-.5)*5,v=(o()-.5)*9.4;l(p,v,.008,.02+.035*o(),1.5)}let c=new Nt({uniforms:e,vertexShader:"varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*(normal/vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); vL = position; vK = fract(instanceMatrix[3].x*7.31); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:$t+Qg+"void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d; vec3 c = block(vP, vL*.35, normalize(vN), vK, V, mix(.50, 1., smoothstep(-.02, .20, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }"}),u=new _e,h=new jn,d=new Pi;return a.forEach((f,p)=>{let v=new gr(r[p],c,f.length);f.forEach((m,g)=>{d.set(m[6],m[7],m[8]),h.setFromEuler(d),u.compose(new V(m[0],m[1],m[2]),h,new V(m[3],m[4],m[5])),v.setMatrixAt(g,u)}),v.frustumCulled=!1,v.layers.enable(Pn),t.add(v)}),t}function _S(i){let t=i.length,e=[],n=new V,s=new V,r=new V;for(let o=0;o<t;o++)for(let l=0;l<t;l++)for(let c=0;c<t;c++){if(o===l||l===c||o===c||o>l||o>c||(n.subVectors(i[l],i[o]),s.subVectors(i[c],i[o]),r.crossVectors(n,s),r.lengthSq()<1e-8))continue;let u=!0;for(let h=0;h<t&&u;h++)h!==o&&h!==l&&h!==c&&n.subVectors(i[h],i[o]).dot(r)>1e-7&&(u=!1);u&&e.push(i[o].x,i[o].y,i[o].z,i[l].x,i[l].y,i[l].z,i[c].x,i[c].y,i[c].z)}let a=new pe;return a.setAttribute("position",new kt(new Float32Array(e),3)),a.computeVertexNormals(),a}function ov(i){let t=Uh(91),e=Eh,n=[];for(let u=0;u<2600&&n.length<420;u++){let h=e[0]+t()*(e[2]-e[0]),d=e[1]+t()*(e[3]-e[1]);!Ni(h,d)||mo(h,d)>=0||n.push([h,d,.018+.05*t()**2,t()*6.28,t()])}let s=new ta(1,.92,.5,6,1),r=new Float32Array(n.length*4),a=new Float32Array(n.length);n.forEach((u,h)=>{r.set([u[0],u[1],u[2],u[3]],h*4),a[h]=u[4]});let o=new mn;o.index=s.index,o.setAttribute("position",s.attributes.position),o.setAttribute("normal",s.attributes.normal),o.setAttribute("a",new Be(r,4)),o.setAttribute("c",new Be(a,1)),o.instanceCount=n.length;let l=new Nt({uniforms:{uT:{value:0}},vertexShader:`attribute vec4 a; attribute float c; uniform float uT; varying vec3 vP; varying vec3 vN; varying float vC; void main(){ float s = sin(a.w), k = cos(a.w); vec3 p = position*vec3(a.z*(1.+.5*c), a.z*.55, a.z); p.xz = mat2(k, s, -s, k)*p.xz; vec2 d = .02*vec2(sin(uT*.35+a.w*3.), cos(uT*.29+a.w*5.)); vec3 w = vec3(a.x+d.x, ${(Yn+.001).toFixed(3)}+p.y*.8+.0025*sin(uT*1.4+a.w*9.), a.y+d.y)+vec3(p.x, 0., p.z); vP = w; vN = normal; vC = c; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,fragmentShader:$t+"varying vec3 vP; varying vec3 vN; varying float vC; void main(){ vec3 a = mix(vec3(.34,.47,.52), vec3(.80,.84,.88), vC); gl_FragColor = vec4(haze(a*amb(normalize(vN)), length(vP-cameraPosition)), 1.); }"}),c=new Lt(o,l);return c.frustumCulled=!1,c.renderOrder=2,c}function lv(i=12e3){let t=new Float32Array(i*4*3),e=new Float32Array(i*4*3),n=new Uint32Array(i*6);for(let d=0;d<i;d++){let f=d*4;n.set([f,f+2,f+1,f+1,f+2,f+3],d*6)}let s=new pe,r=new kt(t,3),a=new kt(e,3);r.setUsage(qn),a.setUsage(qn),s.setAttribute("position",r),s.setAttribute("u",a),s.setIndex(new kt(n,1));let o=new Nt({transparent:!0,depthWrite:!1,side:ae,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec3 u; varying vec3 vU; varying vec3 vP; void main(){ vU = u; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:$t+"varying vec3 vU; varying vec3 vP; void main(){ float x = vU.x; vec2 fw = vec2(max(fwidth(vU.x), .001), max(fwidth(vU.y), .001)); float a = 0., w = 0.; for (int i = 0; i < 7; i++){ float k = h12(vec2(float(i), 3.1)), c = (float(i)+.25+.5*k)/7.; float r = h12(vec2(floor(vU.y*9.+k*5.), float(i))); float l = 1.-smoothstep(.028+.02*k, .028+.02*k+fw.x, abs(x-c)); a += l*(.45+.75*r); } a = mix(a, .38, smoothstep(.10, .35, fw.x)); float e = smoothstep(0., .08, x)*smoothstep(1., .92, x); float d = length(vP-cameraPosition); a = clamp(a*e*vU.z, 0., .85); if (a < .01) discard; gl_FragColor = vec4(haze(vec3(.74,.80,.85)*AMB_UP, d), a); }"}),l=new Lt(s,o);l.frustumCulled=!1,l.renderOrder=1;let c=0,u=5200,h={};return s.setDrawRange(0,u*6),l.userData.sinir=d=>{u=Math.min(i,d),s.setDrawRange(0,u*6)},l.userData.add=(d,f,p,v,m,g,_,b)=>{let x=h[d];if(!x){h[d]={x:f,y:p,z:v,dx:m,dz:g,a:b,v:0};return}let M=Math.hypot(f-x.x,v-x.z);if(M<.055)return;if(M>.6){h[d]={x:f,y:p,z:v,dx:m,dz:g,a:b,v:0};return}let S=(f-x.x)/M,y=(v-x.z)/M,E=Math.abs(S*g-y*m),w=(_*(1-E)+.13*E)/2,T=c%u;c++;let R=x.v+M,P=x.px!==void 0?[x.px,x.pz]:[y,-S],A=[y,-S];t.set([x.x+P[0]*w,x.y,x.z+P[1]*w,x.x-P[0]*w,x.y,x.z-P[1]*w,f+A[0]*w,p,v+A[1]*w,f-A[0]*w,p,v-A[1]*w],T*12),e.set([0,x.v,x.a,1,x.v,x.a,0,R,b,1,R,b],T*12),r.addUpdateRange(T*12,12),a.addUpdateRange(T*12,12),r.needsUpdate=!0,a.needsUpdate=!0,h[d]={x:f,y:p,z:v,dx:m,dz:g,a:b,v:R,px:A[0],pz:A[1]}},l.userData.cut=d=>{delete h[d]},l.userData.clear=()=>{t.fill(0),e.fill(0),r.needsUpdate=a.needsUpdate=!0,c=0;for(let d in h)delete h[d]},l}function cv(){let i=[],t=[],e=[],n=Uh(3),s=(h,d,f)=>{let p=ue(h,d),v=i.length/3,m=.58+.1*n(),g=(n()-.5)*.05,_=(n()-.5)*.05,b=.009,x=p.tx,M=p.tz;for(let[w,T]of[[0,0],[m,1]])for(let[R,P]of[[b,0],[-b*.5,b*.87],[-b*.5,-b*.87]])i.push(p.x+R+g*T,w,p.z+P+_*T),t.push(.05,.05,.055);e.push(v,v+3,v+1,v+1,v+3,v+4,v+1,v+4,v+2,v+2,v+4,v+5,v+2,v+5,v,v,v+5,v+3);let S=i.length/3,y=p.x+g,E=p.z+_;i.push(y,m,E,y,m-.13,E,y-x*.22,m-.065,E-M*.22);for(let w=0;w<3;w++)t.push(...f);e.push(S,S+1,S+2)},r=Ze,a=[1.5,.34,.04],o=[1.5,.34,.04];for(let h of[-1,1]){s(r.s-r.len-.1,r.d+h*(r.ramp/2+.22),a),s(r.s-r.len-5,r.d+h*(r.ramp/2+.22),a),s(gn.s-gn.len-.1,gn.d+h*(gn.w/2+.2),a);for(let d of[-1.2,-9])s(we.s0+d,h*(tv-.25),o);s(we.s1+1,h*(tv-.25),o)}let l=new pe;l.setAttribute("position",new kt(new Float32Array(i),3)),l.setAttribute("color",new kt(new Float32Array(t),3)),l.setIndex(e);let c=new Nt({side:ae,vertexColors:!0,vertexShader:"varying vec3 vC; varying vec3 vP; void main(){ vC = color; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:$t+"varying vec3 vC; varying vec3 vP; void main(){ gl_FragColor = vec4(haze(vC*(AMB_UP*.6+AMB_SD*.5), length(vP-cameraPosition)), 1.); }"}),u=new Lt(l,c);return u.layers.enable(Pn),u.frustumCulled=!1,u}var tv=Qe;var wp={};Wr(wp,{direkGolgesi:()=>wo,kur:()=>NS,yukle:()=>US});function uv(i,t,e,n,s){let r=t*e,a=new Int32Array(r),o=new Float32Array(r);for(let l=0,c=0;l<e;l++)for(let u=0;u<t;u++,c++){let h=i[c]|i[r+c]<<8,d=h>>1^-(h&1);a[c]=d+(u?a[c-1]:0)+(l?a[c-t]:0)-(u&&l?a[c-t-1]:0),o[c]=n+a[c]*s}return o}var Ar={gor:null,sur:null,tur:null},mv=(i,t,e,n,s,r)=>{let a=Math.min(t-1.001,Math.max(0,(s-Ht.x0)/n-.5)),o=Math.min(e-1.001,Math.max(0,(r-Ht.z0)/n-.5)),l=a|0,c=o|0,u=a-l,h=o-c,d=c*t+l;return(i[d]*(1-u)+i[d+1]*u)*(1-h)+(i[d+t]*(1-u)+i[d+t+1]*u)*h},bS=Ht.x0+Ht.nx*Ht.h,SS=Ht.z0+Ht.nz*Ht.h,gv=(i,t,e)=>{let n=Math.min(i-Ht.x0,bS-i,t-Ht.z0,SS-t);if(n>=5)return e(i,t);let s=js(n/5,0,1),r=1-s*s*(3-2*s),a=.55*Math.sin(i*.061+1.3)*Math.sin(t*.053+.4)+.3*Math.sin(i*.13-t*.09)+.16*Math.sin(i*.21+t*.27+2);return e(i,t)*(1-r)+a*r};function bo(i,t,e){Ar.gor=uv(i,Ht.nx,Ht.nz,Ht.lo,Ht.k),Ar.sur=uv(t,Ht.nx/2,Ht.nz/2,Ht.lo2,Ht.k2),Ar.tur=e}var hv=(i,t)=>mv(Ar.gor,Ht.nx,Ht.nz,Ht.h,i,t),fv=(i,t)=>mv(Ar.sur,Ht.nx/2,Ht.nz/2,Ht.h*2,i,t),vv=ce.id==="col",Rr=(i,t)=>vv?gv(i,t,hv):hv(i,t),fa=(i,t)=>vv?gv(i,t,fv):fv(i,t),dv=Ht.nx/4,pv=Ht.h*4,ES=(i,t)=>{let e=Math.floor((i-Ht.x0)/pv),n=Math.floor((t-Ht.z0)/pv);return e<0||n<0||e>=dv||n>=Ht.nz/4?1:Ar.tur[n*dv+e]},{mu:wS,rr:TS}=ce.zemin||{mu:[],rr:[]},AS=[1,2,2,4];function xv(i,t,e,n){let s=fa(i,t),r=ES(i,t),a=.05,o=js((fa(i+a,t)-fa(i-a,t))/(2*a),-1.2,1.2),l=js((fa(i,t+a)-fa(i,t-a))/(2*a),-1.2,1.2),c=1/Math.hypot(o,1,l);return n.h=s,n.nx=-o*c,n.ny=c,n.nz=-l*c,n.t=AS[r],n.mu=wS[r],n.rr=TS[r],n.f=-1,n.yum=r===2?1:0,n}var RS=Ht.nx*Ht.h,CS=Ht.nz*Ht.h,pa=1.25,Cr=`
uniform highp sampler2DArray uGolge; uniform vec4 uCarA[4]; uniform vec4 uCarB[4]; uniform int uCars;
float carShade(vec2 p){ float s = 1.; for (int i = 0; i < 4; i++){ if (i >= uCars) break; vec4 a = uCarA[i], b = uCarB[i]; vec2 d = p-a.xy; if (dot(d, d) > 1.6) continue; vec2 l = vec2(dot(d, vec2(b.y, -b.x)), dot(d, b.xy)); float h = max(a.z, 0.);
  vec2 q = l/(vec2(.84, 1.04)*(1.+h*1.5)), k = smoothstep(.5, .40, abs(q)); float S = textureLod(uGolge, vec3(q+.5, b.z), clamp(log2(1.+h*34.), 0., 4.5)).r; s *= mix(1., .06+.94*S, k.x*k.y*a.w*exp(-h*1.7)); } return s; }`,bp=i=>i>>1^-(i&1);function So(i){let t=new DataView(i.buffer,i.byteOffset,4).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(i.subarray(4,4+t))),n=4+t;return{H:e,al:s=>i.subarray(n+e[s].o,n+e[s].o+e[s].n)}}function Nh(i,t){let e=i.H[t],n=i.al(t),s=e.v,r=new Float32Array(s*3),a=new Int8Array(s*2),o=new Uint8Array(s*e.ek),l=s<65536?new Uint16Array(e.f*3):new Uint32Array(e.f*3),c=0;for(let d=0;d<3;d++){let f=0;for(let p=0;p<s;p++)f=f+bp(n[c+p]|n[c+s+p]<<8)&65535,r[p*3+d]=e.lo[d]+f*e.k;c+=2*s}for(let d=0;d<2;d++){let f=0;for(let p=0;p<s;p++)f=f+bp(n[c+p])<<24>>24,a[p*2+d]=f;c+=s}for(let d=0;d<e.ek;d++){let f=0;for(let p=0;p<s;p++)f=f+bp(n[c+p])&255,o[p*e.ek+d]=f;c+=s}let u=0;for(let d=0;d<l.length;d++){let f=0,p=0,v;do v=n[c++],f|=(v&127)<<p,p+=7;while(v&128);l[d]=u-f,f||u++}let h=new pe;return h.setAttribute("position",new kt(r,3)),h.setAttribute("nr",new kt(a,2,!0)),h.setAttribute("ek",new kt(o,e.ek,!0)),h.setIndex(new kt(l,1)),h}var ii=(i,t)=>{let e=i.al(t).slice();return new Int16Array(e.buffer,0,e.length/2)},Fh=`vec3 okt(vec2 e){ vec3 n = vec3(e.x, 1.-abs(e.x)-abs(e.y), e.y); if (n.y < 0.) n.xz = (1.-abs(n.zx))*vec2(n.x >= 0. ? 1. : -1., n.z >= 0. ? 1. : -1.); return normalize(n); }
`,da=class{constructor(t,e,n){this.A=new Be(new Float32Array(n*4),4),this.B=new Be(new Float32Array(n*4),4);for(let r of[this.A,this.B])r.setUsage(qn);let s=new mn;s.index=t.index;for(let r in t.attributes)s.setAttribute(r,t.attributes[r]);s.setAttribute("iA",this.A),s.setAttribute("iB",this.B),s.instanceCount=0,this.g=s,this.max=n,this.o=new Lt(s,e),this.o.frustumCulled=!1,this.n=0}bas(){this.n=0}ekle(t,e){this.n>=this.max||(this.A.array.set(t,this.n*4),this.B.array.set(e,this.n*4),this.n++)}bit(){this.g.instanceCount=this.n;for(let t of[this.A,this.B])t.clearUpdateRanges(),t.addUpdateRange(0,Math.max(1,this.n)*4),t.needsUpdate=!0}};function Eo(){let i=Ar.gor,t=Ht.nx,e=Ht.nz,n=[],s=Zs.toHalfFloat,r=i,a=t,o=e;for(let d=0;d<9;d++){let f=new Uint16Array(a*o);for(let g=0;g<f.length;g++)f[g]=s(r[g]);n.push({data:f,width:a,height:o});let p=Math.max(1,a>>1),v=Math.max(1,o>>1),m=new Float32Array(p*v);for(let g=0;g<v;g++)for(let _=0;_<p;_++){let b=g*2*a+_*2;m[g*p+_]=(r[b]+r[b+1]+r[b+a]+r[b+a+1])/4}r=m,a=p,o=v}let l=new wn(n[0].data,t,e,Li,on);l.mipmaps=n,l.generateMipmaps=!1,l.minFilter=je,l.magFilter=Re,l.unpackAlignment=2,l.needsUpdate=!0;let c=new Uint8Array(t*e*2),u=127.5/pa/(2*Ht.h);for(let d=0;d<e;d++){let f=Math.max(0,d-1)*t,p=Math.min(e-1,d+1)*t,v=d*t;for(let m=0;m<t;m++){let g=i[v+Math.min(t-1,m+1)]-i[v+Math.max(0,m-1)],_=i[p+m]-i[f+m];c[(v+m)*2]=Math.max(0,Math.min(255,127.5+g*u)),c[(v+m)*2+1]=Math.max(0,Math.min(255,127.5+_*u))}}let h=new wn(c,t,e,Es,pn);return h.generateMipmaps=!0,h.minFilter=je,h.magFilter=Re,h.anisotropy=8,h.unpackAlignment=1,h.needsUpdate=!0,[l,h]}function wo(i,t,e,n){let s=n.S,r=new Ii(-58,58,42,-42,1,260),a=new V(Ht.x0+RS/2,0,Ht.z0+CS/2),o=4096,l=3072,c=new Qn(o,l,Nn),u=new $e(o,l,{depthTexture:c,depthBuffer:!0});r.up.set(1,0,0),r.position.copy(a).addScaledVector(s,120),r.lookAt(a),r.updateMatrixWorld(),r.matrixWorldInverse.copy(r.matrixWorld).invert();let h=new xi,d=t.map(_=>_.parent);t.forEach(_=>h.add(_));let f=i.autoClear;i.autoClear=!0,i.setRenderTarget(u),i.render(h,r),t.forEach((_,b)=>d[b].add(_));let p=e.zem.image,v=new $e(p.width,p.height,{depthBuffer:!1,generateMipmaps:!0,minFilter:je,magFilter:Re,anisotropy:4}),m=new Lt(new $i(2,2),new Nt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:e.zem},h:oe.uYuk,d:{value:c},k:oe.uZemK,m:{value:new _e().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse)},a:{value:new wt(1/o,1/l)}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D t, h, d; uniform vec4 k; uniform mat4 m; uniform vec2 a; varying vec2 u; void main(){ vec4 z = texture2D(t, u); vec2 p = k.xy+u/k.zw; vec3 q = (m*vec4(p.x, textureLod(h, u, 0.).r, p.y, 1.)).xyz; float s = 0.; for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) s += step(q.z-.0004, texture2D(d, q.xy+vec2(float(i), float(j))*a).r); z.r *= s/9.; gl_FragColor = z; }"}));m.frustumCulled=!1;let g=new xi;g.add(m),i.setRenderTarget(v),i.render(g,r),i.setRenderTarget(null),i.autoClear=f,oe.uZem.value=v.texture,e.zemRT=v,u.dispose(),c.dispose()}var Is=i=>{let t=String(+(+i).toFixed(5));return/[.e]/.test(t)?t:t+"."},ma=430,Sp=is.nx*is.h,Ep=is.nz*is.h;function PS(i){let t=new Nt({side:dn,depthWrite:!1,uniforms:{...oe,tU:{value:i}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }",fragmentShader:$t+`uniform sampler2D tU; varying vec3 vD; void main(){ vec3 d = normalize(vD), o = cameraPosition; float b = dot(o.xz, d.xz), a = dot(d.xz, d.xz), t = (-b+sqrt(max(b*b-a*(dot(o.xz, o.xz)-${Is(ma*ma)}), 0.)))/max(a, 1e-6); vec3 c = skyCol(d); vec2 q = o.xz+d.xz*t; float e = degrees(atan((o.y+d.y*t)/${Is(ma)})), v = (${Is(jl[1])}-e)/${Is(jl[1]-jl[0])};
      if (v > 0. && v < 1.05){ float u = atan(q.x, -q.y)/6.2831853, u2 = fract(u+.5)-.5; vec2 dx = vec2(dFdx(u), dFdx(v)), dy = vec2(dFdy(u), dFdy(v)); float w2 = fract(u); dx.x = abs(dx.x) > .5 ? dFdx(w2) : dx.x; dy.x = abs(dy.x) > .5 ? dFdy(w2) : dy.x; vec4 s = textureGrad(tU, vec2(u, min(v, .995)), dx, dy); vec3 l = mix(s.rgb/12.92, pow((s.rgb+.055)/1.055, vec3(2.4)), step(.04045, s.rgb)); c = mix(c, ters(l), s.a); } gl_FragColor = vec4(c, 1.); }`}),e=new Lt(new Ji(100,48,32),t);return e.frustumCulled=!1,e.renderOrder=50,e}var yv=`
uniform sampler2D tN, tK, tA; uniform vec3 uKum[64]; varying vec3 vP;
// uzaktaki d\xFCzl\xFC\u011F\xFCn hafif dalgalar\u0131: yak\u0131n haritan\u0131n bitti\u011Fi yerde ba\u015Flar
float uzakK(vec2 p){ vec2 a = min(p-uZemK.xy, uZemK.xy+1./uZemK.zw-p); return 1.-smoothstep(0., 5., min(a.x, a.y)); }
float uzakY(vec2 p){ return .55*sin(p.x*.061+1.3)*sin(p.y*.053+.4)+.30*sin(p.x*.13-p.y*.09)+.16*sin(p.x*.21+p.y*.27+2.); }`;function IS(i,t){let e=t?130:210,n=t?150:250,s=new Float32Array((e+1)*(n+1)*3),r=new Uint32Array(e*n*6),a=0;for(let d=0;d<=e;d++)for(let f=0;f<=n;f++)s[a++]=f/n*2-1,s[a++]=d/e,s[a++]=0;a=0;for(let d=0;d<e;d++)for(let f=0;f<n;f++){let p=d*(n+1)+f;r[a++]=p,r[a++]=p+n+1,r[a++]=p+1,r[a++]=p+1,r[a++]=p+n+1,r[a++]=p+n+2}let o=new pe;o.setAttribute("position",new kt(s,3)),o.setIndex(new kt(r,1));let l=lp.map(d=>new V(...d)),c={...oe,tN:{value:i.egim},tK:{value:i.kum},tA:{value:i.ust},uKum:{value:l},uYon:{value:new re(0,0,0,1)},...i.arac},u=new Nt({uniforms:c,side:ae,vertexShader:$t+yv+`uniform vec4 uYon; void main(){ float r = .10*exp(position.y*${Is(Math.log(ma*1.02/.1))}), a = position.x*abs(position.x)*.35+position.x*1.13; vec2 d = uYon.zw*cos(a)+vec2(-uYon.w, uYon.z)*sin(a), p = uYon.xy+d*r; vec2 u = (p-uZemK.xy)*uZemK.zw; float l = log2(max(r*${Is(Math.log(ma*1.02/.1)/e)}/${Is(is.h)}, 1.)), w = uzakK(p), h = textureLod(uYuk, clamp(u, 0., 1.), l).r*(1.-w)+uzakY(p)*w; h -= .6*smoothstep(330., ${Is(ma)}, r); vP = vec3(p.x, h, p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`,fragmentShader:$t+yv+Cr+`
void main(){
  vec2 p = vP.xz, u = (p-uZemK.xy)*uZemK.zw; float r = length(cameraPosition-vP), w = uzakK(p); vec3 V = (cameraPosition-vP)/r; vec2 uc = clamp(u, .001, .999);
  vec3 z = mix(texture2D(uZem, uc).rgb, vec3(1., .96, .5), w); vec2 s = (texture2D(tN, uc).rg-.5)*${Is(2*pa)}*(1.-w); float kaya = (1.-smoothstep(.02, .06, z.b))*(1.-w);
  // d\xF6\u015Feme: \xFC\xE7 \xF6l\xE7ek, birbirine g\xF6re d\xF6n\xFCk; uzakla\u015Ft\u0131k\xE7a kaybolur
  vec3 k1 = texture2D(tK, p/1.6).rgb, k2 = texture2D(tK, mat2(.829,.559,-.559,.829)*p/.53+.37).rgb, k3 = texture2D(tK, mat2(.5,.866,-.866,.5)*p/5.7+.11).rgb; float y1 = smoothstep(26., 4., r), y2 = smoothstep(5., 1.2, r), y3 = smoothstep(120., 20., r);
  vec2 e = s+(k1.rg-.5)*1.6*y1*.95+(mat2(.829,-.559,.559,.829)*(k2.rg-.5))*1.1*y2+(mat2(.5,-.866,.866,.5)*(k3.rg-.5))*.55*y3;
  float gun = z.r, ao = z.g, ton = clamp(z.b+(k3.b-.5)*.55*y3+(k1.b-.5)*.5, 0., 1.); vec3 alb = mix(vec3(.545,.252,.110), vec3(.690,.392,.216), ton); alb *= .90+.34*(k2.b-.5)*y2+.10*(k1.b-.5)*2.*y1+.05;
  if (kaya > .01){ vec3 t = texture2D(tA, p/2.1).rgb; t *= t*4.; float l = dot(t, vec3(.33)); vec3 kr = ${zh(xo.ust)}*1.18*mix(vec3(l), t, .8); float h = l*.0045; vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 g = vec2(dFdx(h), dFdy(h)); float det = dx.x*dy.z-dx.z*dy.x; vec2 eg = abs(det) > 1e-9 ? vec2(g.x*dy.z-g.y*dx.z, -g.x*dy.x+g.y*dx.x)/det : vec2(0.); eg = clamp(eg, -.45, .45)*smoothstep(6., 1.5, r); float kx = kaya*(1.-.55*smoothstep(.42, .75, k3.b+.25*(k1.b-.5))); alb = mix(alb, kr, kx); e = mix(e, s*.8+eg, kx); }
  vec3 n = normalize(vec3(-e.x, 1., -e.y)); float nl = dot(n, SUN), nv = max(dot(n, V), .05), cs = carShade(p); vec3 c = vec3(0.);
  if (nl > 0.){ float q = dot(SUN, V)-nl*nv, t = q > 0. ? 1./max(nl, nv) : 1.; c = GUN*nl*(.80+.34*q*t)*gun*golgeArac(vP+vec3(0., .004, 0.)); }       // p\xFCr\xFCzl\xFC y\xFCzey (Oren\u2013Nayar): g\xFCne\u015F arkandayken kum parlar, kar\u015F\u0131ndayken yat\u0131\u015F\u0131r
  // tek tek parlayan taneler
  if (r < 4. && nl > 0. && kaya < .5){ vec2 i = floor(p*620.); float q = h12(i); if (q > .994){ vec3 tn = normalize(vec3(h12(i+3.1)-.5, .55, h12(i+7.7)-.5)); c += GUN*gun*2.2*pow(max(dot(normalize(SUN+V), tn), 0.), 90.)*smoothstep(4., 1., r); } }
  vec3 ort = amb(n)*ao*cs+vec3(.34,.17,.08)*(1.-ao)*.55*gun; c = alb*(c+ort);
  // ufka do\u011Fru kum, foto\u011Fraftaki yere kar\u0131\u015F\u0131r
  float az = atan(p.x, -p.y)/6.2831853; az = fract(az)*64.; int i0 = int(az)%64, i1 = (i0+1)%64; vec3 uk = ters(mix(uKum[i0], uKum[i1], fract(az))*(.93+.14*(k3.b-.5)+.10*(z.b-.5))); c = mix(c, uk*(.80+.35*smoothstep(0., .8, nl)), smoothstep(45., 260., r)*.92);
  gl_FragColor = vec4(c, 1.);
}`}),h=new Lt(o,u);return h.frustumCulled=!1,h.renderOrder=10,h.userData.yon=(d,f,p)=>{c.uYon.value.set(d.x-f*.25,d.z-p*.25,f,p)},h}var zh=i=>`vec3(${i.map(Is).join(",")})`,_v=`uniform sampler2D tA, tY; varying vec3 vP, vN; varying vec4 vE; varying vec3 vQ;
void main(){ vec3 n = normalize(vN), a = abs(n); float r = length(cameraPosition-vP); vec3 q = vQ; float us = smoothstep(.55, .85, n.y+.10*(texture2D(tA, q.xz/7.).g-.5)); vec2 y = a.x > a.z ? vec2(q.z, -q.y) : vec2(q.x, -q.y); float kx = smoothstep(.45, .55, a.x/(a.x+a.z+1e-4));
  vec3 s1 = texture2D(tY, vec2(q.z, -q.y)/2.9).rgb, s2 = texture2D(tY, vec2(q.x, -q.y)/2.9+.43).rgb, t2 = texture2D(tA, q.xz/2.3).rgb, s = mix(s2, s1, kx), b3 = texture2D(tA, vec2(q.x+q.z, q.y*1.6)/9.).rgb; s *= s*4.; t2 *= t2*4.; float ls = dot(s, vec3(.33)), lt = dot(t2, vec3(.33));
  // alt katmanlar koyu k\u0131z\u0131l, \xFCstler a\xE7\u0131k; yatay ku\u015Faklar
  float kat = sin(q.y*5.3+1.2*sin(q.x*.31+q.z*.27))*.5+.5, k2 = sin(q.y*13.+2.*sin(q.x*.7)+q.z*.4)*.5+.5; vec3 yan = mix(${zh(xo.yan)}*.80, ${zh(xo.ust)}*1.05, clamp(.62-.16*q.y+.34*(kat-.5)+.22*(k2-.5)+.5*(b3.g-.5), 0., 1.));
  vec3 alb = mix(yan*mix(vec3(ls), s, .35), ${zh(xo.ust)}*1.12*mix(vec3(lt), t2, .8), us); float l = mix(ls, lt, us); alb *= .92+vE.z*.16;
  { float h = l*.016*smoothstep(14., 3., r); vec3 dx = dFdx(vP), dy = dFdy(vP), r1 = cross(dy, n), r2 = cross(n, dx); float D = dot(dx, r1); n = normalize(abs(D)*n-sign(D)*(dFdx(h)*r1+dFdy(h)*r2)); }
  float nl = max(dot(n, SUN), 0.), ao = vE.y; vec3 c = GUN*nl*vE.x, ort = amb(n)*ao+vec3(.30,.165,.09)*(1.-n.y*.5)*ao*.35+vec3(.20,.10,.05)*(1.-ao)*.5;
  // dipte r\xFCzg\xE2r\u0131n y\u0131\u011Fd\u0131\u011F\u0131 kum
  float kum = smoothstep(.16, .0, vP.y-vE.w)*smoothstep(.35, .8, normalize(vN).y)+smoothstep(.93, .985, normalize(vN).y)*smoothstep(.35, .6, b3.r)*.55; alb = mix(alb, vec3(.64,.36,.19), clamp(kum, 0., 1.)*.85); gl_FragColor = vec4(haze(alb*(c+ort), r), 1.); }`;function DS(i,t){let e=new Ye,n={...oe,tA:{value:t.ust},tY:{value:t.yan}},s=new Nt({uniforms:n,vertexShader:Fh+"attribute vec2 nr; attribute vec2 ek; varying vec3 vP, vN, vQ; varying vec4 vE; void main(){ vP = vQ = position; vN = okt(nr); vE = vec4(ek, .5, 0.); gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:$t+_v});for(let l in i.H)if(i.H[l].f&&!/^(tas|kesek)\d/.test(l)){let c=Nh(i,l);c.computeBoundingSphere(),e.add(new Lt(c,s))}let r=ii(i,"taslar"),a=i.H.taslar.s,o=new Nt({uniforms:n,vertexShader:Fh+"attribute vec2 nr; attribute vec2 ek; attribute vec4 iA, iB; varying vec3 vP, vN, vQ; varying vec4 vE; void main(){ float c = cos(iA.w), s = sin(iA.w); vec3 p = position*iB.x*vec3(1., iB.y, 1.), n = okt(nr); n.y /= iB.y; n = normalize(n); vec3 w = vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c); vP = w+iA.xyz; vN = vec3(n.x*c+n.z*s, n.y, -n.x*s+n.z*c); vQ = w*1.3+iA.xyz*3.1; vE = vec4(iB.z, ek.y, iB.w, iA.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }",fragmentShader:$t+_v});for(let l=0;l<3;l++){let c=[],u=[];for(let p=0;p<a;p++){let v=r.subarray(p*8,p*8+8);Math.round(v[5]/5e3)===l&&(c.push(v[0]/500,v[1]/500,v[2]/500,v[3]/5e3),u.push(v[4]/5e3,v[6]/5e3,v[7]/5e3,p*.37%1))}let h=Nh(i,"tas"+l),d=new mn;d.index=h.index;for(let p in h.attributes)d.setAttribute(p,h.attributes[p]);d.setAttribute("iA",new Be(new Float32Array(c),4)),d.setAttribute("iB",new Be(new Float32Array(u),4)),d.instanceCount=c.length/4;let f=new Lt(d,o);f.frustumCulled=!1,e.add(f)}return e}function kS(i,t,e){let n=ii(i,"kesekler"),s=i.H.kesekler.s,r=e?7:13,a=new Nt({uniforms:{...oe,tK:{value:t.kum}},vertexShader:Fh+"attribute vec2 nr; attribute vec2 ek; attribute vec4 iA, iB; varying vec3 vP, vN; varying vec4 vE; void main(){ float c = cos(iA.w), s = sin(iA.w); vec3 b = vec3(1.+.34*sin(iA.w*7.), .80+.24*sin(iA.w*13.), 1.-.20*sin(iA.w*5.)), p = position*iB.x*b, n = normalize(okt(nr)/b); vP = vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c)+iA.xyz; vN = vec3(n.x*c+n.z*s, n.y, -n.x*s+n.z*c); vE = vec4(iB.y, ek.y, iB.z, 0.); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }",fragmentShader:$t+"uniform sampler2D tK; varying vec3 vP, vN; varying vec4 vE; void main(){ vec3 n = normalize(vN), fn = cross(dFdx(vP), dFdy(vP)); fn = normalize(dot(fn, n) < 0. ? -fn : fn); vec3 k = texture2D(tK, (vP.xz+vP.y*vec2(.7, -.6))*3.1).rgb-.5, k2 = texture2D(tK, (vP.zx-vP.y*vec2(.8, .5))*9.7).rgb-.5; n = normalize(mix(n, fn, .40)+vec3(k.r, k.b*.5, k.g)*1.5+vec3(k2.r, 0., k2.g)*.9); vec3 alb = vec3(.475,.226,.104)*vE.z*(1.+k.b*.9+k2.b*.6); float nl = max(dot(n, SUN), 0.); vec3 c = GUN*nl*vE.x*golgeArac(vP)+amb(n)*vE.y; gl_FragColor = vec4(haze(alb*c*mix(.55, 1., vE.y), length(cameraPosition-vP)), 1.); }"}),o=[0,1,2].map(f=>new da(Nh(i,"kesek"+f),a,e?500:1700)),l=new Ye,c=new Map;o.forEach(f=>l.add(f.o));for(let f=0;f<s;f++){let p=(Math.floor(n[f*8]/500/4)+64)*256+Math.floor(n[f*8+2]/500/4)+64;c.has(p)||c.set(p,[]),c.get(p).push(f)}let u=1e9,h=1e9,d=0;return l.userData.yenile=(f,p,v)=>{if(!(Math.hypot(f.x-u,f.z-h)<.8&&p*Math.sin(d)+v*Math.cos(d)>.97)){u=f.x,h=f.z,d=Math.atan2(p,v),o.forEach(m=>m.bas());for(let m=Math.floor((u-r)/4);m<=(u+r)/4;m++)for(let g=Math.floor((h-r)/4);g<=(h+r)/4;g++){let _=c.get((m+64)*256+g+64);if(_)for(let b of _){let x=b*8,M=n[x]/500,S=n[x+2]/500,y=M-u,E=S-h,w=y*y+E*E,T=n[x+4]/5e3;w>r*r||T*260<Math.sqrt(w)||y*p+E*v<-1.2||o[Math.round(n[x+5]/5e3)].ekle([M,n[x+1]/500,S,n[x+3]/5e3],[T,n[x+7]/5e3,n[x+6]/5e3,0])}}o.forEach(m=>m.bit())}},l}function LS(i,t,e){let n=new Nt({uniforms:{...oe,uPx:{value:1}},side:ae,transparent:!1,alphaToCoverage:!0,vertexShader:`attribute vec3 p1; attribute vec4 w; attribute vec4 iA, iB; uniform float uPx; varying vec3 vP; varying vec4 vE; varying float vO;
    void main(){ float c = cos(iA.w), s = sin(iA.w); mat3 R = mat3(c, 0., -s, 0., 1., 0., s, 0., c); vec3 a = R*(position*iB.x)+iA.xyz, b = R*(p1*iB.x)+iA.xyz, m = mix(a, b, w.x), ax = normalize(b-a), V = normalize(cameraPosition-m), yan = normalize(cross(ax, V)); float u = length(cameraPosition-m), kal = mix(w.z, abs(w.w), w.x)*iB.x*.0005, px = u*uPx, k = max(kal, px*.55); vO = clamp(kal/k, 0., 1.); vP = m+yan*w.y*k; float ton = step(0., w.w); vE = vec4(iB.y, .45+.55*smoothstep(.0, .5, (m.y-iA.y)/iB.x), fract(w.w*7.31+w.z*3.7), iB.z); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`,fragmentShader:$t+"varying vec3 vP; varying vec4 vE; varying float vO; void main(){ vec3 alb = mix(vec3(.50,.385,.255), vec3(.36,.335,.20), smoothstep(.25, .9, vE.w*.6+vE.z*.6))*(.75+.5*vE.z); vec3 V = normalize(cameraPosition-vP); float arka = pow(max(dot(-V, SUN), 0.), 3.); vec3 c = GUN*(.34+.55*arka)*vE.x*vE.y+(AMB_UP*.5+AMB_SD*.6)*vE.y; gl_FragColor = vec4(haze(alb*c, length(cameraPosition-vP)), vO); }"}),s=(S,y,E)=>{let w=ii(i,S),T=i.H[S].s,R=Math.floor(T*y),P=new Float32Array(R*12),A=new Float32Array(R*12),D=new Float32Array(R*16),B=new Uint32Array(R*6),U=new pe;for(let k=0;k<R;k++){let N=F=>w[F*T+k];for(let F=0;F<4;F++){for(let W=0;W<3;W++)P[k*12+F*3+W]=N(W)/2e4,A[k*12+F*3+W]=N(3+W)/2e4;let H=F>>1,Y=F&1?1:-1;D.set([H,Y,N(6)/1e3*E+1e-4,N(7)/1e3*E+1e-4],k*16+F*4)}B.set([k*4,k*4+1,k*4+2,k*4+2,k*4+1,k*4+3],k*6)}return U.setAttribute("position",new kt(P,3)),U.setAttribute("p1",new kt(A,3)),U.setAttribute("w",new kt(D,4)),U.setIndex(new kt(B,1)),U},r=new Ye,a=[0,1,2,3],o=a.map(S=>new da(s("cali"+S,t?.42:1,t?1.5:1),n,40)),l=a.map(S=>new da(s("cali"+S,t?.1:.22,2.1),n,60)),c=a.map(S=>new da(s("cali"+S,t?.022:.045,4.6),n,260));[...o,...l,...c].forEach(S=>r.add(S.o));let u=[],h=ii(i,"calilar"),d=i.H.calilar.s;for(let S=0;S<d;S++){let y=h.subarray(S*8,S*8+8);u.push({x:y[0]/500,y:y[1]/500,z:y[2]/500,a:y[3]/5e3,b:y[4]/5e3,k:Math.round(y[5]/5e3),t:y[6]/5e3,g:y[7]/5e3})}let f=Fi(91),p=is.x0+Sp/2,v=is.z0+Ep/2,m=(S,y)=>.55*Math.sin(S*.061+1.3)*Math.sin(y*.053+.4)+.3*Math.sin(S*.13-y*.09)+.16*Math.sin(S*.21+y*.27+2);for(let S=0;S<(t?260:720);S++){let y=f()*6.283,E=36+190*f()**1.5,w=p+Math.cos(y)*E,T=v+Math.sin(y)*E*1.15;Math.abs(w-p)<Sp/2+3&&Math.abs(T-v)<Ep/2+3||u.push({x:w,y:m(w,T)-.03,z:T,a:f()*6.28,b:.8+.9*f(),k:Math.floor(f()*4),t:f(),g:1,u:1})}let g=1e9,_=1e9,b=0,x=t?7:11,M=t?20:32;return r.userData.yenile=(S,y,E)=>{if(!(Math.hypot(S.x-g,S.z-_)<.7&&y*Math.sin(b)+E*Math.cos(b)>.97)){g=S.x,_=S.z,b=Math.atan2(y,E);for(let w of[...o,...l,...c])w.bas();for(let w of u){let T=w.x-g,R=w.z-_,P=Math.hypot(T,R),A=T*y+R*E;A<-1.5||P>6&&A<P*.28||(P<x?o:P<M?l:c)[w.k].ekle([w.x,w.y,w.z,w.a],[w.b,w.g,w.t,0])}for(let w of[...o,...l,...c])w.bit()}},r.userData.px=S=>{n.uniforms.uPx.value=S},r.userData.mat=n,r}async function US(i){let t=i?"-h":"",[e,n,s,r,a,o,l,c,u]=await Promise.all([Te("col/ufuk"+t+".webp",{clamp:!0,aniso:2}),Te("col/kum.webp",{aniso:8}),Te("col/kaya-ust.webp",{aniso:8}),Te("col/kaya-yan.webp",{aniso:4}),Te("col/zemin.webp",{clamp:!0,clampS:!0}),Ln("zemin_y.bin"),Ln("surus_y.bin"),Ln("tur.bin"),Ln("cisim.bin")]);return bo(o,l,c),{ufuk:e,kum:n,ust:s,yan:r,zem:a,Z:So(u)}}function NS(i,t,e){let[n,s]=i.doku||(i.doku=Eo());oe.uYuk.value=n,oe.uZem.value=i.zemRT?i.zemRT.texture:i.zem,oe.uZemK.value.set(is.x0,is.z0,1/Sp,1/Ep);let r={egim:s,kum:i.kum,ust:i.ust,yan:i.yan,arac:{uGolge:t.uGolge,uCarA:t.uCarA,uCarB:t.uCarB,uCars:t.uCars}},a=PS(i.ufuk),o=IS(r,e),l=DS(i.Z,r),c=kS(i.Z,r,e),u=LS(i.Z,e),h=new Lt(new Ks(ma,48).rotateX(-Math.PI/2),new Nt({uniforms:{...oe},vertexShader:"varying vec3 vP; void main(){ vP = (modelMatrix*vec4(position, 1.)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }",fragmentShader:$t+"varying vec3 vP; void main(){ gl_FragColor = vec4(vec3(.64,.345,.18)*(GUN*SUN.y*golgeSabit(vP)+AMB_UP), 1.); }"}));return h.visible=!1,{parcalar:[a,o,l,c,u,h],kup(d,f){h.visible=d,o.visible=!d,d&&(h.position.set(f.x,f.y-.45,f.z),u.userData.yenile(f,0,1))},kare(d,f,p,v){o.userData.yon(d.position,f,p),c.userData.yenile(d.position,f,p),u.userData.yenile(d.position,f,p),u.userData.px(2*Math.tan(d.fov*Math.PI/360)/v)}}}var Tp={};Wr(Tp,{LIN:()=>wi,direkGolgesi:()=>wo,kur:()=>XS,makeGovde:()=>Bh,yolDoku:()=>Oh,yukle:()=>qS});var To=i=>{let t=String(+(+i).toFixed(5));return/[.e]/.test(t)?t:t+"."},Mv=120,FS=Ht.nx*Ht.h,zS=Ht.nz*Ht.h,wi=`vec3 lin(vec3 c){ return mix(c/12.92, pow((c+.055)/1.055, vec3(2.4)), step(.04045, c)); }
`;function BS(i){let t=new Nt({side:dn,depthWrite:!1,uniforms:{...oe,tU:{value:i}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }",fragmentShader:$t+wi+"uniform sampler2D tU; varying vec3 vD; void main(){ vec3 d = normalize(vD); float e = degrees(asin(clamp(d.y, -1., 1.))), u = atan(d.x, -d.z)/6.2831853+.113, v = clamp((72.-e)/64., .004, .996); vec2 q = vec2(u, v); float w2 = fract(u); vec2 dx = vec2(dFdx(u), dFdx(v)), dy = vec2(dFdy(u), dFdy(v)); dx.x = abs(dx.x) > .5 ? dFdx(w2) : dx.x; dy.x = abs(dy.x) > .5 ? dFdy(w2) : dy.x; vec3 c = ters(lin(textureGrad(tU, q, dx, dy).rgb))*1.05; gl_FragColor = vec4(mix(c, vec3(.34,.43,.27), .14), 1.); }"}),e=new Lt(new Ji(100,48,32),t);return e.frustumCulled=!1,e.renderOrder=50,e}function OS(i,t){let e=new Ye,n=new Nt({side:ae,uniforms:{...oe,tF:{value:t}},vertexShader:"varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:$t+wi+"uniform sampler2D tF; varying vec2 vU; varying vec3 vP; void main(){ vec3 c = ters(lin(texture2D(tF, vU).rgb)); float k = h12(floor(vU*vec2(820., 205.))); if (vU.y < .10 && k > vU.y*10.+.12) discard; c *= .78+.5*textureLod(uLeke, lekeK(vP), 4.).r; gl_FragColor = vec4(haze(c*mix(.55, 1., smoothstep(0., 1.6, vP.y)), length(cameraPosition-vP)+10.), 1.); }"});for(let s of["duvar_dis","duvar_ic"]){let r=ii(i,s),a=i.H[s].s,o=i.H[s].boy,l=Math.max(1,Math.round(o/36)),c=[],u=[],h=[];for(let p=0;p<a;p++){let v=r[p*2]/500,m=r[p*2+1]/500,g=p/(a-1)*l;c.push(v,-.8,m,v,9.6,m),u.push(g,1,g,0),p<a-1&&h.push(p*2,p*2+1,p*2+2,p*2+2,p*2+1,p*2+3)}let d=new pe;d.setAttribute("position",new fe(c,3)),d.setAttribute("uv",new fe(u,2)),d.setIndex(h);let f=new Lt(d,n);f.frustumCulled=!1,f.renderOrder=30,e.add(f)}return e}function HS(i,t,e){let n=ii(i,"bitki"),s=i.H.bitki.s,r=i.H.bitki.ad,a=5,o=5,l=[],c=[];for(let M=0;M<=o;M++)for(let S=0;S<=a;S++)l.push(S/a-.5,M/o,0);for(let M=0;M<o;M++)for(let S=0;S<a;S++){let y=M*(a+1)+S;c.push(y,y+1,y+a+1,y+1,y+a+2,y+a+1)}let u=[];for(let M=0;M<s;M++){let S=n.subarray(M*10,M*10+10),y=r[S[6]],E=S[9];e&&(E===1||E===3||E===5)&&M%2||u.push({x:S[0]/500,y:S[1]/500,z:S[2]/500,a:S[3]/5e3,w:S[4]/1500,h:S[5]/1500,p:S[7]/5e3,c:S[8],kat:E,u:y.u,s:M*.6180339%1,r:0})}let h=new mn;h.setAttribute("position",new fe(l,3)),h.setIndex(c);let d=u.length,f=["iA","iB","iC","iD"].map(M=>{let S=new Be(new Float32Array(d*4),4);return S.setUsage(qn),h.setAttribute(M,S),S}),p=new Nt({side:ae,alphaToCoverage:!0,uniforms:{...oe,tB:{value:t},uT:{value:0}},vertexShader:`attribute vec4 iA, iB, iC, iD; uniform float uT; varying vec2 vU; varying vec3 vP; varying vec4 vE;
    void main(){ float x = position.x, y = position.y, s = iD.y*6.283; vec2 kn = cameraPosition.xz-iA.xz; float kr = length(kn), hd = atan(kn.x, kn.y)-iA.w; hd -= 3.14159265*floor(hd/3.14159265+.5); float ya = iA.w+hd*.92*smoothstep(.5, 3., kr)*(1.-step(6.5, iD.x)); vec3 n = vec3(sin(ya), 0., cos(ya)), r = vec3(n.z, 0., -n.x); float w = iB.x, h = iB.y, as = step(5.5, iD.x);
      float b = w*((.25-x*x)*.50+.055*sin(x*7.+s)+.05*sin(y*6.+s*1.7))*mix(1., .35, step(6.5, iD.x)), sal = .010*h*mix(y*y, (1.-y)*(1.-y), as)*sin(uT*1.15+s+x*2.); vec3 p = iA.xyz+r*(x*w+sal)+vec3(0., y*h, 0.)+n*(b+h*.10*y*y*(1.-as)); vP = p; vU = vec2(iC.x+iC.z*(iB.w > .5 ? .5-x : .5+x), iC.y+iC.w*(1.-y)); vE = vec4(iB.z, y, iD.x, iD.z); gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:$t+wi+`uniform sampler2D tB; varying vec2 vU; varying vec3 vP; varying vec4 vE;
    void main(){ vec4 t = texture2D(tB, vU, -.35); vec2 dx = dFdx(vU)*4096., dy = dFdy(vU)*4096.; float lod = .5*log2(max(dot(dx, dx), dot(dy, dy))+1e-6), esik = mix(.50, .26, clamp(lod*.28, 0., 1.)), a = (t.a-esik)/max(fwidth(t.a), .10)+.5, r = length(cameraPosition-vP); a *= smoothstep(.30, .85, r); if (a < .04) discard;
      vec3 V = (cameraPosition-vP)/r, c = ters(lin(t.rgb))*vE.x; float yer = vP.y-vE.w, al = step(vE.z, 5.5), L = textureLod(uLeke, lekeK(vP), 2.2).r, L2 = textureLod(uLeke, lekeK(vP), 5.).r;
      c *= mix(1., mix(.34, 1., smoothstep(.0, .75, yer)), al)*(.60+.40*L2+.95*L*mix(.55, 1., al)); float ar = max(dot(-V, SUN), 0.); c *= 1.+vec3(.70,.62,.20)*pow(ar, 4.)*mix(.5, 1., smoothstep(1., 3.5, yer)); c = c*(.93+.07*golgeArac(vP)); gl_FragColor = vec4(haze(c, r), clamp(a, 0., 1.)); }`}),v=new Lt(h,p);v.frustumCulled=!1,v.renderOrder=12;for(let M of u)M.g=M.kat<6?Rr(M.x,M.z):M.y-3;let m=1e9,g=1e9,_=0,b=e?38:60,x=[];return v.userData.yenile=(M,S,y,E)=>{if(!E&&Math.hypot(M.x-m,M.z-g)<.45&&S*Math.sin(_)+y*Math.cos(_)>.985)return;m=M.x,g=M.z,_=Math.atan2(S,y),x.length=0;for(let T of u){let R=T.x-m,P=T.z-g,A=Math.hypot(R,P),D=R*S+P*y,B=T.w*.6+.8;A>b||!E&&(D<-B||A>B*1.5&&D<A*.42-B)||(T.r=A,x.push(T))}x.sort((T,R)=>T.r-R.r);let w=0;for(let T of x)f[0].array.set([T.x,T.y,T.z,T.a],w),f[1].array.set([T.w,T.h,T.p,T.c],w),f[2].array.set(T.u,w),f[3].array.set([T.kat,T.s,T.g,0],w),w+=4;h.instanceCount=x.length;for(let T of f)T.clearUpdateRanges(),T.addUpdateRange(0,Math.max(4,w)),T.needsUpdate=!0},v.userData.m=p,v.userData.say=()=>h.instanceCount,v}function Bh(i,t,e){let n=ii(i,"govde"),s=i.H.govde.s,r=e?7:11,a=7,o=[],l=[];for(let v=0;v<=a;v++)for(let m=0;m<=r;m++)o.push(m/r,(v/a)**1.6,0);for(let v=0;v<a;v++)for(let m=0;m<r;m++){let g=v*(r+1)+m;l.push(g,g+r+1,g+1,g+1,g+r+1,g+r+2)}let c=new mn,u=[],h=[],d=[];for(let v=0;v<s;v++){let m=n.subarray(v*10,v*10+10);u.push(m[0]/500,m[1]/500,m[2]/500,m[3]/2e4),h.push(m[4]/1500,m[5]/5e3,m[6]/5e3,m[7]/5e3),d.push(m[8],m[9]/5e3)}c.setAttribute("position",new fe(o,3)),c.setAttribute("iA",new Be(new Float32Array(u),4)),c.setAttribute("iB",new Be(new Float32Array(h),4)),c.setAttribute("iC",new Be(new Float32Array(d),2)),c.setIndex(l),c.instanceCount=s;let f=new Nt({uniforms:{...oe,tG:{value:t}},vertexShader:"attribute vec4 iA, iB; attribute vec2 iC; varying vec3 vP, vN; varying vec4 vU; void main(){ float a = position.x*6.2831853+iB.y, t = position.y, y = t*iB.x, r = iA.w*(1.-.40*t)*(1.+.55*exp(-y*3.4))*(1.+.05*sin(a*3.+iB.y*5.)); vec3 n = vec3(cos(a), 0., sin(a)), p = iA.xyz+vec3(iB.z*y+.05*sin(y*.7+iB.y)*iA.w*6., y, iB.w*y+.05*cos(y*.6+iB.y*2.)*iA.w*6.)+n*r; vP = p; vN = n; vU = vec4(position.x, y/(iA.w*12.)+iB.y, iC); gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }",fragmentShader:$t+wi+Cr+`uniform sampler2D tG; varying vec3 vP, vN; varying vec4 vU; void main(){ vec3 n = normalize(vN), V = cameraPosition-vP; float r = length(V); V /= r; float u = abs(fract(vU.x*2.)*2.-1.)*.90+.05, k = floor(vU.z+.5); vec2 q = vec2((k+u)*.25, vU.y), dx = dFdx(vec2(vU.x*.9, vU.y)), dy = dFdy(vec2(vU.x*.9, vU.y)); vec3 t = lin(textureGrad(tG, q, dx, dy).rgb); float l = dot(t, vec3(.3,.59,.11)); { float h = l*.030*smoothstep(7., 1.5, r); vec3 ax = dFdx(vP), ay = dFdy(vP), r1 = cross(ay, n), r2 = cross(n, ax); float D = dot(ax, r1); n = normalize(abs(D)*n-sign(D)*(dFdx(h)*r1+dFdy(h)*r2)); }
      float yer = vP.y-yerY(vP.xz), ao = mix(.35, 1., smoothstep(0., .9, yer)); t = mix(t, t*vec3(.55,.78,.38), smoothstep(.9, .1, yer)*.55); vec3 c = t*(gunes(vP, n)+amb(n)*ao*1.15)*vU.w; gl_FragColor = vec4(haze(c, r), 1.); }`}),p=new Lt(c,f);return p.frustumCulled=!1,p.renderOrder=5,p}function Oh(){let t=Ht.nx/8,e=Ht.nz/8,n=new Uint16Array(t*e*4),s=Zs.toHalfFloat,r=25;for(let o=0;o<e;o++)for(let l=0;l<t;l++){let c=ts(Ht.x0+(l+.5)*Ht.h*8,Ht.z0+(o+.5)*Ht.h*8),u=c.s/qe*r*2*Math.PI,h=De(c.s,tr.sm),d=(o*t+l)*4;n[d]=s(js(c.d,-20,20)),n[d+1]=s(Math.cos(u)),n[d+2]=s(Math.sin(u)),n[d+3]=s(js(h,-30,30))}let a=new wn(n,t,e,Fn,on);return a.minFilter=a.magFilter=Re,a.needsUpdate=!0,a}function GS(i,t){let e=t?130:210,n=t?130:220,s=new Float32Array((e+1)*(n+1)*3),r=new Uint32Array(e*n*6),a=0;for(let d=0;d<=e;d++)for(let f=0;f<=n;f++)s[a++]=f/n*2-1,s[a++]=d/e,s[a++]=0;a=0;for(let d=0;d<e;d++)for(let f=0;f<n;f++){let p=d*(n+1)+f;r[a++]=p,r[a++]=p+n+1,r[a++]=p+1,r[a++]=p+1,r[a++]=p+n+1,r[a++]=p+n+2}let o=new pe;o.setAttribute("position",new kt(s,3)),o.setIndex(new kt(r,1));let l=Math.log(Mv/.1),c={...oe,tN:{value:i.egim},tR:{value:i.yolk},tY:{value:i.yol},tC:{value:i.cakil},tD:{value:i.dokuntu},tS:{value:i.set},tM:{value:i.madde},uYon:{value:new re(0,0,0,1)},...i.arac},u=new Nt({uniforms:c,side:ae,vertexShader:$t+`uniform vec4 uYon; varying vec3 vP; void main(){ float r = .10*exp(position.y*${To(l)}), a = position.x*abs(position.x)*.35+position.x*1.13; vec2 d = uYon.zw*cos(a)+vec2(-uYon.w, uYon.z)*sin(a), p = uYon.xy+d*r, u = (p-uZemK.xy)*uZemK.zw; float l = log2(max(r*${To(l/e)}/${To(Ht.h)}, 1.)), h = textureLod(uYuk, clamp(u, 0., 1.), l).r; vP = vec3(p.x, h, p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`,fragmentShader:$t+wi+Cr+`uniform sampler2D tN, tR, tY, tC, tD, tS, tM; varying vec3 vP;
float vn(vec2 p){ vec2 i = floor(p), g = p-i; g *= g*(3.-2.*g); return mix(mix(h12(i), h12(i+vec2(1., 0.)), g.x), mix(h12(i+vec2(0., 1.)), h12(i+1.), g.x), g.y); }
void main(){ vec2 p = vP.xz, u = clamp((p-uZemK.xy)*uZemK.zw, .001, .999); float r = length(cameraPosition-vP); vec3 V = (cameraPosition-vP)/r, z = vec3(texture2D(uZem, u).rg, texture2D(tM, u).r); vec2 s = (texture2D(tN, u).rg-.5)*${To(2*pa)}; vec4 q = texture2D(tR, u);
  float d = q.x, v = atan(q.z, q.y)/6.2831853, v2 = fract(v), y1 = smoothstep(14., 2.5, r), y2 = smoothstep(4.5, 1., r); vec2 gx = vec2(dFdx(d)/6.2, abs(dFdx(v)) < abs(dFdx(v2)) ? dFdx(v) : dFdx(v2)), gy = vec2(dFdy(d)/6.2, abs(dFdy(v)) < abs(dFdy(v2)) ? dFdy(v) : dFdy(v2));
  vec4 k1 = texture2D(tC, p/1.2), k2 = texture2D(tC, mat2(.829,.559,-.559,.829)*p/1.03+.37); float gur = (vn(p*.9)*.6+vn(p*2.7+7.)*.4-.5)*.9;
  vec4 yt = textureGrad(tY, vec2(clamp(.525+(d+gur*.35)/6.2, .075, .985), -v), gx, gy); vec3 yol = lin(yt.rgb), yo = vec3(.235,.145,.108); yol = vec3(.255,.136,.097)*pow(yol/yo, vec3(1.45))*(1.02+.45*gur); float cak = yt.a*mix(.55, 1., smoothstep(-.2, .3, gur));
  vec3 dok = lin(texture2D(tD, mat2(.94,.342,-.342,.94)*p/2.1).rgb), dok2 = lin(texture2D(tD, mat2(.17,.985,-.985,.17)*p/3.3+.4).rgb); dok = mix(dok, dok2, smoothstep(-.15, .25, gur))*(.95+.4*gur); vec3 st = lin(textureGrad(tS, vec2(v*11., abs(d)*.62+vP.y*.5), vec2(gx.y*11., gx.x*3.8), vec2(gy.y*11., gy.x*3.8)).rgb); st = mix(st, lin(texture2D(tS, mat2(.6,.8,-.8,.6)*p/vec2(.9, 1.6)).rgb), .5); st = mix(st, dok*vec3(2.1,1.28,.98), .62);
  // z.b: 0 ta\u015F, .12-.42 kaz\u0131nm\u0131\u015F set, .52 yol, 1 d\xF6k\xFCnt\xFC
  float ta = smoothstep(.08, .03, z.b), se = smoothstep(.08, .13, z.b)*smoothstep(.50, .40, z.b), or_ = smoothstep(.60, .86, z.b+gur*.12), ld = dot(dok, vec3(.33)); or_ = max(or_, smoothstep(2.35, 3.1, abs(d))*smoothstep(.20, .33, ld)*.85*step(.5, z.b)); vec3 alb = mix(mix(yol, dok, or_), st, se); vec2 e = s;
  float da = abs(d+gur*.5), sik = clamp(.16+.20*cak+.62*max(smoothstep(.50, .12, da), smoothstep(1.35, 1.75, da)*smoothstep(2.75, 2.35, da))+gur*.45, .05, 1.), g1 = k1.a < .04 ? 1. : smoothstep(.0, .05, sik-k1.a), g2 = k2.a < .04 ? 1. : smoothstep(.0, .05, sik*.8-k2.a), c1 = mix(1., pow(k1.b, 1.25)/.36, g1), c2 = mix(1., pow(k2.b, 1.25)/.36, g2), ic = (1.-or_)*(1.-se*.6), ta2 = step(.04, k2.a)*g2; alb *= mix(1., mix(c1, c2, ta2), y1*ic*.9); alb = mix(alb, vec3(dot(alb, vec3(.3,.5,.2)))*vec3(1.08,1.,.95), ic*y1*.45*max(step(.04, k1.a)*g1, ta2)); e += mix((k1.rg-.5)*g1, mat2(.829,-.559,.559,.829)*(k2.rg-.5)*g2, ta2)*3.6*y1*ic; if (max(or_, se) > .02 && r < 7.){ mat2 Md = mat2(.94,.342,-.342,.94); float lo = clamp(log2(r*.9)+.6, .5, 5.), ad = .006*max(1., r*.5); vec3 le = vec3(.33); float h0 = dot(textureLod(tD, Md*p/2.1, lo).rgb, le), h1 = dot(textureLod(tD, Md*(p+vec2(ad, 0.))/2.1, lo).rgb, le), h2 = dot(textureLod(tD, Md*(p+vec2(0., ad))/2.1, lo).rgb, le); e += clamp(vec2(h1-h0, h2-h0)/ad*.020, -.9, .9)*max(or_, se)*smoothstep(7., 2., r); }
  // ta\u015Flar: koyu bazalt, \xFCst\xFCnde liken ve ince kum
  if (ta > .01){ float gk = vn(p*7.)*.38+vn(p*19.)*.28+vn(p*53.)*.20+vn(p*131.)*.14*y2; vec3 kr = mix(vec3(.072,.068,.066), vec3(.225,.215,.18), smoothstep(.34, .70, gk+gur*.25)); kr *= .75+.5*vn(p*240.)*y2+.25*(1.-y2); alb = mix(alb, kr, ta); vec2 ge = vec2(vn(p*34.+vec2(.3,0.))-vn(p*34.-vec2(.3,0.)), vn(p*34.+vec2(0.,.3))-vn(p*34.-vec2(0.,.3))); e = mix(e, s+ge*.55*y2, ta); }
  float su = ${To(Cn)}, isl = smoothstep(.050, -.01, vP.y-su)*smoothstep(12., 9., abs(q.w)); alb *= mix(1., .42, isl); vec3 n = normalize(vec3(-e.x, 1., -e.y)); float nl = max(dot(n, SUN), 0.), cs = carShade(p), L = texture2D(uLeke, lekeK(vP), -.5).r*z.r;
  vec3 c = alb*(GUN*nl*L*golgeArac(vP+vec3(0., .004, 0.))+amb(n)*z.g*cs+vec3(.30,.20,.11)*(.35+textureLod(uLeke, lekeK(vP), 5.5).r)*(1.-n.y*.6)*z.g); if (isl > .01){ vec3 H = normalize(SUN+V); float F = .02+.98*pow(1.-max(dot(n, V), 0.), 5.); c += isl*(F*vec3(.24,.30,.19)*.38+GUN*L*pow(max(dot(n, H), 0.), 90.)*.6); }
  gl_FragColor = vec4(haze(c, r), 1.); }`}),h=new Lt(o,u);return h.frustumCulled=!1,h.renderOrder=10,h.userData.yon=(d,f,p)=>{c.uYon.value.set(d.x-f*.25,d.z-p*.25,f,p)},h}function VS(i,t,e){let r=[],a=[];for(let d=0;d<=64;d++)for(let f=0;f<=44;f++){let p=-13.5+27*d/64,v=(f/44*2-1)*9.6,m=ue(tr.sm+v,p);r.push(m.x,Cn,m.z)}for(let d=0;d<64;d++)for(let f=0;f<44;f++){let p=d*45+f;a.push(p,p+44+1,p+1,p+1,p+44+1,p+44+2)}let o=new pe;o.setAttribute("position",new fe(r,3)),o.setIndex(a);let l=ue(tr.sm,0),c={...oe,tR:{value:i},tE:{value:t},uT:{value:0},uM:{value:new V(l.x,Cn+.3,l.z)},uCarA:e.uCarA,uCars:e.uCars},u=new Nt({uniforms:c,side:ae,transparent:!0,depthWrite:!1,blending:Di,blendSrc:ji,blendDst:Qi,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:$t+`uniform sampler2D tR; uniform samplerCube tE; uniform float uT; uniform vec3 uM; uniform vec4 uCarA[4]; uniform int uCars; varying vec3 vP;
    float vn(vec2 p){ vec2 i = floor(p), g = p-i; g *= g*(3.-2.*g); return mix(mix(h12(i), h12(i+vec2(1., 0.)), g.x), mix(h12(i+vec2(0., 1.)), h12(i+1.), g.x), g.y); }
    float dal(vec2 q){ float t = uT; return vn(q*vec2(1.6, 2.6)+vec2(-t*.9, t*.10))*.5+vn(q*vec2(3.9, 6.1)+vec2(-t*1.7, -t*.25))*.26+vn(q*vec2(9.7, 13.)+vec2(-t*2.9, t*.5))*.11; }
    void main(){ vec2 u = (vP.xz-uZemK.xy)*uZemK.zw; float yer = textureLod(uYuk, u, 0.).r, h = ${To(Cn)}-yer; if (h < -.004) discard; vec4 y = texture2D(tR, u); vec2 q = y.xw; float r = length(cameraPosition-vP), e = .035, k = .115*smoothstep(40., 4., r)*(.55+1.6*smoothstep(.16, .02, h)), h0 = dal(q); vec2 g = vec2(dal(q+vec2(e, 0.))-h0, dal(q+vec2(0., e))-h0)/e*k;
      vec3 V = (cameraPosition-vP)/r; vec2 td = vec2(dFdx(q.x), dFdy(q.x)), tc = vec2(dFdx(q.y), dFdy(q.y)); vec3 ax = dFdx(vP), ay = dFdy(vP); float D = td.x*tc.y-td.y*tc.x; vec2 ed = abs(D) > 1e-9 ? (ax.xz*tc.y-ay.xz*tc.x)/D : vec2(1., 0.), ec = abs(D) > 1e-9 ? (ay.xz*td.x-ax.xz*td.y)/D : vec2(0., 1.); vec2 gw = normalize(ed)*g.x+normalize(ec)*g.y; for (int i = 0; i < 4; i++){ if (i >= uCars) break; vec2 D = vP.xz-uCarA[i].xy; float l = length(D); if (l < 1.5 && uCarA[i].z < .22) gw += D/max(l, .02)*cos(l*30.-uT*11.)*.30*exp(-max(l-.18, 0.)*3.4)*smoothstep(1.5, 1.1, l); } vec3 n = normalize(vec3(-gw.x, 1., -gw.y)); float nv = max(dot(n, V), .03), F = .02+.98*pow(1.-nv, 5.); vec3 R = reflect(-V, n); R.y = abs(R.y)+.02;
      // yans\u0131ma: derenin ortas\u0131ndan \xE7ekilen \xE7evre, 9 m'lik silindire g\xF6re d\xFCzeltilmi\u015F
      vec3 o = vP-uM; float a = dot(R.xz, R.xz), b = dot(o.xz, R.xz), c2 = dot(o.xz, o.xz)-100., t = (-b+sqrt(max(b*b-a*c2, 0.)))/max(a, 1e-4); vec3 yan = textureCube(tE, o+R*min(t, 40.)).rgb; float L = textureLod(uLeke, lekeK(vP), 1.).r*golgeArac(vP+vec3(0., .01, 0.)), yol = h/max(nv, .25); vec3 T = exp(-yol*vec3(3.2, 4.6, 7.5)); float Ta = dot(T, vec3(.4, .4, .2));
      vec3 mur = vec3(.115,.085,.045)*(AMB_UP*1.1+GUN*L*.35); vec3 col = mur*(1.-Ta)*(1.-F)+yan*F; vec3 H = normalize(SUN+V); col += GUN*L*(pow(max(dot(n, H), 0.), 900.)*9.+pow(max(dot(n, H), 0.), 90.)*.10);
      float kop = smoothstep(.045, .004, h)*smoothstep(.42, .62, vn(q*vec2(9., 17.)+vec2(-uT*1.6, 0.))*.6+vn(q*vec2(31., 43.)+vec2(-uT*2.2, 0.))*.4); col = mix(col, vec3(.72,.70,.62)*(AMB_UP+GUN*L*.5), kop*.55); float al = 1.-Ta*(1.-F); al = mix(al, 1., kop*.55); float kenar = smoothstep(-.004, .010, h); gl_FragColor = vec4(mix(col, vec3(.235, .30, .165)*al, 1.-exp(-r/210.))*kenar, al*kenar); }`}),h=new Lt(o,u);return h.frustumCulled=!1,h.renderOrder=31,h.userData.U=c,h}function WS(i){let t=Fi(77),e=i?2200:5200,n=[];for(let p=0;p<e;p++){let v=t()*qe,m=t()<.5?-1:1,g=t(),_=m*(g<.7?Qe-.55+t()*1.25:g<.88?Qe+.6+t()*1.6:t()*(Qe-.4)),b=ue(v,_);if(Math.abs(De(v,tr.sm))<8.4)continue;let x=t();n.push([b.x,Rr(b.x,b.z)+.005,b.z,t()*6.283,.026+.05*t()*t()+(x<.2?.01:0),x,(t()-.5)*.5,t()])}let s=new mn,r=[],a=[];for(let p=0;p<=3;p++)for(let v=0;v<=2;v++)r.push(v-1,p/3*2-1,0);for(let p=0;p<3;p++)for(let v=0;v<2;v++){let m=p*3+v;a.push(m,m+1,m+3,m+1,m+4,m+3)}s.setAttribute("position",new fe(r,3)),s.setIndex(a);let o=["iA","iB"].map(p=>{let v=new Be(new Float32Array(6e3),4);return v.setUsage(qn),s.setAttribute(p,v),v}),l=new Nt({side:ae,alphaToCoverage:!0,uniforms:{...oe},vertexShader:"attribute vec4 iA, iB; varying vec2 vU; varying vec3 vP, vN; varying vec2 vC; void main(){ float c = cos(iA.w), s = sin(iA.w), k = iB.x; vec2 q = position.xy; float z = (q.x*q.x*.28+q.y*q.y*.20*(iB.w-.3)+q.y*iB.z*.5+.10)*k; vec3 p = vec3(q.x*k*.52, z, q.y*k), n = normalize(vec3(-q.x*.9, 1., -q.y*.4*(iB.w-.3)-iB.z*.5)); vP = iA.xyz+vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c); vN = vec3(n.x*c+n.z*s, n.y, -n.x*s+n.z*c); vU = q; vC = iB.yw; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }",fragmentShader:$t+"varying vec2 vU; varying vec3 vP, vN; varying vec2 vC; void main(){ float y = vU.y*.5+.5, w = .96*pow(sin(3.1416*pow(clamp(y, 0., 1.), .78)), .85), e = w-abs(vU.x), a = clamp(e/max(fwidth(e), .02)+.5, 0., 1.); if (a < .05) discard; float dm = min(abs(vU.x)*9., 1.), dy = abs(fract((vU.y+abs(vU.x)*.55)*5.)-.5); vec3 c = vC.x < .34 ? vec3(.235,.115,.050) : vC.x < .62 ? vec3(.36,.215,.085) : vC.x < .84 ? vec3(.50,.375,.085) : vec3(.13,.20,.045); c *= (.75+.5*vC.y)*(.82+.18*dm)*(.92+.16*smoothstep(.0, .18, dy)); vec3 n = normalize(vN); gl_FragColor = vec4(haze(c*(gunes(vP, n)+amb(n)), length(cameraPosition-vP)), a); }"}),c=new Lt(s,l);c.frustumCulled=!1,c.renderOrder=11;let u=1e9,h=1e9,d=0,f=i?9:15;return c.userData.yenile=(p,v,m)=>{if(Math.hypot(p.x-u,p.z-h)<.7&&v*Math.sin(d)+m*Math.cos(d)>.97)return;u=p.x,h=p.z,d=Math.atan2(v,m);let g=0;for(let _ of n){let b=_[0]-u,x=_[2]-h;b*b+x*x>f*f||b*v+x*m<-1||g>=1500||(o[0].array.set(_.slice(0,4),g*4),o[1].array.set(_.slice(4),g*4),g++)}s.instanceCount=g;for(let _ of o)_.clearUpdateRanges(),_.addUpdateRange(0,Math.max(1,g)*4),_.needsUpdate=!0},c}async function qS(i){let t=i?"-h":"",e="orman/",[n,s,r,a,o,l,c,u,h,d,f,p,v,m,g]=await Promise.all([Te(e+"kart"+t+".webp",{clamp:!0,clampS:!0,aniso:4}),Te(e+"fon"+t+".webp",{clamp:!0,aniso:4}),Te(e+"kubbe.webp",{clamp:!0,aniso:2}),Te(e+"govde.webp",{aniso:4}),Te(e+"yol.webp",{clampS:!0,aniso:8}),Te(e+"cakil.webp",{aniso:8}),Te(e+"dokuntu.webp",{aniso:8}),Te(e+"set.webp",{aniso:4}),Te(e+"zemin.webp",{clamp:!0,clampS:!0}),Te(e+"gunes.webp",{aniso:8}),Te(e+"madde.webp",{clamp:!0,clampS:!0,aniso:4}),Ln("zemin_y.bin"),Ln("surus_y.bin"),Ln("tur.bin"),Ln("cisim.bin")]);return bo(p,v,m),{kart:n,fon:s,kubbe:r,govde:a,yol:o,cakil:l,dokuntu:c,set:u,zem:h,leke:d,madde:f,Z:So(g)}}function XS(i,t,e){let[n,s]=i.doku||(i.doku=Eo());oe.uYuk.value=n,oe.uZem.value=i.zemRT?i.zemRT.texture:i.zem,oe.uZemK.value.set(Ht.x0,Ht.z0,1/FS,1/zS),oe.uLeke.value=i.leke,i.yolk=i.yolk||Oh();let r={egim:s,yolk:i.yolk,yol:i.yol,cakil:i.cakil,dokuntu:i.dokuntu,set:i.set,madde:i.madde,arac:{uGolge:t.uGolge,uCarA:t.uCarA,uCarB:t.uCarB,uCars:t.uCars}},a=BS(i.kubbe),o=OS(i.Z,i.fon),l=HS(i.Z,i.kart,e),c=Bh(i.Z,i.govde,e),u=GS(r,e),h=new Mi(e?128:256,{type:on,generateMipmaps:!0,minFilter:je}),d=VS(i.yolk,h.texture,t),f=WS(e),p=performance.now(),v=new Lt(new Ks(Mv,48).rotateX(-Math.PI/2),new Nt({uniforms:{...oe},vertexShader:"varying vec3 vP; void main(){ vP = (modelMatrix*vec4(position, 1.)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }",fragmentShader:$t+"varying vec3 vP; void main(){ gl_FragColor = vec4(vec3(.30,.175,.13)*(GUN*SUN.y*golgeSabit(vP)+AMB_UP), 1.); }"}));return v.visible=!1,{parcalar:[a,o,l,c,u,v,d,f],hazirla(m,g,_){let b=new hi(.1,300,h),x=ue(tr.sm,0),M=new V(x.x,Cn+.3,x.z);b.layers.set(_),b.position.copy(M),d.visible=!1,u.visible=!0,v.visible=!1,u.userData.yon(M,0,1),l.userData.yenile(M,0,1,!0);let S=m.autoClear;m.autoClear=!0,b.update(m,g),m.autoClear=S,d.visible=!0},kup(m,g){v.visible=m,u.visible=!m,m&&(v.position.set(g.x,g.y-.45,g.z),l.userData.yenile(g,0,1,!0))},kare(m,g,_){u.userData.yon(m.position,g,_),l.userData.yenile(m.position,g,_),f.userData.yenile(m.position,g,_),l.userData.m.uniforms.uT.value=d.userData.U.uT.value=(performance.now()-p)/1e3}}}var Ap={};Wr(Ap,{direkGolgesi:()=>wo,kur:()=>nE,yukle:()=>eE});var zn=i=>{let t=String(+(+i).toFixed(5));return/[.e]/.test(t)?t:t+"."},bv=210,Sv=Ht.nx*Ht.h,Ev=Ht.nz*Ht.h,Hh=[4,12],wv=`float vn(vec2 p){ vec2 i = floor(p), g = p-i; g *= g*(3.-2.*g); return mix(mix(h12(i), h12(i+vec2(1., 0.)), g.x), mix(h12(i+vec2(0., 1.)), h12(i+1.), g.x), g.y); }
`,Vh=(i,t)=>{let e=[],n=[];for(let s=0;s<=t;s++)for(let r=0;r<=i;r++)e.push(r/i,s/t,0);for(let s=0;s<t;s++)for(let r=0;r<i;r++){let a=s*(i+1)+r;n.push(a,a+1,a+i+1,a+1,a+i+2,a+i+1)}return[e,n]},Gh=(i,t,e)=>{let n=new mn;n.setAttribute("position",new fe(i,3)),n.setIndex(t);let s=0;for(let r in e){let[a,o]=e[r];s=a.length/o,n.setAttribute(r,new Be(new Float32Array(a),o))}return n.instanceCount=s,n};function YS(i){let t=new Nt({side:dn,depthWrite:!1,uniforms:{...oe,tU:{value:i}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }",fragmentShader:$t+wi+"uniform sampler2D tU; varying vec3 vD; void main(){ vec3 d = normalize(vD); float e = degrees(asin(clamp(d.y, -1., 1.))), u = atan(d.x, -d.z)/6.2831853, v = clamp((57.-e)/60., .003, .997), w2 = fract(u); vec2 dx = vec2(dFdx(u), dFdx(v)), dy = vec2(dFdy(u), dFdy(v)); dx.x = abs(dx.x) > .5 ? dFdx(w2) : dx.x; dy.x = abs(dy.x) > .5 ? dFdy(w2) : dy.x; vec3 c = lin(textureGrad(tU, vec2(u, v), dx, dy).rgb); c = mix(c, vec3(.40,.50,.67), smoothstep(50., 75., e)); gl_FragColor = vec4(ters(c), 1.); }"}),e=new Lt(new Ji(100,48,32),t);return e.frustumCulled=!1,e.renderOrder=50,e}function KS(i,t){let e=new Ye,n=ii(i,"duvar"),s=i.H.duvar.s,r=i.H.duvar.boy;for(let[a,o]of[[1,0],[1.42,1]]){let l=Math.round(r*a/107.8),c=[],u=[],h=[],d=13.47;for(let m=0;m<s;m++){let g=n[m*2]/200*a,_=n[m*2+1]/200*a,b=m/(s-1)*l+o*.37;c.push(g,-.35,_,g,d-.35,_),u.push(b,o*.5+.498,b,o*.5+.002),m<s-1&&h.push(m*2,m*2+1,m*2+2,m*2+2,m*2+1,m*2+3)}let f=new pe;f.setAttribute("position",new fe(c,3)),f.setAttribute("uv",new fe(u,2)),f.setIndex(h);let p=new Nt({side:ae,alphaToCoverage:!0,uniforms:{...oe,tF:{value:t}},vertexShader:"varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:$t+wi+`uniform sampler2D tF; varying vec2 vU; varying vec3 vP; void main(){ vec2 dx = dFdx(vU), dy = dFdy(vU); vec4 t = textureGrad(tF, vec2(vU.x, clamp(vU.y, ${zn(o*.5+.003)}, ${zn(o*.5+.497)})), dx, dy); float a = (t.a-.42)/max(fwidth(t.a), .12)+.5; if (a < .05) discard; vec3 c = ters(lin(t.rgb))*${zn(o?1.05:1.25)}*mix(.60, 1., smoothstep(-.3, 2.6, vP.y)); float r = length(cameraPosition-vP); gl_FragColor = vec4(haze(c, r*${zn(o?1.5:1)}), clamp(a, 0., 1.)); }`}),v=new Lt(f,p);v.frustumCulled=!1,v.renderOrder=30+o,e.add(v)}return e}function ZS(i,t,e){let n=ii(i,"bitki"),s=i.H.bitki.s,r=i.H.bitki.ad,[a,o]=Vh(4,4),l=a.map((x,M)=>M%3===0?x-.5:x),c=e?[13,22,34,44,190,0,120]:[21,36,56,70,190,0,130],u=[];for(let x=0;x<s;x++){let M=n.subarray(x*10,x*10+10),S=r[M[6]],y=M[9];if(e&&y<3&&x%5<2)continue;let E={x:M[0]/500,y:M[1]/500,z:M[2]/500,a:M[3]/5e3,w:M[4]/1500,h:M[5]/1500,p:M[7]/5e3,c:M[8],kat:y,u:S.u,s:x*.6180339%1,r:0,R:c[y]};E.g=y<6?Rr(E.x,E.z):E.y-3,e&&y<3&&(E.w*=1.25),u.push(E)}let h=new mn;h.setAttribute("position",new fe(l,3)),h.setIndex(o);let d=u.length,f=["iA","iB","iC","iD"].map(x=>{let M=new Be(new Float32Array(d*4),4);return M.setUsage(qn),h.setAttribute(x,M),M}),p=new Nt({side:ae,alphaToCoverage:!0,uniforms:{...oe,tB:{value:t},uT:{value:0}},vertexShader:`attribute vec4 iA, iB, iC, iD; uniform float uT; varying vec2 vU; varying vec3 vP; varying vec4 vE;
    void main(){ float x = position.x, y = position.y, s = iD.y*6.283, as = step(5.5, iD.x); vec3 k3 = cameraPosition-iA.xyz; float kr = length(k3.xz), hd = atan(k3.x, k3.z)-iA.w; hd -= 3.14159265*floor(hd/3.14159265+.5); float ya = iA.w+hd*mix(.90, .97, as)*smoothstep(.4, 2.4, kr); vec3 n = vec3(sin(ya), 0., cos(ya)), r = vec3(n.z, 0., -n.x), up = vec3(0., 1., 0.); float w = iB.x, h = iB.y;
      if (as > .5){ float eg = clamp((k3.y-h*.5)/max(kr, .5), -1.2, 1.2)*.72*(dot(n.xz, k3.xz) < 0. ? -1. : 1.); up = normalize(vec3(0., 1., 0.)-n*eg); }      // a\u011Fa\xE7 k\xFCmesi a\u015Fa\u011F\u0131dan bakana do\u011Fru yatar
      float esin = sin(uT*.9+dot(iA.xz, vec2(.35,.21)))*.5+sin(uT*2.3+s+iA.x)*.5, sal = mix((.030+.045*h)*y*y*esin, .030*h*(.4+y)*esin*.5, as), b = w*((.25-x*x)*.42+.05*sin(x*7.+s))*mix(.7, 1., as); vec3 p = iA.xyz+r*(x*w+sal)+up*(y*h)+n*(b+(1.-as)*(h*.10*y*y+sal*.5)); vP = p; vU = vec2(iC.x+iC.z*(iB.w > .5 ? .5-x : .5+x), iC.y+iC.w*(1.-y)); vE = vec4(iB.z, y, iD.x, iD.z); gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:$t+wi+`uniform sampler2D tB; varying vec2 vU; varying vec3 vP; varying vec4 vE;
    void main(){ vec4 t = texture2D(tB, vU, -.4); vec2 dx = dFdx(vU)*4096., dy = dFdy(vU)*4096.; float lod = .5*log2(max(dot(dx, dx), dot(dy, dy))+1e-6), esik = mix(.46, .20, clamp(lod*.30, 0., 1.)), a = (t.a-esik)/max(fwidth(t.a), .10)+.5, r = length(cameraPosition-vP); a *= smoothstep(.22, .70, r); if (a < .04) discard;
      vec3 V = (cameraPosition-vP)/r, c = ters(lin(t.rgb))*vE.x; float yer = vP.y-vE.w, al = step(vE.z, 5.5), ot = step(vE.z, 2.5), L = golgeSabit(vP);
      c *= mix(vec3(1.), vec3(1.42,1.36,1.12), ot)*(.50+.72*L); c *= mix(1., mix(.50, 1., smoothstep(.0, .30, yer)), al); float ar = max(dot(-V, SUN), 0.); c *= 1.+vec3(.85,.80,.25)*pow(ar, 3.)*L*mix(.6, 1., vE.y); c = c*(.90+.10*golgeArac(vP)); gl_FragColor = vec4(haze(c, r), clamp(a, 0., 1.)); }`}),v=new Lt(h,p);v.frustumCulled=!1,v.renderOrder=12;let m=1e9,g=1e9,_=0,b=[];return v.userData.yenile=(x,M,S,y)=>{if(!y&&Math.hypot(x.x-m,x.z-g)<.45&&M*Math.sin(_)+S*Math.cos(_)>.985)return;m=x.x,g=x.z,_=Math.atan2(M,S),b.length=0;for(let w of u){let T=w.x-m,R=w.z-g,P=Math.hypot(T,R),A=T*M+R*S,D=w.w*.6+.8;P>w.R||!y&&(A<-D||P>D*1.5&&A<P*.42-D)||(w.r=P,b.push(w))}b.sort((w,T)=>w.r-T.r);let E=0;for(let w of b)f[0].array.set([w.x,w.y,w.z,w.a],E),f[1].array.set([w.w,w.h,w.p,w.c],E),f[2].array.set(w.u,E),f[3].array.set([w.kat,w.s,w.g,0],E),E+=4;h.instanceCount=b.length;for(let w of f)w.clearUpdateRanges(),w.addUpdateRange(0,Math.max(4,E)),w.needsUpdate=!0},v.userData.m=p,v.userData.say=()=>h.instanceCount,v}function $S(i,t){let e=t?140:220,n=t?130:220,s=new Float32Array((e+1)*(n+1)*3),r=new Uint32Array(e*n*6),a=0;for(let d=0;d<=e;d++)for(let f=0;f<=n;f++)s[a++]=f/n*2-1,s[a++]=d/e,s[a++]=0;a=0;for(let d=0;d<e;d++)for(let f=0;f<n;f++){let p=d*(n+1)+f;r[a++]=p,r[a++]=p+n+1,r[a++]=p+1,r[a++]=p+1,r[a++]=p+n+1,r[a++]=p+n+2}let o=new pe;o.setAttribute("position",new kt(s,3)),o.setIndex(new kt(r,1));let l=Math.log(bv/.1),c={...oe,tN:{value:i.egim},tR:{value:i.yolk},tY:{value:i.yol},tC:{value:i.cakil},tD:{value:i.cim},tM:{value:i.madde},uYon:{value:new re(0,0,0,1)},...i.arac},u=new Nt({uniforms:c,side:ae,vertexShader:$t+`uniform vec4 uYon; varying vec3 vP; void main(){ float r = .10*exp(position.y*${zn(l)}), a = position.x*abs(position.x)*.35+position.x*1.13; vec2 d = uYon.zw*cos(a)+vec2(-uYon.w, uYon.z)*sin(a), p = uYon.xy+d*r, u = (p-uZemK.xy)*uZemK.zw; float l = log2(max(r*${zn(l/e)}/${zn(Ht.h)}, 1.)), h = textureLod(uYuk, clamp(u, 0., 1.), l).r; vP = vec3(p.x, h, p.y); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`,fragmentShader:$t+wi+Cr+wv+`uniform sampler2D tN, tR, tY, tC, tD, tM; varying vec3 vP;
void main(){ vec2 p = vP.xz, u0 = (p-uZemK.xy)*uZemK.zw, u = clamp(u0, .001, .999); float r = length(cameraPosition-vP), dis = 1.-step(.5, max(abs(u0.x-.5), abs(u0.y-.5))); vec3 V = (cameraPosition-vP)/r; vec3 z = vec3(texture2D(uZem, u).rg, texture2D(tM, u).r); z = mix(vec3(1., .8, 1.), z, dis); vec2 s = (texture2D(tN, u).rg-.5)*${zn(2*pa)}*dis; vec4 q = texture2D(tR, u);
  float d = q.x, v = atan(q.z, q.y)/6.2831853, v2 = fract(v), y1 = smoothstep(14., 2.5, r), y2 = smoothstep(4.5, 1., r); vec2 gx = vec2(dFdx(d)/1.8, abs(dFdx(v)) < abs(dFdx(v2)) ? dFdx(v) : dFdx(v2)), gy = vec2(dFdy(d)/1.8, abs(dFdy(v)) < abs(dFdy(v2)) ? dFdy(v) : dFdy(v2));
  vec4 k1 = texture2D(tC, p/1.5), k2 = texture2D(tC, mat2(.829,.559,-.559,.829)*p/1.27+.37); float gur = (vn(p*.8)*.6+vn(p*2.6+7.)*.4-.5)*1.1, ge = vn(p*.13+3.)*.6+vn(p*.31)*.4-.5;
  // yol: iki yerden al\u0131nan ayn\u0131 toprak, b\xFCy\xFCk lekelerle kar\u0131\u015F\u0131r (yineleme g\xF6r\xFCnmesin); teker yollar\u0131 a\xE7\u0131k ve s\u0131k\u0131, orta ve kenarlar k\u0131z\u0131l ve gev\u015Fek
  vec4 ya = textureGrad(tY, vec2(d/1.8+.5, -v), gx, gy), yb = textureGrad(tY, vec2(-d/1.8+.17, v+.43), gx, gy); float ka = smoothstep(-.16, .16, gur+(ya.a-yb.a)*.25); vec3 yol = mix(lin(ya.rgb), lin(yb.rgb), ka)/1.6; float kaba = mix(ya.a, yb.a, ka), da = abs(d+gur*.35), iz = exp(-pow((da-.88)/.42, 2.)), ken = smoothstep(1.7, 2.9, da);
  yol = mix(yol, yol*vec3(1.10,1.17,1.26), iz*.75); yol *= mix(vec3(1.), vec3(.94,.84,.76), ken*.8+.5*exp(-da*da*9.)); yol *= 1.+ge*.22; float yum = vn(p*23.)*.5+vn(p*61.)*.5; yol *= .93+.14*yum*y1+.07*(1.-y1);
  vec3 c1 = lin(texture2D(tD, mat2(.94,.342,-.342,.94)*p/1.6).rgb), c2 = lin(texture2D(tD, mat2(.17,.985,-.985,.17)*p/2.3+.4).rgb), cim = mix(c1, c2, smoothstep(-.15, .25, gur))/2.2; cim = mix(cim, vec3(.112,.128,.040)*(1.+ge*.9), smoothstep(6., 26., r)*.85); cim *= mix(vec3(1.), vec3(1.25,1.12,.80), smoothstep(-.1, .5, ge))*1.15;
  vec3 cam = vec3(.115,.080,.050)*(.8+.5*vn(p*6.)); float ot = smoothstep(.60, .88, z.b+(yum-.5)*.16*y1), cm = smoothstep(.44, .20, z.b); vec3 alb = mix(mix(yol, cim, ot), cam, cm); vec2 e = s;
  float ic = (1.-ot)*(1.-cm), sik = clamp(.04+.20*kaba+.30*ken+.22*exp(-da*da*7.)-.10*iz+gur*.16, .015, .8), g1 = k1.a < .04 ? 1. : smoothstep(.0, .05, sik-k1.a), g2 = k2.a < .04 ? 1. : smoothstep(.0, .05, sik*.7-k2.a), t2 = step(.04, k2.a)*g2, b1 = mix(1., pow(k1.b, 1.25)/.36, g1), b2 = mix(1., pow(k2.b, 1.25)/.36, g2); alb *= mix(1., mix(1., mix(b1, b2, t2), .8), y1*ic); e += mix((k1.rg-.5)*g1, mat2(.829,-.559,.559,.829)*(k2.rg-.5)*g2, t2)*2.6*y1*ic;
  if (ic > .01 && r < 6.){ float ad = .008*max(1., r*.5); float h0 = vn(p*31.)+vn(p*77.)*.4, h1 = vn((p+vec2(ad, 0.))*31.)+vn((p+vec2(ad, 0.))*77.)*.4, h2 = vn((p+vec2(0., ad))*31.)+vn((p+vec2(0., ad))*77.)*.4; e += vec2(h1-h0, h2-h0)/ad*.0035*ic*(1.-iz*.5)*smoothstep(6., 2., r); }
  if (ot > .02 && r < 7.){ mat2 Md = mat2(.94,.342,-.342,.94); float lo = clamp(log2(r*.9)+.6, .5, 5.), ad = .006*max(1., r*.5); vec3 le = vec3(.33); float h0 = dot(textureLod(tD, Md*p/1.6, lo).rgb, le), h1 = dot(textureLod(tD, Md*(p+vec2(ad, 0.))/1.6, lo).rgb, le), h2 = dot(textureLod(tD, Md*(p+vec2(0., ad))/1.6, lo).rgb, le); e += clamp(vec2(h1-h0, h2-h0)/ad*.018, -.8, .8)*ot*smoothstep(7., 2., r); }
  float isl = smoothstep(${zn(Cn+.06)}, ${zn(Cn)}, vP.y)*dis; alb *= mix(1., .5, isl*(1.-cm*.4)); vec3 n = normalize(vec3(-e.x, 1., -e.y)); float nl = max(dot(n, SUN), 0.), cs = carShade(p);
  vec3 c = alb*(GUN*nl*z.r*golgeArac(vP+vec3(0., .004, 0.))+amb(n)*mix(1., z.g, .85)*cs); gl_FragColor = vec4(haze(c, r), 1.); }`}),h=new Lt(o,u);return h.frustumCulled=!1,h.renderOrder=10,h.userData.yon=(d,f,p)=>{c.uYon.value.set(d.x-f*.25,d.z-p*.25,f,p)},h}function JS(i,t){let[e,n]=Vh(24,36),s=e.map((u,h)=>h%3===0?Ht.x0+u*Sv:h%3===1?Cn:Ht.z0+e[h-1]*Ev),r=new pe;r.setAttribute("position",new fe(s,3)),r.setIndex(n);let a=ue(tr.sm,0),o={...oe,tE:{value:i},uT:{value:0},uM:{value:new V(Hh[0],Cn+.5,Hh[1])},uA:{value:new re(a.x,a.z,-a.tz,a.tx)},uCarA:t.uCarA,uCars:t.uCars},l=new Nt({uniforms:o,side:ae,transparent:!0,depthWrite:!1,blending:Di,blendSrc:ji,blendDst:Qi,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:$t+wv+`uniform samplerCube tE; uniform float uT; uniform vec3 uM; uniform vec4 uA; uniform vec4 uCarA[4]; uniform int uCars; varying vec3 vP;
    float dal(vec2 q, float ak){ float t = uT; return vn(q*vec2(1.5, 1.9)+vec2(t*.34, t*.21))*.55+vn(q*vec2(4.1, 4.9)+vec2(-t*.45, t*.60))*.30+vn(q*vec2(10.5, 12.)+vec2(t*1.1, -t*.8))*.10+ak*vn(q*vec2(6., 7.)+uA.zw*-t*1.9)*.55; }
    void main(){ vec2 u = (vP.xz-uZemK.xy)*uZemK.zw; float yer = textureLod(uYuk, u, 0.).r, h = ${zn(Cn)}-yer; if (h < -.004) discard; vec2 q = vP.xz; float r = length(cameraPosition-vP), ak = smoothstep(8., 2., length(q-uA.xy)), e = .04, k = mix(.050, .085, ak)*smoothstep(70., 5., r)*(.5+1.2*smoothstep(.16, .02, h)), h0 = dal(q, ak); vec2 gw = vec2(dal(q+vec2(e, 0.), ak)-h0, dal(q+vec2(0., e), ak)-h0)/e*k;
      for (int i = 0; i < 4; i++){ if (i >= uCars) break; vec2 D = q-uCarA[i].xy; float l = length(D); if (l < 1.5 && uCarA[i].z < .10) gw += D/max(l, .02)*cos(l*30.-uT*11.)*.30*exp(-max(l-.18, 0.)*3.4)*smoothstep(1.5, 1.1, l); }
      vec3 V = (cameraPosition-vP)/r, n = normalize(vec3(-gw.x, 1., -gw.y)); float nv = max(dot(n, V), .03), F = .02+.98*pow(1.-nv, 5.); vec3 R = reflect(-V, n); R.y = abs(R.y)+.01;
      vec3 o = vP-uM; float a = dot(R.xz, R.xz), b = dot(o.xz, R.xz), c2 = dot(o.xz, o.xz)-1156., t = (-b+sqrt(max(b*b-a*c2, 0.)))/max(a, 1e-4); vec3 yan = textureCube(tE, o+R*min(t, 160.)).rgb; float L = golgeSabit(vP)*golgeArac(vP+vec3(0., .01, 0.)), yol = h/max(nv, .25); vec3 T = exp(-yol*vec3(5.2, 5.6, 8.)); float Ta = dot(T, vec3(.4, .4, .2));
      vec3 mur = vec3(.050,.052,.030)*(AMB_UP+GUN*L*.45), col = mur*(1.-Ta)*(1.-F)+yan*F, H = normalize(SUN+V); col += GUN*L*(pow(max(dot(n, H), 0.), 700.)*6.+pow(max(dot(n, H), 0.), 90.)*.06); float kop = ak*smoothstep(.05, .005, h)*smoothstep(.45, .65, vn(q*19.+uA.zw*-uT*2.)*.6+vn(q*43.)*.4); col = mix(col, vec3(.72,.70,.62)*(AMB_UP+GUN*L*.5), kop*.5);
      float al = mix(1.-Ta*(1.-F), 1., kop*.5), ke = smoothstep(-.004, .012, h); gl_FragColor = vec4(mix(col, vec3(.56,.64,.72)*al, (1.-exp(-r/420.)))*ke, al*ke); }`}),c=new Lt(r,l);return c.frustumCulled=!1,c.renderOrder=33,c.userData.U=o,c}function jS(i,t,e){let n=new Ye,s=ii(i,"nilufer"),r=[],a=[];for(let E=0;E<i.H.nilufer.s;E++){let w=s.subarray(E*6,E*6+6);e&&E%3===2||(r.push(w[0]/500,w[1]/500,w[2]/2e4,w[3]/5e3),a.push(w[4],w[5]/5e3))}let[o,l]=Vh(4,4),c=o.map((E,w)=>w%3<2?E*2-1:0),u=new Nt({side:ae,alphaToCoverage:!0,uniforms:{...oe,tY:{value:t}},vertexShader:`attribute vec4 iA; attribute vec2 iB; varying vec2 vU; varying vec3 vP, vN; varying float vT; void main(){ vec2 q = position.xy; float c = cos(iA.w), s = sin(iA.w), r2 = dot(q, q), f = fract(iA.w*7.13), y = iA.z*(.10*r2*r2*(.3+f)+.045*sin(q.x*4.+iA.w)*r2); vec2 l = q*iA.z; vP = vec3(iA.x+l.x*c+l.y*s, ${zn(Cn+.006)}+y+f*.006, iA.y-l.x*s+l.y*c); vec2 eg = q*.34*r2*(.3+f); vN = normalize(vec3(-(eg.x*c+eg.y*s), 1., -(-eg.x*s+eg.y*c))); vU = vec2((mod(iB.x, 3.)+q.x*.48+.5)/3., (floor(iB.x/3.)+q.y*.48+.5)/2.); vT = iB.y; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`,fragmentShader:$t+wi+"uniform sampler2D tY; varying vec2 vU; varying vec3 vP, vN; varying float vT; void main(){ vec4 t = texture2D(tY, vU); float a = (t.a-.5)/max(fwidth(t.a), .08)+.5; if (a < .05) discard; vec3 V = cameraPosition-vP; float r = length(V); V /= r; vec3 n = normalize(vN), c = lin(t.rgb)/1.6*vT; float L = golgeSabit(vP); c = mix(c, c*vec3(1.45,.92,.55), smoothstep(1.05, 1.18, vT)*.5); vec3 H = normalize(SUN+V); float F = .03+.5*pow(1.-max(dot(n, V), 0.), 5.); c = c*(GUN*max(dot(n, SUN), 0.)*L*golgeArac(vP)+amb(n))+AMB_UP*F*.9+GUN*L*pow(max(dot(n, H), 0.), 60.)*.22; gl_FragColor = vec4(haze(c, r), clamp(a, 0., 1.)); }"}),h=new Lt(Gh(c,l,{iA:[r,4],iB:[a,2]}),u);h.frustumCulled=!1,h.renderOrder=34,n.add(h);let d=[],f=[],p=[],v=(E,w,T,R,P)=>{let A=d.length/3;d.push(...E,...w,...T,...R),f.push(...P[0],...P[1],...P[1],...P[2]),p.push(A,A+1,A+3,A,A+3,A+2)},m=[[.42,.1,.3],[.3,.13,.62],[.44,.2,.74]],g=[[.55,.16,.02],[.85,.42,.02],[.92,.62,.06]];for(let[E,w,T,R,P]of[[7,22,1,.24,0],[7,42,.92,.2,.45],[7,60,.74,.15,.2]])for(let A=0;A<E;A++){let D=(A+P)/E*6.2832,B=w/57.3,U=Math.cos(D),k=Math.sin(D),N=Math.cos(B),F=Math.sin(B),H=(Y,W,tt)=>{let q=Y*T*N*(1-.1*Y),O=Y*T*F*(1+.12*Y);return[U*q-k*W*R+0*tt,O-Math.abs(W)*-.05,k*q+U*W*R]};v([0,.02,0],H(.55,-1,0),H(.55,1,0),H(1,0,0),[m[0],m[1],m[2]])}for(let E=0;E<16;E++){let w=E/16*6.2832+E%2*.1,T=.15+.12*(E%3)/2,R=.34+.08*(E*7%5)/4,P=Math.cos(w),A=Math.sin(w);v([P*.05,.03,A*.05],[P*T-A*.028,R,A*T+P*.028],[P*T+A*.028,R,A*T-P*.028],[P*T*1.05,R+.07,A*T*1.05],g)}let _=ii(i,"cicek"),b=[],x=[];for(let E=0;E<i.H.cicek.s;E++){let w=_.subarray(E*6,E*6+6);b.push(w[0]/500,w[1]/500,w[2]/2e4,w[3]/5e3),x.push(w[4]/5e3,w[5])}let M=Gh(d,p,{iA:[b,4],iB:[x,2]});M.setAttribute("renk",new fe(f,3));let S=new Nt({side:ae,uniforms:{...oe},vertexShader:`attribute vec4 iA; attribute vec2 iB; attribute vec3 renk; varying vec3 vC, vP, vN; void main(){ float c = cos(iA.w), s = sin(iA.w); vec3 l = position*iA.z*1.15; vP = vec3(iA.x+l.x*c+l.z*s, ${zn(Cn+.012)}+iB.x+l.y, iA.y-l.x*s+l.z*c); vN = normalize(vec3(0., 1., 0.)+vec3(position.x*c+position.z*s, 0., -position.x*s+position.z*c)*.5); vC = iB.y > 1.5 ? mix(renk, vec3(.72,.70,.66), step(renk.g, .3)) : renk; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }`,fragmentShader:$t+"varying vec3 vC, vP, vN; void main(){ vec3 n = normalize(vN); float r = length(cameraPosition-vP), L = golgeSabit(vP); gl_FragColor = vec4(haze(vC*(GUN*(.35+.65*max(dot(n, SUN), 0.))*L+amb(n)*1.1), r), 1.); }"}),y=new Lt(M,S);return y.frustumCulled=!1,y.renderOrder=8,n.add(y),n}function QS(i,t,e,n){let s=ii(i,"kutuk"),r=[],a=[],o=e?7:10,l=5,c=[],u=[];for(let f=0;f<i.H.kutuk.s;f++){let p=s.subarray(f*8,f*8+8);r.push(p[0]/500,p[1]/500,p[2]/500,p[3]/2e4),a.push(p[4]/1500,p[5]/5e3,p[6]/5e3,p[7]/5e3)}for(let f=0;f<=l;f++)for(let p=0;p<=o;p++)c.push(f/l,p/o,1);for(let f=0;f<l;f++)for(let p=0;p<o;p++){let v=f*(o+1)+p;u.push(v,v+1,v+o+1,v+1,v+o+2,v+o+1)}for(let f of[0,1]){let p=c.length/3;c.push(f,0,0);for(let v=0;v<=o;v++)c.push(f,v/o,2);for(let v=0;v<o;v++)u.push(p,p+1+v,p+2+v)}let h=new Nt({side:ae,uniforms:{...oe,tK:{value:t},uGolge:n.uGolge,uCarA:n.uCarA,uCarB:n.uCarB,uCars:n.uCars},vertexShader:"attribute vec4 iA, iB; varying vec3 vP, vN; varying vec4 vU; void main(){ float u = position.x, a = position.y*6.2831853, k = position.z, s = iA.x*13.7+iA.z*7.1, r = iA.w*(k < .5 ? 0. : 1.)*(1.+.10*sin(u*5.+s)+.05*sin(a*2.+s)), cy = cos(iB.y), sy = sin(iB.y), cp = cos(iB.z), sp = sin(iB.z); vec3 ek = vec3(cy*cp, sp, -sy*cp), ya = vec3(sy, 0., cy), us = cross(ya, ek); us = dot(us, vec3(0.,1.,0.)) < 0. && abs(sp) < .7 ? -us : us; float b = iA.w*.45*sin(u*3.1416*1.3+s)*(1.-abs(sp)); vec3 n = us*cos(a)+ya*sin(a); vP = iA.xyz+ek*(u-.5)*iB.x+n*r+us*b*.5+ya*b*.6; vN = k == 1. ? n : ek*(u > .5 ? 1. : -1.); vU = vec4(u, position.y, k, iB.w+floor(fract(s*.37)*6.)*10.); gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }",fragmentShader:$t+wi+Cr+`uniform sampler2D tK; varying vec3 vP, vN; varying vec4 vU; void main(){ float no = floor(vU.w/10.+.001), ton = vU.w-no*10., v = abs(fract(vU.y+.25)*2.-1.); vec3 n = normalize(vN), V = cameraPosition-vP; float r = length(V); vec2 uv = vec2(vU.x, (no+.06+.88*v)/6.); vec3 t = vU.z == 1. ? lin(textureGrad(tK, uv, dFdx(vec2(vU.x, vU.y*.33)), dFdy(vec2(vU.x, vU.y*.33))).rgb)/1.6 : vec3(.33,.235,.13)*(.75+.25*sin(vU.z*26.)); float l = dot(t, vec3(.3,.59,.11)); { float h = l*.012*smoothstep(6., 1., r); vec3 ax = dFdx(vP), ay = dFdy(vP), r1 = cross(ay, n), r2 = cross(n, ax); float D = dot(ax, r1); n = normalize(abs(D)*n-sign(D)*(dFdx(h)*r1+dFdy(h)*r2)); }
      float su = smoothstep(${zn(Cn+.05)}, ${zn(Cn-.01)}, vP.y), ao = mix(.30, 1., smoothstep(-.35, .75, vN.y)); t *= ton*mix(1., .45, su); t = mix(t, t*vec3(.72,.86,.55), smoothstep(${zn(Cn+.16)}, ${zn(Cn+.02)}, vP.y)*.6); vec3 c = t*(gunes(vP, n)*mix(.55, 1., smoothstep(-.1, .6, vN.y))+amb(n)*ao*carShade(vP.xz)); gl_FragColor = vec4(haze(c, r), 1.); }`}),d=new Lt(Gh(c,u,{iA:[r,4],iB:[a,4]}),h);return d.frustumCulled=!1,d.renderOrder=6,d}function tE(i){let t=Fi(91),e=i?420:1100,n=[],s=[];for(let u=0;u<e;u++){let h=t()*qe,d=Math.floor(t()*60),f=d%2?1:-1,p=t()<.6?(d*3.37+t()*1.1)%qe:h,v=f*(Qe-.12-.95*t()*t()),m=ue(p,v);Math.abs(De(p,tr.sm))<7.3||(n.push(m.x,Rr(m.x,m.z)+.004+.006*t(),m.z,Math.atan2(m.tx,m.tz)+(t()-.5)*2.6),s.push(.1+.32*t()*t()+.04,.0016+.0014*t(),(t()-.5)*.5,t()))}let[r,a]=Vh(6,1),o=r.map((u,h)=>h%3<2?u*2-1:0),l=new Nt({side:ae,uniforms:{...oe},vertexShader:"attribute vec4 iA, iB; varying vec3 vP; varying float vT, vK; void main(){ float u = position.x, c = cos(iA.w), s = sin(iA.w), r = length(cameraPosition-iA.xyz), w = max(iB.y*(1.-.4*abs(u)), r*.00055); vec2 l = vec2(u*iB.x, position.y*w+iB.z*iB.x*.35*u*u); vec3 p = iA.xyz; p.xz += vec2(l.x*s+l.y*c, l.x*c-l.y*s); p.y += .006*(1.-u*u)+w*.5; vP = p; vT = iB.w; vK = min(1., iB.y/w*1.4); gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }",alphaToCoverage:!0,fragmentShader:$t+"varying vec3 vP; varying float vT, vK; void main(){ vec3 c = mix(vec3(.52,.36,.15), vec3(.70,.55,.28), vT); float r = length(cameraPosition-vP); gl_FragColor = vec4(haze(c*(gunes(vP, vec3(0.,1.,0.))+amb(vec3(0.,1.,0.))), r), vK); }"}),c=new Lt(Gh(o,a,{iA:[n,4],iB:[s,4]}),l);return c.frustumCulled=!1,c.renderOrder=11,c}async function eE(i){let t=i?"-h":"",e="koy/",[n,s,r,a,o,l,c,u,h,d,f,p,v,m,g]=await Promise.all([Te(e+"kart"+t+".webp",{clamp:!0,clampS:!0,aniso:4}),Te(e+"fon"+t+".webp",{clamp:!0,aniso:4}),Te(e+"gok.webp",{clamp:!0,aniso:2}),Te(e+"govde.webp",{aniso:4}),Te(e+"yol.webp",{aniso:8}),Te(e+"cakil.webp",{aniso:8}),Te(e+"cim.webp",{aniso:4}),Te(e+"kutuk.webp",{clamp:!0,clampS:!0,aniso:4}),Te(e+"nilufer.webp",{clamp:!0,clampS:!0,aniso:8}),Te(e+"zemin.webp",{clamp:!0,clampS:!0}),Te(e+"madde.webp",{clamp:!0,clampS:!0,aniso:4}),Ln("zemin_y.bin"),Ln("surus_y.bin"),Ln("tur.bin"),Ln("cisim.bin")]);return bo(p,v,m),{kart:n,fon:s,gok:r,govde:a,yol:o,cakil:l,cim:c,kutuk:u,nilufer:h,zem:d,madde:f,Z:So(g)}}function nE(i,t,e){let[n,s]=i.doku||(i.doku=Eo());oe.uYuk.value=n,oe.uZem.value=i.zemRT?i.zemRT.texture:i.zem,oe.uZemK.value.set(Ht.x0,Ht.z0,1/Sv,1/Ev),i.yolk=i.yolk||Oh();let r={uGolge:t.uGolge,uCarA:t.uCarA,uCarB:t.uCarB,uCars:t.uCars},a=YS(i.gok),o=KS(i.Z,i.fon),l=ZS(i.Z,i.kart,e),c=Bh(i.Z,i.govde,e),u=$S({egim:s,yolk:i.yolk,yol:i.yol,cakil:i.cakil,cim:i.cim,madde:i.madde,arac:r},e),h=new Mi(e?256:512,{type:on,generateMipmaps:!0,minFilter:je}),d=JS(h.texture,t),f=jS(i.Z,i.nilufer,e),p=QS(i.Z,i.kutuk,e,t),v=tE(e),m=performance.now(),g=new Lt(new Ks(bv,48).rotateX(-Math.PI/2),new Nt({uniforms:{...oe},vertexShader:"varying vec3 vP; void main(){ vP = (modelMatrix*vec4(position, 1.)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vP, 1.); }",fragmentShader:$t+"varying vec3 vP; void main(){ gl_FragColor = vec4(vec3(.36,.17,.08)*(GUN*SUN.y*golgeSabit(vP)+AMB_UP), 1.); }"}));return g.visible=!1,{parcalar:[a,o,l,c,u,g,d,f,p,v],hazirla(_,b,x){let M=new hi(.1,400,h),S=new V(Hh[0],Cn+.5,Hh[1]);M.layers.set(x),M.position.copy(S),d.visible=f.visible=!1,u.visible=!0,g.visible=!1,u.userData.yon(S,0,1),l.userData.yenile(S,0,1,!0);let y=_.autoClear;_.autoClear=!0,M.update(_,b),_.autoClear=y,d.visible=f.visible=!0},kup(_,b){g.visible=_,u.visible=!_,_&&(g.position.set(b.x,b.y-.45,b.z),l.userData.yenile(b,0,1,!0))},kare(_,b,x){u.userData.yon(_.position,b,x),l.userData.yenile(_.position,b,x),l.userData.m.uniforms.uT.value=d.userData.U.uT.value=(performance.now()-m)/1e3}}}function Tv(i=12e3){let t=new Float32Array(i*12),e=new Float32Array(i*12),n=new Uint32Array(i*6);for(let f=0;f<i;f++){let p=f*4;n.set([p,p+2,p+1,p+1,p+2,p+3],f*6)}let s=new pe,r=new kt(t,3),a=new kt(e,3);r.setUsage(qn),a.setUsage(qn),s.setAttribute("position",r),s.setAttribute("u",a),s.setIndex(new kt(n,1));let o=new Nt({uniforms:{...oe},transparent:!0,depthWrite:!1,side:ae,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8,blending:Di,blendSrc:Cu,blendDst:oo,vertexShader:"attribute vec3 u; varying vec3 vU; varying vec3 vP; void main(){ vU = u; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:$t+`varying vec3 vU; varying vec3 vP;
    // kesit: kenarda kabaran dudak, i\xE7eride bas\u0131k taban ve di\u015Fler. x: 0..1 en, y: yol boyu (m)
    float yuz(vec2 q){ float x = q.x, d = min(x, 1.-x); float ic = smoothstep(.13, .22, d), du = exp(-pow((d-.09)/.05, 2.)); float s = x < .5 ? 1. : -1., t = fract(q.y*26.+s*(x-.5)*1.6), b = smoothstep(.10, .22, t)*smoothstep(.72, .60, t), sol = smoothstep(.02, .05, abs(x-.5))*smoothstep(.02, .05, abs(abs(x-.5)-.17)); return -ic*.0075+du*.0050+ic*b*sol*.0050; }
    void main(){ float r = length(vP-cameraPosition), g = clamp(vU.z*1.5, 0., 1.)*smoothstep(0., .03, vU.x)*smoothstep(1., .97, vU.x); if (g < .01) discard; vec2 fw = fwidth(vU.xy); float ince = smoothstep(.045, .014, fw.y)*smoothstep(.5, .18, fw.x), e = .012; vec2 q = vU.xy; float h0 = yuz(q), hx = (yuz(q+vec2(e, 0.))-yuz(q-vec2(e, 0.)))/(2.*e*.065), hy = (yuz(q+vec2(0., .0012))-yuz(q-vec2(0., .0012)))/.0024;
      vec3 dx = dFdx(vP), dy = dFdy(vP); vec2 a = dFdx(q), b = dFdy(q); float D = a.x*b.y-a.y*b.x; vec3 T = abs(D) > 1e-12 ? (dx*b.y-dy*a.y)/D : vec3(1., 0., 0.), B = abs(D) > 1e-12 ? (dy*a.x-dx*b.x)/D : vec3(0., 0., 1.); T = normalize(T); B = normalize(B); vec3 n0 = normalize(cross(dy, dx)); if (n0.y < 0.) n0 = -n0;
      vec3 n = normalize(n0-(T*hx+B*hy)*ince*.55); float l0 = max(dot(n0, SUN), .08), l = max(dot(n, SUN), 0.), k = (l*1.55+.30)/(l0*1.55+.30)*mix(1., .86+h0*9., ince); k = mix(k, .90, 1.-ince); gl_FragColor = vec4(vec3(mix(1., clamp(k, .35, 1.45), g*smoothstep(38., 12., r))), 1.); }`}),l=new Lt(s,o);l.frustumCulled=!1,l.renderOrder=1;let c=0,u=5200,h={};s.setDrawRange(0,u*6),l.userData.sinir=f=>{u=Math.min(i,f),s.setDrawRange(0,u*6)};let d=(f,p)=>Rr(f,p)+.004;return l.userData.add=(f,p,v,m,g,_,b,x)=>{let M=h[f];if(!M){h[f]={x:p,z:m,a:x,v:0};return}let S=Math.hypot(p-M.x,m-M.z);if(S<.05)return;if(S>.6){h[f]={x:p,z:m,a:x,v:0};return}let y=(p-M.x)/S,E=(m-M.z)/S,w=Math.abs(y*_-E*g),T=(b*(1-w)+.13*w)*.62,R=c%u;c++;let P=M.v+S,A=[E,-y],D=M.px!==void 0?[M.px,M.pz]:A;[[M.x+D[0]*T,M.z+D[1]*T],[M.x-D[0]*T,M.z-D[1]*T],[p+A[0]*T,m+A[1]*T],[p-A[0]*T,m-A[1]*T]].forEach((U,k)=>t.set([U[0],d(U[0],U[1]),U[1]],R*12+k*3)),e.set([0,M.v,M.a,1,M.v,M.a,0,P,x,1,P,x],R*12),r.addUpdateRange(R*12,12),a.addUpdateRange(R*12,12),r.needsUpdate=!0,a.needsUpdate=!0,h[f]={x:p,z:m,a:x,v:P,px:A[0],pz:A[1]}},l.userData.cut=f=>{delete h[f]},l.userData.clear=()=>{t.fill(0),e.fill(0),r.needsUpdate=a.needsUpdate=!0,c=0;for(let f in h)delete h[f]},l}var{clamp:zR,hash:Av}=vn;function Cp(i=1/46,t=8){let{K:e,N:n,ds:s}=Rn,r=c=>{let u=0;for(let h=-5;h<=5;h++)u+=e[((c+h)%n+n)%n];return u/11},a=0;for(let c=0;c<n;c++)if(Math.abs(r(c))<i*.5&&Math.abs(r(c+12))<i*.5){a=c;break}let o=[],l=null;for(let c=0;c<=n;c++){let u=(a+c)%n,h=r(u),d=Math.abs(h)>i;d&&l&&Math.sign(h)!==l.sign&&(o.push(l),l=null),d?(l||(l={a:c,b:c,sign:Math.sign(h),kmax:0,apex:c}),l.b=c,Math.abs(h)>l.kmax&&(l.kmax=Math.abs(h),l.apex=c)):l&&c-l.b>8&&(o.push(l),l=null)}return l&&o.push(l),o.filter(c=>(c.b-c.a)*s>=t).map(c=>({a:(a+c.a)%n*s,len:(c.b-c.a)*s,apex:(a+c.a)%n*s+(c.apex-c.a)*s,sign:c.sign,R:1/c.kmax}))}function Ao(i){let t=0;for(let e of[-2.6,0,2.6]){let n=ue(i,e),s=ha(n.x,n.z);Math.max(s[0],s[1])>.5&&t++}return t>=2}var Rp=(i,t)=>{let e=ha(i,t);return Math.max(e[0],e[1])>.42};function iE(){let i=[],t=[],e=[],n=[],s=[],c=(d,f,p,v,m,g,_)=>{let b=i.length/3;for(let[x,M]of[[d,0],[f,1],[p,2],[v,3]])i.push(...x),t.push(...m),n.push(g),e.push(..._?_[M]:[0,0]);s.push(b,b+1,b+2,b,b+2,b+3)},u=(d,f,p,v,m,g,_,b)=>{c([d,p,g],[f,p,g],[f,v,g],[d,v,g],[0,0,1],b?0:_,[[0,0],[1,0],[1,1],[0,1]]),c([f,p,m],[d,p,m],[d,v,m],[f,v,m],[0,0,-1],_),c([d,v,g],[f,v,g],[f,v,m],[d,v,m],[0,1,0],_,[[0,1],[1,1],[1,1],[0,1]]),c([d,p,m],[f,p,m],[f,p,g],[d,p,g],[0,-1,0],_),c([f,p,g],[f,p,m],[f,v,m],[f,v,g],[1,0,0],_),c([d,p,m],[d,p,g],[d,v,g],[d,v,m],[-1,0,0],_)};u(-.37,.37,.17,.17+.38,-.008,.008,1,!0);for(let d of[-1,1])u(d*.26-.01,d*.26+.01,-.1,.17+.38-.04,-.008-.02,-.008,2,!1);let h=new pe;return h.setAttribute("position",new fe(i,3)),h.setAttribute("normal",new fe(t,3)),h.setAttribute("uv",new fe(e,2)),h.setAttribute("k",new fe(n,1)),h.setIndex(s),h}function sE(){let i=new ta(.017,.02,.44,8,1).translate(0,.14,0),t=i.attributes.position.count;return i.setAttribute("k",new fe(new Float32Array(t).fill(3),1)),i}var rE=`attribute vec4 iA; attribute vec4 iB; attribute float k; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 p = position, n = normal; float ct = cos(iB.y), st = sin(iB.y); p.yz = vec2(p.y*ct+p.z*st, -p.y*st+p.z*ct); n.yz = vec2(n.y*ct+n.z*st, -n.y*st+n.z*ct);
  float c = cos(iA.w), s = sin(iA.w); vec3 w = vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c)+iA.xyz; vN = vec3(n.x*c+n.z*s, n.y, -n.x*s+n.z*c); vP = w; vU = uv; vK = k; vB = iB; vY = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,aE=$t+`uniform float uMirror; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; float d = length(vP-cameraPosition); vec3 alb; const vec3 OR = vec3(1.42,.33,.045), WH = vec3(1.02,1.03,1.05);
  if (vK < .5){ vec2 q = vec2(vB.x > 0. ? vU.x : 1.-vU.x, vU.y-.5); float t = q.x*2.55+abs(q.y)*1.5+.18; float f = abs(fract(t)-.5), w = fwidth(t)*.9+.004; float ch = smoothstep(.25-w, .25+w, f);
    alb = mix(OR, WH, ch); vec2 e = min(vU, 1.-vU)*vec2(.58, .31); float fr = 1.-smoothstep(.010, .016, min(e.x, e.y)); alb = mix(alb, WH, fr); alb *= .93+.10*h12(floor(vU*vec2(46., 25.))+vB.z*7.);
    alb = mix(alb, KIR, smoothstep(.93-.05*h12(vec2(floor(vU.x*30.), vB.z)), .985, vU.y)*.9); }               // \xFCst kenarda kar
  else if (vK < 1.5) alb = mix(vec3(.30,.26,.21), KIR, smoothstep(.5, .9, n.y));
  else if (vK < 2.5) alb = vec3(.16,.14,.12);
  else { alb = mix(OR, WH, step(.245, vY)*step(vY, .305)); alb = mix(alb, KIR, smoothstep(.345, .36, vY)); }
  float ao = mix(.62, 1., smoothstep(-.02, .22, vP.y)); gl_FragColor = vec4(haze(alb*ISARET*(amb(n)*ao+gunes(vP, n)), d), 1.); }`;function Pp(){let i=Cp(),t=[],e=[],n=(o,l)=>Av(o*7+3,l);i.forEach((o,l)=>{let c=-o.sign,u=o.R<17?3.5:4.6,h=o.a-9,d=o.apex+Math.max(4,(o.a+o.len-o.apex)*.45),f=0;for(let p=h;p<=d;p+=u,f++){if(!Ao(p))continue;let v=c*(Qe+1.22),m=ue(p,v);if(!Rp(m.x,m.z))continue;let g=-m.tx*.8+-c*-m.tz*.6,_=-m.tz*.8+-c*m.tx*.6;t.push([m.x,ni(m.x,m.z),m.z,Math.atan2(g,_)+(n(l,f)-.5)*.16,o.sign,-.07-.08*n(f,l+9),n(l+31,f),0])}o.s0=h,o.s1=d;for(let p=o.apex-6;p<=o.apex+6.01;p+=3){if(!Ao(p))continue;let v=o.sign*(Qe+.42),m=ue(p,v);Rp(m.x,m.z)&&e.push([m.x,ni(m.x,m.z),m.z,n(l,p)*6.28,0,(n(p,l)-.5)*.14,n(l+5,p),0])}});for(let o=4;o<qe;o+=9)if(!(!Ao(o)||i.some(l=>De(o,l.s0-6)>0&&De(o,l.s1+6)<0)||De(o,we.s0-10)>0&&De(o,we.s1+6)<0||Math.abs(De(o,bn))<5))for(let l of[-1,1]){let c=ue(o,l*(Qe+.42));Rp(c.x,c.z)&&e.push([c.x,ni(c.x,c.z),c.z,n(o,l+3)*6.28,0,(n(l+5,o)-.5)*.12,n(o,l+7),0])}let s=new Ye,r=new Nt({side:ae,uniforms:{uMirror:Ps,...oe},vertexShader:rE,fragmentShader:aE}),a=(o,l)=>{if(!l.length)return;let c=new mn;c.index=o.index;for(let f in o.attributes)c.setAttribute(f,o.attributes[f]);let u=new Float32Array(l.length*4),h=new Float32Array(l.length*4);l.forEach((f,p)=>{u.set(f.slice(0,4),p*4),h.set(f.slice(4,8),p*4)}),c.setAttribute("iA",new Be(u,4)),c.setAttribute("iB",new Be(h,4)),c.instanceCount=l.length;let d=new Lt(c,r);d.frustumCulled=!1,d.layers.enable(Pn),s.add(d)};return a(iE(),t),a(sE(),e),s.userData={corners:i,boards:t.length,posts:e.length},s}var oE=ce.kapi||[82,144,262,341];function Ip(){let i=[];for(let t of oE)for(let e=0;e<=24;e++){let n=t+(e&1?1:-1)*Math.ceil(e/2)*.5;if(Ao(bn+n)&&Ao(bn+n-1.5)&&Ao(bn+n+1.5)){i.push(n);break}}return i}function lE(i){let t=document.createElement("canvas"),e=128;t.width=e*(i+1),t.height=e;let n=t.getContext("2d"),s=new vl(t);s.colorSpace=Jn,s.anisotropy=4;let r=()=>{n.fillStyle="#f2f5f7",n.fillRect(0,0,t.width,e),n.fillStyle="#16191c";for(let a=0;a<4;a++)for(let o=0;o<4;o++)o+a&1&&n.fillRect(o*32,a*32,32,32);n.textAlign="center",n.textBaseline="middle",n.font='700 112px "Barlow Condensed","Arial Narrow",Arial,sans-serif';for(let a=1;a<=i;a++)n.fillStyle="#f0521a",n.fillRect(a*e,0,e,11),n.fillRect(a*e,e-11,e,11),n.fillRect(a*e,0,11,e),n.fillRect(a*e+e-11,0,11,e),n.fillStyle="#16191c",n.fillText(String(a),a*e+e/2,e/2+8);s.needsUpdate=!0};r();try{document.fonts.load('700 112px "Barlow Condensed"').then(r,()=>{})}catch{}return s}function Dp(i){let t=[0,...Ip()],e=[],n=[],s=[],r=[],a=[],o=[],l=Qe+.58,c=1.92,u=.24,h=(g,_,b,x,M)=>(e.push(...g),n.push(..._),s.push(...b),r.push(...x),a.push(...M),e.length/3-1);t.forEach((g,_)=>{let b=bn+g,x=ue(b),M=[x.tx,x.tz],S=[-x.tz,x.tx],y=[];for(let P of[-1,1]){let A=ue(b,P*l),D=ni(A.x,A.z),B=(Av(_*5+2,P+3)-.5)*.05,U=[A.x+S[0]*(P*.03+B),D+c,A.z+S[1]*(P*.03+B)];y.push(U);let k=e.length/3,N=6;for(let[Rt,Xt]of[[0,.026],[1,.021]])for(let te=0;te<=N;te++){let It=te/N*6.2832,ee=Math.cos(It),qt=Math.sin(It);h([A.x+(U[0]-A.x)*Rt+ee*Xt,D-.12+(c+.12+.05)*Rt,A.z+(U[2]-A.z)*Rt+qt*Xt],[ee,0,qt],[0,Rt*(c+.17)],[0,0,_,0],M)}for(let Rt=0;Rt<N;Rt++)o.push(k+Rt,k+Rt+N+1,k+Rt+1,k+Rt+1,k+Rt+N+1,k+Rt+N+2);let F=-P*.3,H=-M[0]*Math.cos(F)+S[0]*Math.sin(F)*1,Y=-M[1]*Math.cos(F)+S[1]*Math.sin(F)*1,W=Y,tt=-H,q=.23,O=D+1.02,Z=.012,rt=A.x+H*.036,it=A.z+Y*.036,ht=(Rt,Xt,te)=>[rt-W*Rt*q+H*te,O+Xt*q*2,it-tt*Rt*q+Y*te],Gt=_/t.length,xt=1/t.length,mt=e.length/3;for(let[Rt,Xt]of[[-1,0],[1,0],[1,1],[-1,1]])h(ht(-Rt,Xt,Z),[H,0,Y],[Gt+xt*(Rt*.5+.5),Xt],[3,0,_,0],M);o.push(mt,mt+1,mt+2,mt,mt+2,mt+3),mt=e.length/3;for(let[Rt,Xt]of[[-1,0],[1,0],[1,1],[-1,1]])h(ht(-Rt,Xt,-Z),[-H,0,-Y],[0,Xt],[4,0,_,0],M);o.push(mt,mt+2,mt+1,mt,mt+3,mt+2),mt=e.length/3;let Dt=[[-1,0],[1,0],[1,1],[-1,1]],Tt=[[0,-1,0],[W,0,tt],[0,1,0],[-W,0,-tt]];for(let Rt=0;Rt<4;Rt++){let Xt=Dt[Rt],te=Dt[(Rt+1)%4],It=Tt[Rt];mt=e.length/3,h(ht(-Xt[0],Xt[1],Z),It,[0,Xt[1]],[4,0,_,0],M),h(ht(-te[0],te[1],Z),It,[0,te[1]],[4,0,_,0],M),h(ht(-te[0],te[1],-Z),It,[0,te[1]],[4,0,_,0],M),h(ht(-Xt[0],Xt[1],-Z),It,[0,Xt[1]],[4,0,_,0],M),o.push(mt,mt+2,mt+1,mt,mt+3,mt+2)}}let E=P=>{let A=4*P*(1-P);return[y[0][0]+(y[1][0]-y[0][0])*P,y[0][1]+(y[1][1]-y[0][1])*P-.06-u*A,y[0][2]+(y[1][2]-y[0][2])*P]},w=i?10:20,T=e.length/3;for(let P=0;P<=w;P++){let A=E(P/w);h([A[0],A[1]+.009,A[2]],[-M[0],0,-M[1]],[0,0],[1,0,_,0],M),h([A[0],A[1]-.009,A[2]],[-M[0],0,-M[1]],[0,0],[1,0,_,0],M)}for(let P=0;P<w;P++){let A=T+P*2;o.push(A,A+1,A+2,A+2,A+1,A+3)}let R=32;for(let P=0;P<R;P++){let A=(P+.06)/R,D=(P+.94)/R,B=E(A),U=E(D),k=E((A+D)/2),N=.27;T=e.length/3,h(B,[-M[0],0,-M[1]],[0,0],[2,0,_,P],M),h(U,[-M[0],0,-M[1]],[1,0],[2,0,_,P],M),h([k[0],k[1]-N,k[2]],[-M[0],0,-M[1]],[.5,1],[2,1,_,P],M),o.push(T,T+2,T+1)}});let d=new pe,f=(g,_,b)=>d.setAttribute(g,new fe(_,b));f("position",e,3),f("normal",n,3),f("uv",s,2),f("a",r,4),f("d",a,2),d.setIndex(o);let p={uMirror:Ps,...oe,uT:{value:0},uSira:{value:1},uNo:{value:lE(t.length-1)}},v=new Nt({side:ae,uniforms:p,vertexShader:`attribute vec4 a; attribute vec2 d; uniform float uT; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying vec4 vA; varying float vY;
void main(){ vec3 p = position, n = normal; float ruz = .6+.4*sin(uT*.7+p.x*.05);
  if (a.x > .5 && a.x < 2.5){ float f = uT*5.4-dot(p.xz, vec2(-d.y, d.x))*2.2, s = sin(f)*.62+sin(f*1.71+a.w*1.3)*.38; p.xz += d*((.05+.075*s)*a.y+.018*sin(uT*2.1+a.z))*ruz; p.y += .035*a.y*s*s*ruz; n = normalize(n+vec3(-d.y, .35, d.x)*s*.45*a.y); }
  vN = n; vP = p; vU = uv; vA = a; vY = uv.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:$t+`uniform float uMirror, uSira; uniform sampler2D uNo; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying vec4 vA; varying float vY;
void main(){ vec3 n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; if (vA.x < .5 || vA.x > 2.5) n = normalize(vN); vec3 alb; const vec3 OR = vec3(1.42,.33,.045), WH = vec3(1.02,1.03,1.05); bool dama = vA.z < .5; float sira = step(abs(vA.z-uSira), .5), tek = mod(floor(vA.w+.5), 2.);
  if (vA.x < .5){ float b = step(.5, fract(vY*2.1)); alb = mix(dama ? vec3(.045) : OR, WH, b); }                                       // direk
  else if (vA.x < 1.5) alb = vec3(.10,.09,.08);                                                                                       // ip
  else if (vA.x < 2.5){ alb = dama ? mix(vec3(.05), WH, tek) : mix(mix(vec3(.62,.70,.76), OR, sira), WH, tek); alb *= .94+.12*vU.y; }      // flama: s\u0131radaki kap\u0131 turuncu
  else if (vA.x < 3.5) alb = texture2D(uNo, vU).rgb*1.02;
  else alb = mix(vec3(.30,.26,.21), KIR, smoothstep(.5, .9, n.y));
  float ao = mix(.62, 1., smoothstep(-.02, .22, vP.y)); vec3 is = amb(n); if (vA.x > 1.5 && vA.x < 2.5) is = mix(is, amb(-n), .38);     // ince kuma\u015F arkadan da \u0131\u015F\u0131k ge\xE7irir
  vec3 gd = gunes(vP, n); if (vA.x > 1.5 && vA.x < 2.5) gd = gd*.62+gunes(vP, -n)*.42; gl_FragColor = vec4(haze(alb*ISARET*(is*ao+gd), length(vP-cameraPosition)), 1.); }`}),m=new Lt(d,v);return m.frustumCulled=!1,i||m.layers.enable(Pn),m.userData={U:p,q:t,ucgen:o.length/3},m}var kp=ce.yazi||{ridge:"Rampa",zor:"K\u0131r\u0131k buz",kick:"K\xFC\xE7\xFCk rampa"},cE=ce.haritaRenk,{clamp:Lp,smooth:Rv}=vn,Up=i=>(i%qe+qe)%qe,ic=[255,106,43],uE=[238,246,248],Cv=.028;function hE(){let i=a=>a[0].toLocaleUpperCase("tr")+a.slice(1),t=Cp().map(a=>{let o=Up(a.a-bn);return{q:o,q1:o+a.len*.72,ad:i((a.R<14?"keskin ":a.R>24?"hafif ":"")+(a.sign>0?"sa\u011Fa":"sola"))}}),e=Ze,n=gn,s=we,r=(a,o,l,c)=>{let u=Up(a-bn);t.push({q:u,q1:u+De(o,a),ad:l,s:c})};return r(e.s-e.len,e.s,kp.ridge),r(s.s0,s.s1,kp.zor,1),r(n.s-n.len,n.s,kp.kick),t.sort((a,o)=>a.q-o.q)}function Pv({harita:i,yol:t}){let e=i.querySelector("canvas"),n=i.querySelector("svg"),s=t.querySelector("canvas"),[r,a]=t.querySelectorAll("span"),o=e.getContext("2d"),l=s.getContext("2d"),c=()=>Math.min(window.devicePixelRatio||1,2),u=hE(),h=Ip(),{X:d,Z:f,N:p,ds:v}=Rn,m=1e9,g=-1e9,_=1e9,b=-1e9;for(let O=0;O<p;O++)m=Math.min(m,d[O]),g=Math.max(g,d[O]),_=Math.min(_,f[O]),b=Math.max(b,f[O]);let x=[];for(let O=0;O<p;O+=2){let Z=ue(O*v),rt=ha(Z.x,Z.z);x.push(Lp(Math.max(rt[0],rt[1])*2-.5,0,1))}let M=0,S=0,y=1,E=0,w=0,T=0,R=0,P=-1,A={sira:1,ref:null,ilk:null,tur:[],lap:0},D=h.map(O=>O.toFixed(1)).join(" "),B=(O,Z)=>[E-O*y,w-Z*y];function U(){let O=i.clientWidth,Z=i.clientHeight,rt=s.clientWidth,it=s.clientHeight,ht=c();if(O&&Z&&(O!==M||Z!==S)){M=O,S=Z,e.width=Math.round(O*ht),e.height=Math.round(Z*ht);let Gt=14;y=Math.min((O-Gt*2)/(g-m),(Z-Gt*2)/(b-_)),E=O/2+(m+g)/2*y,w=Z/2+(_+b)/2*y,P=-1}rt&&it&&(rt!==T||it!==R)&&(T=rt,R=it,s.width=Math.round(rt*ht),s.height=Math.round(it*ht))}function k(){let O=o,Z=c(),rt=mt=>B(d[mt%p],f[mt%p]);O.setTransform(Z,0,0,Z,0,0),O.clearRect(0,0,M,S),O.lineJoin=O.lineCap="round";let it=Lp(y*Qe*1.25,3.4,7.5);O.beginPath();for(let mt=0;mt<=p;mt+=2){let Dt=rt(mt);mt?O.lineTo(Dt[0],Dt[1]):O.moveTo(Dt[0],Dt[1])}O.closePath(),O.strokeStyle="rgba(4,20,26,.72)",O.lineWidth=it+3,O.stroke(),O.lineCap="butt",O.lineWidth=it;for(let mt=0;mt<p;mt+=2){let Dt=rt(mt),Tt=rt(mt+2),Rt=x[mt/2|0],Xt=cE||[104+134*Rt,178+68*Rt,196+52*Rt].map(Math.round),te=Tt[0]-Dt[0],It=Tt[1]-Dt[1];O.strokeStyle="rgb("+Xt.join(",")+")",O.beginPath(),O.moveTo(Dt[0]-te*.15,Dt[1]-It*.15),O.lineTo(Tt[0]+te*.15,Tt[1]+It*.15),O.stroke()}let ht=(mt,Dt,Tt,Rt)=>{let Xt=ue(mt,-Dt),te=ue(mt,Dt),It=B(Xt.x,Xt.z),ee=B(te.x,te.z);O.strokeStyle=Tt,O.lineWidth=Rt,O.beginPath(),O.moveTo(It[0],It[1]),O.lineTo(ee[0],ee[1]),O.stroke()},Gt=(it+1)/2/y;O.lineWidth=it,O.strokeStyle="rgb("+ic.join(",")+")",O.setLineDash([2.4,1.9]),O.beginPath();let xt=14;for(let mt=0;mt<=xt;mt++){let Dt=ue(we.s0+De(we.s1,we.s0)*mt/xt),Tt=B(Dt.x,Dt.z);mt?O.lineTo(Tt[0],Tt[1]):O.moveTo(Tt[0],Tt[1])}O.stroke(),O.setLineDash([]);for(let mt of[Ze.s,gn.s])ht(mt,Gt,"rgb("+ic.join(",")+")",2);ht(bn,Gt+2/y,"#fff",4.4),ht(bn,Gt+2/y,"#10181d",1.8),h.forEach((mt,Dt)=>{let Tt=ue(bn+mt),Rt=B(Tt.x,Tt.z),Xt=Dt+1,te=A.sira===Xt,It=A.sira>Xt||A.sira===0;O.beginPath(),O.arc(Rt[0],Rt[1],te?4.4:3.2,0,6.3),O.fillStyle=te?"#fff":It?"#3c7f8d":"#fff",O.fill(),O.lineWidth=te?2.4:1.5,O.strokeStyle=te?"rgb("+ic.join(",")+")":"rgba(4,20,26,.9)",O.stroke()}),P=A.sira}let N=0,F=1;function H(O){let Z=l,rt=c(),it=T,ht=R,Gt=it/2,xt=ht-5;Z.setTransform(rt,0,0,rt,0,0),Z.clearRect(0,0,it,ht),Z.lineJoin="round";let mt=ue(O.s+5),Dt=mt.tx*O.fx+mt.tz*O.fz,Tt=mt.tx*-O.fz+mt.tz*O.fx,Rt=(Yt,G,ye,ne,jt)=>{let dt=Yt.length,ve=Yt[dt-1],Bt=Yt[Math.max(0,dt-4)],Ot=ve[0]-Bt[0],L=ve[1]-Bt[1],C=Math.hypot(Ot,L)||1;Ot/=C,L/=C;let K=ct=>{let at=[],ot=[];for(let j=0;j<dt;j++){let pt=Yt[Math.max(0,j-1)],vt=Yt[Math.min(dt-1,j+1)],z=vt[0]-pt[0],nt=vt[1]-pt[1],ut=Math.hypot(z,nt)||1;z/=ut,nt/=ut;let ft=G*Yt[j][2]+ct;at.push([Yt[j][0]+nt*ft,Yt[j][1]-z*ft]),ot.push([Yt[j][0]-nt*ft,Yt[j][1]+z*ft])}Z.beginPath(),at.forEach((j,pt)=>pt?Z.lineTo(j[0],j[1]):Z.moveTo(j[0],j[1]));let J=ye+ct*1.5,et=ne+ct*1.6;Z.lineTo(ve[0]+L*J,ve[1]-Ot*J),Z.lineTo(ve[0]+Ot*et,ve[1]+L*et),Z.lineTo(ve[0]-L*J,ve[1]+Ot*J);for(let j=dt-1;j>=0;j--)Z.lineTo(ot[j][0],ot[j][1]);Z.closePath()};K(1.7),Z.fillStyle="rgba(4,20,26,.66)",Z.fill(),K(0),Z.fillStyle=jt,Z.fill()};N=Dt<(N===2?-.2:-.42)?2:Dt<(N?.68:.55)?1:0,A.kip=N,Math.abs(Tt)>.15&&(F=Tt>=0?1:-1);let Xt="rgb("+ic.join(",")+")";if(N===1){let Yt=F,G=ht*.27,ye=ht*.3,ne=Gt-Yt*G*.75,jt=[[ne,xt,1],[ne,ye+G,1]];for(let dt=1;dt<=8;dt++){let ve=Math.PI/2*dt/8;jt.push([ne+Yt*G*(1-Math.cos(ve)),ye+G-G*Math.sin(ve),1])}for(let dt=1;dt<=4;dt++)jt.push([ne+Yt*G*(1+.14*dt),ye,1]);return Rt(jt,it*.042,it*.085,it*.098,Xt),[Yt>0?"Sa\u011Fa d\xF6n":"Sola d\xF6n",""]}if(N===2){let Yt=F,G=ht*.2,ye=[];ye.push([Gt-Yt*G,xt,1]),ye.push([Gt-Yt*G,ht*.46,1]);for(let ne=1;ne<=9;ne++){let jt=Math.PI*ne/9;ye.push([Gt-Yt*G*Math.cos(jt),ht*.46-G*Math.sin(jt),1])}return ye.push([Gt+Yt*G,ht*.62,1]),Rt(ye,it*.036,it*.078,it*.09,Xt),["Geri d\xF6n",""]}let te=Lp(12+O.v*2,22,38),It=20,ee=(ht-20)/(te/(1+te*Cv)),qt=[],Ae=0;for(let Yt=0;Yt<=12;Yt++){let G=Math.round((O.s+te*Yt/12)/v)%p;Ae=Math.max(Ae,Math.abs(Rn.K[(G+p)%p]))}for(let Yt=0;Yt<It;Yt++){let G=1+(te-1)*Yt/(It-1),ye=ue(O.s+G,O.d*(1-Rv(0,14,G))),ne=ye.x-O.x,jt=ye.z-O.z,dt=ne*-O.fz+jt*O.fx,ve=ne*O.fx+jt*O.fz,Bt=1/(1+Math.max(ve,-5)*Cv),Ot=Gt+dt*ee*Bt,L=Math.max(9,xt-ve*ee*Bt),C=.45+.55*Bt,K=qt[Yt-1],ct=it*.1+5,at=Ot<ct?ct:Ot>it-ct?it-ct:Ot;if(K&&at!==Ot){let ot=(at-K[0])/(Ot-K[0]||1);qt.push([at,K[1]+(L-K[1])*ot,C]);break}qt.push([at,L,C])}let We=Rv(1/30,1/13,Ae);return Rt(qt,it*.047,it*.088,it*.098,"rgb("+uE.map((Yt,G)=>Math.round(Yt+(ic[G]-Yt)*We)).join(",")+")"),null}function Y(O,Z){for(let it of u){if(O>it.q1)continue;let ht=it.q-O;return ht<7?[it.ad,""]:ht>75?["D\xFCz",""]:[it.ad,Math.round(ht/5)*5+" m"]}let rt=qe-O;return rt>75?["D\xFCz",""]:[Z?"Biti\u015F":"Tur sonu",Math.max(5,Math.round(rt/5)*5)+" m"]}let W="",tt=0,q=[];return{noktalar(O){q.forEach(Z=>Z.remove()),q=O.map(Z=>{let rt=document.createElement("i");return rt.className="nokta",rt.style.background=Z,i.insertBefore(rt,n),rt})},nokta(O,Z,rt){let it=q[O];if(!it||!M)return;let ht=B(Z,rt);it.style.transform="translate("+ht[0].toFixed(1)+"px,"+ht[1].toFixed(1)+"px)"},S:A,KAPI:h,OLAY:u,boyut:U,zemin:O=>x[Math.round(Up(bn+O)/v)%p>>1],basla(O){let Z=O&&O.k===D?O:{};A.sira=h.length?1:0,A.tur=[],A.lap=1,A.ref=Z.u||null,A.ilk=Z.i||null,P=-1},kayit(){let O=Z=>Z&&{l:+Z.l.toFixed(3),a:Z.a.map(rt=>+rt.toFixed(3))};return A.ref||A.ilk?{k:D,u:O(A.ref),i:O(A.ilk)}:void 0},tur(O){let Z=A.lap++===1?"ilk":"ref";A.tur.length===h.length&&(!A[Z]||O<A[Z].l)&&(A[Z]={l:O,a:A.tur}),A.tur=[],A.sira=h.length?1:0},kapi(O,Z){let rt=A.sira;if(!rt||O<h[rt-1])return null;A.tur.push(Z),A.sira=rt<h.length?rt+1:0;let it=A.lap===1?A.ilk:A.ref||A.ilk;return{n:rt,sure:Z,fark:it?Z-it.a[rt-1]:null}},kare(O,Z=!0){if(!Z||((!M||!T||++tt%30===0)&&U(),!M||!T))return;P!==A.sira&&k();let rt=B(O.x,O.z);n.style.transform="translate("+rt[0].toFixed(1)+"px,"+rt[1].toFixed(1)+"px) rotate("+(Math.atan2(-O.yon[0],O.yon[1])*57.2958).toFixed(1)+"deg)";let it=H(O)||Y(O.q,O.son);it[0]+it[1]!==W&&(W=it[0]+it[1],r.textContent=it[0],a.textContent=it[1]&&" "+it[1])}}}var an={BOYA:0,SIYAH:1,PSIYAH:2,LASTIK:3,CELIK:4,ALU:5,EKIRMIZI:6,EMAVI:7,EALTIN:8,GRI:9,CAM:10,CAMS:11,LENS:12,LED:13,STOP:14,SINYAL:15,JANT:16,VURGU:17,YAYT:18,KROM:19,KARBON:20,PIRINC:21,KIRMIZI:22,KABLO:23,ETIKET:24,KUMAS:25,TURUNCU:26,SARI:27,AHSAP:28,ICMAT:29,KASK:30,YESIL:31,HARF:32,ZIMPARA:33,MAVIP:34},ga=[[.6,.1,.03,.42,0,1],[.021,.0215,.0235,.5,0,0],[.01,.0105,.012,.2,0,.6],[.03,.03,.0315,.74,0,0],[.46,.455,.45,.3,1,0],[.76,.77,.79,.26,1,0],[.78,.04,.026,.24,1,.2],[.02,.115,.56,.24,1,.2],[1,.44,.058,.24,1,.2],[.115,.12,.13,.36,1,0],[.0045,.006,.008,.06,0,1],[.02,.03,.035,.04,0,1],[.55,.57,.6,.1,0,1],[.95,.95,.92,.2,0,.5],[.36,.008,.006,.12,0,1],[.8,.22,.01,.12,0,1],[.76,.765,.76,.36,0,.35],[.8,.8,.76,.36,0,.6],[.7,.7,.7,.3,0,.7],[.86,.87,.88,.05,1,0],[.017,.0175,.019,.34,0,1],[.74,.52,.22,.28,1,0],[.52,.018,.014,.45,0,.15],[.012,.012,.013,.42,0,.2],[.5,.5,.5,.34,0,.5],[.03,.031,.035,.92,0,0],[.78,.17,.015,.5,0,.1],[.82,.5,.02,.48,0,.1],[.3,.165,.07,.62,0,.1],[.013,.0135,.015,.85,0,0],[.8,.8,.78,.25,0,1],[.045,.2,.06,.5,0,.1],[.56,.56,.54,.62,0,0],[.03,.031,.034,.88,0,0],[.02,.16,.55,.48,0,.1]];var fE=Zt?Pn:2,dE=Zt?"vec3(.70,.735,.78)":"(KIR*1.05)",pE=Zt?"vec3(.72,.76,.82)":"(KIR*1.1)",Iv=i=>{let t=String(+(+i).toFixed(4));return/[.e]/.test(t)?t:t+"."},mE=`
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
}`,gE=$t+`
uniform samplerCube uEnv; uniform sampler2D uBoya, uKab, uParca, uGolge; uniform vec3 uAcc, uG; uniform float uBrake, uSnow, uMirror, uYer; uniform vec4 uAr; uniform vec4 uTk; uniform float uSol, uKat;       // uSol: kameran\u0131n \xF6n\xFCn\xFC kapatan rakip silinir (1 tam g\xF6r\xFCn\xFCr); uKat: resmin \xF6rnek say\u0131s\u0131
varying vec3 vP, vN, vL; centroid varying vec3 vLi; varying vec2 vUv; centroid varying float vA; flat varying int vM; flat varying int vE; uniform vec4 uLas; uniform vec3 uEks; uniform vec2 uKarY; uniform float uHiz;
#ifdef TEKER
varying vec3 vRd;
#endif
const vec4 MA[${ga.length}] = vec4[${ga.length}](${ga.map(i=>`vec4(${i.slice(0,4).map(Iv)})`).join(",")});
const vec2 MB[${ga.length}] = vec2[${ga.length}](${ga.map(i=>`vec2(${i.slice(4,6).map(Iv)})`).join(",")});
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
  if (m == ${an.BOYA} || m == ${an.CAM}){ vec4 t = texture2D(uBoya, vUv);
#ifdef KABARTI
    if (m == ${an.BOYA}){ vec2 dx = dFdx(vUv), dy = dFdy(vUv); float h0 = texture2D(uKab, vUv).r, hx = texture2D(uKab, vUv+dx).r-h0, hy = texture2D(uKab, vUv+dy).r-h0; vec3 sx = dFdx(vP), sy = dFdy(vP), r1 = cross(sy, n), r2 = cross(n, sx); float D = dot(sx, r1); n = normalize(abs(D)*n-sign(D)*(hx*r1+hy*r2)*.00115); }
#endif
 if (m == ${an.BOYA}){ alb = t.rgb*t.rgb; ro = mix(.40, .55, t.a); co = mix(1., .25, t.a); cr = .02+.05*gur(l*.045)*gur(l*.13); float w = smoothstep(6., 1.5, fw)*.016; vec3 q = l*.055; nv0 = n; nc = normalize(n+w*(vec3(gur(q), gur(q+31.), gur(q+67.))-.5)); } }   // vakumla \xE7ekilmi\u015F kabuk: yans\u0131ma hafif\xE7e dalgalan\u0131r
  else if (m == ${an.ETIKET}){ vec4 t = texture2D(uParca, vUv); alb = t.rgb*t.rgb; }
  else if (m == ${an.VURGU}) alb = uAcc;
  else if (m == ${an.SIYAH}){ float q = gur(l*.55)-.5; ro += q*.16*smoothstep(3., .6, fw)+.05*(gur(l*.07)-.5); alb *= .88+.35*gur(l*.09); }
  else if (m == ${an.LASTIK}){ alb *= .75+.6*gur(l*.12); ro += .08*(gur(l*.4)-.5); }
  else if (m == ${an.KARBON}){ vec3 an = abs(vN); vec2 q = l.xy; vec2 c = floor(q/2.4); float k = mod(c.x+c.y*1., 4.) < 2. ? 1. : -1.; float s = smoothstep(2.2, .5, fw); alb *= 1.+.75*k*s; n = normalize(n+(k > 0. ? vec3(.10,0,0) : vec3(0,.10,0))*s); }
  else if (m == ${an.STOP}) em = alb*(.25+uBrake*4.2);
  else if (m == ${an.LED}) em = vec3(2.3,2.4,2.35);
  vec3 Li = max(vLi, vec3(0.));      // \u0131\u015F\u0131k \xFC\xE7genin i\xE7inden okunur (centroid): kenar pikselinde d\u0131\u015Fa ta\u015F\u0131p siyah nokta b\u0131rakmas\u0131n
#ifdef TEKER
  // d\xF6n\xFC\u015F bulan\u0131kl\u0131\u011F\u0131: h\u0131zl\u0131 d\xF6nen teker \xE7evresel ayr\u0131nt\u0131s\u0131n\u0131 yitirir, yaln\u0131z yar\u0131\xE7apa ve ene ba\u011Fl\u0131 g\xF6r\xFCn\xFCr
  float rr = length(vL.yz)*1000.; { vec3 rd = normalize(vRd), tg = cross(uEks, rd); n = normalize(n-tg*dot(n, tg)*uHiz); nc = n; float lu = max(ao, .05); float dis = smoothstep(uLas.x-uLas.y*1.3, uLas.x-uLas.y*.9, rr); float or_ = mix(lu, .60, uHiz*dis); Li *= or_/lu; ao = or_; if (m == ${an.HARF}) alb = mix(alb, vec3(.055), min(uHiz*1.08, 1.))${Zt?"":"*.50"}; }
#endif
#if defined(TEKER) && defined(GUNESLI)
  if (m == ${an.CELIK} && rr > uLas.x-uLas.y*2.2){ alb = vec3(.034); me = 0.; ro = .86; co = 0.; }      // buz \xE7ivileri kumda yok: di\u015F kau\xE7u\u011Fu gibi g\xF6r\xFCn\xFCr
#endif
  if (uMirror > .5){      // buzdaki yans\u0131ma: ince ayr\u0131nt\u0131 yok, yaln\u0131z ortalama renk
#ifdef TEKER
    if (m == ${an.LASTIK}) alb = mix(alb, vec3(.60,.63,.67), .10+.25*uSnow);
#endif
  } else { // kar: tekerin di\u015Fleri aras\u0131na s\u0131k\u0131\u015F\u0131r, g\xF6vdenin alt\u0131na ve arkas\u0131na serpilir
    vec3 kp = l; float kar = 0., q = gur(kp*.055)*.46+gur(kp*.17)*.33+gur(kp*.55)*.21; vec3 kn = n;
#ifdef TEKER
    if (m == ${an.LASTIK} || m == ${an.HARF} || m == ${an.CELIK}){ float ol = 1.-smoothstep(uLas.x-uLas.y*.95, uLas.x-uLas.y*.12, rr), sr = smoothstep(uLas.x-uLas.y*2.6, uLas.x-uLas.y*1.05, rr); float s = mix(.10*ol+.03, .40*ol+.06, sr); float o = smoothstep(.84, 1.06, q*.80+s+uSnow*.50), sb = mix(.09, .24, sr); kar = mix(o, smoothstep(.40, 1.05, sb+uSnow*.62)*.50, min(uHiz*1.08, 1.))${Zt?"":"*.50"}; }
    else { float s = smoothstep(uLas.z*.55, uLas.z, rr)*.10+.10*(1.-ao); kar = smoothstep(.86, 1.10, q*.75+s+uSnow*.40)*.85; kar = mix(kar, .12*uSnow, uHiz); }
#else
    { float al = 1.-smoothstep(uKarY.x, uKarY.y, l.y), ar = max(-dot(n, vec3(uAr.z, 0., uAr.w)), 0.), us = smoothstep(.55, .95, n.y);
#ifndef GOVDE
      al = .72; ar = .3;
#endif
      float s = al*(.30+.30*ar)+us*.07*(1.-al); kar = smoothstep(.80, 1.12, q*.80+s*(.55+.45*uSnow)+uSnow*.27)*(.55+.40*al); if (m == ${an.LED} || m == ${an.STOP} || m == ${an.LENS} || m == ${an.SINYAL}) kar *= .35; if (m == ${an.ICMAT}) kar *= .5; }
#endif
    if (kar > .004){ float e = gur(kp*.9)*.5+gur(kp*2.1)*.5; alb = mix(alb, ${dE}*(.82+.30*e), kar); ro = mix(ro, .78, kar); me *= 1.-kar; co *= 1.-kar; em *= 1.-.6*kar; n = normalize(n+(vec3(gur(kp*.8+9.), gur(kp*.8+27.), gur(kp*.8+51.))-.5)*.5*kar*smoothstep(2.5, .6, fw)); }
  }
  float nv = max(dot(n, V), .02), nvc = max(dot(nc, V), .02); vec3 R = reflect(-V, n), Rc = reflect(-V, nc);
  vec3 F0 = mix(vec3(m == ${an.BOYA} ? .004 : .04), alb, me), dif = alb*(1.-me)*Li*(1.+.35*alb*(1.-ao)); vec2 E = brdf(ro, nv); float so = clamp(pow(nv+ao, exp2(-16.*ro-1.))-1.+ao, 0., 1.); so = mix(so, 1., .06);
  vec3 c = dif+cevre(vP, R, ro)*(F0*E.x+E.y)*so;
  if (co > 0.){ float f0 = m == ${an.BOYA} ? .058 : .045, Fc = (f0+(1.-f0)*pow(1.-nvc, 5.))*co, sc = clamp(pow(nvc+ao, exp2(-16.*cr-1.))-1.+ao, 0., 1.); c = c*(1.-Fc)+cevre(vP, Rc, cr)*Fc*mix(sc, 1., .08); }
#ifdef GUNESLI
  // do\u011Frudan g\xFCne\u015F: mat pay, p\xFCr\xFCzl\xFC parlama, cilada keskin parlama. G\xF6lge: arac\u0131n kendisi ve \xF6b\xFCr ara\xE7lar (g\xF6lge haritas\u0131), kayalar (yerin pi\u015Fmi\u015F g\xF6lgesi)
  { float nl = max(dot(n, SUN), 0.), gs = golgeSabit(vP)*golgeArac(vP+normalize(vN)*.007); gs *= smoothstep(.02, .30, ao); if (gs > .002){ vec3 Hh = normalize(SUN+V); float nh = max(dot(n, Hh), 0.), vh = max(dot(V, Hh), 0.), a2 = max(ro*ro*ro*ro, .0012), dn = nh*nh*(a2-1.)+1.; vec3 Fs = F0+(1.-F0)*pow(1.-vh, 5.); float vis = .25/(mix(nl, 1., ro*.5)*mix(nv, 1., ro*.5)+.05); vec3 g = GUN*nl*(alb*(1.-me)+Fs*min(a2/(dn*dn)*vis, 30.)*.8);
    if (co > 0.){ float nlc = max(dot(nc, SUN), 0.), nhc = max(dot(nc, Hh), 0.), b2 = .0009, dc = nhc*nhc*(b2-1.)+1., Fk = (.04+.96*pow(1.-vh, 5.))*co; g = g*(1.-Fk)+GUN*nlc*Fk*min(b2/(dc*dc)*.25, 60.); } c += g*gs; } }
#endif
  c += em;
#ifdef CAMLI
  // saydam cam: yans\u0131ma + kenardan i\xE7eri y\xFCr\xFCyen k\u0131ra\u011F\u0131; kalan\u0131 arkas\u0131n\u0131 g\xF6sterir
  { float Fg = .075+.925*pow(1.-nvc, 5.), k = 1.-vUv.x, d = gur(l*.16)*.55+gur(l*.5)*.3+gur(l*1.3)*.15, b = smoothstep(.70, 1.18, k*(.62+uSnow*.35)+d*.60)*smoothstep(.0, .25, k); vec3 kr = ${pE}*Li*(.55+.6*d); b *= .82; c = cevre(vP, Rc, .03)*Fg*mix(1., .15, b)+kr*b;
#ifdef GUNESLI
 c += (KIR*1.1*b*max(dot(n, SUN), 0.)+Fg*.9*pow(max(dot(Rc, SUN), 0.), 900.)*14.)*GUN*golgeSabit(vP);
#endif
 gl_FragColor = vec4(c, clamp(Fg+b+.13, 0., 1.))*uSol; return; }
#endif
  gl_FragColor = vec4(haze(c, length(cameraPosition-vP)), kap);
}`,Dv=i=>i>>1^-(i&1);function vE(i){let t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=t.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),s=4+e,r={};for(let a in n.p){let{o,v:l,f:c,s:u,n:h}=n.p[a],d=s+o,f=(R,P)=>{let A=new P(l*R);for(let D=0;D<R;D++){let B=0,U=d+D*2*l,k=U+l;for(let N=0;N<l;N++)B=B+Dv(i[U+N]|i[k+N]<<8)|0,A[N*R+D]=B}return d+=2*R*l,A},p=R=>{let P=new Uint8Array(l*R);for(let A=0;A<R;A++){let D=0;for(let B=0;B<l;B++)D=D+Dv(i[d+A*l+B])&255,P[B*R+A]=D}return d+=R*l,P},v=f(3,Int16Array),m=f(2,Int16Array),g=f(2,Uint16Array),_=p(2),b=p(5),x=l<65536?new Uint16Array(c*3):new Uint32Array(c*3),M=0;for(let R=0;R<c*3;R++){let P=0,A=0,D;do D=i[d++],P|=(D&127)<<A,A+=7;while(D&128);x[R]=M-P,P||M++}let S=new Float32Array(l*3),y=new Uint8Array(l*4),E=new Uint8Array(l*4),w=u/32767;for(let R=0;R<l*3;R++)S[R]=v[R]*w;for(let R=0;R<l;R++){for(let P=0;P<4;P++)y[R*4+P]=b[R*5+P];E[R*4]=b[R*5+4],E[R*4+1]=_[R*2],E[R*4+2]=_[R*2+1]}let T=new pe;T.setAttribute("position",new kt(S,3)),T.setAttribute("nr",new kt(m,2,!0)),T.setAttribute("uv",new kt(g,2,!0)),T.setAttribute("tt",new kt(y,4,!0)),T.setAttribute("gm",new kt(E,4,!1)),T.setIndex(new kt(x,1)),r[a]=T}return{p:r,h:n,base:s}}async function xE(i){return i[0]===31&&i[1]===139?new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):i}function kv(i,t,e,n){let r=new Mi(24,{type:on}),a=new hi(.3,9e3,r);a.layers.mask=e.layers.mask,a.position.copy(e.position);let o=i.autoClear;i.autoClear=!0,a.update(i,t),i.autoClear=o;let l=new Uint16Array(576*4),c=new Float32Array(576*4),u=()=>({A:Array.from({length:4},()=>[0,0,0,0]),b:[[0,0,0],[0,0,0],[0,0,0],[0,0,0]]}),h=u(),d=u(),f=(v,m,g,_)=>{let b=[1,m[0],m[1],m[2]];for(let x=0;x<4;x++){for(let M=0;M<4;M++)v.A[x][M]+=b[x]*b[M]*_;for(let M=0;M<3;M++)v.b[x][M]+=b[x]*g[M]*_}};for(let v=0;v<6;v++){i.readRenderTargetPixels(r,0,0,24,24,l,v);for(let m=0;m<l.length;m++)c[m]=Zs.fromHalfFloat(l[m]);for(let m=0;m<24;m++)for(let g=0;g<24;g++){let _=2*(g+.5)/24-1,b=2*(m+.5)/24-1,x=Math.sqrt(1+_*_+b*b),M=1/(x*x*x),y=[[1,-b,-_],[-1,-b,_],[_,1,b],[_,-1,-b],[_,-b,1],[-_,-b,-1]][v].map(T=>T/x),E=(m*24+g)*4,w=[Math.min(c[E],4),Math.min(c[E+1],4),Math.min(c[E+2],4)];y[1]>0?(f(h,y,w,M),f(d,y,w,M)):f(d,y,n,M)}}r.dispose();let p=v=>{let m=v.A.map((g,_)=>[...g,...v.b[_]]);for(let g=0;g<4;g++){let _=g;for(let b=g+1;b<4;b++)Math.abs(m[b][g])>Math.abs(m[_][g])&&(_=b);[m[g],m[_]]=[m[_],m[g]];for(let b=0;b<4;b++)if(b!==g){let x=m[b][g]/m[g][g];for(let M=g;M<7;M++)m[b][M]-=x*m[g][M]}}return m.map((g,_)=>[g[4]/g[_],g[5]/g[_],g[6]/g[_]])};return{u:p(h),b:p(d)}}var sc=new V,yE=new V(0,1,0),ln=new V,Ds=new V,ks=new V,_E=(i=255,t=255,e=255,n=255)=>{let s=new wn(new Uint8Array([i,t,e,n]),1,1);return s.needsUpdate=!0,s},ME=()=>{let t=new Uint8Array(32768),e=1234567;for(let s=0;s<t.length;s++)e=Math.imul(e^e>>>15,2246822519)+2654435769|0,t[s]=e>>>13&255;let n=new ja(t,32,32,32);return n.format=Li,n.type=pn,n.minFilter=n.magFilter=Re,n.wrapS=n.wrapT=n.wrapR=vs,n.unpackAlignment=1,n.generateMipmaps=!1,n.needsUpdate=!0,n},Wh=class{constructor(t,e,n,s){this.rn=t,this.getir=s,this.hafif=!!s.hafif,this.kay={},this.dosya={};let r=c=>new de().set(c[1][0],c[2][0],c[3][0],c[1][1],c[2][1],c[3][1],c[1][2],c[2][2],c[3][2]),a=c=>new V(...c);this.U={uEnv:{value:e},uGur:{value:ME()},uA0:{value:a(n.u[0])},uA1:{value:r(n.u)},uB0:{value:a(n.b[0])},uB1:{value:r(n.b)},uG:{value:a(n.g)},uMirror:Ps,...oe,uParca:{value:_E(120,120,120)}};let o=this.golge=new Jr(new Uint8Array(5120*s.sira.length).fill(255),64,80,s.sira.length);o.format=Li,o.type=pn,o.magFilter=Re,o.minFilter=je,o.generateMipmaps=!0,o.unpackAlignment=1,o.needsUpdate=!0,this.boyaS=new xi,this.boyaC=new Ii(-1,1,1,-1,0,1),this.boyaU={b:{value:null},c:{value:null},r0:{value:new V},r1:{value:new V}};let l=new Lt(new $i(2,2),new Nt({uniforms:this.boyaU,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D b, c; uniform vec3 r0, r1; varying vec2 v; void main(){ vec3 m = texture2D(b, v).rgb; vec4 s = texture2D(c, v); vec3 k = mix(r0, r1, m.r); k = mix(k, vec3(.0095,.010,.0115), m.g); vec3 t = mix(s.rgb/12.92, pow((s.rgb+.055)/1.055, vec3(2.4)), step(.04045, s.rgb)); k = mix(k, t*.92, s.a); gl_FragColor = vec4(sqrt(k), m.b); }"}));l.frustumCulled=!1,this.boyaS.add(l)}_al(t,e){return this.dosya[t]||(this.dosya[t]=e().catch(n=>{throw delete this.dosya[t],n}))}_model(t,e){return this._al(t+e,()=>this.getir.bin("arac-"+t+e+".json").then(xE).then(vE))}_temel(t){return this._al(t+":",async()=>{let e=this.hafif?"-h":"",[n,s,r,a]=await Promise.all([this._model(t,"-h"),...["b","c","y"].map(v=>this.getir.resim(t+"-"+v+e+".webp"))]),o=n.h,l=o.golge,c=o.yuva,u=v=>Uint8Array.from(atob(v),m=>m.charCodeAt(0)),h=(v,m,g)=>{let _=new wn(v,m,g,Li,pn);return _.minFilter=_.magFilter=Re,_.unpackAlignment=1,_.needsUpdate=!0,_},d=u(l.d),f=h(d,l.nx,l.nz),p=h(u(c.d),c.nf,c.ny);return f.generateMipmaps=!0,f.minFilter=je,p.wrapS=vs,this.golge.image.data.set(d,5120*this.getir.sira.indexOf(t)),this.golge.needsUpdate=!0,this.kay[t]={h:o,p:[null,n.p,null],b:s,c:r,y:a,golge:f,yuva:p}})}async yukle(t){let e=await this._temel(t);return!this.hafif&&!e.p[0]&&(e.p[0]=(await this._model(t,"")).p),e}async yukleRakip(t){let e=await this._temel(t);return e.p[2]||(e.p[2]=(await this._model(t,"-u")).p),e}bosalt(t){for(let e in this.kay){let n=this.kay[e];for(let s of n.p)if(s)for(let r in s)s[r].dispose();for(let s of[n.b,n.c,n.y,n.golge,n.yuva])s.dispose()}this.kay={},this.dosya={},this.hafif=t}hazir(t){let e=this.kay[t];return!!e&&(this.hafif||!!e.p[0])}hazirRakip(t){let e=this.kay[t];return!!e&&!!e.p[2]}boya(t,e,n){let s=[...e,...n].join();if(t.renk===s)return;t.renk=s;let r=this.rn,a=this.boyaU;a.b.value=t.b,a.c.value=t.c,a.r0.value.set(...e),a.r1.value.set(...n);let o=r.getRenderTarget(),l=r.autoClear;r.setRenderTarget(t.rt),r.autoClear=!1,r.render(this.boyaS,this.boyaC),r.setRenderTarget(o),r.autoClear=l}},rc=class{constructor(t,e=!1){this.depo=t,this.rakip=e,this.arac={},this.a=null,this.sec=null,this.U={...t.U,uAcc:{value:new V(.86,.85,.8)},uBrake:{value:0},uSnow:{value:.35},uYer:{value:0},uAr:{value:new re(0,0,0,1)},uSol:{value:1},uKat:{value:1}},this.g=new Ye,this.duz=[-1,-1],this.pv=null}yukle(t){return this.rakip?this.depo.yukleRakip(t):this.depo.yukle(t)}hazir(t){return this.rakip?this.depo.hazirRakip(t):this.depo.hazir(t)}kur(t){let e=this.depo.kay[t],{h:n,b:s,c:r,y:a}=e,o={id:t,K:e,h:n,b:s,c:r,gv:new Ye,renk:"",parca:[]},l=this.rakip?s.image.width>>1:s.image.width;o.rt=new $e(l,l,{depthBuffer:!1,generateMipmaps:!0,minFilter:je,magFilter:Re,anisotropy:8});let c={...this.U,uBoya:{value:o.rt.texture},uKab:{value:a},uGolge:{value:e.golge},uYuva:{value:e.yuva},uYuvaK:{value:0},uHiz:{value:0},uEks:{value:new V(1,0,0)},uTk:{value:new re(1,0,1,1)},uLas:{value:new re(n.r,n.dis||5,n.rj||n.r*.6,0)},uKarY:{value:new wt(n.yw-n.r+40,n.yw+n.r*.75)}},u=(v,m={})=>new Nt({uniforms:{...c,...m},defines:v,vertexShader:mE,fragmentShader:gE,side:ae}),h=o.m=u({}),d=u({KABARTI:1,GOVDE:1}),f=v=>e.p[1][v]||e.p[0]&&e.p[0][v],p=(v,m)=>{let g={ad:v,mt:m,matrix:new _e,L:[null,null,null],ayna:v==="govde"||v==="cam"||!!m.defines.TEKER};return o.parca.push(g),g};if(p("govde",d),f("cam")){let v=u({CAMLI:1});v.transparent=!0,v.depthWrite=!1,v.blending=Di,v.blendSrc=ji,v.blendDst=Qi,v.blendSrcAlpha=oo,v.blendDstAlpha=ji,p("cam",v)}return o.w=[0,1,2,3].map(v=>{let m=v<2?"on":"arka",g={value:new re(1,0,v%2?-1:1,n.hw*.001)},_={value:0},b={value:new V(1,0,0)},x=p(f("teker_"+m)?"teker_"+m:"teker",u({TEKER:1},{uTk:g,uYuvaK:{value:v<2?0:1},uHiz:_,uEks:b})),M={t:x,tk:g,hz:_,ek:b,e:void 0,iki:{}};f("porya_"+m)&&(M.porya=p("porya_"+m,h));for(let S in n.bag[m])!S.startsWith("amor")&&f(S)&&!(n.dingil&&(S==="rot"||S==="saft"))&&(M.iki[S]=p(S,h));return M.am=["amor","amor2"].filter(S=>n.bag[m][S]).map(S=>({k:S,o:[p("amU_"+m,h),p("amA_"+m,h),p("yay_"+m,h)]})),M}),n.dingil&&(o.din=["on","arka"].map(v=>{let m=n.bag[v],g={o:p("dingil_"+v,h),iki:{}};v==="on"&&f("cekme")&&(g.cek=p("cekme",h));for(let _ of["saft","rot"])m[_]&&f(_)&&(g.iki[_]=p(_,h));return g})),o.gv.visible=!1,this.g.add(o.gv),o}_agac(t){for(let e of t.parca)for(let n=0;n<3;n++)if(!e.L[n]&&t.K.p[n]&&t.K.p[n][e.ad]){let s=e.L[n]=new Lt(t.K.p[n][e.ad],e.mt);s.matrix=e.matrix,s.matrixAutoUpdate=!1,s.frustumCulled=!1,s.visible=!1,e.mt.transparent&&(s.renderOrder=5),t.gv.add(s)}t.say=t.K.p.filter(Boolean).length}duzey(t,e){let n=this.sec;if(!n)return;let s=n.say!==n.K.p.filter(Boolean).length;if(s&&this._agac(n),!(!s&&this.duz[0]===t&&this.duz[1]===e&&n.az===this.depo.hafif)){this.duz=[t,e],n.az=this.depo.hafif;for(let r of n.parca){let a=r.L,o=a[t]||(t===0?a[1]:null),l=n.az&&!r.ayna?null:a[e]||(e===2&&r.ayna?a[1]:null);for(let c of a)c&&(c.layers.mask=(c===o?1<<Tr:0)|(c===l?1<<fE:0),c.visible=c.layers.mask!==0)}}}kay(t){let e=this.sec,n=this.a&&this.a.fiz;if(!e||!n)return[0,0];let s=e.kayma||(e.kayma=[e.h.tw*.001-n.tw,e.h.wb*.001-n.wb]);return[t%2?-s[0]:s[0],t<2?s[1]:-s[1]]}bosalt(){for(let t in this.arac){let e=this.arac[t];this.g.remove(e.gv),e.rt.dispose();for(let n of e.parca)n.mt.dispose()}this.arac={},this.sec=null,this.duz=[-1,-1]}silik(t,e){let n=this.sec,s=t<.999;if(this.U.uSol.value=t,this.U.uKat.value=Math.max(1,e),n&&!!n.sil!==s){n.sil=s;for(let r of n.parca)r.mt.transparent||(r.mt.alphaToCoverage=s)}}showAll(t){for(let e in this.arac)this.arac[e].gv.visible=t||this.arac[e]===this.sec}setCar(t,e,n){if(this.a=t,this.col=e||this.col,this.acc=n||this.acc,!this.hazir(t.id))return this.sec=null,this.showAll(!1),this.yukle(t.id).then(()=>{this.a===t&&(this.setCar(t),this.geldi&&this.geldi(t.id))},r=>{console.warn(r),this.a===t&&this.gelmedi&&this.gelmedi(t.id)}),!1;let s=this.sec=this.arac[t.id]||(this.arac[t.id]=this.kur(t.id));this.duz=[-1,-1],this.duzey(...this.rakip?[1,2]:this.depo.hafif?[1,1]:[0,1]),this.showAll(!1),this.depo.boya(s,this.col,this.acc),this.U.uAcc.value.set(...this.acc);for(let r of s.w)r.h=void 0;return this.pv=null,!0}_iki(t,e,n,s){ln.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]);let r=ln.length();ln.divideScalar(r),Ds.crossVectors(ln,yE).normalize(),ks.crossVectors(Ds,ln);let a=r/s;t.matrix.set(ln.x*a,ks.x,Ds.x,e[0],ln.y*a,ks.y,Ds.y,e[1],ln.z*a,ks.z,Ds.z,e[2],0,0,0,1)}update(t,e,n=0){let s=this.sec;if(!s)return;let r=this.g,a=this.a,o=a.fiz,l=s.h,c=.001;r.position.set(t.p[0],t.p[1],t.p[2]),r.quaternion.set(t.q[0],t.q[1],t.q[2],t.q[3]);let u=this.U;u.uBrake.value+=((t.brk>.1?1:0)-u.uBrake.value)*Math.min(1,e*18),u.uYer.value=n,sc.set(0,0,1).applyQuaternion(r.quaternion);{let d=Math.hypot(sc.x,sc.z)||1;u.uAr.value.set(t.p[0],t.p[2],sc.x/d,sc.z/d)}for(let d=0;d<4;d++){let f=s.w[d],p=t.wh[d].e;f.h=f.h===void 0?p:f.h+(p-f.h)*Math.min(1,e*45)}{let d=0;for(let f of s.w)d=Math.max(d,f.h-o.e0-(l.pay||60)*c);for(let f of s.w)f.e=f.h-d;d>0&&(ks.set(0,d,0).applyQuaternion(r.quaternion),r.position.add(ks))}let h=l.dingil?[0,1].map(d=>{let f=o.drop+s.w[d*2].e,p=o.drop+s.w[d*2+1].e,v=Math.atan2(f-p,2*l.tw*c);return{y:(f+p)/2,a:v,c:Math.cos(v),s:Math.sin(v)}}):null;for(let d=0;d<4;d++){let f=s.w[d],p=d%2?-1:1,v=d<2,m=v?"on":"arka",g=l.bag[m],_=(v?l.wb:-l.wb)*c,b=h&&h[v?0:1],x=b?b.y+p*b.s*l.tw*c:o.drop+f.e,M=x-l.yw*c,S=v?t.steer:0,y=Math.cos(S),E=Math.sin(S),w=p*l.tw*c*(b?b.c:1),T=b?b.a:p*-(f.e-o.e0)*(l.kamber||0),R=Math.cos(T),P=Math.sin(T),A=t.wh[d].ang,D=Math.cos(A),B=Math.sin(A),U=[R*y,-P,R*E,P*y,R,P*E,-E,0,y];f.porya&&f.porya.matrix.set(U[0]*p,U[1],U[2],w,U[3]*p,U[4],U[5],x,U[6]*p,U[7],U[8],_,0,0,0,1);{let H=p>0?1:-1,Y=D,W=B*H,tt=[H,0,0,0,Y,-W,0,H*W,H*Y];if(f.t.matrix.set(U[0]*tt[0]+U[1]*tt[3]+U[2]*tt[6],U[0]*tt[1]+U[1]*tt[4]+U[2]*tt[7],U[0]*tt[2]+U[1]*tt[5]+U[2]*tt[8],w,U[3]*tt[0]+U[4]*tt[3]+U[5]*tt[6],U[3]*tt[1]+U[4]*tt[4]+U[5]*tt[7],U[3]*tt[2]+U[4]*tt[5]+U[5]*tt[8],x,U[6]*tt[0]+U[7]*tt[3]+U[8]*tt[6],U[6]*tt[1]+U[7]*tt[4]+U[8]*tt[7],U[6]*tt[2]+U[7]*tt[5]+U[8]*tt[8],_,0,0,0,1),f.tk.value.set(Y,W,H,l.hw*c),f.ek.value.set(U[0],U[3],U[6]).applyQuaternion(r.quaternion),e>0){let q=Math.abs(A-(f.a0??A))/e/60,O=Math.min(1,Math.max(0,(q*(l.nd||20)/6.283-.35)/1.9));f.a0=A,f.hz.value+=(O*O*(3-2*O)*.9-f.hz.value)*Math.min(1,e*14)}}let k=(H,Y=p)=>[H[0]*Y*c,H[1]*c,H[2]*c],N=(H,Y=p)=>{let W=H[0]*Y*c,tt=(H[1]-l.yw)*c;return[W*b.c-tt*b.s,b.y+W*b.s+tt*b.c,H[2]*c]},F=H=>{let Y=(H[0]-l.tw)*p*c,W=H[2]*c-_;return[w+Y*y+W*E,H[1]*c+M,_-Y*E+W*y]};for(let H in f.iki){let Y=k(g[H][0]),W=b?N(g[H][1]):H==="rot"?F(g[H][1]):[g[H][1][0]*p*c,g[H][1][1]*c+M,g[H][1][2]*c];H==="rot"&&(Y[0]-=S*.022),this._iki(f.iki[H],Y,W,l.boy[H]*c)}for(let{k:H,o:Y}of f.am){let W=g[H],tt=k(W[0]),q=b?N(W[1]):k(W[1]);b||(q[1]+=M*(W[1][0]-g.alt[0][0])/(g.alt[1][0]-g.alt[0][0])),ln.set(tt[0]-q[0],tt[1]-q[1],tt[2]-q[2]);let O=ln.length();ln.divideScalar(O),Ds.set(-ln.z*ln.x,-ln.z*ln.y,1-ln.z*ln.z).normalize(),ks.crossVectors(ln,Ds);let[Z,rt]=l.yay[m].map(ht=>ht*c),it=(ht,Gt,xt)=>ht.matrix.set(ks.x,ln.x*xt,Ds.x,Gt[0],ks.y,ln.y*xt,Ds.y,Gt[1],ks.z,ln.z*xt,Ds.z,Gt[2],0,0,0,1);it(Y[0],tt,1),it(Y[1],q,1),it(Y[2],[q[0]+ln.x*rt,q[1]+ln.y*rt,q[2]+ln.z*rt],Math.max(.2,(O-Z-rt)/(l.yayL[m]*c))*l.yayL[m])}if(b&&!(d%2)){let H=s.din[v?0:1];H.o.matrix.set(b.c,-b.s,0,0,b.s,b.c,0,b.y,0,0,1,_,0,0,0,1);let Y=-.029*E;H.cek&&H.cek.matrix.set(b.c,-b.s,0,Y*b.c,b.s,b.c,0,b.y+Y*b.s,0,0,1,_,0,0,0,1);for(let W in H.iki){let tt=N(g[W][1],1);W==="rot"&&(tt[0]+=Y*b.c,tt[1]+=Y*b.s),this._iki(H.iki[W],k(g[W][0],1),tt,l.boy[W]*c)}}}}};var Lv={u:[[.3439,.3295,.3192],[.1522,.1413,.1529],[.0455,.2868,.7239],[-.1074,-.1238,-.1478]],b:[[.3299,.4049,.5546],[.0761,.0706,.0764],[.0608,.1379,.2803],[-.0537,-.0619,-.0739]]},Uv={col:{u:[[.5107,.3963,.3474],[-.0254,-.0761,-.0994],[-.5991,-.4116,-.2245],[.1108,.0796,-.0137]],b:[[.37,.2459,.2015],[-.0127,-.038,-.0497],[-.3133,-.1345,.0224],[.0554,.0398,-.0069]]},orman:{u:[[.1077,.1316,.0227],[.025,.0297,.009],[.0587,.0701,.1456],[-.0076,-.0083,-.0014]],b:[[.1375,.1282,.0794],[.0125,.0148,.0045],[.0066,.0665,.0424],[-.0038,-.0041,-7e-4]]},koy:{u:[[.29,.319,.2413],[.0481,.0577,.1212],[.189,.3035,.6382],[-.015,-.0155,-.0331]],b:[[.3245,.3188,.3292],[.0241,.0288,.0606],[.1136,.266,.4268],[-.0075,-.0078,-.0166]]}};var bE=Zt?"vec3(.90,.93,.96)*(AMB_UP*.80+AMB_SD*.32)":`${As(ce.toz)}*(AMB_UP*.75+AMB_SD*.35+GUN*(.34+.30*pow(max(dot(normalize(vQ-cameraPosition), SUN), 0.), 6.)))`,SE=Zt?"vec3(1.05,1.10,1.15)*AMB_UP":`${As(ce.toz)}*.78*(AMB_UP+GUN*.5)`,Ro=!Zt,ac=ce.su,Np=ac!==void 0,Nv=ce.tozPay||1,qh=class{constructor(t=3600){this.max=t,this.n=0;let e=()=>new Float32Array(t);this.x=e(),this.y=e(),this.z=e(),this.vx=e(),this.vy=e(),this.vz=e(),this.l=e(),this.L=e(),this.s=e(),this.k=new Uint8Array(t),this.r=e();let n=new mn;n.setAttribute("position",new kt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(t*4),this.B=new Float32Array(t*4),this.C=new Float32Array(t*3);let s=(a,o)=>{let l=new Be(a,o);return l.setUsage(qn),l};this.a=s(this.A,4),this.b=s(this.B,4),this.c=s(this.C,3),n.setAttribute("a",this.a),n.setAttribute("b",this.b),n.setAttribute("c",this.c),n.instanceCount=0,this.g=n;let r=new Nt({transparent:!0,depthWrite:!1,blending:Di,blendSrc:ji,blendDst:Qi,uniforms:{tB:{value:null}},vertexShader:`attribute vec4 a; attribute vec4 b; attribute vec3 c; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; varying float vY; varying vec3 vQ; void main(){ vQ = a.xyz; vec4 q = viewMatrix*vec4(a.xyz, 1.); float s = sin(b.y), k = cos(b.y); vec2 e = mat2(k, s, -s, k)*position.xy;
      if (b.z > .5){ vec3 v = mat3(viewMatrix)*c; vec2 d = normalize(v.xy+1e-4); float l = 1.+min(length(v)*b.w, 7.); e = d*position.y*l+vec2(d.y, -d.x)*position.x*.55; } q.xy += e*a.w; vY = a.y+(transpose(mat3(viewMatrix))*vec3(e*a.w, 0.)).y${Ro?"-(b.z < .5 ? c.y : 0.)":""}; vU = position.xy; vB = b; vD = -q.z; vH = a.y; gl_Position = projectionMatrix*q; }`,fragmentShader:$t+`uniform sampler2D tB; varying vec3 vQ; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; varying float vY; void main(){ float r = length(vU); if (r > 1.) discard; float a; vec3 c;
        if (vB.z < .5){ vec3 n = texture2D(tB, vU*.13+vB.y*.37).rgb; float d = 1.-r; a = smoothstep(0., .75, d)*(.30+1.1*smoothstep(.32, .70, n.r+(n.g-.5)*.5)); a *= vB.x*smoothstep(-.002, .055, vY); c = ${bE}; }
        else if (vB.z < 1.5){ a = smoothstep(1., .6, r)*vB.x; c = ${SE}; }
        else { a = smoothstep(1., .3, r)*vB.x*.75; c = ${Np?"mix(vec3(.075,.070,.035), vec3(.92,.95,.86)*(AMB_UP*1.3+GUN*.30), .25+.75*smoothstep(.75, .2, length(vU-vec2(-.25,.3))))":"mix(vec3(.10,.17,.20), vec3(.80,.92,1.05)*AMB_UP*1.25, .35+.65*smoothstep(.75, .2, length(vU-vec2(-.25,.3))))"}; }
        a *= smoothstep(.10, .45, vD); a = clamp(a, 0., 1.); if (a < .004) discard; gl_FragColor = vec4(haze(c, vD)*a, a); }`});this.o=new Lt(n,r),this.o.frustumCulled=!1,this.o.renderOrder=6,this.o.layers.enable(Pn),this.acc=[0,0,0,0],this.sun=0}put(t,e,n,s,r,a,o,l,c){let u=this.n;u>=this.max?u=Math.floor(Math.random()*this.max):this.n++,this.x[u]=t,this.y[u]=e,this.z[u]=n,this.vx[u]=s,this.vy[u]=r,this.vz[u]=a,this.s[u]=o,this.l[u]=0,this.L[u]=l,this.k[u]=c,this.r[u]=Math.random()*6.283}wheel(t,e,n=this.acc,s=1){let r=Math.random;for(let a=0;a<4;a++){let o=t.wh[a];if(!o.on||o.t<0){n[a]=0;continue}let l=o.slip,c=t.speed;if(Np&&(o.yum||o.t===4)){this.su(t,o,a,e,n,s);continue}let u=o.t===2?2.2:o.t===1||o.t===3?1.05:.55,h=(Math.max(0,l-.7)*22+(o.t===2?c*7:c*.9))*u;h=Math.min(h,Ro?30+27*c:230)*s*Nv,n[a]+=h*e;let d=Math.floor(n[a]);n[a]-=d,d>9&&(d=9);let f=t.R,p=f[2],v=f[8],m=f[0],g=f[6];for(let _=0;_<d;_++){let b=-o.sx*(.1+.34*r()),x=-o.sy*(.12+.3*r()),M=.22+.1*l,S=t.v[0]*.3+p*b+m*x+(r()-.5)*M,y=t.v[2]*.3+v*b+g*x+(r()-.5)*M,E=.25+r()*(.35+.2*Math.min(6,l))*(o.t===2?1.35:1),w=r(),T=(r()-.5)*.06,R=(r()-.5)*.06;Ro&&w<.3*Math.min(1,.12+c*.2)?this.put(o.gx+T,.02+o.gy,o.gz+R,S*.8,E*1.1,y*.8,.05+.07*r(),1+1.5*r(),3):w<.68?this.put(o.gx+T,.012+o.gy,o.gz+R,S,E*.75,y,.02+.03*r(),.45+.75*r(),0):this.put(o.gx+T,.012+o.gy,o.gz+R,S*1.35,E*1.5,y*1.35,.0022+.0042*r()**2,.35+.5*r(),1)}}}su(t,e,n,s,r,a){let o=Math.random,l=e.slip,c=t.speed,u=e.yum?1:.16;r[n]+=Math.min(e.yum?340:60,u*(c*46+Math.max(0,l-.5)*34))*a*s;let h=Math.floor(r[n]);r[n]-=h,h>12&&(h=12);let d=t.R,f=d[2],p=d[8],v=d[0],m=d[6],g=Math.min(6,l);for(let _=0;_<h;_++){let b=-e.sx*(.08+.22*o())-.1*c*o(),x=(o()-.5)*(.5+.2*c)+(n%2?.12:-.12)*c*o(),M=o();this.put(e.gx+(o()-.5)*.07,Math.max(e.gy,ac)+.008,e.gz+(o()-.5)*.07,t.v[0]*.42*o()+f*b+v*x,(.35+(.9+.16*c+.1*g)*M*M)*(e.yum?1:.6),t.v[2]*.42*o()+p*b+m*x,.0026+.0085*o()**3,.5+.6*o(),2)}}dal(t,e,n,s){let r=Math.random;for(let a=0;a<150;a++){let o=r()*6.283,l=.25+1.1*r();this.put(t+Math.cos(o)*.13,ac+.01,e+Math.sin(o)*.19,n*.2*r()+Math.cos(o)*l,.6+1.7*r()**1.5,s*.2*r()+Math.sin(o)*l,.003+.01*r()**2.5,.5+.7*r(),2)}}puff(t,e,n,s,r,a,o){a=Math.ceil(a*Nv);let l=Math.random;for(let c=0;c<a;c++){let u=l()*6.283,h=o*(.4+l());this.put(t+Math.cos(u)*.09,e+.015,n+Math.sin(u)*.09,s*.35+Math.cos(u)*h,.2+l()*o*.55,r*.35+Math.sin(u)*h,.03+.05*l(),.5+.7*l(),0),c%2&&this.put(t,e+.02,n,s*.5+Math.cos(u)*h*1.6,.6+l()*o*1.4,r*.5+Math.sin(u)*h*1.6,.003+.005*l(),.6*l()+.3,1)}}splash(t,e,n,s,r){let a=Math.random;for(let o=0;o<260*Math.min(1.3,r);o++){let l=a()*6.283,c=(.3+1.4*a())*(.6+r*.7),u=a()**.6;this.put(t+Math.cos(l)*.14*a(),Yn+.01,e+Math.sin(l)*.2*a(),n*.28*a()+Math.cos(l)*c,(1.1+2.6*u)*(.55+.45*r),s*.28*a()+Math.sin(l)*c,.004+.012*a()**2,.5+.8*a(),2)}for(let o=0;o<40;o++){let l=a()*6.283,c=.4+a();this.put(t+Math.cos(l)*.1,Yn+.03,e+Math.sin(l)*.1,Math.cos(l)*c,.5+1.3*a(),Math.sin(l)*c,.05+.06*a(),.4+.5*a(),0)}}update(t){let{A:e,B:n,C:s}=this,r=0;for(let a=0;a<this.n;a++){let o=this.l[a]+t;if(o>=this.L[a])continue;let l=this.k[a],c=l===0?2.6:l===1?.9:l===3?1.5:.35,u=l===0?1.5:l===3?.25:9.81,h=this.vx[a]*Math.exp(-c*t),d=this.vz[a]*Math.exp(-c*t),f=this.vy[a]*(l===0?Math.exp(-2*t):l===3?Math.exp(-1.6*t):1)-u*t,p=this.y[a]+f*t,v=this.x[a]+h*t,m=this.z[a]+d*t,g=Ro?ni(v,m):0;if(Np&&g<ac&&(g=ac),p<g+.004){if(l===2&&(Ro||Ni(v,m)))continue;p=g+.004,f=l===1?-f*.35:0,h*=.75,d*=.75}this.x[r]=v,this.y[r]=p,this.z[r]=m,this.vx[r]=h,this.vy[r]=f,this.vz[r]=d,this.l[r]=o,this.L[r]=this.L[a],this.s[r]=this.s[a],this.k[r]=l,this.r[r]=this.r[a];let _=o/this.L[a],b=l===0?this.s[a]*(1+4.2*Math.sqrt(_)):l===3?this.s[a]*(1+4.6*Math.sqrt(_)):this.s[a];e[r*4]=v,e[r*4+1]=Math.max(p,g+b*.3),e[r*4+2]=m,e[r*4+3]=b,n[r*4]=l===3?.15*(1-_)**1.5*Math.min(1,o*9):l===0?.3*(1-_)**1.3*Math.min(1,o*26):Math.min(1,(1-_)*3),n[r*4+1]=this.r[a],n[r*4+2]=l===3?0:l,n[r*4+3]=l===2?.55:.3,s[r*3]=h,s[r*3+1]=Ro&&l===0||l===3?g:f,s[r*3+2]=d,r++}this.n=r,this.g.instanceCount=r;for(let[a,o]of[[this.a,4],[this.b,4],[this.c,3]])a.clearUpdateRanges(),a.addUpdateRange(0,Math.max(1,r)*o),a.needsUpdate=!0}clear(){this.n=0}};var Co={motor:{ton:2443.8,oran:[.36,.62,1]},disli:4825,loops:{motor2:{a:.14,P:2.141156,dBA:-24},motor1:{a:2.73116,P:2.207313,dBA:-24},motor0:{a:5.38847,P:2.419281,dBA:-24},disli:{a:8.25775,P:2.078031,dBA:-24},aktar:{a:10.78578,P:4,dBA:-24},kayma:{a:15.23578,P:5,dBA:-24},citir:{a:20.68578,P:4,dBA:-25.6},kar:{a:25.13578,P:6,dBA:-26.4},hava:{a:31.58578,P:7,dBA:-24}},ones:{cat0:[39.03578,.304,0],cat1:[39.43978,.344,0],cat2:[39.88378,.364,0],cat3:[40.34778,.404,0],cat4:[40.85178,.51,0],cat5:[41.46178,.43,0],ping0:[41.99178,2.2,0],ping1:[44.29178,2.2,0],ping2:[46.59178,2.4,0],ping3:[49.09178,2.6,0],ping4:[51.79178,2.6,0],gum0:[54.49178,1.2,0],su0:[55.79178,2.4,-9],su1:[58.29178,1.7,-.3],su2:[60.09178,.8361,-.9],su3:[61.02788,1.0507,-4],tok0:[62.17859,.344,-4.4],tok1:[62.62259,.344,-2.5],tok2:[63.06659,.344,-5.1],tok3:[63.51059,.344,-3.1],tok4:[63.95459,.344,-5.2],carp0:[64.39859,.366,-.5],carp1:[64.86459,.606,0],carp2:[65.57059,.486,0],carp3:[66.15659,.486,0],carp4:[66.74259,.666,0],carp5:[67.50859,.266,0],servo0:[67.87459,.13,0],servo1:[68.10456,.17,0],servo2:[68.37456,.1,0],servo3:[68.57456,.21,0],kar0:[68.88456,.3713,0],kar1:[69.35591,.3713,0],kar2:[69.82725,.3713,0],kar3:[70.29859,.3713,-.9],kar4:[70.76994,.3713,0],bip:[71.24128,.4244,0],say:[71.76569,.24,0],basla:[72.10569,.85,0],tur:[73.05569,1.6,0],turiyi:[74.75569,1.8,0],bitis:[76.65569,2.9489,0],rekor:[79.70462,3.3328,0],can:[83.13747,3.1587,0],kab:[86.39619,2.7,0],ters:[89.19619,.47,0],vuu:[89.76619,.4261,0],gum1:[90.29225,.5268,-6.5],gum2:[90.91906,.5413,-9.8],tik:[91.56034,.0971,-.8],sec:[91.75747,.0496,0],cik:[91.90706,.061,0]},ruzgar:{P:40},kaynak:["125401","151470","262770","263913","269251","321412","364700","444017","444018","455105","504585","52143","52146","52147","52148","52149","52150","52151","655958","723999","impact-sounds","interface-sounds","kenney","oga"]};var cn={bpm:143,olcu:1.678321678,blok:8,son:96,fs:48e3,kare:1152,bayt:384,bas:10321,kareler:6732};var as=cn.olcu,Po=.008,Xh=.003,EE=2.5,Fv=5,Fp=i=>Math.pow(10,i/20),wE=as/4,Kh=as/2,oc=3*Kh,zv=[0,.5,1],TE=Fp(-5),Yh=class{constructor(){this.raw=null,this.c=null,this.par=[],this.blok=new Map,this.sinir=5,this.im={a:40,t:0},this.m="",this.izg=0,this.vurus=-9,this.ikinci=!1,this.islak=!1,this.durak=!1,this.duzey=2,this.sayac=0;try{let t=localStorage.getItem("buzrc.muzik");t!==null&&+t>=0&&+t<=2&&(this.duzey=+t)}catch{}}kur(t,e){let n=(l,c)=>{let u=t.createGain();return u.gain.value=l,u.connect(c),u},s=l=>{let c=t.createBiquadFilter();return c.type="lowpass",c.frequency.value=700,c.Q.value=.55,c.connect(l),c};this.c=t,this.par=[],this.duz=n(zv[this.duzey],e),this.kisma=n(1,this.duz),this.hal=n(0,this.kisma);let r=s(this.hal),a=s(r);this.f=[a.frequency,r.frequency],this.gir=a,this.tavan=Math.min(2e4,t.sampleRate*.45);let o=this.m;this.m="",o&&this.mod(o)}yukle(t){this.raw=t,this.tik()}kare0(t){return Math.max(0,Math.floor((cn.bas+t*cn.blok*as*cn.fs)/cn.kare)-Fv)}coz(t){let e=this.blok.get(t);if(e)return e.son=++this.sayac,e.p;if(!this.raw||!this.c)return null;let n=this.kare0(t),s=Math.min(cn.kareler,Math.ceil((cn.bas+(t+1)*cn.blok*as*cn.fs)/cn.kare)+Fv),r=this.raw.slice(n*cn.bayt,s*cn.bayt);if(e={buf:null,son:++this.sayac,p:null},this.blok.set(t,e),e.p=new Promise((a,o)=>{let l=this.c.decodeAudioData(r,a,o);l&&l.catch&&l.catch(o)}).then(a=>{e.buf=a},a=>{console.warn("m\xFCzik par\xE7as\u0131 \xE7\xF6z\xFClemedi",t,a),e.bozuk=!0}),this.blok.size>this.sinir){let a=null;for(let[o,l]of this.blok)l.buf&&o!==t&&(!a||l.son<a[1].son)&&(a=[o,l]);a&&this.blok.delete(a[0])}return e.p}sonraki(t){return this.m==="menu"||this.m==="bitti"?t>=56||t<40?40:t:this.m==="son"?t>=cn.son?64:t:t===80&&!this.ikinci?(this.ikinci=!0,0):t>=cn.son?0:t}koy(t,e,n,s){let r=this.c,a=Math.floor(t/cn.blok+1e-9),o=r.createBufferSource(),l=r.createGain(),c=n-Xh-Po,u=n+(e-t)*as,h=Math.max(r.currentTime,c),d=(cn.bas+t*as*cn.fs-this.kare0(a)*cn.kare)/cn.fs+(h-n);o.buffer=s,o.connect(l),l.connect(this.gir),l.gain.setValueAtTime(0,h),l.gain.linearRampToValueAtTime(1,h+Po),l.gain.setValueAtTime(1,u-Xh-Po),l.gain.linearRampToValueAtTime(0,u-Xh),o.start(h,Math.max(0,d)),this.par.push({a:t,b:e,t:n,te:u,s:o,g:l}),this.izg=n+(Math.ceil(t-1e-9)-t)*as}kes(t){for(let e of this.par)if(!(e.te<=t+.001)){if(e.t>=t-.001){e.g.disconnect();try{e.s.stop()}catch{}}else{let n=Math.max(this.c.currentTime,t-Xh-Po);e.g.gain.cancelScheduledValues(n),e.g.gain.setValueAtTime(1,n),e.g.gain.linearRampToValueAtTime(0,n+Po);try{e.s.stop(n+Po+.01)}catch{}}e.te=Math.min(e.te,t)}this.par=this.par.filter(e=>e.te>e.t)}gecis(t,e){this.kes(e),this.im={a:t,t:e},this.tik()}olcuBasi(t=.05){let e=this.c.currentTime+t;return this.izg+Math.ceil((e-this.izg)/as-1e-6)*as}sekizlik(t=.02){if(!this.c||!this.calar())return 0;let e=this.c.currentTime,n=wE/2;return this.izg+Math.ceil((e+t-this.izg)/n)*n-e}calar(){if(!this.c||!this.duzey)return!1;let t=this.c.currentTime;return this.par.some(e=>e.t<=t&&e.te>t)}tik(){let t=this.c;if(!t||!this.raw||!this.m)return;let e=t.currentTime;this.par.length&&this.par[0].te<e-.3&&(this.par=this.par.filter(n=>n.te>e-.3));for(let n=0;n<6&&this.im.t<e+EE;n++){let s=this.im;if(s.t<e+.012){let l=Math.ceil(s.a+1e-9)-s.a||1;s.a+=l,s.t+=l*as,Math.abs(s.a%cn.blok)<1e-6&&(s.a=this.sonraki(s.a)),n--;continue}let r=Math.floor(s.a/cn.blok+1e-9),a=this.blok.get(r);if(!a||!a.buf){if(a&&a.bozuk){this.raw=null;return}this.coz(r);break}a.son=++this.sayac;let o=(r+1)*cn.blok;this.koy(s.a,o,s.t,a.buf),this.im={a:this.sonraki(o),t:s.t+(o-s.a)*as}}this.coz(Math.floor(this.im.a/cn.blok+1e-9))}hazirla(...t){for(let e of t)this.coz(e)}renk(t){let e=this.c;if(!e)return;let n=e.currentTime,s=this.m,r=this.durak?[480,-11,.1]:this.islak?[360,0,.05]:s==="menu"?[900,-2,.3]:s==="bitti"?[3200,-2,.5]:s==="say"?[this.tavan,0,.3]:[this.tavan,0,.16];for(let l of this.f){let c=Math.max(60,l.value);l.cancelScheduledValues(n),l.setValueAtTime(c,n),s==="say"&&!this.durak?l.exponentialRampToValueAtTime(r[0],n+(t||.4)):l.setTargetAtTime(r[0],n,r[2])}let a=this.hal.gain,o=a.value;a.cancelScheduledValues(n),a.setValueAtTime(o,n),a.setTargetAtTime(TE*Fp(r[1]),n,s==="say"?.12:r[2])}kis(t,e=.12,n=.22){if(!this.c)return;let s=this.kisma.gain,r=this.c.currentTime;if(s.cancelAndHoldAtTime)s.cancelAndHoldAtTime(r);else{let a=s.value;s.cancelScheduledValues(r),s.setValueAtTime(a,r)}s.setTargetAtTime(Fp(-t),r,.012),s.setTargetAtTime(1,r+e,n)}mod(t){let e=this.m;if(t===e&&t!=="say")return;this.m=t;let n=this.c;if(!n)return;let s=n.currentTime;if(t==="menu")this.islak=!1,this.par.length?this.gecis(40,this.olcuBasi()):this.im={a:40,t:s+.08},this.hazirla(5,6,7,8);else if(t==="say"){let r=s+.04;this.islak=!1,this.ikinci=!1,this.vurus=r+oc,this.gecis(62.5,r),this.hazirla(7,8)}else t==="yaris"?Math.abs(s-this.vurus)>.6&&this.gecis(64,s+.015):t==="son"?this.gecis(63,this.olcuBasi()):t==="bitti"&&(this.islak=!1,this.kis(10,2.3,.6),this.gecis(40,this.olcuBasi(.4)));this.renk(oc),this.tik()}sayimYeri(){return this.c&&this.m==="say"&&this.par.length?oc-(this.vurus-this.c.currentTime):null}su(t){t!==this.islak&&(this.islak=t,this.renk())}dur(t){t!==this.durak&&(this.durak=t,this.renk())}setDuzey(t){this.duzey=t;try{localStorage.setItem("buzrc.muzik",String(t))}catch{}this.c&&this.duz.gain.setTargetAtTime(zv[t],this.c.currentTime,.06)}};var zp=i=>Math.pow(10,i/20),Ge=(i,t,e)=>Math.min(e,Math.max(t,i)),si=(i,t,e)=>{let n=Ge((e-i)/(t-i),0,1);return n*n*(3-2*n)},He=(i,t)=>i+Math.random()*(t-i),Zh=[0,.42,1],AE=-24,Bv=Co.motor.oran,RE=Co.motor.ton,CE=3.83,PE=.72,Ov={perde:1,motor:1,disli:1,aktar:1,top:17.2,tok:1,alt:.35},$h=class{constructor(){this.level=2,this.ok=!1,this.raw=null,this.err="",this.v=Ov,this.rs=0,this.st=0,this.servoT=0,this.wet=0,this.pingT=14,this.live=!1,this.bik=0,this.th0=0,this.hv=0,this.vu=!1,this.sus=!1,this.uyk=!1,this.muz=new Yh;try{let t=localStorage.getItem("buzrc.ses2");t!==null&&+t>=0&&+t<=2&&(this.level=+t)}catch{}}async load(t){try{let[e,n]=await Promise.all([t("ses.mp3"),t(ce.sesDosya||"ruzgar.mp3")]);this.raw=[e,n];let s=window.AudioContext||window.webkitAudioContext;if(!s){this.err="taray\u0131c\u0131 ses desteklemiyor";return}await this.build(new s)}catch(e){this.err=String(e&&e.message||e),console.warn("ses y\xFCklenemedi",e)}}async loadMuz(t){try{let e=await t("muzik.mp3");this.muz.yukle(e)}catch(e){console.warn("m\xFCzik y\xFCklenemedi",e)}}decode(t,e){return new Promise((n,s)=>{let r=t.decodeAudioData(e.slice(0),n,s);r&&r.catch&&r.catch(s)})}async build(t){let[e,n]=await Promise.all([this.decode(t,this.raw[0]),this.decode(t,this.raw[1])]);this.ctx=t,this.buf=e,this.wbuf=n;let s=e.getChannelData(0),r=Math.min(s.length,Math.round(e.sampleRate*.13)),a=0,o=0;for(let D=0;D<r;D++){let B=Math.abs(s[D]);B>o&&(o=B,a=D)}this.base=o>.12?a/e.sampleRate:.02;let l=(D,B)=>{let U=t.createGain();return U.gain.value=D,U.connect(B),U},c=(D,B,U,k)=>{let N=t.createBiquadFilter();return N.type=D,N.frequency.value=B,N.Q.value=U,N.connect(k),N},u=t.createWaveShaper(),h=2049,d=new Float32Array(h),f=.72;for(let D=0;D<h;D++){let B=D/(h-1)*2-1,U=Math.abs(B);d[D]=Math.sign(B)*(U<=f?U:f+(1-f)*Math.tanh((U-f)/(1-f)))}u.curve=d,u.connect(t.destination),this.btn=l(Zh[this.level]*1.6,u),this.muz.kur(t,u),clearInterval(this.saat),t.startRendering||(this.saat=setInterval(()=>this.muz.tik(),200));let p=t.createDynamicsCompressor();p.threshold.value=-12,p.knee.value=10,p.ratio.value=6,p.attack.value=.005,p.release.value=.18,p.connect(l(zp(-CE),u));let v=this.out=l(0,p),m=this.dog=l(0,u);this.fx=l(1.6,v);let g=t.createDelay(.02);g.delayTime.value=Math.floor(.006*t.sampleRate)/t.sampleRate,g.connect(m),this.fx.connect(l(.3,c("highpass",180,.6,g))),this.inc=l(1.6,v),this.sug=l(1,this.fx),this.ui=l(2.4,v),this.amb=l(1,v),this.far=c("lowpass",1700,.5,l(1.5,v));let _=l(0,v),b=c("peaking",1200,1.5,_),x=c("lowpass",2e3,.6,b),M=c("lowpass",2e3,.6,x);this.mg=_.gain,this.mf=[M.frequency,x.frequency],b.gain.value=-10,this.nt=b.frequency,this.mot=["motor0","motor1","motor2"].map(D=>this.loop(D,M)),this.sub=this.loop("motor2",M);let S=l(0,v),y=c("lowpass",3e3,.5,S);this.gg=S.gain,this.gf=y.frequency,this.gear=this.loop("disli",c("highpass",500,.5,y)),this.gear.g.value=this.gear.k;let E=l(0,v);this.dg=E.gain,this.drv=this.loop("aktar",E),this.drv.g.value=this.drv.k;let w=(D,B)=>{if(!t.createStereoPanner)return B;let U=t.createStereoPanner();return U.pan.value=D,U.connect(B),U},T=this.ty=l(1,v),R=c("highpass",300,.5,T);this.scr=[-.6,.6].map(D=>this.loop("kayma",w(D,R)));let P=c("lowpass",1100,.5,T);this.roll=this.loop("kayma",P),this.rollF=P.frequency,this.crk=this.loop("citir",T),this.snw=this.loop("kar",T),this.air=this.loop("hava",this.amb),this.rk=[0,1,2].map(D=>{let B=null,U=v;t.createStereoPanner&&(B=t.createStereoPanner(),B.connect(v),U=B);let k=l(0,U),N=c("lowpass",2500,.5,k),F=this.loop(D===1?"motor1":"motor2",N),H=this.loop("aktar",N);return F.g.value=F.k,H.g.value=H.k*.8,{g:k.gain,f:N.frequency,p:B&&B.pan,m:F,a:H,o:Bv[D===1?1:2],rs:0,u:9}});let A=c("highpass",120,.7,this.amb);if(this.wind=[0,1].map(D=>{let B=t.createBufferSource();B.buffer=n,B.loop=!0,B.loopStart=.2,B.loopEnd=.2+Co.ruzgar.P;let U=t.createGain();U.gain.value=0,B.connect(U);let k=A;if(t.createStereoPanner){let N=t.createStereoPanner();N.pan.value=D?.75:-.75,N.connect(A),k=N}return U.connect(k),B.start(0,.2+(D?17.3:3.1)),U.gain}),this.dere=null,ce.dereSes){let[D,B]=ce.dereSes,U=(H,Y)=>{let W=t.createBufferSource(),tt=t.createGain();return W.buffer=n,W.loop=!0,W.loopStart=D,W.loopEnd=D+B,W.playbackRate.value=Y,tt.gain.value=0,W.connect(tt),tt.connect(H),W.start(0,D+Math.random()*B*.9),{g:tt.gain,r:W.playbackRate}},k=this.amb,N=null;t.createStereoPanner&&(N=t.createStereoPanner(),N.connect(this.amb),k=N);let F=ue((we.s0+we.s1)/2,0);this.dere={...U(k,1),p:N&&N.pan,x:F.x,z:F.z},this.suT=U(c("highpass",260,.5,T),1.35),this.suIc=0,this.suSon=0}this.ok=!0,this.setLevel(this.level)}loop(t,e){let n=this.ctx,s=Co.loops[t],r=n.createBufferSource(),a=n.createGain();return r.buffer=this.buf,r.loop=!0,r.loopStart=this.base+s.a+.12,r.loopEnd=r.loopStart+s.P,a.gain.value=0,r.connect(a),a.connect(e),r.start(0,r.loopStart+Math.random()*s.P*.9),{g:a.gain,r:r.playbackRate,k:zp(AE-s.dBA)}}play(t,e=1,n=1,s=0,r=0,a=this.fx){if(!this.ok||this.level===0)return;a===void 0&&(a=this.fx);let o=Co.ones[t];if(!o)return;let l=this.ctx,c=l.currentTime+r,u=l.createBufferSource(),h=l.createGain();if(u.buffer=this.buf,u.playbackRate.value=n,h.gain.value=e*zp(-o[2]),u.connect(h),s&&l.createStereoPanner){let d=l.createStereoPanner();d.pan.value=Ge(s,-1,1),h.connect(d),d.connect(a)}else h.connect(a);u.start(c,Math.max(0,this.base+o[0]-.003),o[1]+.006)}any(t,e){return t+Math.floor(Math.random()*e)}start(){if(this.ok){this.uyk=!1;try{if(this.ctx.state!=="running"&&this.ctx.resume){let t=this.ctx.resume();t&&t.catch&&t.catch(()=>{})}}catch{}}}setCar(t){this.v=Object.assign({},Ov,t||{})}setLevel(t){this.level=t;try{localStorage.setItem("buzrc.ses2",String(t))}catch{}if(this.ok){let e=this.ctx.currentTime;this.sus||this.cikis(Zh[t],.05),this.btn.gain.setTargetAtTime(Zh[t]*1.6,e,.02)}}next(){return this.setLevel((this.level+2)%3),this.level}pause(t){this.sus=t,this.muz.dur(t),this.ok&&this.cikis(t?0:Zh[this.level],.04)}cikis(t,e){for(let n of[this.out,this.dog])n.gain.setTargetAtTime(t,this.ctx.currentTime,e)}uyu(t){if(!this.ok||!this.ctx.suspend||this.ctx.startRendering||t===this.uyk)return;this.uyk=t;let e=this.ctx;if(t)setTimeout(()=>{this.uyk&&e.state==="running"&&e.suspend().catch(()=>{})},90);else if(e.state==="suspended"&&e.currentTime>0){let n=e.resume();n&&n.catch&&n.catch(()=>{})}}update(t,e,n){if(!this.ok)return;let s=this.ctx,r=s.currentTime,a=(W,tt,q=.035)=>W.setTargetAtTime(tt,r,q),o=this.v,l=t.speed;this.live=n;let c=n?Ge(t.thr+(t.brk>0&&t.vf<.6?.55*t.brk:0),0,1):0,u=Ge(t.rpm/o.top,0,1.3);this.rs+=(u-this.rs)*(1-Math.exp(-e*22));let h=this.rs;this.wet+=((t.wet?1:0)-this.wet)*(1-Math.exp(-e*(t.wet?9:3)));let d=1-this.wet,f=o.perde*(.17+.9*Math.pow(h,.82))*(1-.035*(1-c)),p=Math.log(f),v=si(Math.log(.4),Math.log(.55),p),m=si(Math.log(.68),Math.log(.9),p),g=[1-v,v*(1-m),v*m];for(let W=0;W<3;W++)a(this.mot[W].r,Ge(f/Bv[W],.25,3),.03),a(this.mot[W].g,Math.sqrt(g[W])*this.mot[W].k,.04);a(this.sub.r,Ge(f*.5,.08,1.5),.03),a(this.sub.g,o.alt*this.sub.k,.05);let _=c>.6&&Math.abs(c-this.th0)<.2;this.th0+=(c-this.th0)*(1-Math.exp(-e*3)),this.bik+=((_?1:0)-this.bik)*(1-Math.exp(-e/(_?2.2:.22)));let b=1-.36*this.bik,x=.26+.74*Math.pow(c,.7),M=this.muz.duzey?.84:1;a(this.mg,n?PE*M*b*o.motor*si(.012,.11,h)*x*(.55+.45*Math.min(1,h))*(.25+.75*d):0,.045),a(this.nt,Ge(RE*f,120,5e3),.03);let S=(650+4700*Math.min(1.1,h)*(.42+.58*c)+700*c)*(.12+.88*d);a(this.mf[0],S,.05),a(this.mf[1],S*1.25,.05),a(this.gear.r,Ge(f*.92,.2,2.6),.03),a(this.gg,n?.24*M*b*o.disli*si(.03,.32,h)*(.5+.5*Math.min(1,h))*(.6+.4*c)*d:0,.05),a(this.gf,1500+5e3*Math.min(1,h),.06),a(this.drv.r,Ge(Math.sqrt(o.perde)*(.78+.47*Math.min(1.1,h)),.6,1.5),.05),a(this.dg,n?.72*M*b*o.aktar*si(.02,.25,h)*(.45+.55*c)*d:0,.05);let y=0,E=0,w=0,T=0,R=0,P=0,A=[0,0];for(let W=0;W<4;W++){let tt=t.wh[W];if(!tt.on)continue;R++;let q=Math.min(9,tt.slip);tt.t===2?w+=1:(P+=q,A[W%2]+=q,tt.t===3?T+=1:tt.t===0?y+=1:E+=1)}let D=0,B=0,U=0;if(!Zt){for(let W of t.wh)W.on&&(W.t===4?B++:W.t===2?(U++,D+=W.yum?1:.7):D+=.42);y=E=T=0,E=B,w=0}let k=P/4,N=(E+T)/4,F=n||l>.5?1:0;if(this.dere){let W=0;for(let rt of t.wh)rt.on&&rt.yum&&W++;D-=W;let tt=this.dere,q=tt.x-t.p[0],O=tt.z-t.p[2],Z=Math.max(0,Math.hypot(q,O)-5);a(tt.g,.95/(1+Math.pow(Z/6.5,2)),.2),tt.p&&a(tt.p,Ge((q*t.R[0]+O*t.R[6])/(Z+7),-.8,.8),.15),a(this.suT.g,F*(2.6*W/4*si(.3,6,l+k*.5)+.55*B/4*si(1,10,l)),.05),a(this.suT.r,Ge(1.15+.045*l,1,1.9),.1),this.suSon-=e,W>this.suIc&&l>1.5&&n&&this.suSon<=0&&(this.suSon=.22,this.suGir(Ge(l/11,.25,.9))),this.suIc=W}for(let W=0;W<2;W++){let tt=this.scr[W],q=A[W]/2;a(tt.g,F*tt.k*(Zt?1.2:.62)*si(.7,6.5,q)*(.75+.5*N)*d,.05),a(tt.r,Ge(.82+.045*q+.008*l+.03*W,.8,1.4)*(Zt?1:.68),.08)}a(this.roll.g,F*this.roll.k*.55*(R/4)*si(.8,13,l)*(y+E+T>0||D>0?1:.3),.07),a(this.roll.r,Ge(.55+.03*l,.5,1.1),.1),a(this.rollF,500+75*l,.1),a(this.crk.g,F*this.crk.k*(Zt?1:.35)*(.55*(E/4)*si(1,10,l)+1.1*(T/4)*(.5+.5*si(0,5,l))),.06),a(this.crk.r,Ge(.85+.02*l,.8,1.3),.1),a(this.snw.g,F*this.snw.k*1.3*((w+D)/4)*si(.4,7,l+k),.05),a(this.snw.r,Ge(.85+.025*l,.8,1.35)*(Zt?1:.74),.1),Zt||(w=U>2?3:0),w>this.sn0&&l>2.5&&n&&this.play(this.any("kar",5),Ge(.25+.05*l,.3,.9),He(.9,1.15),He(-.3,.3)),this.sn0=w,this.hv=R===0&&!t.wet?this.hv+e:0,R?this.vu=!1:n&&!this.vu&&this.hv>.05&&l>4&&t.v[1]>.8&&(this.vu=!0,this.play("vuu",Ge(.6+.08*l,.7,1.4),He(.86,1.04),He(-.15,.15))),this.muz.su(n&&!!t.wet),this.muz.tik(),a(this.air.g,this.air.k*.22*si(2.5,17,l)*(.3+.7*d),.25),a(this.air.r,Ge(.85+.012*l,.8,1.15),.3);let H=ce.sesDosya?1.3:.75+.22*Math.sin(r*.13)+.13*Math.sin(r*.31+1);a(this.wind[0],H,.6),a(this.wind[1],H*.9,.6),this.servoT-=e;let Y=Math.abs(t.steer-this.st)/Math.max(e,.001);this.st=t.steer,n&&Y>2.6&&this.servoT<=0&&!t.wet&&(this.servoT=He(.16,.3),this.play(this.any("servo",4),Ge(.14+.03*Y,.16,.42)*o.motor,He(.92,1.12),0,0,this.inc)),this.pingT-=e*(n?.6+.9*si(3,14,l):.35),this.pingT<0&&(this.pingT=He(11,24),Zt&&this.sing(He(.5,1)))}rakipler(t,e,n){if(!this.ok)return;let s=this.ctx.currentTime;this.rk.forEach((r,a)=>{let o=t[a];if(!o||!n||o.c.wet||o.u>60){if(r.on!==!1&&(r.g.setTargetAtTime(0,s,.08),r.on=!1),!o)return}else r.on=!0;let l=o.a.ses,c=Ge(o.c.thr,0,1),u=Ge(o.c.rpm/l.top,0,1.2);r.rs+=(u-r.rs)*(1-Math.exp(-e*14));let h=e>0?Ge((r.u-o.u)/e,-16,16):0;r.u=o.u,r.d=(r.d||0)+(h-(r.d||0))*Math.min(1,e*5);let d=343/(343-r.d*1.6);r.m.r.setTargetAtTime(Ge(l.perde*(.17+.9*Math.pow(r.rs,.82))/r.o*d,.25,3),s,.05),r.a.r.setTargetAtTime(Ge(Math.sqrt(l.perde)*(.78+.47*r.rs)*d,.6,1.6),s,.06),r.f.setTargetAtTime(Ge((900+4200*r.rs)/(1+o.u/9),220,6e3),s,.08),r.p&&r.p.setTargetAtTime(o.pan,s,.07),r.on&&r.g.setTargetAtTime(.63*l.motor*si(.01,.12,r.rs)*(.4+.6*c)*(.5+.5*Math.min(1,r.rs))/(1+Math.pow(o.u/2.4,1.7)),s,.06)})}sing(t=1,e=0){Zt&&this.play(this.any("ping",5),.3*t,He(.72,1.12),He(-.7,.7),e,this.far)}kirinti(t){let e=3+Math.floor(4*t),n=.03;for(let s=0;s<e;s++)n+=He(.025,.09),this.play(this.any("cat",4),He(.1,.26)*(.55+.6*t),He(1.7,2.7),He(-.6,.6),n)}land(t,e,n=1,s=0){if(e=e||!Zt,n<1){this.play(this.any("tok",5),Ge(.6+.8*t,0,1.4)*n,He(.86,1.08),s),e&&this.play(this.any("kar",5),.6*n,He(.85,1.05),s);return}let r=this.v.tok;this.play(this.any("tok",5),Ge(.82+1.05*t,0,1.9)*r,He(.86,1.08)/(.75+.25*r)),t>.4&&this.play(Math.random()<.5?"gum1":"gum2",Ge(.45+.9*t,0,1.4)*r,He(.86,1.1)),e?this.play(this.any("kar",5),.7+.5*t,He(.85,1.05)):t>.42&&(this.play("gum0",.42+.6*t,He(.85,1.1)),this.kirinti(t),t>.6&&Math.random()<.7&&this.sing(1.3,.12)),this.muz.kis(1.5+3*t,.09,.2)}hit(t,e=He(-.25,.25),n=1,s=!0){this.play(this.any("carp",6),Ge(.36+.38*t,0,.95)*n,He(.88,1.12),e),t>1.4&&this.play("gum1",.7*n,He(.95,1.15),e),s&&this.muz.kis(2+2*Math.min(1.5,t),.08,.2)}crack(t=1){Zt&&(this.play(this.any("cat",6),Ge(.5+.5*t,0,1.05),He(.82,1.25),He(-.35,.35)),Math.random()<.35*t&&this.kirinti(.25))}splash(t=1,e=0){if(t<1){this.play("su0",1.1*t,He(.95,1.05),e),this.play(this.any("cat",6),.5*t,.8,e,.02);return}if(this.ok){let n=this.sug.gain,s=this.ctx.currentTime;n.cancelScheduledValues(s),n.setValueAtTime(1,s),n.setTargetAtTime(.36,s+.55,.1)}this.play("su0",1.35,1,0,0,this.sug),this.play(Math.random()<.5?"su2":"su3",.75,He(.9,1.05),He(-.3,.3),.07),this.play(this.any("cat",6),.65,.8,0,.02),this.play("kab",.4,He(.94,1.06),0,.5),this.muz.kis(5,.3,.35)}suGir(t){this.play(Math.random()<.5?"su2":"su3",.55*t+.12,He(1.05,1.45),He(-.3,.3))}geri(){this.muz.su(!1),this.play("bip",.8,1.12,0,.02,this.ui)}beep(t){this.play(t?"basla":"say",1,1,0,0,this.ui)}arm(){this.play("bip",.9,1,0,0,this.ui)}lap(t,e){this.muz.kis(3,.25,.3),this.play(t?"turiyi":"tur",1.25,1,0,0,this.ui),e&&(this.play("can",.85,1,0,this.muz.sekizlik(.22)||.25),this.muz.mod("son"))}finish(t){this.muz.mod("bitti"),this.play(t?"rekor":"bitis",1.5,1,0,.12,this.ui)}ters(){this.play("ters",1,1,0,0,this.ui)}kapi(t){if(t===null){this.play("sec",1.1,1,0,0,this.ui);return}this.play("sec",1.1,t<=0?1:1.1225,0,0,this.ui),this.play("sec",1.1,t<=0?1.4983:.8909,0,.1,this.ui)}tikla(t=0,e=0){this.play(t===1?"sec":t===2?"cik":"tik",1,Math.pow(2,[0,2,4,7,9,12,14,16][e%8]/12),0,0,this.btn)}};var Kn=[1,.85,.72,.6,.5,.42,.35],IE=[16.67,13.33,11.11,10,8.33,6.94,6.06];function Hv(i,t={}){let e=Kn.length,n=t.budget||42e5,s=g=>{let _=0;for(;_<e-1&&i*Kn[_]*Kn[_]>g*1.06;)_++;return _},r=s(n),a=[],o=0,l=20,c=0,u=0,h=0,d=12,f=-1,p=16.67,v=-1,m=0;return{get scale(){return Kn[r]},get level(){return r},get probing(){return f>=0},get wait(){return d},get ref(){return v},resize(g){let _=i*Kn[r]*Kn[r];i=g,r=s(Math.max(_,1)),a=[],o=0,l=8,c=0,u=0,h=0,f=-1,v=-1},cap(g){return v<0||v>=r||Math.abs(g-33.33)>2.4||Math.abs(m-33.33)>2.4?!1:(r=v,v=-1,a=[],o=0,l=8,c=0,u=0,h=0,f=-1,!0)},feed(g){if(l>0){if(l--,c+=g,c<700)return!1;l=0}a.push(g),o+=g;let _=a.length;if(_<(f>=0?12:30)&&!(o>=1200&&_>=8))return!1;a.sort((S,y)=>S-y);let b=a[_>>1],x=o;a=[],o=0,b<p&&(p=Math.max(6,b));let M=r;if(f>=0)b>Math.max(p*1.13,p+1.6)?(r=f,d=Math.min(300,Math.max(20,d)*3)):d=Math.max(6,d*.5),f=-1,h=0,u=0;else if(b>40&&r<e-1){v<0&&(v=r,m=b);let S=Kn[r]*Kn[r]*15.5/b*1.15,y=Math.min(e-1,r+2);for(;y<e-1&&Kn[y]*Kn[y]>S;)y++;r=y,u=0,h=0}else if(b>19.5&&r<e-1)v<0&&(v=r,m=b),h=0,++u>=2&&(r++,u=0);else{u=0,b<=19.5&&(v=-1);let S=IE.some(y=>Math.abs(p-y)<y*.035);r>0&&S&&b<Math.max(p*1.05,p+.7)?(h+=x/1e3,h>=d&&(f=r,r--,h=0)):h=0}return r!==M?(l=f>=0?6:8,c=0,!0):!1}}}var Bp=new URLSearchParams(location.search),Vv=location.hash||"",Gv=Bp.has("tel")?Bp.get("tel"):(/tel=?([01])/.exec(Vv)||[])[1],DE=i=>{try{return matchMedia(i).matches}catch{return!1}},kE=(navigator.maxTouchPoints||0)>0&&DE("(pointer:coarse)"),os=Gv!=null?Gv!=="0":kE,Wv=Bp.has("olc")||/olc/.test(Vv);function qv(i){let t={steer:0,throttle:0,brake:0,hand:0},e=i.querySelector(".dky"),n=e.firstElementChild,s={gaz:i.querySelector("#dkgaz"),fren:i.querySelector("#dkfren"),el:i.querySelector("#dkel")},r=58,a=new Map,o=null,l=0,c=!1,u=(v,m)=>{let g=null,_=30;for(let b in s){let x=s[b].getBoundingClientRect(),M=Math.hypot(v-x.left-x.width/2,m-x.top-x.height/2)-x.width/2;M<_&&(_=M,g=b)}return g},h=()=>{let v=new Set(a.values());t.throttle=v.has("gaz")?1:0,t.brake=v.has("fren")?1:0,t.hand=v.has("el")?1:0;for(let m in s)s[m].classList.toggle("bas",v.has(m))},d=v=>{let m=v/r,g=Math.abs(m);t.steer=g<.08?0:-Math.sign(m)*Math.pow((g-.08)/.92,1.2),n.style.transform="translateX("+v.toFixed(1)+"px)"},f=(v,m)=>{let g=i.getBoundingClientRect();e.style.left=v-g.left+"px",m!=null&&(e.style.top=m-g.top+"px")},p=v=>{v===o?(o=null,d(0),e.classList.remove("tut"),e.style.left=e.style.top=""):a.delete(v)&&h()};i.addEventListener("pointerdown",v=>{if(v.pointerType==="mouse")return;v.preventDefault();try{i.setPointerCapture(v.pointerId)}catch{}let m=v.clientX,g=v.clientY,_=u(m,g);!_&&o===null&&m<innerWidth/2!==c?(o=v.pointerId,l=m,f(m,g),e.classList.add("tut"),d(0)):(a.set(v.pointerId,_),h())}),i.addEventListener("pointermove",v=>{if(v.pointerId===o){let m=v.clientX-l;m>r?(l=v.clientX-r,m=r,f(l)):m<-r&&(l=v.clientX+r,m=-r,f(l)),d(m)}else if(a.has(v.pointerId)){let m=u(v.clientX,v.clientY);m!==a.get(v.pointerId)&&(a.set(v.pointerId,m),h())}});for(let v of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(v,m=>p(m.pointerId));return i.addEventListener("contextmenu",v=>v.preventDefault()),i.addEventListener("touchstart",v=>v.preventDefault(),{passive:!1}),{S:t,reset(){o=null,a.clear(),h(),d(0),e.classList.remove("tut"),e.style.left=e.style.top=""},get ters(){return c},set ters(v){c=!!v}}}var{clamp:Jh,smooth:va}=vn,jh=i=>Math.atan2(Math.sin(i),Math.cos(i)),LE=(i,t,e,n)=>{let s=i[0]-t,r=(i[1]+e*s)*n,a=Math.exp(-e*n);return i[0]=t+(s+r)*a,i[1]=(i[1]-e*r)*a,i[0]},UE={yon:4.6,yol:.62,ileri:.3,yer:3.4,bak:5,boy:2.6,uzak:2.6,yan:2.2,yatma:2.2,fov:1.8,kar:7,in:3},NE=(i,t)=>{let e=0;for(let[n,s]of[[0,0],[.8,0],[-.8,0],[0,.8],[0,-.8],[1.5,1.5],[-1.5,1.5],[1.5,-1.5],[-1.5,-1.5]])e+=Math.min(ni(i+n,t+s),1);return e/9};function Xv(i=UE){let t={},e={p:[0,0,0],l:[0,0,0],fov:62,yatma:0},n=!0;function s(r,{c:a,P:o,K:l,h0:c,blend:u=1,orbit:h=0,aim:d={nx:0,ny:0},en:f=1.6,fovSimdi:p=62}){let v=(Dt,Tt,Rt)=>n||!t[Dt]?(t[Dt]=[Tt,0],Tt):LE(t[Dt],Tt,Rt,r),m=a.R,g=a.speed,_=a.vf||0,b=Jh(g/13,0,1),x=m[2],M=m[8],S=Math.hypot(x,M)||1;x/=S,M/=S;let y=va(1.2,5,g)*va(0,2,_)*.72;g>.5&&(x=x*(1-y)+a.v[0]/g*y,M=M*(1-y)+a.v[2]/g*y);let E=Math.hypot(x,M)||1;x/=E,M/=E;let w=ue(a.s+1+g*i.ileri),T=va(.35,.85,x*w.tx+M*w.tz)*va(2,6,g)*i.yol;x=x*(1-T)+w.tx*T,M=M*(1-T)+w.tz*T;let R=t.yon&&!n?t.yon[0]:Math.atan2(x,M),P=v("yon",R+jh(Math.atan2(x,M)-R),i.yon),A=Math.sin(P),D=Math.cos(P),B=Zt?0:v("taban",NE(o[0]+A*.5,o[2]+D*.5),3.2),U=Jh(o[1]-c-B,-.05,3),k=v("yer",U>0?U*.3:U,i.yer)+B,N=v("bak",U>0?U*.72:U,i.bak)+B,F=c+N,H=va(-24,-8,De(a.s,we.s0))*(1-va(-2,5,De(a.s,we.s1))),Y=v("boy",(.37-.06*b)*l.yuk*(1-H)+1.02*H,i.boy),W=v("uzak",(.84+.2*b)*l.uzak+.62*H,i.uzak),tt=v("on",1.25+.5*b+.9*H,i.uzak),q=v("bh",.08*l.yuk*(1-H),i.boy),O=v("yan",Jh(-a.w[1]*.075*b,-.2,.2),i.yan),Z=v("fov",62+10*b*b,i.fov),rt=e.p,it=e.l;rt[0]=o[0]-A*W+D*O,rt[1]=k+Y,rt[2]=o[2]-D*W-A*O,it[0]=o[0]+A*tt,it[1]=F+q,it[2]=o[2]+D*tt;let ht=v("nx",d.nx,6),Gt=v("ny",d.ny,6);if(u<1){let Dt=(1.55+.25*Math.sin(h*.7))*l.uzak,Tt=Math.sin(h)*Dt,Rt=-c+(.3+.08*Math.sin(h*.43))*l.yuk,Xt=Math.cos(h)*Dt,te=Math.hypot(Tt,Rt,Xt),It=Math.tan(p*Math.PI/360),ee=u*u*(3-2*u),qt=(Bt,Ot)=>Bt+(Ot-Bt)*ee,Ae=rt[0]-o[0],We=rt[2]-o[2],Yt=Math.atan2(Ae,We),G=t.dolan??jh(Yt-h),ye=t.dolan=G+jh(Yt-h-G),ne=h+ye*ee,jt=qt(Dt,Math.hypot(Ae,We));u<=0&&(t.dolan=void 0),rt[0]=o[0]+Math.sin(ne)*jt,rt[1]=qt(F+Rt,rt[1]),rt[2]=o[2]+Math.cos(ne)*jt,it[1]=qt(F+.04-te*Gt*It,it[1]),Z=qt(50,Z);let dt=ne+Math.PI+jh(P-Yt-Math.PI)*ee,ve=te*ht*It*f*(1-ee);it[0]=o[0]+Math.sin(dt)*tt*ee-Math.cos(ne)*ve,it[2]=o[2]+Math.cos(dt)*tt*ee+Math.sin(ne)*ve}let xt=0,mt=Zt?ni:(Dt,Tt)=>Math.min(ni(Dt,Tt),B+.75);if(u>0)for(let Dt=0;Dt<12;Dt++){let Tt=Dt*.5,Rt=mt(rt[0]+A*Tt,rt[2]+D*Tt)+.16-rt[1];Rt>0&&(xt=Math.max(xt,Rt*(1-va(1.2,5.6,Tt))))}else xt=Math.max(0,mt(rt[0],rt[2])+.16-rt[1]);return rt[1]+=v("kar",xt,xt>(t.kar?t.kar[0]:0)?i.kar:i.in),rt[1]=Math.max(rt[1],mt(rt[0],rt[2])+.09),u>=1&&(t.dolan=void 0),e.fov=Z,e.yatma=v("yatma",Jh(a.beta*.07*b,-.05,.05),i.yatma)*u,n=!1,e}return{yaz:s,S:t,get init(){return!n},set init(r){n=!r}}}var{clamp:Ls,smooth:Io,sDiff:Do}=vn,{K:FE,TX:Op,TZ:Hp,N:cc,ds:Gp}=Rn,xa=[{ad:"Kolay",bec:.44,tavan:.74,on:.26,arka:.1,gec:.7},{ad:"Orta",bec:.66,tavan:.88,on:.16,arka:.08,gec:.45},{ad:"Zor",bec:1,tavan:1,on:.05,arka:.05,gec:.25}],zE={buggy:.985,arazi:1.005,canavar:1.03,ralli:.99},BE={buggy:"Ayaz",arazi:"Buzk\u0131ran",canavar:"\xC7\u0131\u011F",ralli:"Poyraz"},Yv=[[3.2,.85],[4.5,-.85],[5.8,.85],[7.1,-.85]],OE=Qs,lc=Zt?3.6:Qe-.55,Kv=Zt?62:30,ko=i=>(i%cc+cc)%cc,Vp=new Float32Array(cc);for(let i=0;i<cc;i++){let t=0;for(let e=-3;e<=3;e++)t+=FE[ko(i+e)];Vp[i]=t/7}function HE(i,t,e){let n=e.zor,s=i.car.C,r=s.kutu[0],a=s.kutu[1],o=s.vmax*.8,l=Fi(e.tohum),c={steer:0,throttle:0,brake:0,hand:0},u=l()*90,h=[-.9,.2,1.1][e.no%3],d=e.no%3,f=(1+(zE[e.id]-1)*(n.bec===1?.33:1))*(.97+.06*l()),p=e.no,v=null,m=0,g=(.12+.88*l())*n.gec,_=0,b=0,x=0,M=0,S=null,y=0,E=(w,T,R)=>(c.steer=w,c.throttle=T,c.brake=R,c);return w=>{if(!i.run)return v=null,E(0,0,0);if(p++%4)return c;let T=4/240,R=w.s,P=Math.max(1.5,w.speed),A=Math.round(R/Gp),D=ko(w.hint),B=w.R[2]*Op[D]+w.R[8]*Hp[D];if(g>0)return g-=T,E(0,0,0);let U=1.6+P*.52,k=Vp[ko(Math.round((R+U)/Gp))],N=h+.7*(oa(R*.022+u,7)-.5)*2+Ls(k*20,-1,1),F=-lc,H=lc,Y=Do(R+U,Ze.s);Zt&&Y>-16&&Y<3&&(F=Ze.d-1.1,H=Ze.d+1.1);let W=Do(R,we.s0),tt=Do(R,we.s1),q=Do(R+U,gn.s),O=o*n.tavan,Z=!1;if(W>-Kv&&tt<1){if(S===null||W<-8&&W>-26&&Math.abs(w.d-S)>1.9){let It=9;OE.forEach((ee,qt)=>{let Ae=Math.abs(ee-w.d)*.3+(qt===d?0:.5)+(qt===2&&r<.175?2:0);for(let We of t.hepsi)if(We!==i){let Yt=Do(We.car.s,R);Yt>-4&&Yt<20&&Math.abs(We.car.d-ee)<.9&&(Ae+=1.2)}Ae<It&&(It=Ae,S=ee)})}if(W>-Kv*.8){N=S,F=N-.12,H=N+.12,Z=W>-4;let It=ko(w.hint),ee=w.v[2]*Op[It]-w.v[0]*Hp[It],qt=Math.abs(w.d-S)+.4*Math.abs(ee);O=Math.min(O,Z?11.5:8.8+2.6*Io(-22,-8,W)+3*Io(-30,-48,W)-4.2*Io(.25,1.3,qt)*Io(-34,-24,W))}Z&&(O=Math.max(O,9.2))}else S=null,Zt&&q>-14&&q<1&&(N>.75?F=1.5:N<-2.5?H=-3.3:(F=-1.95,H=.15));N=Ls(N,F,H),(v===null||Math.abs(v-w.d)>2.4)&&(v=w.d);let rt=t.prog-i.prog,it=f*(t.bitti?1:1+(rt>0?n.arka*Io(4,60,rt):-n.on*Io(4,60,-rt))),ht=40;for(let It=2;It<34;It+=2)ht=Math.min(ht,Math.sqrt(3.5*la*n.bec/(Math.abs(Vp[ko(A+Math.round(It/Gp))])+1e-4)+5.2*la*n.bec*Math.max(0,It-2)));ht=Math.min(ht*it,Math.max(Z?9.2:0,O*it));let Gt=null,xt=9;for(let It of t.hepsi){if(It===i||It.hayalet>0||It.car.wet)continue;let ee=Do(It.car.s,R);if(ee<-1.2||ee>16)continue;let qt=It.car,Ae=r+qt.C.kutu[0]+.14,We=ko(qt.hint),Yt=qt.v[0]*Op[We]+qt.v[2]*Hp[We],G=w.d-qt.d;if(Math.abs(ee)<.85){G>=0?F=Math.max(F,Math.min(qt.d+Ae,lc)):H=Math.min(H,Math.max(qt.d-Ae,-lc));continue}if(ee>0){let ye=Math.max(0,P-Yt);ee<1.5+ye*1.15+P*.1&&Math.abs(N-qt.d)<Ae&&ee<xt&&(xt=ee,Gt={d:qt.d,W:Ae,vy:Yt}),Math.abs(G)<Ae-.08&&ye>0&&(ee-a-qt.C.kutu[1])/ye<.34&&(ht=Math.min(ht,Yt+.15))}}if(Gt){let It=[Gt.d-Gt.W-.06,Gt.d+Gt.W+.06],ee=It.map((Ae,We)=>Ae<F-.02||Ae>H+.02?99:Math.abs(Ae-w.d)+.35*Math.abs(Ae-N)-(m===(We?1:-1)?.7:0)),qt=ee[0]<=ee[1]?0:1;ee[qt]<99?(N=It[qt],m=qt?1:-1):(m=0,ht=Math.min(ht,Gt.vy+Ls((xt-1.15)*1.3,-2,3)))}else m=0;if(F>H&&(F=H=(F+H)/2),N=Ls(N,F,H),i.bitti){let It=i.prog-qe*Math.floor(i.prog/qe+.5),ee=27+e.no*1.5;if(N=lc-.25,ht=Math.min(ht,Math.sqrt(Math.max(0,5*(ee-It)))),It>ee-.6&&It<qe/2)return v=w.d,E(0,0,w.speed>.25?1:0)}v+=Ls(N-v,-2.1*T*Ls(P/5,.5,1),2.1*T*Ls(P/5,.5,1));let mt=ue(R+U,v),Dt=mt.x-w.p[0],Tt=mt.z-w.p[2],Rt=Math.atan2(Dt*w.R[0]+Tt*w.R[6],Dt*w.R[2]+Tt*w.R[8]),Xt=Ls(Rt*2.6-w.w[1]*.1,-1,1);if(b>0)return b-=T,b<=0&&(_=0),E(x,0,1);if(_=w.speed<.6&&!i.bitti?_+T:0,M=(w.speed<1.2||B<0)&&!i.bitti?M+T:Math.max(0,M-T*2),M>5)return M=_=0,i.respawn(w.s,0),i.event("back",w),E(0,0,0);if(_>.9)return b=.9+.4*l(),x=Rt>0?-1:1,E(x,0,1);Math.abs(Rt)>1.1&&(ht=Math.min(ht,3));let te=ht-w.speed;return E(Xt,te>0?Ls(.35+te*.5,0,1):0,te<-1.2?Ls(-te*.25,0,1):0)}}function Zv(i,t,e,n,s=1){let r=Sn.filter(c=>c!==t),a=[1,0,2,3,5,4].filter(c=>c!==e);i.rakip=r.map((c,u)=>{let h=new Jl(i,c.fiz);return h.arac=c,h.ad=BE[c.id],h.renk=a[u],h.no=u+1,h});let o=Fi(s*7919+13);return i.rakip.map(c=>[o(),c]).sort((c,u)=>c[0]-u[0]).map(c=>c[1]).forEach((c,u)=>{c.yer=Yv[u],c.sur=HE(c,i,{zor:xa[n],no:c.no-1,id:c.arac.id,tohum:s*31+c.no*101})}),i.yer=Yv[3],i.rakip}function $v(i){i.rakip=[],i.yer=[3.2,0]}var Wp=(i,t=1)=>i.toFixed(t).replace(".",",");function Jv(){let i=[],t=[],e=0,n=0,s=0,r={get dizi(){return t},get yer(){return t.findIndex(a=>a.ben)+1},get say(){return t.length},basla(a){i=a;for(let o of i)o.iz=[];t=i.slice().sort((o,l)=>l.y.prog-o.y.prog),e=r.yer,n=0,s=0},kare(a){s+=a;for(let c of i)if(!c.y.bitti||c.iz.length*4<=c.y.prog)for(;c.iz.length*4<=c.y.prog&&c.iz.length<4e3;)c.iz.push(c.y.total);for(let c=0;c<t.length;c++)for(let u=0;u<t.length-1;u++){let h=t[u].y,d=t[u+1].y;if(h.bitti&&d.bitti?d.bitti<h.bitti:d.bitti||!h.bitti&&d.prog>h.prog+.35){let f=t[u];t[u]=t[u+1],t[u+1]=f}}let o=r.yer;if(o===e)return n=0,null;if(n+=a,n<.5)return null;n=0;let l=e-o;return e=o,{yer:o,fark:l}},ara(a,o){if(a.y.bitti&&o.y.bitti)return o.y.bitti-a.y.bitti;let l=Math.min(a.iz.length,o.iz.length)-1;return l<0?null:Math.max(0,o.iz[l]-a.iz[l])},komsu(){let a=r.yer-1;return{on:a>0?t[a-1]:null,arka:a<t.length-1?t[a+1]:null,onAra:a>0?r.ara(t[a-1],t[a]):null,arkaAra:a<t.length-1?r.ara(t[a],t[a+1]):null}}};return r}function jv(i){let t=[],e=0,n=(s,r)=>{s._t!==r&&(s._t=r,s.textContent=r)};return{kur(s){i.replaceChildren(...(t=Array.from({length:s},(r,a)=>{let o=document.createElement("div"),l=document.createElement("b"),c=document.createElement("i"),u=document.createElement("span"),h=document.createElement("em");return l.textContent=String(a+1),o.append(l,c,u,h),{r:o,c,a:u,f:h}})).map(r=>r.r)),e=0},kare(s,r){let a=s.dizi,o=(e-=r)<=0;o&&(e=.25),a.forEach((l,c)=>{let u=t[c];if(!u)return;let h=u.q!==l;if(h&&(u.q=l,u.c.style.background=l.renk,n(u.a,l.ad),u.r.className=l.ben?"ben":""),h||o){let d=c?s.ara(a[0],l):null;n(u.f,l.y.pen>0?"suda":d===null?"":"+"+Wp(d))}})}}}var{clamp:Vi,smooth:Qv}=vn,gt=i=>document.getElementById(i),mi=new URLSearchParams(location.search),Wo=ce.yazi||{},Zp={col:wp,orman:Tp,koy:Ap}[ce.id],hf=Zt?"":ce.id,Ns=3,Ea=location.hash==="#demo"||mi.has("demo"),ef=mi.has("elle"),wa=mi.get("kalite"),Gi=i=>{if(i==null||!isFinite(i))return"\u2013";let t=Math.floor(i/60),e=i-t*60;return(t?t+":"+(e<10?"0":""):"")+e.toFixed(2).replace(".",",")},ke=(i,t)=>{i._t!==t&&(i._t=t,i.textContent=t)},GE=0,om=i=>{if(i=String(i&&i.message||i||""),!i||/ResizeObserver/.test(i)||document.documentElement.classList.contains("glyok")||GE++)return;let t=gt("hata");t&&(t.textContent="Bir hata oldu: "+i.slice(0,200),t.hidden=!1)},mx=(i,t)=>/oyun\.js/.test(String(t||"")+" "+String(i&&i.stack||""));addEventListener("error",i=>{mx(i.error,i.filename)&&om(i.error||i.message)});addEventListener("unhandledrejection",i=>{mx(i.reason)&&om(i.reason)});var Bs=gt("c"),Ne=(()=>{try{return new yh({canvas:Bs,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"})}catch(i){throw document.documentElement.classList.add("glyok"),gt("yukne").textContent="Bu taray\u0131c\u0131 oyunu a\xE7am\u0131yor: WebGL 2 kapal\u0131 ya da yok. Chrome, Safari, Firefox ya da Edge\u2019in g\xFCncel s\xFCr\xFCm\xFCyle dene.",i}})();Ne.autoClear=!1;Ne.outputColorSpace=$r;Ne.toneMapping=ki;Ne.setClearColor(10466516,1);var nf=[];Ne.debug.onShaderError=(i,t,e,n)=>{let s=i.getShaderInfoLog(n)||i.getShaderInfoLog(e)||i.getProgramInfoLog(t);nf.push(s),console.error("g\xF6lgelendirici hatas\u0131: "+s),om("ekran kart\u0131 sahnenin bir par\xE7as\u0131n\u0131 \xE7izemedi ("+String(s).split(`
`)[0].slice(0,120)+")")};Bs.addEventListener("webglcontextlost",i=>{i.preventDefault();try{_a(!0)}catch{}let t=gt("hata");t&&(t.textContent="G\xF6r\xFCnt\xFC ba\u011Flant\u0131s\u0131 koptu. Geri gelmezse sayfay\u0131 yenile.",t.hidden=!1)});Bs.addEventListener("webglcontextrestored",()=>location.reload());var In=new xi,ge=new Wn(62,1.6,.06,9e3),ir=new Wn;ir.matrixAutoUpdate=!1;ir.matrixWorldAutoUpdate=!1;ir.layers.set(Pn);var Bn={uRefl:{value:null},uReflZ:{value:null},uReflM:{value:new _e},uReflK:{value:new re},uReflS:{value:new wt},uCarA:{value:[0,1,2,3].map(()=>new re(0,0,9,0))},uCarB:{value:[0,1,2,3].map(()=>new re(0,1,0,0))},uCars:{value:1},uGolge:{value:null}},lm=mi.get("hdr")!=="0"&&(Ne.extensions.has("EXT_color_buffer_half_float")||Ne.extensions.has("EXT_color_buffer_float")),hc=lm?on:pn;nc.type=hc;var xf=4;try{let i=Ne.getContext(),t=i.getInternalformatParameter(i.RENDERBUFFER,lm?i.RGBA16F:i.RGBA8,i.SAMPLES);xf=mi.has("msaa")?+mi.get("msaa"):t&&t.length?Math.max(...t):0}catch{}nc.msaa=Math.min(4,xf);var VE=[4,4,2,2,0,0,0],WE=[.6,.6,.52,.5,.46,.42,.4];os&&document.documentElement.classList.add("touch");var Ir=i=>{try{return localStorage.getItem(i)}catch{return null}},Fr=(i,t)=>{try{localStorage.setItem(i,t)}catch{}},Bo="buzrc.zayif2."+ce.id,qo=mi.get("gor")||Ir("buzrc.gor")||"",Xe=os||(qo?qo==="hafif":Ir(Bo)==="2"),zr=!1,Ko=!1,$p=!1,Bi,Ma,er,ff,sf=0,rf=0,di=1,Jp=0,oi=null,gx=new pe;gx.setAttribute("position",new kt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var cm=(i,t)=>{let e=new Nt({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:i}),n=new Lt(gx,e);n.frustumCulled=!1;let s=new xi;return s.add(n),{s,u:t,run(r){Ne.setRenderTarget(r),Ne.render(s,ge)}}},qp=cm("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++){ vec2 o = vec2(float(i/2)*2.-1., mod(float(i), 2.)*2.-1.)*px; vec3 s = min(texture2D(t, vU+o).rgb, vec3(6.)); float l = max(s.r, max(s.g, s.b)); c += s*smoothstep(.85, 1.35, l); } gl_FragColor = vec4(c*.25, 1.); }",{t:{value:null},px:{value:new wt}}),Lo=cm("uniform sampler2D t; uniform vec2 d; varying vec2 vU; void main(){ vec3 c = texture2D(t, vU).rgb*.227; c += (texture2D(t, vU+d*1.385).rgb+texture2D(t, vU-d*1.385).rgb)*.316; c += (texture2D(t, vU+d*3.231).rgb+texture2D(t, vU-d*3.231).rgb)*.070; gl_FragColor = vec4(c, 1.); }",{t:{value:null},d:{value:new wt}}),ba=cm(`uniform sampler2D t, b; uniform vec4 k; varying vec2 vU;
  float h(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  void main(){ vec3 c = texture2D(t, vU).rgb+texture2D(b, vU).rgb*.30; c *= k.x; vec2 q = vU-.5; c *= 1.-k.y*dot(q, q)*1.6;
    const float a = .55; c = mix(c, a+(1.-a)*tanh((c-a)/(1.-a)), step(a, c)); c = mix(c*12.92, 1.055*pow(max(c, vec3(1e-5)), vec3(1./2.4))-.055, step(.0031308, c));
    c += (h(gl_FragCoord.xy+k.z)-.5)/255.; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},b:{value:null},k:{value:new re(1.12,.16,0,0)}});function um(){let i=Math.min(window.devicePixelRatio||1,2),t=Math.max(2,Math.round(Bs.clientWidth*i)),e=Math.max(2,Math.round(Bs.clientHeight*i));if(t===sf&&e===rf&&Bi&&Jp===di)return;(t!==sf||e!==rf)&&(wa||(oi?oi.resize(t*e):oi=Hv(t*e,Xe?{budget:115e4}:{}),di=oi.scale));let n=Xe?wa?Math.max(0,Kn.findIndex(u=>u<=di+.001)):oi.level:0;sf=t,rf=e,Ne.setSize(t,e,!1);let s=Math.max(2,Math.round(t*di)),r=Math.max(2,Math.round(e*di));for(let u of[Bi,Ma,er,ff])u&&u.dispose();Bi=new $e(s,r,{type:hc,samples:Math.min(xf,Xe?VE[n]:4),depthBuffer:!0}),Jp=di;let a=Xe?WE[n]:.6,o=Math.max(2,Math.round(s*a)),l=Math.max(2,Math.round(r*a));Ma=new $e(o,l,{type:hc,generateMipmaps:!0,minFilter:je,magFilter:Re,depthTexture:new Qn(o,l,Nn)});let c={type:hc,depthBuffer:!1,minFilter:Re,magFilter:Re};er=new $e(s>>2||1,r>>2||1,c),ff=new $e(s>>2||1,r>>2||1,c),Bn.uRefl.value=Ma.texture,Bn.uReflZ.value=Ma.depthTexture,Bn.uReflS.value.set(o,l),ge.aspect=t/e,ge.updateProjectionMatrix()}var Xp=new _e().makeScale(1,-1,1),qE=new _e().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Oo(){if(um(),ge.updateMatrixWorld(),ir.projectionMatrix.copy(ge.projectionMatrix),ir.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ir.matrixWorld.copy(ge.matrixWorld).premultiply(Xp),ir.matrixWorldInverse.copy(ge.matrixWorldInverse).multiply(Xp),Bn.uReflM.value.copy(qE).multiply(ge.projectionMatrix).multiply(ge.matrixWorldInverse).multiply(Xp),Bn.uReflK.value.set(ge.near,ge.far,.5/Math.tan(ge.fov*Math.PI/360),ge.aspect),Zt)Ps.value=1,Ne.setRenderTarget(Ma),Ne.clear(),Ne.render(In,ir),Ps.value=0;else{af.ciz(Ne,In,Hi.p,rr[0],rr[1]);let i=ge.matrixWorld.elements,t=Math.hypot(i[8],i[10])||1;Lr.kare(ge,-i[8]/t,-i[10]/t,Bi.height)}Ne.setRenderTarget(Bi),Ne.clear(),Ne.render(In,ge),qp.u.t.value=Bi.texture,qp.u.px.value.set(1/Bi.width,1/Bi.height),qp.run(er),Lo.u.t.value=er.texture,Lo.u.d.value.set(1/er.width,0),Lo.run(ff),Lo.u.t.value=ff.texture,Lo.u.d.value.set(0,1/er.height),Lo.run(er),ba.u.t.value=Bi.texture,ba.u.b.value=er.texture,ba.u.k.value.z=performance.now()%1e3*.37,ba.run(null)}var af=null,Lr=null,Et=new wh,Ft=new $h,Zn=new qh,Ti={},un,$n,jp,df,Qp,Kt="load",Fs=!1,No=0,pf=0,vx=0,zi=0,Ho=0,Xo=[],Zo=null,tx=0,ai=0,yn=null,nr={},Ce=Sn[0],Oi=0,tm=[0,1,2,3,4,5].map(()=>new re(0,0,-99,0)),XE=0,hm=(i,t,e)=>{tm[XE++%6].set(i,t,ai,e)},xx=()=>({p:[0,0,0],q:[0,0,0,1],e:[0,0,0,0],a:[0,0,0,0],st:0}),yx=()=>({p:[0,0,0],q:[0,0,0,1],v:[0,0,0],wh:[0,1,2,3].map(()=>({e:0,ang:0})),steer:0,brk:0}),fm=xx(),Hi=yx(),Sa=null,cs="yaris",Ai=0,Je=[],Yo={},Yp=Math.floor(Math.random()*1e6),Go={},us=Jv(),_x=jv(gt("liste")),ls=()=>cs==="yaris",em=(i,t)=>{for(let e=0;e<3;e++)t.p[e]=i.p[e];for(let e=0;e<4;e++)t.q[e]=i.q[e],t.e[e]=i.wh[e].e,t.a[e]=i.wh[e].ang;t.st=i.steer},dc=()=>{em(Et.car,fm);for(let i of Je)em(i.y.car,i.prev)};function nm(i,t,e,n){let s=1-n;for(let l=0;l<3;l++)e.p[l]=t.p[l]*s+i.p[l]*n,e.v[l]=i.v[l];let r=0;for(let l=0;l<4;l++)r+=t.q[l]*i.q[l];let a=r<0?-1:1,o=0;for(let l=0;l<4;l++)e.q[l]=t.q[l]*s+i.q[l]*n*a,o+=e.q[l]**2;o=1/Math.sqrt(o);for(let l=0;l<4;l++)e.q[l]*=o;for(let l=0;l<4;l++){e.wh[l].e=t.e[l]*s+i.wh[l].e*n;let c=i.wh[l].ang-t.a[l];c>3.14&&(c-=6.283185307),c<-3.14&&(c+=6.283185307),e.wh[l].ang=t.a[l]+c*n}e.steer=t.st*s+i.steer*n,e.brk=i.brk}var ex=!0,Ur=null;function YE(){if(Zo)return Zo(Et.car);let i=(Ti.ArrowLeft||Ti.KeyA?1:0)-(Ti.ArrowRight||Ti.KeyD?1:0),t=Ti.ArrowUp||Ti.KeyW?1:0,e=Ti.ArrowDown||Ti.KeyS?1:0,n=Ti.Space?1:0,s=null;if(ex&&navigator.getGamepads)try{s=navigator.getGamepads()[0]}catch{ex=!1}if(s&&s.connected){let r=s.axes[0]||0;Math.abs(r)>.08&&(i=-r),t=Math.max(t,s.buttons[7]?s.buttons[7].value:0),e=Math.max(e,s.buttons[6]?s.buttons[6].value:0),s.buttons[0]&&s.buttons[0].pressed&&(n=1)}if(Ur){let r=Ur.S;r.steer&&(i=r.steer),t=Math.max(t,r.throttle),e=Math.max(e,r.brake),r.hand&&(n=1)}return{steer:i,throttle:t,brake:e,hand:n}}var Hr=Xv(),Fo=new V,rr=[0,1],im={nx:.45,ny:-.1};function pc(){let i=gt("menu").hidden?gt("son").hidden?null:gt("son"):gt("menu"),t=Bs.clientWidth||1,e=Bs.clientHeight||1,n=t*.72,s=e*.56;if(i){let r=i.firstElementChild.getBoundingClientRect();t-r.right>=.34*t?(n=(r.right+t)/2,s=e*.56):r.top>=.2*e?(n=t/2,s=r.top*.62):(n=t/2,s=Math.max(r.top*.6,e*.1))}im.nx=n/t*2-1,im.ny=1-s/e*2}var KE=i=>ge.aspect>=1.45?i:Math.min(98,Math.atan(Math.tan(i*Math.PI/360)*1.45/ge.aspect)*360/Math.PI);function dm(i){let t=Hr.yaz(i,{c:Et.car,P:Hi.p,K:Ce.kam,h0:Ce.fiz.h0,blend:zi,orbit:vx,aim:im,en:ge.aspect,fovSimdi:ge.fov});{let n=t.l[0]-t.p[0],s=t.l[2]-t.p[2],r=Math.hypot(n,s)||1;rr[0]=n/r,rr[1]=s/r}ge.position.set(t.p[0],t.p[1],t.p[2]),ge.up.set(0,1,0),ge.lookAt(Fo.set(t.l[0],t.l[1],t.l[2])),ge.rotateZ(t.yatma);let e=KE(t.fov);Math.abs(ge.fov-e)>.01&&(ge.fov=e,ge.updateProjectionMatrix())}var ri={lap:gt("tur"),lt:gt("turs"),tt:gt("top"),v:gt("hiz"),b:gt("eniyi"),msg:gt("msg"),big:gt("say")},Vo=0,nx=-9,Dr=(i,t=1.6,e="")=>{ke(ri.msg,i),ri.msg.dataset.r!==e&&(ri.msg.dataset.r=e),ri.msg.hidden=!i,Vo=t},zs=null,Br=null,Mx=i=>Math.abs(i)<.005,ZE=i=>(Mx(i)?"\xB1":i<0?"\u2212":"+")+Math.abs(i).toFixed(2).replace(".",",");function Or(i){for(let t of["yuk","menu","son","dur"])gt(t).hidden=t!==i;gt("hud").hidden=!(Kt==="race"||Kt==="count"||Kt==="finish"&&i!=="son"),gt("hud").classList.toggle("bitti",Kt==="finish")}function ix(){Kt="menu",un.U.uSnow.value=.3,Ft.muz.mod("menu"),yf(),zi=0,Hr.init=!1,Zn.clear(),$n.userData.clear(),Or("menu"),$o(),pc(),os||gt("basla").focus(),Ko&&gm()}function yf(i=!1){i&&(Yp=(Yp+1)%1e6);for(let t of Je)t.view.g.visible=!1;if(Je=[],!ls()){$v(Et),Et.reset(),dc();return}Zv(Et,Ce,Oi,Ai,Yp),Et.reset(),Je=Et.rakip.map((t,e)=>{let n=t.arac.id,s=Go[n];return s||(s=Go[n]=new rc(Sa,!0),s.g.visible=!1,In.add(s.g),s.geldi=()=>$o()),s.setCar(t.arac,es[t.renk][1],es[t.renk][2]),s.U.uSnow.value=.3,{y:t,no:e,view:s,prev:xx(),rs:yx(),acc:[0,0,0,0],evI:0,in:!1,sev:2,sil:!1,silT:0,sol:1,css:gf(es[t.renk][1])}}),dc()}function mf(i,t=Ai){Kt==="menu"&&(cs=i==="zaman"?"zaman":"yaris",Ai=Vi(Math.round(t),0,xa.length-1),Fr("buzrc.mod",cs),Fr("buzrc.zor",String(Ai)),Zn.clear(),$n&&$n.userData.clear(),yf(),Hr.init=!1,$o())}function kr(i,t=Oi){Ce=np(i),Oi=(t%es.length+es.length)%es.length,Et.setCar(Ce.fiz),yf(),Ho=Et.ev.length,un.setCar(Ce,es[Oi][1],es[Oi][2]),Ft.setCar(Ce.ses),Bn.uCarB.value[0].z=Sn.indexOf(Ce),yn=nr[Ce.id]||null,Zn.clear(),$n&&$n.userData.clear(),Hr.init=!1;try{localStorage.setItem("buzrc.arac",Ce.id),localStorage.setItem("buzrc.renk",String(Oi))}catch{}$o()}var sx=()=>{let i=mi.get("arac");try{i=i||localStorage.getItem("buzrc.arac")}catch{}return np(i||"buggy").id},gf=i=>"rgb("+i.map(t=>Math.round(255*Math.pow(Math.min(1,t*1.15),1/2.2))).join(",")+")";function $o(){let i=gt("araclar"),t=gt("renkler"),e=gt("mod"),n=gt("zor");if(i){i.childElementCount||(Sn.forEach(s=>{let r=document.createElement("button");r.type="button",r.textContent=s.kisa,r.setAttribute("role","radio"),r.dataset.id=s.id,r.onclick=()=>{Kt==="menu"&&(Ft.start(),kr(s.id),Ft.arm())},i.append(r)}),es.forEach((s,r)=>{let a=document.createElement("button");a.type="button",a.setAttribute("role","radio"),a.setAttribute("aria-label",s[0]),a.title=s[0],a.style.background="linear-gradient(135deg,"+gf(s[1])+" 0 62%,"+gf(s[2])+" 62%)",a.onclick=()=>{Kt==="menu"&&(Ft.start(),kr(Ce.id,r),Ft.tikla(1,r))},t.append(a)}),[...e.children].forEach(s=>{s.onclick=()=>{Kt!=="menu"||s.dataset.m===cs||(Ft.start(),mf(s.dataset.m),Ft.tikla(1,s.dataset.m==="yaris"?3:0))}}),xa.forEach((s,r)=>{let a=document.createElement("button");a.type="button",a.setAttribute("role","radio"),a.textContent=s.ad,a.onclick=()=>{Kt==="menu"&&(Ft.start(),mf(cs,r),Ft.tikla(1,r*2))},n.append(a)}),gt("guc").replaceChildren(...Mg.map(s=>{let r=document.createElement("div"),a=document.createElement("span"),o=document.createElement("i"),l=document.createElement("b");return a.textContent=s,o.append(l),r.append(a,o),r}))),[...i.children].forEach(s=>{let r=s.dataset.id===Ce.id;s.setAttribute("aria-checked",r),s.tabIndex=r?0:-1}),[...t.children].forEach((s,r)=>{s.setAttribute("aria-checked",r===Oi),s.tabIndex=r===Oi?0:-1});for(let s of e.children)s.setAttribute("aria-checked",s.dataset.m===cs);[...n.querySelectorAll("button")].forEach((s,r)=>s.setAttribute("aria-checked",r===Ai)),n.hidden=!ls(),gt("menu").classList.toggle("yarisli",ls()),ke(gt("aracad"),un&&!un.hazir(Ce.id)?Ce.ad+" iniyor\u2026":Ce.ad+" \xB7 "+Ce.tur+" \xB7 "+Ce.kmh+" km/sa"),[...gt("guc").children].forEach((s,r)=>{s.lastChild.firstChild.style.width=Ce.guc[r]*20+"%"}),ke(gt("rekor"),ls()?Yo[Ai]?xa[Ai].ad+" yar\u0131\u015Fta en iyi derecen: "+Yo[Ai]+".":"":yn?Ce.kisa+" ile en iyi s\xFCren "+Gi(yn.t)+" \xB7 en iyi tur "+Gi(yn.l):""),gt("gork").hidden=os,ke(gt("gor"),"G\xF6r\xFCnt\xFC: "+(Xe?"hafif":"tam")),pi.b||ke(gt("basla"),"Ba\u015Fla"),pc()}}var rx=Zt;function pi(){if(!rx&&!Ea){rx=!0;try{let t=window.goatcounter;t&&t.count&&t.count({path:"rc-race-atw-"+ce.id,title:"RC Race ATW \xB7 "+ce.ad+" haritas\u0131",event:!0})}catch{}}if(Kt==="count"||zr)return;Ft.start();let i=[...un.hazir(Ce.id)?[]:[un.yukle(Ce.id)],...Je.filter(t=>!t.view.hazir(t.y.arac.id)).map(t=>t.view.yukle(t.y.arac.id))];if(i.length){if(!pi.b){pi.b=!0;let t=Ce.id,e=cs;ke(gt("basla"),"\u0130niyor\u2026"),Promise.all(i).then(()=>{pi.b=!1,ke(gt("basla"),"Ba\u015Fla"),Ce.id===t&&cs===e&&(Kt==="menu"||Kt==="finish")&&pi()},()=>{pi.b=!1,ke(gt("basla"),"Ba\u015Fla"),ke(gt("aracad"),"Ara\xE7lar indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip yeniden dene.")})}return}if(Px()){Ta=!0,gt("cevir").hidden=!1;return}if(Ta=!1,Ko){gm().then(pi);return}_f=mc=0,yf(!0),Zn.clear(),$n.userData.clear(),$n.userData.sinir(ls()?12e3:5200),Xo=[],zs.basla(!ls()&&yn&&yn.ara),zs.noktalar(Je.map(t=>t.css)),Ho=Et.ev.length,us.basla([{y:Et,ad:"Sen",renk:gf(es[Oi][1]),ben:!0},...Je.map(t=>({y:t.y,ad:t.y.ad,renk:t.css}))]),_x.kur(Je.length?Je.length+1:0),gt("hud").classList.toggle("yaris",ls()),gt("yer").hidden=gt("liste").hidden=!ls(),pm(),Kt="count",No=uc=0,Nr=performance.now(),Fs=!1,Or(""),ri.big.hidden=!1,ke(ri.big,"3"),un.U.uSnow.value=.3,Ft.pause(!1),Ft.muz.mod("say"),Ft.beep(0),Dr("")}var Pr=gt("etiket"),Us=[];function $E(){let i=Je.length&&(Kt==="race"||Kt==="count");if(Pr.hidden===!!i&&(Pr.hidden=!i),!i)return;let t=Bs.clientWidth,e=Bs.clientHeight;(Pr.childElementCount!==Je.length||Pr._R!==Je)&&(Pr._R=Je,Us.length=0,Pr.replaceChildren(...Je.map((a,o)=>{let l=document.createElement("div"),c=document.createElement("b"),u=document.createElement("i");return c.textContent=a.y.ad,u.style.borderTopColor=a.css,l.append(c,u),Us.push(o),l})));let n=Je.map((a,o)=>{let l=a.rs.p,c=Math.hypot(l[0]-ge.position.x,l[2]-ge.position.z),u=Pr.children[o];return a.view.g.visible&&c>2.6&&c<90&&!a.y.car.wet?(Fo.set(l[0],l[1]+.3*a.y.arac.kam.yuk+.012*c,l[2]).project(ge),Fo.z<1&&Math.abs(Fo.x)<1.05?[(Fo.x*.5+.5)*t,(.5-Fo.y*.5)*e,c,u._g===1?u._w:u._w=u.firstChild.offsetWidth]:null):null}),s=a=>n[a]?n[a][2]:999,r=[];for(let a=1;a<Us.length;a++)for(let o=a;o>0&&s(Us[o-1])>s(Us[o])+1.5;o--)[Us[o-1],Us[o]]=[Us[o],Us[o-1]];for(let a of Us){let o=Pr.children[a],l=n[a],c=Je[a];if(!l){o._g!==0&&(o._g=0,o.style.visibility="hidden");continue}let u=l[1];for(let d of r)Math.abs(d[0]-l[0])<(d[1]+l[3])/2+2&&Math.abs(d[2]-u)<26&&(u=d[2]-27);r.push([l[0],l[3],u]),c.etY=o._g===1?c.etY+(u-l[1]-c.etY)*.2:u-l[1],o.style.transform="translate("+l[0].toFixed(1)+"px,"+(l[1]+c.etY).toFixed(1)+"px)";let h=(Qv(2.6,4,l[2])*(1-.45*Qv(20,80,l[2]))).toFixed(2);o._o!==h&&(o._o=h,o.style.opacity=h),o._g!==1&&(o._g=1,o.style.visibility="visible")}}var pm=()=>{if(!ls())return;let i=gt("yer");ke(i.firstChild,String(us.yer)),ke(i.lastChild,"/"+us.say)};function JE(){Et.bitti=Et.total,us.kare(0),pm();let i=us.yer,t=Yo[Ai];!Ea&&(!t||i<t)&&(Yo[Ai]=i,Fr("buzrc.derece"+hf,JSON.stringify(Yo))),Ft.finish(i===1),ke(gt("sons"),i===1?"Kazand\u0131n":i+". oldun"),ke(gt("sonr"),Ce.ad+" \xB7 rakipler "+xa[Ai].ad.toLocaleLowerCase("tr")+" \xB7 en iyi turun "+Gi(Et.best)),Sx()}var bx=0;function Sx(){bx=.3,gt("sont").className="tablo",gt("sont").replaceChildren(...us.dizi.map((i,t)=>{let e=document.createElement("li"),n=i.ben?"Sen \xB7 "+Ce.kisa:i.ad+" \xB7 "+i.y.arac.kisa,s=document.createElement("em"),r=document.createElement("b"),a=document.createElement("span");return r.textContent=t+1,a.textContent=n,s.textContent=i.y.bitti?Gi(i.y.bitti):"yolda",e.append(r,a,s),i.ben&&(e.className="ben"),e}))}var jE=()=>(Et.falls?Et.falls+" kez "+(Wo.dustu||"Suya d\xFC\u015Ft\xFCn").toLocaleLowerCase("tr")+" \xB7 ":(Wo.hic||"Suya hi\xE7 d\xFC\u015Fmedin")+" \xB7 ")+"en y\xFCksek h\u0131z "+Math.round(Et.maxV*3.6)+" km/sa"+(Wv&&mc?" \xB7 "+Math.round(1e3*mc/_f)+" kare/sn, kalite "+(oi&&!wa?oi.level+1:"\u2013")+"/"+Kn.length+(sr?", 30 s\u0131n\u0131r\u0131":"")+(Xe?", hafif":""):"");function QE(){if(Kt="finish",gt("hud").classList.add("bitti"),pf=0,Et.run=!1,ke(gt("sond"),jE()),ls()){JE();return}let i=Et.total,t=Et.best,e=!1;!Ea&&(!yn||i<yn.t)?(yn={t:i,l:yn?Math.min(yn.l,t):t},e=!0):!Ea&&yn&&t<yn.l&&(yn.l=t),!Ea&&yn&&(yn.ara=zs.kayit()),yn&&(nr[Ce.id]=yn);try{localStorage.setItem("buzrc.eniyi."+hf+Sh+"."+Ce.id,JSON.stringify(yn))}catch{}Ft.finish(e),ke(gt("sons"),Gi(i)),ke(gt("sonr"),Ce.ad+" \xB7 "+(e?"yeni en iyi s\xFCren":yn?"en iyi s\xFCren "+Gi(yn.t):"")),gt("sont").className="",gt("sont").replaceChildren(...Xo.map((n,s)=>{let r=document.createElement("li");return r.textContent="Tur "+(s+1)+"  "+Gi(n),n===Math.min(...Xo)&&(r.className="iyi"),r}))}var Qh=0,ax=-9;function tw(i){let t=Et.car;if(Kt!=="race"||Et.pen>0||t.wet){Qh=0;return}let e=ue(t.s);Qh=t.v[0]*e.tx+t.v[2]*e.tz<-1.2?Qh+i:0,Qh>1.2&&Vo<=.12&&(Dr("Ters y\xF6n",.8),ai-ax>1.5&&(ax=ai,Ft.ters()))}function ew(){let i=Et.car;for(;Ho<Et.ev.length;Ho++){let t=Et.ev[Ho];if(t.k==="splash")Zn.splash(t.x,t.z,i.v[0],i.v[2],Vi(t.v/8,.5,1.3)),hm(t.x,t.z,1),Ft.splash();else if(t.k==="gomul")ce.su!==void 0?(Zn.dal(t.x,t.z,i.v[0],i.v[2]),Ft.suGir(1)):(Zn.puff(t.x,ni(t.x,t.z),t.z,0,0,12,.8),Ft.hit(.5));else if(t.k==="fall")Dr((Wo.dustu||"Suya d\xFC\u015Ft\xFCn")+" \xB7 3 sn",2.6);else if(t.k==="back"){for(let e=0;e<4;e++)$n.userData.cut(e);Hr.init=zi<1?Hr.init:!1,dc(),Ft.geri()}else t.k==="lap"?(Xo.push(Et.last),zs.tur(Et.last),Et.lap<=Ns&&Ft.lap(Xo.length>1&&Et.last<=Math.min(...Xo),Et.lap===Ns),Et.lap<=Ns&&Dr("Tur "+(Et.lap-1)+" \xB7 "+Gi(Et.last)+(Et.lap===Ns?" \xB7 son tur":""),2.4)):t.k==="air"&&t.a>.34&&Dr(t.a.toFixed(2).replace(".",",")+" sn havada",1.3)}Et.ev.length>400&&(Et.ev.length=0,Ho=0);for(let t of Je)nw(t);if(iw(),Kt==="race"&&Et.lap>0){let t=zs.kapi(Et.prog-(Et.lap-1)*qe,Et.lapT);if(t&&ls()){let e=us.komsu(),n=e.on?e.onAra:e.arkaAra;n!==null&&Dr(us.yer+". s\u0131ra \xB7 "+(e.on?"\xF6ndekine ":"arkadakine ")+Wp(n,2)+" sn",1.5)}else t&&(Ft.kapi(t.fark),Dr(t.n+". kontrol \xB7 "+(t.fark===null?Gi(t.sure):ZE(t.fark)),1.5,t.fark===null||Mx(t.fark)?"":t.fark<0?"iyi":"kotu"))}}var mm=i=>{let t=i[0]-ge.position.x,e=i[2]-ge.position.z,n=Math.hypot(t,e)||.01;return{u:n,pan:Vi((t*-rr[1]+e*rr[0])/Math.max(n,1.2),-1,1)*.8,kis:1/(1+(n/5)**1.6)}};function nw(i){let t=i.y,e=t.car;for(;i.evI<t.ev.length;i.evI++){let n=t.ev[i.evI];if(n.k==="splash"){let s=mm([n.x,0,n.z]);s.u<70&&(Zn.splash(n.x,n.z,e.v[0],e.v[2],Vi(n.v/8,.5,1.2)),hm(n.x,n.z,1)),s.u<45&&Ft.splash(s.kis,s.pan)}else if(n.k==="back"){for(let s=0;s<4;s++)$n.userData.cut(i.no*4+4+s);em(e,i.prev)}}t.ev.length>200&&(t.ev.length=0,i.evI=0)}var ox=new Map;function iw(){for(let i of Et.carpma){let t=i.a===Et?i.b:i.b===Et?i.a:null,e=t||i.a,n=ox.get(e)||-9;if(ai-n<.16)continue;ox.set(e,ai);let s=Math.min(2.2,i.v*.42),r=mm([i.x,0,i.z]),a=Math.max(0,i.a.car.p[1]-.02);r.u<40&&(i.v>.8&&Zn.puff(i.x,a,i.z,i.a.car.v[0],i.a.car.v[2],Math.round(5+9*s),.35+.3*s),s>.22&&Ft.hit(s,r.pan,t?1:r.kis,!1))}Et.carpma.length=0}function lx(i,t,e,n,s,r,a,o){r>0&&Zn.wheel(i,a,s,r);for(let l=0;l<4;l++){let c=i.wh[l],u=n+l;if(!c.on||c.t===3||c.t===4||c.t<0){$n.userData.cut(u);continue}let h=Zt?c.t===2?.7:Vi((c.slip-.6)*.16,0,.6)+(c.t===1?.09:0):(c.t===2?.62:.46)+Vi(c.slip*.08,0,.3);if(h<.03){$n.userData.cut(u);continue}let d=l<2?i.R[2]*Math.cos(i.steer)+i.R[0]*Math.sin(i.steer):i.R[2],f=l<2?i.R[8]*Math.cos(i.steer)+i.R[6]*Math.sin(i.steer):i.R[8],p=t.kay(l),v=c.gx+i.R[0]*p[0]+i.R[2]*p[1],m=c.gz+i.R[6]*p[0]+i.R[8]*p[1];$n.userData.add(u,v,c.gy+.0025,m,d,f,e.gor.iz,h)}if(o>.12)for(let l of i.wh)l.on&&l.f>=0&&ai-tx>.11&&Et.fl[l.f].load<.3&&(tx=ai,Ft.crack((.5+Math.random()*.5)*o),hm(l.gx,l.gz,.3))}var cx=(i,t,e,n)=>{if(t.wet)i.value=Math.max(.12,i.value-e*.6);else if(n){let s=0;for(let r of t.wh)r.on&&(s+=r.t===2?.02:Math.min(r.slip,4)*.0016);i.value=Math.min(1,i.value+s*e)}},ux=(i,t,e,n,s)=>{if(i.land>.5&&!e.l){let r=0;for(let a of i.wh)a.on&&a.t===2&&r++;Zn.puff(i.p[0],Math.max(0,i.p[1]-t.fiz.h0),i.p[2],i.v[0],i.v[2],26,1.1),n>.1&&Ft.land(Math.min(1,i.land),r>1,n,s)}e.l=i.land>.3};function of(i){let t=Et.car,e=Kt==="race"||Kt==="count"||Kt==="finish";lx(t,un,Ce,0,void 0,1,i,1),cx(un.U.uSnow,t,i,e&&Kt!=="count"),ux(t,Ce,of,1,0),t.hit>.9&&!of.h&&Ft.hit(t.hit),of.h=t.hit>.5;let n=[];for(let s of Je){let r=s.y.car,a=mm(r.p);lx(r,s.view,s.y.arac,s.no*4+4,s.acc,e&&s.view.sec?Vi(1.15-a.u/34,0,.8)*s.sol:0,i,a.kis),cx(s.view.U.uSnow,r,i,e&&Kt!=="count"),a.u<45&&ux(r,s.y.arac,s,a.kis,a.pan),n.push({c:r,a:s.y.arac,u:a.u,pan:a.pan})}Zn.update(i),Ft.update(t,i,e&&!Fs),Ft.rakipler(n,i,e&&!Fs,ge.position,t)}var vf=i=>i.hayalet>0&&Je.length>0&&Math.floor(ai*9)%2===1,Ex=(i,t,e,n,s)=>{let r=Zt?Math.max(0,e[1]-n-(t.wh[0].on||t.wh[2].on?Math.min(t.wh[0].gy||0,t.wh[2].gy||0):0)):Math.max(0,e[1]-n-ni(e[0],e[2]));Bn.uCarA.value[i].set(e[0],e[2],t.wet?0:r,s*(t.wet?Math.max(0,1-t.wetT):1)),Bn.uCarB.value[i].x=t.R[2],Bn.uCarB.value[i].y=t.R[8]},wx=i=>{let t=0,e=0;for(let n of i.wh)n.on&&(t+=n.gy,e++);return e?t/e:0},hx=(i,t,e)=>{let n=i.rs.p,s=i.y.car,r=s.C.kutu,a=Math.hypot(s.R[2],s.R[8])||1,o=s.R[2]/a,l=s.R[8]/a,c=ge.position,u=c.x-n[0],h=c.z-n[2],d=Hi.p[0]-c.x,f=Hi.p[2]-c.z,p=u*l-h*o,v=u*o+h*l,m=c.y-n[1],g=0,_=1;if(Math.abs(p)<r[0]+e&&Math.abs(v)<r[1]+e&&m<r[2]+e)return!0;let b=(x,M,S,y)=>{if(Math.abs(M)<1e-6)return x>=S&&x<=y;let E=(S-x)/M,w=(y-x)/M;return g=Math.max(g,Math.min(E,w)),_=Math.min(_,Math.max(E,w)),g<=_};return b(p,d*l-f*o,-r[0]-t,r[0]+t)&&b(v,d*o+f*l,-r[1]-t,r[1]+t)&&b(m,Hi.p[1]+.05-c.y,-1,r[2]+t)};function sw(i){Bn.uCars.value=1+Je.length;for(let t of Je){let e=t.y.car,n=t.view,s=t.rs.p,r=s[0]-ge.position.x,a=s[2]-ge.position.z,o=Math.hypot(r,a);{let c=!t.sabit&&o<4&&(t.sil?hx(t,.15,.2):hx(t,.05,.11));t.silT=c?.3:Math.max(0,t.silT-i),t.sil=c||t.sil&&t.silT>0}t.sol=Vi(t.sol+(t.sil?-i:i)/.18,0,1),n.silik(t.sol,Bi?Bi.samples:1);let l=!!n.sec&&t.sol>0&&r*rr[0]+a*rr[1]>-.9&&o<170&&!vf(t.y);n.g.visible=l,Ex(t.no+1,e,s,t.y.arac.fiz.h0,n.sec&&!vf(t.y)?t.sol:0),Bn.uCarB.value[t.no+1].z=Sn.indexOf(t.y.arac),l&&(t.sev=o<(t.sev===0?3.8:3.3)?0:o<(t.sev<2?12.5:11.5)?1:2,n.duzey(Xe?t.sev===0?1:2:t.sev,Xe||t.sev?2:1),n.update(t.rs,i,wx(e)))}}var lf=0,uc=0;function cf(i,t=!0){let e=lf?Math.min(lf,1.5):i;if(lf=0,ai+=i,Kt==="count"){let a=Math.floor(No/Kh),o=Ft.muz.sayimYeri();uc+=e,No=Math.max(No,o===null?uc:Math.max(Math.min(o,uc),uc-.8)),zi=Math.min(1,zi+e/1.7);let l=Math.floor(No/Kh);if(l!==a&&l<3&&(ke(ri.big,String(3-l)),Ft.beep(0)),No>=oc){Kt="race";for(let c of Et.hepsi)c.run=!0;ke(ri.big,"Ba\u015Fla"),Ft.muz.mod("yaris"),Ft.beep(1),Vo=0,setTimeout(()=>{ri.big.hidden=!0},900)}}Kt==="race"&&zi<1&&(zi=Math.min(1,zi+Math.max(i,Math.min(e,.2))/.5)),Kt==="finish"&&(pf+=i,zi=Math.max(0,zi-i/2.2),pf>1.6&&gt("son").hidden&&(Or("son"),pc(),os||gt("tekrar").focus())),(Kt==="menu"||Kt==="finish"||zi<1)&&(vx+=i*.2);let n=Kt==="race"?YE():{steer:0,throttle:0,brake:0};Et.acc+=Math.min(i,.1);let s=0;for(;Et.acc>=ca&&s<40;)dc(),Et.tick(Zo&&Kt==="race"?Zo(Et.car):n),Et.acc-=ca,s++;s===40&&(Et.acc=0),ew(),tw(i);{let a=Vi(Et.acc/ca,0,1);nm(Et.car,fm,Hi,a);for(let o of Je)nm(o.y.car,o.prev,o.rs,a)}for(let a of Je)!a.y.bitti&&a.y.lap>Ns&&(a.y.bitti=a.y.total);Kt==="race"&&Et.lap>Ns&&QE(),Kt==="race"&&Et.lap===Ns-1&&ai-nx>2&&(nx=ai,Ft.muz.hazirla(7,8)),of(i),un.g.visible=!vf(Et),un.update(Hi,i,wx(Et.car)),dm(i),sw(i);let r=Et.car;if(Ex(0,r,Hi.p,Ce.fiz.h0,vf(Et)?0:1),Zt&&(jp.userData.update(Et.fl,ai,tm),df.material.uniforms.uT.value=ai,df.material.uniforms.uRing.value=tm,Qp.material.uniforms.uT.value=ai),Kt!=="menu"&&Kt!=="load"&&(ke(ri.lap,"Tur "+Vi(Et.lap,1,Ns)+"/"+Ns),ke(ri.lt,Gi(Et.lapT)),ke(ri.tt,Gi(Et.total)),ke(ri.v,String(Math.round(r.speed*3.6))),ke(ri.b,Et.best?"En iyi tur "+Gi(Et.best):"")),Je.length&&(Kt==="race"||Kt==="count"||Kt==="finish")){let a=us.kare(i);Kt==="finish"?(bx-=i)<=0&&!gt("son").hidden&&Sx():(pm(),_x.kare(us,i),a&&Kt==="race"&&(Ft.kapi(a.fark>0?-1:1),Dr(a.yer+". s\u0131raya "+(a.fark>0?"\xE7\u0131kt\u0131n":"d\xFC\u015Ft\xFCn"),1.4,a.fark>0?"iyi":"kotu")))}if(Kt==="race"||Kt==="count"){let a=zi<1?[r.R[2],r.R[8]]:rr,o=Math.hypot(a[0],a[1])||1;zs.kare({x:Hi.p[0],z:Hi.p[2],s:r.s,d:r.d,v:r.speed,yon:[r.R[2],r.R[8]],fx:a[0]/o,fz:a[1]/o,q:Math.max(0,Et.prog-Math.max(0,Et.lap-1)*qe),son:Et.lap===Ns},t),t&&Je.forEach((l,c)=>zs.nokta(c,l.rs.p[0],l.rs.p[2]))}t&&$E(),Br.userData.U.uT.value=ai,Br.userData.U.uSira.value=Kt==="menu"?1:zs.S.sira,Vo>0&&(Vo-=i,Vo<=0&&(ri.msg.hidden=!0)),t&&Oo()}var Nr=0,sr=!1,fc=!1,rw=0,tf=0,Kp=0,ya=0,zo=0,_f=0,mc=0,Tx=0;function Ax(i){requestAnimationFrame(Ax),Rx(i)}function Rx(i,t=!0){if(zr){Nr=i;return}let e=Fs||document.hidden;if(sr&&!e&&i-Nr<29){tf++;return}let n=i-Nr;if(Nr=i,!e){if(Tx++,fc&&++Kp>=60&&(tf>=40&&(sr=fc=!1,ya=zo=0),tf=Kp=0),n<700&&oi&&!wa&&(oi.feed(Math.min(n,250)*(sr?.5:1))&&(di=oi.scale),!sr))if(oi.level===Kn.length-1&&n<250){if(ya+=n,zo++,ya>2500){let s=ya/zo;if(s>21){let r=oi.cap(s);!r&&s>24&&!Xe&&!qo&&!Ko&&!$p&&(Ko=!0,Kt==="menu"&&gm()),r&&(di=oi.scale),(r||os)&&(sr=!0,fc=r&&rw++===0,tf=Kp=0)}ya=zo=0}}else ya=zo=0;Kt==="race"&&n<250&&(_f+=n,mc++),lf=n/1e3,cf(Vi(n/1e3,.001,.05),t)}}function _a(i){Kt!=="race"&&Kt!=="count"||(Fs=i,gt("dur").hidden=!i,Ft.pause(i),Ur&&Ur.reset(),i||(Nr=performance.now()))}var Cx=!1,Px=()=>os&&!Cx&&innerHeight>innerWidth*1.02,Ta=!1;function fx(){let i=Px(),t=Kt==="race"||Kt==="count";i&&t&&!Fs&&_a(!0),gt("cevir").hidden=!(i&&(t||Ta)),!i&&Ta&&(Ta=!1,pi())}var sm=null,Uo=[],Ix=()=>Zt&&In.traverse(i=>{i.material&&i.layers.isEnabled(Pn)&&(i.material.side=ae)});function rm(){for(let t of Uo)In.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}),t.userData.rt&&t.userData.rt.dispose(),t.userData.U&&t.userData.U.uNo&&t.userData.U.uNo.value.dispose();let i=sm;if(!Zt){Lr=Zp.kur(i,Bn,Xe),Br=Dp(Xe),Uo=[...Lr.parcalar,Br],In.add(...Uo),Lr.hazirla&&Lr.hazirla(Ne,In,Tr);return}Uo=[qg(i.R16,i.Y16,i.meta,i.pano,i.sdT,Xe?2:1),Kg(i.tx,i.meta,Xe),Zg(i.tx,Xe),$g(Ne,i.dal,i.agac,i.meta,Xe),Jg(i.tx,Xe),Br=Dp(Xe)],Uo[0].renderOrder=-5,In.add(...Uo)}function am(){let i=Ne.getContext(),t=new Uint8Array(4),e=[],n=di;try{um(),n=di,di=Kn[Kn.length-1],Et.reset(),dc(),nm(Et.car,fm,Hi,1),un.update(Hi,0,0),dm(0);let s=performance.now(),r=s,a=()=>e.length>2?[...e].sort((o,l)=>o-l).slice(0,3).reduce((o,l)=>o+l,0)/3:1e3;for(let o=0;o<6||o<40&&r-s<600||r-s<2500&&a()>24;o++){Oo(),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,t);let l=performance.now();o>1&&e.push(l-r),r=l}}catch(s){console.warn(s)}return di=n,Hr.init=!1,e.length?e.sort((s,r)=>s-r).slice(0,3).reduce((s,r)=>s+r,0)/Math.min(3,e.length):0}async function gm(){Ko=!1,!(zr||Xe||$p)&&($p=!0,am()>24&&(Fr(Bo,"2"),await uf(!0)))}async function uf(i,t=!0){if(Ko=!1,!(zr||i===Xe)){zr=!0;try{t&&(Or("yuk"),gt("cubuk").style.width="100%",ke(gt("yuzde"),i?"Hafif g\xF6r\xFCnt\xFC haz\u0131rlan\u0131yor":"Tam g\xF6r\xFCnt\xFC haz\u0131rlan\u0131yor"),await new Promise(e=>setTimeout(e,60))),Xe=i;for(let e in Go)In.remove(Go[e].g),Go[e].bosalt(),delete Go[e];Je=[],un.bosalt(),Sa.bosalt(i),rm(),Ix(),oi=null,sf=rf=0,Jp=0,ya=zo=0,sr=fc=!1,await un.yukle(Ce.id),kr(Ce.id,Oi),t&&Dx()}catch(e){console.warn(e),ke(gt("aracad"),"\u0130ndirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.")}zr=!1,Nr=performance.now(),t&&(Or("menu"),$o())}}function Dx(){(async()=>{let i=Ce.id,t=Sn.filter(n=>n.id!==i),e=async(n,s)=>{try{await n.yukle(s.id)}catch(r){console.warn("ara\xE7 inmedi",s.id,r)}};for(let n of t)await e({yukle:s=>Sa.yukleRakip(s)},n);for(let n of t)await e(un,n)})()}function aw(i){if(i===ce.id)return;Fr("buzrc.harita",i);let t=new URL(location.href);t.searchParams.delete("h"),Ir("buzrc.harita")!==i&&t.searchParams.set("h",i),/h=\w+/.test(t.hash)&&(t.hash=""),t.href!==location.href?location.replace(t.href):location.reload()}function ow(){Wo.yuk&&(gt("yukne").textContent=Wo.yuk,document.querySelector("#menu .giris").textContent=Wo.giris),gt("harsec").append(...Object.values(bh).map(i=>{let t=document.createElement("button");if(t.type="button",t.setAttribute("role","radio"),t.setAttribute("aria-checked",i.id===ce.id),t.textContent=i.ad,i.deneme){let e=document.createElement("i");e.textContent="deneme",t.append(" ",e)}return t.onclick=()=>{Kt==="menu"&&aw(i.id)},t}))}async function lw(){ow();let i=gt("cubuk"),t=gt("yuzde");Rs.total=(Zt?window.BUZ_BOY||8e6:((window.BUZ_HAR||{})[ce.id]||[8e6,8e6])[Xe?1:0])+((window.BUZ_ARAC||{})[sx()]||[2e6,7e5])[Xe?1:0],Rs.cb=(x,M)=>{i.style.width=(x*100).toFixed(1)+"%",ke(t,"%"+Math.round(x*100)+" \xB7 "+(M/1048576).toFixed(1).replace(".",",")+" MB")};let e=x=>Ln(x).then(M=>M.buffer.slice(M.byteOffset,M.byteOffset+M.byteLength)),n=Promise.race([Ft.load(e),new Promise(x=>setTimeout(x,25e3))]),s=()=>new Promise(x=>setTimeout(x,30)),r=new Mi(256,{type:hc,generateMipmaps:!0,minFilter:je}),a=new hi(.3,9e3,r);if(Zt){await dp();let[x,M,S,y,E,w,T,R,P,A,D,B,U,k]=await Promise.all([Te("buzA.png"),Te("buzB.png"),Te("egim.png"),Te("dip.jpg"),Te("pano.webp",{clamp:!0,aniso:4}),Te("dal.webp",{clamp:!0,clampS:!0}),ua("uzak_r.bin",Uint16Array),ua("uzak_y.bin",Uint16Array),ua("yakin_y.bin",Uint16Array),ua("kiyi_d.bin",Int8Array),ua("kiyi.bin",Int16Array),ua("agac.bin",Uint16Array),Ln("harita.bin"),Ug("meta.json")]);await n,ke(t,"Sahne kuruluyor"),await s(),Ng(P,A,D),Bg(),tp(rs),Cs.a=U,Ag(ha);let N=new Uint8Array(A.length);for(let Y=0;Y<A.length;Y++)N[Y]=A[Y]+128;let F={A:x,B:M,N:S,bed:y,map:pp(U,Cs.nx,Cs.nz,Fn,pn)},H=pp(N,400,400,Li,pn);In.add(Wg()),sm={R16:T,Y16:R,meta:k,pano:E,sdT:H,tx:F,dal:w,agac:B},rm(),df=nv(F,Bn),jp=sv(F,Bn),Qp=ov(F),$n=lv(),Zn.o.material.uniforms.tB.value=M,In.add(ev(F,Bn),df,jp,rv(),av(F),cv(),Pp(),Qp,$n,Zn.o),Ix(),a.layers.set(Pn),a.position.set(-150,.5,-20)}else{await dp(ce.id+"/veri.json");let[x,M]=await Promise.all([Zp.yukle(Xe),Te("buzB.png")]);await n,ke(t,"Sahne kuruluyor"),await s(),Rg(xv,fa,Cg),af=new Rh(Xe?768:1280),af.ciz(Ne,In,[0,0,0],0,1),sm=x,rm(),$n=Tv(),Zn.o.material.uniforms.tB.value=M;let S=Pp();In.add(S,$n,Zn.o),Zp.direkGolgesi(Ne,[S,Br],x,af);let y=ue(bn+3);a.layers.set(Tr),a.position.set(y.x,ni(y.x,y.z)+.45,y.z),Lr.kup(!0,a.position)}zs=Pv({harita:gt("harita"),yol:gt("yol")}),Br.visible=!1,Ne.autoClear=!0,a.update(Ne,In),Ne.autoClear=!1;let o=Zt?Lv:Uv[ce.id];if(mi.has("isik")||!o){o=kv(Ne,In,a,wr[2]);let x=[0,1,2].map(M=>wr[0][M]/(o.u[0][M]+o.u[2][M]*.6667));Zt||(x=[1.15,1.15,1.15]);for(let M of[o.u,o.b])for(let S of M)for(let y=0;y<3;y++)S[y]*=x[y];window.ISIK_OLCULEN=JSON.parse(JSON.stringify(o))}o={...o,g:wr[2]},Br.visible=!0,Lr&&Lr.kup(!1),Sa=new Wh(Ne,r.texture,o,{bin:x=>Lg(x),resim:x=>Te(x,{clamp:!0,clampS:!0}),hafif:Xe,sira:Sn.map(x=>x.id)}),Bn.uGolge.value=Sa.golge,un=new rc(Sa),In.add(un.g);for(let x of Sn){try{let M=JSON.parse(localStorage.getItem("buzrc.eniyi."+hf+Sh+"."+x.id)),S=nr[x.id];M&&M.t>0&&(!S||M.t<S.t)&&(nr[x.id]=M)}catch{}nr[x.id]&&!(nr[x.id].t>0)&&delete nr[x.id]}try{let x=JSON.parse(Ir("buzrc.derece"+hf)||"{}");for(let M in x)x[M]>=1&&x[M]<=4&&(Yo[M]=x[M])}catch{}cs=(mi.get("mod")||Ir("buzrc.mod"))==="zaman"?"zaman":"yaris",Ai=Vi(Math.round(+(mi.get("zor")??Ir("buzrc.zor")??0))||0,0,xa.length-1),un.geldi=()=>$o(),un.gelmedi=x=>{let M=Sn.find(S=>un.hazir(S.id));M&&M.id!==x&&(kr(M.id),ke(gt("aracad"),"Ara\xE7 indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip yeniden dene."))};{let x=mi.get("renk");try{x=x??localStorage.getItem("buzrc.renk")}catch{}let M=sx();await un.yukle(M),Rs.cb=null,kr(M,+(x||0)||0)}ke(t,"Son haz\u0131rl\u0131k"),un.showAll(!0);try{await Promise.race([Ne.compileAsync(In,ge),new Promise(x=>setTimeout(x,2e4))])}catch(x){console.warn(x)}un.showAll(!1),!Xe&&!qo&&!wa&&!ef&&mi.get("olcme")!=="0"&&(am()<=24?Ir(Bo)&&Fr(Bo,""):(Fr(Bo,Ir(Bo)?"2":"1"),ke(t,"Bilgisayar\u0131na g\xF6re hafif g\xF6r\xFCnt\xFC haz\u0131rlan\u0131yor"),await new Promise(M=>setTimeout(M,30)),await uf(!0,!1)));let l=document.documentElement,c=()=>{Kt==="race"&&!Fs&&Et.pen<=0&&(Et.respawn(Et.car.s,0),Et.ev.push({k:"back",t:Et.t,x:0,z:0,v:0}))};Ur=qv(gt("dk"));let u=!1,h=()=>gt(u&&l.classList.contains("touch")?"kolsag":"kolsol").append(gt("harita"));try{u=localStorage.getItem("buzrc.yon")==="sag"}catch{}let d=()=>{l.classList.toggle("ters",u),Ur.ters=u,h();for(let x of["yon","yon2"])ke(gt(x),"Y\xF6n: "+(u?"sa\u011Fda":"solda"))};d();for(let x of["yon","yon2"])gt(x).onclick=()=>{Ft.start(),Ft.tikla(),u=!u;try{localStorage.setItem("buzrc.yon",u?"sag":"sol")}catch{}d()};let f=x=>{l.classList.contains("touch")!==x&&(l.classList.toggle("touch",x),Ur.reset(),h(),pc())};addEventListener("touchstart",()=>f(!0),{passive:!0});for(let x of["touchend","click"])addEventListener(x,()=>Ft.start(),{passive:!0});addEventListener("gesturestart",x=>x.preventDefault()),gt("dkdur").onclick=()=>_a(!0),gt("dkdon").onclick=c;let p=()=>document.fullscreenElement||document.webkitFullscreenElement;gt("tam").hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled),gt("tam").onclick=async()=>{try{if(p())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await(l.requestFullscreen||l.webkitRequestFullscreen).call(l);try{await screen.orientation.lock("landscape")}catch{}}}catch{}},gt("dikoyna").onclick=()=>{Cx=!0,gt("cevir").hidden=!0,Ta&&(Ta=!1,pi())},addEventListener("orientationchange",()=>setTimeout(fx,80));{let x=gt("hk");gt("hkac").onclick=()=>x.showModal(),gt("hkx").onclick=()=>x.close(),x.onclick=M=>{M.target===x&&x.close()};for(let M of["keydown","keyup","pointerdown","pointermove","touchstart","touchmove"])x.addEventListener(M,S=>S.stopPropagation(),{passive:!0})}addEventListener("keydown",x=>{if(x.repeat){(x.code.startsWith("Arrow")||x.code==="Space")&&x.preventDefault();return}Ti[x.code]=!0;let M=x.code;if((M.startsWith("Arrow")||M==="Space")&&x.preventDefault(),os||f(!1),x.target instanceof HTMLButtonElement&&(M==="Enter"||M==="Space")){x.preventDefault(),x.target.click();return}if(M==="KeyP"||M==="Escape")_a(!Fs);else if(M==="KeyM")Ft.next(),Ft.start(),g(),Ft.tikla();else if(M==="KeyN")Ft.start(),b();else if(M==="KeyR")c();else if(Kt==="menu"&&(M==="ArrowLeft"||M==="ArrowRight")){let S=Sn.indexOf(Ce),y=Sn.length;Ft.start(),kr(Sn[(S+(M==="ArrowRight"?1:y-1))%y].id),Ft.arm()}else Kt==="menu"&&(M==="ArrowUp"||M==="ArrowDown"||M==="KeyC")?(Ft.start(),kr(Ce.id,Oi+(M==="ArrowUp"?-1:1)),Ft.tikla(1,Oi)):(M==="Enter"||M==="Space")&&(Kt==="menu"||Kt==="finish"&&pf>1.6)&&pi()}),addEventListener("keyup",x=>{Ti[x.code]=!1}),addEventListener("blur",()=>{for(let x in Ti)Ti[x]=!1;Kt==="race"&&_a(!0),Ft.uyu(!0)}),addEventListener("focus",()=>Ft.uyu(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&_a(!0),Ft.uyu(document.hidden)});let v=["kapal\u0131","az","a\xE7\u0131k"],m=(x,M,S)=>{for(let y of x){let E=gt(y);E.dataset.l=S,E.setAttribute("aria-label",M+": "+v[S]),E.title=M+": "+v[S],ke(E.lastElementChild,M+": "+v[S])}},g=()=>m(["ses","ses2"],"Ses",Ft.level),_=()=>m(["muz","muz2"],"M\xFCzik",Ft.muz.duzey),b=()=>{Ft.muz.setDuzey((Ft.muz.duzey+2)%3),_(),Ft.tikla()};g(),_(),gt("ses").onclick=gt("ses2").onclick=()=>{Ft.next(),Ft.start(),g(),Ft.tikla()},gt("muz").onclick=gt("muz2").onclick=()=>{Ft.start(),b()},gt("gor").onclick=()=>{Kt!=="menu"||zr||(Ft.start(),Ft.tikla(),qo=Xe?"tam":"hafif",Fr("buzrc.gor",qo),uf(!Xe))},gt("basla").onclick=pi,gt("tekrar").onclick=pi,gt("devam").onclick=()=>{Ft.tikla(),_a(!1)},gt("menuye").onclick=gt("menuye2").onclick=()=>{Ft.tikla(2),Fs=!1,Ft.pause(!1),ix()},new ResizeObserver(()=>{pc(),fx(),!ef&&(um(),Fs&&(dm(0),Oo()))}).observe(Bs);try{window.claude?.hot?.snapshot(()=>({bests:nr}))}catch{}if(Ea&&(Zo=op({skill:1,serit:Zt?-1.05:Qs[0]})),wa&&(di=+wa),ix(),Or("yuk"),window.buz={sim:Et,cam:ge,cs:Hr,scene:In,renderer:Ne,errs:nf,T:vn,frame:cf,draw:Oo,start:pi,sound:Ft,view:un,ARACLAR:Sn,arac:(x,M)=>(kr(x,M),Ce.id),get mod(){return cs},set mod(x){mf(x)},get zor(){return Ai},set zor(x){mf(cs,x)},get R(){return Je},sira:us,get depo(){return Sa},get hafif(){return Xe},gorunumYap:uf,zayifOlc:am,get mesgul(){return zr},get sc(){return oi},get scale(){return di},get state(){return Kt},set drv(x){Zo=x?op({skill:+x,serit:Zt?-1.05:Qs[0]}):null},kare(x,M=1/60){for(let S=0;S<x;S++)cf(M,S===x-1)},bak(x,M,S){ge.position.set(...x),ge.up.set(0,1,0),ge.lookAt(...M),S&&(ge.fov=S,ge.updateProjectionMatrix()),Oo()},info:()=>Ne.info.render,PHONE:os,HDR:lm,MSMAX:xf,get dk(){return Ur},get yon(){return zs},get cap30(){return sr},set cap30(x){sr=!!x},get capKilit(){return fc},olc:()=>({n:mc,t:_f}),tik:Rx,get kareN(){return Tx},yuk(){let x=Ne.info;x.autoReset=!1,x.reset(),Oo();let M={ucgen:x.render.triangles,cagri:x.render.calls};return x.autoReset=!0,M},dbg:{U:Bn,mcam:ir,show(){ba.u.t.value=Ma.texture,ba.u.b.value=er.texture,ba.run(null)},rt:()=>[Bi,Ma]}},cf(1/60),nf.length){Or("yuk"),ke(t,"Ekran kart\u0131 sahneyi \xE7izemedi: "+String(nf[0]).split(`
`)[0].slice(0,160));return}Or("menu"),os||gt("basla").focus(),ef||(Nr=performance.now(),requestAnimationFrame(Ax),Ea&&pi()),Dx(),Ft.loadMuz(e)}var dx=i=>{i&&i.bests&&(nr=i.bests),lw().catch(t=>{console.error(t);let e=gt("yuzde");e&&(e.textContent="A\xE7\u0131lamad\u0131: "+(t&&t.message?t.message:t))})},px=()=>{window.claude?.hot?.ready?window.claude.hot.ready(dx):dx(window.claude?.hot?.data??{})},cw=()=>{try{let i=Ne.getContext(),t=i.getExtension("WEBGL_debug_renderer_info");return/swiftshader|llvmpipe|softpipe|software|basic render/i.test(i.getParameter(t?t.UNMASKED_RENDERER_WEBGL:i.RENDERER))}catch{return!1}};if(!ef&&!window.BUZ_YINE&&!mi.has("yine")&&cw()){let i=document.documentElement,t=gt("yukne"),e=t.textContent,n=document.createElement("button");i.classList.add("glyok"),t.textContent="Bu taray\u0131c\u0131da ekran kart\u0131 h\u0131zland\u0131rmas\u0131 kapal\u0131; oyun b\xF6yle \xE7ok yava\u015F \xE7al\u0131\u015F\u0131r.",n.type="button",n.className="ana",n.textContent="Yine de a\xE7",t.after(n),n.onclick=()=>{n.remove(),t.textContent=e,i.classList.remove("glyok"),px()}}else px();})();
