(()=>{var N0=Object.defineProperty;var U0=(i,t)=>{for(var e in t)N0(i,e,{get:t[e],enumerable:!0})};var Fd=0,uu=1,Bd=2;var uo=1,Od=2,Kr=3,Li=0,_n=1,De=2,nr=0,Zr=1,fu=2,du=3,pu=4,Jr=5;var ir=100,kd=101,zd=102,Hd=103,Vd=104,sc=200,sr=201,Gd=202,Wd=203,mu=204,rr=205,qd=206,Xd=207,Yd=208,Kd=209,Zd=210,Jd=211,$d=212,jd=213,Qd=214,Ml=0,Sl=1,bl=2,kr=3,Tl=4,El=5,wl=6,Al=7,gu=0,tp=1,ep=2,ii=0,vu=1,xu=2,_u=3,yu=4,Mu=5,Su=6,bu=7;var Tu=300,ss=301,Ls=302,fo=303,po=304,Ei=1e3,zn=1001,Rl=1002,Pe=1003,rc=1004;var Eu=1005;var Le=1006,np=1007;var yn=1008;var sn=1009,wu=1010,Au=1011,$r=1012,ac=1013,Zn=1014,Dn=1015,Mn=1016,oc=1017,lc=1018,ar=1020,Ru=35902,Cu=35899,Iu=1021,Pu=1022,Nn=1023,wi=1026,Di=1027,rs=1028,cc=1029,Ds=1030,hc=1031;var uc=1033,mo=33776,go=33777,vo=33778,xo=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,vc=37492,xc=37496,_c=37488,yc=37489,_o=37490,Mc=37491,Sc=37808,bc=37809,Tc=37810,Ec=37811,wc=37812,Ac=37813,Rc=37814,Cc=37815,Ic=37816,Pc=37817,Lc=37818,Dc=37819,Nc=37820,Uc=37821,Fc=36492,Bc=36494,Oc=36495,kc=36283,zc=36284,yo=36285,Hc=36286;var ka=2300,Cl=2301,_l=2302,nu=2303,iu=2400,su=2401,ru=2402;var ip=3200;var Lu=0,sp=1,si="",Ln="srgb",Js="srgb-linear",za="linear",Re="srgb";var yl=7680;var rp=519,ap=512,op=513,lp=514,Du=515,cp=516,hp=517,Nu=518,Uu=519,up=35044,jr=35048;var Fu="300 es",ti=2e3,Ha=2001;function F0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var B0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(B0.Float16Array=Float16Array);function O0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){let i=Va("canvas");return i.style.display="block",i}var id={},zr=null;function Bu(...i){let t="THREE."+i.shift();zr?zr("log",t,...i):console.log(t,...i)}function dp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=dp(i);let t="THREE."+i.shift();if(zr)zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=dp(i);let t="THREE."+i.shift();if(zr)zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ti(...i){let t=i.join(" ");t in id||(id[t]=!0,Xt(...i))}function pp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mp={[Ml]:Ml,[bl]:wl,[Tl]:Tl,[kr]:El,[Sl]:Sl,[wl]:bl,[Al]:Al,[El]:kr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ih=Math.PI/180,Il=180/Math.PI;function Qr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function k0(i,t){return(i%t+t)%t}function Ph(i,t,e){return(1-e)*i+e*t}function Vc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ou(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function z0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function H0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Wu=class Wu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wu.prototype.isVector2=!0;var Et=Wu,gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*x;p<0&&(f=-f,d=-d,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);m=Math.sin(m*_)/y,o=Math.sin(o*_)/y,l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qu=class qu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lh.copy(this).projectOnVector(t),this.sub(Lh)}reflect(t){return this.sub(Lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qu.prototype.isVector3=!0;var W=qu,Lh=new W,sd=new gn,Xu=class Xu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],_=s[1],y=s[4],M=s[7],b=s[2],S=s[5],v=s[8];return r[0]=a*x+o*_+l*b,r[3]=a*p+o*y+l*S,r[6]=a*m+o*M+l*v,r[1]=c*x+h*_+u*b,r[4]=c*p+h*y+u*S,r[7]=c*m+h*M+u*v,r[2]=f*x+d*_+g*b,r[5]=f*p+d*y+g*S,r[8]=f*m+d*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dh.makeScale(t,e)),this}rotate(t){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dh.makeRotation(-t)),this}translate(t,e){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xu.prototype.isMatrix3=!0;var Jt=Xu,Dh=new Jt,rd=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V0(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:za,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}var de=V0();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,Pl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{br===void 0&&(br=Va("canvas")),br.width=t.width,br.height=t.height;let s=br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Va("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},G0=0,Hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nh(s[a].image)):r.push(Nh(s[a]))}else r=Nh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var W0=0,Uh=new W,vn=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=Le,a=yn,o=Nn,l=sn,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Qr(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uh).x}get height(){return this.source.getSize(Uh).y}get depth(){return this.source.getSize(Uh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Tu;vn.DEFAULT_ANISOTROPY=1;var Yu=class Yu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,b=(m+1)/2,S=(h+f)/4,v=(u+x)/4,T=(g+p)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=v/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=v/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yu.prototype.isVector4=!0;var ee=Yu,Ll=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ga=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vr=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ic=class ic{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ic().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),a=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(q0,t,X0)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ss.crossVectors(n,qn),Ss.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ss.crossVectors(n,qn)),Ss.normalize(),qo.crossVectors(qn,Ss),s[0]=Ss.x,s[4]=qo.x,s[8]=qn.x,s[1]=Ss.y,s[5]=qo.y,s[9]=qn.y,s[2]=Ss.z,s[6]=qo.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],y=n[7],M=n[11],b=n[15],S=s[0],v=s[4],T=s[8],L=s[12],A=s[1],C=s[5],I=s[9],R=s[13],F=s[2],V=s[6],k=s[10],U=s[14],z=s[3],O=s[7],P=s[11],H=s[15];return r[0]=a*S+o*A+l*F+c*z,r[4]=a*v+o*C+l*V+c*O,r[8]=a*T+o*I+l*k+c*P,r[12]=a*L+o*R+l*U+c*H,r[1]=h*S+u*A+f*F+d*z,r[5]=h*v+u*C+f*V+d*O,r[9]=h*T+u*I+f*k+d*P,r[13]=h*L+u*R+f*U+d*H,r[2]=g*S+x*A+p*F+m*z,r[6]=g*v+x*C+p*V+m*O,r[10]=g*T+x*I+p*k+m*P,r[14]=g*L+x*R+p*U+m*H,r[3]=_*S+y*A+M*F+b*z,r[7]=_*v+y*C+M*V+b*O,r[11]=_*T+y*I+M*k+b*P,r[15]=_*L+y*R+M*U+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15],_=l*d-c*f,y=o*d-c*u,M=o*f-l*u,b=a*d-c*h,S=a*f-l*h,v=a*u-o*h;return e*(x*_-p*y+m*M)-n*(g*_-p*b+m*S)+s*(g*y-x*b+m*v)-r*(g*M-x*S+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=e*o-n*a,y=e*l-s*a,M=e*c-r*a,b=n*l-s*o,S=n*c-r*o,v=s*c-r*l,T=h*x-u*g,L=h*p-f*g,A=h*m-d*g,C=u*p-f*x,I=u*m-d*x,R=f*m-d*p,F=_*R-y*I+M*C+b*A-S*L+v*T;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return t[0]=(o*R-l*I+c*C)*V,t[1]=(s*I-n*R-r*C)*V,t[2]=(x*v-p*S+m*b)*V,t[3]=(f*S-u*v-d*b)*V,t[4]=(l*A-a*R-c*L)*V,t[5]=(e*R-s*A+r*L)*V,t[6]=(p*M-g*v-m*y)*V,t[7]=(h*v-f*M+d*y)*V,t[8]=(a*I-o*A+c*T)*V,t[9]=(n*A-e*I-r*T)*V,t[10]=(g*S-x*M+m*_)*V,t[11]=(u*M-h*S-d*_)*V,t[12]=(o*L-a*C-l*T)*V,t[13]=(e*C-n*L+s*T)*V,t[14]=(x*y-g*b-p*_)*V,t[15]=(h*b-u*y+f*_)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,p=a*u,m=o*u,_=l*c,y=l*h,M=l*u,b=n.x,S=n.y,v=n.z;return s[0]=(1-(x+m))*b,s[1]=(d+M)*b,s[2]=(g-y)*b,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+y)*v,s[9]=(p-_)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),l=Tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,h=1/o,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ti,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ti)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ha)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ti,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ti)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ha)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ic.prototype.isMatrix4=!0;var pe=ic,Tr=new W,ui=new pe,q0=new W(0,0,0),X0=new W(1,1,1),Ss=new W,qo=new W,qn=new W,od=new pe,ld=new gn,ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Y0=0,cd=new W,Er=new gn,Ji=new pe,Xo=new W,Ia=new W,K0=new W,Z0=new gn,hd=new W(1,0,0),ud=new W(0,1,0),fd=new W(0,0,1),dd={type:"added"},J0={type:"removed"},wr={type:"childadded",child:null},Fh={type:"childremoved",child:null},Bh=!0,Oh=!0,Ri=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new ei,n=new gn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Jt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Bh,this.matrixWorldAutoUpdate=Oh,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(fd,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xo.copy(t):Xo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Ia,Xo,this.up):Ji.lookAt(Xo,Ia,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Ji),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),wr.child=t,this.dispatchEvent(wr),wr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(J0),Fh.child=t,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,K0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,Z0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh=t}};Ri.DEFAULT_UP=new W(0,1,0);var ln=class extends Ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},$0={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},qs={h:0,s:0,l:0};function kh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=k0(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=kh(a,r,t+1/3),this.g=kh(a,r,t),this.b=kh(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let n=gp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return de.workingToColorSpace(An.copy(this),t),Math.round(ae(An.r*255,0,255))*65536+Math.round(ae(An.g*255,0,255))*256+Math.round(ae(An.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Ln){de.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(qs),fi.s===0&&(fi.h=qs.h),qs.s===0&&(qs.h=fi.h);let n=Ph(fi.h,qs.h,e),s=Ph(fi.s,qs.s,e),r=Ph(fi.l,qs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new me;me.NAMES=gp;var Ci=class extends Ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new W,$i=new W,zh=new W,ji=new W,Ar=new W,Rr=new W,pd=new W,Hh=new W,Vh=new W,Gh=new W,Wh=new ee,qh=new ee,Xh=new ee,qa=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),$i.subVectors(n,e),zh.subVectors(t,e);let a=di.dot(di),o=di.dot($i),l=di.dot(zh),c=$i.dot($i),h=$i.dot(zh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wh.setScalar(0),qh.setScalar(0),Xh.setScalar(0),Wh.fromBufferAttribute(t,e),qh.fromBufferAttribute(t,n),Xh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wh,r.x),a.addScaledVector(qh,r.y),a.addScaledVector(Xh,r.z),a}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),$i.subVectors(t,e),di.cross($i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),di.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,n),Rr.subVectors(r,n),Hh.subVectors(t,n);let l=Ar.dot(Hh),c=Rr.dot(Hh);if(l<=0&&c<=0)return e.copy(n);Vh.subVectors(t,s);let h=Ar.dot(Vh),u=Rr.dot(Vh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ar,a);Gh.subVectors(t,r);let d=Ar.dot(Gh),g=Rr.dot(Gh);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Rr,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return pd.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(pd,o);let m=1/(p+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(Ar,a).addScaledVector(Rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pa),Ko.subVectors(this.max,Pa),Cr.subVectors(t.a,Pa),Ir.subVectors(t.b,Pa),Pr.subVectors(t.c,Pa),!Yh(j0,Cr,Ir,Pr,Ko)))return!1;bs.subVectors(Ir,Cr),Ts.subVectors(Pr,Ir),Xs.subVectors(Cr,Pr);let e=[0,-bs.z,bs.y,0,-Ts.z,Ts.y,0,-Xs.z,Xs.y,bs.z,0,-bs.x,Ts.z,0,-Ts.x,Xs.z,0,-Xs.x,-bs.y,bs.x,0,-Ts.y,Ts.x,0,-Xs.y,Xs.x,0];return Yh(e,Cr,Ir,Pr,Ko)?(Zo.crossVectors(bs,Ts),e=[Zo.x,Zo.y,Zo.z],Yh(e,Cr,Ir,Pr,Ko)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new W,new W,new W,new W,new W,new W,new W,new W],pi=new W,Yo=new Ii,Cr=new W,Ir=new W,Pr=new W,bs=new W,Ts=new W,Xs=new W,Pa=new W,Ko=new W,Zo=new W,Ys=new W,j0=[1,0,0,0,1,0,0,0,1];function Yh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ys.fromArray(i,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=t.dot(Ys),c=e.dot(Ys),h=n.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nn=new W,Jo=new Et,Q0=0,Kt=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=up,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?Ou(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jo.fromBufferAttribute(this,e),Jo.applyMatrix3(t),this.setXY(e,Jo.x,Jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):z0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):H0(t,this.array)}};var Xa=class extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ya=class extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},tg=new Ii,La=new W,Kh=new W,ws=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(Kh)),this.expandByPoint(La.copy(t.center).sub(Kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},eg=0,Qn=new pe,Zh=new Ri,Lr=new W,Xn=new Ii,Da=new Ii,Si=new W,$o=new W,jo=new W,Ae=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(F0(t)?Ya:Xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return Zh.lookAt(t),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?($o.addVectors(this.boundingBox.min,Xn.min),jo.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint($o),this.boundingBox.expandByPoint(jo)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?($o.addVectors(Xn.min,Da.min),jo.addVectors(Xn.max,Da.max),Xn.expandByPoint($o),Xn.expandByPoint(jo)):(Xn.expandByPoint(Da.min),Xn.expandByPoint(Da.max))}Xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Si.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Si));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Si.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(t,c),Si.add(Lr)),s=Math.max(s,n.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new W,l[L]=new W;let h=new W,u=new W,f=new W,d=new Et,g=new Et,x=new Et,p=new W,m=new W;function _(L,A,C){c[L]=c[A]=c[C]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,L),g.fromBufferAttribute(r,A),x.fromBufferAttribute(r,C),u.sub(h),f.sub(h),g.sub(d),x.sub(d);let I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(I),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(I),o[L].add(p),o[A].add(p),o[C].add(p),l[L].add(m),l[A].add(m),l[C].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,A=y.length;L<A;++L){let C=y[L],I=C.start,R=C.count;for(let F=I,V=Math.min(t.count,I+R);F<V;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new W,b=new W,S=new W,v=new W;function T(L){S.fromBufferAttribute(s,L),v.copy(S);let A=o[L];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),b.crossVectors(v,A);let I=b.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,I)}for(let L=0,A=n.count;L<A;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Si.fromBufferAttribute(t,e),Si.normalize(),t.setXYZ(e,Si.x,Si.y,Si.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Kt(f,h,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jh=new W,ng=new W,ig=new Jt,mi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jh.subVectors(n,e).cross(ng.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ig.getNormalMatrix(t),s=this.coplanarPoint(Jh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sg=0,$s=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=Zr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mu,this.blendDst=rr,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yl,this.stencilZFail=yl,this.stencilZPass=yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ts=new W,$h=new W,Qo=new W,tl=new W,Dl=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$h.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),tl.copy(this.origin).sub($h);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qo),o=tl.dot(this.direction),l=-tl.dot(Qo),c=tl.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($h).addScaledVector(Qo,f),d}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),b=Math.abs(c),S=Math.abs(h),v,T,L,A,C,I,R,F,V,k,U,z;if(M>=b&&M>=S?(L=l,I=u,V=g,z=m,l>=0?(v=c,T=h,A=f,C=d,R=x,F=p,k=_,U=y):(v=h,T=c,A=d,C=f,R=p,F=x,k=y,U=_)):b>=S?(L=c,I=f,V=x,z=_,c>=0?(v=h,T=l,A=d,C=u,R=p,F=g,k=y,U=m):(v=l,T=h,A=u,C=d,R=g,F=p,k=m,U=y)):(L=h,I=d,V=p,z=y,h>=0?(v=l,T=c,A=u,C=f,R=g,F=x,k=m,U=_):(v=c,T=l,A=f,C=u,R=x,F=g,k=_,U=m)),L===0)return null;let O=v/L,P=T/L,H=1/L,Y=A-O*I,rt=C-P*I,N=R-O*V,J=F-P*V,nt=k-O*z,ot=U-P*z,ht=nt*J-ot*N,St=Y*ot-rt*nt,Qt=N*rt-J*Y;if(s){if(ht<0||St<0||Qt<0)return null}else if((ht<0||St<0||Qt<0)&&(ht>0||St>0||Qt>0))return null;let ut=ht+St+Qt;if(ut===0)return null;let _t=H*(ht*I+St*V+Qt*z);return(ut>0?_t<0:_t>0)?null:this.at(_t/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nl=class extends $s{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},md=new pe,Ks=new Dl,el=new ws,gd=new W,nl=new W,il=new W,sl=new W,vd=new W,xd=new W,_d=new W,rl=new Et,al=new Et,ol=new Et,jh=new ee,ll=new ee,yd=new W,cl=new W,ie=class extends Ri{constructor(t=new Ae,e=new Nl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ll.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(jh.fromBufferAttribute(a[c],e),o?ll.addScaledVector(jh,u):ll.addScaledVector(jh.sub(n),u))}n.add(ll)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(el.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(el,gd)===null||Ks.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(md.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(md),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,b=y;M<b;M+=3){let S=o.getX(M),v=o.getX(M+1),T=o.getX(M+2);s=hl(this,m,t,n,c,h,u,S,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);s=hl(this,a,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,b=y;M<b;M+=3){let S=M,v=M+1,T=M+2;s=hl(this,m,t,n,c,h,u,S,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,y=p+1,M=p+2;s=hl(this,a,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function rg(i,t,e,n,s,r,a,o){let l;if(t.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;cl.copy(o),cl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cl);return c<e.near||c>e.far?null:{distance:c,point:cl.clone(),object:i}}function hl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,nl),i.getVertexAttribute("position",l,il),i.getVertexAttribute("position",c,sl);let h=rg(i,t,e,n,nl,il,sl,yd);if(h){let u=new W;qa.getBarycoord(yd,nl,il,sl,u),s&&(i.getVertexAttribute("uv",o,rl),i.getVertexAttribute("uv",l,al),i.getVertexAttribute("uv",c,ol),h.uv=new Et().addScaledVector(rl,u.x).addScaledVector(al,u.y).addScaledVector(ol,u.z)),r&&(i.getVertexAttribute("uv1",o,rl),i.getVertexAttribute("uv1",l,al),i.getVertexAttribute("uv1",c,ol),h.uv1=new Et().addScaledVector(rl,u.x).addScaledVector(al,u.y).addScaledVector(ol,u.z)),a&&(i.getVertexAttribute("normal",o,vd),i.getVertexAttribute("normal",l,xd),i.getVertexAttribute("normal",c,_d),h.normal=new W().addScaledVector(vd,u.x).addScaledVector(xd,u.y).addScaledVector(_d,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new W,materialIndex:0};qa.getNormal(nl,il,sl,f.normal),h.face=f,h.barycoord=u}return h}var ni=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Pe,h=Pe,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class extends Kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new pe,Md=new pe,ul=[],Sd=new Ii,ag=new pe,Na=new ie,Ua=new ws,As=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),Sd.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Dr),Ua.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(n),t.ray.intersectsSphere(Ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Md.multiplyMatrices(n,Dr),Na.matrixWorld=Md,Na.raycast(t,ul);for(let a=0,o=ul.length;a<o;a++){let l=ul[a];l.instanceId=r,l.object=this,e.push(l)}ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(s*this.count),s,this.count,rs,Dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zs=new ws,og=new Et(.5,.5),fl=new W,js=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,d-h,m-g,b-_).normalize(),s[1].setComponents(c+a,d+h,m+g,b+_).normalize(),s[2].setComponents(c+o,d+u,m+x,b+y).normalize(),s[3].setComponents(c-o,d-u,m-x,b-y).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,m-p,b-M).normalize();else if(s[4].setComponents(c-l,d-f,m-p,b-M).normalize(),e===ti)s[5].setComponents(c+l,d+f,m+p,b+M).normalize();else if(e===Ha)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);let e=og.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fl.x=s.normal.x>0?t.max.x:t.min.x,fl.y=s.normal.y>0?t.max.y:t.min.y,fl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bd=new pe,Ul=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new js),n[s].setFromProjectionMatrix(bd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new js),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ka=class extends vn{constructor(t=[],e=ss,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Za=class extends vn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends vn{constructor(t,e,n=Zn,s,r,a,o=Pe,l=Pe,c,h=wi,u=1){if(h!==wi&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ja=class extends gi{constructor(t,e=Zn,n=ss,s,r,a=Pe,o=Pe,l,c=wi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$a=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wr=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(u,2));function g(x,p,m,_,y,M,b,S,v,T,L){let A=M/v,C=b/T,I=M/2,R=b/2,F=S/2,V=v+1,k=T+1,U=0,z=0,O=new W;for(let P=0;P<k;P++){let H=P*C-R;for(let Y=0;Y<V;Y++){let rt=Y*A-I;O[x]=rt*_,O[p]=H*y,O[m]=F,c.push(O.x,O.y,O.z),O[x]=0,O[p]=0,O[m]=S>0?1:-1,h.push(O.x,O.y,O.z),u.push(Y/v),u.push(1-P/T),U+=1}}for(let P=0;P<T;P++)for(let H=0;H<v;H++){let Y=f+H+V*P,rt=f+H+V*(P+1),N=f+(H+1)+V*(P+1),J=f+(H+1)+V*P;l.push(Y,rt,J),l.push(rt,N,J),z+=6}o.addGroup(d,z,L),d+=z,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qs=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new we(u,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(d,2));function _(){let M=new W,b=new W,S=0,v=(e-t)/n;for(let T=0;T<=r;T++){let L=[],A=T/r,C=A*(e-t)+t;for(let I=0;I<=s;I++){let R=I/s,F=R*l+o,V=Math.sin(F),k=Math.cos(F);b.x=C*V,b.y=-A*n+p,b.z=C*k,u.push(b.x,b.y,b.z),M.set(V,v,k).normalize(),f.push(M.x,M.y,M.z),d.push(R,1-A),L.push(g++)}x.push(L)}for(let T=0;T<s;T++)for(let L=0;L<r;L++){let A=x[L][T],C=x[L+1][T],I=x[L+1][T+1],R=x[L][T+1];(t>0||L!==0)&&(h.push(A,C,R),S+=3),(e>0||L!==r-1)&&(h.push(C,I,R),S+=3)}c.addGroup(m,S,0),m+=S}function y(M){let b=g,S=new Et,v=new W,T=0,L=M===!0?t:e,A=M===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let F=I/s*l+o,V=Math.cos(F),k=Math.sin(F);v.x=L*k,v.y=p*A,v.z=L*V,u.push(v.x,v.y,v.z),f.push(0,A,0),S.x=V*.5+.5,S.y=k*.5*A+.5,d.push(S.x,S.y),g++}for(let I=0;I<s;I++){let R=b+I,F=C+I;M===!0?h.push(F,F+1,R):h.push(F+1,F,R),T+=3}c.addGroup(m,T,M===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fl=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new W,M=new W,b=new W;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],M),d(e[S+2],b),l(y,M,b,_)}function l(_,y,M,b){let S=b+1,v=[];for(let T=0;T<=S;T++){v[T]=[];let L=_.clone().lerp(M,T/S),A=y.clone().lerp(M,T/S),C=S-T;for(let I=0;I<=C;I++)I===0&&T===S?v[T][I]=L:v[T][I]=L.clone().lerp(A,I/C)}for(let T=0;T<S;T++)for(let L=0;L<2*(S-T)-1;L++){let A=Math.floor(L/2);L%2===0?(f(v[T][A+1]),f(v[T+1][A]),f(v[T][A])):(f(v[T][A+1]),f(v[T+1][A+1]),f(v[T+1][A]))}}function c(_){let y=new W;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new W;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=p(_)/2/Math.PI+.5,b=m(_)/Math.PI+.5;a.push(M,1-b)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],b=a[_+4],S=Math.max(y,M,b),v=Math.min(y,M,b);S>.9&&v<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){let _=new W,y=new W,M=new W,b=new W,S=new Et,v=new Et,T=new Et;for(let L=0,A=0;L<r.length;L+=9,A+=6){_.set(r[L+0],r[L+1],r[L+2]),y.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),S.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),T.set(a[A+4],a[A+5]),b.copy(_).add(y).add(M).divideScalar(3);let C=p(b);x(S,A+0,_,C),x(v,A+2,y,C),x(T,A+4,M,C)}}function x(_,y,M,b){b<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=b/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Et:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],o=new W,l=new pe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},qr=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends qr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ku(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Td=new W,Ed=new W,Qh=new ku,tu=new ku,eu=new ku,Ol=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ed.subVectors(s[0],s[1]).add(s[0]),c=Ed);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Td.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Td),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Qh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),tu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),eu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Qh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),tu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),eu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Qh.calc(l),tu.calc(l),eu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function lg(i,t){let e=1-i;return e*e*t}function cg(i,t){return 2*(1-i)*i*t}function hg(i,t){return i*i*t}function Ba(i,t,e,n){return lg(i,t)+cg(i,e)+hg(i,n)}function ug(i,t){let e=1-i;return e*e*e*t}function fg(i,t){let e=1-i;return 3*e*e*i*t}function dg(i,t){return 3*(1-i)*i*i*t}function pg(i,t){return i*i*i*t}function Oa(i,t,e,n,s){return ug(i,t)+fg(i,e)+dg(i,n)+pg(i,s)}var ja=class extends Yn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(t,s.x,r.x,a.x,o.x),Oa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kl=class extends Yn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(t,s.x,r.x,a.x,o.x),Oa(t,s.y,r.y,a.y,o.y),Oa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends Yn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends Yn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends Yn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ba(t,s.x,r.x,a.x),Ba(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends Yn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ba(t,s.x,r.x,a.x),Ba(t,s.y,r.y,a.y),Ba(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(wd(o,l.x,c.x,h.x,u.x),wd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Ad=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:Ol,CubicBezierCurve:ja,CubicBezierCurve3:kl,EllipseCurve:qr,LineCurve:Qa,LineCurve3:zl,QuadraticBezierCurve:to,QuadraticBezierCurve3:Hl,SplineCurve:eo}),Vl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ad[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ad[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},tr=class extends Vl{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qa(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new to(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ja(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new qr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xr=class extends tr{constructor(t){super(t),this.uuid=Qr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new tr().fromJSON(s))}return this}};function mg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=yg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return no(r,a,e,o,l,c,0),a}function vp(i,t,e,n,s){let r;if(s===Pg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Rd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Rd(a/n|0,i[a],i[a+1],r);return r&&Yr(r,r.next)&&(so(r),r=r.next),r}function er(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Eg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?vg(i,n,s,r):gg(i)){t.push(l.i,i.i,c.i),so(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=xg(er(i),t),no(i,t,e,n,s,r,2)):a===2&&_g(i,t,e,n,s,r):no(er(i),t,e,n,s,r,1);break}}}function gg(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Fa(s,o,r,l,a,c,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),x=Math.max(o,l,c),p=Math.max(h,u,f),m=au(d,g,t,e,n),_=au(x,p,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Fa(o,h,l,u,c,f,y.x,y.y)&&Ke(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Fa(o,h,l,u,c,f,M.x,M.y)&&Ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Fa(o,h,l,u,c,f,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Fa(o,h,l,u,c,f,M.x,M.y)&&Ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Yr(n,s)&&_p(n,e,e.next,s)&&io(n,s)&&io(s,n)&&(t.push(n.i,e.i,s.i),so(e),so(e.next),e=i=s),e=e.next}while(e!==i);return er(e)}function _g(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rg(a,o)){let l=yp(a,o);a=er(a,a.next),l=er(l,l.next),no(a,t,e,n,s,r,0),no(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=vp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ag(c))}s.sort(Mg);for(let r=0;r<s.length;r++)e=Sg(s[r],e);return e}function Mg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Sg(i,t){let e=bg(i,t);if(!e)return t;let n=yp(e,i);return er(n,n.next),er(e,e.next)}function bg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Yr(i,e))return e;do{if(Yr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&xp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);io(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Tg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Tg(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function Eg(i,t,e,n){let s=i;do s.z===0&&(s.z=au(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wg(s)}function wg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function au(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ag(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Fa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&xp(i,t,e,n,s,r,a,o)}function Rg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cg(i,t)&&(io(i,t)&&io(t,i)&&Ig(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||Yr(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yr(i,t){return i.x===t.x&&i.y===t.y}function _p(i,t,e,n){let s=pl(Ke(i,t,e)),r=pl(Ke(i,t,n)),a=pl(Ke(e,n,i)),o=pl(Ke(e,n,t));return!!(s!==r&&a!==o||s===0&&dl(i,e,t)||r===0&&dl(i,n,t)||a===0&&dl(e,i,n)||o===0&&dl(e,t,n))}function dl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pl(i){return i>0?1:i<0?-1:0}function Cg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_p(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function io(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function Ig(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yp(i,t){let e=ou(i.i,i.x,i.y),n=ou(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rd(i,t,e,n){let s=ou(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function so(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ou(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var lu=class{static triangulate(t,e,n=2){return mg(t,e,n)}},Or=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cd(t),Id(n,t);let a=t.length;e.forEach(Cd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Id(n,e[l]);let o=lu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Cd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Id(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ro=class i extends Fl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var is=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*f-a;for(let y=0;y<c;y++){let M=y*u-r;g.push(M,-_,0),x.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let y=_+c*m,M=_+c*(m+1),b=_+1+c*(m+1),S=_+1+c*m;d.push(y,M,S),d.push(M,b,S)}this.setIndex(d),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ao=class i extends Ae{constructor(t=new Xr([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Or.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];Or.isClockWise(_)===!0&&(g[p]=_.reverse())}let x=Or.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,m=x.length;p<m;p++){let _=x[p],y=_[0]+u,M=_[1]+u,b=_[2]+u;n.push(y,M,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Lg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Lg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var oo=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new W,f=new W,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let _=[],y=m/n,M=a+y*o,b=t*Math.cos(M),S=Math.sqrt(t*t-b*b),v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let L=T/e,A=s+L*r;u.x=-S*Math.cos(A),u.y=b,u.z=S*Math.sin(A),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(L+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],M=h[m][_],b=h[m+1][_],S=h[m+1][_+1];(m!==0||a>0)&&d.push(y,M,S),(m!==n-1||l<Math.PI)&&d.push(M,b,S)}this.setIndex(d),this.setAttribute("position",new we(g,3)),this.setAttribute("normal",new we(x,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Pd(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Pd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function Pd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Mp={clone:or,merge:Cn},Ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ce=class extends $s{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ng,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=Dg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new me().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gl=class extends ce{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Wl=class extends $s{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends $s{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ml(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case su:r=t,o=2*e-n;break;case ru:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case su:a=t,l=2*n-e;break;case ru:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+_*a[c+b]+y*a[l+b]+M*a[u+b];return r}},Yl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Kl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zl=class extends Rs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let f=o*2,d=t-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=d*f+g*2,_=u[m],y=u[m+1],M=t*f+g*2,b=h[M],S=h[M+1],v=Bg(n,e,_,b,s);r[g]=Sp(v,x,y,S,p)}return r}};function Sp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Fg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Sp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Fg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ml(t.settings)&&(n.settings={inTangents:Nr(t.settings.inTangents,Array),outTangents:Nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ka:e=this.InterpolantFactoryMethodDiscrete;break;case Cl:e=this.InterpolantFactoryMethodLinear;break;case _l:e=this.InterpolantFactoryMethodSmooth;break;case nu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return _l;case this.InterpolantFactoryMethodBezier:return nu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ml(this.settings)&&(Ld(this.settings.inTangents,t),Ld(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ml(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&O0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_l,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ml(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Dd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Cl;var Cs=class extends Kn{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=ka;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="color";var $l=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="number";var jl=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},lo=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends Kn{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=ka;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="vector";var tc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bp=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var gl=new W,vl=new gn,bi=new W,co=class extends Ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gl,vl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,vl,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(gl,vl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gl,vl,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Es=new W,Nd=new Et,Ud=new Et,Rn=class extends co{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ih*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(Ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,Nd,Ud),e.subVectors(Ud,Nd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ih*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ps=class extends co{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var vi=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ur=-90,Fr=1,Pi=class extends Ri{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Ur,Fr,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Ur,Fr,t,e);r.layers=this.layers,this.add(r);let a=new Rn(Ur,Fr,t,e);a.layers=this.layers,this.add(a);let o=new Rn(Ur,Fr,t,e);o.layers=this.layers,this.add(o);let l=new Rn(Ur,Fr,t,e);l.layers=this.layers,this.add(l);let c=new Rn(Ur,Fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},nc=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",Og=new RegExp("["+Hu+"]","g"),Vu="[^"+Hu+"]",kg="[^"+Hu.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",Vu),Hg=/(WCOD+)?/.source.replace("WCOD",kg),Vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),Wg=new RegExp("^"+zg+Hg+Vg+Gg+"$"),qg=["material","materials","bones","map"],xl=["__proto__","constructor","prototype"],cu=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Og,"")}static parseTrackName(t){let e=Wg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(xl.includes(n)||xl.includes(e.objectIndex)||xl.includes(s)||xl.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=cu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KM=new Float32Array(1);var Ku=class Ku{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ku.prototype.isMatrix2=!0;var hu=Ku;var es=Xg();function Xg(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Yg(i){Math.abs(i)>65504&&Xt("DataUtils.toHalfFloat(): Value out of range."),i=ae(i,-65504,65504),es.floatView[0]=i;let t=es.uint32View[0],e=t>>23&511;return es.baseTable[e]+((t&8388607)>>es.shiftTable[e])}function Kg(i){let t=i>>10;return es.uint32View[0]=es.mantissaTable[es.offsetTable[t]+(i&1023)]+es.exponentTable[t],es.floatView[0]}var ho=class{static toHalfFloat(t){return Yg(t)}static fromHalfFloat(t){return Kg(t)}};function Gu(i,t,e,n){let s=Zg(n);switch(e){case Iu:return i*t;case rs:return i*t/s.components*s.byteLength;case cc:return i*t/s.components*s.byteLength;case Ds:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(i,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(i,8)*Math.max(t,8)/2;case gc:case vc:case _c:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xc:case _o:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fc:case Bc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yo:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zg(i){switch(i){case sn:case wu:return{byteLength:1,components:1};case $r:case Au:case Mn:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case Zn:case ac:case Dn:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $g(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let x=f[d],p=f[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,x=f.length;g<x;g++){let p=f[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qg=`#ifdef USE_ALPHAHASH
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
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sv=`#ifdef USE_AOMAP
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
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,av=`#ifdef USE_BATCHING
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
#endif`,ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uv=`#ifdef USE_IRIDESCENCE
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
#endif`,fv=`#ifdef USE_BUMPMAP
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mv=`#define PI 3.141592653589793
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
} // validated`,Sv=`vec3 transformedNormal = objectNormal;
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
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Av="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,kv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gv=`#ifdef USE_ANISOTROPY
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
#endif`,Wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kv=`PhysicalMaterial material;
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
#endif`,Zv=`uniform sampler2D dfgLUT;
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
}`,Jv=`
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
#endif`,$v=`#if defined( RE_IndirectDiffuse )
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ux=`#if defined( USE_MORPHCOLORS )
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
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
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
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fx=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform float backgroundBlurriness;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`#include <common>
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
}`,s_=`#if DEPTH_PACKING == 3200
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
}`,r_=`#define DISTANCE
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
}`,a_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,f_=`uniform vec3 diffuse;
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
}`,d_=`#define LAMBERT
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define MATCAP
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
}`,g_=`#define MATCAP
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
}`,v_=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,y_=`#define PHONG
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
}`,M_=`#define STANDARD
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
}`,S_=`#define STANDARD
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
}`,b_=`#define TOON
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
}`,T_=`#define TOON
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
}`,E_=`uniform float size;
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
}`,w_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 color;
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
}`,C_=`uniform float rotation;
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
}`,I_=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:jg,alphahash_pars_fragment:Qg,alphamap_fragment:tv,alphamap_pars_fragment:ev,alphatest_fragment:nv,alphatest_pars_fragment:iv,aomap_fragment:sv,aomap_pars_fragment:rv,batching_pars_vertex:av,batching_vertex:ov,begin_vertex:lv,beginnormal_vertex:cv,bsdfs:hv,iridescence_fragment:uv,bumpmap_pars_fragment:fv,clipping_planes_fragment:dv,clipping_planes_pars_fragment:pv,clipping_planes_pars_vertex:mv,clipping_planes_vertex:gv,color_fragment:vv,color_pars_fragment:xv,color_pars_vertex:_v,color_vertex:yv,common:Mv,defaultnormal_vertex:Sv,displacementmap_pars_vertex:bv,displacementmap_vertex:Tv,emissivemap_fragment:Ev,emissivemap_pars_fragment:wv,colorspace_fragment:Av,colorspace_pars_fragment:Rv,envmap_fragment:Cv,envmap_common_pars_fragment:Iv,envmap_pars_fragment:Pv,envmap_pars_vertex:Lv,envmap_physical_pars_fragment:Gv,envmap_vertex:Dv,fog_vertex:Nv,fog_pars_vertex:Uv,fog_fragment:Fv,fog_pars_fragment:Bv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:kv,lights_lambert_fragment:zv,lights_lambert_pars_fragment:Hv,lights_pars_begin:Vv,lights_toon_fragment:Wv,lights_toon_pars_fragment:qv,lights_phong_fragment:Xv,lights_phong_pars_fragment:Yv,lights_physical_fragment:Kv,lights_physical_pars_fragment:Zv,lights_fragment_begin:Jv,lights_fragment_maps:$v,lights_fragment_end:jv,lightprobes_pars_fragment:Qv,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:nx,logdepthbuf_vertex:ix,map_fragment:sx,map_pars_fragment:rx,map_particle_fragment:ax,map_particle_pars_fragment:ox,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphinstance_vertex:hx,morphcolor_vertex:ux,morphnormal_vertex:fx,morphtarget_pars_vertex:dx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:vx,normal_pars_vertex:xx,normal_vertex:_x,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Tx,opaque_fragment:Ex,packing:wx,premultiplied_alpha_fragment:Ax,project_vertex:Rx,dithering_fragment:Cx,dithering_pars_fragment:Ix,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Fx,skinbase_vertex:Bx,skinning_pars_vertex:Ox,skinning_vertex:kx,skinnormal_vertex:zx,specularmap_fragment:Hx,specularmap_pars_fragment:Vx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Wx,transmission_fragment:qx,transmission_pars_fragment:Xx,uv_pars_fragment:Yx,uv_pars_vertex:Kx,uv_vertex:Zx,worldpos_vertex:Jx,background_vert:$x,background_frag:jx,backgroundCube_vert:Qx,backgroundCube_frag:t_,cube_vert:e_,cube_frag:n_,depth_vert:i_,depth_frag:s_,distance_vert:r_,distance_frag:a_,equirect_vert:o_,equirect_frag:l_,linedashed_vert:c_,linedashed_frag:h_,meshbasic_vert:u_,meshbasic_frag:f_,meshlambert_vert:d_,meshlambert_frag:p_,meshmatcap_vert:m_,meshmatcap_frag:g_,meshnormal_vert:v_,meshnormal_frag:x_,meshphong_vert:__,meshphong_frag:y_,meshphysical_vert:M_,meshphysical_frag:S_,meshtoon_vert:b_,meshtoon_frag:T_,points_vert:E_,points_frag:w_,shadow_vert:A_,shadow_frag:R_,sprite_vert:C_,sprite_frag:I_},as=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wr(5,5,5),r=new ce({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:nr});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===yn&&(e.minFilter=Le),new Pi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},qc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Pi(1,10,null),this._boxMesh=new ie(new Wr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ss||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xc(i,t,e){return new as(i,{minFilter:yn,generateMipmaps:t,type:Mn,colorSpace:Js,depthBuffer:e})}function ea(i,t,e){return new ce({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:_n,blending:nr,depthTest:!1,depthWrite:!1})}function Tp(i){return ea(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ep(i){return ea(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var P_=256,wp=256,L_=512,$u=class{constructor(t){this._cubeMapGenerator=new qc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vc(6/r),16),P_),o=Math.min(2*a,wp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xc(a,!1,!1),n.texture.minFilter=Le);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=D_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ss||t.mapping===Ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Vc(s),wp),L_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function D_(){return ea("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Ui={basic:{uniforms:Cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Cn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Cn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new me(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Cn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Cn([wt.points,wt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Cn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Cn([wt.common,wt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Cn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Cn([wt.sprite,wt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:Cn([wt.common,wt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:Cn([wt.lights,wt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Ui.physical={uniforms:Cn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Gc={r:0,b:0,g:0},N_=new pe,Xp=new Jt;Xp.set(-1,0,0,0,1,0,0,0,1);function U_(i,t,e,n,s,r){let a=new me(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function x(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let v=S.mapping;(v===ss||v===Ls||v===fo||v===po)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(b):S=t.get(S)}return S}function p(b){let S=b.background,v=d.get(b);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(b,v));let T=b.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==T){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new $u(i)),v.renderTarget=g.fromTexture(S,T,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function m(b){let S=!1,v=x(b);v===null?y(a,o):v&&v.isColor&&(y(v,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,S){let v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new ie(new Wr(1,1,1),new ce({name:"BackgroundCubeMaterial",uniforms:or(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N_.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xp),c.material.toneMapped=de.getTransfer(v.colorSpace)!==Re,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ie(new is(2,2),new ce({name:"BackgroundMaterial",uniforms:or(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=de.getTransfer(v.colorSpace)!==Re,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function y(b,S){b.getRGB(Gc,zu(i)),e.buffers.color.setClear(Gc.r,Gc.g,Gc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,y(a,o)},render:m,addToRenderList:_,dispose:M}}function F_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,I,R,F,V){let k=!1,U=u(C,F,R,I);r!==U&&(r=U,c(r.object)),k=d(C,F,R,V),k&&g(C,F,R,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(C,I,R,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,I,R,F){let V=F.wireframe===!0,k=n[I.id];k===void 0&&(k={},n[I.id]=k);let U=C.isInstancedMesh===!0?C.id:0,z=k[U];z===void 0&&(z={},k[U]=z);let O=z[R.id];O===void 0&&(O={},z[R.id]=O);let P=O[V];return P===void 0&&(P=f(l()),O[V]=P),P}function f(C){let I=[],R=[],F=[];for(let V=0;V<e;V++)I[V]=0,R[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:F,object:C,attributes:{},index:null}}function d(C,I,R,F){let V=r.attributes,k=I.attributes,U=0,z=R.getAttributes();for(let O in z)if(z[O].location>=0){let H=V[O],Y=k[O];if(Y===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),H===void 0||H.attribute!==Y||Y&&H.data!==Y.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function g(C,I,R,F){let V={},k=I.attributes,U=0,z=R.getAttributes();for(let O in z)if(z[O].location>=0){let H=k[O];H===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(H=C.instanceColor));let Y={};Y.attribute=H,H&&H.data&&(Y.data=H.data),V[O]=Y,U++}r.attributes=V,r.attributesNum=U,r.index=F}function x(){let C=r.newAttributes;for(let I=0,R=C.length;I<R;I++)C[I]=0}function p(C){m(C,0)}function m(C,I){let R=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;R[C]=1,F[C]===0&&(i.enableVertexAttribArray(C),F[C]=1),V[C]!==I&&(i.vertexAttribDivisor(C,I),V[C]=I)}function _(){let C=r.newAttributes,I=r.enabledAttributes;for(let R=0,F=I.length;R<F;R++)I[R]!==C[R]&&(i.disableVertexAttribArray(R),I[R]=0)}function y(C,I,R,F,V,k,U){U===!0?i.vertexAttribIPointer(C,I,R,V,k):i.vertexAttribPointer(C,I,R,F,V,k)}function M(C,I,R,F){x();let V=F.attributes,k=R.getAttributes(),U=I.defaultAttributeValues;for(let z in k){let O=k[z];if(O.location>=0){let P=V[z];if(P===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(P=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(P=C.instanceColor)),P!==void 0){let H=P.normalized,Y=P.itemSize,rt=t.get(P);if(rt===void 0)continue;let N=rt.buffer,J=rt.type,nt=rt.bytesPerElement,ot=J===i.INT||J===i.UNSIGNED_INT||P.gpuType===ac;if(P.isInterleavedBufferAttribute){let ht=P.data,St=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Qt=P.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)m(O.location+ut,ht.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ut=0;ut<O.locationSize;ut++)p(O.location+ut);i.bindBuffer(i.ARRAY_BUFFER,N);for(let ut=0;ut<O.locationSize;ut++)y(O.location+ut,Y/O.locationSize,J,H,St*nt,(Qt+Y/O.locationSize*ut)*nt,ot)}else{if(P.isInstancedBufferAttribute){for(let ht=0;ht<O.locationSize;ht++)m(O.location+ht,P.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ht=0;ht<O.locationSize;ht++)p(O.location+ht);i.bindBuffer(i.ARRAY_BUFFER,N);for(let ht=0;ht<O.locationSize;ht++)y(O.location+ht,Y/O.locationSize,J,H,Y*nt,Y/O.locationSize*ht*nt,ot)}}else if(U!==void 0){let H=U[z];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(O.location,H);break;case 3:i.vertexAttrib3fv(O.location,H);break;case 4:i.vertexAttrib4fv(O.location,H);break;default:i.vertexAttrib1fv(O.location,H)}}}}_()}function b(){L();for(let C in n){let I=n[C];for(let R in I){let F=I[R];for(let V in F){let k=F[V];for(let U in k)h(k[U].object),delete k[U];delete F[V]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let R in I){let F=I[R];for(let V in F){let k=F[V];for(let U in k)h(k[U].object),delete k[U];delete F[V]}}delete n[C.id]}function v(C){for(let I in n){let R=n[I];for(let F in R){let V=R[F];if(V[C.id]===void 0)continue;let k=V[C.id];for(let U in k)h(k[U].object),delete k[U];delete V[C.id]}}}function T(C){for(let I in n){let R=n[I],F=C.isInstancedMesh===!0?C.id:0,V=R[F];if(V!==void 0){for(let k in V){let U=V[k];for(let z in U)h(U[z].object),delete U[z];delete V[k]}delete R[F],Object.keys(R).length===0&&delete n[I]}}}function L(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function B_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function O_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Nn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==sn&&v!==Dn&&!T&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:S}}function k_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,y=_*4,M=m.clippingState||null;l.value=M,M=h(g,f,y,d);for(let b=0;b!==y;++b)M[b]=e[b];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Ap=256,z_=3,H_=20,Yp=256,Kp=16,V_=3,G_=new W,W_=new me,Yc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=G_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(W_));let p=new Pi(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ap,Vc(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Ls?this._setSize(t.image.length===0?Ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xc(t,!1,!1),n=Math.log2(t)-z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q_(),this._integrationMaterial=X_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-V_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Yp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Y_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function q_(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yp}u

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
	`)}function X_(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kp}},`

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
	`)}function Y_(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H_}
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
	`)}function K_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===fo||d===po)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new as(g.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===fo||d===po,x=d===ss||d===Ls;if(g||x){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Yc(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Yc(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===fo?f.mapping=ss:d===po&&(f.mapping=Ls),f}function l(f){let d=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Z_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ti("WebGLRenderer: "+n+" extension not supported."),s}}}function J_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,y=p.count>=65535?Ya:Xa,M=new y(Math.ceil(_/3)*6,1),b=M.array;if(x!==null){let v=x.array;m=x.version;for(let T=0,L=0;T<_;T+=3){let A=v[T+0],C=v[T+1],I=v[T+2];b[L++]=A,b[L++]=C,b[L++]=C,b[L++]=I,b[L++]=I,b[L++]=A}}else{m=p.version;for(let v=0,T=0;v<_;v+=3){let L=v+0,A=v+1,C=v+2;b[T++]=L,b[T++]=A,b[T++]=A,b[T++]=C,b[T++]=C,b[T++]=L}}M.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,M)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function $_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function j_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Q_(i,t,e){let n=new WeakMap,s=new ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let L=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*u),v=new Ga(S,M,b,u);v.type=Dn,v.needsUpdate=!0;let T=y*4;for(let A=0;A<u;A++){let C=p[A],I=m[A],R=_[A],F=M*b*4*A;for(let V=0;V<C.count;V++){let k=V*T;d===!0&&(s.fromBufferAttribute(C,V),S[F+k+0]=s.x,S[F+k+1]=s.y,S[F+k+2]=s.z,S[F+k+3]=0),g===!0&&(s.fromBufferAttribute(I,V),S[F+k+4]=s.x,S[F+k+5]=s.y,S[F+k+6]=s.z,S[F+k+7]=0),x===!0&&(s.fromBufferAttribute(R,V),S[F+k+8]=s.x,S[F+k+9]=s.y,S[F+k+10]=s.z,S[F+k+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Et(M,b)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ty(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ey={[vu]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[yu]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[bu]:"NEUTRAL_TONE_MAPPING",[Mu]:"CUSTOM_TONE_MAPPING"};function ny(i,t,e,n,s,r){let a=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ae;h.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new we([0,2,0,0,2,0],2));let u=new Gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ie(h,u),d=new Ps(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,_=null,y=[],M=!1,b=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let T=0;T<y.length;T++){let L=y[T];L.setSize&&L.setSize(S,v)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let v=a.width,T=a.height;y.length>0&&o===null&&(o=new Je(v,T,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(v,T,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&y.some(A=>A.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new gi(v,T),r===!0&&(c.format=Di,c.type=ar)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let A=0;A<y.length;A++){let C=y[A];C.setSize&&C.setSize(v,T),L&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,v){if(p||S.toneMapping===ii&&y.length===0)return!1;if(_=v,v!==null){let T=v.width,L=v.height;(a.width!==T||a.height!==L)&&this.setSize(T,L)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,p=!0;let v=performance.now(),T=(v-b)/1e3;b=v;let L=a,A=o;for(let C=0;C<y.length;C++){let I=y[C];I.enabled!==!1&&(I.render(S,A,L,T),I.needsSwap!==!1&&(L=A,A=A===o?l:o))}if(g!==S.outputColorSpace||x!==S.toneMapping){g=S.outputColorSpace,x=S.toneMapping,u.defines={},de.getTransfer(g)===Re&&(u.defines.SRGB_TRANSFER="");let C=ey[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(_),S.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Zp=new vn,Jp=new gi(1,1),$p=new Ja(1),jp=new Ga,Qp=new Vr,tm=new Ka,Rp=[],Cp=[],Ip=new Float32Array(16),Pp=new Float32Array(9),Lp=new Float32Array(4);function na(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rp[s];if(r===void 0&&(r=new Float32Array(s),Rp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zc(i,t){let e=Cp[t];e===void 0&&(e=new Int32Array(t),Cp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function iy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Lp.set(n),i.uniformMatrix2fv(this.addr,!1,Lp),hn(e,n)}}function ly(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Pp.set(n),i.uniformMatrix3fv(this.addr,!1,Pp),hn(e,n)}}function cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;Ip.set(n),i.uniformMatrix4fv(this.addr,!1,Ip),hn(e,n)}}function hy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function py(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Jc(i){return i.version===0&&(i.compareFunction=Uu,i.needsUpdate=!0),i}function xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jc(Jp):r=Zp,e.setTexture2D(t||r,s)}function _y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qp,s)}function yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jc($p):r=tm,e.setTextureCube(t||r,s)}function My(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jp,s)}function Sy(i){switch(i){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return ay;case 35674:return oy;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return fy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return My}}function by(i,t){i.uniform1fv(this.addr,t)}function Ty(i,t){let e=na(t,this.size,2);i.uniform2fv(this.addr,e)}function Ey(i,t){let e=na(t,this.size,3);i.uniform3fv(this.addr,e)}function wy(i,t){let e=na(t,this.size,4);i.uniform4fv(this.addr,e)}function Ay(i,t){let e=na(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ry(i,t){let e=na(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cy(i,t){let e=na(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Iy(i,t){i.uniform1iv(this.addr,t)}function Py(i,t){i.uniform2iv(this.addr,t)}function Ly(i,t){i.uniform3iv(this.addr,t)}function Dy(i,t){i.uniform4iv(this.addr,t)}function Ny(i,t){i.uniform1uiv(this.addr,t)}function Uy(i,t){i.uniform2uiv(this.addr,t)}function Fy(i,t){i.uniform3uiv(this.addr,t)}function By(i,t){i.uniform4uiv(this.addr,t)}function Oy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jc(Jp):a=Zp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ky(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qp,r[a])}function zy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Jc($p):a=tm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Hy(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jp,r[a])}function Vy(i){switch(i){case 5126:return by;case 35664:return Ty;case 35665:return Ey;case 35666:return wy;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Iy;case 35667:case 35671:return Py;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Ny;case 36294:return Uy;case 36295:return Fy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return Hy}}var ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sy(e.type)}},Qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vy(e.type)}},tf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function Dp(i,t){i.seq.push(t),i.map[t.id]=t}function Gy(i,t,e){let n=i.name,s=n.length;for(Zu.lastIndex=0;;){let r=Zu.exec(n),a=Zu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dp(e,c===void 0?new ju(o,i,t):new Qu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new tf(o),Dp(e,u)),e=u}}}var ta=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Gy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Np(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wy=37297,qy=0;function Xy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Up=new Jt;function Yy(i){de._getMatrix(Up,de.workingColorSpace,i);let t=`mat3( ${Up.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case za:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xy(i.getShaderSource(t),o)}else return r}function Ky(i,t){let e=Yy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zy={[vu]:"Linear",[xu]:"Reinhard",[_u]:"Cineon",[yu]:"ACESFilmic",[Su]:"AgX",[bu]:"Neutral",[Mu]:"Custom"};function Jy(i,t){let e=Zy[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wc=new W;function $y(){de.getLuminanceCoefficients(Wc);let i=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function Qy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function So(i){return i!==""}function Bp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Op(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ef(i){return i.replace(e1,n1)}function n1(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ef(e)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(i){return i.replace(i1,s1)}function s1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var r1={[uo]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function a1(i){return r1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o1={[Ls]:"ENVMAP_MODE_REFRACTION"};function l1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":o1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c1={[gu]:"ENVMAP_BLENDING_MULTIPLY",[tp]:"ENVMAP_BLENDING_MIX",[ep]:"ENVMAP_BLENDING_ADD"};function h1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c1[i.combine]||"ENVMAP_BLENDING_NONE"}function u1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=a1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l1(e),u=h1(e),f=jy(e),d=Qy(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(So).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(So).join(`
`),p.length>0&&(p+=`
`)):(x=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),p=[zp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?se.tonemapping_pars_fragment:"",e.toneMapping!==ii?Jy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Ky("linearToOutputTexel",e.outputColorSpace),$y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),a=ef(a),a=Bp(a,e),a=Op(a,e),o=ef(o),o=Bp(o,e),o=Op(o,e),a=kp(a),o=kp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+x+a,y=m+p+o,M=Np(s,s.VERTEX_SHADER,_),b=Np(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(A){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(b)||"",F=C.trim(),V=I.trim(),k=R.trim(),U=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,b);else{let O=Fp(s,M,"vertex"),P=Fp(s,b,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+O+`
`+P)}else F!==""?Xt("WebGLProgram: Program Info Log:",F):(V===""||k==="")&&(z=!1);z&&(A.diagnostics={runnable:U,programLog:F,vertexShader:{log:V,prefix:x},fragmentShader:{log:k,prefix:p}})}s.deleteShader(M),s.deleteShader(b),v=new ta(s,g),T=t1(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,Wy)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var f1=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sf(t),e.set(t,n)),n}},sf=class{constructor(t){this.id=f1++,this.code=t,this.usedTimes=0}};function d1(i){return i===Ds||i===_o||i===yo}function p1(i,t,e,n,s,r){let a=new Wa,o=new nf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,T,L,A,C,I){let R=A.fog,F=C.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=t.get(v.envMap||V,k),z=f[v.type],O=n.precision;v.precision!==null&&(O=n.getMaxPrecision(v.precision),O!==v.precision&&Xt("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));let P=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,H=P!==void 0?P.length:0,Y=0;F.morphAttributes.position!==void 0&&(Y=1),F.morphAttributes.normal!==void 0&&(Y=2),F.morphAttributes.color!==void 0&&(Y=3);let rt,N,J,nt;if(z){let Mt=Ui[z];rt=Mt.vertexShader,N=Mt.fragmentShader}else{rt=v.vertexShader,N=v.fragmentShader;let Mt=o.getVertexShaderStage(v),qt=o.getFragmentShaderStage(v);o.update(v,Mt,qt),J=Mt.id,nt=qt.id}let ot=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),St=C.isInstancedMesh===!0,Qt=C.isBatchedMesh===!0,ut=!!v.map,_t=!!v.matcap,Ot=!!U,zt=Ot&&U.isPMREMTexture===!0,Dt=!!v.aoMap,Pt=!!v.lightMap,Zt=!!v.bumpMap&&v.wireframe===!1,$t=!!v.normalMap,Fe=!!v.displacementMap,he=!!v.emissiveMap,Ze=!!v.metalnessMap,Wt=!!v.roughnessMap,re=v.anisotropy>0,G=v.clearcoat>0,ue=v.diffuseRoughness>0,jt=v.dispersion>0,Ft=v.retroreflectivity>0,ft=v.iridescence>0,xe=v.sheen>0,Rt=v.transmission>0,Bt=re&&!!v.anisotropyMap,D=G&&!!v.clearcoatMap,E=G&&!!v.clearcoatNormalMap,X=G&&!!v.clearcoatRoughnessMap,ct=ue&&!!v.diffuseRoughnessMap,it=ft&&!!v.iridescenceMap,at=ft&&!!v.iridescenceThicknessMap,j=xe&&!!v.sheenColorMap,K=xe&&!!v.sheenRoughnessMap,et=!!v.specularMap,pt=!!v.specularColorMap,mt=!!v.specularIntensityMap,B=Rt&&!!v.transmissionMap,Q=Rt&&!!v.thicknessMap,lt=!!v.gradientMap,dt=!!v.alphaMap,gt=v.alphaTest>0,vt=!!v.alphaHash,Lt=!!v.extensions,st=ii;v.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(st=i.toneMapping);let Gt=zt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,bt={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:rt,fragmentShader:N,defines:v.defines,customVertexShaderID:J,customFragmentShaderID:nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:Qt,batchingColor:Qt&&C._colorsTexture!==null,instancing:St,instancingColor:St&&C.instanceColor!==null,instancingMorph:St&&C.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ut,matcap:_t,envMap:Ot,envMapMode:Ot&&U.mapping,envMapPMREM:zt,envMapMaxLod:zt?Gt.length-1:null,envMapSize:zt?Gt[0].width:null,aoMap:Dt,lightMap:Pt,bumpMap:Zt,normalMap:$t,displacementMap:Fe,emissiveMap:he,normalMapObjectSpace:$t&&v.normalMapType===sp,normalMapTangentSpace:$t&&v.normalMapType===Lu,packedNormalMap:$t&&v.normalMapType===Lu&&d1(v.normalMap.format),metalnessMap:Ze,roughnessMap:Wt,anisotropy:re,anisotropyMap:Bt,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:ue,diffuseRoughnessMap:ct,dispersion:jt,retroreflection:Ft,iridescence:ft,iridescenceMap:it,iridescenceThicknessMap:at,sheen:xe,sheenColorMap:j,sheenRoughnessMap:K,specularMap:et,specularColorMap:pt,specularIntensityMap:mt,transmission:Rt,transmissionMap:B,thicknessMap:Q,gradientMap:lt,opaque:v.transparent===!1&&v.blending===Zr&&v.alphaToCoverage===!1,alphaMap:dt,alphaTest:gt,alphaHash:vt,combine:v.combine,mapUv:ut&&d(v.map.channel),aoMapUv:Dt&&d(v.aoMap.channel),lightMapUv:Pt&&d(v.lightMap.channel),bumpMapUv:Zt&&d(v.bumpMap.channel),normalMapUv:$t&&d(v.normalMap.channel),displacementMapUv:Fe&&d(v.displacementMap.channel),emissiveMapUv:he&&d(v.emissiveMap.channel),metalnessMapUv:Ze&&d(v.metalnessMap.channel),roughnessMapUv:Wt&&d(v.roughnessMap.channel),anisotropyMapUv:Bt&&d(v.anisotropyMap.channel),clearcoatMapUv:D&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:j&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(v.sheenRoughnessMap.channel),specularMapUv:et&&d(v.specularMap.channel),specularColorMapUv:pt&&d(v.specularColorMap.channel),specularIntensityMapUv:mt&&d(v.specularIntensityMap.channel),transmissionMapUv:B&&d(v.transmissionMap.channel),thicknessMapUv:Q&&d(v.thicknessMap.channel),alphaMapUv:dt&&d(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&($t||re),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(ut||dt),fog:!!R,useFog:v.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&$t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:Y,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:ut&&v.map.isVideoTexture===!0&&de.getTransfer(v.map.colorSpace)===Re,decodeVideoTextureEmissive:he&&v.emissiveMap.isVideoTexture===!0&&de.getTransfer(v.emissiveMap.colorSpace)===Re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===De,flipSided:v.side===_n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Lt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&v.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function x(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)T.push(L),T.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(T,v),m(T,v)),T.push(v.customProgramCacheKey),T.join()}function p(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function m(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let T=f[v.type],L;if(T){let A=Ui[T];L=Mp.clone(A.uniforms)}else L=v.uniforms;return L}function y(v,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new u1(i,T,v,s),c.push(L),h.set(T,L)),L}function M(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:S}}function m1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,x,p,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=m),t++,_}function l(f,d,g,x,p,m,_){_.reversedDepth===!0&&(p=-p);let y=o(f,d,g,x,p,m);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(f,d,g,x,p,m){let _=o(f,d,g,x,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||g1),n.length>1&&n.sort(d||Hp),s.length>1&&s.sort(d||Hp)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function v1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vp,i.set(n,[a])):s>=r.length?(a=new Vp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function x1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new me};break;case"SpotLight":e={position:new W,direction:new W,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function _1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var y1=0;function M1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function S1(i){let t=new x1,e=_1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new pe,a=new pe;function o(c){let h=0,u=0,f=0,d=0,g=0,x=0,p=0,m=0,_=0,y=0,M=0,b=0,S=0,v=0,T=0,L=0;c.sort(M1);for(let C=0,I=c.length;C<I;C++){let R=c[C],F=R.color,V=R.intensity,k=R.distance,U=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ds?U=R.shadow.map.texture:U=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*V,u+=F.g*V,f+=F.b*V;else if(R.isSunLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,P=e.get(R);P.shadowIntensity=O.intensity,P.shadowBias=O.bias,P.shadowNormalBias=O.normalBias,P.shadowRadius=O.radius,P.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=P,n.sunShadowMap[g]=U;let H=O.getViewportCount();for(let Y=0;Y<H;Y++)n.sunShadowMatrix[x+Y]=O.getMatrix(Y),n.sunShadowCascade[x+Y]=O._cascadeData[Y];x+=H,g++}n.sun[d]=z,d++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,P=e.get(R);P.shadowIntensity=O.intensity,P.shadowBias=O.bias,P.shadowNormalBias=O.normalBias,P.shadowRadius=O.radius,P.shadowMapSize=O.mapSize,n.directionalShadow[p]=P,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=R.shadow.matrix,b++}n.directional[p]=z,p++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(F).multiplyScalar(V),z.distance=k,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[_]=z;let O=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,O.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[_]=O.matrix,R.castShadow){let P=e.get(R);P.shadowIntensity=O.intensity,P.shadowBias=O.bias,P.shadowNormalBias=O.normalBias,P.shadowRadius=O.radius,P.shadowMapSize=O.mapSize,n.spotShadow[_]=P,n.spotShadowMap[_]=U,v++}_++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(F).multiplyScalar(V),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=z,y++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let O=R.shadow,P=e.get(R);P.shadowIntensity=O.intensity,P.shadowBias=O.bias,P.shadowNormalBias=O.normalBias,P.shadowRadius=O.radius,P.shadowMapSize=O.mapSize,P.shadowCameraNear=O.camera.near,P.shadowCameraFar=O.camera.far,n.pointShadow[m]=P,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=R.shadow.matrix,S++}n.point[m]=z,m++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(V),z.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[M]=z,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==y||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==v||A.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-L,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=L,A.sunLength=d,A.directionalLength=p,A.pointLength=m,A.spotLength=_,A.rectAreaLength=y,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=v,A.numSpotMaps=T,n.version=y1++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(M.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Gp(i){let t=new S1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function b1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gp(i),t.set(s,[o])):r>=a.length?(o=new Gp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`,w1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],A1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Wp=new pe,Mo=new W,Ju=new W;function R1(i,t,e){let n=new js,s=new Et,r=new Et,a=new ee,o=new Wl,l=new ql,c={},h=e.maxTextureSize,u={[Li]:_n,[_n]:Li,[De]:De},f=new ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:T1,fragmentShader:E1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let m=this.type;this.render=function(S,v,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Od&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uo);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(nr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let R=m!==this.type;R&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=S.length;F<V;F++){let k=S[F],U=k.shadow;if(U===void 0){Xt("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let z=U.getFrameExtents();s.multiply(z),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,U.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=O,U.map===null||R===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Kr){if(k.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Je(s.x,s.y,{format:Ds,type:Mn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new gi(s.x,s.y,Dn),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=wi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Pe,U.map.depthTexture.magFilter=Pe}else k.isPointLight?(U.map=new as(s.x),U.map.depthTexture=new Ja(s.x,Zn)):(U.map=new Je(s.x,s.y),U.map.depthTexture=new gi(s.x,s.y,Zn)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=wi,this.type===uo?(U.map.depthTexture.compareFunction=O?Nu:Du,U.map.depthTexture.minFilter=Le,U.map.depthTexture.magFilter=Le):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Pe,U.map.depthTexture.magFilter=Pe);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let P=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,T);let H=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:T.layers;for(let Y=0;Y<P;Y++){let rt=U.getCamera(Y);if(k.isPointLight){let N=U.camera,J=U.matrix,nt=k.distance||N.far;nt!==N.far&&(N.far=nt,N.updateProjectionMatrix()),Mo.setFromMatrixPosition(k.matrixWorld),N.position.copy(Mo),Ju.copy(N.position),Ju.add(w1[Y]),N.up.copy(A1[Y]),N.lookAt(Ju),N.updateMatrixWorld(),J.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Wp.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Wp,N.coordinateSystem,N.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(U.map),i.clear());let N=U.getViewport(Y);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),I.viewport(a)}n=U.getFrustum(Y),M(v,T,rt,k,H,this.type)}U.isPointLightShadow!==!0&&this.type===Kr&&_(U,T),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,A,C)};function _(S,v){let T=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Je(s.x,s.y,{format:Ds,type:Mn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,T,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,T,d,x,null)}function y(S,v,T,L){let A=null,C=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)A=C;else if(A=T.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=A.uuid,R=v.uuid,F=c[I];F===void 0&&(F={},c[I]=F);let V=F[R];V===void 0&&(V=A.clone(),F[R]=V,v.addEventListener("dispose",b)),A=V}if(A.visible=v.visible,A.wireframe=v.wireframe,L===Kr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=i.properties.get(A);I.light=T}return A}function M(S,v,T,L,A,C){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Kr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let F=t.update(S),V=S.material;if(Array.isArray(V)){let k=F.groups;for(let U=0,z=k.length;U<z;U++){let O=k[U],P=V[O.materialIndex];if(P&&P.visible){let H=y(S,P,L,C);S.onBeforeShadow(i,S,v,T,F,H,O),i.renderBufferDirect(T,null,F,H,S,O),S.onAfterShadow(i,S,v,T,F,H,O)}}}else if(V.visible){let k=y(S,V,L,C);S.onBeforeShadow(i,S,v,T,F,k,null),i.renderBufferDirect(T,null,F,k,S,null),S.onAfterShadow(i,S,v,T,F,k,null)}}let R=S.children;for(let F=0,V=R.length;F<V;F++)M(R[F],v,T,L,A,C)}function b(S){S.target.removeEventListener("dispose",b);for(let T in c){let L=c[T],A=S.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function C1(i,t){function e(){let B=!1,Q=new ee,lt=null,dt=new ee(0,0,0,0);return{setMask:function(gt){lt!==gt&&!B&&(i.colorMask(gt,gt,gt,gt),lt=gt)},setLocked:function(gt){B=gt},setClear:function(gt,vt,Lt,st,Gt){Gt===!0&&(gt*=st,vt*=st,Lt*=st),Q.set(gt,vt,Lt,st),dt.equals(Q)===!1&&(i.clearColor(gt,vt,Lt,st),dt.copy(Q))},reset:function(){B=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let B=!1,Q=!1,lt=null,dt=null,gt=null;return{setReversed:function(vt){if(Q!==vt){let Lt=t.get("EXT_clip_control");vt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),Q=vt;let st=gt;gt=null,this.setClear(st)}},getReversed:function(){return Q},setTest:function(vt){vt?ht(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(vt){lt!==vt&&!B&&(i.depthMask(vt),lt=vt)},setFunc:function(vt){if(Q&&(vt=mp[vt]),dt!==vt){switch(vt){case Ml:i.depthFunc(i.NEVER);break;case Sl:i.depthFunc(i.ALWAYS);break;case bl:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=vt}},setLocked:function(vt){B=vt},setClear:function(vt){gt!==vt&&(gt=vt,Q&&(vt=1-vt),i.clearDepth(vt))},reset:function(){B=!1,lt=null,dt=null,gt=null,Q=!1}}}function s(){let B=!1,Q=null,lt=null,dt=null,gt=null,vt=null,Lt=null,st=null,Gt=null;return{setTest:function(bt){B||(bt?ht(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(bt){Q!==bt&&!B&&(i.stencilMask(bt),Q=bt)},setFunc:function(bt,Mt,qt){(lt!==bt||dt!==Mt||gt!==qt)&&(i.stencilFunc(bt,Mt,qt),lt=bt,dt=Mt,gt=qt)},setOp:function(bt,Mt,qt){(vt!==bt||Lt!==Mt||st!==qt)&&(i.stencilOp(bt,Mt,qt),vt=bt,Lt=Mt,st=qt)},setLocked:function(bt){B=bt},setClear:function(bt){Gt!==bt&&(i.clearStencil(bt),Gt=bt)},reset:function(){B=!1,Q=null,lt=null,dt=null,gt=null,vt=null,Lt=null,st=null,Gt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,y=null,M=null,b=null,S=null,v=null,T=new me(0,0,0),L=0,A=!1,C=null,I=null,R=null,F=null,V=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=z>=2);let P=null,H={},Y=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),N=new ee().fromArray(Y),J=new ee().fromArray(rt);function nt(B,Q,lt,dt){let gt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(B,vt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<lt;Lt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(Q+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return vt}let ot={};ot[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(kr),$t(!1),Fe(uu),ht(i.CULL_FACE),Pt(nr);function ht(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function St(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Qt(B,Q){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Q&&f[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),f[i.DRAW_FRAMEBUFFER]=Q,f[i.READ_FRAMEBUFFER]=Q,!0):f[B]===Q?!1:(i.bindFramebuffer(B,Q),f[B]=Q,!0)}function ut(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function _t(B,Q){let lt=g,dt=!1;if(B){lt=d.get(Q),lt===void 0&&(lt=[],d.set(Q,lt));let gt=B.textures;if(lt.length!==gt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Lt=gt.length;vt<Lt;vt++)lt[vt]=i.COLOR_ATTACHMENT0+vt;lt.length=gt.length,dt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,dt=!0);dt&&i.drawBuffers(lt)}function Ot(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let zt={[ir]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};zt[Hd]=i.MIN,zt[Vd]=i.MAX;let Dt={[sc]:i.ZERO,[sr]:i.ONE,[Gd]:i.SRC_COLOR,[mu]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[rr]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[jd]:i.CONSTANT_ALPHA,[Qd]:i.ONE_MINUS_CONSTANT_ALPHA};function Pt(B,Q,lt,dt,gt,vt,Lt,st,Gt,bt){if(B===nr){p===!0&&(St(i.BLEND),p=!1);return}if(p===!1&&(ht(i.BLEND),p=!0),B!==Jr){if(B!==m||bt!==A){if((_!==ir||b!==ir)&&(i.blendEquation(i.FUNC_ADD),_=ir,b=ir),bt)switch(B){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fu:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",B);break}else switch(B){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case du:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",B);break}y=null,M=null,S=null,v=null,T.set(0,0,0),L=0,m=B,A=bt}return}gt=gt||Q,vt=vt||lt,Lt=Lt||dt,(Q!==_||gt!==b)&&(i.blendEquationSeparate(zt[Q],zt[gt]),_=Q,b=gt),(lt!==y||dt!==M||vt!==S||Lt!==v)&&(i.blendFuncSeparate(Dt[lt],Dt[dt],Dt[vt],Dt[Lt]),y=lt,M=dt,S=vt,v=Lt),(st.equals(T)===!1||Gt!==L)&&(i.blendColor(st.r,st.g,st.b,Gt),T.copy(st),L=Gt),m=B,A=!1}function Zt(B,Q){B.side===De?St(i.CULL_FACE):ht(i.CULL_FACE);let lt=B.side===_n;Q&&(lt=!lt),$t(lt),B.blending===Zr&&B.transparent===!1?Pt(nr):Pt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let dt=B.stencilWrite;o.setTest(dt),dt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ze(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(B){C!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),C=B)}function Fe(B){B!==Fd?(ht(i.CULL_FACE),B!==I&&(B===uu?i.cullFace(i.BACK):B===Bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),I=B}function he(B){B!==R&&(U&&i.lineWidth(B),R=B)}function Ze(B,Q,lt){B?(ht(i.POLYGON_OFFSET_FILL),(F!==Q||V!==lt)&&(F=Q,V=lt,a.getReversed()&&(Q=-Q,lt=-lt),i.polygonOffset(Q,lt))):St(i.POLYGON_OFFSET_FILL)}function Wt(B){B?ht(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function re(B){B===void 0&&(B=i.TEXTURE0+k-1),P!==B&&(i.activeTexture(B),P=B)}function G(B,Q,lt){lt===void 0&&(P===null?lt=i.TEXTURE0+k-1:lt=P);let dt=H[lt];dt===void 0&&(dt={type:void 0,texture:void 0},H[lt]=dt),(dt.type!==B||dt.texture!==Q)&&(P!==lt&&(i.activeTexture(lt),P=lt),i.bindTexture(B,Q||ot[B]),dt.type=B,dt.texture=Q)}function ue(){let B=H[P];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function Ft(){try{i.compressedTexImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function ft(){try{i.texSubImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function xe(){try{i.texSubImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function D(){try{i.texStorage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function E(){try{i.texStorage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function X(){try{i.texImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function ct(){try{i.texImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function it(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function at(B,Q){u[B]!==Q&&(i.pixelStorei(B,Q),u[B]=Q)}function j(B){N.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),N.copy(B))}function K(B){J.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function et(B,Q){let lt=c.get(Q);lt===void 0&&(lt=new WeakMap,c.set(Q,lt));let dt=lt.get(B);dt===void 0&&(dt=i.getUniformBlockIndex(Q,B.name),i.uniformBlockBinding(Q,dt,dt),lt.set(B,dt))}function pt(B,Q,lt){let gt=c.get(Q).get(B);l[gt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,lt),l[gt]=lt)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},P=null,H={},f={},l={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,y=null,M=null,b=null,S=null,v=null,T=new me(0,0,0),L=0,A=!1,C=null,I=null,R=null,F=null,V=null,N.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:St,bindFramebuffer:Qt,getBoundFramebuffer:ut,drawBuffers:_t,useProgram:Ot,setBlending:Pt,setMaterial:Zt,setFlipSided:$t,setCullFace:Fe,setLineWidth:he,setPolygonOffset:Ze,setScissorTest:Wt,activeTexture:re,bindTexture:G,unbindTexture:ue,compressedTexImage2D:jt,compressedTexImage3D:Ft,texImage2D:X,texImage3D:ct,pixelStorei:at,getParameter:it,updateUBOMapping:et,uniformBlockBinding:pt,texStorage2D:D,texStorage3D:E,texSubImage2D:ft,texSubImage3D:xe,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Bt,scissor:j,viewport:K,reset:mt}}function I1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,x=new FinalizationRegistry(D=>g.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return p?new OffscreenCanvas(D,E):Va("canvas")}function _(D,E,X){let ct=1,it=Bt(D);if((it.width>X||it.height>X)&&(ct=X/Math.max(it.width,it.height)),ct<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let at=Math.floor(ct*it.width),j=Math.floor(ct*it.height);f===void 0&&(f=m(at,j));let K=E?m(at,j):f;return K.width=at,K.height=j,K.getContext("2d").drawImage(D,0,0,at,j),Xt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+at+"x"+j+")."),K}else return"data"in D&&Xt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function y(D){return D.type===Dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,E,X,ct,it,at=!1){if(D!==null){if(i[D]!==void 0)return i[D];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j;ct&&(j=t.get("EXT_texture_norm16"),j||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===i.RED&&(X===i.FLOAT&&(K=i.R32F),X===i.HALF_FLOAT&&(K=i.R16F),X===i.UNSIGNED_BYTE&&(K=i.R8),X===i.UNSIGNED_SHORT&&j&&(K=j.R16_EXT),X===i.SHORT&&j&&(K=j.R16_SNORM_EXT)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.R8UI),X===i.UNSIGNED_SHORT&&(K=i.R16UI),X===i.UNSIGNED_INT&&(K=i.R32UI),X===i.BYTE&&(K=i.R8I),X===i.SHORT&&(K=i.R16I),X===i.INT&&(K=i.R32I)),E===i.RG&&(X===i.FLOAT&&(K=i.RG32F),X===i.HALF_FLOAT&&(K=i.RG16F),X===i.UNSIGNED_BYTE&&(K=i.RG8),X===i.UNSIGNED_SHORT&&j&&(K=j.RG16_EXT),X===i.SHORT&&j&&(K=j.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RG8UI),X===i.UNSIGNED_SHORT&&(K=i.RG16UI),X===i.UNSIGNED_INT&&(K=i.RG32UI),X===i.BYTE&&(K=i.RG8I),X===i.SHORT&&(K=i.RG16I),X===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RGB8UI),X===i.UNSIGNED_SHORT&&(K=i.RGB16UI),X===i.UNSIGNED_INT&&(K=i.RGB32UI),X===i.BYTE&&(K=i.RGB8I),X===i.SHORT&&(K=i.RGB16I),X===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),X===i.UNSIGNED_INT&&(K=i.RGBA32UI),X===i.BYTE&&(K=i.RGBA8I),X===i.SHORT&&(K=i.RGBA16I),X===i.INT&&(K=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_SHORT&&j&&(K=j.RGB16_EXT),X===i.SHORT&&j&&(K=j.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),E===i.RGBA){let et=at?za:de.getTransfer(it);X===i.FLOAT&&(K=i.RGBA32F),X===i.HALF_FLOAT&&(K=i.RGBA16F),X===i.UNSIGNED_BYTE&&(K=et===Re?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&j&&(K=j.RGBA16_EXT),X===i.SHORT&&j&&(K=j.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(D,E){let X;return D?E===null||E===Zn||E===ar?X=i.DEPTH24_STENCIL8:E===Dn?X=i.DEPTH32F_STENCIL8:E===$r&&(X=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zn||E===ar?X=i.DEPTH_COMPONENT24:E===Dn?X=i.DEPTH_COMPONENT32F:E===$r&&(X=i.DEPTH_COMPONENT16),X}function T(D,E){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==Pe&&D.minFilter!==Le?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function L(D){let E=new WeakRef(D);n.get(D).__ref=E,g.add(E),x.register(D,E,E)}function A(D){let E=n.get(D).__ref;E!==void 0&&(g.delete(E),x.unregister(E))}function C(D){R(D.target)}function I(D){F(D.target)}function R(D){D.removeEventListener("dispose",C),A(D),k(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function F(D){D.removeEventListener("dispose",I),A(D),z(D)}function V(){for(let D of g){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):R(E))}g.clear(),u.clear()}function k(D){let E=n.get(D);if(E.__webglInit===void 0)return;let X=D.source,ct=d.get(X);if(ct){let it=ct[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&U(D),Object.keys(ct).length===0&&d.delete(X)}n.remove(D)}function U(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let X=D.source,ct=d.get(X);delete ct[E.__cacheKey],a.memory.textures--}function z(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=D.depthTexture;if(X&&X.renderTarget===D&&R(X),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let at=0;at<E.__webglFramebuffer[it].length;at++)i.deleteFramebuffer(E.__webglFramebuffer[it][at]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ct=D.textures;for(let it=0,at=ct.length;it<at;it++){let j=n.get(ct[it]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(ct[it])}n.remove(D)}let O=0;function P(){O=0}function H(){return O}function Y(D){O=D}function rt(){let D=O;return D>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,D}function N(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function J(D,E){let X=n.get(D);if(D.isVideoTexture&&xe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let ct=D.image;if(ct===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(X,D,E);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function nt(D,E){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Pt(X,D,E);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function ot(D,E){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){Pt(X,D,E);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function ht(D,E){let X=n.get(D);if(D.version>0&&X.__version!==D.version){Zt(X,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let St={[Ei]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},Qt={[Pe]:i.NEAREST,[rc]:i.NEAREST_MIPMAP_NEAREST,[Eu]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[np]:i.LINEAR_MIPMAP_NEAREST,[yn]:i.LINEAR_MIPMAP_LINEAR},ut={[ap]:i.NEVER,[Uu]:i.ALWAYS,[op]:i.LESS,[Du]:i.LEQUAL,[lp]:i.EQUAL,[Nu]:i.GEQUAL,[cp]:i.GREATER,[hp]:i.NOTEQUAL};function _t(D,E){let X=E.magFilter,ct=E.minFilter;if(E.type===Dn&&E.format!==wi&&E.format!==Di&&t.has("OES_texture_float_linear")===!1&&((X!==Pe||ct!==Pe&&ct!==rc)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Pe,ct=ct!==Pe&&ct!==Le&&E.mipmaps.length>0?rc:Pe),i.texParameteri(D,i.TEXTURE_WRAP_S,St[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,St[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,St[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Qt[X]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Qt[ct]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pe||E.minFilter!==Eu&&E.minFilter!==yn||E.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ot(D,E){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",C),L(E));let ct=E.source,it=d.get(ct);it===void 0&&(it={},d.set(ct,it));let at=N(E);if(at!==D.__cacheKey){it[at]===void 0&&(it[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),it[at].usedTimes++;let j=it[D.__cacheKey];j!==void 0&&(it[D.__cacheKey].usedTimes--,j.usedTimes===0&&U(E)),D.__cacheKey=at,D.__webglTexture=it[at].texture}return X}function zt(D,E,X){return Math.floor(Math.floor(D/X)/E)}function Dt(D,E,X,ct){let at=D.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,ct,E.data);else{at.sort((mt,B)=>mt.start-B.start);let j=0;for(let mt=1;mt<at.length;mt++){let B=at[j],Q=at[mt],lt=B.start+B.count,dt=zt(Q.start,E.width,4),gt=zt(B.start,E.width,4);Q.start<=lt+1&&dt===gt&&zt(Q.start+Q.count-1,E.width,4)===dt?B.count=Math.max(B.count,Q.start+Q.count-B.start):(++j,at[j]=Q)}at.length=j+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let mt=0,B=at.length;mt<B;mt++){let Q=at[mt],lt=Math.floor(Q.start/4),dt=Math.ceil(Q.count/4),gt=lt%E.width,vt=Math.floor(lt/E.width),Lt=dt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,gt,vt,Lt,st,X,ct,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function Pt(D,E,X){let ct=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ct=i.TEXTURE_3D);let it=Ot(D,E),at=E.source;e.bindTexture(ct,D.__webglTexture,i.TEXTURE0+X);let j=n.get(at);if(at.version!==j.__version||it===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let st=de.getPrimaries(de.workingColorSpace),Gt=E.colorSpace===si?null:de.getPrimaries(E.colorSpace),bt=E.colorSpace===si||st===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let et=_(E.image,!1,s.maxTextureSize);et=Rt(E,et);let pt=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),B=S(E.internalFormat,pt,mt,E.normalized,E.colorSpace,E.isVideoTexture);_t(ct,E);let Q,lt=E.mipmaps,dt=E.isVideoTexture!==!0,gt=j.__version===void 0||it===!0,vt=at.dataReady,Lt=T(E,et);if(E.isDepthTexture)B=v(E.format===Di,E.type),gt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,B,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,B,et.width,et.height,0,pt,mt,null));else if(E.isDataTexture)if(lt.length>0){dt&&gt&&e.texStorage2D(i.TEXTURE_2D,Lt,B,lt[0].width,lt[0].height);for(let st=0,Gt=lt.length;st<Gt;st++)Q=lt[st],dt?vt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Q.width,Q.height,pt,mt,Q.data):e.texImage2D(i.TEXTURE_2D,st,B,Q.width,Q.height,0,pt,mt,Q.data);E.generateMipmaps=!1}else dt?(gt&&e.texStorage2D(i.TEXTURE_2D,Lt,B,et.width,et.height),vt&&Dt(E,et,pt,mt)):e.texImage2D(i.TEXTURE_2D,0,B,et.width,et.height,0,pt,mt,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,B,lt[0].width,lt[0].height,et.depth);for(let st=0,Gt=lt.length;st<Gt;st++)if(Q=lt[st],E.format!==Nn)if(pt!==null)if(dt){if(vt)if(E.layerUpdates.size>0){let bt=Gu(Q.width,Q.height,E.format,E.type);for(let Mt of E.layerUpdates){let qt=Q.data.subarray(Mt*bt/Q.data.BYTES_PER_ELEMENT,(Mt+1)*bt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Mt,Q.width,Q.height,1,pt,qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Q.width,Q.height,et.depth,pt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,B,Q.width,Q.height,et.depth,0,Q.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,Q.width,Q.height,et.depth,pt,mt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,B,Q.width,Q.height,et.depth,0,pt,mt,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{dt&&gt&&e.texStorage2D(i.TEXTURE_2D,Lt,B,lt[0].width,lt[0].height);for(let st=0,Gt=lt.length;st<Gt;st++)Q=lt[st],E.format!==Nn?pt!==null?dt?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,Q.width,Q.height,pt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,st,B,Q.width,Q.height,0,Q.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?vt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,Q.width,Q.height,pt,mt,Q.data):e.texImage2D(i.TEXTURE_2D,st,B,Q.width,Q.height,0,pt,mt,Q.data)}else if(E.isDataArrayTexture)if(dt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,B,et.width,et.height,et.depth),vt)if(E.layerUpdates.size>0){let st=Gu(et.width,et.height,E.format,E.type);for(let Gt of E.layerUpdates){let bt=et.data.subarray(Gt*st/et.data.BYTES_PER_ELEMENT,(Gt+1)*st/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,et.width,et.height,1,pt,mt,bt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,pt,mt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,et.width,et.height,et.depth,0,pt,mt,et.data);else if(E.isData3DTexture)dt?(gt&&e.texStorage3D(i.TEXTURE_3D,Lt,B,et.width,et.height,et.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,pt,mt,et.data)):e.texImage3D(i.TEXTURE_3D,0,B,et.width,et.height,et.depth,0,pt,mt,et.data);else if(E.isFramebufferTexture){if(gt)if(dt)e.texStorage2D(i.TEXTURE_2D,Lt,B,et.width,et.height);else{let st=et.width,Gt=et.height;for(let bt=0;bt<Lt;bt++)e.texImage2D(i.TEXTURE_2D,bt,B,st,Gt,0,pt,mt,null),st>>=1,Gt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==st){st.appendChild(et),u.add(E),st.onpaint=qt=>{let Oe=qt.changedElements;for(let kn of u)Oe.includes(kn.image)&&(kn.needsUpdate=!0)},st.requestPaint();return}let Gt;try{Gt=st.getElementImageDefaultSize(et)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;st.requestPaint();return}let bt=Math.ceil(Gt.width),Mt=Math.ceil(Gt.height);if(bt===0||Mt===0)return;(gt||D.__width!==bt||D.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=bt,D.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:bt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&gt){let st=Bt(lt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,B,st.width,st.height)}for(let st=0,Gt=lt.length;st<Gt;st++)Q=lt[st],dt?vt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt,mt,Q):e.texImage2D(i.TEXTURE_2D,st,B,pt,mt,Q);E.generateMipmaps=!1}else if(dt){if(gt){let st=Bt(et);e.texStorage2D(i.TEXTURE_2D,Lt,B,st.width,st.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,mt,et)}else e.texImage2D(i.TEXTURE_2D,0,B,pt,mt,et);y(E)&&E.mipmapsAutoUpdate===!0&&M(ct),j.__version=at.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Zt(D,E,X){if(E.image.length!==6)return;let ct=Ot(D,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+X);let at=n.get(it);if(it.version!==at.__version||ct===!0){e.activeTexture(i.TEXTURE0+X);let j=de.getPrimaries(de.workingColorSpace),K=E.colorSpace===si?null:de.getPrimaries(E.colorSpace),et=E.colorSpace===si||j===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let pt=E.isCompressedTexture||E.image[0].isCompressedTexture,mt=E.image[0]&&E.image[0].isDataTexture,B=[];for(let Mt=0;Mt<6;Mt++)!pt&&!mt?B[Mt]=_(E.image[Mt],!0,s.maxCubemapSize):B[Mt]=mt?E.image[Mt].image:E.image[Mt],B[Mt]=Rt(E,B[Mt]);let Q=B[0],lt=r.convert(E.format,E.colorSpace),dt=r.convert(E.type),gt=S(E.internalFormat,lt,dt,E.normalized,E.colorSpace),vt=E.isVideoTexture!==!0,Lt=at.__version===void 0||ct===!0,st=it.dataReady,Gt=T(E,Q);_t(i.TEXTURE_CUBE_MAP,E);let bt;if(E.isDepthTexture){if(gt=v(E.format===Di,E.type),Lt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,Q.width,Q.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,Q.width,Q.height,0,lt,dt,null)}else if(pt){vt&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,gt,Q.width,Q.height);for(let Mt=0;Mt<6;Mt++){bt=B[Mt].mipmaps;for(let qt=0;qt<bt.length;qt++){let Oe=bt[qt];E.format!==Nn?lt!==null?vt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,0,0,Oe.width,Oe.height,lt,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,gt,Oe.width,Oe.height,0,Oe.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,0,0,Oe.width,Oe.height,lt,dt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt,gt,Oe.width,Oe.height,0,lt,dt,Oe.data)}}}else{if(bt=E.mipmaps,vt&&Lt){bt.length>0&&Gt++;let Mt=Bt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,gt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(mt){vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,B[Mt].width,B[Mt].height,lt,dt,B[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,B[Mt].width,B[Mt].height,0,lt,dt,B[Mt].data);for(let qt=0;qt<bt.length;qt++){let kn=bt[qt].image[Mt].image;vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,0,0,kn.width,kn.height,lt,dt,kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,gt,kn.width,kn.height,0,lt,dt,kn.data)}}else{vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,lt,dt,B[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,gt,lt,dt,B[Mt]);for(let qt=0;qt<bt.length;qt++){let Oe=bt[qt];vt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,0,0,lt,dt,Oe.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,qt+1,gt,lt,dt,Oe.image[Mt])}}}y(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),at.__version=it.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function $t(D,E,X,ct,it,at){let j=r.convert(X.format,X.colorSpace),K=r.convert(X.type),et=S(X.internalFormat,j,K,X.normalized,X.colorSpace),pt=n.get(E),mt=n.get(X);if(mt.__renderTarget=E,!pt.__hasExternalTextures){let B=Math.max(1,E.width>>at),Q=Math.max(1,E.height>>at);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,at,et,B,Q,E.depth,0,j,K,null):e.texImage2D(it,at,et,B,Q,0,j,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ft(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,it,mt.__webglTexture,0,Ft(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,it,mt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(D,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let ct=E.depthTexture,it=ct&&ct.isDepthTexture?ct.type:null,at=v(E.stencilBuffer,it),j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(E),at,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(E),at,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,at,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,D)}else{let ct=E.textures;for(let it=0;it<ct.length;it++){let at=ct[it],j=r.convert(at.format,at.colorSpace),K=r.convert(at.type),et=S(at.internalFormat,j,K,at.normalized,at.colorSpace);ft(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(E),et,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(E),et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,et,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(D,E,X){let ct=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(E.depthTexture);it.__renderTarget=E;let at=ct?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||at.width!==E.width||at.height!==E.height)&&(at.width=E.width,at.height=E.height,E.depthTexture.needsUpdate=!0),ct?ht(E.depthTexture,0):J(E.depthTexture,0);let j=it.__webglTexture,K=Ft(E),et=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,pt=E.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===wi)ft(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,et,j,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pt,et,j,0);else if(E.depthTexture.format===Di)ft(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,et,j,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pt,et,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(D){let E=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let ct=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ct){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ct.removeEventListener("dispose",it)};ct.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=ct}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let ct=0;ct<6;ct++)he(E.__webglFramebuffer[ct],D,ct);else D.texture.mipmaps.length>0?he(E.__webglFramebuffer[0],D,0):he(E.__webglFramebuffer,D,0);else if(X){E.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ct]),E.__webglDepthbuffer[ct]===void 0)E.__webglDepthbuffer[ct]=i.createRenderbuffer(),Fe(E.__webglDepthbuffer[ct],D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,at)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Fe(E.__webglDepthbuffer,D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(D,E,X){let ct=n.get(D);E!==void 0&&$t(ct.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ze(D)}function re(D){let E=D.texture,X=n.get(D),ct=n.get(E);D.addEventListener("dispose",I),L(D);let it=D.textures,at=D.isWebGLCubeRenderTarget===!0,j=it.length>1;if(j||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=E.version,a.memory.textures++),at){X.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){X.__webglFramebuffer[K]=[];for(let et=0;et<E.mipmaps.length;et++)X.__webglFramebuffer[K][et]=i.createFramebuffer()}else X.__webglFramebuffer[K]=i.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)X.__webglFramebuffer[K]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(j)for(let K=0,et=it.length;K<et;K++){let pt=n.get(it[K]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ft(D)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let K=0;K<it.length;K++){let et=it[K];X.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[K]);let pt=r.convert(et.format,et.colorSpace),mt=r.convert(et.type),B=S(et.internalFormat,pt,mt,et.normalized,et.colorSpace,D.isXRRenderTarget===!0),Q=Ft(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,B,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,X.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),_t(i.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)$t(X.__webglFramebuffer[K][et],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,et);else $t(X.__webglFramebuffer[K],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(j){for(let K=0,et=it.length;K<et;K++){let pt=it[K],mt=n.get(pt),B=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,mt.__webglTexture),_t(B,pt),$t(X.__webglFramebuffer,D,pt,i.COLOR_ATTACHMENT0+K,B,0),y(pt)&&M(B)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(K=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,ct.__webglTexture),_t(K,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)$t(X.__webglFramebuffer[et],D,E,i.COLOR_ATTACHMENT0,K,et);else $t(X.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,K,0);y(E)?M(K):E.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Ze(D)}function G(D){let E=D.textures;for(let X=0,ct=E.length;X<ct;X++){let it=E[X];if(y(it)&&it.mipmapsAutoUpdate===!0){let at=b(D),j=n.get(it).__webglTexture;e.bindTexture(at,j),M(at),e.unbindTexture()}}}let ue=[];function jt(D){if(D.samples>0){if(ft(D)===!1){let E=D.textures,X=D.width,ct=D.height,it=i.COLOR_BUFFER_BIT,at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(D),K=E.length>1;if(K)for(let pt=0;pt<E.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[pt]);let mt=n.get(E[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,X,ct,0,0,X,ct,it,i.NEAREST),l===!0&&(ue.length=0,ue.push(i.COLOR_ATTACHMENT0+pt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ue.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let pt=0;pt<E.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,j.__webglColorRenderbuffer[pt]);let mt=n.get(E[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ft(D){return Math.min(s.maxSamples,D.samples)}function ft(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xe(D){let E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Rt(D,E){let X=D.colorSpace,ct=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Js&&X!==si&&(de.getTransfer(X)===Re?(ct!==Nn||it!==sn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",X)),E}function Bt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=rt,this.resetTextureUnits=P,this.getTextureUnits=H,this.setTextureUnits=Y,this.setTexture2D=J,this.setTexture2DArray=nt,this.setTexture3D=ot,this.setTextureCube=ht,this.rebindTextures=Wt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=$t,this.useMultisampledRTT=ft,this.dispose=V}function P1(i,t){function e(n,s=si){let r,a=de.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wu)return i.BYTE;if(n===Au)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Iu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===Nn)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===rs)return i.RED;if(n===cc)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===mo||n===go||n===vo||n===xo)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===vc||n===xc||n===_c||n===yc||n===_o||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===vc)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_c)return r.COMPRESSED_R11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_o)return r.COMPRESSED_RG11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sc||n===bc||n===Tc||n===Ec||n===wc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Bc||n===Oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fc)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kc||n===zc||n===yo||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`,rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ce({vertexShader:L1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new rf,m={},_=e.getContextAttributes(),y=null,M=null,b=[],S=[],v=new Et,T=null,L=null,A=new Rn;A.viewport=new ee;let C=new Rn;C.viewport=new ee;let I=[A,C],R=new nc,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let J=b[N];return J===void 0&&(J=new Gr,b[N]=J),J.getTargetRaySpace()},this.getControllerGrip=function(N){let J=b[N];return J===void 0&&(J=new Gr,b[N]=J),J.getGripSpace()},this.getHand=function(N){let J=b[N];return J===void 0&&(J=new Gr,b[N]=J),J.getHandSpace()};function k(N){let J=S.indexOf(N.inputSource);if(J===-1)return;let nt=b[J];nt!==void 0&&(nt.update(N.inputSource,N.frame,c||a),nt.dispatchEvent({type:N.type,data:N.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let N=0;N<b.length;N++){let J=S[N];J!==null&&(S[N]=null,b[N].disconnect(J))}F=null,V=null,p.reset();for(let N in m)delete m[N];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),L!==null){let N=L.camera;N.fov=L.fov,N.zoom=L.zoom,N.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ot=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=_.stencil?Di:wi,ot=_.stencil?ar:Zn);let St={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(St),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Je(f.textureWidth,f.textureHeight,{format:Nn,type:sn,depthTexture:new gi(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Je(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(N){for(let J=0;J<N.removed.length;J++){let nt=N.removed[J],ot=S.indexOf(nt);ot>=0&&(S[ot]=null,b[ot].disconnect(nt))}for(let J=0;J<N.added.length;J++){let nt=N.added[J],ot=S.indexOf(nt);if(ot===-1){for(let St=0;St<b.length;St++)if(St>=S.length){S.push(nt),ot=St;break}else if(S[St]===null){S[St]=nt,ot=St;break}if(ot===-1)break}let ht=b[ot];ht&&ht.connect(nt)}}function O(N,J){J===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(J.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let J=N.near,nt=N.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(nt=p.depthFar)),R.near=C.near=A.near=J,R.far=C.far=A.far=nt,(F!==R.near||V!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,V=R.far),R.layers.mask=N.layers.mask|6,A.layers.mask=R.layers.mask&-5,C.layers.mask=R.layers.mask&-3;let ot=N.parent,ht=R.cameras;O(R,ot);for(let St=0;St<ht.length;St++)O(ht[St],ot);R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&N.isPerspectiveCamera&&(L={camera:N,fov:N.fov,zoom:N.zoom}),P(N,R,ot)};function P(N,J,nt){nt===null?N.matrix.copy(J.matrixWorld):(N.matrix.copy(nt.matrixWorld),N.matrix.invert(),N.matrix.multiply(J.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(J.projectionMatrix),N.projectionMatrixInverse.copy(J.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Il*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(N){return m[N]};let H=null;function Y(N,J){if(h=J.getViewerPose(c||a),g=J,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ot=!1;nt.length!==R.cameras.length&&(R.cameras.length=0,ot=!0);for(let ut=0;ut<nt.length;ut++){let _t=nt[ut],Ot=null;if(d!==null)Ot=d.getViewport(_t);else{let Dt=u.getViewSubImage(f,_t);Ot=Dt.viewport,ut===0&&(t.setRenderTargetTextures(M,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(M))}let zt=I[ut];zt===void 0&&(zt=new Rn,zt.layers.enable(ut),zt.viewport=new ee,I[ut]=zt),zt.matrix.fromArray(_t.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(_t.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),ut===0&&(R.matrix.copy(zt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ot===!0&&R.cameras.push(zt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ut=u.getDepthInformation(nt[0]);ut&&ut.isValid&&ut.texture&&p.init(ut,s.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let ut=0;ut<nt.length;ut++){let _t=nt[ut].camera;if(_t){let Ot=m[_t];Ot||(Ot=new $a,m[_t]=Ot);let zt=u.getCameraImage(_t);Ot.sourceTexture=zt}}}}for(let nt=0;nt<b.length;nt++){let ot=S[nt],ht=b[nt];ot!==null&&ht!==void 0&&ht.update(ot,J,c||a)}H&&H(N,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let rt=new qp;rt.setAnimationLoop(Y),this.setAnimationLoop=function(N){H=N},this.dispose=function(){}}},N1=new pe,em=new Jt;em.set(-1,0,0,0,1,0,0,0,1);function U1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,zu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===_n&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===_n&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(N1.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(em),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F1(i,t,e,n){let s={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let b=y.program;n.updateUBOMapping(_,b);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let y=i.createBuffer(),M=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,v=M.length;S<v;S++){let T=M[S];if(Array.isArray(T))for(let L=0,A=T.length;L<A;L++)h(T[L],S,L,b);else h(T,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,M,b){if(f(_,y,M,b)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let T=0;for(let L=0;L<v.length;L++){let A=v[L],C=x(A,!0);u(A,_.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,b){let S=_.value,v=y+"_"+M;if(Array.isArray(S)){b[v]===void 0&&(b[v]=[]);let T=b[v],L=!1;for(let A=0;A<S.length;A++)d(S[A],T,A)===!0&&(L=!0);return L}return d(S,b,v)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let b=y[M];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function g(_){let y=_.uniforms,M=0,b=16;for(let v=0,T=y.length;v<T;v++){let L=Array.isArray(y[v])?y[v]:[y[v]];for(let A=0,C=L.length;A<C;A++){let I=L[A],R=Array.isArray(I.value)?I.value:[I.value],F=Array.isArray(y[v])||Array.isArray(I.value),V=M;for(let U=0,z=R.length;U<z;U++){let O=R[U],P=x(O,F),H=M%b,Y=H%P.boundary,rt=H+Y;M+=Y,rt!==0&&b-rt<P.storage&&(M+=b-rt),U===0&&(V=M),M+=P.storage}let k=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new k((M-V)/Float32Array.BYTES_PER_ELEMENT),I.__offset=V}}let S=M%b;return S>0&&(M+=b-S),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let y=_.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var B1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function O1(){return Ni===null&&(Ni=new ni(B1,16,16,Ds,Mn),Ni.name="DFG_LUT",Ni.minFilter=Le,Ni.magFilter=Le,Ni.wrapS=zn,Ni.wrapT=zn,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Kc=class{constructor(t={}){let{canvas:e=fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=sn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=d,p=new Set([uc,hc,cc]),m=new Set([sn,Zn,$r,ar,oc,lc]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,v=[],T=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,I=null,R=null,F=null,V=null;this._outputColorSpace=Ln;let k=0,U=0,z=null,O=-1,P=null,H=new ee,Y=new ee,rt=null,N=new me(0),J=0,nt=e.width,ot=e.height,ht=1,St=null,Qt=null,ut=new ee(0,0,nt,ot),_t=new ee(0,0,nt,ot),Ot=!1,zt=new js,Dt=new Ul,Pt=!1,Zt=!1,$t=new pe,Fe=new W,he=new ee,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function re(){return z===null?ht:1}let G=n;function ue(w,q){return e.getContext(w,q)}let jt,Ft,ft,xe,Rt,Bt,D,E,X,ct,it,at,j,K,et,pt,mt,B,Q,lt,dt,gt,vt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),G===null){let q="webgl2";if(G=ue(q,w),G===null)throw ue(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Lt()}catch(w){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Yt("WebGLRenderer: "+w.message),w}function Lt(){jt=new Z_(G),jt.init(),dt=new P1(G,jt),Ft=new O_(G,jt,t,dt),ft=new C1(G,jt),Ft.reversedDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),R=G.createFramebuffer(),F=G.createFramebuffer(),V=G.createFramebuffer(),xe=new j_(G),Rt=new m1,Bt=new I1(G,jt,ft,Rt,Ft,dt,xe),D=new K_(A),E=new $g(G),gt=new F_(G,E),X=new J_(G,E,xe,gt),ct=new ty(G,X,E,gt,xe),B=new Q_(G,Ft,Bt),et=new k_(Rt),it=new p1(A,D,jt,Ft,gt,et),at=new U1(A,Rt),j=new v1,K=new b1(jt),mt=new U_(A,D,ft,ct,g,l),pt=new R1(A,ct,Ft),vt=new F1(G,xe,Ft,ft),Q=new B_(G,jt,xe),lt=new $_(G,jt,xe),xe.programs=it.programs,A.capabilities=Ft,A.extensions=jt,A.properties=Rt,A.renderLists=j,A.shadowMap=pt,A.state=ft,A.info=xe}x!==sn&&(L=new ny(x,e.width,e.height,o,s,r));let st=new af(A,G);this.xr=st,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=jt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=jt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(w){w===void 0||w===ht||(ht=w,this.setSize(nt,ot,!1))},this.getSize=function(w){return w.set(nt,ot)},this.setSize=function(w,q,tt=!0){if(st.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=w,ot=q,e.width=Math.floor(w*ht),e.height=Math.floor(q*ht),tt===!0&&(e.style.width=w+"px",e.style.height=q+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(nt*ht,ot*ht).floor()},this.setDrawingBufferSize=function(w,q,tt){nt=w,ot=q,ht=tt,e.width=Math.floor(w*tt),e.height=Math.floor(q*tt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,q)},this.setEffects=function(w){if(x===sn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let q=0;q<w.length;q++)if(w[q].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(H)},this.getViewport=function(w){return w.copy(ut)},this.setViewport=function(w,q,tt,Z){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,q,tt,Z),ft.viewport(H.copy(ut).multiplyScalar(re()).round())},this.getScissor=function(w){return w.copy(_t)},this.setScissor=function(w,q,tt,Z){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,q,tt,Z),ft.scissor(Y.copy(_t).multiplyScalar(re()).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(w){ft.setScissorTest(Ot=w)},this.setOpaqueSort=function(w){St=w},this.setTransparentSort=function(w){Qt=w},this.getClearColor=function(w){return w.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,tt=!0){let Z=0;if(w){let $=!1;if(z!==null){let xt=z.texture.format;$=p.has(xt)}if($){let xt=z.texture.type,Ct=m.has(xt),yt=mt.getClearColor(),Tt=mt.getClearAlpha(),kt=yt.r,Ht=yt.g,oe=yt.b;Ct?(_[0]=kt,_[1]=Ht,_[2]=oe,_[3]=Tt,G.clearBufferuiv(G.COLOR,0,_)):(y[0]=kt,y[1]=Ht,y[2]=oe,y[3]=Tt,G.clearBufferiv(G.COLOR,0,y))}else Z|=G.COLOR_BUFFER_BIT}q&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),L!==null&&L.dispose(),mt.dispose(),j.dispose(),K.dispose(),Bt.dispose(),Rt.dispose(),D.dispose(),ct.dispose(),X.dispose(),gt.dispose(),vt.dispose(),it.dispose(),st.dispose(),st.removeEventListener("sessionstart",En),st.removeEventListener("sessionend",fn),Ne.stop()};function Gt(w){w.preventDefault(),Bu("WebGLRenderer: Context Lost."),C=!0}function bt(){Bu("WebGLRenderer: Context Restored."),C=!1;let w=xe.autoReset,q=pt.enabled,tt=pt.autoUpdate,Z=pt.needsUpdate,$=pt.type;Lt(),xe.autoReset=w,pt.enabled=q,pt.autoUpdate=tt,pt.needsUpdate=Z,pt.type=$}function Mt(w){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qt(w){let q=w.target;q.removeEventListener("dispose",qt),Oe(q)}function Oe(w){kn(w),Rt.remove(w)}function kn(w){let q=Rt.get(w).programs;q!==void 0&&(q.forEach(function(tt){it.releaseProgram(tt)}),(w.isShaderMaterial||w.isNodeMaterial)&&it.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,tt,Z,$,xt){q===null&&(q=Ze);let Ct=$.isMesh&&$.matrixWorld.determinantAffine()<0,yt=_s(w,q,tt,Z,$);ft.setMaterial(Z,Ct);let Tt=tt.index,kt=1;if(Z.wireframe===!0){if(Tt=X.getWireframeAttribute(tt),Tt===void 0)return;kt=2}let Ht=tt.drawRange,oe=tt.attributes.position,Nt=Ht.start*kt,ne=(Ht.start+Ht.count)*kt;xt!==null&&(Nt=Math.max(Nt,xt.start*kt),ne=Math.min(ne,(xt.start+xt.count)*kt)),Tt!==null?(Nt=Math.max(Nt,0),ne=Math.min(ne,Tt.count)):oe!=null&&(Nt=Math.max(Nt,0),ne=Math.min(ne,oe.count));let Ie=ne-Nt;if(Ie<0||Ie===1/0)return;gt.setup($,Z,yt,tt,Tt);let Ee,Se=Q;if(Tt!==null&&(Ee=E.get(Tt),Se=lt,Se.setIndex(Ee)),$.isMesh)Z.wireframe===!0?(ft.setLineWidth(Z.wireframeLinewidth*re()),Se.setMode(G.LINES)):Se.setMode(G.TRIANGLES);else if($.isLine){let Ye=Z.linewidth;Ye===void 0&&(Ye=1),ft.setLineWidth(Ye*re()),$.isLineSegments?Se.setMode(G.LINES):$.isLineLoop?Se.setMode(G.LINE_LOOP):Se.setMode(G.LINE_STRIP)}else $.isPoints?Se.setMode(G.POINTS):$.isSprite&&Se.setMode(G.TRIANGLES);if($.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Se.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ye=$._multiDrawStarts,At=$._multiDrawCounts,be=$._multiDrawCount,le=Tt?E.get(Tt).bytesPerElement:1,Zi=Rt.get(Z).currentProgram.getUniforms();for(let dn=0;dn<be;dn++)Zi.setValue(G,"_gl_DrawID",dn),Se.render(Ye[dn]/le,At[dn])}else if($.isInstancedMesh)Se.renderInstances(Nt,Ie,$.count);else if(tt.isInstancedBufferGeometry){let Ye=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,At=Math.min(tt.instanceCount,Ye);Se.renderInstances(Nt,Ie,At)}else Se.render(Nt,Ie)};function wa(w,q,tt,Z){I!==null&&w.isNodeMaterial&&I.setObject(Z,w),Pt===!0&&et.setState(w,tt,!1),w.transparent===!0&&w.side===De&&w.forceSinglePass===!1?(w.side=_n,w.needsUpdate=!0,Xi(w,q,Z),w.side=Li,w.needsUpdate=!0,Xi(w,q,Z),w.side=De):Xi(w,q,Z)}this.compile=function(w,q,tt=null){tt===null&&(tt=w),I!==null&&I.renderStart(w,q,tt),S=K.get(tt),S.init(q),T.push(S),tt.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),w!==tt&&w.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Zt=this.localClippingEnabled,Pt=et.init(this.clippingPlanes,Zt),Pt===!0&&et.setGlobalState(this.clippingPlanes,q),I!==null&&pt.render(S.state.shadowsArray,tt,q);let Z=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let xt=$.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){let yt=xt[Ct];wa(yt,tt,q,$),Z.add(yt)}else wa(xt,tt,q,$),Z.add(xt)}),S=T.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(w,q,tt=null){let Z=this.compile(w,q,tt);return new Promise($=>{function xt(){if(Z.forEach(function(Ct){let Tt=Rt.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&Z.delete(Ct)}),Z.size===0){$(w);return}setTimeout(xt,10)}jt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Tn=null;function Ch(w){Tn&&Tn(w)}function En(){Ne.stop()}function fn(){Ne.start()}let Ne=new qp;Ne.setAnimationLoop(Ch),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(w){Tn=w,st.setAnimationLoop(w),w===null?Ne.stop():Ne.start()},st.addEventListener("sessionstart",En),st.addEventListener("sessionend",fn),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(w,q);let tt=st.enabled===!0&&st.isPresenting===!0,Z=L!==null&&(z===null||tt)&&L.begin(A,z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(q),q=st.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,q,z),S=K.get(w,T.length),S.init(q),S.state.textureUnits=Bt.getTextureUnits(),T.push(S),$t.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Dt.setFromArrayCamera(q):zt.setFromProjectionMatrix($t,ti,q.reversedDepth),Zt=this.localClippingEnabled,Pt=et.init(this.clippingPlanes,Zt),b=j.get(w,v.length),b.init(),v.push(b),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&Vs(Ct,q,-1/0,A.sortObjects)}Vs(w,q,0,A.sortObjects),b.finish(),I!==null&&I.updateLights(S.state.lightsArray),A.sortObjects===!0&&b.sort(St,Qt),Wt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Wt&&mt.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&et.beginShadows();let $=S.state.shadowsArray;if(pt.render($,w,q),Pt===!0&&et.endShadows(),(Z&&L.hasRenderPass())===!1){let Ct=b.opaque,yt=b.transmissive;if(S.setupLights(),q.isArrayCamera){let Tt=q.cameras;if(yt.length>0)for(let kt=0,Ht=Tt.length;kt<Ht;kt++){let oe=Tt[kt];Gs(Ct,yt,w,oe)}Wt&&mt.render(w);for(let kt=0,Ht=Tt.length;kt<Ht;kt++){let oe=Tt[kt];yi(b,w,oe,oe.viewport)}}else yt.length>0&&Gs(Ct,yt,w,q),Wt&&mt.render(w),yi(b,w,q)}z!==null&&U===0&&(Bt.updateMultisampleRenderTarget(z),Bt.updateRenderTargetMipmap(z)),Z&&L.end(A),w.isScene===!0&&w.onAfterRender(A,w,q),gt.resetDefaultState(),O=-1,P=null,T.pop(),T.length>0?(S=T[T.length-1],Bt.setTextureUnits(S.state.textureUnits),Pt===!0&&et.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,I!==null&&I.renderEnd()};function Vs(w,q,tt,Z){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)tt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Ct=q.isArrayCamera?Dt:zt;if(!w.frustumCulled||w.intersectsFrustum(Ct)){Z&&he.setFromMatrixPosition(w.matrixWorld).applyMatrix4($t);let yt=ct.update(w),Tt=w.material;Tt.visible&&b.push(w,yt,Tt,tt,he.z,null,q)}}else if(w.isMesh||w.isLine||w.isPoints){let Ct=q.isArrayCamera?Dt:zt;if(!w.frustumCulled||w.intersectsFrustum(Ct)){let yt=ct.update(w),Tt=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),he.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),he.copy(yt.boundingSphere.center)),he.applyMatrix4(w.matrixWorld).applyMatrix4($t)),Array.isArray(Tt)){let kt=yt.groups;for(let Ht=0,oe=kt.length;Ht<oe;Ht++){let Nt=kt[Ht],ne=Tt[Nt.materialIndex];ne&&ne.visible&&b.push(w,yt,ne,tt,he.z,Nt,q)}}else Tt.visible&&b.push(w,yt,Tt,tt,he.z,null,q)}}}let xt=w.children;for(let Ct=0,yt=xt.length;Ct<yt;Ct++)Vs(xt[Ct],q,tt,Z)}function yi(w,q,tt,Z){let{opaque:$,transmissive:xt,transparent:Ct}=w;S.setupLightsView(tt),Pt===!0&&et.setGlobalState(A.clippingPlanes,tt),Z&&ft.viewport(H.copy(Z)),$.length>0&&qi($,q,tt),xt.length>0&&qi(xt,q,tt),Ct.length>0&&qi(Ct,q,tt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Gs(w,q,tt,Z){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Nt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Je(1,1,{generateMipmaps:!0,type:Nt?Mn:sn,minFilter:yn,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let xt=S.state.transmissionRenderTarget[Z.id],Ct=Z.viewport||H;xt.setSize(Ct.z*A.transmissionResolutionScale,Ct.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),Tt=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();A.setRenderTarget(xt),A.getClearColor(N),J=A.getClearAlpha(),J<1&&A.setClearColor(16777215,.5),A.clear(),Wt&&mt.render(tt);let Ht=A.toneMapping;A.toneMapping=ii;let oe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),Pt===!0&&et.setGlobalState(A.clippingPlanes,Z),qi(w,tt,Z),Bt.updateMultisampleRenderTarget(xt),Bt.updateRenderTargetMipmap(xt),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ne=0,Ie=q.length;ne<Ie;ne++){let Ee=q[ne],{object:Se,geometry:Ye,material:At,group:be}=Ee;if(At.side===De&&Se.layers.test(Z.layers)){let le=At.side;At.side=_n,At.needsUpdate=!0,Mr(Se,tt,Z,Ye,At,be),At.side=le,At.needsUpdate=!0,Nt=!0}}Nt===!0&&(Bt.updateMultisampleRenderTarget(xt),Bt.updateRenderTargetMipmap(xt))}A.setRenderTarget(yt,Tt,kt),A.setClearColor(N,J),oe!==void 0&&(Z.viewport=oe),A.toneMapping=Ht}function qi(w,q,tt){let Z=q.isScene===!0?q.overrideMaterial:null;for(let $=0,xt=w.length;$<xt;$++){let Ct=w[$],{object:yt,geometry:Tt,group:kt}=Ct,Ht=Ct.material;Ht.allowOverride===!0&&Z!==null&&(Ht=Z),yt.layers.test(tt.layers)&&Mr(yt,q,tt,Tt,Ht,kt)}}function Mr(w,q,tt,Z,$,xt){I!==null&&$.isNodeMaterial&&I.setObject(w,$),w.onBeforeRender(A,q,tt,Z,$,xt),w.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(A,q,tt,Z,w,xt),$.transparent===!0&&$.side===De&&$.forceSinglePass===!1?($.side=_n,$.needsUpdate=!0,A.renderBufferDirect(tt,q,Z,$,w,xt),$.side=Li,$.needsUpdate=!0,A.renderBufferDirect(tt,q,Z,$,w,xt),$.side=De):A.renderBufferDirect(tt,q,Z,$,w,xt),w.onAfterRender(A,q,tt,Z,$,xt)}function Aa(w){let q=0;for(let tt of w)tt.texture!==null&&q++;return q}function Xi(w,q,tt){q.isScene!==!0&&(q=Ze);let Z=Rt.get(w),$=S.state.lights,xt=S.state.shadowsArray,Ct=$.state.version,yt=it.getParameters(w,$.state,xt,q,tt,S.state.lightProbeGridArray),Tt=it.getProgramCacheKey(yt),kt=Z.programs;Z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?q.environment:null,Z.fog=q.fog;let Ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Z.envMap=D.get(w.envMap||Z.environment,Ht),Z.envMapRotation=Z.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",qt),kt=new Map,Z.programs=kt,Z.programVariants=new Map);let oe=kt.get(Tt);if(oe!==void 0){if(Z.currentProgram===oe&&Z.lightsStateVersion===Ct)return Ki(w,yt),oe}else yt.uniforms=it.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,tt,yt),w.onBeforeCompile(yt,A),oe=it.acquireProgram(yt,Tt),kt.set(Tt,oe),Z.uniforms=yt.uniforms;let Nt=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=et.uniform),Ki(w,yt),Z.needsLights=Ra(w),Z.lightsStateVersion=Ct,Z.needsLights&&(Nt.ambientLightColor.value=$.state.ambient,Nt.sunLights.value=$.state.sun,Nt.sunLightShadows.value=$.state.sunShadow,Nt.directionalLights.value=$.state.directional,Nt.directionalLightShadows.value=$.state.directionalShadow,Nt.spotLights.value=$.state.spot,Nt.spotLightShadows.value=$.state.spotShadow,Nt.rectAreaLights.value=$.state.rectArea,Nt.ltc_1.value=$.state.rectAreaLTC1,Nt.ltc_2.value=$.state.rectAreaLTC2,Nt.pointLights.value=$.state.point,Nt.pointLightShadows.value=$.state.pointShadow,Nt.hemisphereLights.value=$.state.hemi,Nt.sunShadowMatrix.value=$.state.sunShadowMatrix,Nt.sunShadowCascade.value=$.state.sunShadowCascade,Nt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Nt.spotLightMatrix.value=$.state.spotLightMatrix,Nt.spotLightMap.value=$.state.spotLightMap,Nt.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=Aa(S.state.lightProbeGridArray),Z.currentProgram=oe,Z.uniformsList=null,oe}function Yi(w,q,tt,Z,$){let xt=Rt.get(w),Ct=xt.currentProgram.id+","+Z+","+$,yt=xt.programVariants.get(Ct);return yt===void 0?(yt=Xi(w,q,tt),xt.programVariants.set(Ct,yt)):(xt.currentProgram=yt,xt.uniformsList=null,xt.outputColorSpace=Z,xt.toneMapping=$),yt}function Sr(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=ta.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function Ki(w,q){let tt=Rt.get(w);tt.outputColorSpace=q.outputColorSpace,tt.batching=q.batching,tt.batchingColor=q.batchingColor,tt.instancing=q.instancing,tt.instancingColor=q.instancingColor,tt.instancingMorph=q.instancingMorph,tt.skinning=q.skinning,tt.morphTargets=q.morphTargets,tt.morphNormals=q.morphNormals,tt.morphColors=q.morphColors,tt.morphTargetsCount=q.morphTargetsCount,tt.numClippingPlanes=q.numClippingPlanes,tt.numIntersection=q.numClipIntersection,tt.vertexAlphas=q.vertexAlphas,tt.vertexTangents=q.vertexTangents,tt.toneMapping=q.toneMapping}function _s(w,q,tt,Z,$){q.isScene!==!0&&(q=Ze),Bt.resetTextureUnits();let xt=q.fog,Ct=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?q.environment:null,yt=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:de.workingColorSpace,Tt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,kt=D.get(Z.envMap||Ct,Tt),Ht=Z.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,oe=!!tt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Nt=!!tt.morphAttributes.position,ne=!!tt.morphAttributes.normal,Ie=!!tt.morphAttributes.color,Ee=ii;Z.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ee=A.toneMapping);let Se=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ye=Se!==void 0?Se.length:0,At=Rt.get(Z),be=S.state.lights;if(Pt===!0&&(Zt===!0||w!==P)){let ke=w===P&&Z.id===O;et.setState(Z,w,ke)}let le=!1,Zi=!1;Z.version===At.__version?At.needsLights&&At.lightsStateVersion!==be.state.version||$.isBatchedMesh&&At.batching===!1||!$.isBatchedMesh&&At.batching===!0||$.isBatchedMesh&&At.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&At.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&At.instancing===!1||!$.isInstancedMesh&&At.instancing===!0||$.isSkinnedMesh&&At.skinning===!1||!$.isSkinnedMesh&&At.skinning===!0||$.isInstancedMesh&&At.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&At.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&At.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&At.instancingMorph===!1&&$.morphTexture!==null||At.envMap!==kt||Z.fog===!0&&At.fog!==xt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==et.numPlanes||At.numIntersection!==et.numIntersection)||At.vertexAlphas!==Ht||At.vertexTangents!==oe||At.morphTargets!==Nt||At.morphNormals!==ne||At.morphColors!==Ie||At.morphTargetsCount!==Ye||At.numLightProbeGrids!==Aa(S.state.lightProbeGridArray)?le=!0:(At.outputColorSpace!==yt||At.toneMapping!==Ee)&&(Zi=!0):(le=!0,At.__version=Z.version);let dn=At.currentProgram;(le===!0||Zi===!0)&&(dn=Zi===!0?Yi(Z,q,$,yt,Ee):Xi(Z,q,$),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,dn,At));let Wo=!1,Ms=!1,Ws=!1,_e=dn.getUniforms(),pn=At.uniforms;if(ft.useProgram(dn.program)&&(Wo=!0,Ms=!0,Ws=!0),Z.id!==O&&(O=Z.id,Ms=!0),Wo||P!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue(G,"projectionMatrix",w.projectionMatrix),_e.setValue(G,"viewMatrix",w.matrixWorldInverse);let on=_e.map.cameraPosition;on!==void 0&&on.setValue(G,Fe.setFromMatrixPosition(w.matrixWorld)),Ft.logarithmicDepthBuffer&&_e.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&_e.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),P!==w&&(P=w,Ms=!0,Ws=!0)}if(At.needsLights&&(be.state.sunShadowMap.length>0&&_e.setValue(G,"sunShadowMap",be.state.sunShadowMap,Bt),be.state.directionalShadowMap.length>0&&_e.setValue(G,"directionalShadowMap",be.state.directionalShadowMap,Bt),be.state.spotShadowMap.length>0&&_e.setValue(G,"spotShadowMap",be.state.spotShadowMap,Bt),be.state.pointShadowMap.length>0&&_e.setValue(G,"pointShadowMap",be.state.pointShadowMap,Bt)),$.isSkinnedMesh){_e.setOptional(G,$,"bindMatrix"),_e.setOptional(G,$,"bindMatrixInverse");let ke=$.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),_e.setValue(G,"boneTexture",ke.boneTexture,Bt))}$.isBatchedMesh&&(_e.setOptional(G,$,"batchingTexture"),_e.setValue(G,"batchingTexture",$._matricesTexture,Bt),_e.setOptional(G,$,"batchingIdTexture"),_e.setValue(G,"batchingIdTexture",$._indirectTexture,Bt),_e.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&_e.setValue(G,"batchingColorTexture",$._colorsTexture,Bt));let hi=tt.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&B.update($,tt,dn),(Ms||At.receiveShadow!==$.receiveShadow)&&(At.receiveShadow=$.receiveShadow,_e.setValue(G,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&q.environment!==null&&(pn.envMapIntensity.value=q.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=O1()),Ms){if(_e.setValue(G,"toneMappingExposure",A.toneMappingExposure),At.needsLights&&ys(pn,Ws),xt&&Z.fog===!0&&at.refreshFogUniforms(pn,xt),at.refreshMaterialUniforms(pn,Z,ht,ot,S.state.transmissionRenderTarget[w.id]),At.needsLights&&At.numLightProbeGrids>0){let ke=M,on=0;for(let Mi of S.state.lightProbeGridArray)Mi.texture!==null&&(ke.textures[on]=Mi.texture,ke.min[on]=Mi.boundingBox.min,ke.max[on]=Mi.boundingBox.max,ke.resolution[on]=Mi.resolution,ke.intensity[on]=Mi.intensity,on++);for(let Mi in ke)ke[Mi].length=on;pn.probesSH.value=ke.textures,pn.probesMin.value=ke.min,pn.probesMax.value=ke.max,pn.probesResolution.value=ke.resolution,pn.probesIntensity.value=ke.intensity}ta.upload(G,Sr(At),pn,Bt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ta.upload(G,Sr(At),pn,Bt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&_e.setValue(G,"center",$.center),_e.setValue(G,"modelViewMatrix",$.modelViewMatrix),_e.setValue(G,"normalMatrix",$.normalMatrix),_e.setValue(G,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let ke=Z.uniformsGroups;for(let on=0,Mi=ke.length;on<Mi;on++){let nd=ke[on];vt.update(nd,dn),vt.bind(nd,dn)}}return dn}function ys(w,q){w.ambientLightColor.needsUpdate=q,w.sunLights.needsUpdate=q,w.sunLightShadows.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function Ra(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(w,q,tt){let Z=Rt.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Rt.get(w.texture).__webglTexture=q,Rt.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:tt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){let tt=Rt.get(w);tt.__webglFramebuffer=q,tt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,tt=0){z=w,k=q,U=tt;let Z=null,$=!1,xt=!1;if(w){let yt=Rt.get(w);if(yt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(G.FRAMEBUFFER,yt.__webglFramebuffer),H.copy(w.viewport),Y.copy(w.scissor),rt=w.scissorTest,ft.viewport(H),ft.scissor(Y),ft.setScissorTest(rt),O=-1;return}else if(yt.__webglFramebuffer===void 0)Bt.setupRenderTarget(w);else if(yt.__hasExternalTextures)Bt.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ht=w.depthTexture;if(yt.__boundDepthTexture!==Ht){if(Ht!==null&&Rt.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(w)}}let Tt=w.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(xt=!0);let kt=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[q])?Z=kt[q][tt]:Z=kt[q],$=!0):w.samples>0&&Bt.useMultisampledRTT(w)===!1?Z=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?Z=kt[tt]:Z=kt,H.copy(w.viewport),Y.copy(w.scissor),rt=w.scissorTest}else H.copy(ut).multiplyScalar(ht).round(),Y.copy(_t).multiplyScalar(ht).round(),rt=Ot;if(tt!==0&&(Z=R),ft.bindFramebuffer(G.FRAMEBUFFER,Z)&&ft.drawBuffers(w,Z),ft.viewport(H),ft.scissor(Y),ft.setScissorTest(rt),$){let yt=Rt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,yt.__webglTexture,tt)}else if(xt){let yt=q;for(let Tt=0;Tt<w.textures.length;Tt++){let kt=Rt.get(w.textures[Tt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Tt,kt.__webglTexture,tt,yt)}}else if(w!==null&&tt!==0){let yt=Rt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,yt.__webglTexture,tt)}O=-1};function Ca(w){let q=Rt.get(w);return(q.__readFormat!==w.format||q.__readType!==w.type)&&(q.__readFormat=w.format,q.__readType=w.type,q.__formatReadable=Ft.textureFormatReadable(w.format),q.__typeReadable=Ft.textureTypeReadable(w.type)),q}this.readRenderTargetPixels=function(w,q,tt,Z,$,xt,Ct,yt=0){if(!(w&&w.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let kt=ft.getBoundFramebuffer(G.READ_FRAMEBUFFER);ft.bindFramebuffer(G.READ_FRAMEBUFFER,Tt);try{let Ht=w.textures[yt],oe=Ht.format,Nt=Ht.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+yt);let ne=Ca(Ht);if(ne.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-Z&&tt>=0&&tt<=w.height-$&&G.readPixels(q,tt,Z,$,dt.convert(oe),dt.convert(Nt),xt)}finally{ft.bindFramebuffer(G.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,q,tt,Z,$,xt,Ct,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(q>=0&&q<=w.width-Z&&tt>=0&&tt<=w.height-$){let kt=ft.getBoundFramebuffer(G.READ_FRAMEBUFFER);ft.bindFramebuffer(G.READ_FRAMEBUFFER,Tt);let Ht=w.textures[yt],oe=Ht.format,Nt=Ht.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+yt);let ne=Ca(Ht);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ie),G.bufferData(G.PIXEL_PACK_BUFFER,xt.byteLength,G.STREAM_READ),G.readPixels(q,tt,Z,$,dt.convert(oe),dt.convert(Nt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(G.READ_FRAMEBUFFER,kt);let Ee=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await pp(G,Ee,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ie),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ie),G.deleteSync(Ee),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,tt=0){let Z=Math.pow(2,-tt),$=Math.floor(w.image.width*Z),xt=Math.floor(w.image.height*Z),Ct=q!==null?q.x:0,yt=q!==null?q.y:0;Bt.setTexture2D(w,0),ft.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,tt,0,0,Ct,yt,$,xt),ft.unbindTexture()},this.copyTextureToTexture=function(w,q,tt=null,Z=null,$=0,xt=0){let Ct,yt,Tt,kt,Ht,oe,Nt,ne,Ie,Ee=w.isCompressedTexture?w.mipmaps[xt]:w.image;if(tt!==null)Ct=tt.max.x-tt.min.x,yt=tt.max.y-tt.min.y,Tt=tt.isBox3?tt.max.z-tt.min.z:1,kt=tt.min.x,Ht=tt.min.y,oe=tt.isBox3?tt.min.z:0;else{let _e=Math.pow(2,-$);Ct=Math.floor(w.width*_e),yt=Math.floor(w.height*_e),w.isDataArrayTexture?Tt=Ee.depth:w.isData3DTexture?Tt=Math.floor(Ee.depth*_e):Tt=1,kt=0,Ht=0,oe=0}Z!==null?(Nt=Z.x,ne=Z.y,Ie=Z.z):(Nt=0,ne=0,Ie=0);let Se=dt.convert(q.format),Ye=dt.convert(q.type),At;q.isData3DTexture?(Bt.setTexture3D(q,0),At=G.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Bt.setTexture2DArray(q,0),At=G.TEXTURE_2D_ARRAY):(Bt.setTexture2D(q,0),At=G.TEXTURE_2D),ft.activeTexture(G.TEXTURE0),ft.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),ft.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ft.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let be=ft.getParameter(G.UNPACK_ROW_LENGTH),le=ft.getParameter(G.UNPACK_IMAGE_HEIGHT),Zi=ft.getParameter(G.UNPACK_SKIP_PIXELS),dn=ft.getParameter(G.UNPACK_SKIP_ROWS),Wo=ft.getParameter(G.UNPACK_SKIP_IMAGES);ft.pixelStorei(G.UNPACK_ROW_LENGTH,Ee.width),ft.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ee.height),ft.pixelStorei(G.UNPACK_SKIP_PIXELS,kt),ft.pixelStorei(G.UNPACK_SKIP_ROWS,Ht),ft.pixelStorei(G.UNPACK_SKIP_IMAGES,oe);let Ms=w.isDataArrayTexture||w.isData3DTexture,Ws=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let _e=Rt.get(w),pn=Rt.get(q),hi=Rt.get(_e.__renderTarget),ke=Rt.get(pn.__renderTarget);ft.bindFramebuffer(G.READ_FRAMEBUFFER,hi.__webglFramebuffer),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let on=0;on<Tt;on++)Ms&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,$,oe+on),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Rt.get(q).__webglTexture,xt,Ie+on)),G.blitFramebuffer(kt,Ht,kt+Ct,Ht+yt,Nt,ne,Nt+Ct,ne+yt,G.DEPTH_BUFFER_BIT,G.NEAREST);ft.bindFramebuffer(G.READ_FRAMEBUFFER,null),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||Rt.has(w)){let _e=Rt.get(w),pn=Rt.get(q);ft.bindFramebuffer(G.READ_FRAMEBUFFER,F),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let hi=0;hi<Tt;hi++)Ms?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_e.__webglTexture,$,oe+hi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_e.__webglTexture,$),Ws?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pn.__webglTexture,xt,Ie+hi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pn.__webglTexture,xt),$!==0?G.blitFramebuffer(kt,Ht,kt+Ct,Ht+yt,Nt,ne,Nt+Ct,ne+yt,G.COLOR_BUFFER_BIT,G.NEAREST):Ws?G.copyTexSubImage3D(At,xt,Nt,ne,Ie+hi,kt,Ht,Ct,yt):G.copyTexSubImage2D(At,xt,Nt,ne,kt,Ht,Ct,yt);ft.bindFramebuffer(G.READ_FRAMEBUFFER,null),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ws?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(At,xt,Nt,ne,Ie,Ct,yt,Tt,Se,Ye,Ee.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(At,xt,Nt,ne,Ie,Ee.width,Ee.height,Tt,Se,Ee.data):G.texSubImage3D(At,xt,Nt,ne,Ie,Ct,yt,Tt,Se,Ye,Ee):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xt,Nt,ne,Ct,yt,Se,Ye,Ee.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xt,Nt,ne,Ee.width,Ee.height,Se,Ee.data):G.texSubImage2D(G.TEXTURE_2D,xt,Nt,ne,Ct,yt,Se,Ye,Ee);ft.pixelStorei(G.UNPACK_ROW_LENGTH,be),ft.pixelStorei(G.UNPACK_IMAGE_HEIGHT,le),ft.pixelStorei(G.UNPACK_SKIP_PIXELS,Zi),ft.pixelStorei(G.UNPACK_SKIP_ROWS,dn),ft.pixelStorei(G.UNPACK_SKIP_IMAGES,Wo),xt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&G.generateMipmap(At),ft.unbindTexture()},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&Bt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Bt.setTextureCube(w,0):w.isData3DTexture?Bt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Bt.setTexture2DArray(w,0):Bt.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){k=0,U=0,z=null,ft.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var bn={};U0(bn,{BROKEN:()=>ye,FREE:()=>am,HALF:()=>Hn,HOLE:()=>os,HOLE_BOX:()=>th,KICK:()=>rn,LEN:()=>un,MU:()=>Us,RETRY:()=>Qc,RIDGE:()=>Ge,RULES:()=>jc,START:()=>mn,THICK:()=>hf,WATER:()=>In,at:()=>ge,bank:()=>ra,berm:()=>wo,clamp:()=>rm,fbm:()=>sm,feature:()=>ia,floeAt:()=>sa,floes:()=>$n,hash:()=>Jn,inHole:()=>ri,line:()=>Sn,names:()=>X1,noise:()=>To,project:()=>ls,rng:()=>cf,sDiff:()=>Ce,setShore:()=>ff,smooth:()=>Ns});var jc=2,Hn=4.6,bo=[[-161,-62],[-156,-36],[-149,-6],[-140,23],[-125,46],[-104,56],[-85,50],[-75,34],[-73,12],[-74,-12],[-73,-36],[-66,-57],[-65,-76],[-77,-90],[-95,-87],[-112,-82],[-131,-91],[-149,-86]];function Jn(i,t=0){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var nm=i=>i*i*(3-2*i);function To(i,t){let e=Math.floor(i),n=Math.floor(t),s=nm(i-e),r=nm(t-n),a=Jn(e,n),o=Jn(e+1,n),l=Jn(e,n+1),c=Jn(e+1,n+1);return a+(o-a)*s+(l-a)*r+(a-o-l+c)*s*r}var sm=(i,t,e=4)=>{let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=s*To(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r},rm=(i,t,e)=>i<t?t:i>e?e:i,Ns=(i,t,e)=>{let n=rm((e-i)/(t-i),0,1);return n*n*(3-2*n)};function cf(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var k1=.5;function z1(){let i=bo.length,t=[];for(let u=0;u<i;u++){let f=bo[(u+i-1)%i],d=bo[u],g=bo[(u+1)%i],x=bo[(u+2)%i];for(let p=0;p<60;p++){let m=p/60,_=m*m,y=_*m;t.push([0,1].map(M=>.5*(2*d[M]+(g[M]-f[M])*m+(2*f[M]-5*d[M]+4*g[M]-x[M])*_+(3*d[M]-f[M]-3*g[M]+x[M])*y)))}}let e=[0];for(let u=0;u<t.length;u++){let f=t[u],d=t[(u+1)%t.length];e.push(e[u]+Math.hypot(d[0]-f[0],d[1]-f[1]))}let n=e[t.length],s=Math.round(n/k1),r=new Float32Array(s),a=new Float32Array(s),o=0;for(let u=0;u<s;u++){let f=u*n/s;for(;e[o+1]<f;)o++;let d=(f-e[o])/(e[o+1]-e[o]),g=t[o],x=t[(o+1)%t.length];r[u]=g[0]+(x[0]-g[0])*d,a[u]=g[1]+(x[1]-g[1])*d}for(let u=0;u<30;u++)for(let f of[r,a]){let d=f.slice();for(let g=0;g<s;g++)f[g]=d[g]*.5+.25*(d[(g+s-1)%s]+d[(g+1)%s])}let l=new Float32Array(s),c=new Float32Array(s),h=new Float32Array(s);for(let u=0;u<s;u++){let f=(u+s-1)%s,d=(u+1)%s,g=r[d]-r[f],x=a[d]-a[f],p=Math.hypot(g,x);l[u]=g/p,c[u]=x/p}for(let u=0;u<s;u++){let f=(u+s-2)%s,d=(u+2)%s;h[u]=(l[f]*c[d]-c[f]*l[d])/(4*n/s)}return{X:r,Z:a,TX:l,TZ:c,K:h,N:s,L:n,ds:n/s}}var Sn=z1(),un=Sn.L;function ls(i,t,e=-1){let{X:n,Z:s,TX:r,TZ:a,N:o,ds:l}=Sn,c=0,h=1e18;if(e>=0)for(let g=-14;g<=14;g++){let x=(e+g+o)%o,p=(n[x]-i)**2+(s[x]-t)**2;p<h&&(h=p,c=x)}if(e<0||h>900){h=1e18;for(let g=0;g<o;g++){let x=(n[g]-i)**2+(s[g]-t)**2;x<h&&(h=x,c=g)}}let u=i-n[c],f=t-s[c],d=u*r[c]+f*a[c];return{i:c,s:c*l+d,d:u*-a[c]+f*r[c]}}function ge(i,t=0){let{X:e,Z:n,TX:s,TZ:r,N:a,ds:o}=Sn,l=(i/o%a+a)%a,c=Math.floor(l),h=(c+1)%a,u=l-c,f=s[c]+(s[h]-s[c])*u,d=r[c]+(r[h]-r[c])*u;return{x:e[c]+(e[h]-e[c])*u-d*t,z:n[c]+(n[h]-n[c])*u+f*t,tx:f,tz:d}}var $c=(i,t)=>ls(i,t).s,mn=$c(-153.5,-26),Ge={s:$c(-142,18),ramp:3.4,len:2.7,ang:9.2*Math.PI/180,d:.2},ye={s0:$c(-73.2,17),s1:$c(-73.6,-8),out:3.2},rn={s:ye.s1+21,len:2,ang:6.8*Math.PI/180,w:3.2,d:-.9},Qc=ye.s0-24,H1=(i,t)=>(i%t+t)%t,Ce=(i,t)=>{let e=H1(i-t,un);return e>un/2?e-un:e};function wo(i,t){let e=Math.abs(t)-4.6-.45,n=t>0?7:3;if(e<-.7||e>1.1)return 0;let s=.55+.9*To(i*.55,n)*(.55+.9*To(i*1.9,n+5)),r=Math.min(Ce(i,ye.s0-1.5),Ce(ye.s1+1.5,i)),a=r>-2?1-Ns(-2,0,r):1;return .155*s*a*Math.exp(-((e/(e<0?.2:.34))**2))}function im(i,t,e,n,s,r){if(i<0||i>e+.55||Math.abs(t)>s/2+r)return 0;let a=.55,o=h=>n*(h-a*(1-Math.exp(-h/a))),l=i<=e?o(i):o(e)*(1-(i-e)/.55),c=Math.abs(t)-s/2;return c>0&&(l*=1-c/r),Math.max(0,l)}var V1=Math.tan(Ge.ang),G1=Math.tan(rn.ang);function ia(i,t){let e=Ce(i,Ge.s);if(e>-4&&e<2.4){let n=im(e+Ge.len,t-Ge.d+.22*Math.sin(e*1.3),Ge.len,V1,Ge.ramp,.34),s=Math.abs(t-Ge.d),r=e+.35+.3*Math.sin(t*1.7)+.16*Math.sin(t*4.1),o=.2*(Ns(Ge.ramp/2+.05,Ge.ramp/2+.5,s)*(1-Ns(4,4.5,Math.abs(t)-0))*(.75+.6*To(t*2.3+31,4)))*Math.exp(-((r/.42)**2));if(n>o)return{h:n,k:1};if(o>.004)return{h:o,k:2}}if(e=Ce(i,rn.s),e>-3&&e<1.2){let n=im(e+rn.len,t-rn.d,rn.len,G1,rn.w,.3);if(n>0)return{h:n,k:1}}return null}function W1(){let i=[],t=ye.s0,e=Ce(ye.s1,t),n=4.6+ye.out,s=cf(41),r=(a,o)=>(Jn(a,o)-.5)*.8;for(let a=0;a<=26;a++){let o=a/26;i.push([t+r(a,1)*.5+.12*Math.sin(o*9),-n+2*n*o])}for(let a=1;a<46;a++){let o=a/46;i.push([t+e*o,n+r(a,2)*1.5])}for(let a=0;a<=26;a++){let o=a/26;i.push([t+e+r(a,3)*.5+.12*Math.sin(o*8),n-2*n*o])}for(let a=1;a<46;a++){let o=a/46;i.push([t+e*(1-o),-n+r(a,4)*1.5])}return i.map(([a,o])=>{let l=ge(a,o);return[l.x,l.z]})}var os=W1(),Un=os.reduce((i,t)=>[Math.min(i[0],t[0]),Math.min(i[1],t[1]),Math.max(i[2],t[0]),Math.max(i[3],t[1])],[1e9,1e9,-1e9,-1e9]),th=Un;function ri(i,t){if(i<Un[0]||t<Un[1]||i>Un[2]||t>Un[3])return!1;let e=!1;for(let n=0,s=os.length-1;n<os.length;s=n++){let r=os[n],a=os[s];r[1]>t!=a[1]>t&&i<(a[0]-r[0])*(t-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}function of(i,t,e,n){let s=[];for(let r=0;r<i.length;r++){let a=i[r],o=i[(r+1)%i.length],l=t*a[0]+e*a[1]-n,c=t*o[0]+e*o[1]-n;if(l<=0&&s.push(a),l<0&&c>0||l>0&&c<0){let h=l/(l-c);s.push([a[0]+(o[0]-a[0])*h,a[1]+(o[1]-a[1])*h])}}return s}var am=.024,hf=.085,In=-.03;function q1(){let i=cf(77),t=ye.s0,e=Ce(ye.s1,t),n=4.6+ye.out,s=[],r=(c,h)=>{let u=Math.min(c,e-c)/(e/2);return .92+.62*(1-Ns(0,.55,u))+.25*Ns(2.5,5,Math.abs(h))};for(let c=0;c<6e3;c++){let h=i()*e,u=(i()*2-1)*(n+.3),f=r(h,u)*(.8+.55*Jn(c,9)),d=!0;for(let g of s)if(Math.hypot(g[0]-h,g[1]-u)<(f+g[2])*.5){d=!1;break}d&&s.push([h,u,f])}let a=s.map(([c,h,u])=>{let f=ge(t+c,h);return{x:f.x,z:f.z,s:c,d:h,k:u}}),o=[],l=new Set;return a.forEach((c,h)=>{let u=Math.abs(c.d)<4.199999999999999;if(!(Jn(h,21)>(u?.42:.26)||u&&c.k>.92||c.s<3||c.s>e-3)){for(let f of l)if(Math.hypot(a[f].s-c.s,a[f].d-c.d)<(u?2.3:1.7))return;l.add(h)}}),a.forEach((c,h)=>{if(l.has(h))return;let u=[[c.x-3,c.z-3],[c.x+3,c.z-3],[c.x+3,c.z+3],[c.x-3,c.z+3]];a.forEach((m,_)=>{if(h===_)return;let y=m.x-c.x,M=m.z-c.z,b=Math.hypot(y,M);if(b>5)return;y/=b,M/=b;let S=.045+.1*Jn(Math.min(h,_),Math.max(h,_));u=of(u,y,M,y*(c.x+m.x)/2+M*(c.z+m.z)/2-S)});for(let[m,_,y]of[[.1,0,-1],[e-.1,0,1],[e/2,n-.15,2],[e/2,-n+.15,-2]]){let M=ge(t+m,_),b=Math.abs(y)===1?M.tx*y:-M.tz*Math.sign(y),S=Math.abs(y)===1?M.tz*y:M.tx*Math.sign(y);u=of(u,b,S,b*M.x+S*M.z)}if(!ri(c.x,c.z)||u.length<3)return;for(let m=0;m<16;m++){let _=!0;for(let y=0;y<u.length&&_;y++){let M=u[y],b=u[(y+1)%u.length];for(let S of[0,.33,.66])if(!ri(M[0]+(b[0]-M[0])*S,M[1]+(b[1]-M[1])*S)){_=!1;break}}if(_)break;if(m===15)return;u=u.map(y=>[c.x+(y[0]-c.x)*.955,c.z+(y[1]-c.z)*.955])}for(let m=0;m<3;m++){let _=i()*6.283,y=Math.cos(_),M=Math.sin(_),b=-1e9;for(let S of u)b=Math.max(b,y*S[0]+M*S[1]);u=of(u,y,M,b-.05-.12*i())}if(u.length<3)return;let f=0,d=0,g=0;if(u.forEach((m,_)=>{let y=u[(_+1)%u.length],M=m[0]*y[1]-y[0]*m[1];f+=M,d+=(m[0]+y[0])*M,g+=(m[1]+y[1])*M}),f/=2,Math.abs(f)<.16)return;d/=6*f,g/=6*f;let x=0,p=0;u.forEach(m=>{let _=Math.hypot(m[0]-d,m[1]-g);x+=_*_,p=Math.max(p,_)}),o.push({x:d,z:g,P:u.map(m=>[m[0]-d,m[1]-g]),A:Math.abs(f),R:p,r2:x/u.length*.5,y0:In+am*(.8+.5*Jn(h,5)),t:[(Jn(h,6)-.5)*.03,(Jn(h,7)-.5)*.03],seed:Jn(h,8)})}),o}var $n=q1(),Eo=Math.ceil(Un[2]-Un[0])+2,uf=Math.ceil(Un[3]-Un[1])+2,om=Array.from({length:Eo*uf},()=>[]);$n.forEach((i,t)=>{for(let e=Math.floor(i.z-i.R-Un[1]-.3);e<=i.z+i.R-Un[1]+.3;e++)for(let n=Math.floor(i.x-i.R-Un[0]-.3);n<=i.x+i.R-Un[0]+.3;n++)n>=0&&e>=0&&n<Eo&&e<uf&&om[e*Eo+n].push(t)});function sa(i,t,e){let n=Math.floor(i-Un[0]),s=Math.floor(t-Un[1]);if(n<0||s<0||n>=Eo||s>=uf)return-1;for(let r of om[s*Eo+n]){let a=$n[r],o=e&&e[r],l=i-a.x-(o?o.dx:0),c=t-a.z-(o?o.dz:0);if(l*l+c*c>a.R*a.R)continue;let h=!0,u=a.P,f=0;for(let d=0;d<u.length;d++){let g=u[d],x=u[(d+1)%u.length],p=(x[0]-g[0])*(c-g[1])-(x[1]-g[1])*(l-g[0]);if(p!==0){if(f===0)f=Math.sign(p);else if(Math.sign(p)!==f){h=!1;break}}}if(h)return r}return-1}var lf=null;function ff(i){lf=i}function ra(i,t){let e=lf?lf(i,t):-99;return e<-1.2?0:.1*Ns(-1.2,.4,e)+Math.max(0,e)*.32+.16*sm(i*.9,t*.9,2)*Ns(-.6,1.5,e)}var Us=[.36,.5,.56,.54,.62],X1=["saydam","beyaz","kar","par\xE7a","plaka"];var df=(i,t,e,n,s,r,a,o,l)=>[[0,n+.03,t],[i,n+.035,t-.022],[-i,n+.035,t-.022],[i*.9,n+.045,-e],[-i*.9,n+.045,-e],[r,s,o],[-r,s,o],[r,s,a],[-r,s,a],[0,n,0],[0,n+.005,t*.55],[0,n+.005,-e*.55],[l+.02,n+.07,0],[-l-.02,n+.07,0]],Fn=[{id:"buggy",ad:"Buggy",kisa:"Buggy",kmh:47,tur:"Hafif ve dengeli",guc:[4,4,3,3],fiz:{m:3.4,I:[.085,.115,.05],r:.078,wb:.172,tw:.152,drop:-.0475,travel:.062,k:430,c:20,creb:34,bump:4200,fmax:33,vmax:17.2,iw:.0013,split:.42,steer0:.56,steer1:.235,counter:.8,drag:.026,mu:1,cap:[80,36],body:[[0,-.015,.285],[.115,-.01,.262],[-.115,-.01,.262],[.09,0,-.272],[-.09,0,-.272],[.125,.15,-.255],[-.125,.15,-.255],[.075,.135,.02],[-.075,.135,.02],[0,-.05,0],[0,-.045,.15],[0,-.045,-.15],[.17,.02,0],[-.17,.02,0]]},gor:{golge:[.115,.235],iz:.062},kam:{uzak:1,yuk:1},ses:{perde:1,motor:1,disli:.8,aktar:1,tok:1,alt:.35}},{id:"arazi",ad:"Arazi 4x4",kisa:"Arazi 4x4",kmh:43,tur:"Kutu g\xF6vde, iri teker",guc:[3,3.5,4,4],fiz:{m:4.3,I:[.12,.15,.075],r:.089,wb:.158,tw:.15,drop:-.064,travel:.072,k:540,c:25,creb:42,bump:5200,fmax:41,vmax:14.8,iw:.0022,split:.5,steer0:.54,steer1:.25,counter:.8,drag:.031,mu:1.06,cap:[100,45],body:df(.105,.262,.264,-.052,.15,.084,-.222,.044,.15)},gor:{golge:[.118,.255],iz:.068},kam:{uzak:1.1,yuk:1.16},ses:{perde:.8,motor:1,disli:1.3,aktar:1.2,tok:1.15,alt:.55}},{id:"canavar",ad:"Canavar kamyonet",kisa:"Canavar",kmh:41,tur:"Dev teker, yumu\u015Fak s\xFCspansiyon",guc:[2.5,3,4.5,5],fiz:{m:5.6,I:[.2,.245,.13],r:.108,wb:.178,tw:.182,drop:-.082,travel:.092,k:520,c:27,creb:46,bump:6e3,fmax:52,vmax:13.8,iw:.0048,split:.5,steer0:.5,steer1:.26,counter:.8,drag:.036,mu:1.1,cap:[130,58],body:df(.112,.285,.29,-.048,.206,.086,-.058,.066,.182)},gor:{golge:[.13,.285],iz:.094},kam:{uzak:1.26,yuk:1.34},ses:{perde:.66,motor:1.1,disli:1.5,aktar:1.3,tok:1.35,alt:.75}},{id:"ralli",ad:"Ralli",kisa:"Ralli",kmh:53,tur:"Al\xE7ak ve h\u0131zl\u0131, k\u0131r\u0131k buzda zor",guc:[5,4.5,2.5,1.5],fiz:{m:3,I:[.068,.096,.038],r:.06,wb:.166,tw:.146,drop:-.036,travel:.044,k:560,c:23,creb:36,bump:4200,fmax:34,vmax:19.6,iw:7e-4,split:.48,steer0:.54,steer1:.215,counter:.82,drag:.0215,mu:.97,cap:[72,32],body:df(.128,.266,.262,-.032,.128,.09,-.15,.02,.146)},gor:{golge:[.132,.262],iz:.052},kam:{uzak:.96,yuk:.92},ses:{perde:1.16,motor:.95,disli:.7,aktar:.85,tok:.9,alt:.25}}],lm=["H\u0131z","\u0130vme","Tutu\u015F","Engebe"],cr=[["Turuncu",[.8,.085,.022],[.86,.85,.8]],["Mavi",[.02,.16,.62],[.9,.9,.88]],["Sar\u0131",[.86,.52,.02],[.03,.03,.035]],["Ye\u015Fil",[.03,.42,.11],[.9,.88,.8]],["Beyaz",[.8,.81,.82],[.72,.05,.03]],["Mor",[.3,.04,.52],[.88,.8,.3]]];for(let i of Fn){let t=i.fiz,e=t.m*9.81/4,n=e/t.k;for(let s=0;s<20;s++){let r=t.k*n*(1+.9*(n/t.travel)**2)-e,a=t.k*(1+2.7*(n/t.travel)**2);n-=r/a}t.e0=n,t.h0=t.r-t.drop-n,i.ses.top=t.vmax}var pf=i=>Fn.find(t=>t.id===i)||Fn[0];var{clamp:fe,smooth:Ao}=bn,hr=1/240,cm=9.81,vf=Fn[0].fiz,Y1=[-.82,-.45,0,.45,.82],gf=null;function dm(i){gf=i}var Te={h:0,t:0,f:-1,mu:.4,rr:.012,nx:0,ny:1,nz:0};function aa(i,t,e){let n=ls(i,t,e),s=0,r=-1,a=ia(n.s,n.d);a&&(s=a.h,r=a.k===1?4:2);let o=wo(n.s,n.d);o>s&&(s=o,o>.012&&(r=2));let l=ra(i,t);return l>s&&(s=l,r=2),Te.h=s,Te.t=r,s}function hm(i,t,e,n){Te.f=-1,Te.nx=0,Te.nz=0,Te.ny=1;let s=aa(i,t,e);if(s<.02&&ri(i,t)){let a=sa(i,t,n);if(a<0)return Te.h=-9,Te.t=-2,Te;let o=n[a],l=$n[a];Te.h=o.y+o.sx*(i-l.x-o.dx)+o.sz*(t-l.z-o.dz),Te.t=3,Te.f=a;let c=1/Math.hypot(o.sx,1,o.sz);return Te.nx=-o.sx*c,Te.ny=c,Te.nz=-o.sz*c,Te.mu=Us[3],Te.rr=.03,Te}let r=Te.t;if(s>.004){let o=aa(i+.035,t,e)-aa(i-.035,t,e),l=aa(i,t+.035,e)-aa(i,t-.035,e),c=fe(o/(2*.035),-1.2,1.2),h=fe(l/(2*.035),-1.2,1.2),u=1/Math.hypot(c,1,h);Te.nx=-c*u,Te.ny=u,Te.nz=-h*u,Te.h=s}if(r>=0)Te.t=r,Te.mu=Us[r],Te.rr=r===2?.16:.02;else{let a=gf?gf(i,t):[.5,0],o=a[0],l=a[1];Te.t=l>.5?2:o>.5?1:0,Te.mu=Us[0]+(Us[1]-Us[0])*o,Te.mu+=(Us[2]-Te.mu)*l,Te.rr=.012+.055*l}return Te}function cs(i,t){let e=aa(i,t,-1);return e<.02&&ri(i,t)?In:e}function um(){return $n.map(i=>({y:i.y0,vy:0,sx:i.t[0],sz:i.t[1],wx:0,wz:0,dx:0,dz:0,vx:0,vz:0,sink:0,load:0,F:0,Mx:0,Mz:0,Hx:0,Hz:0,low:0}))}function fm(i,t,e){for(let n=0;n<i.length;n++){let s=i[n],r=$n[n],a=r.A,o=30*a+5,l=o*r.r2*.62+.25,c=1-s.sink,h=.0022*Math.sin(e*1.3+r.seed*40)+.0016*Math.sin(e*2.1+r.seed*91),u=960*a*(.06+.94*c),f=u*r.r2*1.05,d=r.y0+h-.19*s.sink,g=(u*(d-s.y)-s.F)/o-s.vy*3.4;s.vy+=g*t,s.y+=s.vy*t,s.wx+=((-f*(s.sx-r.t[0])-s.Mx)/l-s.wx*3.6)*t,s.wz+=((-f*(s.sz-r.t[1])-s.Mz)/l-s.wz*3.6)*t,s.sx=fe(s.sx+s.wx*t,-.55,.55),s.sz=fe(s.sz+s.wz*t,-.55,.55),s.vx+=(s.Hx/(o*1.6)-s.vx*1.2-s.dx*1.1)*t,s.vz+=(s.Hz/(o*1.6)-s.vz*1.2-s.dz*1.1)*t,s.dx=fe(s.dx+s.vx*t,-.1,.1),s.dz=fe(s.dz+s.vz*t,-.1,.1),s.F>1?s.load=Math.min(1,s.load+t*6):s.load=Math.max(0,s.load-t*3),s.F>4&&s.low<In+.006?s.sink=Math.min(1,s.sink+t/(.5+.34*Math.min(2.4,a))):s.sink=Math.max(0,s.sink-t/(s.load>.2?9:1.7)),s.F=s.Mx=s.Mz=s.Hx=s.Hz=0,s.low=9}}var eh=class{constructor(t,e=vf){this.sim=t,this.C=e,this.kM=e.m/3.4,this.kI=[e.I[0]/.085,e.I[1]/.115,e.I[2]/.05],this.kW=e.iw/.0013,this.kB=e.m*e.r/(3.4*.078),this.p=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.R=new Float64Array(9),this.wh=[0,1,2,3].map(n=>({lx:n%2?-e.tw:e.tw,lz:n<2?e.wb:-e.wb,front:n<2,e:0,om:0,ang:0,on:!1,t:-1,N:0,slip:0,sx:0,sy:0,x:0,y:0,z:0,f:-1,air:0})),this.steer=0,this.sin=0,this.thr=0,this.brk=0,this.hb=0,this.hint=-1,this.s=0,this.d=0,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.land=0,this.hit=0,this.speed=0,this.beta=0,this.rpm=0,this.off=0}place(t,e=0,n=0){let s=this.C,r=ge(t,e),a=Math.atan2(r.tx,r.tz);this.p=[r.x,s.h0,r.z],this.q=[0,Math.sin(a/2),0,Math.cos(a/2)],this.v=[r.tx*n,0,r.tz*n],this.w=[0,0,0];for(let l of this.wh)l.e=s.e0,l.om=n/s.r,l.on=!0,l.air=0;this.steer=0,this.hint=-1,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.off=0,this.land=0,this.hit=0,this.lastAir=0,this.sin=0,this.thr=0,this.rot();let o=ls(r.x,r.z);this.hint=o.i,this.s=o.s,this.d=o.d}rot(){let[t,e,n,s]=this.q,r=this.R;r[0]=1-2*(e*e+n*n),r[1]=2*(t*e-n*s),r[2]=2*(t*n+e*s),r[3]=2*(t*e+n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n-t*s),r[6]=2*(t*n-e*s),r[7]=2*(e*n+t*s),r[8]=1-2*(t*t+e*e)}step(t,e){let n=this.C,s=this.kM,r=this.kI,a=this.kW,o=this.kB,l=this.R,c=this.p,h=this.v,u=this.w,f=this.sim.fl,d=l[2],g=l[5],x=l[8],p=l[1],m=l[4],_=l[7],y=l[0],M=l[3],b=l[6],S=h[0]*d+h[1]*g+h[2]*x,v=h[0]*y+h[1]*M+h[2]*b,T=Math.hypot(h[0],h[2]);this.speed=T,this.vf=S;let L=1/Math.max(.2,Math.hypot(d,x)),A=(h[0]*d+h[2]*x)*L,C=(h[0]*x-h[2]*d)*L;this.beta=T>1.2?Math.atan2(C,Math.abs(A)):0;let I=fe(t.steer,-1,1),R=Math.abs(I)>Math.abs(this.sin)||I*this.sin<0?7.5:10;this.sin+=fe(I-this.sin,-R*e,R*e);let F=n.steer0+(n.steer1-n.steer0)*Ao(1.5,13,Math.abs(S)),V=S>1.5&&this.on>1?fe(this.beta*n.counter,-.42,.42)*Ao(1.5,4,S):0,k=fe(this.sin*F+V,-.66,.66);this.steer+=fe(k-this.steer,-9*e,9*e);let U=fe(t.throttle,0,1),z=fe(t.brake,0,1),O=!1;this.wet&&(U=z=0);let P=!!t.hold;P?(U=0,z=1):z>0&&U===0&&S<.6&&(O=!0),this.thr+=fe(U-this.thr,-9*e,6.5*e),this.brk=z,this.hb=t.hand?1:0;let H=0,Y=-n.m*cm,rt=0,N=0,J=0,nt=0,ot=0,ht=Math.cos(this.steer),St=Math.sin(this.steer),Qt=n.drag*Math.hypot(h[0],h[1],h[2]);H-=Qt*h[0],Y-=Qt*h[1],rt-=Qt*h[2];for(let at=0;at<4;at++){let j=this.wh[at],K=n.drop,et=l[0]*j.lx+l[1]*K+l[2]*j.lz,pt=l[3]*j.lx+l[4]*K+l[5]*j.lz,mt=l[6]*j.lx+l[7]*K+l[8]*j.lz,B=c[0]+et,Q=c[1]+pt,lt=c[2]+mt,dt=d,gt=g,vt=x;j.front&&(dt=d*ht+y*St,gt=g*ht+M*St,vt=x*ht+b*St);let Lt=-9,st=0,Gt=null,bt=null;for(let En=0;En<5;En++){let fn=Y1[En]*n.r,Ne=hm(B+dt*fn,lt+vt*fn,this.hint,f),Vs=Q+gt*fn-Math.sqrt(n.r*n.r-fn*fn),yi=Ne.h-Vs-(En===2?0:Ne.t===3?.013:.007);yi>Lt&&(Lt=yi,st=fn,bt=[Ne.nx,Ne.ny,Ne.nz,Ne.mu,Ne.rr,Ne.t,Ne.f,Ne.h])}let Mt=j.e,qt=fe(Lt/Math.max(.45,m),0,n.travel),Oe=Math.max(0,Lt/Math.max(.45,m)-n.travel);(Lt<=0||!bt||bt[7]<-5)&&(qt=0,Oe=0);let kn=Lt>n.r*1.75;kn&&(Oe=Math.min(Oe,.01)),j.e=qt;let wa=fe((qt-Mt)/e,-2.2,2.6),Tn=0;qt>0&&(Tn=Math.max(0,n.k*qt*(1+.9*(qt/n.travel)**2)+(wa<0?n.creb:n.c)*wa+n.bump*Math.min(Oe,.03))),j.N=Tn,j.x=B+p*qt,j.y=Q+m*qt,j.z=lt+_*qt;let Ch=j.on;if(j.on=Tn>0,j.f=-1,j.slip=0,Tn>0){ot++;let En=bt[0],fn=bt[1],Ne=bt[2],Vs=st/n.r;if(st!==0){let be=Vs*.42;En-=dt*be,fn-=gt*be,Ne-=vt*be;let le=1/Math.hypot(En,fn,Ne);En*=le,fn*=le,Ne*=le}Tn=Math.min(Tn,bt[5]===3?n.cap[1]:n.cap[0]);let yi=j.x+dt*st-p*n.r*.97-c[0],Gs=j.y+gt*st-m*n.r*.97-c[1],qi=j.z+vt*st-_*n.r*.97-c[2],Mr=h[0]+u[1]*qi-u[2]*Gs,Aa=h[1]+u[2]*yi-u[0]*qi,Xi=h[2]+u[0]*Gs-u[1]*yi,Yi=bt[6];Yi>=0&&(Mr-=f[Yi].vx,Xi-=f[Yi].vz);let Sr=dt*En+gt*fn+vt*Ne,Ki=dt-En*Sr,_s=gt-fn*Sr,ys=vt-Ne*Sr,Ra=1/Math.max(1e-6,Math.hypot(Ki,_s,ys));Ki*=Ra,_s*=Ra,ys*=Ra;let Ca=fn*ys-Ne*_s,w=Ne*Ki-En*ys,q=En*_s-fn*Ki,tt=Mr*Ki+Aa*_s+Xi*ys,Z=Mr*Ca+Aa*w+Xi*q,$=j.om*n.r-tt,xt=-Z,Ct=.5+.09*Math.abs(tt),yt=.42+.15*Math.abs(tt),Tt=$/Ct,kt=xt/yt,Ht=Math.hypot(Tt,kt)+1e-6,oe=Ht<1?1.5*Ht-.5*Ht*Ht*Ht:1-.24*(1-1/(1+(Ht-1)*.45)),Nt=bt[3]*n.mu,ne=Nt*Tn*oe/Ht,Ie=ne*Tt,Ee=ne*kt;Ie-=bt[4]*Tn*fe(tt*3,-1,1),bt[5]===2&&(Ee-=.1*Tn*fe(Z,-1,1)),j.fx=Ie,j.slip=Math.hypot($,xt),j.sx=$,j.sy=xt,j.t=bt[5],j.f=Yi,j.gx=j.x+dt*st-p*n.r,j.gy=bt[7],j.gz=j.z+vt*st-_*n.r;let Se=En*Tn+Ki*Ie+Ca*Ee,Ye=fn*Tn+_s*Ie+w*Ee,At=Ne*Tn+ys*Ie+q*Ee;if(H+=Se,Y+=Ye,rt+=At,N+=Gs*At-qi*Ye,J+=qi*Se-yi*At,nt+=yi*Ye-Gs*Se,kn){let be=Math.min(1,30*e);H-=n.m*S*d*be/e*.35,rt-=n.m*S*x*be/e*.35,this.hit=Math.max(this.hit,Math.abs(S)*.2)}if(Yi>=0){let be=f[Yi],le=$n[Yi],Zi=j.gx-le.x-be.dx,dn=j.gz-le.z-be.dz;be.F+=Ye,be.Mx+=Ye*Zi,be.Mz+=Ye*dn,be.Hx-=Se,be.Hz-=At,be.low=Math.min(be.low,bt[7])}!Ch&&j.air>.16&&(this.land=Math.max(this.land,fe(-h[1]*.4,.1,1))),j.air=0}else j.air+=e,j.fx=0,j.t=-1}let ut=this.wh,_t=new Float64Array(4),Ot=0;for(let at of ut)Ot+=at.om;Ot*=.25,this.rpm=Math.abs(Ot)*n.r;for(let at=0;at<4;at++){let j=ut[at],K=(j.front?n.split:1-n.split)*.5,et=j.om*n.r,pt=0;if(O)pt=-n.fmax*.55*z*K*n.r*fe(1+et/4.5,0,1);else if(this.thr>0){let Q=1-Ao(2.6+.1*Math.max(0,S),6.2+.1*Math.max(0,S),et-Math.max(0,S));pt=n.fmax*this.thr*K*n.r*fe(1-et/n.vmax,-.3,1)*Q}pt-=(22e-5*j.om+(this.thr===0&&!O?9e-4*fe(j.om,-40,40):0))*a,pt+=(ut[at^1].om-j.om)*.0016*a;let mt=j.om+(pt-j.fx*n.r)/n.iw*e;_t[at]=pt;let B=0;if(z>0&&!O&&(B=z*(j.front?.62:.48)),this.hb&&!j.front&&(B=Math.max(B,1.1)),P&&(B=1.3),this.wet&&(B=.02),B>0){let Q=B*o/n.iw*e;mt=Math.abs(mt)<=Q?0:mt-Math.sign(mt)*Q}j.dom=(mt-j.om)/e,j.om=fe(mt,-140,320),j.ang=(j.ang+j.om*e)%6.283185307}if(ot===0){let at=0;for(let j of ut)at+=j.dom*n.iw;at=fe(-at*1.5,-.9*r[0],.9*r[0]),N+=y*at,J+=M*at,nt+=b*at,this.airT+=e}else this.airT>.15&&!this.wet&&(this.lastAir=this.airT),this.airT=0;if(ot<3&&!this.wet&&m>.25){let at=-M,j=g-fe(h[1]/Math.max(3,T),-.35,.35)*.55,K=ot===0?1:.8,et=fe(at*62*n.I[2],-3,3)*K,pt=fe(j*30*n.I[0],-2.4,2.4)*(ot===0?1:.3),mt=u[0]*d+u[1]*g+u[2]*x,B=u[0]*y+u[1]*M+u[2]*b,Q=mt*.46*K*r[2],lt=B*.42*(ot===0?1:.35)*r[0];N+=d*(-et-Q)+y*(pt-lt),J+=g*(-et-Q)+M*(pt-lt)-(ot===0?u[1]*.16*r[1]:0),nt+=x*(-et-Q)+b*(pt-lt)}let zt=0;for(let at of n.body){let j=l[0]*at[0]+l[1]*at[1]+l[2]*at[2],K=l[3]*at[0]+l[4]*at[1]+l[5]*at[2],et=l[6]*at[0]+l[7]*at[1]+l[8]*at[2],pt=c[1]+K;if(pt>.75)continue;let mt=hm(c[0]+j,c[2]+et,this.hint,f),B=mt.h-pt;if(B<=0)continue;let Q=h[0]+u[1]*et-u[2]*K,lt=h[1]+u[2]*j-u[0]*et,dt=h[2]+u[0]*K-u[1]*j,gt,vt,Lt;if(B>.075&&(mt.t===3||mt.t<2)){let st=Math.hypot(Q,dt)+1e-4,Gt=Math.min(260,900*B+24*st)*s;gt=-Q/st*Gt,Lt=-dt/st*Gt,vt=0,this.hit=Math.max(this.hit,st*.22)}else{let st=Q*mt.nx+lt*mt.ny+dt*mt.nz,Gt=fe(2e3*B-40*st,0,mt.t===3?70:170)*s,bt=Math.hypot(Q,dt)+.05,Mt=(mt.t===2?.45:.16)*Gt;gt=mt.nx*Gt-Q/bt*Mt,vt=mt.ny*Gt,Lt=mt.nz*Gt-dt/bt*Mt,Gt>25*s&&(this.hit=Math.max(this.hit,Gt/(260*s)))}if(zt++,H+=gt,Y+=vt,rt+=Lt,N+=K*Lt-et*vt,J+=et*gt-j*Lt,nt+=j*vt-K*gt,mt.f>=0){let st=f[mt.f],Gt=$n[mt.f];st.F+=vt,st.Mx+=vt*(c[0]+j-Gt.x),st.Mz+=vt*(c[2]+et-Gt.z),st.Hx-=gt,st.Hz-=Lt,st.low=Math.min(st.low,mt.h)}}if(this.on=ot,this.rub=zt,!this.wet&&c[1]<In+.012&&ri(c[0],c[2])&&(this.wet=!0,this.wetT=0,this.sim.event("splash",this)),this.wet){this.wetT+=e;let at=In-.02-.42*Ao(.9,2.8,this.wetT),j=at-c[1];Y+=n.m*cm+(fe(j*420,-50,75)-h[1]*16)*s,H-=h[0]*9*s,rt-=h[2]*9*s;let K=.55*Ao(.3,1.6,this.wetT)*r[0];N+=y*K*.3,nt+=b*K*.3,N-=u[0]*.16*r[0],J-=u[1]*.1*r[1],nt-=u[2]*.16*r[0],N+=-_*.22*r[0],nt+=p*.22*r[0]}let Dt=ot>1?1:.15;J-=u[1]*.055*r[1]*Dt*(1+.1*T);let Pt=u[0]*d+u[1]*g+u[2]*x,Zt=u[0]*y+u[1]*M+u[2]*b,$t=.03*r[2],Fe=.05*r[0]*Dt;N-=d*Pt*$t+y*Zt*Fe,J-=g*Pt*$t+M*Zt*Fe,nt-=x*Pt*$t+b*Zt*Fe,h[0]+=H/n.m*e,h[1]+=Y/n.m*e,h[2]+=rt/n.m*e,c[0]+=h[0]*e,c[1]+=h[1]*e,c[2]+=h[2]*e;let he=n.I,Ze=N*y+J*M+nt*b,Wt=N*p+J*m+nt*_,re=N*d+J*g+nt*x,G=u[0]*y+u[1]*M+u[2]*b,ue=u[0]*p+u[1]*m+u[2]*_,jt=u[0]*d+u[1]*g+u[2]*x;Ze-=ue*jt*(he[2]-he[1]),Wt-=jt*G*(he[0]-he[2]),re-=G*ue*(he[1]-he[0]),G=fe(G+Ze/he[0]*e,-16,16),ue=fe(ue+Wt/he[1]*e,-12,12),jt=fe(jt+re/he[2]*e,-18,18),u[0]=y*G+p*ue+d*jt,u[1]=M*G+m*ue+g*jt,u[2]=b*G+_*ue+x*jt;let Ft=this.q,ft=u[0]*e*.5,xe=u[1]*e*.5,Rt=u[2]*e*.5,Bt=Ft[0],D=Ft[1],E=Ft[2],X=Ft[3];Ft[0]=Bt+ft*X+xe*E-Rt*D,Ft[1]=D+xe*X+Rt*Bt-ft*E,Ft[2]=E+Rt*X+ft*D-xe*Bt,Ft[3]=X-ft*Bt-xe*D-Rt*E;let ct=1/Math.hypot(Ft[0],Ft[1],Ft[2],Ft[3]);Ft[0]*=ct,Ft[1]*=ct,Ft[2]*=ct,Ft[3]*=ct,this.rot();let it=ls(c[0],c[2],this.hint);this.hint=it.i,this.s=it.s,this.d=it.d,this.land*=1-5*e,this.hit*=1-6*e,this.flip=this.R[4]<.3&&!this.wet?this.flip+e:0,this.off=Math.abs(this.d)>4.6+4.5?this.off+e:0}},nh=class{constructor(t=vf){this.fl=um(),this.car=new eh(this,t),this.t=0,this.acc=0,this.ev=[],this.reset()}setCar(t){this.car=new eh(this,t),this.reset()}event(t,e){this.ev.push({k:t,t:this.t,s:this.car?this.car.s:0,d:this.car?this.car.d:0,why:this.why,x:e&&e.p?e.p[0]:0,z:e&&e.p?e.p[2]:0,v:e?e.speed:0})}reset(){this.fl=um(),this.car.place(mn-3.2,0),this.lap=0,this.lapT=0,this.total=0,this.best=null,this.last=null,this.prog=-3.2,this.run=!1,this.pen=0,this.falls=0,this.maxV=0,this.jump=0,this.prevS=this.car.s,this.far=0}respawn(t,e=0){Ce(t,ye.s0)>-1.5&&Ce(t,ye.s1)<1.5&&(t=Qc,e=0),this.car.place(t,e);let n=Ce(t,this.prevS);this.prog+=n,this.prevS=this.car.s}tick(t){let e=this.car,n=hr;if(this.t+=n,this.pen>0){this.pen-=n,e.wet&&e.step({steer:0,throttle:0,brake:0},n),this.pen<=0&&(this.respawn(Qc,0),this.event("back",e)),fm(this.fl,n,this.t),this.run&&(this.lapT+=n,this.total+=n);return}e.step(this.run?t:{steer:t.steer,throttle:0,brake:0,hold:1},n),fm(this.fl,n,this.t),e.wet&&(this.pen=3,this.falls++,this.event("fall",e)),this.run&&(this.lapT+=n,this.total+=n),this.maxV=Math.max(this.maxV,e.speed);let s=Ce(e.s,this.prevS);Math.abs(s)<6&&(this.prog+=s),this.prevS=e.s;let r=Math.floor(this.prog/un)+1;r>this.lap&&this.prog>=0&&(this.lap>0?(this.last=this.lapT,(!this.best||this.last<this.best)&&(this.best=this.last),this.event("lap",e)):this.event("go",e),this.lap=r,this.lapT=this.lap===1?this.total:0,this.lap>1&&(this.lapT=0)),(e.flip>.95||e.off>2.2||e.p[1]<-3)&&(this.why=e.flip>.95?"ters":e.off>2.2?"dis":"alt",this.respawn(e.s,0),this.event("back",e)),e.lastAir&&(this.jump=e.lastAir,this.event("air",e),this.ev[this.ev.length-1].a=e.lastAir,e.lastAir=0)}update(t,e){this.acc+=Math.min(t,.1);let n=0;for(;this.acc>=hr&&n<40;)this.tick(e),this.acc-=hr,n++;return n}};function xf(i={}){let t=i.skill??1,e=i.look??.52;return n=>{let s=Math.max(2,n.speed),r=1.6+s*e,a=n.s,o=0,l=Ce(a+r,Ge.s);l>-16&&l<3&&(o=Ge.d);let c=Ce(a+r,rn.s);c>-14&&c<1&&(o=rn.d);let h=Ce(a,ye.s0),u=Ce(a,ye.s1),f=r,d=99;i.serit!=null?h>-48&&u<1&&(o=i.serit,d=(i.vkirik??11)+4*fe((-h-10)/20,0,1)):h>-18&&u<0&&(f=h>-3?1.1+s*.22:r,o=Z1(a+f,n.C.tw));let g=ge(a+f,o),x=g.x-n.p[0],p=g.z-n.p[2],m=n.R,_=x*m[0]+p*m[6],y=x*m[2]+p*m[8],M=Math.atan2(_,y),b=30;for(let v=2;v<34;v+=2){let T=ge(a+v),L=ls(T.x,T.z).i,A=Math.abs(Sn.K[L])+1e-4;b=Math.min(b,Math.sqrt(3.5*t/A+2*2.6*t*Math.max(0,v-2)))}b=Math.min(b,d);let S=b-n.speed;return{steer:fe(M*2.6-n.w[1]*.1,-1,1),throttle:S>0?fe(.35+S*.5,0,1):0,brake:S<-1.2?fe(-S*.25,0,1):0}}}var mf={};function K1(i=vf.tw){let t=Math.round(i*1e3);if(mf[t])return mf[t];let e=.25,n=.1,s=ye.s0-2,r=Math.ceil((Ce(ye.s1,ye.s0)+4)/e),a=69,o=[],l=[],c=d=>(d-34)*n;for(let d=0;d<r;d++){let g=new Float64Array(a);for(let x=0;x<a;x++){let p=0;for(let m of[-i-.038,-i+.022,i-.022,i+.038]){let _=ge(s+d*e,c(x)+m);ri(_.x,_.z)&&sa(_.x,_.z)<0&&p++}g[x]=p*p*.5+Math.abs(c(x))*.01}o.push(g)}let h=o[r-1].slice();for(let d=r-2;d>=0;d--){let g=new Float64Array(a),x=new Int16Array(a);for(let p=0;p<a;p++){let m=1e9,_=p;for(let y=-1;y<=1;y++){let M=p+y;if(M<0||M>=a)continue;let b=h[M]+Math.abs(y)*.22;b<m&&(m=b,_=M)}g[p]=o[d][p]+m,x[p]=_}l[d]=x,h=g}let u=0;for(let d=0;d<a;d++)h[d]<h[u]&&(u=d);let f=[c(u)];for(let d=0;d<r-1;d++)u=l[d][u],f.push(c(u));return mf[t]={s0:s,ds:e,d:f}}function Z1(i,t){let e=K1(t),n=fe(Ce(i,e.s0)/e.ds,0,e.d.length-1.001),s=Math.floor(n);return e.d[s]+(e.d[s+1]-e.d[s])*(n-s)}var Fs=[[-6,[.8,.85,.93]],[0,[.86,.89,.94]],[8,[.76,.83,.95]],[20,[.54,.69,.93]],[35,[.35,.54,.87]],[60,[.2,.37,.72]],[90,[.145,.285,.61]]],Mf=i=>{let t=String(+(+i).toFixed(5));return/[.e]/.test(t)?t:t+"."},oa=i=>`vec3(${i.map(Mf).join(",")})`,pm=265*Math.PI/180,_f=10*Math.PI/180,yf=new W(Math.sin(pm)*Math.cos(_f),Math.sin(_f),-Math.cos(pm)*Math.cos(_f));function J1(i){let t=0;for(;t<Fs.length-2&&i>Fs[t+1][0];)t++;let[e,n]=Fs[t],[s,r]=Fs[t+1],a=Math.min(1,Math.max(0,(i-e)/(s-e)));return n.map((o,l)=>o+(r[l]-o)*a)}var ur=(()=>{let i=[.17,.235,.345],t=[.2,.235,.31],e=[];for(let r of[[0,1],[1,0],[0,-1]]){let a=[0,0,0],o=0;for(let l=0;l<60;l++)for(let c=0;c<40;c++){let h=(l+.5)/30-1,u=(c+.5)/40*6.283,f=Math.sqrt(1-h*h),d=h*r[1]+Math.cos(u)*f*r[0];if(d<=0)continue;let g=Math.asin(h)*57.2958,x=h<0?i:g<17?t:J1(g);for(let p=0;p<3;p++)a[p]+=x[p]*d;o+=d}e.push(a.map(l=>l/o))}let n=[1.3,1.165,1.07],s=[1.2,1.1,1.04];return[e[0].map((r,a)=>r*n[a]),e[1].map((r,a)=>r*n[a]),e[2].map((r,a)=>r*s[a])]})(),He=`
#ifndef BUZ_ORTAK
#define BUZ_ORTAK
const vec3 SUN = ${oa([yf.x,yf.y,yf.z])};
vec3 skyCol(vec3 d){
  float e = degrees(asin(clamp(d.y, -1., 1.))); vec3 c = ${oa(Fs[0][1])};
  ${Fs.slice(1).map(([i,t],e)=>`c = mix(c, ${oa(t)}, clamp((e-(${Mf(Fs[e][0])}))/${Mf(i-Fs[e][0])}, 0., 1.));`).join(`
  `)}
  float s = max(dot(d, SUN), 0.); c += vec3(.34,.20,.07)*pow(s, 9.)*.55 + vec3(.5,.36,.2)*pow(s, 60.)*.35;
  return c;
}
const vec3 AMB_UP = ${oa(ur[0])}, AMB_SD = ${oa(ur[1])}, AMB_DN = ${oa(ur[2])};
vec3 amb(vec3 n){ vec3 c = n.y > 0. ? mix(AMB_SD, AMB_UP, n.y*(.55+.45*n.y)) : mix(AMB_SD, AMB_DN, -n.y); return c + vec3(.045,.028,.012)*max(n.x, 0.); }
vec3 haze(vec3 c, float d){ float k = 1.-exp(-d/7800.); return mix(c, vec3(.52,.64,.86), k); }
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
#endif
`;var Fi={total:1,got:0,cb:null},ih=null;function mm(i){Fi.got+=i,Fi.cb&&Fi.cb(Math.min(1,Fi.got/Fi.total),Fi.got)}var $1=typeof window<"u"&&window.BUZ_V?"?v="+window.BUZ_V:"";async function Sf(i){let t=await fetch(i+$1);if(!t.ok)throw new Error(i+" "+t.status);if(!t.body){let o=new Uint8Array(await t.arrayBuffer());return mm(o.length),o}let e=t.body.getReader(),n=[],s=0;for(;;){let{done:o,value:l}=await e.read();if(o)break;n.push(l),s+=l.length,mm(l.length)}let r=new Uint8Array(s),a=0;for(let o of n)r.set(o,a),a+=o.length;return r}async function gm(){let i=JSON.parse(new TextDecoder().decode(await Sf("veri.json")));ih={};for(let t of i)ih[t.n]=t}function vm(i){let t=atob(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return n}async function sh(i){let t=ih&&ih[i];if(!t)return Sf(i);let e=vm(t.d);return t.d=null,t.z&&(e=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())),e}async function fr(i,t){let e=await sh(i);return new t(e.buffer,e.byteOffset,e.byteLength/t.BYTES_PER_ELEMENT)}async function bf(i){return sh(i)}async function xm(i){let t=JSON.parse(new TextDecoder().decode(await Sf(i)));return vm(t.d)}async function _m(i){return JSON.parse(new TextDecoder().decode(await sh(i)))}async function Bs(i,t={}){let e=await sh(i),n=i.endsWith(".png")?"image/png":i.endsWith(".webp")?"image/webp":"image/jpeg",s=new Blob([e],{type:n}),r;try{r=await createImageBitmap(s,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{r=await createImageBitmap(s)}let a=new vn(r);return a.flipY=!1,a.wrapS=t.clampS?zn:Ei,a.wrapT=t.clamp?zn:Ei,a.generateMipmaps=t.mip!==!1,a.minFilter=t.mip===!1?Le:yn,a.magFilter=Le,a.anisotropy=t.aniso??8,a.colorSpace=si,a.needsUpdate=!0,a}function Tf(i,t,e,n,s,r={}){let a=new ni(i,t,e,n,s);return a.minFilter=r.near?Pe:Le,a.magFilter=r.near?Pe:Le,a.generateMipmaps=!1,a.wrapS=a.wrapT=zn,a.colorSpace=si,a.needsUpdate=!0,a}var Ve={C:[-80,10],ny:null,sd:null,shore:null};function ym(i,t,e){Ve.ny=i,Ve.sd=t,Ve.shore=e;let n=e.length/2;Ve.n=n;let s=new Map;for(let r=0;r<n;r++){let a=e[r*2]/50,o=e[r*2+1]/50;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=(Math.floor(a/16)+l)*4096+Math.floor(o/16)+c;s.has(h)||s.set(h,[]),s.get(h).push(r)}}Ve.g=s}function Mm(i,t){let n=(i-Ve.C[0])/4+199.5,s=(t-Ve.C[1])/4+199.5,r=Math.max(0,Math.min(398,Math.floor(n))),a=Math.max(0,Math.min(398,Math.floor(s))),o=Math.min(1,Math.max(0,n-r)),l=Math.min(1,Math.max(0,s-a)),c=Ve.ny,h=a*400+r;return((c[h]*(1-o)+c[h+1]*o)*(1-l)+(c[h+400]*(1-o)+c[h+400+1]*o)*l)/65535*740-40}function Sm(i,t){let n=(i-Ve.C[0])/4+199.5,s=(t-Ve.C[1])/4+199.5;if(n<0||s<0||n>400-1.01||s>400-1.01)return 60;let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a,c=Ve.sd,h=a*400+r;return((c[h]*(1-o)+c[h+1]*o)*(1-l)+(c[h+400]*(1-o)+c[h+400+1]*o)*l)/2}function xi(i,t){let e=Sm(i,t);if(Math.abs(e)>7)return e;let n=Ve.g.get(Math.floor(i/16)*4096+Math.floor(t/16));if(!n)return e;let s=Ve.shore,r=Ve.n,a=1e18,o=1;for(let c of n){let h=(c+1)%r,u=s[c*2]/50,f=s[c*2+1]/50,d=s[h*2]/50-u,g=s[h*2+1]/50-f,x=((i-u)*d+(t-f)*g)/(d*d+g*g+1e-9);x=x<0?0:x>1?1:x;let p=i-u-x*d,m=t-f-x*g,_=p*p+m*m;_<a&&(a=_,o=d*m-g*p)}let l=Math.sqrt(a);return(o>0?-1:1)*l*Ve.sgn}Ve.sgn=1;function bm(){Ve.sgn=1;let i=Ve.shore;for(let t=0;t<Ve.n;t+=7)for(let[e,n]of[[2.5,0],[-2.5,0],[0,2.5],[0,-2.5]]){let s=i[t*2]/50+e,r=i[t*2+1]/50+n,a=Sm(s,r);if(!(Math.abs(a)<1.2||Math.abs(a)>5)){Math.sign(xi(s,r))!==Math.sign(a)&&(Ve.sgn=-1);return}}}var Bi={x0:-210,z0:-150,w:224,h:256,nx:448,nz:512,a:null};function dr(i,t){let e=Bi,n=(i-e.x0)/e.w*e.nx-.5,s=(t-e.z0)/e.h*e.nz-.5;if(n<0||s<0||n>e.nx-1.01||s>e.nz-1.01)return j1;let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a,c=e.a,h=(a*e.nx+r)*4,u=e.nx*4;for(let g=0;g<2;g++)la[g]=((c[h+g]*(1-o)+c[h+4+g]*o)*(1-l)+(c[h+u+g]*(1-o)+c[h+u+4+g]*o)*l)/255;let f=(la[0]-.4)/.22,d=(la[1]-.4)/.2;return la[0]=f<0?0:f>1?1:f*f*(3-2*f),la[1]=d<0?0:d>1?1:d*d*(3-2*d),la}var la=[0,0],j1=[.5,0];var{fbm:Ro,noise:Tm,hash:Ef,smooth:ca,clamp:_E,rng:Rf}=bn,Cf=0,an=1,Oi={value:0},Co={type:Mn,msaa:4},ha=i=>(i.layers.enable(an),i),rh=57.29578;function Rm(){let i=new ce({side:_n,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }",fragmentShader:He+"varying vec3 vD; void main(){ vec3 d = normalize(vD); d.y = max(d.y, -.02); gl_FragColor = vec4(skyCol(d), 1.); }"}),t=ha(new ie(new oo(100,48,32),i));return t.frustumCulled=!1,t.renderOrder=-10,t}function Cm(i,t,e,n,s,r=1){let{nc:a,nr:o,C:l}=e,c=[],h=[];for(let S=0;S<=a;S+=r)c.push(S);for(let S=0;S<o;S+=r)h.push(S);h[h.length-1]!==o-1&&h.push(o-1);let u=c.length,f=h.length,d=new Float32Array(u*f*3),g=new Float32Array(u*f*2),x=new Uint32Array((u-1)*(f-1)*6),p=0,m=0,_=0;for(let S of c)for(let v of h){let T=S%a*o+v,L=Math.exp(i[T]/65535*(Math.log(7300)-Math.log(300))+Math.log(300)),A=t[T]/65535*1960-260,C=S/a*2*Math.PI;d[p++]=l[0]+Math.sin(C)*L,d[p++]=A,d[p++]=l[1]-Math.cos(C)*L,g[m++]=.5+S/a,g[m++]=(37-Math.atan2(A-1,L)*rh)/40}for(let S=0;S<u-1;S++)for(let v=0;v<f-1;v++){let T=S*f+v,L=T+f;x[_++]=T,x[_++]=T+1,x[_++]=L,x[_++]=L,x[_++]=T+1,x[_++]=L+1}let y=new Ae;y.setAttribute("position",new Kt(d,3)),y.setAttribute("uv",new Kt(g,2)),y.setIndex(new Kt(x,1));let M=new ce({side:De,transparent:!0,uniforms:{t:{value:n},tSD:{value:s},C:{value:new W(l[0],1,l[1])}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:He+`uniform sampler2D t, tSD; uniform vec3 C; varying vec3 vP;
    void main(){ vec3 d = vP-C; vec2 su = (vP.xz-C.xz)/1600.+.5; if (su.x > 0. && su.y > 0. && su.x < 1. && su.y < 1. && texture2D(tSD, su).r < .492) discard; float r = length(d.xz); vec2 uv = vec2(.5+atan(d.x, -d.z)/6.2831853, (37.-degrees(atan(d.y, r)))/40.);
      vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= floor(dx.x+.5); dy.x -= floor(dy.x+.5); vec4 c = textureGrad(t, uv, dx, dy); if (c.a < .03) discard;
      vec3 q = c.rgb*c.rgb*2.4*vec3(1.15,1.09,1.03); float lm = max(q.r, max(q.g, q.b)); q *= .62+.38*smoothstep(.02, .30, lm); q = haze(q, r); q = mix(q, vec3(.50,.62,.84), .16*exp(-max(d.y, 0.)/60.)*smoothstep(500., 2600., r)); gl_FragColor = vec4(q, c.a); }`}),b=ha(new ie(y,M));return b.frustumCulled=!1,b}var Im=`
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
}`;function Pm(i,t={}){return new ce({side:t.side??Li,uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"attribute vec2 aux; varying vec3 vP; varying vec3 vN; centroid varying vec2 vA; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vA = aux; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:He+Im+"void main(){ float d = length(vP-cameraPosition); vec4 c = ground(vP, normalize(vN), vA.x, vA.y, d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"})}function Af(i,t,e){let n=new Ae;return n.setAttribute("position",new Kt(i,3)),n.setAttribute("aux",new Kt(e,2)),n.setIndex(new Kt(t,1)),n.computeVertexNormals(),n}function ah(i,t,e){if(e<-1.5)return-.6;let n=ra(i,t)-(e<-.9?.05:0);if(e<5)return n;let s=Mm(i,t)+.55*(Ro(i*.23,t*.23,3)-.5)*ca(5,14,e),r=ca(5,17,e);return n*(1-r)+Math.max(s,.9)*r}var Em=(i,t,e)=>ca(4,11,e)*(.55+.45*Ro(i*.05,t*.05,2));function Lm(i,t,e=!1){let n=new ln,s=t.C,r=Pm(i),a=e?360:720,o=e?96:150,l=C=>{let I=(C*rh%360+360)%360*2,R=Math.floor(I)%720,F=I-Math.floor(I);return t.rn[R]*(1-F)+t.rn[(R+1)%720]*F+10},c=new Float32Array((a+1)*o*3),h=new Float32Array((a+1)*o*2),u=[],f=new Uint8Array((a+1)*o);for(let C=0;C<=a;C++){let I=C%a/a*2*Math.PI,R=l(I),F=Math.sin(I),V=-Math.cos(I);for(let k=0;k<o;k++){let U=50*Math.pow(R/50,k/(o-1)),z=s[0]+F*U,O=s[1]+V*U,P=xi(z,O),H=C*o+k;c[H*3]=z,c[H*3+1]=ah(z,O,P)-(P<22?.55:0),c[H*3+2]=O;let Y=Em(z,O,P);h[H*2]=1-.52*Y,h[H*2+1]=Y,f[H]=P>7?1:0}}for(let C=0;C<a;C++)for(let I=0;I<o-1;I++){let R=C*o+I,F=R+o;(f[R]||f[R+1]||f[F]||f[F+1])&&u.push(R,F,R+1,F,F+1,R+1)}n.add(ha(new ie(Af(c,new Uint32Array(u),h),r)));let d=Ve.shore,g=Ve.n,x=[],p=0,m=(C,I)=>{let R=ls(C,I);return Math.hypot(C-Sn.X[R.i],I-Sn.Z[R.i])},_=[];for(let C=0;C<g;C++)_.push([d[C*2]/50,d[C*2+1]/50]);for(let C=0;C<g;C++){let I=_[C],R=_[(C+1)%g],F=Math.hypot(R[0]-I[0],R[1]-I[1]),V=m(I[0],I[1])<45?e?.55:.32:e?5:3.4;if(V>F)p+=F,p>=V&&(x.push(I),p=0);else for(let k=0;k<1;k+=V/F)x.push([I[0]+(R[0]-I[0])*k,I[1]+(R[1]-I[1])*k])}let y=x.length,M=[-1.5,-1.1,-.8,-.5,-.25,0,.25,.5,.8,1.15,1.5,1.9,2.4,3,3.7,4.5,5.5,6.8,8.4,10.5,13,16.5,21],b=M.length,S=new Float32Array((y+1)*b*3),v=new Float32Array((y+1)*b*2),T=[],L=x.map((C,I)=>{let R=0,F=0;for(let k of[3,9]){let U=x[(I+y-k)%y],z=x[(I+k)%y];R+=z[1]-U[1],F+=-(z[0]-U[0])}let V=Math.hypot(R,F);return[R/V,F/V]});{let C=L[0],I=x[0];if(xi(I[0]+C[0]*3,I[1]+C[1]*3)<0)for(let R of L)R[0]=-R[0],R[1]=-R[1]}for(let C=0;C<=y;C++){let I=x[C%y],R=L[C%y];for(let F=0;F<b;F++){let V=M[F],k=I[0]+R[0]*V,U=I[1]+R[1]*V,z=xi(k,U),O=C*b+F;S[O*3]=k,S[O*3+1]=ah(k,U,z)+(F===0?-.3:0),S[O*3+2]=U;let P=Em(k,U,z);v[O*2]=1-.46*P,v[O*2+1]=P*.8}}for(let C=0;C<y;C++)for(let I=0;I<b-1;I++){let R=C*b+I,F=R+b;T.push(R,R+1,F,F,R+1,F+1)}let A=Af(S,new Uint32Array(T),v);if(A.attributes.normal.array[1]<0){let C=A.index.array;for(let I=0;I<C.length;I+=3){let R=C[I];C[I]=C[I+1],C[I+1]=R}A.computeVertexNormals()}return n.add(ha(new ie(A,r))),n.userData.mat=r,n}function wf(i,t=4,e=.5){let n=new ro(1,t*3),s=n.attributes.position,r=Rf(i),a=[];for(let h=0;h<9;h++){let u=r()*6.283,f=r()*1.7-.8,d=Math.sqrt(Math.max(0,1-f*f));a.push([Math.cos(u)*d,f,Math.sin(u)*d,.52+.34*r()])}let o=.8+r()*.5,l=.62+r()*.35,c=.75+r()*.5;for(let h=0;h<s.count;h++){let u=s.getX(h),f=s.getY(h),d=s.getZ(h),g=1;for(let m of a){let _=u*m[0]+f*m[1]+d*m[2];_>m[3]&&(g=Math.min(g,1+(m[3]/_-1)*(e+.45)))}let x=Ro(u*1.7+i,d*1.7+f*2.1,3)-.5,p=Ro(u*6+f*5+i,d*6-f*4,3)-.5;g*=1+x*.3+p*.085,s.setXYZ(h,u*g*o,f*g*l,d*g*c)}return n.deleteAttribute("uv"),n.computeVertexNormals(),n}function Dm(i,t=!1){let e=new ln,n=[1,2,3,4,5].map(y=>wf(y*13,t?3:4,y%2?.5:.35)),s=n.map(()=>[]),r=Rf(5),a=[],o=t?[1,2,3,4,5].map(y=>wf(y*13,2,y%2?.5:.35)):null,l=t?[1,2,3,4,5].map(y=>wf(y*13,1,y%2?.5:.35)):null,c=n.map(()=>[]),h=n.map(()=>[]),u=new ce({uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"varying vec3 vP; varying vec3 vN; centroid varying vec2 vA; varying float vH; void main(){ vec4 w = modelMatrix*instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*normal); vec3 c = (instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vH = w.y; vA = vec2(1., 0.); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:He+Im+"varying float vH; void main(){ float d = length(vP-cameraPosition); vec3 n = normalize(vN); float ao = mix(.62, 1., smoothstep(-.1, .9, vH))*(.72+.28*smoothstep(-.7, .6, n.y)); vec4 c = ground(vP, normalize(n+vec3(0., .10, 0.)), ao, 0., d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"}),f=(y,M,b,S=.3,v=null)=>{let T=xi(y,M),L=v??Math.max(0,ah(y,M,T));(!t||b>=1.5?s:b>=.6?c:h)[Math.floor(r()*5)].push([y,L+b*(.35-S),M,b,r()*6.283,(r()-.5)*.35]),b>.3&&a.push([y,M,b*.86])},d=Ve.shore,g=Ve.n;for(let y=0;y<g;y++){let M=d[y*2]/50,b=d[y*2+1]/50;if(Math.abs(M+150)>60||Math.abs(b)>190){r()<.1&&f(M+(r()-.5)*6,b+(r()-.5)*6,.6+2.2*r()**2);continue}let S=Ro(b*.045,3.7,2);if(r()<.12+.75*ca(.48,.66,S)){let v=1+Math.floor(r()*3*ca(.45,.7,S));for(let T=0;T<v;T++){let L=r()*6.283,A=r()*2.6,C=M+Math.cos(L)*A-1.2,I=b+Math.sin(L)*A;xi(C,I)>-.6&&f(C,I,.16+1.25*r()**3.2,.22)}}}for(let[y,M,b,S]of[[-147,57,6.4,1.2],[-152,66,7.8,3.2],[-146.5,71,5.2,1],[-143.6,63.5,3.6,.5],[-155,53,5.6,2.6],[-150,79,5.4,1.6],[-160,61,8.6,5.4],[-142.5,76,2.6,.3],[-145,50.5,2.7,.4],[-158,74,7.2,4.6]])f(y,M,b,.22,S);let x=new pe,p=new gn,m=new ei,_=(y,M,b=!0)=>M.forEach((S,v)=>{if(!S.length)return;let T=new As(y[v],u,S.length);S.forEach((L,A)=>{m.set(L[5],L[4],L[5]*.7),p.setFromEuler(m),x.compose(new W(L[0],L[1],L[2]),p,new W(L[3],L[3],L[3])),T.setMatrixAt(A,x)}),T.frustumCulled=!1,e.add(b?ha(T):T)});return _(n,s),t&&(_(o,c),_(l,h,!1)),e.userData.circ=a,e}function tM(i,t=21){let e=Rf(i),n=()=>{let h=0;for(let u=0;u<6;u++)h+=e();return(h-3)*1.41},s=(h,u)=>h+(u-h)*e(),r=[],a=t*s(.118,.15),o=t*s(.035,.08),l=o,c=s(0,6.28);for(;l<t*.985;){let h=(l-o)/(t-o),u=h<.75?6:h<.92?5:4,f=a*(1-h)**.8*(.9+.1*Math.sin(h*21+i))*Math.min(1,.72+h*2.2)+.16;for(let d=0;d<u;d++)r.push([l+n()*.05,c+d*6.283/u+n()*.16,f*s(.74,1.14),-24+20*h+58*Math.max(0,h-.62)**1.15/.33+n()*5,n()*9,Math.floor(e()*3),h]);if(h<.9)for(let d=0;d<3;d++)r.push([l+s(.1,.3),s(0,6.28),f*s(.42,.72),-16+20*h+n()*8,n()*12,Math.floor(e()*3),h]);c+=.55+s(0,.5),l+=(.5-.24*h)*s(.85,1.15)*Math.sqrt(t/21)}return{B:r,H:t}}function wm(i,t=!1){let{B:e,H:n}=tM(i),s=[],r=[],a=[],o=[],l=(f,d,g,x,p,m,_,y,M,b)=>{let S=s.length/3;s.push(...f,...d,...g,...x),r.push(p,m,_,m,_,y,p,y),a.push(M,b,b,M),o.push(S,S+1,S+2,S,S+2,S+3)};for(let[f,d,g,x,p,m,_]of e){let y=x/rh,M=p/rh,b=[Math.cos(d)*Math.cos(y),Math.sin(y),Math.sin(d)*Math.cos(y)],S=[-Math.sin(d),0,Math.cos(d)],v=[S[1]*b[2]-S[2]*b[1],S[2]*b[0]-S[0]*b[2],S[0]*b[1]-S[1]*b[0]],T=v[1]<0?-1:1,L=S.map((H,Y)=>H*Math.cos(M)+v[Y]*T*Math.sin(M)),A=v.map((H,Y)=>H*T*Math.cos(M)-S[Y]*Math.sin(M)),C=(H,Y,rt)=>[0,1,2].map(N=>(N===1?f:0)+(b[N]*H+L[N]*Y+A[N]*rt)*g),I=m/3,R=1/3,F=H=>.05*0-.1*H**1.5+.2*Math.max(0,H-.62)**1.4,V=H=>-.3*Math.abs(H)**1.55,k=.5+.28*_,U=.92+.14*_,z=t?[-.02,.52,1.06]:[-.02,.34,.7,1.06],O=t?[-.54,0,.54]:[-.54,-.27,0,.27,.54],P=H=>k+(U-k)*ca(.05,.8,H);for(let H=0;H<z.length-1;H++)for(let Y=0;Y<O.length-1;Y++){let rt=z[H],N=z[H+1],J=O[Y],nt=O[Y+1],ot=(rt+.02)/1.08,ht=(N+.02)/1.08,St=(J+.54)/1.08,Qt=(nt+.54)/1.08,ut=s.length/3;s.push(...C(rt,J,F(Math.max(0,rt))+V(J)),...C(N,J,F(N)+V(J)),...C(N,nt,F(N)+V(nt)),...C(rt,nt,F(Math.max(0,rt))+V(nt))),r.push(I+R*ot,.5*(1-St),I+R*ht,.5*(1-St),I+R*ht,.5*(1-Qt),I+R*ot,.5*(1-Qt)),a.push(P(rt),P(N),P(N),P(rt)),o.push(ut,ut+1,ut+2,ut,ut+2,ut+3)}l(C(-.02,0,-.4),C(1.06,0,-.4),C(1.06,0,.14),C(-.02,0,.14),I,.75,I+R,.5,k*.92,U*.95);for(let[H,Y]of _>.8||t?[[.5,.9]]:[[.34,1],[.66,.82]])l(C(H,-.54*Y,-.4*Y+F(H)),C(H,.54*Y,-.4*Y+F(H)),C(H,.54*Y,.14*Y+F(H)),C(H,-.54*Y,.14*Y+F(H)),I,1,I+R,.75,P(H)*.95,P(H)*.95)}let c=7;[0,.06,.2,.5,.8,1].forEach((f,d)=>{let g=(n*.0105+.05)*(1-f*.985)**.9*(d?1:1.35);for(let x=0;x<=c;x++){let p=x/c*6.283;s.push(Math.cos(p)*g,f*n*.99-(d?0:.6),Math.sin(p)*g),r.push(-1,-1),a.push(.55)}if(d)for(let x=0;x<c;x++){let p=(d-1)*(c+1)+x+(s.length/3-(d+1)*(c+1)),m=p+c+1;o.push(p,m,p+1,p+1,m,m+1)}});let u=new Ae;return u.setAttribute("position",new Kt(new Float32Array(s),3)),u.setAttribute("uv",new Kt(new Float32Array(r),2)),u.setAttribute("sh",new Kt(new Float32Array(a),1)),u.setIndex(new Kt(new Uint32Array(o),1)),u.userData.H=n,u}var Am=`uniform sampler2D t; varying vec2 vU; centroid varying float vS; varying vec3 vP;
vec4 leaf(){ if (vU.x < -.5) return vec4(vec3(.085,.062,.050)*amb(vec3(1.,.1,0.))*1.1*vS, 1.); vec4 c = texture2D(t, vU); float w = max(fwidth(c.a), .06); c.a = clamp((c.a-.42)/w+.5, 0., 1.); vec3 q = c.rgb*c.rgb; float sn = smoothstep(.10, .34, q.g); q *= mix(.60, .92, sn); return vec4(q*vS, c.a); }`;function Nm(i,t,e,n,s=!1){let r=[21,34,55,89],a=r.map(U=>wm(U)),o=s?r.map(U=>wm(U,!0)):a,l=s?22:34,c=21,h=e.length/3,u=a.map(()=>[]),f=[],d=new pe,g=new gn,x=new W(0,1,0),p=(U,z)=>{let O=1e9;for(let P=0;P<Sn.N;P+=8)O=Math.min(O,Math.hypot(U-Sn.X[P],z-Sn.Z[P]));return O};for(let U=0;U<h;U++){let z=e[U*3]/30-1e3,O=e[U*3+1]/30-1e3,P=e[U*3+2]/1e3,H=xi(z,O),Y=ah(z,O,H)-.25,rt=Ef(U,3),N=Math.floor(Ef(U,4)*4),J=p(z,O),nt=[z,Y,O,P,rt*6.283,N,.86+.26*Ef(U,6)];J<l&&u[N].push(nt),f.push([...nt,J])}let m=new ln,_="attribute float sh; attribute float tint; varying vec2 vU; centroid varying float vS; varying vec3 vP; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh*tint; gl_Position = projectionMatrix*viewMatrix*w; }",y=new ce({side:De,alphaToCoverage:!0,uniforms:{t:{value:t}},vertexShader:_,fragmentShader:He+Am+"void main(){ vec4 c = leaf(); if (c.a < .02) discard; gl_FragColor = vec4(haze(c.rgb, length(vP-cameraPosition)), c.a); }"});u.forEach((U,z)=>{if(!U.length)return;let O=o[z].clone(),P=new As(O,y,U.length),H=new Float32Array(U.length);U.forEach((Y,rt)=>{g.setFromAxisAngle(x,Y[4]);let N=Y[3]/c;d.compose(new W(Y[0],Y[1],Y[2]),g,new W(N*1.06,N,N*1.06)),P.setMatrixAt(rt,d),H[rt]=Y[6]}),O.setAttribute("tint",new xn(H,1)),P.frustumCulled=!1,m.add(P)});let M=4,b=256,S=768,v=new Je(b*16,S,{type:Co.type,generateMipmaps:!0,minFilter:yn,samples:s?0:Co.msaa,anisotropy:4}),T=c*b/S,L=new Ps(-T/2,T/2,c*1,-0,-50,50),A=new Ci,C=new ce({side:De,transparent:!0,depthWrite:!0,uniforms:{t:{value:t}},vertexShader:"attribute float sh; varying vec2 vU; centroid varying float vS; varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:He+Am+"void main(){ vec4 c = leaf(); if (c.a < .5) discard; gl_FragColor = vec4(c.rgb, 1.); }"}),I=i.getRenderTarget(),R=i.autoClear,F=new me;i.getClearColor(F);let V=i.getClearAlpha();i.setRenderTarget(v),i.setClearColor(0,0),i.autoClear=!1,v.scissorTest=!0,v.scissor.set(0,0,b*16,S),i.clear();for(let U=0;U<4;U++)for(let z=0;z<M;z++){let O=new ie(a[U],C),P=Math.min(1,T/2/3.35);O.scale.set(1,1,1),O.rotation.y=z/M*6.283,A.add(O),L.left=-T/2,L.right=T/2,L.updateProjectionMatrix(),v.viewport.set((U*M+z)*b,0,b,S),v.scissor.set((U*M+z)*b,0,b,S),i.setRenderTarget(v),i.render(A,L),A.remove(O)}v.scissorTest=!1,v.viewport.set(0,0,b*16,S),i.setRenderTarget(I),i.autoClear=R,i.setClearColor(F,V);let k=(U,z)=>{let O=new vi,P=new Float32Array(U.length*4),H=new Float32Array(U.length*3);O.setAttribute("position",new Kt(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),O.setIndex([0,1,2,0,2,3]),U.forEach((N,J)=>{P.set([N[0],N[1],N[2],N[3]],J*4),H.set([N[5],N[4],N[6]],J*3)}),O.setAttribute("a",new xn(P,4)),O.setAttribute("b",new xn(H,3)),O.instanceCount=U.length;let Y=new ce({alphaToCoverage:!0,side:De,uniforms:{t:{value:v.texture}},vertexShader:`attribute vec4 a; attribute vec3 b; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec3 c = a.xyz; vec2 d = normalize(cameraPosition.xz-c.xz); vec3 r = vec3(d.y, 0., -d.x); vec3 p = c + r*position.x*a.w*${(b/S*1.06).toFixed(4)} + vec3(0., position.y*a.w, 0.); float an = atan(d.x, d.y)+b.y; float k = mod(floor(an/6.2831853*4.+.5), 4.); vU = vec2((b.x*4.+k+position.x+.5)/16., position.y); vP = p; vT = b.z; vK = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:He+"uniform sampler2D t; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec4 c = texture2D(t, vU); if (c.a < .10) discard; vec3 q = c.rgb/c.a*vT*mix(.72, 1.06, smoothstep(0., .75, vK)); float w = max(fwidth(c.a), .08); float al = clamp((c.a-.38)/w+.5, 0., 1.); if (al < .02) discard; gl_FragColor = vec4(haze(q, length(vP-cameraPosition)), al); }"}),rt=new ie(O,Y);return rt.frustumCulled=!1,rt.layers.set(z),rt};return m.add(k(f.filter(U=>U[7]>=l),Cf)),m.add(k(f,an)),m.userData={near:u.reduce((U,z)=>U+z.length,0),far:f.length,rt:v},m}function Um(i,t=!1){let e=[-1.05,-.72,-.46,-.26,-.1,.04,.2,.4,.65,.95,1.4],n=Math.round(un/(t?.4:.22)),s=e.length,r=new Float32Array((n+1)*s*2*3),a=new Float32Array((n+1)*s*2*2),o=[];for(let u of[0,1])for(let f=0;f<=n;f++){let d=f/n*un;for(let g=0;g<s;g++){let x=e[g],p=(u?1:-1)*(4.6+.45+x),m=ge(d,p),_=wo(d,p),y=(u*(n+1)+f)*s+g,M=xi(m.x,m.z),b=ra(m.x,m.z);r[y*3]=m.x,r[y*3+1]=_+(_>.012?(Tm(m.x*5,m.z*5)-.4)*.034+(Tm(m.x*13,m.z*13)-.5)*.016:-.02)-(b>_?.12:0)+(g===0||g===s-1?-.03:0),r[y*3+2]=m.z,a[y*2]=.93}}for(let u of[0,1])for(let f=0;f<n;f++)for(let d=0;d<s-1;d++){let g=(u*(n+1)+f)*s+d,x=g+s;r[g*3+1]<-.015&&r[g*3+4]<-.015&&r[x*3+1]<-.015&&r[x*3+4]<-.015||(u?o.push(g,x,g+1,x,x+1,g+1):o.push(g,g+1,x,x,g+1,x+1))}let l=Af(r,new Uint32Array(o),a),c=l.attributes.normal.array,h=0;for(let u=1;u<c.length;u+=3)h+=c[u];if(h<0){let u=l.index.array;for(let f=0;f<u.length;f+=3){let d=u[f];u[f]=u[f+1],u[f+1]=d}l.computeVertexNormals()}return ha(new ie(l,Pm(i)))}var{hash:If,noise:Fm,fbm:SE,rng:oh,smooth:bE,clamp:TE}=bn;var Pf=`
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
`,Lf=`
uniform sampler2D uGolge; uniform vec4 uCarA[4]; uniform vec4 uCarB[4]; uniform vec4 uCarC[4]; uniform int uCars;   // A: x,z,y\xFCkseklik,g\xFC\xE7  B: ileri x,z, teker lekesi  C: g\xF6vde yar\u0131 en ve boy, teker yar\u0131 iz ve dingil
float carShade(vec2 p){ float s = 1.; for (int i = 0; i < 4; i++){ if (i >= uCars) break; vec4 a = uCarA[i], b = uCarB[i], c = uCarC[i]; vec2 d = p-a.xy; if (dot(d, d) > 1.6) continue; vec2 l = vec2(dot(d, vec2(b.y, -b.x)), dot(d, b.xy)); float h = max(a.z, 0.); if (i == 0){ vec2 q = l/(vec2(.84, 1.04)*(1.+h*1.5)), k = smoothstep(.5, .40, abs(q)); float S = textureLod(uGolge, q+.5, clamp(log2(1.+h*34.), 0., 4.5)).r; s *= mix(1., .07+.93*mix(S, S*S, .55), k.x*k.y*a.w*exp(-h*1.7)); continue; } float so = .055+h*.55;
    vec2 q = abs(l)-c.xy; float e = length(max(q, 0.))+min(max(q.x, q.y), 0.); float k = 1.-smoothstep(-so*1.1, so*1.5, e); float r = .72*k; vec2 w = abs(l)-c.zw; float t = exp(-dot(w, w)/(b.z+h*.05)); r = max(r, t*.86); s *= 1.-r*a.w/(1.+h*5.); } return s; }`;function km(i,t){let e=new Xr([[-1400,-1400],[1400,-1400],[1400,1400],[-1400,1400]].map(o=>new Et(o[0],-o[1])));e.holes.push(new tr(os.map(o=>new Et(o[0],-o[1]))));let n=new ao(e);n.rotateX(-Math.PI/2);let s=new ce({uniforms:{...t,tA:{value:i.A},tB:{value:i.B},tN:{value:i.N},tBed:{value:i.bed},tMap:{value:i.map},uMap:{value:new ee(Bi.x0,Bi.z0,Bi.w,Bi.h)},uStart:{value:new ee}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:He+Pf+Lf+`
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
}`}),r=new ie(n,s);r.frustumCulled=!1;let a=ge(mn);return s.uniforms.uStart.value.set(a.x,a.z,a.tx,a.tz),r}function zm(i,t){let e=th,n=new is(e[2]-e[0]+1,e[3]-e[1]+1);n.rotateX(-Math.PI/2),n.translate((e[0]+e[2])/2,In,(e[1]+e[3])/2);let s=new ce({uniforms:{...t,tN:{value:i.N},tB:{value:i.B},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new ee(0,0,-99,0))}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:He+Pf+Lf+Hm+"varying vec3 vP; void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 c = water(vP, Vv/dist, dist); gl_FragColor = vec4(haze(c, dist), 1.); }"}),r=new ie(n,s);return r.renderOrder=1,r}var Hm=`
uniform sampler2D tN, tB; uniform float uT; uniform vec4 uRing[6];
vec2 waves(vec2 p){ vec2 a = texture2D(tN, p*.21+uT*vec2(.013,.007)).rg+texture2D(tN, p*.34-uT*vec2(.009,.015)).rg-1.; vec2 b = texture2D(tN, p*1.3+uT*vec2(-.03,.024)).rg-.5; vec2 s = a*.030+b*.018;
  for (int i = 0; i < 6; i++){ vec4 r = uRing[i]; float t = uT-r.z; if (t < 0. || t > 3.5) continue; vec2 d = p-r.xy; float l = length(d)+1e-3, e = l-t*1.15; s += d/l*sin(e*22.)*exp(-e*e*9.)*r.w*exp(-t*1.1)*.22; } return s; }
vec3 water(vec3 p, vec3 V, float dist){ vec2 s = waves(p.xz); vec3 n = normalize(vec3(-s.x, 1., -s.y)); float ct = max(dot(n, V), .02); float F = .022+.978*pow(1.-ct, 5.); vec3 R = mirror(p, s, .010, V, dist); float c = texture2D(tB, p.xz*.09).r; vec3 body = mix(vec3(.0042,.0165,.0210), vec3(.010,.036,.042), c); return body*(1.-F)+R*F*mix(.72, 1., carShade(p.xz)); }`;function Vm(i,t){let e=[],n=[],s=[],r=[],a=$n.length;$n.forEach((g,x)=>{let p=g.P,m=p.length,_=e.length/3,y=0;for(let T=0;T<m;T++){let L=p[T],A=p[(T+1)%m];y+=L[0]*A[1]-A[0]*L[1]}let M=y>0?p.slice().reverse():p,b=[];for(let T=0;T<m;T++){let L=M[T],A=M[(T+1)%m],C=Math.hypot(A[0]-L[0],A[1]-L[1]),I=Math.max(1,Math.round(C/.13));for(let R=0;R<I;R++){let F=R/I,V=L[0]+(A[0]-L[0])*F,k=L[1]+(A[1]-L[1])*F,U=R?(If(x*97+T*13,R)-.75)*.05:-.012,z=(A[1]-L[1])/C,O=-(A[0]-L[0])/C;b.push([V+z*U*-1,k+O*U*-1])}}let S=b.length,v=(T,L,A,C,I)=>{for(let R=0;R<S;R++){let F=b[R],V=Math.hypot(F[0],F[1]),k=Math.max(.2,1-A/V)*T;e.push(F[0]*k,L-(I===1?If(x*31+R,5)*.006:0),F[1]*k),n.push(F[0]/V*C[0],C[1],F[1]/V*C[0]),s.push(x,I)}};e.push(0,0,0),n.push(0,1,0),s.push(x,0),v(1,0,.1,[0,1],0),v(1,-.001,.032,[.12,.99],.35),v(1,-.011,.006,[.75,.66],1),v(1,-.03,0,[1,.1],1),v(.965,-hf,0,[.9,-.4],1);for(let T=0;T<S;T++){let L=(T+1)%S;r.push(_,_+1+L,_+1+T);for(let A=0;A<4;A++){let C=_+1+A*S,I=C+S;r.push(C+T,C+L,I+T,I+T,C+L,I+L)}}});let o=new Ae;o.setAttribute("position",new Kt(new Float32Array(e),3)),o.setAttribute("normal",new Kt(new Float32Array(n),3)),o.setAttribute("a",new Kt(new Float32Array(s),2)),o.setIndex(new Kt(new Uint32Array(r),1));let l=new Float32Array(a*2*4),c=new ni(l,2,a,Nn,Dn);c.minFilter=c.magFilter=Pe,c.needsUpdate=!0;let h=g=>new ce({side:De,uniforms:{...t,tN:{value:i.N},tB:{value:i.B},tS:{value:c},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new ee(0,0,-99,0))}},vertexShader:"attribute vec2 a; uniform sampler2D tS; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; void main(){ int i = int(a.x+.5); vec4 s = texelFetch(tS, ivec2(0, i), 0), c = texelFetch(tS, ivec2(1, i), 0); vec3 p = position; vec3 w = vec3(c.x+p.x, s.x+p.y+s.y*p.x+s.z*p.z, c.y+p.z); vP = w; vN = normalize(normal+vec3(-s.y, 0., -s.z)*normal.y); vL = p; vE = a.y; vI = a.x; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }",fragmentShader:He+(g?`#define YANSIMA
uniform sampler2D tN, tB;
`:Pf+Lf+Hm)+`varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; uniform mat4 viewMatrix2, projMatrix2;
void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 V = Vv/dist, n = normalize(vN); vec2 q = vL.xz+vec2(vI*1.37, vI*.71); vec3 b = texture2D(tB, q*.42).rgb, b2 = texture2D(tB, q*1.9).rgb; vec3 h = texture2D(tN, q*1.1).rgb; float r = fract(vI*.6180339);
  float dust = smoothstep(.36, .62, b.r+(r-.5)*.34+(b2.g-.5)*.22); vec3 fr = vec3(.40,.465,.51)*(.72+.6*b2.g)+b2.b*.25, sn = vec3(.86,.875,.90)*(.93+.12*h.b); vec3 top = mix(fr, sn, dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.38*(1.-vE));
  float wet = smoothstep(.018, -.002, vP.y-(${In.toFixed(3)})); vec3 side = mix(vec3(.24,.42,.47), vec3(.50,.66,.70), smoothstep(-.06, -.006, vL.y))*(.75+.5*b2.r); vec3 alb = mix(top, side, smoothstep(.45, .95, vE)); alb = mix(alb, alb*vec3(.42,.52,.56), wet*.85);
  vec3 c = alb*amb(nn); c += vec3(.010,.034,.040)*smoothstep(.4, 1., vE);
#ifdef YANSIMA
  if (vP.y < ${In.toFixed(3)}) discard; gl_FragColor = vec4(haze(c, dist), 1.);
#else
  c *= mix(.30, 1., carShade(vP.xz)); float ct = max(dot(n, V), .02); float F = fresnel(ct, mix(.55, .12, wet))*mix(1.-dust*.9, 1., wet)*(1.-.6*smoothstep(.4, 1., vE)); c = mix(c, mirror(vP, (h.rg-.5)*.05, mix(.10, .02, wet), V, dist), F);
  gl_FragDepth = gl_FragCoord.z; float wy = ${In.toFixed(3)};
  if (vP.y < wy){ float k = (cameraPosition.y-wy)/max(cameraPosition.y-vP.y, 1e-4); vec3 pw = cameraPosition+(vP-cameraPosition)*k; float path = length(vP-pw); vec3 W = water(pw, V, dist); vec2 s = waves(pw.xz); float cw = max(dot(normalize(vec3(-s.x, 1., -s.y)), V), .02), Fw = .022+.978*pow(1.-cw, 5.); vec3 inn = c*exp(-path*vec3(9., 4.2, 3.6)); c = W+inn*(1.-Fw); vec4 cp = projectionMatrix*viewMatrix*vec4(mix(pw, cameraPosition, .0006), 1.); gl_FragDepth = cp.z/cp.w*.5+.5; }
  gl_FragColor = vec4(haze(c, dist), 1.);
#endif
}`.replace("uniform mat4 viewMatrix2, projMatrix2;","uniform mat4 projectionMatrix;")}),u=new ln,f=new ie(o,h(!1)),d=new ie(o,h(!0));return f.renderOrder=2,f.layers.set(Cf),d.layers.set(an),f.frustumCulled=d.frustumCulled=!1,u.add(f,d),u.userData.update=(g,x,p)=>{for(let m=0;m<a;m++){let _=g[m],y=$n[m],M=m*8;l[M]=_.y,l[M+1]=_.sx,l[M+2]=_.sz,l[M+3]=_.sink,l[M+4]=y.x+_.dx,l[M+5]=y.z+_.dz}c.needsUpdate=!0,f.material.uniforms.uT.value=x,p&&(f.material.uniforms.uRing.value=p)},u}function Gm(){let i=os,t=[],e=[],n=[],s=i.length,r=0;for(let c=0;c<s;c++){let h=i[c],u=i[(c+1)%s];r+=h[0]*u[1]-u[0]*h[1]}for(let c=0;c<=s;c++){let h=i[c%s],u=i[(c+1)%s],f=i[(c+s-1)%s],d=u[1]-f[1],g=-(u[0]-f[0]),x=Math.hypot(d,g)*Math.sign(r);d/=x,g/=x;for(let[p,m]of[[.001,.05],[-.006,0],[-.05,0],[-.22,.02]])t.push(h[0]+d*m,p,h[1]+g*m),e.push(-d,p>0?1.5:.15,-g)}for(let c=0;c<s;c++)for(let h=0;h<3;h++){let u=c*4+h,f=u+4;n.push(u,f,u+1,u+1,f,f+1)}let a=new Ae;a.setAttribute("position",new Kt(new Float32Array(t),3)),a.setAttribute("normal",new Kt(new Float32Array(e),3)),a.setIndex(n);let o=new ce({side:De,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:He+"varying vec3 vP; varying vec3 vN; void main(){ float k = smoothstep(-.10, .0, vP.y); vec3 a = mix(vec3(.10,.26,.30), vec3(.52,.66,.70), k)*(.8+.4*h12(floor(vP.xz*22.))); vec3 c = a*amb(normalize(vN)); gl_FragColor = vec4(haze(c, length(vP-cameraPosition)), 1.); }"}),l=new ie(a,o);return l.layers.enable(an),l}var Bm=`
uniform sampler2D tB, tN; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK;
vec3 block(vec3 p, vec3 l, vec3 n, float k, vec3 V, float ao){ vec3 b = texture2D(tB, l.xz*.9+l.y*.6+k*3.1).rgb, h = texture2D(tN, l.xz*1.6+l.y*1.1+k).rgb; vec3 nn = normalize(n+(h.rgb-.5)*vec3(.5,.2,.5)); float up = smoothstep(.45, .85, nn.y+(b.r-.5)*.8);
  vec3 ice = mix(vec3(.15,.33,.38), vec3(.46,.62,.68), smoothstep(.35, .68, b.r))*(.8+.5*b.g); ice += b.b*.25; float fr = pow(1.-max(dot(nn, V), 0.), 3.); vec3 c = mix(ice, vec3(.86,.875,.90)*(.93+.1*h.b), up)*amb(nn)*ao; c += (1.-up)*vec3(.006,.030,.036); c = mix(c, amb(reflect(-V, nn))*1.05, fr*.42*(1.-up*.8)); return c; }`;function Wm(i){let t=new ln,e={tB:{value:i.B},tN:{value:i.N},uMirror:Oi},n=new ce({side:De,uniforms:e,vertexShader:"attribute float e; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; varying float vE; void main(){ vP = position; vN = normal; vL = position; vK = 0.; vE = e; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:He+Bm+`uniform float uMirror; varying float vE; void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d, n = normalize(vN); if (n.y < 0.) n = -n; vec3 c;
      if (vE > .5){ vec3 b = texture2D(tB, vP.xz*.42).rgb, b2 = texture2D(tB, vP.xz*1.9).rgb, h = texture2D(tN, vP.xz*.9).rgb; float s = texture2D(tB, vP.xz*.13+.2).r; float dust = smoothstep(.52, .66, s+(b.r-.5)*.6); vec3 fr = vec3(.36,.43,.47)*(.62+.8*b2.g)+b2.b*.3; vec3 a = mix(fr, vec3(.86,.875,.90), dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.35); c = a*amb(nn); float F = .02+.42*pow(1.-max(dot(n, V), 0.), 4.); c = mix(c, skyCol(reflect(-V, n))*.62, F*(1.-dust)); }
      else c = block(vP, vP, n, 0., V, mix(.5, 1., smoothstep(-.02, .22, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }`}),s=d=>{let p=[],m=[],_=[],y=d.ramp||d.w,M=d.len,b=(U,z)=>{let O=Fm(U*6+d.s,z*5)-.5;return S(d.s-M+U,d.d+z)},S=(U,z)=>ge(U,z),v=(U,z)=>(Fm(U*3.1+z,z*7.7)-.5)*.22,T=[],L=[];for(let U=0;U<=22;U++)for(let z=0;z<=22;z++){let O=z/22,P=U/22-.5,H=O*M,Y=P*y*.985;z===22&&(H+=v(P*5,1)*.5-.02),U===0&&(Y+=Math.abs(v(O*6,3))*.5),U===22&&(Y-=Math.abs(v(O*6,5))*.5);let rt=ia(d.s-M+Math.min(H,M-.002),d.d+Y),N=rt?rt.h:0,J=S(d.s-M+H,d.d+Y);p.push(J.x,N+.002,J.z),m.push(1)}for(let U=0;U<22;U++)for(let z=0;z<22;z++){let O=U*23+z,P=O+22+1;_.push(O,O+1,P,P,O+1,P+1)}let A=[];for(let U=0;U<=22;U++)A.push(U);for(let U=1;U<=22;U++)A.push(U*23+22);for(let U=21;U>=0;U--)A.push(506+U);for(let U=21;U>0;U--)A.push(U*23);let C=p.length/3,I=[0,0];for(let U of A)I[0]+=p[U*3]/A.length,I[1]+=p[U*3+2]/A.length;for(let U of A){let z=p[U*3],O=p[U*3+1],P=p[U*3+2];p.push(z,O,P,I[0]+(z-I[0])*.985,Math.max(-.02,O-.1-.03*If(U,2)),I[1]+(P-I[1])*.985,I[0]+(z-I[0])*.9,-.02,I[1]+(P-I[1])*.9),m.push(0,0,0)}let R=A.length;for(let U=0;U<R;U++){let z=C+U*3,O=C+(U+1)%R*3;_.push(z,z+1,O,O,z+1,O+1,z+1,z+2,O+1,O+1,z+2,O+2)}let F=new Ae;if(F.setAttribute("position",new Kt(new Float32Array(p),3)),F.setAttribute("e",new Kt(new Float32Array(m),1)),F.setIndex(_),F.computeVertexNormals(),F.attributes.normal.array[370]<0){let U=F.index.array;for(let z=0;z<U.length;z+=3){let O=U[z];U[z]=U[z+1],U[z+1]=O}F.computeVertexNormals()}let k=new ie(F,n);k.layers.enable(an),t.add(k)};s(Ge),s(rn);let r=[1,2,3].map(d=>{let g=oh(d*17),x=[];for(let p=0;p<9;p++)x.push(new W((g()-.5)*1.1,(g()-.5)*.62,(g()-.5)*.95));for(let[p,m,_]of[[-.5,-.3,-.42],[.5,-.3,-.42],[.5,-.3,.42],[-.5,-.3,.42],[-.46,.3,-.4],[.44,.27,-.38],[.48,.3,.36],[-.42,.24,.4]])x.push(new W(p+(g()-.5)*.22,m+(g()-.5)*.1,_+(g()-.5)*.22));return nM(x)}),a=r.map(()=>[]),o=oh(23),l=(d,g,x,p,m=.6)=>{let _=ge(d,g);a[Math.floor(o()*3)].push([_.x,x,_.z,p*(.7+.6*o()),p*(.55+.5*o()),p*(.7+.6*o()),(o()-.5)*m*2,o()*6.283,(o()-.5)*m*2])};for(let d=0;d<330;d++){let g=(o()-.5)*9,x=Ge.s+(o()-.5)*.95-.35-.3*Math.sin(g*1.7),p=ia(x,g);p&&p.k===2&&p.h>.02&&l(x,g,p.h*(.35+.55*o()),.09+.17*o()**2)}for(let d of[Ge,rn]){let g=d.ramp||d.w,x=d===Ge?.36:.2;for(let p=0;p<(d===Ge?95:46);p++){let m=d.d+(o()-.5)*g*.98;l(d.s+.08+.42*o()**1.5,m,.02+x*.42*o(),.08+x*.42*o())}for(let p=0;p<34;p++){let m=o()*d.len,_=o()<.5?-1:1;l(d.s-d.len+m,d.d+_*(g/2+.02+.14*o()),.01+.1*m*o(),.05+.05*m)}}for(let d=0;d<60;d++){let g=Ge.s+(o()-.5)*5,x=(o()-.5)*9.4;l(g,x,.008,.02+.035*o(),1.5)}let c=new ce({uniforms:e,vertexShader:"varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*(normal/vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); vL = position; vK = fract(instanceMatrix[3].x*7.31); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:He+Bm+"void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d; vec3 c = block(vP, vL*.35, normalize(vN), vK, V, mix(.50, 1., smoothstep(-.02, .20, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }"}),h=new pe,u=new gn,f=new ei;return a.forEach((d,g)=>{let x=new As(r[g],c,d.length);d.forEach((p,m)=>{f.set(p[6],p[7],p[8]),u.setFromEuler(f),h.compose(new W(p[0],p[1],p[2]),u,new W(p[3],p[4],p[5])),x.setMatrixAt(m,h)}),x.frustumCulled=!1,x.layers.enable(an),t.add(x)}),t}function nM(i){let t=i.length,e=[],n=new W,s=new W,r=new W;for(let o=0;o<t;o++)for(let l=0;l<t;l++)for(let c=0;c<t;c++){if(o===l||l===c||o===c||o>l||o>c||(n.subVectors(i[l],i[o]),s.subVectors(i[c],i[o]),r.crossVectors(n,s),r.lengthSq()<1e-8))continue;let h=!0;for(let u=0;u<t&&h;u++)u!==o&&u!==l&&u!==c&&n.subVectors(i[u],i[o]).dot(r)>1e-7&&(h=!1);h&&e.push(i[o].x,i[o].y,i[o].z,i[l].x,i[l].y,i[l].z,i[c].x,i[c].y,i[c].z)}let a=new Ae;return a.setAttribute("position",new Kt(new Float32Array(e),3)),a.computeVertexNormals(),a}function qm(i){let t=oh(91),e=th,n=[];for(let h=0;h<2600&&n.length<420;h++){let u=e[0]+t()*(e[2]-e[0]),f=e[1]+t()*(e[3]-e[1]);!ri(u,f)||sa(u,f)>=0||n.push([u,f,.018+.05*t()**2,t()*6.28,t()])}let s=new Qs(1,.92,.5,6,1),r=new Float32Array(n.length*4),a=new Float32Array(n.length);n.forEach((h,u)=>{r.set([h[0],h[1],h[2],h[3]],u*4),a[u]=h[4]});let o=new vi;o.index=s.index,o.setAttribute("position",s.attributes.position),o.setAttribute("normal",s.attributes.normal),o.setAttribute("a",new xn(r,4)),o.setAttribute("c",new xn(a,1)),o.instanceCount=n.length;let l=new ce({uniforms:{uT:{value:0}},vertexShader:`attribute vec4 a; attribute float c; uniform float uT; varying vec3 vP; varying vec3 vN; varying float vC; void main(){ float s = sin(a.w), k = cos(a.w); vec3 p = position*vec3(a.z*(1.+.5*c), a.z*.55, a.z); p.xz = mat2(k, s, -s, k)*p.xz; vec2 d = .02*vec2(sin(uT*.35+a.w*3.), cos(uT*.29+a.w*5.)); vec3 w = vec3(a.x+d.x, ${(In+.001).toFixed(3)}+p.y*.8+.0025*sin(uT*1.4+a.w*9.), a.y+d.y)+vec3(p.x, 0., p.z); vP = w; vN = normal; vC = c; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,fragmentShader:He+"varying vec3 vP; varying vec3 vN; varying float vC; void main(){ vec3 a = mix(vec3(.34,.47,.52), vec3(.80,.84,.88), vC); gl_FragColor = vec4(haze(a*amb(normalize(vN)), length(vP-cameraPosition)), 1.); }"}),c=new ie(o,l);return c.frustumCulled=!1,c.renderOrder=2,c}function Xm(i=5200){let t=new Float32Array(i*4*3),e=new Float32Array(i*4*3),n=new Uint32Array(i*6);for(let u=0;u<i;u++){let f=u*4;n.set([f,f+2,f+1,f+1,f+2,f+3],u*6)}let s=new Ae,r=new Kt(t,3),a=new Kt(e,3);r.setUsage(jr),a.setUsage(jr),s.setAttribute("position",r),s.setAttribute("u",a),s.setIndex(new Kt(n,1));let o=new ce({transparent:!0,depthWrite:!1,side:De,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec3 u; varying vec3 vU; varying vec3 vP; void main(){ vU = u; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:He+"varying vec3 vU; varying vec3 vP; void main(){ float x = vU.x; vec2 fw = vec2(max(fwidth(vU.x), .001), max(fwidth(vU.y), .001)); float a = 0., w = 0.; for (int i = 0; i < 7; i++){ float k = h12(vec2(float(i), 3.1)), c = (float(i)+.25+.5*k)/7.; float r = h12(vec2(floor(vU.y*9.+k*5.), float(i))); float l = 1.-smoothstep(.028+.02*k, .028+.02*k+fw.x, abs(x-c)); a += l*(.45+.75*r); } a = mix(a, .38, smoothstep(.10, .35, fw.x)); float e = smoothstep(0., .08, x)*smoothstep(1., .92, x); float d = length(vP-cameraPosition); a = clamp(a*e*vU.z, 0., .85); if (a < .01) discard; gl_FragColor = vec4(haze(vec3(.74,.80,.85)*AMB_UP, d), a); }"}),l=new ie(s,o);l.frustumCulled=!1,l.renderOrder=1;let c=0,h={};return l.userData.add=(u,f,d,g,x,p,m,_)=>{let y=h[u];if(!y){h[u]={x:f,y:d,z:g,dx:x,dz:p,a:_,v:0};return}let M=Math.hypot(f-y.x,g-y.z);if(M<.055)return;if(M>.6){h[u]={x:f,y:d,z:g,dx:x,dz:p,a:_,v:0};return}let b=(f-y.x)/M,S=(g-y.z)/M,v=Math.abs(b*p-S*x),T=(m*(1-v)+.13*v)/2,L=c%i;c++;let A=y.v+M,C=y.px!==void 0?[y.px,y.pz]:[S,-b],I=[S,-b];t.set([y.x+C[0]*T,y.y,y.z+C[1]*T,y.x-C[0]*T,y.y,y.z-C[1]*T,f+I[0]*T,d,g+I[1]*T,f-I[0]*T,d,g-I[1]*T],L*12),e.set([0,y.v,y.a,1,y.v,y.a,0,A,_,1,A,_],L*12),r.addUpdateRange(L*12,12),a.addUpdateRange(L*12,12),r.needsUpdate=!0,a.needsUpdate=!0,h[u]={x:f,y:d,z:g,dx:x,dz:p,a:_,v:A,px:I[0],pz:I[1]}},l.userData.cut=u=>{delete h[u]},l.userData.clear=()=>{t.fill(0),e.fill(0),r.needsUpdate=a.needsUpdate=!0,c=0;for(let u in h)delete h[u]},l}function Ym(){let i=[],t=[],e=[],n=oh(3),s=(u,f,d)=>{let g=ge(u,f),x=i.length/3,p=.58+.1*n(),m=(n()-.5)*.05,_=(n()-.5)*.05,y=.009,M=g.tx,b=g.tz;for(let[L,A]of[[0,0],[p,1]])for(let[C,I]of[[y,0],[-y*.5,y*.87],[-y*.5,-y*.87]])i.push(g.x+C+m*A,L,g.z+I+_*A),t.push(.05,.05,.055);e.push(x,x+3,x+1,x+1,x+3,x+4,x+1,x+4,x+2,x+2,x+4,x+5,x+2,x+5,x,x,x+5,x+3);let S=i.length/3,v=g.x+m,T=g.z+_;i.push(v,p,T,v,p-.13,T,v-M*.22,p-.065,T-b*.22);for(let L=0;L<3;L++)t.push(...d);e.push(S,S+1,S+2)},r=Ge,a=[1.5,.34,.04],o=[1.5,.34,.04];for(let u of[-1,1]){s(r.s-r.len-.1,r.d+u*(r.ramp/2+.22),a),s(r.s-r.len-5,r.d+u*(r.ramp/2+.22),a),s(rn.s-rn.len-.1,rn.d+u*(rn.w/2+.2),a);for(let f of[-1.2,-9])s(ye.s0+f,u*(Om-.25),o);s(ye.s1+1,u*(Om-.25),o)}let l=new Ae;l.setAttribute("position",new Kt(new Float32Array(i),3)),l.setAttribute("color",new Kt(new Float32Array(t),3)),l.setIndex(e);let c=new ce({side:De,vertexColors:!0,vertexShader:"varying vec3 vC; varying vec3 vP; void main(){ vC = color; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:He+"varying vec3 vC; varying vec3 vP; void main(){ gl_FragColor = vec4(haze(vC*(AMB_UP*.6+AMB_SD*.5), length(vP-cameraPosition)), 1.); }"}),h=new ie(l,c);return h.layers.enable(an),h.frustumCulled=!1,h}var Om=4.6;var{clamp:IE,hash:Km}=bn;function Nf(i=1/46,t=8){let{K:e,N:n,ds:s}=Sn,r=c=>{let h=0;for(let u=-5;u<=5;u++)h+=e[((c+u)%n+n)%n];return h/11},a=0;for(let c=0;c<n;c++)if(Math.abs(r(c))<i*.5&&Math.abs(r(c+12))<i*.5){a=c;break}let o=[],l=null;for(let c=0;c<=n;c++){let h=(a+c)%n,u=r(h),f=Math.abs(u)>i;f&&l&&Math.sign(u)!==l.sign&&(o.push(l),l=null),f?(l||(l={a:c,b:c,sign:Math.sign(u),kmax:0,apex:c}),l.b=c,Math.abs(u)>l.kmax&&(l.kmax=Math.abs(u),l.apex=c)):l&&c-l.b>8&&(o.push(l),l=null)}return l&&o.push(l),o.filter(c=>(c.b-c.a)*s>=t).map(c=>({a:(a+c.a)%n*s,len:(c.b-c.a)*s,apex:(a+c.a)%n*s+(c.apex-c.a)*s,sign:c.sign,R:1/c.kmax}))}function ua(i){let t=0;for(let e of[-2.6,0,2.6]){let n=ge(i,e),s=dr(n.x,n.z);Math.max(s[0],s[1])>.5&&t++}return t>=2}var Df=(i,t)=>{let e=dr(i,t);return Math.max(e[0],e[1])>.42};function sM(){let i=[],t=[],e=[],n=[],s=[],c=(f,d,g,x,p,m,_)=>{let y=i.length/3;for(let[M,b]of[[f,0],[d,1],[g,2],[x,3]])i.push(...M),t.push(...p),n.push(m),e.push(..._?_[b]:[0,0]);s.push(y,y+1,y+2,y,y+2,y+3)},h=(f,d,g,x,p,m,_,y)=>{c([f,g,m],[d,g,m],[d,x,m],[f,x,m],[0,0,1],y?0:_,[[0,0],[1,0],[1,1],[0,1]]),c([d,g,p],[f,g,p],[f,x,p],[d,x,p],[0,0,-1],_),c([f,x,m],[d,x,m],[d,x,p],[f,x,p],[0,1,0],_,[[0,1],[1,1],[1,1],[0,1]]),c([f,g,p],[d,g,p],[d,g,m],[f,g,m],[0,-1,0],_),c([d,g,m],[d,g,p],[d,x,p],[d,x,m],[1,0,0],_),c([f,g,p],[f,g,m],[f,x,m],[f,x,p],[-1,0,0],_)};h(-.37,.37,.17,.17+.38,-.008,.008,1,!0);for(let f of[-1,1])h(f*.26-.01,f*.26+.01,-.1,.17+.38-.04,-.008-.02,-.008,2,!1);let u=new Ae;return u.setAttribute("position",new we(i,3)),u.setAttribute("normal",new we(t,3)),u.setAttribute("uv",new we(e,2)),u.setAttribute("k",new we(n,1)),u.setIndex(s),u}function rM(){let i=new Qs(.017,.02,.44,8,1).translate(0,.14,0),t=i.attributes.position.count;return i.setAttribute("k",new we(new Float32Array(t).fill(3),1)),i}var aM=`attribute vec4 iA; attribute vec4 iB; attribute float k; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 p = position, n = normal; float ct = cos(iB.y), st = sin(iB.y); p.yz = vec2(p.y*ct+p.z*st, -p.y*st+p.z*ct); n.yz = vec2(n.y*ct+n.z*st, -n.y*st+n.z*ct);
  float c = cos(iA.w), s = sin(iA.w); vec3 w = vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c)+iA.xyz; vN = vec3(n.x*c+n.z*s, n.y, -n.x*s+n.z*c); vP = w; vU = uv; vK = k; vB = iB; vY = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,oM=He+`uniform float uMirror; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; float d = length(vP-cameraPosition); vec3 alb; const vec3 OR = vec3(1.42,.33,.045), WH = vec3(1.02,1.03,1.05);
  if (vK < .5){ vec2 q = vec2(vB.x > 0. ? vU.x : 1.-vU.x, vU.y-.5); float t = q.x*2.55+abs(q.y)*1.5+.18; float f = abs(fract(t)-.5), w = fwidth(t)*.9+.004; float ch = smoothstep(.25-w, .25+w, f);
    alb = mix(OR, WH, ch); vec2 e = min(vU, 1.-vU)*vec2(.58, .31); float fr = 1.-smoothstep(.010, .016, min(e.x, e.y)); alb = mix(alb, WH, fr); alb *= .93+.10*h12(floor(vU*vec2(46., 25.))+vB.z*7.);
    alb = mix(alb, vec3(.92,.94,.97), smoothstep(.93-.05*h12(vec2(floor(vU.x*30.), vB.z)), .985, vU.y)*.9); }               // \xFCst kenarda kar
  else if (vK < 1.5) alb = mix(vec3(.30,.26,.21), vec3(.92,.94,.97), smoothstep(.5, .9, n.y));
  else if (vK < 2.5) alb = vec3(.16,.14,.12);
  else { alb = mix(OR, WH, step(.245, vY)*step(vY, .305)); alb = mix(alb, vec3(.92,.94,.97), smoothstep(.345, .36, vY)); }
  float ao = mix(.62, 1., smoothstep(-.02, .22, vP.y)); gl_FragColor = vec4(haze(alb*amb(n)*ao, d), 1.); }`;function Zm(){let i=Nf(),t=[],e=[],n=(o,l)=>Km(o*7+3,l);i.forEach((o,l)=>{let c=-o.sign,h=o.R<17?3.5:4.6,u=o.a-9,f=o.apex+Math.max(4,(o.a+o.len-o.apex)*.45),d=0;for(let g=u;g<=f;g+=h,d++){if(!ua(g))continue;let x=c*(4.6+1.22),p=ge(g,x);if(!Df(p.x,p.z))continue;let m=-p.tx*.8+-c*-p.tz*.6,_=-p.tz*.8+-c*p.tx*.6;t.push([p.x,cs(p.x,p.z),p.z,Math.atan2(m,_)+(n(l,d)-.5)*.16,o.sign,-.07-.08*n(d,l+9),n(l+31,d),0])}o.s0=u,o.s1=f;for(let g=o.apex-6;g<=o.apex+6.01;g+=3){if(!ua(g))continue;let x=o.sign*(4.6+.42),p=ge(g,x);Df(p.x,p.z)&&e.push([p.x,cs(p.x,p.z),p.z,n(l,g)*6.28,0,(n(g,l)-.5)*.14,n(l+5,g),0])}});for(let o=4;o<un;o+=9)if(!(!ua(o)||i.some(l=>Ce(o,l.s0-6)>0&&Ce(o,l.s1+6)<0)||Ce(o,ye.s0-10)>0&&Ce(o,ye.s1+6)<0||Math.abs(Ce(o,mn))<5))for(let l of[-1,1]){let c=ge(o,l*(4.6+.42));Df(c.x,c.z)&&e.push([c.x,cs(c.x,c.z),c.z,n(o,l+3)*6.28,0,(n(l+5,o)-.5)*.12,n(o,l+7),0])}let s=new ln,r=new ce({side:De,uniforms:{uMirror:Oi},vertexShader:aM,fragmentShader:oM}),a=(o,l)=>{if(!l.length)return;let c=new vi;c.index=o.index;for(let d in o.attributes)c.setAttribute(d,o.attributes[d]);let h=new Float32Array(l.length*4),u=new Float32Array(l.length*4);l.forEach((d,g)=>{h.set(d.slice(0,4),g*4),u.set(d.slice(4,8),g*4)}),c.setAttribute("iA",new xn(h,4)),c.setAttribute("iB",new xn(u,4)),c.instanceCount=l.length;let f=new ie(c,r);f.frustumCulled=!1,f.layers.enable(an),s.add(f)};return a(sM(),t),a(rM(),e),s.userData={corners:i,boards:t.length,posts:e.length},s}var lM=[82,144,262,341];function Uf(){let i=[];for(let t of lM)for(let e=0;e<=24;e++){let n=t+(e&1?1:-1)*Math.ceil(e/2)*.5;if(ua(mn+n)&&ua(mn+n-1.5)&&ua(mn+n+1.5)){i.push(n);break}}return i}function cM(i){let t=document.createElement("canvas"),e=128;t.width=e*(i+1),t.height=e;let n=t.getContext("2d"),s=new Za(t);s.colorSpace=Ln,s.anisotropy=4;let r=()=>{n.fillStyle="#f2f5f7",n.fillRect(0,0,t.width,e),n.fillStyle="#16191c";for(let a=0;a<4;a++)for(let o=0;o<4;o++)o+a&1&&n.fillRect(o*32,a*32,32,32);n.textAlign="center",n.textBaseline="middle",n.font='700 112px "Barlow Condensed","Arial Narrow",Arial,sans-serif';for(let a=1;a<=i;a++)n.fillStyle="#f0521a",n.fillRect(a*e,0,e,11),n.fillRect(a*e,e-11,e,11),n.fillRect(a*e,0,11,e),n.fillRect(a*e+e-11,0,11,e),n.fillStyle="#16191c",n.fillText(String(a),a*e+e/2,e/2+8);s.needsUpdate=!0};r();try{document.fonts.load('700 112px "Barlow Condensed"').then(r,()=>{})}catch{}return s}function Jm(i){let t=[0,...Uf()],e=[],n=[],s=[],r=[],a=[],o=[],l=4.6+.58,c=1.92,h=.24,u=(m,_,y,M,b)=>(e.push(...m),n.push(..._),s.push(...y),r.push(...M),a.push(...b),e.length/3-1);t.forEach((m,_)=>{let y=mn+m,M=ge(y),b=[M.tx,M.tz],S=[-M.tz,M.tx],v=[];for(let I of[-1,1]){let R=ge(y,I*l),F=cs(R.x,R.z),V=(Km(_*5+2,I+3)-.5)*.05,k=[R.x+S[0]*(I*.03+V),F+c,R.z+S[1]*(I*.03+V)];v.push(k);let U=e.length/3,z=6;for(let[Dt,Pt]of[[0,.026],[1,.021]])for(let Zt=0;Zt<=z;Zt++){let $t=Zt/z*6.2832,Fe=Math.cos($t),he=Math.sin($t);u([R.x+(k[0]-R.x)*Dt+Fe*Pt,F-.12+(c+.12+.05)*Dt,R.z+(k[2]-R.z)*Dt+he*Pt],[Fe,0,he],[0,Dt*(c+.17)],[0,0,_,0],b)}for(let Dt=0;Dt<z;Dt++)o.push(U+Dt,U+Dt+z+1,U+Dt+1,U+Dt+1,U+Dt+z+1,U+Dt+z+2);let O=-I*.3,P=-b[0]*Math.cos(O)+S[0]*Math.sin(O)*1,H=-b[1]*Math.cos(O)+S[1]*Math.sin(O)*1,Y=H,rt=-P,N=.23,J=F+1.02,nt=.012,ot=R.x+P*.036,ht=R.z+H*.036,St=(Dt,Pt,Zt)=>[ot-Y*Dt*N+P*Zt,J+Pt*N*2,ht-rt*Dt*N+H*Zt],Qt=_/t.length,ut=1/t.length,_t=e.length/3;for(let[Dt,Pt]of[[-1,0],[1,0],[1,1],[-1,1]])u(St(-Dt,Pt,nt),[P,0,H],[Qt+ut*(Dt*.5+.5),Pt],[3,0,_,0],b);o.push(_t,_t+1,_t+2,_t,_t+2,_t+3),_t=e.length/3;for(let[Dt,Pt]of[[-1,0],[1,0],[1,1],[-1,1]])u(St(-Dt,Pt,-nt),[-P,0,-H],[0,Pt],[4,0,_,0],b);o.push(_t,_t+2,_t+1,_t,_t+3,_t+2),_t=e.length/3;let Ot=[[-1,0],[1,0],[1,1],[-1,1]],zt=[[0,-1,0],[Y,0,rt],[0,1,0],[-Y,0,-rt]];for(let Dt=0;Dt<4;Dt++){let Pt=Ot[Dt],Zt=Ot[(Dt+1)%4],$t=zt[Dt];_t=e.length/3,u(St(-Pt[0],Pt[1],nt),$t,[0,Pt[1]],[4,0,_,0],b),u(St(-Zt[0],Zt[1],nt),$t,[0,Zt[1]],[4,0,_,0],b),u(St(-Zt[0],Zt[1],-nt),$t,[0,Zt[1]],[4,0,_,0],b),u(St(-Pt[0],Pt[1],-nt),$t,[0,Pt[1]],[4,0,_,0],b),o.push(_t,_t+2,_t+1,_t,_t+3,_t+2)}}let T=I=>{let R=4*I*(1-I);return[v[0][0]+(v[1][0]-v[0][0])*I,v[0][1]+(v[1][1]-v[0][1])*I-.06-h*R,v[0][2]+(v[1][2]-v[0][2])*I]},L=i?10:20,A=e.length/3;for(let I=0;I<=L;I++){let R=T(I/L);u([R[0],R[1]+.009,R[2]],[-b[0],0,-b[1]],[0,0],[1,0,_,0],b),u([R[0],R[1]-.009,R[2]],[-b[0],0,-b[1]],[0,0],[1,0,_,0],b)}for(let I=0;I<L;I++){let R=A+I*2;o.push(R,R+1,R+2,R+2,R+1,R+3)}let C=32;for(let I=0;I<C;I++){let R=(I+.06)/C,F=(I+.94)/C,V=T(R),k=T(F),U=T((R+F)/2),z=.27;A=e.length/3,u(V,[-b[0],0,-b[1]],[0,0],[2,0,_,I],b),u(k,[-b[0],0,-b[1]],[1,0],[2,0,_,I],b),u([U[0],U[1]-z,U[2]],[-b[0],0,-b[1]],[.5,1],[2,1,_,I],b),o.push(A,A+2,A+1)}});let f=new Ae,d=(m,_,y)=>f.setAttribute(m,new we(_,y));d("position",e,3),d("normal",n,3),d("uv",s,2),d("a",r,4),d("d",a,2),f.setIndex(o);let g={uMirror:Oi,uT:{value:0},uSira:{value:1},uNo:{value:cM(t.length-1)}},x=new ce({side:De,uniforms:g,vertexShader:`attribute vec4 a; attribute vec2 d; uniform float uT; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying vec4 vA; varying float vY;
void main(){ vec3 p = position, n = normal; float ruz = .6+.4*sin(uT*.7+p.x*.05);
  if (a.x > .5 && a.x < 2.5){ float f = uT*5.4-dot(p.xz, vec2(-d.y, d.x))*2.2, s = sin(f)*.62+sin(f*1.71+a.w*1.3)*.38; p.xz += d*((.05+.075*s)*a.y+.018*sin(uT*2.1+a.z))*ruz; p.y += .035*a.y*s*s*ruz; n = normalize(n+vec3(-d.y, .35, d.x)*s*.45*a.y); }
  vN = n; vP = p; vU = uv; vA = a; vY = uv.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:He+`uniform float uMirror, uSira; uniform sampler2D uNo; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying vec4 vA; varying float vY;
void main(){ vec3 n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; if (vA.x < .5 || vA.x > 2.5) n = normalize(vN); vec3 alb; const vec3 OR = vec3(1.42,.33,.045), WH = vec3(1.02,1.03,1.05); bool dama = vA.z < .5; float sira = step(abs(vA.z-uSira), .5), tek = mod(floor(vA.w+.5), 2.);
  if (vA.x < .5){ float b = step(.5, fract(vY*2.1)); alb = mix(dama ? vec3(.045) : OR, WH, b); }                                       // direk
  else if (vA.x < 1.5) alb = vec3(.10,.09,.08);                                                                                       // ip
  else if (vA.x < 2.5){ alb = dama ? mix(vec3(.05), WH, tek) : mix(mix(vec3(.62,.70,.76), OR, sira), WH, tek); alb *= .94+.12*vU.y; }      // flama: s\u0131radaki kap\u0131 turuncu
  else if (vA.x < 3.5) alb = texture2D(uNo, vU).rgb*1.02;
  else alb = mix(vec3(.30,.26,.21), vec3(.92,.94,.97), smoothstep(.5, .9, n.y));
  float ao = mix(.62, 1., smoothstep(-.02, .22, vP.y)); vec3 is = amb(n); if (vA.x > 1.5 && vA.x < 2.5) is = mix(is, amb(-n), .38);     // ince kuma\u015F arkadan da \u0131\u015F\u0131k ge\xE7irir
  gl_FragColor = vec4(haze(alb*is*ao, length(vP-cameraPosition)), 1.); }`}),p=new ie(f,x);return p.frustumCulled=!1,i||p.layers.enable(an),p.userData={U:g,q:t,ucgen:o.length/3},p}var{clamp:Ff,smooth:$m}=bn,Bf=i=>(i%un+un)%un,Io=[255,106,43],hM=[238,246,248],jm=.028;function uM(){let i=a=>a[0].toLocaleUpperCase("tr")+a.slice(1),t=Nf().map(a=>{let o=Bf(a.a-mn);return{q:o,q1:o+a.len*.72,ad:i((a.R<14?"keskin ":a.R>24?"hafif ":"")+(a.sign>0?"sa\u011Fa":"sola"))}}),e=Ge,n=rn,s=ye,r=(a,o,l,c)=>{let h=Bf(a-mn);t.push({q:h,q1:h+Ce(o,a),ad:l,s:c})};return r(e.s-e.len,e.s,"Rampa"),r(s.s0,s.s1,"K\u0131r\u0131k buz",1),r(n.s-n.len,n.s,"K\xFC\xE7\xFCk rampa"),t.sort((a,o)=>a.q-o.q)}function Qm({harita:i,yol:t}){let e=i.querySelector("canvas"),n=i.querySelector("svg"),s=t.querySelector("canvas"),[r,a]=t.querySelectorAll("span"),o=e.getContext("2d"),l=s.getContext("2d"),c=()=>Math.min(window.devicePixelRatio||1,2),h=uM(),u=Uf(),{X:f,Z:d,N:g,ds:x}=Sn,p=1e9,m=-1e9,_=1e9,y=-1e9;for(let N=0;N<g;N++)p=Math.min(p,f[N]),m=Math.max(m,f[N]),_=Math.min(_,d[N]),y=Math.max(y,d[N]);let M=[];for(let N=0;N<g;N+=2){let J=ge(N*x),nt=dr(J.x,J.z);M.push(Ff(Math.max(nt[0],nt[1])*2-.5,0,1))}let b=0,S=0,v=1,T=0,L=0,A=0,C=0,I=-1,R={sira:1,ref:null,ilk:null,tur:[],lap:0},F=u.map(N=>N.toFixed(1)).join(" "),V=(N,J)=>[T-N*v,L-J*v];function k(){let N=i.clientWidth,J=i.clientHeight,nt=s.clientWidth,ot=s.clientHeight,ht=c();if(N&&J&&(N!==b||J!==S)){b=N,S=J,e.width=Math.round(N*ht),e.height=Math.round(J*ht);let St=14;v=Math.min((N-St*2)/(m-p),(J-St*2)/(y-_)),T=N/2+(p+m)/2*v,L=J/2+(_+y)/2*v,I=-1}nt&&ot&&(nt!==A||ot!==C)&&(A=nt,C=ot,s.width=Math.round(nt*ht),s.height=Math.round(ot*ht))}function U(){let N=o,J=c(),nt=ut=>V(f[ut%g],d[ut%g]);N.setTransform(J,0,0,J,0,0),N.clearRect(0,0,b,S),N.lineJoin=N.lineCap="round";let ot=Ff(v*4.6*1.25,3.4,7.5);N.beginPath();for(let ut=0;ut<=g;ut+=2){let _t=nt(ut);ut?N.lineTo(_t[0],_t[1]):N.moveTo(_t[0],_t[1])}N.closePath(),N.strokeStyle="rgba(4,20,26,.72)",N.lineWidth=ot+3,N.stroke(),N.lineCap="butt",N.lineWidth=ot;for(let ut=0;ut<g;ut+=2){let _t=nt(ut),Ot=nt(ut+2),zt=M[ut/2|0],Dt=[104+134*zt,178+68*zt,196+52*zt].map(Math.round),Pt=Ot[0]-_t[0],Zt=Ot[1]-_t[1];N.strokeStyle="rgb("+Dt.join(",")+")",N.beginPath(),N.moveTo(_t[0]-Pt*.15,_t[1]-Zt*.15),N.lineTo(Ot[0]+Pt*.15,Ot[1]+Zt*.15),N.stroke()}let ht=(ut,_t,Ot,zt)=>{let Dt=ge(ut,-_t),Pt=ge(ut,_t),Zt=V(Dt.x,Dt.z),$t=V(Pt.x,Pt.z);N.strokeStyle=Ot,N.lineWidth=zt,N.beginPath(),N.moveTo(Zt[0],Zt[1]),N.lineTo($t[0],$t[1]),N.stroke()},St=(ot+1)/2/v;N.lineWidth=ot,N.strokeStyle="rgb("+Io.join(",")+")",N.setLineDash([2.4,1.9]),N.beginPath();let Qt=14;for(let ut=0;ut<=Qt;ut++){let _t=ge(ye.s0+Ce(ye.s1,ye.s0)*ut/Qt),Ot=V(_t.x,_t.z);ut?N.lineTo(Ot[0],Ot[1]):N.moveTo(Ot[0],Ot[1])}N.stroke(),N.setLineDash([]);for(let ut of[Ge.s,rn.s])ht(ut,St,"rgb("+Io.join(",")+")",2);ht(mn,St+2/v,"#fff",4.4),ht(mn,St+2/v,"#10181d",1.8),u.forEach((ut,_t)=>{let Ot=ge(mn+ut),zt=V(Ot.x,Ot.z),Dt=_t+1,Pt=R.sira===Dt,Zt=R.sira>Dt||R.sira===0;N.beginPath(),N.arc(zt[0],zt[1],Pt?4.4:3.2,0,6.3),N.fillStyle=Pt?"#fff":Zt?"#3c7f8d":"#fff",N.fill(),N.lineWidth=Pt?2.4:1.5,N.strokeStyle=Pt?"rgb("+Io.join(",")+")":"rgba(4,20,26,.9)",N.stroke()}),I=R.sira}let z=0,O=1;function P(N){let J=l,nt=c(),ot=A,ht=C,St=ot/2,Qt=ht-5;J.setTransform(nt,0,0,nt,0,0),J.clearRect(0,0,ot,ht),J.lineJoin="round";let ut=ge(N.s+5),_t=ut.tx*N.fx+ut.tz*N.fz,Ot=ut.tx*-N.fz+ut.tz*N.fx,zt=(Wt,re,G,ue,jt)=>{let Ft=Wt.length,ft=Wt[Ft-1],xe=Wt[Math.max(0,Ft-4)],Rt=ft[0]-xe[0],Bt=ft[1]-xe[1],D=Math.hypot(Rt,Bt)||1;Rt/=D,Bt/=D;let E=X=>{let ct=[],it=[];for(let K=0;K<Ft;K++){let et=Wt[Math.max(0,K-1)],pt=Wt[Math.min(Ft-1,K+1)],mt=pt[0]-et[0],B=pt[1]-et[1],Q=Math.hypot(mt,B)||1;mt/=Q,B/=Q;let lt=re*Wt[K][2]+X;ct.push([Wt[K][0]+B*lt,Wt[K][1]-mt*lt]),it.push([Wt[K][0]-B*lt,Wt[K][1]+mt*lt])}J.beginPath(),ct.forEach((K,et)=>et?J.lineTo(K[0],K[1]):J.moveTo(K[0],K[1]));let at=G+X*1.5,j=ue+X*1.6;J.lineTo(ft[0]+Bt*at,ft[1]-Rt*at),J.lineTo(ft[0]+Rt*j,ft[1]+Bt*j),J.lineTo(ft[0]-Bt*at,ft[1]+Rt*at);for(let K=Ft-1;K>=0;K--)J.lineTo(it[K][0],it[K][1]);J.closePath()};E(1.7),J.fillStyle="rgba(4,20,26,.66)",J.fill(),E(0),J.fillStyle=jt,J.fill()};z=_t<(z===2?-.2:-.42)?2:_t<(z?.68:.55)?1:0,R.kip=z,Math.abs(Ot)>.15&&(O=Ot>=0?1:-1);let Dt="rgb("+Io.join(",")+")";if(z===1){let Wt=O,re=ht*.27,G=ht*.3,ue=St-Wt*re*.75,jt=[[ue,Qt,1],[ue,G+re,1]];for(let Ft=1;Ft<=8;Ft++){let ft=Math.PI/2*Ft/8;jt.push([ue+Wt*re*(1-Math.cos(ft)),G+re-re*Math.sin(ft),1])}for(let Ft=1;Ft<=4;Ft++)jt.push([ue+Wt*re*(1+.14*Ft),G,1]);return zt(jt,ot*.042,ot*.085,ot*.098,Dt),[Wt>0?"Sa\u011Fa d\xF6n":"Sola d\xF6n",""]}if(z===2){let Wt=O,re=ht*.2,G=[];G.push([St-Wt*re,Qt,1]),G.push([St-Wt*re,ht*.46,1]);for(let ue=1;ue<=9;ue++){let jt=Math.PI*ue/9;G.push([St-Wt*re*Math.cos(jt),ht*.46-re*Math.sin(jt),1])}return G.push([St+Wt*re,ht*.62,1]),zt(G,ot*.036,ot*.078,ot*.09,Dt),["Geri d\xF6n",""]}let Pt=Ff(12+N.v*2,22,38),Zt=20,$t=(ht-20)/(Pt/(1+Pt*jm)),Fe=[],he=0;for(let Wt=0;Wt<=12;Wt++){let re=Math.round((N.s+Pt*Wt/12)/x)%g;he=Math.max(he,Math.abs(Sn.K[(re+g)%g]))}for(let Wt=0;Wt<Zt;Wt++){let re=1+(Pt-1)*Wt/(Zt-1),G=ge(N.s+re,N.d*(1-$m(0,14,re))),ue=G.x-N.x,jt=G.z-N.z,Ft=ue*-N.fz+jt*N.fx,ft=ue*N.fx+jt*N.fz,xe=1/(1+Math.max(ft,-5)*jm),Rt=St+Ft*$t*xe,Bt=Math.max(9,Qt-ft*$t*xe),D=.45+.55*xe,E=Fe[Wt-1],X=ot*.1+5,ct=Rt<X?X:Rt>ot-X?ot-X:Rt;if(E&&ct!==Rt){let it=(ct-E[0])/(Rt-E[0]||1);Fe.push([ct,E[1]+(Bt-E[1])*it,D]);break}Fe.push([ct,Bt,D])}let Ze=$m(1/30,1/13,he);return zt(Fe,ot*.047,ot*.088,ot*.098,"rgb("+hM.map((Wt,re)=>Math.round(Wt+(Io[re]-Wt)*Ze)).join(",")+")"),null}function H(N,J){for(let ot of h){if(N>ot.q1)continue;let ht=ot.q-N;return ht<7?[ot.ad,""]:ht>75?["D\xFCz",""]:[ot.ad,Math.round(ht/5)*5+" m"]}let nt=un-N;return nt>75?["D\xFCz",""]:[J?"Biti\u015F":"Tur sonu",Math.max(5,Math.round(nt/5)*5)+" m"]}let Y="",rt=0;return{S:R,KAPI:u,OLAY:h,boyut:k,zemin:N=>M[Math.round(Bf(mn+N)/x)%g>>1],basla(N){let J=N&&N.k===F?N:{};R.sira=u.length?1:0,R.tur=[],R.lap=1,R.ref=J.u||null,R.ilk=J.i||null,I=-1},kayit(){let N=J=>J&&{l:+J.l.toFixed(3),a:J.a.map(nt=>+nt.toFixed(3))};return R.ref||R.ilk?{k:F,u:N(R.ref),i:N(R.ilk)}:void 0},tur(N){let J=R.lap++===1?"ilk":"ref";R.tur.length===u.length&&(!R[J]||N<R[J].l)&&(R[J]={l:N,a:R.tur}),R.tur=[],R.sira=u.length?1:0},kapi(N,J){let nt=R.sira;if(!nt||N<u[nt-1])return null;R.tur.push(J),R.sira=nt<u.length?nt+1:0;let ot=R.lap===1?R.ilk:R.ref||R.ilk;return{n:nt,sure:J,fark:ot?J-ot.a[nt-1]:null}},kare(N,J=!0){if(!J||((!b||!A||++rt%30===0)&&k(),!b||!A))return;I!==R.sira&&U();let nt=V(N.x,N.z);n.style.transform="translate("+nt[0].toFixed(1)+"px,"+nt[1].toFixed(1)+"px) rotate("+(Math.atan2(-N.yon[0],N.yon[1])*57.2958).toFixed(1)+"deg)";let ot=P(N)||H(N.q,N.son);ot[0]+ot[1]!==Y&&(Y=ot[0]+ot[1],r.textContent=ot[0],a.textContent=ot[1]&&" "+ot[1])}}}var We={BOYA:0,SIYAH:1,PSIYAH:2,LASTIK:3,CELIK:4,ALU:5,EKIRMIZI:6,EMAVI:7,EALTIN:8,GRI:9,CAM:10,CAMS:11,LENS:12,LED:13,STOP:14,SINYAL:15,JANT:16,VURGU:17,YAYT:18,KROM:19,KARBON:20,PIRINC:21,KIRMIZI:22,KABLO:23,ETIKET:24,KUMAS:25,TURUNCU:26,SARI:27,AHSAP:28,ICMAT:29,KASK:30,YESIL:31,HARF:32,ZIMPARA:33,MAVIP:34},pr=[[.6,.1,.03,.42,0,1],[.021,.0215,.0235,.5,0,0],[.01,.0105,.012,.2,0,.6],[.03,.03,.0315,.74,0,0],[.46,.455,.45,.3,1,0],[.76,.77,.79,.26,1,0],[.78,.04,.026,.24,1,.2],[.02,.115,.56,.24,1,.2],[1,.44,.058,.24,1,.2],[.115,.12,.13,.36,1,0],[.0045,.006,.008,.06,0,1],[.02,.03,.035,.04,0,1],[.55,.57,.6,.1,0,1],[.95,.95,.92,.2,0,.5],[.36,.008,.006,.12,0,1],[.8,.22,.01,.12,0,1],[.76,.765,.76,.36,0,.35],[.8,.8,.76,.36,0,.6],[.7,.7,.7,.3,0,.7],[.86,.87,.88,.05,1,0],[.017,.0175,.019,.34,0,1],[.74,.52,.22,.28,1,0],[.52,.018,.014,.45,0,.15],[.012,.012,.013,.42,0,.2],[.5,.5,.5,.34,0,.5],[.03,.031,.035,.92,0,0],[.78,.17,.015,.5,0,.1],[.82,.5,.02,.48,0,.1],[.3,.165,.07,.62,0,.1],[.013,.0135,.015,.85,0,0],[.8,.8,.78,.25,0,1],[.045,.2,.06,.5,0,.1],[.56,.56,.54,.62,0,0],[.03,.031,.034,.88,0,0],[.02,.16,.55,.48,0,.1]];var t0=i=>{let t=String(+(+i).toFixed(4));return/[.e]/.test(t)?t:t+"."},fM=`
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
}`,dM=He+`
uniform samplerCube uEnv; uniform sampler2D uBoya, uKab, uParca, uGolge; uniform vec3 uAcc, uG; uniform float uBrake, uSnow, uMirror, uYer; uniform vec4 uAr; uniform vec4 uTk;
varying vec3 vP, vN, vL; centroid varying vec3 vLi; varying vec2 vUv; centroid varying float vA; flat varying int vM; flat varying int vE; uniform vec4 uLas; uniform vec3 uEks; uniform vec2 uKarY; uniform float uHiz;
#ifdef TEKER
varying vec3 vRd;
#endif
const vec4 MA[${pr.length}] = vec4[${pr.length}](${pr.map(i=>`vec4(${i.slice(0,4).map(t0)})`).join(",")});
const vec2 MB[${pr.length}] = vec2[${pr.length}](${pr.map(i=>`vec2(${i.slice(4,6).map(t0)})`).join(",")});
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
  vec4 a = MA[m]; vec2 b = MB[m]; vec3 alb = a.rgb; float ro = a.a, me = b.x, co = b.y, cr = .035, ao = clamp(vA, 0., 1.); vec3 em = vec3(0.), nc = n, nv0 = n;
  float fw = length(fwidth(vP))*1000.;                                        // bir pikselin mm kar\u015F\u0131l\u0131\u011F\u0131: ince doku uzakta s\xF6ner
  if (m == ${We.BOYA} || m == ${We.CAM}){ vec4 t = texture2D(uBoya, vUv);
#ifdef KABARTI
    if (m == ${We.BOYA}){ vec2 dx = dFdx(vUv), dy = dFdy(vUv); float h0 = texture2D(uKab, vUv).r, hx = texture2D(uKab, vUv+dx).r-h0, hy = texture2D(uKab, vUv+dy).r-h0; vec3 sx = dFdx(vP), sy = dFdy(vP), r1 = cross(sy, n), r2 = cross(n, sx); float D = dot(sx, r1); n = normalize(abs(D)*n-sign(D)*(hx*r1+hy*r2)*.00115); }
#endif
 if (m == ${We.BOYA}){ alb = t.rgb*t.rgb; ro = mix(.40, .55, t.a); co = mix(1., .25, t.a); cr = .02+.05*gur(l*.045)*gur(l*.13); float w = smoothstep(6., 1.5, fw)*.016; vec3 q = l*.055; nv0 = n; nc = normalize(n+w*(vec3(gur(q), gur(q+31.), gur(q+67.))-.5)); } }   // vakumla \xE7ekilmi\u015F kabuk: yans\u0131ma hafif\xE7e dalgalan\u0131r
  else if (m == ${We.ETIKET}){ vec4 t = texture2D(uParca, vUv); alb = t.rgb*t.rgb; }
  else if (m == ${We.VURGU}) alb = uAcc;
  else if (m == ${We.SIYAH}){ float q = gur(l*.55)-.5; ro += q*.16*smoothstep(3., .6, fw)+.05*(gur(l*.07)-.5); alb *= .88+.35*gur(l*.09); }
  else if (m == ${We.LASTIK}){ alb *= .75+.6*gur(l*.12); ro += .08*(gur(l*.4)-.5); }
  else if (m == ${We.KARBON}){ vec3 an = abs(vN); vec2 q = l.xy; vec2 c = floor(q/2.4); float k = mod(c.x+c.y*1., 4.) < 2. ? 1. : -1.; float s = smoothstep(2.2, .5, fw); alb *= 1.+.75*k*s; n = normalize(n+(k > 0. ? vec3(.10,0,0) : vec3(0,.10,0))*s); }
  else if (m == ${We.STOP}) em = alb*(.25+uBrake*4.2);
  else if (m == ${We.LED}) em = vec3(2.3,2.4,2.35);
  vec3 Li = max(vLi, vec3(0.));      // \u0131\u015F\u0131k \xFC\xE7genin i\xE7inden okunur (centroid): kenar pikselinde d\u0131\u015Fa ta\u015F\u0131p siyah nokta b\u0131rakmas\u0131n
#ifdef TEKER
  // d\xF6n\xFC\u015F bulan\u0131kl\u0131\u011F\u0131: h\u0131zl\u0131 d\xF6nen teker \xE7evresel ayr\u0131nt\u0131s\u0131n\u0131 yitirir, yaln\u0131z yar\u0131\xE7apa ve ene ba\u011Fl\u0131 g\xF6r\xFCn\xFCr
  float rr = length(vL.yz)*1000.; { vec3 rd = normalize(vRd), tg = cross(uEks, rd); n = normalize(n-tg*dot(n, tg)*uHiz); nc = n; float lu = max(ao, .05); float dis = smoothstep(uLas.x-uLas.y*1.3, uLas.x-uLas.y*.9, rr); float or_ = mix(lu, .60, uHiz*dis); Li *= or_/lu; ao = or_; if (m == ${We.HARF}) alb = mix(alb, vec3(.055), min(uHiz*1.08, 1.)); }
#endif
  if (uMirror > .5){      // buzdaki yans\u0131ma: ince ayr\u0131nt\u0131 yok, yaln\u0131z ortalama renk
#ifdef TEKER
    if (m == ${We.LASTIK}) alb = mix(alb, vec3(.60,.63,.67), .10+.25*uSnow);
#endif
  } else { // kar: tekerin di\u015Fleri aras\u0131na s\u0131k\u0131\u015F\u0131r, g\xF6vdenin alt\u0131na ve arkas\u0131na serpilir
    vec3 kp = l; float kar = 0., q = gur(kp*.055)*.46+gur(kp*.17)*.33+gur(kp*.55)*.21; vec3 kn = n;
#ifdef TEKER
    if (m == ${We.LASTIK} || m == ${We.HARF} || m == ${We.CELIK}){ float ol = 1.-smoothstep(uLas.x-uLas.y*.95, uLas.x-uLas.y*.12, rr), sr = smoothstep(uLas.x-uLas.y*2.6, uLas.x-uLas.y*1.05, rr); float s = mix(.10*ol+.03, .40*ol+.06, sr); float o = smoothstep(.84, 1.06, q*.80+s+uSnow*.50), sb = mix(.09, .24, sr); kar = mix(o, smoothstep(.40, 1.05, sb+uSnow*.62)*.50, min(uHiz*1.08, 1.)); }
    else { float s = smoothstep(uLas.z*.55, uLas.z, rr)*.10+.10*(1.-ao); kar = smoothstep(.86, 1.10, q*.75+s+uSnow*.40)*.85; kar = mix(kar, .12*uSnow, uHiz); }
#else
    { float al = 1.-smoothstep(uKarY.x, uKarY.y, l.y), ar = max(-dot(n, vec3(uAr.z, 0., uAr.w)), 0.), us = smoothstep(.55, .95, n.y);
#ifndef GOVDE
      al = .72; ar = .3;
#endif
      float s = al*(.30+.30*ar)+us*.07*(1.-al); kar = smoothstep(.80, 1.12, q*.80+s*(.55+.45*uSnow)+uSnow*.27)*(.55+.40*al); if (m == ${We.LED} || m == ${We.STOP} || m == ${We.LENS} || m == ${We.SINYAL}) kar *= .35; if (m == ${We.ICMAT}) kar *= .5; }
#endif
    if (kar > .004){ float e = gur(kp*.9)*.5+gur(kp*2.1)*.5; alb = mix(alb, vec3(.70,.735,.78)*(.82+.30*e), kar); ro = mix(ro, .78, kar); me *= 1.-kar; co *= 1.-kar; em *= 1.-.6*kar; n = normalize(n+(vec3(gur(kp*.8+9.), gur(kp*.8+27.), gur(kp*.8+51.))-.5)*.5*kar*smoothstep(2.5, .6, fw)); }
  }
  float nv = max(dot(n, V), .02), nvc = max(dot(nc, V), .02); vec3 R = reflect(-V, n), Rc = reflect(-V, nc);
  vec3 F0 = mix(vec3(m == ${We.BOYA} ? .004 : .04), alb, me), dif = alb*(1.-me)*Li*(1.+.35*alb*(1.-ao)); vec2 E = brdf(ro, nv); float so = clamp(pow(nv+ao, exp2(-16.*ro-1.))-1.+ao, 0., 1.); so = mix(so, 1., .06);
  vec3 c = dif+cevre(vP, R, ro)*(F0*E.x+E.y)*so;
  if (co > 0.){ float f0 = m == ${We.BOYA} ? .058 : .045, Fc = (f0+(1.-f0)*pow(1.-nvc, 5.))*co, sc = clamp(pow(nvc+ao, exp2(-16.*cr-1.))-1.+ao, 0., 1.); c = c*(1.-Fc)+cevre(vP, Rc, cr)*Fc*mix(sc, 1., .08); }
  c += em;
#ifdef CAMLI
  // saydam cam: yans\u0131ma + kenardan i\xE7eri y\xFCr\xFCyen k\u0131ra\u011F\u0131; kalan\u0131 arkas\u0131n\u0131 g\xF6sterir
  { float Fg = .075+.925*pow(1.-nvc, 5.), k = 1.-vUv.x, d = gur(l*.16)*.55+gur(l*.5)*.3+gur(l*1.3)*.15, b = smoothstep(.70, 1.18, k*(.62+uSnow*.35)+d*.60)*smoothstep(.0, .25, k); vec3 kr = vec3(.72,.76,.82)*Li*(.55+.6*d); b *= .82; c = cevre(vP, Rc, .03)*Fg*mix(1., .15, b)+kr*b; gl_FragColor = vec4(c, clamp(Fg+b+.13, 0., 1.)); return; }
#endif
  gl_FragColor = vec4(haze(c, length(cameraPosition-vP)), 1.);
}`,e0=i=>i>>1^-(i&1);function pM(i){let t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=t.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),s=4+e,r={};for(let a in n.p){let{o,v:l,f:c,s:h,n:u}=n.p[a],f=s+o,d=(C,I)=>{let R=new I(l*C);for(let F=0;F<C;F++){let V=0,k=f+F*2*l,U=k+l;for(let z=0;z<l;z++)V=V+e0(i[k+z]|i[U+z]<<8)|0,R[z*C+F]=V}return f+=2*C*l,R},g=C=>{let I=new Uint8Array(l*C);for(let R=0;R<C;R++){let F=0;for(let V=0;V<l;V++)F=F+e0(i[f+R*l+V])&255,I[V*C+R]=F}return f+=C*l,I},x=d(3,Int16Array),p=d(2,Int16Array),m=d(2,Uint16Array),_=g(2),y=g(5),M=l<65536?new Uint16Array(c*3):new Uint32Array(c*3),b=0;for(let C=0;C<c*3;C++){let I=0,R=0,F;do F=i[f++],I|=(F&127)<<R,R+=7;while(F&128);M[C]=b-I,I||b++}let S=new Float32Array(l*3),v=new Uint8Array(l*4),T=new Uint8Array(l*4),L=h/32767;for(let C=0;C<l*3;C++)S[C]=x[C]*L;for(let C=0;C<l;C++){for(let I=0;I<4;I++)v[C*4+I]=y[C*5+I];T[C*4]=y[C*5+4],T[C*4+1]=_[C*2],T[C*4+2]=_[C*2+1]}let A=new Ae;A.setAttribute("position",new Kt(S,3)),A.setAttribute("nr",new Kt(p,2,!0)),A.setAttribute("uv",new Kt(m,2,!0)),A.setAttribute("tt",new Kt(v,4,!0)),A.setAttribute("gm",new Kt(T,4,!1)),A.setIndex(new Kt(M,1)),r[a]=A}return{p:r,h:n,base:s}}async function mM(i){return i[0]===31&&i[1]===139?new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):i}function n0(i,t,e,n){let r=new as(24,{type:Mn}),a=new Pi(.3,9e3,r);a.layers.mask=e.layers.mask,a.position.copy(e.position);let o=i.autoClear;i.autoClear=!0,a.update(i,t),i.autoClear=o;let l=new Uint16Array(576*4),c=new Float32Array(576*4),h=()=>({A:Array.from({length:4},()=>[0,0,0,0]),b:[[0,0,0],[0,0,0],[0,0,0],[0,0,0]]}),u=h(),f=h(),d=(x,p,m,_)=>{let y=[1,p[0],p[1],p[2]];for(let M=0;M<4;M++){for(let b=0;b<4;b++)x.A[M][b]+=y[M]*y[b]*_;for(let b=0;b<3;b++)x.b[M][b]+=y[M]*m[b]*_}};for(let x=0;x<6;x++){i.readRenderTargetPixels(r,0,0,24,24,l,x);for(let p=0;p<l.length;p++)c[p]=ho.fromHalfFloat(l[p]);for(let p=0;p<24;p++)for(let m=0;m<24;m++){let _=2*(m+.5)/24-1,y=2*(p+.5)/24-1,M=Math.sqrt(1+_*_+y*y),b=1/(M*M*M),v=[[1,-y,-_],[-1,-y,_],[_,1,y],[_,-1,-y],[_,-y,1],[-_,-y,-1]][x].map(A=>A/M),T=(p*24+m)*4,L=[Math.min(c[T],4),Math.min(c[T+1],4),Math.min(c[T+2],4)];v[1]>0?(d(u,v,L,b),d(f,v,L,b)):d(f,v,n,b)}}r.dispose();let g=x=>{let p=x.A.map((m,_)=>[...m,...x.b[_]]);for(let m=0;m<4;m++){let _=m;for(let y=m+1;y<4;y++)Math.abs(p[y][m])>Math.abs(p[_][m])&&(_=y);[p[m],p[_]]=[p[_],p[m]];for(let y=0;y<4;y++)if(y!==m){let M=p[y][m]/p[m][m];for(let b=m;b<7;b++)p[y][b]-=M*p[m][b]}}return p.map((m,_)=>[m[4]/m[_],m[5]/m[_],m[6]/m[_]])};return{u:g(u),b:g(f)}}var Po=new W,gM=new W(0,1,0),qe=new W,ki=new W,zi=new W,vM=(i=255,t=255,e=255,n=255)=>{let s=new ni(new Uint8Array([i,t,e,n]),1,1);return s.needsUpdate=!0,s},xM=()=>{let t=new Uint8Array(32768),e=1234567;for(let s=0;s<t.length;s++)e=Math.imul(e^e>>>15,2246822519)+2654435769|0,t[s]=e>>>13&255;let n=new Vr(t,32,32,32);return n.format=rs,n.type=sn,n.minFilter=n.magFilter=Le,n.wrapS=n.wrapT=n.wrapR=Ei,n.unpackAlignment=1,n.generateMipmaps=!1,n.needsUpdate=!0,n},lh=class{constructor(t,e,n,s){this.rn=t,this.getir=s,this.hafif=!!s.hafif,this.arac={},this.bekler={},this.a=null,this.sec=null;let r=l=>new Jt().set(l[1][0],l[2][0],l[3][0],l[1][1],l[2][1],l[3][1],l[1][2],l[2][2],l[3][2]),a=l=>new W(...l);this.U={uEnv:{value:e},uGur:{value:xM()},uAcc:{value:a([.86,.85,.8])},uA0:{value:a(n.u[0])},uA1:{value:r(n.u)},uB0:{value:a(n.b[0])},uB1:{value:r(n.b)},uG:{value:a(n.g)},uBrake:{value:0},uSnow:{value:.35},uHiz:{value:0},uEks:{value:new W(1,0,0)},uMirror:Oi,uYer:{value:0},uAr:{value:new ee(0,0,0,1)},uParca:{value:vM(120,120,120)}},this.g=new ln,this.sw=[0,0,0,0],this.q=new gn,this.pv=null,this.boyaS=new Ci,this.boyaC=new Ps(-1,1,1,-1,0,1),this.boyaU={b:{value:null},c:{value:null},r0:{value:new W},r1:{value:new W}};let o=new ie(new is(2,2),new ce({uniforms:this.boyaU,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D b, c; uniform vec3 r0, r1; varying vec2 v; void main(){ vec3 m = texture2D(b, v).rgb; vec4 s = texture2D(c, v); vec3 k = mix(r0, r1, m.r); k = mix(k, vec3(.0095,.010,.0115), m.g); vec3 t = mix(s.rgb/12.92, pow((s.rgb+.055)/1.055, vec3(2.4)), step(.04045, s.rgb)); k = mix(k, t*.92, s.a); gl_FragColor = vec4(sqrt(k), m.b); }"}));o.frustumCulled=!1,this.boyaS.add(o)}async yukle(t){return this.arac[t]?this.arac[t]:this.bekler[t]?this.bekler[t]:this.bekler[t]=(async()=>{let e=this.hafif?"-h":"",n=h=>this.getir.bin("arac-"+t+h+".json").then(mM).then(pM),[s,r,a,o,l]=await Promise.all([n("-h"),this.hafif?null:n(""),...["b","c","y"].map(h=>this.getir.resim(t+"-"+h+e+".webp"))]),c=this.kur(r||s,r&&s,a,o,l);return c.id=t,this.arac[t]=c,c})().finally(()=>{delete this.bekler[t]})}kur({p:t,h:e},n,s,r,a){let o={h:e,b:s,c:r,gv:new ln,renk:""},l=s.image.width;o.rt=new Je(l,l,{depthBuffer:!1,generateMipmaps:!0,minFilter:yn,magFilter:Le,anisotropy:8});let c=e.golge,h=e.yuva,u=(m,_,y)=>{let M=new ni(Uint8Array.from(atob(m),b=>b.charCodeAt(0)),_,y,rs,sn);return M.minFilter=M.magFilter=Le,M.unpackAlignment=1,M.needsUpdate=!0,M};o.golge=u(c.d,c.nx,c.nz),o.golge.generateMipmaps=!0,o.golge.minFilter=yn,o.yuva=u(h.d,h.nf,h.ny),o.yuva.wrapS=Ei;let f={...this.U,uBoya:{value:o.rt.texture},uKab:{value:a},uGolge:{value:o.golge},uYuva:{value:o.yuva},uYuvaK:{value:0},uTk:{value:new ee(1,0,1,1)},uLas:{value:new ee(e.r,e.dis||5,e.rj||e.r*.6,0)},uKarY:{value:new Et(e.yw-e.r+40,e.yw+e.r*.75)}},d=(m,_={})=>new ce({uniforms:{...f,..._},defines:m,vertexShader:fM,fragmentShader:dM,side:De}),g=o.m=d({}),x=d({KABARTI:1,GOVDE:1}),p=(m,_)=>{let y=new ie(m,_),M=n&&Object.keys(t).find(S=>t[S]===m),b=M&&n.p[M]&&new ie(n.p[M],_);b?(b.layers.set(an),b.matrix=y.matrix):!n&&(m===t.govde||m===t.cam||_.defines.TEKER)&&y.layers.enable(an);for(let S of[y,b])S&&(S.frustumCulled=!1,S.matrixAutoUpdate=!1,o.gv.add(S),_.transparent&&(S.renderOrder=5));return y};if(p(t.govde,x),t.cam){let m=d({CAMLI:1});m.transparent=!0,m.depthWrite=!1,m.blending=Jr,m.blendSrc=sr,m.blendDst=rr,m.blendSrcAlpha=sc,m.blendDstAlpha=sr,p(t.cam,m)}return o.w=[0,1,2,3].map(m=>{let _=m<2?"on":"arka",y={value:new ee(1,0,m%2?-1:1,e.hw*.001)},M={value:0},b={value:new W(1,0,0)},S=p(t["teker_"+_]||t.teker,d({TEKER:1},{uTk:y,uYuvaK:{value:m<2?0:1},uHiz:M,uEks:b})),v={t:S,tk:y,hz:M,ek:b,e:void 0,iki:{}};t["porya_"+_]&&(v.porya=p(t["porya_"+_],g));for(let T in e.bag[_])!T.startsWith("amor")&&t[T]&&!(e.dingil&&(T==="rot"||T==="saft"))&&(v.iki[T]=p(t[T],g));return v.am=["amor","amor2"].filter(T=>e.bag[_][T]).map(T=>({k:T,o:[p(t["amU_"+_],g),p(t["amA_"+_],g),p(t["yay_"+_],g)]})),v}),e.dingil&&(o.din=["on","arka"].map(m=>{let _=e.bag[m],y={o:p(t["dingil_"+m],g),iki:{}};m==="on"&&t.cekme&&(y.cek=p(t.cekme,g));for(let M of["saft","rot"])_[M]&&t[M]&&(y.iki[M]=p(t[M],g));return y})),o.gv.visible=!1,this.g.add(o.gv),o}boya(t,e,n){let s=[...e,...n].join();if(t.renk===s)return;t.renk=s;let r=this.rn,a=this.boyaU;a.b.value=t.b,a.c.value=t.c,a.r0.value.set(...e),a.r1.value.set(...n);let o=r.getRenderTarget(),l=r.autoClear;r.setRenderTarget(t.rt),r.autoClear=!1,r.render(this.boyaS,this.boyaC),r.setRenderTarget(o),r.autoClear=l}hazir(t){return!!this.arac[t]}kay(t){let e=this.sec,n=this.a&&this.a.fiz;if(!e||!n)return[0,0];let s=e.kayma||(e.kayma=[e.h.tw*.001-n.tw,e.h.wb*.001-n.wb]);return[t%2?-s[0]:s[0],t<2?s[1]:-s[1]]}showAll(t){for(let e in this.arac)this.arac[e].gv.visible=t||this.arac[e]===this.sec}setCar(t,e,n){this.a=t,this.col=e||this.col,this.acc=n||this.acc;let s=this.arac[t.id];if(!s)return this.sec=null,this.showAll(!1),this.yukle(t.id).then(()=>{this.a===t&&(this.setCar(t),this.geldi&&this.geldi(t.id))},r=>{console.warn(r),this.a===t&&this.gelmedi&&this.gelmedi(t.id)}),!1;this.sec=s,this.golgeAl&&this.golgeAl(s.golge),this.showAll(!1),this.boya(s,this.col,this.acc),this.U.uAcc.value.set(...this.acc);for(let r of s.w)r.h=void 0;return this.pv=null,this.sw=[0,0,0,0],!0}_iki(t,e,n,s){qe.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]);let r=qe.length();qe.divideScalar(r),ki.crossVectors(qe,gM).normalize(),zi.crossVectors(ki,qe);let a=r/s;t.matrix.set(qe.x*a,zi.x,ki.x,e[0],qe.y*a,zi.y,ki.y,e[1],qe.z*a,zi.z,ki.z,e[2],0,0,0,1)}update(t,e,n=0){let s=this.sec;if(!s)return;let r=this.g,a=this.a,o=a.fiz,l=s.h,c=.001;r.position.set(t.p[0],t.p[1],t.p[2]),r.quaternion.set(t.q[0],t.q[1],t.q[2],t.q[3]);let h=this.U;h.uBrake.value+=((t.brk>.1?1:0)-h.uBrake.value)*Math.min(1,e*18),h.uYer.value=n,Po.set(0,0,1).applyQuaternion(r.quaternion);{let f=Math.hypot(Po.x,Po.z)||1;h.uAr.value.set(t.p[0],t.p[2],Po.x/f,Po.z/f)}for(let f=0;f<4;f++){let d=s.w[f],g=t.wh[f].e;d.h=d.h===void 0?g:d.h+(g-d.h)*Math.min(1,e*45)}{let f=0;for(let d of s.w)f=Math.max(f,d.h-o.e0-(l.pay||60)*c);for(let d of s.w)d.e=d.h-f;f>0&&(zi.set(0,f,0).applyQuaternion(r.quaternion),r.position.add(zi))}let u=l.dingil?[0,1].map(f=>{let d=o.drop+s.w[f*2].e,g=o.drop+s.w[f*2+1].e,x=Math.atan2(d-g,2*l.tw*c);return{y:(d+g)/2,a:x,c:Math.cos(x),s:Math.sin(x)}}):null;for(let f=0;f<4;f++){let d=s.w[f],g=f%2?-1:1,x=f<2,p=x?"on":"arka",m=l.bag[p],_=(x?l.wb:-l.wb)*c,y=u&&u[x?0:1],M=y?y.y+g*y.s*l.tw*c:o.drop+d.e,b=M-l.yw*c,S=x?t.steer:0,v=Math.cos(S),T=Math.sin(S),L=g*l.tw*c*(y?y.c:1),A=y?y.a:g*-(d.e-o.e0)*(l.kamber||0),C=Math.cos(A),I=Math.sin(A),R=t.wh[f].ang,F=Math.cos(R),V=Math.sin(R),k=[C*v,-I,C*T,I*v,C,I*T,-T,0,v];d.porya&&d.porya.matrix.set(k[0]*g,k[1],k[2],L,k[3]*g,k[4],k[5],M,k[6]*g,k[7],k[8],_,0,0,0,1);{let P=g>0?1:-1,H=F,Y=V*P,rt=[P,0,0,0,H,-Y,0,P*Y,P*H];if(d.t.matrix.set(k[0]*rt[0]+k[1]*rt[3]+k[2]*rt[6],k[0]*rt[1]+k[1]*rt[4]+k[2]*rt[7],k[0]*rt[2]+k[1]*rt[5]+k[2]*rt[8],L,k[3]*rt[0]+k[4]*rt[3]+k[5]*rt[6],k[3]*rt[1]+k[4]*rt[4]+k[5]*rt[7],k[3]*rt[2]+k[4]*rt[5]+k[5]*rt[8],M,k[6]*rt[0]+k[7]*rt[3]+k[8]*rt[6],k[6]*rt[1]+k[7]*rt[4]+k[8]*rt[7],k[6]*rt[2]+k[7]*rt[5]+k[8]*rt[8],_,0,0,0,1),d.tk.value.set(H,Y,P,l.hw*c),d.ek.value.set(k[0],k[3],k[6]).applyQuaternion(r.quaternion),e>0){let N=Math.abs(R-(d.a0??R))/e/60,J=Math.min(1,Math.max(0,(N*(l.nd||20)/6.283-.35)/1.9));d.a0=R,d.hz.value+=(J*J*(3-2*J)*.9-d.hz.value)*Math.min(1,e*14)}}let U=(P,H=g)=>[P[0]*H*c,P[1]*c,P[2]*c],z=(P,H=g)=>{let Y=P[0]*H*c,rt=(P[1]-l.yw)*c;return[Y*y.c-rt*y.s,y.y+Y*y.s+rt*y.c,P[2]*c]},O=P=>{let H=(P[0]-l.tw)*g*c,Y=P[2]*c-_;return[L+H*v+Y*T,P[1]*c+b,_-H*T+Y*v]};for(let P in d.iki){let H=U(m[P][0]),Y=y?z(m[P][1]):P==="rot"?O(m[P][1]):[m[P][1][0]*g*c,m[P][1][1]*c+b,m[P][1][2]*c];P==="rot"&&(H[0]-=S*.022),this._iki(d.iki[P],H,Y,l.boy[P]*c)}for(let{k:P,o:H}of d.am){let Y=m[P],rt=U(Y[0]),N=y?z(Y[1]):U(Y[1]);y||(N[1]+=b*(Y[1][0]-m.alt[0][0])/(m.alt[1][0]-m.alt[0][0])),qe.set(rt[0]-N[0],rt[1]-N[1],rt[2]-N[2]);let J=qe.length();qe.divideScalar(J),ki.set(-qe.z*qe.x,-qe.z*qe.y,1-qe.z*qe.z).normalize(),zi.crossVectors(qe,ki);let[nt,ot]=l.yay[p].map(St=>St*c),ht=(St,Qt,ut)=>St.matrix.set(zi.x,qe.x*ut,ki.x,Qt[0],zi.y,qe.y*ut,ki.y,Qt[1],zi.z,qe.z*ut,ki.z,Qt[2],0,0,0,1);ht(H[0],rt,1),ht(H[1],N,1),ht(H[2],[N[0]+qe.x*ot,N[1]+qe.y*ot,N[2]+qe.z*ot],Math.max(.2,(J-nt-ot)/(l.yayL[p]*c))*l.yayL[p])}if(y&&!(f%2)){let P=s.din[x?0:1];P.o.matrix.set(y.c,-y.s,0,0,y.s,y.c,0,y.y,0,0,1,_,0,0,0,1);let H=-.029*T;P.cek&&P.cek.matrix.set(y.c,-y.s,0,H*y.c,y.s,y.c,0,y.y+H*y.s,0,0,1,_,0,0,0,1);for(let Y in P.iki){let rt=z(m[Y][1],1);Y==="rot"&&(rt[0]+=H*y.c,rt[1]+=H*y.s),this._iki(P.iki[Y],U(m[Y][0],1),rt,l.boy[Y]*c)}}}}};var i0={u:[[.3439,.3295,.3192],[.1522,.1413,.1529],[.0455,.2868,.7239],[-.1074,-.1238,-.1478]],b:[[.3299,.4049,.5546],[.0761,.0706,.0764],[.0608,.1379,.2803],[-.0537,-.0619,-.0739]]};var ch=class{constructor(t=2600){this.max=t,this.n=0;let e=()=>new Float32Array(t);this.x=e(),this.y=e(),this.z=e(),this.vx=e(),this.vy=e(),this.vz=e(),this.l=e(),this.L=e(),this.s=e(),this.k=new Uint8Array(t),this.r=e();let n=new vi;n.setAttribute("position",new Kt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(t*4),this.B=new Float32Array(t*4),this.C=new Float32Array(t*3);let s=(a,o)=>{let l=new xn(a,o);return l.setUsage(jr),l};this.a=s(this.A,4),this.b=s(this.B,4),this.c=s(this.C,3),n.setAttribute("a",this.a),n.setAttribute("b",this.b),n.setAttribute("c",this.c),n.instanceCount=0,this.g=n;let r=new ce({transparent:!0,depthWrite:!1,blending:Jr,blendSrc:sr,blendDst:rr,uniforms:{tB:{value:null}},vertexShader:`attribute vec4 a; attribute vec4 b; attribute vec3 c; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; varying float vY; void main(){ vec4 q = viewMatrix*vec4(a.xyz, 1.); float s = sin(b.y), k = cos(b.y); vec2 e = mat2(k, s, -s, k)*position.xy;
      if (b.z > .5){ vec3 v = mat3(viewMatrix)*c; vec2 d = normalize(v.xy+1e-4); float l = 1.+min(length(v)*b.w, 7.); e = d*position.y*l+vec2(d.y, -d.x)*position.x*.55; } q.xy += e*a.w; vY = a.y+(transpose(mat3(viewMatrix))*vec3(e*a.w, 0.)).y; vU = position.xy; vB = b; vD = -q.z; vH = a.y; gl_Position = projectionMatrix*q; }`,fragmentShader:He+`uniform sampler2D tB; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; varying float vY; void main(){ float r = length(vU); if (r > 1.) discard; float a; vec3 c;
        if (vB.z < .5){ vec3 n = texture2D(tB, vU*.13+vB.y*.37).rgb; float d = 1.-r; a = smoothstep(0., .75, d)*(.30+1.1*smoothstep(.32, .70, n.r+(n.g-.5)*.5)); a *= vB.x*smoothstep(-.002, .055, vY); c = vec3(.90,.93,.96)*(AMB_UP*.80+AMB_SD*.32); }
        else if (vB.z < 1.5){ a = smoothstep(1., .6, r)*vB.x; c = vec3(1.05,1.10,1.15)*AMB_UP; }
        else { a = smoothstep(1., .3, r)*vB.x*.75; c = mix(vec3(.10,.17,.20), vec3(.80,.92,1.05)*AMB_UP*1.25, .35+.65*smoothstep(.75, .2, length(vU-vec2(-.25,.3)))); }
        a *= smoothstep(.10, .45, vD); a = clamp(a, 0., 1.); if (a < .004) discard; gl_FragColor = vec4(haze(c, vD)*a, a); }`});this.o=new ie(n,r),this.o.frustumCulled=!1,this.o.renderOrder=6,this.o.layers.enable(an),this.acc=[0,0,0,0],this.sun=0}put(t,e,n,s,r,a,o,l,c){let h=this.n;h>=this.max?h=Math.floor(Math.random()*this.max):this.n++,this.x[h]=t,this.y[h]=e,this.z[h]=n,this.vx[h]=s,this.vy[h]=r,this.vz[h]=a,this.s[h]=o,this.l[h]=0,this.L[h]=l,this.k[h]=c,this.r[h]=Math.random()*6.283}wheel(t,e){let n=Math.random;for(let s=0;s<4;s++){let r=t.wh[s];if(!r.on||r.t<0){this.acc[s]=0;continue}let a=r.slip,o=t.speed,l=r.t===2?2.2:r.t===1||r.t===3?1.05:.55,c=(Math.max(0,a-.7)*22+(r.t===2?o*7:o*.9))*l;c=Math.min(c,230),this.acc[s]+=c*e;let h=Math.floor(this.acc[s]);this.acc[s]-=h,h>9&&(h=9);let u=t.R,f=u[2],d=u[8],g=u[0],x=u[6];for(let p=0;p<h;p++){let m=-r.sx*(.1+.34*n()),_=-r.sy*(.12+.3*n()),y=.22+.1*a,M=t.v[0]*.3+f*m+g*_+(n()-.5)*y,b=t.v[2]*.3+d*m+x*_+(n()-.5)*y,S=.25+n()*(.35+.2*Math.min(6,a))*(r.t===2?1.35:1),v=n(),T=(n()-.5)*.06,L=(n()-.5)*.06;v<.68?this.put(r.gx+T,.012+r.gy,r.gz+L,M,S*.75,b,.02+.03*n(),.45+.75*n(),0):this.put(r.gx+T,.012+r.gy,r.gz+L,M*1.35,S*1.5,b*1.35,.0022+.0042*n()**2,.35+.5*n(),1)}}}puff(t,e,n,s,r,a,o){let l=Math.random;for(let c=0;c<a;c++){let h=l()*6.283,u=o*(.4+l());this.put(t+Math.cos(h)*.09,e+.015,n+Math.sin(h)*.09,s*.35+Math.cos(h)*u,.2+l()*o*.55,r*.35+Math.sin(h)*u,.03+.05*l(),.5+.7*l(),0),c%2&&this.put(t,e+.02,n,s*.5+Math.cos(h)*u*1.6,.6+l()*o*1.4,r*.5+Math.sin(h)*u*1.6,.003+.005*l(),.6*l()+.3,1)}}splash(t,e,n,s,r){let a=Math.random;for(let o=0;o<260*Math.min(1.3,r);o++){let l=a()*6.283,c=(.3+1.4*a())*(.6+r*.7),h=a()**.6;this.put(t+Math.cos(l)*.14*a(),In+.01,e+Math.sin(l)*.2*a(),n*.28*a()+Math.cos(l)*c,(1.1+2.6*h)*(.55+.45*r),s*.28*a()+Math.sin(l)*c,.004+.012*a()**2,.5+.8*a(),2)}for(let o=0;o<40;o++){let l=a()*6.283,c=.4+a();this.put(t+Math.cos(l)*.1,In+.03,e+Math.sin(l)*.1,Math.cos(l)*c,.5+1.3*a(),Math.sin(l)*c,.05+.06*a(),.4+.5*a(),0)}}update(t){let{A:e,B:n,C:s}=this,r=0;for(let a=0;a<this.n;a++){let o=this.l[a]+t;if(o>=this.L[a])continue;let l=this.k[a],c=l===0?2.6:l===1?.9:.35,h=l===0?1.5:9.81,u=this.vx[a]*Math.exp(-c*t),f=this.vz[a]*Math.exp(-c*t),d=this.vy[a]*(l===0?Math.exp(-2*t):1)-h*t,g=this.y[a]+d*t,x=this.x[a]+u*t,p=this.z[a]+f*t;if(g<.004){if(l===2&&ri(x,p))continue;g=.004,d=l===1?-d*.35:0,u*=.75,f*=.75}this.x[r]=x,this.y[r]=g,this.z[r]=p,this.vx[r]=u,this.vy[r]=d,this.vz[r]=f,this.l[r]=o,this.L[r]=this.L[a],this.s[r]=this.s[a],this.k[r]=l,this.r[r]=this.r[a];let m=o/this.L[a],_=l===0?this.s[a]*(1+4.2*Math.sqrt(m)):this.s[a];e[r*4]=x,e[r*4+1]=Math.max(g,_*.3),e[r*4+2]=p,e[r*4+3]=_,n[r*4]=l===0?.3*(1-m)**1.3*Math.min(1,o*26):Math.min(1,(1-m)*3),n[r*4+1]=this.r[a],n[r*4+2]=l,n[r*4+3]=l===2?.55:.3,s[r*3]=u,s[r*3+1]=d,s[r*3+2]=f,r++}this.n=r,this.g.instanceCount=r;for(let[a,o]of[[this.a,4],[this.b,4],[this.c,3]])a.clearUpdateRanges(),a.addUpdateRange(0,Math.max(1,r)*o),a.needsUpdate=!0}clear(){this.n=0}};var fa={motor:{ton:2443.8,oran:[.36,.62,1]},disli:4825,loops:{motor2:{a:.14,P:2.141156,dBA:-24},motor1:{a:2.73116,P:2.207313,dBA:-24},motor0:{a:5.38847,P:2.419281,dBA:-24},disli:{a:8.25775,P:2.078031,dBA:-24},aktar:{a:10.78578,P:4,dBA:-24},kayma:{a:15.23578,P:5,dBA:-24},citir:{a:20.68578,P:4,dBA:-25.6},kar:{a:25.13578,P:6,dBA:-26.4},hava:{a:31.58578,P:7,dBA:-24}},ones:{cat0:[39.03578,.304,0],cat1:[39.43978,.344,0],cat2:[39.88378,.364,0],cat3:[40.34778,.404,0],cat4:[40.85178,.51,0],cat5:[41.46178,.43,0],ping0:[41.99178,2.2,0],ping1:[44.29178,2.2,0],ping2:[46.59178,2.4,0],ping3:[49.09178,2.6,0],ping4:[51.79178,2.6,0],gum0:[54.49178,1.2,0],su0:[55.79178,2.4,-9],su1:[58.29178,1.7,-.3],su2:[60.09178,.8361,-.9],su3:[61.02788,1.0507,-4],tok0:[62.17859,.344,-4.4],tok1:[62.62259,.344,-2.5],tok2:[63.06659,.344,-5.1],tok3:[63.51059,.344,-3.1],tok4:[63.95459,.344,-5.2],carp0:[64.39859,.366,-.5],carp1:[64.86459,.606,0],carp2:[65.57059,.486,0],carp3:[66.15659,.486,0],carp4:[66.74259,.666,0],carp5:[67.50859,.266,0],servo0:[67.87459,.13,0],servo1:[68.10456,.17,0],servo2:[68.37456,.1,0],servo3:[68.57456,.21,0],kar0:[68.88456,.3713,0],kar1:[69.35591,.3713,0],kar2:[69.82725,.3713,0],kar3:[70.29859,.3713,-.9],kar4:[70.76994,.3713,0],bip:[71.24128,.4244,0],say:[71.76569,.24,0],basla:[72.10569,.85,0],tur:[73.05569,1.6,0],turiyi:[74.75569,1.8,0],bitis:[76.65569,2.9489,0],rekor:[79.70462,3.3328,0],can:[83.13747,3.1587,0],kab:[86.39619,2.7,0],ters:[89.19619,.47,0],vuu:[89.76619,.4261,0],gum1:[90.29225,.5268,-6.5],gum2:[90.91906,.5413,-9.8],tik:[91.56034,.0971,-.8],sec:[91.75747,.0496,0],cik:[91.90706,.061,0]},ruzgar:{P:40},kaynak:["125401","151470","262770","263913","269251","321412","364700","444017","444018","455105","504585","52143","52146","52147","52148","52149","52150","52151","655958","723999","impact-sounds","interface-sounds","kenney","oga"]};var Xe={bpm:143,olcu:1.678321678,blok:8,son:96,fs:48e3,kare:1152,bayt:384,bas:10321,kareler:6732};var _i=Xe.olcu,da=.008,hh=.003,_M=2.5,s0=5,Of=i=>Math.pow(10,i/20),yM=_i/4,fh=_i/2,Lo=3*fh,r0=[0,.5,1],MM=Of(-5),uh=class{constructor(){this.raw=null,this.c=null,this.par=[],this.blok=new Map,this.sinir=5,this.im={a:40,t:0},this.m="",this.izg=0,this.vurus=-9,this.ikinci=!1,this.islak=!1,this.durak=!1,this.duzey=2,this.sayac=0;try{let t=localStorage.getItem("buzrc.muzik");t!==null&&+t>=0&&+t<=2&&(this.duzey=+t)}catch{}}kur(t,e){let n=(l,c)=>{let h=t.createGain();return h.gain.value=l,h.connect(c),h},s=l=>{let c=t.createBiquadFilter();return c.type="lowpass",c.frequency.value=700,c.Q.value=.55,c.connect(l),c};this.c=t,this.par=[],this.duz=n(r0[this.duzey],e),this.kisma=n(1,this.duz),this.hal=n(0,this.kisma);let r=s(this.hal),a=s(r);this.f=[a.frequency,r.frequency],this.gir=a,this.tavan=Math.min(2e4,t.sampleRate*.45);let o=this.m;this.m="",o&&this.mod(o)}yukle(t){this.raw=t,this.tik()}kare0(t){return Math.max(0,Math.floor((Xe.bas+t*Xe.blok*_i*Xe.fs)/Xe.kare)-s0)}coz(t){let e=this.blok.get(t);if(e)return e.son=++this.sayac,e.p;if(!this.raw||!this.c)return null;let n=this.kare0(t),s=Math.min(Xe.kareler,Math.ceil((Xe.bas+(t+1)*Xe.blok*_i*Xe.fs)/Xe.kare)+s0),r=this.raw.slice(n*Xe.bayt,s*Xe.bayt);if(e={buf:null,son:++this.sayac,p:null},this.blok.set(t,e),e.p=new Promise((a,o)=>{let l=this.c.decodeAudioData(r,a,o);l&&l.catch&&l.catch(o)}).then(a=>{e.buf=a},a=>{console.warn("m\xFCzik par\xE7as\u0131 \xE7\xF6z\xFClemedi",t,a),e.bozuk=!0}),this.blok.size>this.sinir){let a=null;for(let[o,l]of this.blok)l.buf&&o!==t&&(!a||l.son<a[1].son)&&(a=[o,l]);a&&this.blok.delete(a[0])}return e.p}sonraki(t){return this.m==="menu"||this.m==="bitti"?t>=56||t<40?40:t:this.m==="son"?t>=Xe.son?64:t:t===80&&!this.ikinci?(this.ikinci=!0,0):t>=Xe.son?0:t}koy(t,e,n,s){let r=this.c,a=Math.floor(t/Xe.blok+1e-9),o=r.createBufferSource(),l=r.createGain(),c=n-hh-da,h=n+(e-t)*_i,u=Math.max(r.currentTime,c),f=(Xe.bas+t*_i*Xe.fs-this.kare0(a)*Xe.kare)/Xe.fs+(u-n);o.buffer=s,o.connect(l),l.connect(this.gir),l.gain.setValueAtTime(0,u),l.gain.linearRampToValueAtTime(1,u+da),l.gain.setValueAtTime(1,h-hh-da),l.gain.linearRampToValueAtTime(0,h-hh),o.start(u,Math.max(0,f)),this.par.push({a:t,b:e,t:n,te:h,s:o,g:l}),this.izg=n+(Math.ceil(t-1e-9)-t)*_i}kes(t){for(let e of this.par)if(!(e.te<=t+.001)){if(e.t>=t-.001){e.g.disconnect();try{e.s.stop()}catch{}}else{let n=Math.max(this.c.currentTime,t-hh-da);e.g.gain.cancelScheduledValues(n),e.g.gain.setValueAtTime(1,n),e.g.gain.linearRampToValueAtTime(0,n+da);try{e.s.stop(n+da+.01)}catch{}}e.te=Math.min(e.te,t)}this.par=this.par.filter(e=>e.te>e.t)}gecis(t,e){this.kes(e),this.im={a:t,t:e},this.tik()}olcuBasi(t=.05){let e=this.c.currentTime+t;return this.izg+Math.ceil((e-this.izg)/_i-1e-6)*_i}sekizlik(t=.02){if(!this.c||!this.calar())return 0;let e=this.c.currentTime,n=yM/2;return this.izg+Math.ceil((e+t-this.izg)/n)*n-e}calar(){if(!this.c||!this.duzey)return!1;let t=this.c.currentTime;return this.par.some(e=>e.t<=t&&e.te>t)}tik(){let t=this.c;if(!t||!this.raw||!this.m)return;let e=t.currentTime;this.par.length&&this.par[0].te<e-.3&&(this.par=this.par.filter(n=>n.te>e-.3));for(let n=0;n<6&&this.im.t<e+_M;n++){let s=this.im;if(s.t<e+.012){let l=Math.ceil(s.a+1e-9)-s.a||1;s.a+=l,s.t+=l*_i,Math.abs(s.a%Xe.blok)<1e-6&&(s.a=this.sonraki(s.a)),n--;continue}let r=Math.floor(s.a/Xe.blok+1e-9),a=this.blok.get(r);if(!a||!a.buf){if(a&&a.bozuk){this.raw=null;return}this.coz(r);break}a.son=++this.sayac;let o=(r+1)*Xe.blok;this.koy(s.a,o,s.t,a.buf),this.im={a:this.sonraki(o),t:s.t+(o-s.a)*_i}}this.coz(Math.floor(this.im.a/Xe.blok+1e-9))}hazirla(...t){for(let e of t)this.coz(e)}renk(t){let e=this.c;if(!e)return;let n=e.currentTime,s=this.m,r=this.durak?[480,-11,.1]:this.islak?[360,0,.05]:s==="menu"?[900,-2,.3]:s==="bitti"?[3200,-2,.5]:s==="say"?[this.tavan,0,.3]:[this.tavan,0,.16];for(let l of this.f){let c=Math.max(60,l.value);l.cancelScheduledValues(n),l.setValueAtTime(c,n),s==="say"&&!this.durak?l.exponentialRampToValueAtTime(r[0],n+(t||.4)):l.setTargetAtTime(r[0],n,r[2])}let a=this.hal.gain,o=a.value;a.cancelScheduledValues(n),a.setValueAtTime(o,n),a.setTargetAtTime(MM*Of(r[1]),n,s==="say"?.12:r[2])}kis(t,e=.12,n=.22){if(!this.c)return;let s=this.kisma.gain,r=this.c.currentTime;if(s.cancelAndHoldAtTime)s.cancelAndHoldAtTime(r);else{let a=s.value;s.cancelScheduledValues(r),s.setValueAtTime(a,r)}s.setTargetAtTime(Of(-t),r,.012),s.setTargetAtTime(1,r+e,n)}mod(t){let e=this.m;if(t===e&&t!=="say")return;this.m=t;let n=this.c;if(!n)return;let s=n.currentTime;if(t==="menu")this.islak=!1,this.par.length?this.gecis(40,this.olcuBasi()):this.im={a:40,t:s+.08},this.hazirla(5,6,7,8);else if(t==="say"){let r=s+.04;this.islak=!1,this.ikinci=!1,this.vurus=r+Lo,this.gecis(62.5,r),this.hazirla(7,8)}else t==="yaris"?Math.abs(s-this.vurus)>.6&&this.gecis(64,s+.015):t==="son"?this.gecis(63,this.olcuBasi()):t==="bitti"&&(this.islak=!1,this.kis(10,2.3,.6),this.gecis(40,this.olcuBasi(.4)));this.renk(Lo),this.tik()}sayimYeri(){return this.c&&this.m==="say"&&this.par.length?Lo-(this.vurus-this.c.currentTime):null}su(t){t!==this.islak&&(this.islak=t,this.renk())}dur(t){t!==this.durak&&(this.durak=t,this.renk())}setDuzey(t){this.duzey=t;try{localStorage.setItem("buzrc.muzik",String(t))}catch{}this.c&&this.duz.gain.setTargetAtTime(r0[t],this.c.currentTime,.06)}};var kf=i=>Math.pow(10,i/20),$e=(i,t,e)=>Math.min(e,Math.max(t,i)),ai=(i,t,e)=>{let n=$e((e-i)/(t-i),0,1);return n*n*(3-2*n)},Be=(i,t)=>i+Math.random()*(t-i),dh=[0,.42,1],SM=-24,bM=fa.motor.oran,TM=fa.motor.ton,EM=3.83,wM=.72,a0={perde:1,motor:1,disli:1,aktar:1,top:17.2,tok:1,alt:.35},ph=class{constructor(){this.level=2,this.ok=!1,this.raw=null,this.err="",this.v=a0,this.rs=0,this.st=0,this.servoT=0,this.wet=0,this.pingT=14,this.live=!1,this.bik=0,this.th0=0,this.hv=0,this.vu=!1,this.sus=!1,this.uyk=!1,this.muz=new uh;try{let t=localStorage.getItem("buzrc.ses2");t!==null&&+t>=0&&+t<=2&&(this.level=+t)}catch{}}async load(t){try{let[e,n]=await Promise.all([t("ses.mp3"),t("ruzgar.mp3")]);this.raw=[e,n];let s=window.AudioContext||window.webkitAudioContext;if(!s){this.err="taray\u0131c\u0131 ses desteklemiyor";return}await this.build(new s)}catch(e){this.err=String(e&&e.message||e),console.warn("ses y\xFCklenemedi",e)}}async loadMuz(t){try{let e=await t("muzik.mp3");this.muz.yukle(e)}catch(e){console.warn("m\xFCzik y\xFCklenemedi",e)}}decode(t,e){return new Promise((n,s)=>{let r=t.decodeAudioData(e.slice(0),n,s);r&&r.catch&&r.catch(s)})}async build(t){let[e,n]=await Promise.all([this.decode(t,this.raw[0]),this.decode(t,this.raw[1])]);this.ctx=t,this.buf=e,this.wbuf=n;let s=e.getChannelData(0),r=Math.min(s.length,Math.round(e.sampleRate*.13)),a=0,o=0;for(let F=0;F<r;F++){let V=Math.abs(s[F]);V>o&&(o=V,a=F)}this.base=o>.12?a/e.sampleRate:.02;let l=(F,V)=>{let k=t.createGain();return k.gain.value=F,k.connect(V),k},c=(F,V,k,U)=>{let z=t.createBiquadFilter();return z.type=F,z.frequency.value=V,z.Q.value=k,z.connect(U),z},h=t.createWaveShaper(),u=2049,f=new Float32Array(u),d=.72;for(let F=0;F<u;F++){let V=F/(u-1)*2-1,k=Math.abs(V);f[F]=Math.sign(V)*(k<=d?k:d+(1-d)*Math.tanh((k-d)/(1-d)))}h.curve=f,h.connect(t.destination),this.btn=l(dh[this.level]*1.6,h),this.muz.kur(t,h),clearInterval(this.saat),t.startRendering||(this.saat=setInterval(()=>this.muz.tik(),200));let g=t.createDynamicsCompressor();g.threshold.value=-12,g.knee.value=10,g.ratio.value=6,g.attack.value=.005,g.release.value=.18,g.connect(l(kf(-EM),h));let x=this.out=l(0,g),p=this.dog=l(0,h);this.fx=l(1.6,x);let m=t.createDelay(.02);m.delayTime.value=Math.floor(.006*t.sampleRate)/t.sampleRate,m.connect(p),this.fx.connect(l(.3,c("highpass",180,.6,m))),this.inc=l(1.6,x),this.sug=l(1,this.fx),this.ui=l(2.4,x),this.amb=l(1,x),this.far=c("lowpass",1700,.5,l(1.5,x));let _=l(0,x),y=c("peaking",1200,1.5,_),M=c("lowpass",2e3,.6,y),b=c("lowpass",2e3,.6,M);this.mg=_.gain,this.mf=[b.frequency,M.frequency],y.gain.value=-10,this.nt=y.frequency,this.mot=["motor0","motor1","motor2"].map(F=>this.loop(F,b)),this.sub=this.loop("motor2",b);let S=l(0,x),v=c("lowpass",3e3,.5,S);this.gg=S.gain,this.gf=v.frequency,this.gear=this.loop("disli",c("highpass",500,.5,v)),this.gear.g.value=this.gear.k;let T=l(0,x);this.dg=T.gain,this.drv=this.loop("aktar",T),this.drv.g.value=this.drv.k;let L=(F,V)=>{if(!t.createStereoPanner)return V;let k=t.createStereoPanner();return k.pan.value=F,k.connect(V),k},A=this.ty=l(1,x),C=c("highpass",300,.5,A);this.scr=[-.6,.6].map(F=>this.loop("kayma",L(F,C)));let I=c("lowpass",1100,.5,A);this.roll=this.loop("kayma",I),this.rollF=I.frequency,this.crk=this.loop("citir",A),this.snw=this.loop("kar",A),this.air=this.loop("hava",this.amb);let R=c("highpass",120,.7,this.amb);this.wind=[0,1].map(F=>{let V=t.createBufferSource();V.buffer=n,V.loop=!0,V.loopStart=.2,V.loopEnd=.2+fa.ruzgar.P;let k=t.createGain();k.gain.value=0,V.connect(k);let U=R;if(t.createStereoPanner){let z=t.createStereoPanner();z.pan.value=F?.75:-.75,z.connect(R),U=z}return k.connect(U),V.start(0,.2+(F?17.3:3.1)),k.gain}),this.ok=!0,this.setLevel(this.level)}loop(t,e){let n=this.ctx,s=fa.loops[t],r=n.createBufferSource(),a=n.createGain();return r.buffer=this.buf,r.loop=!0,r.loopStart=this.base+s.a+.12,r.loopEnd=r.loopStart+s.P,a.gain.value=0,r.connect(a),a.connect(e),r.start(0,r.loopStart+Math.random()*s.P*.9),{g:a.gain,r:r.playbackRate,k:kf(SM-s.dBA)}}play(t,e=1,n=1,s=0,r=0,a=this.fx){if(!this.ok||this.level===0)return;a===void 0&&(a=this.fx);let o=fa.ones[t];if(!o)return;let l=this.ctx,c=l.currentTime+r,h=l.createBufferSource(),u=l.createGain();if(h.buffer=this.buf,h.playbackRate.value=n,u.gain.value=e*kf(-o[2]),h.connect(u),s&&l.createStereoPanner){let f=l.createStereoPanner();f.pan.value=$e(s,-1,1),u.connect(f),f.connect(a)}else u.connect(a);h.start(c,Math.max(0,this.base+o[0]-.003),o[1]+.006)}any(t,e){return t+Math.floor(Math.random()*e)}start(){if(this.ok){this.uyk=!1;try{if(this.ctx.state!=="running"&&this.ctx.resume){let t=this.ctx.resume();t&&t.catch&&t.catch(()=>{})}}catch{}}}setCar(t){this.v=Object.assign({},a0,t||{})}setLevel(t){this.level=t;try{localStorage.setItem("buzrc.ses2",String(t))}catch{}if(this.ok){let e=this.ctx.currentTime;this.sus||this.cikis(dh[t],.05),this.btn.gain.setTargetAtTime(dh[t]*1.6,e,.02)}}next(){return this.setLevel((this.level+2)%3),this.level}pause(t){this.sus=t,this.muz.dur(t),this.ok&&this.cikis(t?0:dh[this.level],.04)}cikis(t,e){for(let n of[this.out,this.dog])n.gain.setTargetAtTime(t,this.ctx.currentTime,e)}uyu(t){if(!this.ok||!this.ctx.suspend||this.ctx.startRendering||t===this.uyk)return;this.uyk=t;let e=this.ctx;if(t)setTimeout(()=>{this.uyk&&e.state==="running"&&e.suspend().catch(()=>{})},90);else if(e.state==="suspended"&&e.currentTime>0){let n=e.resume();n&&n.catch&&n.catch(()=>{})}}update(t,e,n){if(!this.ok)return;let s=this.ctx,r=s.currentTime,a=(O,P,H=.035)=>O.setTargetAtTime(P,r,H),o=this.v,l=t.speed;this.live=n;let c=n?$e(t.thr+(t.brk>0&&t.vf<.6?.55*t.brk:0),0,1):0,h=$e(t.rpm/o.top,0,1.3);this.rs+=(h-this.rs)*(1-Math.exp(-e*22));let u=this.rs;this.wet+=((t.wet?1:0)-this.wet)*(1-Math.exp(-e*(t.wet?9:3)));let f=1-this.wet,d=o.perde*(.17+.9*Math.pow(u,.82))*(1-.035*(1-c)),g=Math.log(d),x=ai(Math.log(.4),Math.log(.55),g),p=ai(Math.log(.68),Math.log(.9),g),m=[1-x,x*(1-p),x*p];for(let O=0;O<3;O++)a(this.mot[O].r,$e(d/bM[O],.25,3),.03),a(this.mot[O].g,Math.sqrt(m[O])*this.mot[O].k,.04);a(this.sub.r,$e(d*.5,.08,1.5),.03),a(this.sub.g,o.alt*this.sub.k,.05);let _=c>.6&&Math.abs(c-this.th0)<.2;this.th0+=(c-this.th0)*(1-Math.exp(-e*3)),this.bik+=((_?1:0)-this.bik)*(1-Math.exp(-e/(_?2.2:.22)));let y=1-.36*this.bik,M=.26+.74*Math.pow(c,.7),b=this.muz.duzey?.84:1;a(this.mg,n?wM*b*y*o.motor*ai(.012,.11,u)*M*(.55+.45*Math.min(1,u))*(.25+.75*f):0,.045),a(this.nt,$e(TM*d,120,5e3),.03);let S=(650+4700*Math.min(1.1,u)*(.42+.58*c)+700*c)*(.12+.88*f);a(this.mf[0],S,.05),a(this.mf[1],S*1.25,.05),a(this.gear.r,$e(d*.92,.2,2.6),.03),a(this.gg,n?.24*b*y*o.disli*ai(.03,.32,u)*(.5+.5*Math.min(1,u))*(.6+.4*c)*f:0,.05),a(this.gf,1500+5e3*Math.min(1,u),.06),a(this.drv.r,$e(Math.sqrt(o.perde)*(.78+.47*Math.min(1.1,u)),.6,1.5),.05),a(this.dg,n?.72*b*y*o.aktar*ai(.02,.25,u)*(.45+.55*c)*f:0,.05);let v=0,T=0,L=0,A=0,C=0,I=0,R=[0,0];for(let O=0;O<4;O++){let P=t.wh[O];if(!P.on)continue;C++;let H=Math.min(9,P.slip);P.t===2?L+=1:(I+=H,R[O%2]+=H,P.t===3?A+=1:P.t===0?v+=1:T+=1)}let F=I/4,V=(T+A)/4,k=n||l>.5?1:0;for(let O=0;O<2;O++){let P=this.scr[O],H=R[O]/2;a(P.g,k*P.k*1.2*ai(.7,6.5,H)*(.75+.5*V)*f,.05),a(P.r,$e(.82+.045*H+.008*l+.03*O,.8,1.4),.08)}a(this.roll.g,k*this.roll.k*.55*(C/4)*ai(.8,13,l)*(v+T+A>0?1:.3),.07),a(this.roll.r,$e(.55+.03*l,.5,1.1),.1),a(this.rollF,500+75*l,.1),a(this.crk.g,k*this.crk.k*(.55*(T/4)*ai(1,10,l)+1.1*(A/4)*(.5+.5*ai(0,5,l))),.06),a(this.crk.r,$e(.85+.02*l,.8,1.3),.1),a(this.snw.g,k*this.snw.k*1.3*(L/4)*ai(.4,7,l+F),.05),a(this.snw.r,$e(.85+.025*l,.8,1.35),.1),L>this.sn0&&l>2.5&&n&&this.play(this.any("kar",5),$e(.25+.05*l,.3,.9),Be(.9,1.15),Be(-.3,.3)),this.sn0=L,this.hv=C===0&&!t.wet?this.hv+e:0,C?this.vu=!1:n&&!this.vu&&this.hv>.05&&l>4&&t.v[1]>.8&&(this.vu=!0,this.play("vuu",$e(.6+.08*l,.7,1.4),Be(.86,1.04),Be(-.15,.15))),this.muz.su(n&&!!t.wet),this.muz.tik(),a(this.air.g,this.air.k*.22*ai(2.5,17,l)*(.3+.7*f),.25),a(this.air.r,$e(.85+.012*l,.8,1.15),.3);let U=.75+.22*Math.sin(r*.13)+.13*Math.sin(r*.31+1);a(this.wind[0],U,.6),a(this.wind[1],U*.9,.6),this.servoT-=e;let z=Math.abs(t.steer-this.st)/Math.max(e,.001);this.st=t.steer,n&&z>2.6&&this.servoT<=0&&!t.wet&&(this.servoT=Be(.16,.3),this.play(this.any("servo",4),$e(.14+.03*z,.16,.42)*o.motor,Be(.92,1.12),0,0,this.inc)),this.pingT-=e*(n?.6+.9*ai(3,14,l):.35),this.pingT<0&&(this.pingT=Be(11,24),this.sing(Be(.5,1)))}sing(t=1,e=0){this.play(this.any("ping",5),.3*t,Be(.72,1.12),Be(-.7,.7),e,this.far)}kirinti(t){let e=3+Math.floor(4*t),n=.03;for(let s=0;s<e;s++)n+=Be(.025,.09),this.play(this.any("cat",4),Be(.1,.26)*(.55+.6*t),Be(1.7,2.7),Be(-.6,.6),n)}land(t,e){let n=this.v.tok;this.play(this.any("tok",5),$e(.82+1.05*t,0,1.9)*n,Be(.86,1.08)/(.75+.25*n)),t>.4&&this.play(Math.random()<.5?"gum1":"gum2",$e(.45+.9*t,0,1.4)*n,Be(.86,1.1)),e?this.play(this.any("kar",5),.7+.5*t,Be(.85,1.05)):t>.42&&(this.play("gum0",.42+.6*t,Be(.85,1.1)),this.kirinti(t),t>.6&&Math.random()<.7&&this.sing(1.3,.12)),this.muz.kis(1.5+3*t,.09,.2)}hit(t){this.play(this.any("carp",6),$e(.36+.38*t,0,.95),Be(.88,1.12),Be(-.25,.25)),t>1.4&&this.play("gum1",.7,Be(.95,1.15)),this.muz.kis(2+2*Math.min(1.5,t),.08,.2)}crack(t=1){this.play(this.any("cat",6),$e(.5+.5*t,0,1.05),Be(.82,1.25),Be(-.35,.35)),Math.random()<.35*t&&this.kirinti(.25)}splash(){if(this.ok){let t=this.sug.gain,e=this.ctx.currentTime;t.cancelScheduledValues(e),t.setValueAtTime(1,e),t.setTargetAtTime(.36,e+.55,.1)}this.play("su0",1.35,1,0,0,this.sug),this.play(Math.random()<.5?"su2":"su3",.75,Be(.9,1.05),Be(-.3,.3),.07),this.play(this.any("cat",6),.65,.8,0,.02),this.play("kab",.4,Be(.94,1.06),0,.5),this.muz.kis(5,.3,.35)}geri(){this.muz.su(!1),this.play("bip",.8,1.12,0,.02,this.ui)}beep(t){this.play(t?"basla":"say",1,1,0,0,this.ui)}arm(){this.play("bip",.9,1,0,0,this.ui)}lap(t,e){this.muz.kis(3,.25,.3),this.play(t?"turiyi":"tur",1.25,1,0,0,this.ui),e&&(this.play("can",.85,1,0,this.muz.sekizlik(.22)||.25),this.muz.mod("son"))}finish(t){this.muz.mod("bitti"),this.play(t?"rekor":"bitis",1.5,1,0,.12,this.ui)}ters(){this.play("ters",1,1,0,0,this.ui)}kapi(t){if(t===null){this.play("sec",1.1,1,0,0,this.ui);return}this.play("sec",1.1,t<=0?1:1.1225,0,0,this.ui),this.play("sec",1.1,t<=0?1.4983:.8909,0,.1,this.ui)}tikla(t=0,e=0){this.play(t===1?"sec":t===2?"cik":"tik",1,Math.pow(2,[0,2,4,7,9,12,14,16][e%8]/12),0,0,this.btn)}};var Vn=[1,.85,.72,.6,.5,.42,.35],AM=[16.67,13.33,11.11,10,8.33,6.94,6.06];function o0(i,t={}){let e=Vn.length,n=t.budget||42e5,s=m=>{let _=0;for(;_<e-1&&i*Vn[_]*Vn[_]>m*1.06;)_++;return _},r=s(n),a=[],o=0,l=20,c=0,h=0,u=0,f=12,d=-1,g=16.67,x=-1,p=0;return{get scale(){return Vn[r]},get level(){return r},get probing(){return d>=0},get wait(){return f},get ref(){return x},resize(m){let _=i*Vn[r]*Vn[r];i=m,r=s(Math.max(_,1)),a=[],o=0,l=8,c=0,h=0,u=0,d=-1,x=-1},cap(m){return x<0||x>=r||Math.abs(m-33.33)>2.4||Math.abs(p-33.33)>2.4?!1:(r=x,x=-1,a=[],o=0,l=8,c=0,h=0,u=0,d=-1,!0)},feed(m){if(l>0){if(l--,c+=m,c<700)return!1;l=0}a.push(m),o+=m;let _=a.length;if(_<(d>=0?12:30)&&!(o>=1200&&_>=8))return!1;a.sort((S,v)=>S-v);let y=a[_>>1],M=o;a=[],o=0,y<g&&(g=Math.max(6,y));let b=r;if(d>=0)y>Math.max(g*1.13,g+1.6)?(r=d,f=Math.min(300,Math.max(20,f)*3)):f=Math.max(6,f*.5),d=-1,u=0,h=0;else if(y>40&&r<e-1){x<0&&(x=r,p=y);let S=Vn[r]*Vn[r]*15.5/y*1.15,v=Math.min(e-1,r+2);for(;v<e-1&&Vn[v]*Vn[v]>S;)v++;r=v,h=0,u=0}else if(y>19.5&&r<e-1)x<0&&(x=r,p=y),u=0,++h>=2&&(r++,h=0);else{h=0,y<=19.5&&(x=-1);let S=AM.some(v=>Math.abs(g-v)<v*.035);r>0&&S&&y<Math.max(g*1.05,g+.7)?(u+=M/1e3,u>=f&&(d=r,r--,u=0)):u=0}return r!==b?(l=d>=0?6:8,c=0,!0):!1}}}var zf=new URLSearchParams(location.search),c0=location.hash||"",l0=zf.has("tel")?zf.get("tel"):(/tel=?([01])/.exec(c0)||[])[1],RM=i=>{try{return matchMedia(i).matches}catch{return!1}},CM=(navigator.maxTouchPoints||0)>0&&RM("(pointer:coarse)"),je=l0!=null?l0!=="0":CM,h0=zf.has("olc")||/olc/.test(c0);function u0(i){let t={steer:0,throttle:0,brake:0,hand:0},e=i.querySelector(".dky"),n=e.firstElementChild,s={gaz:i.querySelector("#dkgaz"),fren:i.querySelector("#dkfren"),el:i.querySelector("#dkel")},r=58,a=new Map,o=null,l=0,c=!1,h=(x,p)=>{let m=null,_=30;for(let y in s){let M=s[y].getBoundingClientRect(),b=Math.hypot(x-M.left-M.width/2,p-M.top-M.height/2)-M.width/2;b<_&&(_=b,m=y)}return m},u=()=>{let x=new Set(a.values());t.throttle=x.has("gaz")?1:0,t.brake=x.has("fren")?1:0,t.hand=x.has("el")?1:0;for(let p in s)s[p].classList.toggle("bas",x.has(p))},f=x=>{let p=x/r,m=Math.abs(p);t.steer=m<.08?0:-Math.sign(p)*Math.pow((m-.08)/.92,1.2),n.style.transform="translateX("+x.toFixed(1)+"px)"},d=(x,p)=>{let m=i.getBoundingClientRect();e.style.left=x-m.left+"px",p!=null&&(e.style.top=p-m.top+"px")},g=x=>{x===o?(o=null,f(0),e.classList.remove("tut"),e.style.left=e.style.top=""):a.delete(x)&&u()};i.addEventListener("pointerdown",x=>{if(x.pointerType==="mouse")return;x.preventDefault();try{i.setPointerCapture(x.pointerId)}catch{}let p=x.clientX,m=x.clientY,_=h(p,m);!_&&o===null&&p<innerWidth/2!==c?(o=x.pointerId,l=p,d(p,m),e.classList.add("tut"),f(0)):(a.set(x.pointerId,_),u())}),i.addEventListener("pointermove",x=>{if(x.pointerId===o){let p=x.clientX-l;p>r?(l=x.clientX-r,p=r,d(l)):p<-r&&(l=x.clientX+r,p=-r,d(l)),f(p)}else if(a.has(x.pointerId)){let p=h(x.clientX,x.clientY);p!==a.get(x.pointerId)&&(a.set(x.pointerId,p),u())}});for(let x of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(x,p=>g(p.pointerId));return i.addEventListener("contextmenu",x=>x.preventDefault()),i.addEventListener("touchstart",x=>x.preventDefault(),{passive:!1}),{S:t,reset(){o=null,a.clear(),u(),f(0),e.classList.remove("tut"),e.style.left=e.style.top=""},get ters(){return c},set ters(x){c=!!x}}}var{clamp:mh,smooth:mr}=bn,gh=i=>Math.atan2(Math.sin(i),Math.cos(i)),IM=(i,t,e,n)=>{let s=i[0]-t,r=(i[1]+e*s)*n,a=Math.exp(-e*n);return i[0]=t+(s+r)*a,i[1]=(i[1]-e*r)*a,i[0]},PM={yon:4.6,yol:.62,ileri:.3,yer:3.4,bak:5,boy:2.6,uzak:2.6,yan:2.2,yatma:2.2,fov:1.8,kar:7,in:3};function f0(i=PM){let t={},e={p:[0,0,0],l:[0,0,0],fov:62,yatma:0},n=!0;function s(r,{c:a,P:o,K:l,h0:c,blend:h=1,orbit:u=0,aim:f={nx:0,ny:0},en:d=1.6,fovSimdi:g=62}){let x=(ut,_t,Ot)=>n||!t[ut]?(t[ut]=[_t,0],_t):IM(t[ut],_t,Ot,r),p=a.R,m=a.speed,_=a.vf||0,y=mh(m/13,0,1),M=p[2],b=p[8],S=Math.hypot(M,b)||1;M/=S,b/=S;let v=mr(1.2,5,m)*mr(0,2,_)*.72;m>.5&&(M=M*(1-v)+a.v[0]/m*v,b=b*(1-v)+a.v[2]/m*v);let T=Math.hypot(M,b)||1;M/=T,b/=T;let L=ge(a.s+1+m*i.ileri),A=mr(.35,.85,M*L.tx+b*L.tz)*mr(2,6,m)*i.yol;M=M*(1-A)+L.tx*A,b=b*(1-A)+L.tz*A;let C=t.yon&&!n?t.yon[0]:Math.atan2(M,b),I=x("yon",C+gh(Math.atan2(M,b)-C),i.yon),R=Math.sin(I),F=Math.cos(I),V=mh(o[1]-c,-.05,3),k=x("yer",V>0?V*.3:V,i.yer),U=x("bak",V>0?V*.72:V,i.bak),z=c+U,O=mr(-24,-8,Ce(a.s,ye.s0))*(1-mr(-2,5,Ce(a.s,ye.s1))),P=x("boy",(.37-.06*y)*l.yuk*(1-O)+1.02*O,i.boy),H=x("uzak",(.84+.2*y)*l.uzak+.62*O,i.uzak),Y=x("on",1.25+.5*y+.9*O,i.uzak),rt=x("bh",.08*l.yuk*(1-O),i.boy),N=x("yan",mh(-a.w[1]*.075*y,-.2,.2),i.yan),J=x("fov",62+10*y*y,i.fov),nt=e.p,ot=e.l;nt[0]=o[0]-R*H+F*N,nt[1]=k+P,nt[2]=o[2]-F*H-R*N,ot[0]=o[0]+R*Y,ot[1]=z+rt,ot[2]=o[2]+F*Y;let ht=x("nx",f.nx,6),St=x("ny",f.ny,6);if(h<1){let ut=(1.55+.25*Math.sin(u*.7))*l.uzak,_t=Math.sin(u)*ut,Ot=-c+(.3+.08*Math.sin(u*.43))*l.yuk,zt=Math.cos(u)*ut,Dt=Math.hypot(_t,Ot,zt),Pt=Math.tan(g*Math.PI/360),Zt=h*h*(3-2*h),$t=(ft,xe)=>ft+(xe-ft)*Zt,Fe=nt[0]-o[0],he=nt[2]-o[2],Ze=Math.atan2(Fe,he),Wt=t.dolan??gh(Ze-u),re=t.dolan=Wt+gh(Ze-u-Wt),G=u+re*Zt,ue=$t(ut,Math.hypot(Fe,he));h<=0&&(t.dolan=void 0),nt[0]=o[0]+Math.sin(G)*ue,nt[1]=$t(z+Ot,nt[1]),nt[2]=o[2]+Math.cos(G)*ue,ot[1]=$t(z+.04-Dt*St*Pt,ot[1]),J=$t(50,J);let jt=G+Math.PI+gh(I-Ze-Math.PI)*Zt,Ft=Dt*ht*Pt*d*(1-Zt);ot[0]=o[0]+Math.sin(jt)*Y*Zt-Math.cos(G)*Ft,ot[2]=o[2]+Math.cos(jt)*Y*Zt+Math.sin(G)*Ft}let Qt=0;if(h>0)for(let ut=0;ut<12;ut++){let _t=ut*.5,Ot=cs(nt[0]+R*_t,nt[2]+F*_t)+.16-nt[1];Ot>0&&(Qt=Math.max(Qt,Ot*(1-mr(1.2,5.6,_t))))}else Qt=Math.max(0,cs(nt[0],nt[2])+.16-nt[1]);return nt[1]+=x("kar",Qt,Qt>(t.kar?t.kar[0]:0)?i.kar:i.in),nt[1]=Math.max(nt[1],cs(nt[0],nt[2])+.09),h>=1&&(t.dolan=void 0),e.fov=J,e.yatma=x("yatma",mh(a.beta*.07*y,-.05,.05),i.yatma)*h,n=!1,e}return{yaz:s,S:t,get init(){return!n},set init(r){n=!r}}}var{clamp:zo,smooth:vw}=bn,Ut=i=>document.getElementById(i),xs=new URLSearchParams(location.search),fs=3,Bo=location.hash==="#demo"||xs.has("demo"),d0=xs.has("elle"),ba=xs.get("kalite"),Gi=i=>{if(i==null||!isFinite(i))return"\u2013";let t=Math.floor(i/60),e=i-t*60;return(t?t+":"+(e<10?"0":""):"")+e.toFixed(2).replace(".",",")},en=(i,t)=>{i._t!==t&&(i._t=t,i.textContent=t)},LM=0,jf=i=>{if(i=String(i&&i.message||i||""),!i||/ResizeObserver/.test(i)||LM++)return;let t=Ut("hata");t&&(t.textContent="Bir hata oldu: "+i.slice(0,200),t.hidden=!1)},b0=(i,t)=>/oyun\.js/.test(String(t||"")+" "+String(i&&i.stack||""));addEventListener("error",i=>{b0(i.error,i.filename)&&jf(i.error||i.message)});addEventListener("unhandledrejection",i=>{b0(i.reason)&&jf(i.reason)});var zs=Ut("c"),Ue=new Kc({canvas:zs,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});Ue.autoClear=!1;Ue.outputColorSpace=Js;Ue.toneMapping=ii;Ue.setClearColor(10466516,1);var yh=[];Ue.debug.onShaderError=(i,t,e,n)=>{let s=i.getShaderInfoLog(n)||i.getShaderInfoLog(e)||i.getProgramInfoLog(t);yh.push(s),console.error("g\xF6lgelendirici hatas\u0131: "+s),jf("ekran kart\u0131 sahnenin bir par\xE7as\u0131n\u0131 \xE7izemedi ("+String(s).split(`
`)[0].slice(0,120)+")")};zs.addEventListener("webglcontextlost",i=>{i.preventDefault();try{vr(!0)}catch{}let t=Ut("hata");t&&(t.textContent="G\xF6r\xFCnt\xFC ba\u011Flant\u0131s\u0131 koptu. Geri gelmezse sayfay\u0131 yenile.",t.hidden=!1)});zs.addEventListener("webglcontextrestored",()=>location.reload());var Hi=new Ci,Me=new Rn(62,1.6,.06,9e3),ds=new Rn;ds.matrixAutoUpdate=!1;ds.matrixWorldAutoUpdate=!1;ds.layers.set(an);var On={uRefl:{value:null},uReflZ:{value:null},uReflM:{value:new pe},uReflK:{value:new ee},uReflS:{value:new Et},uCarA:{value:[0,1,2,3].map(()=>new ee(0,0,9,0))},uCarB:{value:[0,1,2,3].map(()=>new ee(0,1,.003,0))},uCarC:{value:[0,1,2,3].map(()=>new ee(.115,.235,.152,.172))},uCars:{value:1},uGolge:{value:null}},Qf=xs.get("hdr")!=="0"&&(Ue.extensions.has("EXT_color_buffer_half_float")||Ue.extensions.has("EXT_color_buffer_float")),Oo=Qf?Mn:sn;Co.type=Oo;var Ah=4;try{let i=Ue.getContext(),t=i.getInternalformatParameter(i.RENDERBUFFER,Qf?i.RGBA16F:i.RGBA8,i.SAMPLES);Ah=xs.has("msaa")?+xs.get("msaa"):t&&t.length?Math.max(...t):0}catch{}Co.msaa=Math.min(4,Ah);var DM=[4,4,2,2,0,0,0],NM=[.6,.6,.52,.5,.46,.42,.4];je&&document.documentElement.classList.add("touch");var ps,xr,hs,Th,Hf=0,Vf=0,Vi=1,p0=0,Wn=null,T0=new Ae;T0.setAttribute("position",new Kt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var td=(i,t)=>{let e=new ce({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:i}),n=new ie(T0,e);n.frustumCulled=!1;let s=new Ci;return s.add(n),{s,u:t,run(r){Ue.setRenderTarget(r),Ue.render(s,Me)}}},Gf=td("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++){ vec2 o = vec2(float(i/2)*2.-1., mod(float(i), 2.)*2.-1.)*px; vec3 s = min(texture2D(t, vU+o).rgb, vec3(6.)); float l = max(s.r, max(s.g, s.b)); c += s*smoothstep(.85, 1.35, l); } gl_FragColor = vec4(c*.25, 1.); }",{t:{value:null},px:{value:new Et}}),pa=td("uniform sampler2D t; uniform vec2 d; varying vec2 vU; void main(){ vec3 c = texture2D(t, vU).rgb*.227; c += (texture2D(t, vU+d*1.385).rgb+texture2D(t, vU-d*1.385).rgb)*.316; c += (texture2D(t, vU+d*3.231).rgb+texture2D(t, vU-d*3.231).rgb)*.070; gl_FragColor = vec4(c, 1.); }",{t:{value:null},d:{value:new Et}}),_r=td(`uniform sampler2D t, b; uniform vec4 k; varying vec2 vU;
  float h(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  void main(){ vec3 c = texture2D(t, vU).rgb+texture2D(b, vU).rgb*.30; c *= k.x; vec2 q = vU-.5; c *= 1.-k.y*dot(q, q)*1.6;
    const float a = .55; c = mix(c, a+(1.-a)*tanh((c-a)/(1.-a)), step(a, c)); c = mix(c*12.92, 1.055*pow(max(c, vec3(1e-5)), vec3(1./2.4))-.055, step(.0031308, c));
    c += (h(gl_FragCoord.xy+k.z)-.5)/255.; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},b:{value:null},k:{value:new ee(1.12,.16,0,0)}});function E0(){let i=Math.min(window.devicePixelRatio||1,2),t=Math.max(2,Math.round(zs.clientWidth*i)),e=Math.max(2,Math.round(zs.clientHeight*i));if(t===Hf&&e===Vf&&ps&&p0===Vi)return;(t!==Hf||e!==Vf)&&(ba||(Wn?Wn.resize(t*e):Wn=o0(t*e,je?{budget:115e4}:{}),Vi=Wn.scale));let n=je?ba?Math.max(0,Vn.findIndex(h=>h<=Vi+.001)):Wn.level:0;Hf=t,Vf=e,Ue.setSize(t,e,!1);let s=Math.max(2,Math.round(t*Vi)),r=Math.max(2,Math.round(e*Vi));for(let h of[ps,xr,hs,Th])h&&h.dispose();ps=new Je(s,r,{type:Oo,samples:Math.min(Ah,je?DM[n]:4),depthBuffer:!0}),p0=Vi;let a=je?NM[n]:.6,o=Math.max(2,Math.round(s*a)),l=Math.max(2,Math.round(r*a));xr=new Je(o,l,{type:Oo,generateMipmaps:!0,minFilter:yn,magFilter:Le,depthTexture:new gi(o,l,Zn)});let c={type:Oo,depthBuffer:!1,minFilter:Le,magFilter:Le};hs=new Je(s>>2||1,r>>2||1,c),Th=new Je(s>>2||1,r>>2||1,c),On.uRefl.value=xr.texture,On.uReflZ.value=xr.depthTexture,On.uReflS.value.set(o,l),Me.aspect=t/e,Me.updateProjectionMatrix()}var Wf=new pe().makeScale(1,-1,1),UM=new pe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function No(){E0(),Me.updateMatrixWorld(),ds.projectionMatrix.copy(Me.projectionMatrix),ds.projectionMatrixInverse.copy(Me.projectionMatrixInverse),ds.matrixWorld.copy(Me.matrixWorld).premultiply(Wf),ds.matrixWorldInverse.copy(Me.matrixWorldInverse).multiply(Wf),On.uReflM.value.copy(UM).multiply(Me.projectionMatrix).multiply(Me.matrixWorldInverse).multiply(Wf),On.uReflK.value.set(Me.near,Me.far,.5/Math.tan(Me.fov*Math.PI/360),Me.aspect),Oi.value=1,Ue.setRenderTarget(xr),Ue.clear(),Ue.render(Hi,ds),Oi.value=0,Ue.setRenderTarget(ps),Ue.clear(),Ue.render(Hi,Me),Gf.u.t.value=ps.texture,Gf.u.px.value.set(1/ps.width,1/ps.height),Gf.run(hs),pa.u.t.value=hs.texture,pa.u.d.value.set(1/hs.width,0),pa.run(Th),pa.u.t.value=Th.texture,pa.u.d.value.set(0,1/hs.height),pa.run(hs),_r.u.t.value=ps.texture,_r.u.b.value=hs.texture,_r.u.k.value.z=performance.now()%1e3*.37,_r.run(null)}var It=new nh,Vt=new ph,vs=new ch,jn={},tn,Wi,Xf,Eh,Yf,te="load",gs=!1,ga=0,wh=0,w0=0,oi=0,va=0,ya=[],Ta=null,vh=0,Gn=0,Qe=null,us={},ve=Fn[0],ms=0,Kf=[0,1,2,3,4,5].map(()=>new ee(0,0,-99,0)),FM=0,Zf=(i,t,e)=>{Kf[FM++%6].set(i,t,Gn,e)},li={p:[0,0,0],q:[0,0,0,1],e:[0,0,0,0],a:[0,0,0,0],st:0},Pn={p:[0,0,0],q:[0,0,0,1],v:[0,0,0],wh:[0,1,2,3].map(()=>({e:0,ang:0})),steer:0,brk:0},Go=()=>{let i=It.car;for(let t=0;t<3;t++)li.p[t]=i.p[t];for(let t=0;t<4;t++)li.q[t]=i.q[t],li.e[t]=i.wh[t].e,li.a[t]=i.wh[t].ang;li.st=i.steer};function BM(i){let t=It.car,e=1-i;for(let a=0;a<3;a++)Pn.p[a]=li.p[a]*e+t.p[a]*i,Pn.v[a]=t.v[a];let n=0;for(let a=0;a<4;a++)n+=li.q[a]*t.q[a];let s=n<0?-1:1,r=0;for(let a=0;a<4;a++)Pn.q[a]=li.q[a]*e+t.q[a]*i*s,r+=Pn.q[a]**2;r=1/Math.sqrt(r);for(let a=0;a<4;a++)Pn.q[a]*=r;for(let a=0;a<4;a++){Pn.wh[a].e=li.e[a]*e+t.wh[a].e*i;let o=t.wh[a].ang-li.a[a];o>3.14&&(o-=6.283185307),o<-3.14&&(o+=6.283185307),Pn.wh[a].ang=li.a[a]+o*i}Pn.steer=li.st*e+t.steer*i,Pn.brk=t.brk}var m0=!0,ks=null;function OM(){if(Ta)return Ta(It.car);let i=(jn.ArrowLeft||jn.KeyA?1:0)-(jn.ArrowRight||jn.KeyD?1:0),t=jn.ArrowUp||jn.KeyW?1:0,e=jn.ArrowDown||jn.KeyS?1:0,n=jn.Space?1:0,s=null;if(m0&&navigator.getGamepads)try{s=navigator.getGamepads()[0]}catch{m0=!1}if(s&&s.connected){let r=s.axes[0]||0;Math.abs(r)>.08&&(i=-r),t=Math.max(t,s.buttons[7]?s.buttons[7].value:0),e=Math.max(e,s.buttons[6]?s.buttons[6].value:0),s.buttons[0]&&s.buttons[0].pressed&&(n=1)}if(ks){let r=ks.S;r.steer&&(i=r.steer),t=Math.max(t,r.throttle),e=Math.max(e,r.brake),r.hand&&(n=1)}return{steer:i,throttle:t,brake:e,hand:n}}var Ea=f0(),kM=new W,Jf=[0,1],$f={nx:.45,ny:-.1};function Ho(){let i=Ut("menu").hidden?Ut("son").hidden?null:Ut("son"):Ut("menu"),t=zs.clientWidth||1,e=zs.clientHeight||1,n=t*.72,s=e*.56;if(i){let r=i.firstElementChild.getBoundingClientRect();t-r.right>=.34*t?(n=(r.right+t)/2,s=e*.56):r.top>=.2*e?(n=t/2,s=r.top*.62):(n=t/2,s=Math.max(r.top*.6,e*.1))}$f.nx=n/t*2-1,$f.ny=1-s/e*2}var zM=i=>Me.aspect>=1.45?i:Math.min(98,Math.atan(Math.tan(i*Math.PI/360)*1.45/Me.aspect)*360/Math.PI);function A0(i){let t=Ea.yaz(i,{c:It.car,P:Pn.p,K:ve.kam,h0:ve.fiz.h0,blend:oi,orbit:w0,aim:$f,en:Me.aspect,fovSimdi:Me.fov});{let n=t.l[0]-t.p[0],s=t.l[2]-t.p[2],r=Math.hypot(n,s)||1;Jf[0]=n/r,Jf[1]=s/r}Me.position.set(t.p[0],t.p[1],t.p[2]),Me.up.set(0,1,0),Me.lookAt(kM.set(t.l[0],t.l[1],t.l[2])),Me.rotateZ(t.yatma);let e=zM(t.fov);Math.abs(Me.fov-e)>.01&&(Me.fov=e,Me.updateProjectionMatrix())}var Bn={lap:Ut("tur"),lt:Ut("turs"),tt:Ut("top"),v:Ut("hiz"),b:Ut("eniyi"),msg:Ut("msg"),big:Ut("say")},xa=0,g0=-9,_a=(i,t=1.6,e="")=>{en(Bn.msg,i),Bn.msg.dataset.r!==e&&(Bn.msg.dataset.r=e),Bn.msg.hidden=!i,xa=t},Hs=null,ko=null,R0=i=>Math.abs(i)<.005,HM=i=>(R0(i)?"\xB1":i<0?"\u2212":"+")+Math.abs(i).toFixed(2).replace(".",",");function Ma(i){for(let t of["yuk","menu","son","dur"])Ut(t).hidden=t!==i;Ut("hud").hidden=!(te==="race"||te==="count"||te==="finish"&&i!=="son"),Ut("hud").classList.toggle("bitti",te==="finish")}function v0(){te="menu",tn.U.uSnow.value=.3,Vt.muz.mod("menu"),It.reset(),Go(),oi=0,Ea.init=!1,vs.clear(),Wi.userData.clear(),Ma("menu"),ed(),Ho(),je||Ut("basla").focus()}function gr(i,t=ms){ve=pf(i),ms=(t%cr.length+cr.length)%cr.length,It.setCar(ve.fiz),Go(),va=It.ev.length,tn.setCar(ve,cr[ms][1],cr[ms][2]),Vt.setCar(ve.ses),On.uCarC.value[0].set(ve.gor.golge[0],ve.gor.golge[1],ve.fiz.tw,ve.fiz.wb),On.uCarB.value[0].z=.003*(ve.fiz.r/.078)**2,Qe=us[ve.id]||null,vs.clear(),Wi&&Wi.userData.clear(),Ea.init=!1;try{localStorage.setItem("buzrc.arac",ve.id),localStorage.setItem("buzrc.renk",String(ms))}catch{}ed()}var x0=()=>{let i=xs.get("arac");try{i=i||localStorage.getItem("buzrc.arac")}catch{}return pf(i||"buggy").id},_0=i=>"rgb("+i.map(t=>Math.round(255*Math.pow(Math.min(1,t*1.15),1/2.2))).join(",")+")";function ed(){let i=Ut("araclar"),t=Ut("renkler");i&&(i.childElementCount||(Fn.forEach(e=>{let n=document.createElement("button");n.type="button",n.textContent=e.kisa,n.setAttribute("role","radio"),n.dataset.id=e.id,n.onclick=()=>{te==="menu"&&(Vt.start(),gr(e.id),Vt.arm())},i.append(n)}),cr.forEach((e,n)=>{let s=document.createElement("button");s.type="button",s.setAttribute("role","radio"),s.setAttribute("aria-label",e[0]),s.title=e[0],s.style.background="linear-gradient(135deg,"+_0(e[1])+" 0 62%,"+_0(e[2])+" 62%)",s.onclick=()=>{te==="menu"&&(Vt.start(),gr(ve.id,n),Vt.tikla(1,n))},t.append(s)}),Ut("guc").replaceChildren(...lm.map(e=>{let n=document.createElement("div"),s=document.createElement("span"),r=document.createElement("i"),a=document.createElement("b");return s.textContent=e,r.append(a),n.append(s,r),n}))),[...i.children].forEach(e=>{let n=e.dataset.id===ve.id;e.setAttribute("aria-checked",n),e.tabIndex=n?0:-1}),[...t.children].forEach((e,n)=>{e.setAttribute("aria-checked",n===ms),e.tabIndex=n===ms?0:-1}),en(Ut("aracad"),tn&&!tn.hazir(ve.id)?ve.ad+" iniyor\u2026":ve.ad+" \xB7 "+ve.tur+" \xB7 "+ve.kmh+" km/sa"),[...Ut("guc").children].forEach((e,n)=>{e.lastChild.firstChild.style.width=ve.guc[n]*20+"%"}),en(Ut("rekor"),Qe?ve.kisa+" ile en iyi s\xFCren "+Gi(Qe.t)+" \xB7 en iyi tur "+Gi(Qe.l):""),Ho())}function ci(){if(te!=="count"){if(Vt.start(),!tn.hazir(ve.id)){if(!ci.b){ci.b=!0;let i=ve.id;tn.yukle(i).then(()=>{ci.b=!1,ve.id===i&&(te==="menu"||te==="finish")&&ci()},()=>{ci.b=!1})}return}if(D0()){yr=!0,Ut("cevir").hidden=!1;return}yr=!1,Rh=Vo=0,It.reset(),Go(),vs.clear(),Wi.userData.clear(),ya=[],Hs.basla(Qe&&Qe.ara),va=It.ev.length,te="count",ga=Fo=0,Sa=performance.now(),gs=!1,Ma(""),Bn.big.hidden=!1,en(Bn.big,"3"),tn.U.uSnow.value=.3,Vt.pause(!1),Vt.muz.mod("say"),Vt.beep(0),_a("")}}function VM(){te="finish",Ut("hud").classList.add("bitti"),wh=0,It.run=!1;let i=It.total,t=It.best,e=!1;!Bo&&(!Qe||i<Qe.t)?(Qe={t:i,l:Qe?Math.min(Qe.l,t):t},e=!0):!Bo&&Qe&&t<Qe.l&&(Qe.l=t),!Bo&&Qe&&(Qe.ara=Hs.kayit()),Qe&&(us[ve.id]=Qe);try{localStorage.setItem("buzrc.eniyi."+2+"."+ve.id,JSON.stringify(Qe))}catch{}Vt.finish(e),en(Ut("sons"),Gi(i)),en(Ut("sonr"),ve.ad+" \xB7 "+(e?"yeni en iyi s\xFCren":Qe?"en iyi s\xFCren "+Gi(Qe.t):"")),Ut("sont").replaceChildren(...ya.map((n,s)=>{let r=document.createElement("li");return r.textContent="Tur "+(s+1)+"  "+Gi(n),n===Math.min(...ya)&&(r.className="iyi"),r})),en(Ut("sond"),(It.falls?It.falls+" kez suya d\xFC\u015Ft\xFCn \xB7 ":"Suya hi\xE7 d\xFC\u015Fmedin \xB7 ")+"en y\xFCksek h\u0131z "+Math.round(It.maxV*3.6)+" km/sa"+(h0&&Vo?" \xB7 "+Math.round(1e3*Vo/Rh)+" kare/sn, kalite "+(Wn&&!ba?Wn.level+1:"\u2013")+"/"+Vn.length+(Os?", 30 s\u0131n\u0131r\u0131":""):""))}var xh=0,y0=-9;function GM(i){let t=It.car;if(te!=="race"||It.pen>0||t.wet){xh=0;return}let e=ge(t.s);xh=t.v[0]*e.tx+t.v[2]*e.tz<-1.2?xh+i:0,xh>1.2&&xa<=.12&&(_a("Ters y\xF6n",.8),Gn-y0>1.5&&(y0=Gn,Vt.ters()))}function WM(){let i=It.car;for(;va<It.ev.length;va++){let t=It.ev[va];if(t.k==="splash")vs.splash(t.x,t.z,i.v[0],i.v[2],zo(t.v/8,.5,1.3)),Zf(t.x,t.z,1),Vt.splash();else if(t.k==="fall")_a("Suya d\xFC\u015Ft\xFCn \xB7 3 sn",2.6);else if(t.k==="back"){for(let e=0;e<4;e++)Wi.userData.cut(e);Ea.init=oi<1?Ea.init:!1,Go(),Vt.geri()}else t.k==="lap"?(ya.push(It.last),Hs.tur(It.last),It.lap<=fs&&Vt.lap(ya.length>1&&It.last<=Math.min(...ya),It.lap===fs),It.lap<=fs&&_a("Tur "+(It.lap-1)+" \xB7 "+Gi(It.last)+(It.lap===fs?" \xB7 son tur":""),2.4)):t.k==="air"&&t.a>.34&&_a(t.a.toFixed(2).replace(".",",")+" sn havada",1.3)}if(It.ev.length>400&&(It.ev.length=0,va=0),te==="race"&&It.lap>0){let t=Hs.kapi(It.prog-(It.lap-1)*un,It.lapT);t&&(Vt.kapi(t.fark),_a(t.n+". kontrol \xB7 "+(t.fark===null?Gi(t.sure):HM(t.fark)),1.5,t.fark===null||R0(t.fark)?"":t.fark<0?"iyi":"kotu"))}}function Uo(i){let t=It.car,e=te==="race"||te==="count"||te==="finish";vs.wheel(t,i);{let n=tn.U.uSnow;if(t.wet)n.value=Math.max(.12,n.value-i*.6);else if(e&&te!=="count"){let s=0;for(let r of t.wh)r.on&&(s+=r.t===2?.02:Math.min(r.slip,4)*.0016);n.value=Math.min(1,n.value+s*i)}}for(let n=0;n<4;n++){let s=t.wh[n];if(!s.on||s.t===3||s.t===4||s.t<0){Wi.userData.cut(n);continue}let r=s.t===2?.7:zo((s.slip-.6)*.16,0,.6)+(s.t===1?.09:0);if(r<.03){Wi.userData.cut(n);continue}let a=n<2?t.R[2]*Math.cos(t.steer)+t.R[0]*Math.sin(t.steer):t.R[2],o=n<2?t.R[8]*Math.cos(t.steer)+t.R[6]*Math.sin(t.steer):t.R[8],l=tn.kay(n),c=s.gx+t.R[0]*l[0]+t.R[2]*l[1],h=s.gz+t.R[6]*l[0]+t.R[8]*l[1];Wi.userData.add(n,c,s.gy+.0025,h,a,o,ve.gor.iz,r),s.f>=0&&Gn-vh>.09&&It.fl[s.f].load<.25&&(vh=Gn,Vt.crack(.5+Math.random()*.5),Math.random()<.5&&Zf(s.gx,s.gz,.25))}for(let n of t.wh)n.on&&n.f>=0&&Gn-vh>.11&&It.fl[n.f].load<.3&&(vh=Gn,Vt.crack(.5+Math.random()*.5),Zf(n.gx,n.gz,.3));if(t.land>.5&&!Uo.l){let n=0;for(let s of t.wh)s.on&&s.t===2&&n++;vs.puff(t.p[0],Math.max(0,t.p[1]-ve.fiz.h0),t.p[2],t.v[0],t.v[2],26,1.1),Vt.land(Math.min(1,t.land),n>1)}Uo.l=t.land>.3,t.hit>.9&&!Uo.h&&Vt.hit(t.hit),Uo.h=t.hit>.5,vs.update(i),Vt.update(t,i,e&&!gs)}var Mh=0,Fo=0;function Sh(i,t=!0){let e=Mh?Math.min(Mh,1.5):i;if(Mh=0,Gn+=i,te==="count"){let o=Math.floor(ga/fh),l=Vt.muz.sayimYeri();Fo+=e,ga=Math.max(ga,l===null?Fo:Math.max(Math.min(l,Fo),Fo-.8)),oi=Math.min(1,oi+e/1.7);let c=Math.floor(ga/fh);c!==o&&c<3&&(en(Bn.big,String(3-c)),Vt.beep(0)),ga>=Lo&&(te="race",It.run=!0,en(Bn.big,"Ba\u015Fla"),Vt.muz.mod("yaris"),Vt.beep(1),xa=0,setTimeout(()=>{Bn.big.hidden=!0},900))}te==="race"&&oi<1&&(oi=Math.min(1,oi+Math.max(i,Math.min(e,.2))/.5)),te==="finish"&&(wh+=i,oi=Math.max(0,oi-i/2.2),wh>1.6&&Ut("son").hidden&&(Ma("son"),Ho(),je||Ut("tekrar").focus())),(te==="menu"||te==="finish"||oi<1)&&(w0+=i*.2);let n=te==="race"?OM():{steer:0,throttle:0,brake:0};It.acc+=Math.min(i,.1);let s=0;for(;It.acc>=hr&&s<40;)Go(),It.tick(Ta&&te==="race"?Ta(It.car):n),It.acc-=hr,s++;s===40&&(It.acc=0),WM(),GM(i),BM(zo(It.acc/hr,0,1)),te==="race"&&It.lap>fs&&VM(),te==="race"&&It.lap===fs-1&&Gn-g0>2&&(g0=Gn,Vt.muz.hazirla(7,8)),Uo(i);{let o=0,l=0;for(let c of It.car.wh)c.on&&(o+=c.gy,l++);tn.update(Pn,i,l?o/l:0)}A0(i);let r=It.car,a=Math.max(0,Pn.p[1]-ve.fiz.h0-(r.wh[0].on||r.wh[2].on?Math.min(r.wh[0].gy||0,r.wh[2].gy||0):0));if(On.uCarA.value[0].set(Pn.p[0],Pn.p[2],r.wet?0:a,r.wet?Math.max(0,1-r.wetT):1),On.uCarB.value[0].x=r.R[2],On.uCarB.value[0].y=r.R[8],Xf.userData.update(It.fl,Gn,Kf),Eh.material.uniforms.uT.value=Gn,Eh.material.uniforms.uRing.value=Kf,Yf.material.uniforms.uT.value=Gn,te!=="menu"&&te!=="load"&&(en(Bn.lap,"Tur "+zo(It.lap,1,fs)+"/"+fs),en(Bn.lt,Gi(It.lapT)),en(Bn.tt,Gi(It.total)),en(Bn.v,String(Math.round(r.speed*3.6))),en(Bn.b,It.best?"En iyi tur "+Gi(It.best):"")),te==="race"||te==="count"){let o=oi<1?[r.R[2],r.R[8]]:Jf,l=Math.hypot(o[0],o[1])||1;Hs.kare({x:Pn.p[0],z:Pn.p[2],s:r.s,d:r.d,v:r.speed,yon:[r.R[2],r.R[8]],fx:o[0]/l,fz:o[1]/l,q:Math.max(0,It.prog-Math.max(0,It.lap-1)*un),son:It.lap===fs},t)}ko.userData.U.uT.value=Gn,ko.userData.U.uSira.value=te==="menu"?1:Hs.S.sira,xa>0&&(xa-=i,xa<=0&&(Bn.msg.hidden=!0)),t&&No()}var Sa=0,Os=!1,bh=!1,qM=0,_h=0,qf=0,ma=0,Do=0,Rh=0,Vo=0,C0=0;function I0(i){requestAnimationFrame(I0),P0(i)}function P0(i,t=!0){let e=gs||document.hidden;if(Os&&!e&&i-Sa<29){_h++;return}let n=i-Sa;if(Sa=i,!e){if(C0++,bh&&++qf>=60&&(_h>=40&&(Os=bh=!1,ma=Do=0),_h=qf=0),n<700&&Wn&&!ba&&(Wn.feed(Math.min(n,250)*(Os?.5:1))&&(Vi=Wn.scale),!Os))if(Wn.level===Vn.length-1&&n<250){if(ma+=n,Do++,ma>2500){let s=ma/Do;if(s>21){let r=Wn.cap(s);r&&(Vi=Wn.scale),(r||je)&&(Os=!0,bh=r&&qM++===0,_h=qf=0)}ma=Do=0}}else ma=Do=0;te==="race"&&n<250&&(Rh+=n,Vo++),Mh=n/1e3,Sh(zo(n/1e3,.001,.05),t)}}function vr(i){te!=="race"&&te!=="count"||(gs=i,Ut("dur").hidden=!i,Vt.pause(i),ks&&ks.reset(),i||(Sa=performance.now()))}var L0=!1,D0=()=>je&&!L0&&innerHeight>innerWidth*1.02,yr=!1;function M0(){let i=D0(),t=te==="race"||te==="count";i&&t&&!gs&&vr(!0),Ut("cevir").hidden=!(i&&(t||yr)),!i&&yr&&(yr=!1,ci())}async function XM(){let i=Ut("cubuk"),t=Ut("yuzde");Fi.total=(window.BUZ_BOY||8e6)+((window.BUZ_ARAC||{})[x0()]||[2e6,7e5])[je?1:0],Fi.cb=(P,H)=>{i.style.width=(P*100).toFixed(1)+"%",en(t,"%"+Math.round(P*100)+" \xB7 "+(H/1048576).toFixed(1).replace(".",",")+" MB")};let e=P=>bf(P).then(H=>H.buffer.slice(H.byteOffset,H.byteOffset+H.byteLength)),n=Promise.race([Vt.load(e),new Promise(P=>setTimeout(P,25e3))]);await gm();let[s,r,a,o,l,c,h,u,f,d,g,x,p,m]=await Promise.all([Bs("buzA.png"),Bs("buzB.png"),Bs("egim.png"),Bs("dip.jpg"),Bs("pano.webp",{clamp:!0,aniso:4}),Bs("dal.webp",{clamp:!0,clampS:!0}),fr("uzak_r.bin",Uint16Array),fr("uzak_y.bin",Uint16Array),fr("yakin_y.bin",Uint16Array),fr("kiyi_d.bin",Int8Array),fr("kiyi.bin",Int16Array),fr("agac.bin",Uint16Array),bf("harita.bin"),_m("meta.json")]);await n,en(t,"Sahne kuruluyor"),await new Promise(P=>setTimeout(P,30)),ym(f,d,g),bm(),ff(xi),Bi.a=p,dm(dr);let _=new Uint8Array(d.length);for(let P=0;P<d.length;P++)_[P]=d[P]+128;let y={A:s,B:r,N:a,bed:o,map:Tf(p,Bi.nx,Bi.nz,Nn,sn)},M=Tf(_,400,400,rs,sn);Hi.add(Rm(),Cm(h,u,m,l,M,je?2:1),Lm(y,m,je),Dm(y,je),Nm(Ue,c,x,m,je),Um(y,je)),Eh=zm(y,On),Xf=Vm(y,On),Yf=qm(y),Wi=Xm(),vs.o.material.uniforms.tB.value=r,Hi.add(km(y,On),Eh,Xf,Gm(),Wm(y),Ym(),Zm(),ko=Jm(je),Yf,Wi,vs.o),Hi.traverse(P=>{P.material&&P.layers.isEnabled(an)&&(P.material.side=De)}),Hs=Qm({harita:Ut("harita"),yol:Ut("yol")});let b=new as(256,{type:Oo,generateMipmaps:!0,minFilter:yn}),S=new Pi(.3,9e3,b);S.layers.set(an),S.position.set(-150,.5,-20),ko.visible=!1,Ue.autoClear=!0,S.update(Ue,Hi),Ue.autoClear=!1;let v=i0;if(xs.has("isik")){v=n0(Ue,Hi,S,ur[2]);let P=[0,1,2].map(H=>ur[0][H]/(v.u[0][H]+v.u[2][H]*.6667));for(let H of[v.u,v.b])for(let Y of H)for(let rt=0;rt<3;rt++)Y[rt]*=P[rt];window.ISIK_OLCULEN=JSON.parse(JSON.stringify(v))}v={...v,g:ur[2]},ko.visible=!0,tn=new lh(Ue,b.texture,v,{bin:P=>xm(P),resim:P=>Bs(P,{clamp:!0,clampS:!0}),hafif:je}),Hi.add(tn.g),tn.golgeAl=P=>{On.uGolge.value=P};for(let P of Fn){try{let H=JSON.parse(localStorage.getItem("buzrc.eniyi."+2+"."+P.id)),Y=us[P.id];H&&H.t>0&&(!Y||H.t<Y.t)&&(us[P.id]=H)}catch{}us[P.id]&&!(us[P.id].t>0)&&delete us[P.id]}tn.geldi=()=>ed(),tn.gelmedi=P=>{let H=Fn.find(Y=>tn.hazir(Y.id));H&&H.id!==P&&(gr(H.id),en(Ut("aracad"),"Ara\xE7 indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip yeniden dene."))};{let P=xs.get("renk");try{P=P??localStorage.getItem("buzrc.renk")}catch{}let H=x0();await tn.yukle(H),gr(H,+(P||0)||0)}en(t,"Son haz\u0131rl\u0131k"),tn.showAll(!0);try{await Promise.race([Ue.compileAsync(Hi,Me),new Promise(P=>setTimeout(P,2e4))])}catch(P){console.warn(P)}tn.showAll(!1);let T=document.documentElement,L=()=>{te==="race"&&!gs&&It.pen<=0&&(It.respawn(It.car.s,0),It.ev.push({k:"back",t:It.t,x:0,z:0,v:0}))};ks=u0(Ut("dk"));let A=!1,C=()=>Ut(A&&T.classList.contains("touch")?"kolsag":"kolsol").append(Ut("harita"));try{A=localStorage.getItem("buzrc.yon")==="sag"}catch{}let I=()=>{T.classList.toggle("ters",A),ks.ters=A,C();for(let P of["yon","yon2"])en(Ut(P),"Y\xF6n: "+(A?"sa\u011Fda":"solda"))};I();for(let P of["yon","yon2"])Ut(P).onclick=()=>{Vt.start(),Vt.tikla(),A=!A;try{localStorage.setItem("buzrc.yon",A?"sag":"sol")}catch{}I()};let R=P=>{T.classList.contains("touch")!==P&&(T.classList.toggle("touch",P),ks.reset(),C(),Ho())};addEventListener("touchstart",()=>R(!0),{passive:!0});for(let P of["touchend","click"])addEventListener(P,()=>Vt.start(),{passive:!0});addEventListener("gesturestart",P=>P.preventDefault()),Ut("dkdur").onclick=()=>vr(!0),Ut("dkdon").onclick=L;let F=()=>document.fullscreenElement||document.webkitFullscreenElement;Ut("tam").hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled),Ut("tam").onclick=async()=>{try{if(F())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await(T.requestFullscreen||T.webkitRequestFullscreen).call(T);try{await screen.orientation.lock("landscape")}catch{}}}catch{}},Ut("dikoyna").onclick=()=>{L0=!0,Ut("cevir").hidden=!0,yr&&(yr=!1,ci())},addEventListener("orientationchange",()=>setTimeout(M0,80)),addEventListener("keydown",P=>{if(P.repeat){(P.code.startsWith("Arrow")||P.code==="Space")&&P.preventDefault();return}jn[P.code]=!0;let H=P.code;if((H.startsWith("Arrow")||H==="Space")&&P.preventDefault(),je||R(!1),P.target instanceof HTMLButtonElement&&(H==="Enter"||H==="Space")){P.preventDefault(),P.target.click();return}if(H==="KeyP"||H==="Escape")vr(!gs);else if(H==="KeyM")Vt.next(),Vt.start(),U(),Vt.tikla();else if(H==="KeyN")Vt.start(),O();else if(H==="KeyR")L();else if(te==="menu"&&(H==="ArrowLeft"||H==="ArrowRight")){let Y=Fn.indexOf(ve),rt=Fn.length;Vt.start(),gr(Fn[(Y+(H==="ArrowRight"?1:rt-1))%rt].id),Vt.arm()}else te==="menu"&&(H==="ArrowUp"||H==="ArrowDown"||H==="KeyC")?(Vt.start(),gr(ve.id,ms+(H==="ArrowUp"?-1:1)),Vt.tikla(1,ms)):(H==="Enter"||H==="Space")&&(te==="menu"||te==="finish"&&wh>1.6)&&ci()}),addEventListener("keyup",P=>{jn[P.code]=!1}),addEventListener("blur",()=>{for(let P in jn)jn[P]=!1;te==="race"&&vr(!0),Vt.uyu(!0)}),addEventListener("focus",()=>Vt.uyu(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&vr(!0),Vt.uyu(document.hidden)});let V=["kapal\u0131","az","a\xE7\u0131k"],k=(P,H,Y)=>{for(let rt of P){let N=Ut(rt);N.dataset.l=Y,N.setAttribute("aria-label",H+": "+V[Y]),N.title=H+": "+V[Y],en(N.lastElementChild,H+": "+V[Y])}},U=()=>k(["ses","ses2"],"Ses",Vt.level),z=()=>k(["muz","muz2"],"M\xFCzik",Vt.muz.duzey),O=()=>{Vt.muz.setDuzey((Vt.muz.duzey+2)%3),z(),Vt.tikla()};U(),z(),Ut("ses").onclick=Ut("ses2").onclick=()=>{Vt.next(),Vt.start(),U(),Vt.tikla()},Ut("muz").onclick=Ut("muz2").onclick=()=>{Vt.start(),O()},Ut("basla").onclick=ci,Ut("tekrar").onclick=ci,Ut("devam").onclick=()=>{Vt.tikla(),vr(!1)},Ut("menuye").onclick=Ut("menuye2").onclick=()=>{Vt.tikla(2),gs=!1,Vt.pause(!1),v0()},new ResizeObserver(()=>{Ho(),M0(),!d0&&(E0(),gs&&(A0(0),No()))}).observe(zs);try{window.claude?.hot?.snapshot(()=>({bests:us}))}catch{}if(Bo&&(Ta=xf({skill:1,serit:-1.05})),ba&&(Vi=+ba),v0(),Ma("yuk"),window.buz={sim:It,cam:Me,cs:Ea,scene:Hi,renderer:Ue,errs:yh,T:bn,frame:Sh,draw:No,start:ci,sound:Vt,view:tn,ARACLAR:Fn,arac:(P,H)=>(gr(P,H),ve.id),get sc(){return Wn},get scale(){return Vi},get state(){return te},set drv(P){Ta=P?xf({skill:+P,serit:-1.05}):null},kare(P,H=1/60){for(let Y=0;Y<P;Y++)Sh(H,Y===P-1)},bak(P,H,Y){Me.position.set(...P),Me.up.set(0,1,0),Me.lookAt(...H),Y&&(Me.fov=Y,Me.updateProjectionMatrix()),No()},info:()=>Ue.info.render,PHONE:je,HDR:Qf,MSMAX:Ah,get dk(){return ks},get yon(){return Hs},get cap30(){return Os},set cap30(P){Os=!!P},get capKilit(){return bh},olc:()=>({n:Vo,t:Rh}),tik:P0,get kareN(){return C0},yuk(){let P=Ue.info;P.autoReset=!1,P.reset(),No();let H={ucgen:P.render.triangles,cagri:P.render.calls};return P.autoReset=!0,H},dbg:{U:On,mcam:ds,show(){_r.u.t.value=xr.texture,_r.u.b.value=hs.texture,_r.run(null)},rt:()=>[ps,xr]}},Sh(1/60),yh.length){Ma("yuk"),en(t,"Ekran kart\u0131 sahneyi \xE7izemedi: "+String(yh[0]).split(`
`)[0].slice(0,160));return}Ma("menu"),je||Ut("basla").focus(),d0||(Sa=performance.now(),requestAnimationFrame(I0),Bo&&ci()),Fi.cb=null,(async()=>{for(let P of Fn)try{await tn.yukle(P.id)}catch(H){console.warn("ara\xE7 inmedi",P.id,H)}})(),Vt.loadMuz(e)}var S0=i=>{i&&i.bests&&(us=i.bests),XM().catch(t=>{console.error(t);let e=Ut("yuzde");e&&(e.textContent="A\xE7\u0131lamad\u0131: "+(t&&t.message?t.message:t))})};window.claude?.hot?.ready?window.claude.hot.ready(S0):S0(window.claude?.hot?.data??{});})();
